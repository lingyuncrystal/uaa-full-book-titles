/*
 * 收藏页分类单测（1.3.1-dev.34）
 * 从源码里抽出分类相关的函数，用假的进度表/目录缓存/卡片节点直接跑，
 * 锁死「读完进追更的书更新了一章，必须回到阅读中」这条链路：
 *   1) 卡片「最新」只取章节节点本身，不把「都市 2.92K… 13小时前收藏」一起吞进来；
 *   2) 卡片「最新」的章号是总章数的硬下限，旧目录/旧本地总数都不能把它压回去；
 *   3) 缓存目录的「最新」与卡片不一致时必须重抓目录（否则总数永远停在旧值）。
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../uaa-full-book-titles.user.js", import.meta.url),
  "utf8",
);

/* 按括号配对抽出一个 `const NAME = ...` 定义，供下面的沙箱拼装。 */
const extract = (name) => {
  const starts = [
    source.indexOf("const " + name + " = "),
    source.indexOf("let " + name + " = "),
  ].filter((index) => index >= 0);
  assert.ok(starts.length, `cannot find ${name} in the userscript`);
  const start = Math.min(...starts);
  const arrow = source.indexOf("=>", start);
  assert.ok(arrow > start, `cannot find the arrow of ${name}`);
  /* 无花括号的简写箭头函数：一直读到行尾分号。 */
  if (source.slice(arrow + 2).trimStart()[0] !== "{") {
    let depth = 0;
    for (let p = arrow + 2; p < source.length; p += 1) {
      const ch = source[p];
      if (ch === "(" || ch === "[" || ch === "{") depth += 1;
      else if (ch === ")" || ch === "]" || ch === "}") depth -= 1;
      else if (ch === ";" && depth === 0) return source.slice(start, p + 1);
    }
    throw new Error("unterminated expression for " + name);
  }
  let depth = 0;
  let i = source.indexOf("{", arrow);
  for (let p = i; p < source.length; p += 1) {
    if (source[p] === "{") depth += 1;
    else if (source[p] === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(start, p + 1) + ";";
    }
  }
  throw new Error("unbalanced body for " + name);
};

/* 卡片节点的假实现：只需要 querySelector + textContent。 */
const fakeCard = ({ latest, by, text }) => {
  const nodes = {
    ".uaa-latest__ch": latest === undefined ? null : { textContent: latest },
    ".cn-lcard__ch": latest === undefined ? null : { textContent: latest },
    ".cn-lcard__by": by === undefined ? null : { textContent: by },
  };
  return {
    textContent: text === undefined ? [latest || "", by || ""].join(" ") : text,
    querySelector: (selector) => nodes[selector] || null,
    querySelectorAll: () => [],
    getAttribute: () => null,
  };
};

const buildHarness = ({ progress = {}, toc = {}, history = {} } = {}) => {
  const body = [
    "const storeId = (id) => String(id);",
    "const localProgress = " + JSON.stringify(progress) + ";",
    "const historyMap = " + JSON.stringify(history) + ";",
    "const tocStore = " + JSON.stringify(toc) + ";",
    extract("normalizeEntry"),
    extract("normText"),
    extract("chapterNo"),
    extract("latestOf"),
    "const readTocCache = (id) => tocStore[storeId(id)] || null;",
    "let resumeText = '';",
    "const resumeTextOf = () => resumeText;",
    extract("matchChapterNo"),
    extract("historyNoOf"),
    extract("progressOf"),
    extract("classify"),
    extract("tocGrew"),
    "return { normalizeEntry, normText, chapterNo, latestOf, readTocCache, progressOf, classify, tocGrew, setResume: (t) => { resumeText = t; } };",
  ].join("\n");
  return new Function(body)();
};

/* 1. 「最新」只取章节节点：整卡正则会把城市、观看量、相对时间一起吞进来。 */
{
  const api = buildHarness();
  const card = fakeCard({ latest: "第21章 卧室里的雌兽总裁", text: "爱欲契约 都市 2.92K 13小时前收藏 200 最新：第21章 卧室里的雌兽总裁 都市 2.92K200" });
  assert.equal(api.latestOf(card), "第21章 卧室里的雌兽总裁");
  /* 「最新：」标签后面的兄弟节点也能取到干净章名。 */
  const label = { textContent: "最新：", nextElementSibling: { textContent: "第7章 试探" } };
  const sibling = {
    textContent: "第7章 试探 都市",
    querySelector: () => null,
    querySelectorAll: () => [label],
  };
  assert.equal(api.latestOf(sibling), "第7章 试探");
  /* 连标签都没有时才退回正则：这种情况下允许带上尾巴，只要求章名在里面。 */
  const bare = { textContent: "最新：第7章 试探 都市", querySelector: () => null, querySelectorAll: () => [] };
  assert.ok(api.latestOf(bare).startsWith("第7章 试探"));
}

/* 2. 读完进追更的书更新了一章：水位线 19，卡片最新第 21 章 → 必须回到 reading。 */
{
  const api = buildHarness({
    progress: { 1: { no: 19, max: 19, total: 19, sort: 19, title: "第19章 小母猪的侍奉与总裁邀约", ts: 1 } },
    toc: { 1: { ts: Date.now(), total: 19, latest: "第19章 小母猪的侍奉与总裁邀约", rows: [{ no: 19, title: "第19章 小母猪的侍奉与总裁邀约", vol: "" }] } },
    history: { 1: "第19章 小母猪的侍奉与总裁邀约" },
  });
  api.setResume("第19章 小母猪的侍奉与总裁邀约");
  const info = api.progressOf(1, "第19章 小母猪的侍奉与总裁邀约", "第21章 卧室里的雌兽总裁");
  assert.equal(info.max, 19, "the watermark must stay at the last chapter read to the bottom");
  assert.equal(info.total, 21, "the card's latest chapter must raise the known total past the stale TOC");
  assert.equal(api.classify(1, "第21章 卧室里的雌兽总裁", false), "reading", "a finished-then-updated book must go back to 阅读中");
}

/* 3. 没有目录缓存、只有旧的本地 total 时，同样靠卡片最新章号判成阅读中。 */
{
  const api = buildHarness({
    progress: { 2: { no: 7, max: 7, total: 7, sort: 7, title: "第7章 公媳旁若无人只顾激情 屋里缠绵悱恻", ts: 1 } },
    history: { 2: "第7章 公媳旁若无人只顾激情 屋里缠绵悱恻" },
  });
  api.setResume("第7章 公媳旁若无人只顾激情 屋里缠绵悱恻");
  const info = api.progressOf(2, "第7章 公媳旁若无人只顾激情 屋里缠绵悱恻", "第9章 清晨");
  assert.equal(info.total, 9, "without a TOC the card latest is the only total hint");
  assert.equal(api.classify(2, "第9章 清晨", false), "reading");
}

/* 4. 没有新章时不能被误判：读到末章的书仍然留在追更。 */
{
  const api = buildHarness({
    progress: { 3: { no: 19, max: 19, total: 19, sort: 19, title: "第19章 小母猪的侍奉与总裁邀约", ts: 1 } },
    toc: { 3: { ts: Date.now(), total: 19, latest: "第19章 小母猪的侍奉与总裁邀约", rows: [] } },
    history: { 3: "第19章 小母猪的侍奉与总裁邀约" },
  });
  api.setResume("第19章 小母猪的侍奉与总裁邀约");
  const info = api.progressOf(3, "第19章 小母猪的侍奉与总裁邀约", "第19章 小母猪的侍奉与总裁邀约");
  assert.equal(info.total, 19);
  assert.equal(api.classify(3, "第19章 小母猪的侍奉与总裁邀约", false), "following");
  assert.equal(api.classify(3, "第19章 小母猪的侍奉与总裁邀约", true), "finished");
}

/* 5. 缓存目录过期判断：卡片「最新」变了、或章号超过缓存总数，都必须触发重抓。
   真实调用点传的是 readCard() 收集出来的记录（带 latest 字段），不是 DOM 节点。 */
{
  const api = buildHarness();
  const card = { latest: "第21章 卧室里的雌兽总裁" };
  assert.equal(api.tocGrew({ total: 19, latest: "第19章 小母猪的侍奉与总裁邀约" }, card), true, "a changed latest must refresh the TOC");
  assert.equal(api.tocGrew({ total: 19, latest: "第19章 小母猪的侍奉与总裁邀约" }, { latest: "第19章 小母猪的侍奉与总裁邀约" }), false, "an unchanged book must not re-fetch");
  assert.equal(api.tocGrew({ total: 9, latest: "" }, { latest: "第12章 新章" }), true, "a chapter past the cached total must refresh the TOC");
  assert.equal(api.tocGrew({ total: 9, latest: "" }, { latest: "" }), false, "a card without a latest chapter cannot prove growth");
  assert.equal(api.tocGrew(null, card), false, "a missing cache is handled by the needsTotal branch");
}

console.log("collection classification checks passed");
