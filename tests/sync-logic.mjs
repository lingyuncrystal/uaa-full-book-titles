/*
 * 同步逻辑单测（1.3.1-dev.27）
 * 直接在 Node 里跑脚本中的进度/同步代码段，用假的 GM_* 与 WebDAV 服务器，
 * 覆盖：水位线合并、字段不丢、收藏页回写、卸载兜底、If-Match 冲突重试。
 * 这样不必依赖真实坚果云账号就能验证「最后一章丢失」这条链路。
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../uaa-full-book-titles.user.js", import.meta.url),
  "utf8",
);

const start = source.indexOf("/* ===== 本地阅读进度");
const end = source.indexOf("/* ===== 章节页：读到章节底部才记为已读 ===== */");
assert.ok(start > 0 && end > start, "cannot locate the progress/sync block");

const buildHarness = (options = {}) => {
  const store = new Map(Object.entries(options.store || {}));
  const requests = [];
  let server = options.server || null; // { body, etag }
  let upstashValue = options.upstashValue === undefined ? null : options.upstashValue; // 云端 KV 中的 JSON 原文
  let upstashGets = 0;

  const GM_getValue = (key, fallback) => (store.has(key) ? store.get(key) : fallback);
  const GM_setValue = (key, value) => { store.set(key, value); };

  const GM_xmlhttpRequest = (config) => {
    requests.push({ method: config.method, url: config.url, headers: config.headers, data: config.data });
    /* 模拟手机脚本管理器的网络层失败：直接走 onerror，不产生 HTTP 响应。 */
    if ((options.failNetwork || []).includes(config.method)) {
      setTimeout(() => config.onerror({ error: "Load failed" }), 0);
      return;
    }
    /* 模拟「PUT 方法可用，但自定义 If-Match 头被管理器拒绝」的兼容缺陷。 */
    if (options.failIfMatch && config.method === "PUT" && config.headers && config.headers["If-Match"]) {
      setTimeout(() => config.onerror({ error: "header rejected" }), 0);
      return;
    }
    /* 模拟 POST 中转服务：自身始终 200，上游 WebDAV 状态放在 JSON.status。 */
    if (config.url === "https://relay.example/sync") {
      const queue = options.relayStatuses;
      const upstream = queue && queue.length ? queue.shift() : (options.relayStatus || 201);
      const body = JSON.stringify({ ok: upstream >= 200 && upstream < 300, status: upstream, etag: "e-relay" });
      setTimeout(() => config.onload({ status: 200, responseText: body, responseHeaders: "" }), 0);
      return;
    }
    /* 模拟 Upstash Redis REST：GET /get/{key} -> {"result": 原文}，POST /set/{key} -> {"result":"OK"}。 */
    if (config.url.includes(".upstash.io/")) {
      if (options.upstashStatus) {
        setTimeout(() => config.onload({ status: options.upstashStatus, responseText: "", responseHeaders: "" }), 0);
        return;
      }
      if (config.url.includes("/set/")) {
        upstashValue = config.data;
        setTimeout(() => config.onload({ status: 200, responseText: '{"result":"OK"}', responseHeaders: "" }), 0);
      } else {
        upstashGets += 1;
        if (options.upstashInject && options.upstashInject.atGet === upstashGets) {
          upstashValue = options.upstashInject.value;
        }
        const body = JSON.stringify({ result: upstashValue });
        setTimeout(() => config.onload({ status: 200, responseText: body, responseHeaders: "" }), 0);
      }
      return;
    }
    const method = config.method;
    const headers = config.headers || {};
    let res;
    if (method === "MKCOL") {
      res = { status: 405, responseText: "" };
    } else if (method === "GET") {
      if (server && server.status && server.status !== 200) {
        res = { status: server.status, responseText: "", responseHeaders: "" };
      } else {
        res = server
          ? { status: 200, responseText: server.body, responseHeaders: 'ETag: "' + server.etag + '"\r\n' }
          : { status: 404, responseText: "", responseHeaders: "" };
      }
    } else if (method === "PUT") {
      if (server && server.status && server.status !== 200) {
        res = { status: server.status, responseText: "", responseHeaders: "" };
        setTimeout(() => config.onload(res), 0);
        return;
      }
      const ifMatch = headers["If-Match"];
      if (ifMatch && server && ifMatch !== server.etag) {
        res = { status: 412, responseText: "", responseHeaders: "" };
      } else {
        server = { body: config.data, etag: "e" + (requests.length + 1) };
        res = { status: 201, responseText: "", responseHeaders: 'ETag: "' + server.etag + '"\r\n' };
      }
    } else {
      res = { status: 200, responseText: "" };
    }
    setTimeout(() => config.onload(res), 0);
  };

  const listeners = { document: {}, window: {} };
  const fakeDocument = {
    visibilityState: "visible",
    addEventListener: (type, fn) => { listeners.document[type] = fn; },
  };
  const fakeWindow = { addEventListener: (type, fn) => { listeners.window[type] = fn; } };

  const body = source.slice(start, end);
  const factory = new Function(
    "GM_getValue", "GM_setValue", "GM_xmlhttpRequest", "document", "window", "btoa", "setTimeout", "clearTimeout",
    body + "\nreturn { loadProgress, saveProgress, mergeProgress, normalizeEntry, syncProgress, scheduleSync, flushOnLeave, loadSyncState, saveSyncConfig, progressSignature, pushMerged, networkErrorMessage, probePut, channelVerdict, probeVariants, variantVerdict, PROBE_VARIANTS, relayConfigured, relayRequest, upstashConfigured, upstashRequest, simpleHash, syncConfigured, effectiveSyncMode, channelVisible, SYNC_MODES };",
  );
  const api = factory(
    GM_getValue, GM_setValue, GM_xmlhttpRequest, fakeDocument, fakeWindow,
    (s) => Buffer.from(s, "binary").toString("base64"),
    setTimeout, clearTimeout,
  );
  return { api, store, requests, listeners, getServer: () => server, getUpstash: () => upstashValue };
};

const ENTRY = (over) => Object.assign({ no: 0, max: 0, total: 252, sort: 0, title: "", ts: 1000 }, over);

/* 1. 合并保留 total/sort，并按水位线优先、时间次之取胜。 */
{
  const { api } = buildHarness();
  const local = { a: ENTRY({ no: 251, max: 251, title: "第250章", ts: 2000 }) };
  const remote = { a: { no: 252, max: 252, total: 0, title: "第251章", ts: 3000 } };
  assert.equal(api.mergeProgress(local, remote), true);
  assert.equal(local.a.max, 252, "the further watermark must win");
  assert.equal(local.a.no, 252);
  assert.equal(local.a.total, 252, "the merge must not drop total recorded locally");
}

/* 2. 旧记录只有 no/total/ts 时，max 按 no 补齐。 */
{
  const { api } = buildHarness();
  assert.deepEqual(api.normalizeEntry({ no: 7, total: 20, ts: 5 }), { no: 7, max: 7, total: 20, sort: 0, title: "", ts: 5 });
}

/* 2b. 打开新章还没读到章底：最近阅读点领先，水位线必须保持落后（不能把 no 抬成 max）。 */
{
  const { api } = buildHarness();
  const entry = api.normalizeEntry({ no: 19, max: 18, total: 19, sort: 19, title: "第19章", ts: 5 });
  assert.equal(entry.no, 19, "the latest read pointer must be kept");
  assert.equal(entry.max, 18, "the watermark must NOT be raised to the read pointer");
}

/* 3. 重读旧章：水位线不降，但最近阅读点跟随。 */
{
  const { api } = buildHarness();
  const local = { a: ENTRY({ no: 252, max: 252, ts: 2000 }) };
  const remote = { a: ENTRY({ no: 3, max: 3, ts: 1000 }) };
  api.mergeProgress(local, remote);
  assert.equal(local.a.max, 252, "re-reading an early chapter must not lower the watermark");
}

/* 4. 收藏页只拉不推的老问题：本地比云端新时必须回写（PUT）。 */
{
  const { api, requests, getServer } = buildHarness({
    server: { body: JSON.stringify({ exportedAt: "2026-11-29T00:00:00Z", progress: { a: { no: 251, max: 251, total: 252, sort: 0, title: "第250章", ts: 900 } } }), etag: "v1" },
  });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  api.saveProgress({ a: ENTRY({ no: 252, max: 252, ts: 2000 }) });
  await api.syncProgress("pull");
  const puts = requests.filter((r) => r.method === "PUT");
  assert.equal(puts.length, 1, "a newer local record must be pushed back after the pull");
  assert.ok(JSON.parse(puts[0].data).progress.a.max === 252);
  assert.equal(JSON.parse(getServer().body).progress.a.max, 252, "the remote file must end up healed");
}

/* 5. 本地不比云端新时不做多余上传（省坚果云配额）。 */
{
  const { api, requests } = buildHarness({
    server: { body: JSON.stringify({ progress: { a: { no: 252, max: 252, total: 252, sort: 0, title: "第251章", ts: 5000 } } }), etag: "v1" },
  });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  api.saveProgress({ a: ENTRY({ no: 250, max: 250, ts: 1000 }) });
  await api.syncProgress("pull");
  assert.equal(requests.filter((r) => r.method === "PUT").length, 0, "an unchanged map must not be uploaded");
}

/* 6. 卸载兜底：读完最后一章后页面被关掉，仍要发 PUT（不带 GET）。 */
{
  const { api, requests, listeners } = buildHarness({
    server: { body: JSON.stringify({ progress: {} }), etag: "v1" },
  });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  api.saveProgress({ a: ENTRY({ no: 252, max: 252, ts: 2000 }) });
  api.scheduleSync();
  listeners.window.pagehide();
  await new Promise((r) => setTimeout(r, 20));
  const puts = requests.filter((r) => r.method === "PUT");
  assert.equal(puts.length, 1, "pagehide must flush the pending upload");
  assert.equal(requests.filter((r) => r.method === "GET").length, 0, "the leave-flush must not race a GET");
}

/* 7. 另一台设备刚写过：If-Match 冲突 → 重新拉取合并 → 重试成功，不覆盖对方。 */
{
  const { api, requests, getServer } = buildHarness({
    server: { body: JSON.stringify({ progress: { b: { no: 5, max: 5, total: 9, ts: 100 } } }), etag: "v1" },
  });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  api.saveProgress({ a: ENTRY({ no: 3, max: 3, ts: 200 }) });
  // 模拟另一台设备在我们 PUT 之前抢先写入
  const realPut = requests.push.bind(requests);
  requests.push = (item) => {
    if (item.method === "PUT" && !requests.some((r) => r.method === "PUT")) {
      realPut({ method: "GET", note: "other-device-write" });
    }
    return realPut(item);
  };
  await api.syncProgress("push");
  const stored = JSON.parse(getServer().body).progress;
  assert.ok(stored.a && stored.a.max === 3, "our record must survive the retry");
  assert.ok(stored.b && stored.b.max === 5, "the other device's record must not be overwritten");
}

/* 8. 权限错误必须落盘并抛出，供设置面板显示（旧代码是 catch(() => {}) 全吞）。 */
{
  const { api } = buildHarness({
    server: { body: "{}", etag: "v1", status: 401 },
  });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  api.saveProgress({ a: ENTRY({ no: 1, max: 1, ts: 1 }) });
  await assert.rejects(() => api.syncProgress("both"), /读取远程记录失败|401|取消上传/);
  const state = api.loadSyncState();
  assert.equal(state.ok, false, "a failed sync must be recorded as failed");
  assert.match(String(state.error), /401|密码|读取远程记录失败/, "the failure reason must be readable in the panel");
}

/* 9. 内容没变时即使 scheduleSync 被调用也不上传（章节页反复触发也不会刷配额）。 */
{
  const { api, requests } = buildHarness({
    server: { body: JSON.stringify({ progress: { a: { no: 9, max: 9, total: 9, sort: 0, title: "第9章", ts: 777 } } }), etag: "v1" },
  });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  api.saveProgress({ a: ENTRY({ no: 9, max: 9, total: 9, title: "第9章", ts: 777 }) });
  await api.syncProgress("push");
  const before = requests.filter((r) => r.method === "PUT").length;
  api.saveProgress({ a: ENTRY({ no: 9, max: 9, total: 9, title: "第9章", ts: 777 }) });
  api.scheduleSync();
  await new Promise((r) => setTimeout(r, 30));
  assert.equal(requests.filter((r) => r.method === "PUT").length, before, "an unchanged map must not be re-uploaded");
}

/* 10. 网络层错误文案：通用、带方法与地址、带 onerror 细节，且不再写死 ScriptCat。 */
{
  const { api } = buildHarness();
  const msg = api.networkErrorMessage(
    "PUT", "https://dav.jianguoyun.com/dav/uaa/uaa-read-progress.json",
    { error: "Load failed" }, false,
  );
  assert.match(msg, /网络错误（PUT）/);
  assert.match(msg, /dav\.jianguoyun\.com/);
  assert.match(msg, /Load failed/);
  assert.doesNotMatch(msg, /ScriptCat/);
  assert.match(api.networkErrorMessage("GET", "https://dav.example/p.json", null, true), /请求超时（GET）/);
}

/* 11. 真实 onerror 路径（PUT 网络层失败）：错误落盘且能看出方法与域名。 */
{
  const { api } = buildHarness({ failNetwork: ["PUT"] });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  api.saveProgress({ a: ENTRY({ no: 3, max: 3 }) });
  await assert.rejects(() => api.syncProgress("push"), /网络错误（PUT）/);
  const state = api.loadSyncState();
  assert.equal(state.ok, false);
  assert.match(state.error, /dav\.example\/uaa\/p\.json/);
  assert.match(state.error, /Load failed/);
  assert.doesNotMatch(state.error, /ScriptCat/);
}

/* 12. PUT 只读探测：写回云端原文 + 必然不匹配的 If-Match，云端内容不变。 */
{
  const raw = JSON.stringify({ exportedAt: "2026-12-01T00:00:00Z", progress: { a: { no: 3, max: 3 } } });
  const { api, requests, getServer } = buildHarness({ server: { body: raw, etag: "v1" } });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  const result = await api.probePut(raw);
  const put = requests.find((r) => r.method === "PUT");
  assert.equal(result.ok, true);
  assert.equal(result.status, 412, "a never-matching If-Match must be rejected by the server");
  assert.equal(put.data, raw, "probe must write back the exact remote body");
  assert.notEqual(put.headers["If-Match"], "v1");
  assert.equal(getServer().body, raw, "the remote file must not change");
}

/* 13. PUT 探测遇到网络层失败：返回可读的失败对象（供面板显示结论）。 */
{
  const { api } = buildHarness({ failNetwork: ["PUT"] });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  const result = await api.probePut("{}");
  assert.equal(result.ok, false);
  assert.match(result.error, /网络错误（PUT）/);
  assert.match(result.error, /dav\.example\/uaa\/p\.json/);
}

/* 14. 通道结论三分支：GET 不通 / GET 通 PUT 不通 / 双通道正常。 */
{
  const { api } = buildHarness();
  assert.match(api.channelVerdict(false, false), /与 PUT 无关/);
  assert.match(api.channelVerdict(true, false), /GET 通、PUT 不通/);
  assert.match(api.channelVerdict(true, true), /双通道正常/);
  assert.match(api.channelVerdict(true, false, true), /POST 中转通道已可用/);
  assert.doesNotMatch(api.channelVerdict(true, false, true), /双通道正常/);
  assert.match(api.channelVerdict(true, false, false), /根因方向/);
}

/* 15. 梯度结论四分支：头问题 / 偶发 / POST 隧道 / 只能换通道。 */
{
  const { api } = buildHarness();
  const K1 = "PUT（仅必要头，无 If-Match）";
  const K2 = "PUT + If-Match";
  const K3 = "POST + X-HTTP-Method-Override: PUT";
  assert.match(api.variantVerdict([{ key: K1, ok: true }, { key: K2, ok: false }, { key: K3, ok: false }]), /问题只在 If-Match/);
  assert.match(api.variantVerdict([{ key: K1, ok: true }, { key: K2, ok: true }, { key: K3, ok: false }]), /偶发/);
  assert.match(api.variantVerdict([{ key: K1, ok: false }, { key: K2, ok: false }, { key: K3, ok: true, status: 501 }]), /用 POST 中转服务代发 PUT/);
  assert.match(api.variantVerdict([{ key: K1, ok: false }, { key: K2, ok: false }, { key: K3, ok: false }]), /换中转通道/);
  assert.match(api.variantVerdict([{ key: "POST 中转", ok: true, status: 412 }]), /POST 中转通道可用/);
}

/* 16. 梯度探测顺序与只读性：只有带 If-Match 的 PUT 失败，云端内容不变。 */
{
  const raw = JSON.stringify({ progress: { a: { no: 3, max: 3 } } });
  const { api, requests, getServer } = buildHarness({ server: { body: raw, etag: "v1" }, failIfMatch: true });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  const results = await api.probeVariants(raw);
  assert.equal(results.length, api.PROBE_VARIANTS.length);
  assert.equal(results[0].ok, true, "PUT without If-Match must succeed");
  assert.equal(results[1].ok, false, "PUT with If-Match must fail");
  assert.equal(results[2].ok, true);
  assert.equal(getServer().body, raw, "the remote file must not change");
  requests.forEach((r) => assert.equal(r.data, raw, "every probe must write back the exact remote body"));
  assert.match(api.variantVerdict(results), /问题只在 If-Match/);
}

/* 17. 写方法全部不可达时，结论必须指向换通道而非 fetch 兜底。 */
{
  const { api } = buildHarness({ failNetwork: ["PUT", "POST"] });
  api.saveSyncConfig({ url: "https://dav.example/uaa/p.json", user: "u", pass: "p" });
  const results = await api.probeVariants("{}");
  assert.ok(results.every((r) => !r.ok));
  assert.match(api.variantVerdict(results), /换中转通道/);
}

/* 18. relay 模式：上传走 POST 中转，不发直连 PUT / MKCOL；上游 412 仍走重拉合并重试。 */
{
  const { api, requests } = buildHarness({
    server: { body: JSON.stringify({ progress: { b: { no: 5, max: 5 } } }), etag: "v1" },
    relayStatuses: [412, 201],
  });
  api.saveSyncConfig({
    url: "https://dav.example/uaa/p.json", user: "u", pass: "p",
    mode: "relay", relayUrl: "https://relay.example/sync",
  });
  api.saveProgress({ a: ENTRY({ no: 3, max: 3 }) });
  assert.equal(api.relayConfigured(), true);
  await api.syncProgress("push");
  const posts = requests.filter((r) => r.method === "POST" && r.url === "https://relay.example/sync");
  assert.equal(posts.length, 2, "a 412 from the relay must trigger re-pull and one retry");
  assert.equal(requests.filter((r) => r.method === "PUT").length, 0, "relay mode must not send a direct PUT");
  assert.equal(requests.filter((r) => r.method === "MKCOL").length, 0, "relay mode must not send MKCOL");
  const body = JSON.parse(posts[0].data);
  assert.equal(body.url, "https://dav.example/uaa/p.json");
  assert.equal(body.user, "u");
  assert.ok(JSON.parse(body.payload).progress.a, "the progress map must travel in the POST body");
  assert.equal(api.loadSyncState().ok, true);
}

/* 19. 配置 relay 时梯度探测追加第 4 项，只读探测（412）也被判定为中转可用。 */
{
  const raw = JSON.stringify({ progress: { a: { no: 3, max: 3 } } });
  const { api } = buildHarness({ server: { body: raw, etag: "v1" }, relayStatus: 412 });
  api.saveSyncConfig({
    url: "https://dav.example/uaa/p.json", user: "u", pass: "p",
    mode: "relay", relayUrl: "https://relay.example/sync",
  });
  const results = await api.probeVariants(raw);
  assert.equal(results.length, 4);
  assert.equal(results[3].key, "POST 中转");
  assert.equal(results[3].ok, true);
  assert.match(api.variantVerdict(results), /POST 中转通道可用/);
}

/* 20. upstash 模式完整链路：只发 GET /get/ 与 POST /set/，不发 PUT / MKCOL，本地与云端合并。 */
const UPSTASH_CFG = { mode: "upstash", upstashUrl: "https://us1-test.upstash.io", upstashToken: "tok" };
{
  const cloud = JSON.stringify({ exportedAt: "2026-01-01T00:00:00.000Z", progress: { a: ENTRY({ no: 5, max: 5 }) } });
  const { api, requests, getUpstash } = buildHarness({
    upstashValue: cloud,
    store: { "uaa-webdav": Object.assign({}, UPSTASH_CFG), "uaa-read-progress": { b: ENTRY({ no: 2, max: 2 }) } },
  });
  assert.equal(api.upstashConfigured(), true);
  assert.equal(api.syncConfigured(), true, "upstash mode must not require WebDAV url/user/pass");
  await api.syncProgress("both");
  assert.equal(requests.filter((r) => r.method === "PUT" || r.method === "MKCOL").length, 0);
  const gets = requests.filter((r) => r.method === "GET" && r.url.includes("/get/uaa-read-progress"));
  const sets = requests.filter((r) => r.method === "POST" && r.url.includes("/set/uaa-read-progress"));
  assert.ok(gets.length >= 1);
  assert.equal(gets[0].headers.Authorization, "Bearer tok", "token must go in the Bearer header, not the URL");
  assert.equal(sets.length, 1);
  const written = JSON.parse(sets[0].data);
  assert.ok(written.exportedAt);
  assert.ok(written.progress.b);
  const finalCloud = JSON.parse(getUpstash());
  assert.ok(finalCloud.progress.a && finalCloud.progress.b, "cloud must contain both devices' books");
  assert.ok(api.loadProgress().a, "local must pull the remote book");
  assert.equal(api.loadSyncState().ok, true);
}

/* 21. upstash 无 ETag：原文哈希乐观锁触发 412，重拉合并后只写一次。 */
{
  const cloud = JSON.stringify({ exportedAt: "2026-01-01T00:00:00.000Z", progress: { a: ENTRY({ no: 5, max: 5 }) } });
  const injected = JSON.stringify({ exportedAt: "2026-01-02T00:00:00.000Z", progress: { c: ENTRY({ no: 9, max: 9 }) } });
  const { api, requests, getUpstash } = buildHarness({
    upstashValue: cloud,
    upstashInject: { atGet: 2, value: injected },
    store: { "uaa-webdav": Object.assign({}, UPSTASH_CFG), "uaa-read-progress": { b: ENTRY({ no: 2, max: 2 }) } },
  });
  await api.syncProgress("push");
  const sets = requests.filter((r) => r.method === "POST" && r.url.includes("/set/"));
  assert.equal(sets.length, 1, "the stale write must be rejected once and retried after re-merge");
  assert.equal(requests.filter((r) => r.method === "GET" && r.url.includes("/get/")).length, 4);
  const finalCloud = JSON.parse(getUpstash());
  assert.ok(finalCloud.progress.c, "the other device's new book must survive the merge");
  assert.ok(finalCloud.progress.b);
  assert.equal(api.loadSyncState().ok, true);
}

/* 22. upstash 诊断：只两项、写回原文不改云端、结论指向 Upstash 通道。 */
{
  const raw = JSON.stringify({ exportedAt: "2026-01-01T00:00:00.000Z", progress: { a: ENTRY({ no: 3, max: 3 }) } });
  const { api, getUpstash } = buildHarness({
    upstashValue: raw,
    store: { "uaa-webdav": Object.assign({}, UPSTASH_CFG) },
  });
  const results = await api.probeVariants(raw);
  assert.equal(results.length, 2, "upstash mode must skip the WebDAV PUT gradient");
  assert.equal(results[0].key, "Upstash GET 读取");
  assert.equal(results[1].key, "Upstash POST 写入");
  assert.ok(results.every((r) => r.ok));
  assert.equal(getUpstash(), raw, "the probe writes back the exact cloud text");
  assert.match(api.variantVerdict(results), /Upstash REST 通道可用/);
}

/* 23. Token 无效（401）：拒绝上传，云端原文保持不变。 */
{
  const cloud = JSON.stringify({ progress: { a: ENTRY({ no: 3, max: 3 }) } });
  const { api, requests, getUpstash } = buildHarness({
    upstashValue: cloud, upstashStatus: 401,
    store: { "uaa-webdav": Object.assign({}, UPSTASH_CFG), "uaa-read-progress": { b: ENTRY({ no: 2, max: 2 }) } },
  });
  await assert.rejects(() => api.syncProgress("push"), /读取远程记录失败/);
  assert.equal(requests.filter((r) => r.method === "POST" && r.url.includes("/set/")).length, 0);
  assert.equal(getUpstash(), cloud);
  assert.equal(api.loadSyncState().ok, false);
  assert.match(api.loadSyncState().error, /Upstash Token 无效/);
}

const modeApi = buildHarness().api;

/* 24. 默认通道：全新配置 Upstash；填过坚果云三项的老配置保持直连（向后兼容）。 */
{
  assert.deepEqual(modeApi.SYNC_MODES, ["upstash", "direct", "relay"]);
  assert.equal(modeApi.effectiveSyncMode({}), "upstash", "a fresh config must default to Upstash");
  assert.equal(modeApi.effectiveSyncMode({ mode: "relay", relayUrl: "https://relay.example/sync" }), "relay");
  assert.equal(modeApi.effectiveSyncMode({ mode: "bogus" }), "upstash");
  assert.equal(
    modeApi.effectiveSyncMode({ url: "https://dav.jianguoyun.com/dav/uaa/x.json", user: "u", pass: "p" }),
    "direct",
    "legacy WebDAV credentials without an explicit mode must keep working",
  );
  assert.equal(
    modeApi.effectiveSyncMode({ mode: "bogus", url: "u", user: "a", pass: "p" }),
    "direct",
  );
}

/* 25. 面板分组显隐规则：Upstash 看不到 WebDAV/中转表单，relay 同时看到 WebDAV 与中转。 */
{
  const groups = ["upstash", "direct relay", "relay"];
  const visible = (mode) => groups.filter((g) => modeApi.channelVisible(mode, g));
  assert.deepEqual(visible("upstash"), ["upstash"]);
  assert.deepEqual(visible("direct"), ["direct relay"]);
  assert.deepEqual(visible("relay"), ["direct relay", "relay"]);
  assert.equal(modeApi.channelVisible("upstash", ""), false);
  assert.equal(modeApi.channelVisible("relay", "direct  relay"), true, "extra whitespace must be tolerated");
}

console.log("sync logic checks passed");
