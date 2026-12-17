// ==UserScript==
// @name         UAA 同步通道验证（临时诊断）
// @namespace    https://github.com/lingyuncrystal/uaa-full-book-titles
// @version      0.1
// @description  只读探测：验证脚本管理器是否放行 @connect 通配符 *.upstash.io，以及是否严格检查 @connect。测完请删除本脚本。
// @author       Alan
// @license      MIT
// @match        *://*/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @connect      *.upstash.io
// @connect      uaa-webdav-relay.app.workbuddy.host
// @noframes
// ==/UserScript==
/* 只读验证脚本：三次 GET 都不带 body、不写任何数据。
   判读方式：收到任何 HTTP 响应（含 401/403）即视为「通道放行」——
   亚瑟会把非 2xx 也走 onerror 且带 status，所以 onerror 带 status 同样算收到响应。 */
(() => {
  "use strict";

  const PROBES = [
    {
      key: "wildcard",
      label: "A. 通配符目标 *.upstash.io",
      url: "https://liked-quetzal-256382.upstash.io/get/__probe__",
      note: "仅声明 @connect *.upstash.io；期望 HTTP 401（未提供 token），有响应即放行"
    },
    {
      key: "declared",
      label: "B. 明确声明域名（对照组）",
      url: "https://uaa-webdav-relay.app.workbuddy.host/",
      note: "@connect 里逐字声明；期望 HTTP 403（未带 sharecode），有响应即放行"
    },
    {
      key: "undeclared",
      label: "C. 未声明域名（测严格性）",
      url: "https://www.baidu.com/",
      note: "完全不在 @connect 中；有响应说明管理器不严格检查白名单"
    }
  ];

  const detailOf = (d) => {
    if (!d) return "无 detail";
    if (typeof d === "string") return d.slice(0, 120);
    if (d.error) return String(d.error).slice(0, 120);
    try { return JSON.stringify(d).slice(0, 120); } catch (e) { return "detail 不可序列化"; }
  };

  const probe = (item) => new Promise((resolve) => {
    let settled = false;
    const finish = (res) => { if (!settled) { settled = true; resolve(res); } };
    GM_xmlhttpRequest({
      method: "GET",
      url: item.url,
      timeout: 12000,
      onload: (r) => finish({
        key: item.key, label: item.label, ok: true, status: r.status,
        via: "onload", body: String(r.responseText || "").slice(0, 90)
      }),
      ontimeout: () => finish({ key: item.key, label: item.label, ok: false, status: 0, via: "ontimeout", body: "超时" }),
      onerror: (d) => {
        const s = d && (d.status || (d.response && d.response.status));
        finish(s
          ? { key: item.key, label: item.label, ok: true, status: s, via: "onerror 带 status", body: detailOf(d) }
          : { key: item.key, label: item.label, ok: false, status: 0, via: "onerror", body: detailOf(d) });
      }
    });
  });

  const verdict = (r) => {
    const by = (k) => r.find((x) => x.key === k);
    const a = by("wildcard"), b = by("declared"), c = by("undeclared");
    if (!b.ok) return "环境异常：连明确声明的域名都未收到响应，先查网络与 @connect 授权弹窗，本次结果不足以下结论。";
    if (a.ok && c.ok) return "① 通配符放行，且管理器不严格检查 @connect：BYOC（用户自带 Upstash 等任意域名）在亚瑟上无障碍。";
    if (a.ok && !c.ok) return "② 通配符放行，且管理器严格执行 @connect：BYOC 可行，脚本头部写 @connect *.upstash.io 即可，用户无需手动放行域名。";
    if (!a.ok && !c.ok) return "③ 通配符未放行（明确域名通、通配与未声明域名都不通）：亚瑟只认逐字域名，BYOC 需用户手动放行自己的 Upstash 域名，体验打折；建议改用固定端点或公共同步码。";
    return "④ 结果矛盾（通配不通但未声明域名通）：可能是对照域名自身网络问题，建议复测一次。";
  };

  GM_addStyle(`
    #uaa-probe-box{position:fixed;top:16px;right:16px;z-index:2147483647;width:min(430px,calc(100vw - 32px));
      max-height:80vh;overflow:auto;background:#fff;color:#1b1b1b;border:1px solid #d5d5d5;border-radius:10px;
      box-shadow:0 6px 24px rgba(0,0,0,.18);font:13px/1.6 -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;padding:14px}
    #uaa-probe-box h3{margin:0 0 6px;font-size:15px;font-weight:600}
    #uaa-probe-box .uaa-probe-sub{color:#666;font-size:12px;margin-bottom:10px}
    #uaa-probe-box .uaa-probe-row{padding:8px 0;border-top:1px solid #eee;word-break:break-all}
    #uaa-probe-box .uaa-probe-row b{font-weight:600}
    #uaa-probe-box .uaa-probe-ok{color:#0a7a3c}
    #uaa-probe-box .uaa-probe-no{color:#c02a2a}
    #uaa-probe-box .uaa-probe-note{color:#666;font-size:12px}
    #uaa-probe-box .uaa-probe-verdict{background:#f4f6f8;border-radius:8px;padding:10px;margin:10px 0;word-break:break-all}
    #uaa-probe-box button{font:13px inherit;padding:6px 12px;margin:4px 6px 0 0;border:1px solid #ccc;border-radius:6px;background:#fafafa;cursor:pointer}
    #uaa-probe-box pre{white-space:pre-wrap;word-break:break-all;background:#f7f7f7;padding:10px;border-radius:8px;font-size:12px;margin:8px 0 0}
  `);

  const box = document.createElement("div");
  box.id = "uaa-probe-box";
  box.innerHTML = '<h3>@connect 通配符只读验证</h3>' +
    '<div class="uaa-probe-sub">三次 GET，均不带 body、不写任何数据。点下面的按钮开始。</div>' +
    '<button id="uaa-probe-run">开始检测</button><button id="uaa-probe-copy">复制结果</button><button id="uaa-probe-close">关闭</button>' +
    '<div id="uaa-probe-out"></div>';
  document.body.appendChild(box);

  const out = box.querySelector("#uaa-probe-out");
  let report = "";
  box.querySelector("#uaa-probe-close").addEventListener("click", () => box.remove());
  box.querySelector("#uaa-probe-copy").addEventListener("click", () => {
    const text = report || "尚未检测";
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
    out.insertAdjacentHTML("beforeend", '<div class="uaa-probe-note">已尝试复制，若失败请长按下方文本手动复制。</div>');
  });
  box.querySelector("#uaa-probe-run").addEventListener("click", async () => {
    out.innerHTML = '<div class="uaa-probe-note">检测中…</div>';
    const results = [];
    for (const item of PROBES) {
      const r = await probe(item);
      results.push(r);
      out.innerHTML = results.map((x) =>
        '<div class="uaa-probe-row"><b>' + x.label + '</b> ' +
        (x.ok ? '<span class="uaa-probe-ok">✓ HTTP ' + x.status + '</span>' : '<span class="uaa-probe-no">✗ 未收到响应</span>') +
        '<div class="uaa-probe-note">' + x.via + ' · ' + x.body + ' · ' + item.note + '</div></div>'
      ).join("") + '<div class="uaa-probe-note">检测中…</div>';
    }
    const handler = (typeof GM_info !== "undefined" && GM_info.scriptHandler) || "未知管理器";
    const head = "@connect 通配符只读验证 | 管理器：" + handler + "\n";
    const lines = results.map((x) =>
      (x.ok ? "✓ " : "✗ ") + x.label + (x.ok ? " → HTTP " + x.status : " → 未收到响应") + "（" + x.via + "）"
    );
    report = head + lines.join("\n") + "\n结论：" + verdict(results);
    out.innerHTML = results.map((x) =>
      '<div class="uaa-probe-row"><b>' + x.label + '</b> ' +
      (x.ok ? '<span class="uaa-probe-ok">✓ HTTP ' + x.status + '</span>' : '<span class="uaa-probe-no">✗ 未收到响应</span>') +
      '<div class="uaa-probe-note">' + x.via + ' · ' + x.body + '</div></div>'
    ).join("") + '<div class="uaa-probe-verdict"><b>结论：</b>' + verdict(results) + '</div>' +
      '<pre>' + report.replace(/</g, "&lt;") + '</pre>';
    console.log("[UAA probe]\n" + report);
  });
})();
