import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../uaa-full-book-titles.user.js", import.meta.url),
  "utf8",
);

// 版本号只校验「语义化版本 + 可选 -dev.N 后缀」的格式，不写死具体数字：
// 写死会让每次发布（dev 或正式版 bump）都误报失败。
assert.match(source, /@version\s+\d+\.\d+\.\d+(?:-dev\.\d+)?\s*$/m, "version must be semver with optional -dev.N suffix");
assert.match(source, /@grant\s+GM_addStyle/);
const iconMatch = source.match(
  /^\/\/ @icon\s+data:image\/x-icon;base64,([A-Za-z0-9+/=]+)$/m,
);
assert.ok(iconMatch, "missing embedded ICO data URI");
const iconBytes = Buffer.from(iconMatch[1], "base64");
assert.equal(iconBytes.length, 4286, "unexpected embedded icon size");
assert.deepEqual(
  [...iconBytes.subarray(0, 4)],
  [0, 0, 1, 0],
  "invalid ICO signature",
);
assert.match(
  source,
  /@downloadURL\s+\S*uaa-full-book-titles\.user\.js/,
);
assert.match(
  source,
  /@updateURL\s+\S*uaa-full-book-titles\.user\.js/,
);
assert.match(source, /@match\s+\*:\/\/vip261112\.com\/\*/);
assert.match(source, /@match\s+\*:\/\/\*\.vip261112\.com\/\*/);
assert.match(source, /@include\s+\/\^https\?:\\\/\\\//);

for (const selector of [
  'a.cn-lcard[href*="/novel/intro"] .cn-lcard__t',
  'a.cn-lcard[href*="/novel/intro"] .cn-lcard__h:has(> .cn-lcard__fr)',
  'a.cn-lcard[href*="/novel/intro"] .cn-lcard__ch',
  '#detail .nd-t2',
  '#detail .nd-latest > b',
  'a.cn-lcard[href*="/novel/intro"] .cn-lcard__ch',
  'a.cn-poster[href*="/novel/intro"] .cn-poster__cap .t',
  'a.cn-poster[href*="/novel/intro"] .cn-poster__info .t',
  '#favGridN.cl-grid',
  '#favGridN.cl-grid .cl-card',
  '#favGridN.cl-grid .cl-card .cn-lcard__cv',
  '#favGridN.cl-grid .cl-card .cn-lcard__meta',
]) {
  assert.ok(source.includes(selector), `missing selector: ${selector}`);
}

for (const declaration of [
  "white-space: normal !important",
  "text-overflow: clip !important",
  "-webkit-line-clamp: unset !important",
  "overflow-wrap: anywhere !important",
  "height: auto !important",
  "width: 100% !important",
  "max-width: 100% !important",
  "min-width: 0 !important",
  "flex: 1 1 auto !important",
  "text-align: left !important",
]) {
  assert.ok(source.includes(declaration), `missing declaration: ${declaration}`);
}

assert.match(
  source,
  /#detail \.nd-latest\s*\{[^}]*white-space:\s*normal !important;/s,
  "the detail latest row must allow the chapter title to wrap",
);
assert.match(
  source,
  /#detail \.nd-latest > b\s*\{[\s\S]*?white-space:\s*normal !important;/,
  "the detail chapter title must remain wrappable",
);
assert.match(source, /-webkit-line-clamp:\s*2 !important;/, "latest and directory names must be limited to two lines");
assert.match(source, /#detail \.ndc-name/, "chapter directory names must use the two-line limit");
assert.match(source, /\.cn-lcard__fr\s*\{[^}]*white-space:\s*nowrap !important;/s, "original-first badge must stay together");
assert.match(source, /aspect-ratio:\s*2 \/ 3 !important;/, "book covers must keep the reference portrait ratio");
assert.match(source, /line-height:\s*1\.35 !important;/, "title line spacing must match the reference card");
assert.match(source, /flex:\s*0 0 26% !important;/, "cover column must match the reference proportion");
assert.match(
  source,
  /a\.cn-lcard\[href\*="\/novel\/intro"\] \.cn-lcard__ch\s*\{[^}]*-webkit-line-clamp:\s*2 !important;/s,
  "list chapter names must be limited to two lines",
);
assert.match(source, /-webkit-line-clamp:\s*3 !important;/, "book descriptions must have enough room for three lines");
assert.match(source, /a\.cn-lcard\[href\*="\/novel\/intro"\] \.cn-lcard__ch\s*\{[^}]*max-height:\s*2\.5em !important;/s, "list chapter names must reserve exactly two lines");
assert.match(source, /a\.cn-lcard\[href\*="\/novel\/intro"\] \.cn-lcard__ch\s*\{[^}]*overflow-wrap:\s*anywhere !important;/s, "list chapter names must wrap long words");

for (const selector of [".uaa-latest {", ".uaa-latest__label {", ".uaa-latest__ch {"]) {
  assert.ok(source.includes(selector), `missing collection latest selector: ${selector}`);
}
assert.match(
  source,
  /\.uaa-latest__ch\s*\{[^}]*-webkit-line-clamp:\s*2 !important;/s,
  "collection latest chapter must be limited to two lines",
);
assert.match(
  source,
  /\.uaa-latest__ch\s*\{[^}]*max-height:\s*2\.5em !important;/s,
  "collection latest chapter must reserve exactly two lines",
);
assert.match(
  source,
  /#favGridN\.cl-grid \.cl-card \.cn-lcard__by\.uaa-latest[^{]*\{[^}]*display:\s*flex !important;/s,
  "collection latest line must keep the label next to the chapter name",
);
assert.match(source, /className = "cn-lcard__by uaa-latest"/, "collection latest line must use the two-part layout");
assert.match(source, /className = "uaa-latest__ch"/, "collection latest chapter must use its own element");
assert.match(source, /#favGridN\.cl-grid \.cl-card \.cn-lcard__meta[^{]*\{[^}]*display:\s*none !important;/s, "collection icon statistics must be hidden on mobile");
assert.match(source, /#favGridN\.cl-grid \.cl-card \.cl-mini__v[^{]*\{[^}]*display:\s*none !important;/s, "collection view and favorite statistics must be hidden on mobile");
assert.match(source, /@media\s*\(max-width:\s*767px\)/, "collection overrides must be mobile-only");
assert.match(source, /#favGridN\.cl-grid \.cl-card \.cn-lcard__by[^{]*\{[^}]*display:\s*block !important;/s, "collection authors must remain visible");
assert.match(source, /#favGridN\.cl-grid \.cl-card \.cn-lcard__catlink[^{]*\{[^}]*font-size:\s*inherit !important;/s, "collection category must match author size");
assert.match(source, /#detail \.nd-latest\s*\{[^}]*font-size:\s*11\.5px !important;/s, "detail latest label must match the list card font size");
assert.match(source, /#detail \.nd-latest\s*\{[^}]*flex-wrap:\s*wrap !important;/s, "detail latest row must wrap");
assert.match(source, /#detail \.nd-latest > b\s*\{[^}]*color:\s*rgb\(199, 196, 206\) !important;/s, "detail chapter title color must match the list card");
assert.match(source, /#detail \.nd-latest > b\s*\{[^}]*min-width:\s*140px !important;/s, "detail chapter title must keep the list-card width");
assert.match(source, /#detail \.nd-latest > b\s*\{[^}]*webkit-line-clamp:\s*2 !important;/s, "detail chapter title must be limited to two lines");
assert.match(source, /#detail \.nd-latest > b\s*\{[^}]*overflow:\s*hidden !important;/s, "detail chapter title must clip the extra lines");
assert.match(source, /#detail \.nd-latest > b\s*\{[^}]*text-overflow:\s*ellipsis !important;/s, "detail chapter title must end with an ellipsis");
assert.match(source, /#detail \.nd-latest \.tm\s*\{[^}]*margin-left:\s*0 !important;/s, "detail time must sit next to the chapter name");
assert.match(source, /#detail \.nd-hero__in\s*\{[^}]*grid-template-columns:\s*96px minmax\(0, 1fr\) !important;/s, "mobile detail must widen the info column");
assert.match(source, /#detail \.nd-cover\s*\{[^}]*width:\s*96px !important;/s, "mobile detail cover must be 96px");
assert.match(source, /#detail \.nd-latest \.nd-go\s*\{[^}]*display:\s*none !important;/s, "mobile detail arrow must be hidden");
assert.match(source, /#detail \.nd-latest\s*\{[^}]*flex-wrap:\s*nowrap !important;/s, "mobile detail latest row must not wrap");
assert.match(source, /#detail \.nd-latest\s*\{[^}]*gap:\s*0 !important;/s, "latest label and chapter must have no gap");
assert.match(source, /#detail \.nd-latest > b\s*\{[^}]*margin-right:\s*0 !important;/s, "chapter must touch the time");

assert.match(source, /@grant\s+GM_getValue/);
assert.match(source, /@grant\s+GM_setValue/);
assert.match(source, /member\/collect/);
assert.match(source, /\.cn-lact--go/);
assert.match(source, /uaa-fav-tabs/);
assert.match(source, /"reading"/);
assert.match(source, /"following"/);
assert.match(source, /"finished"/);

assert.match(source, /GM_registerMenuCommand/);
assert.match(source, /"uaa-config"/);
assert.match(source, /"uaa-read-progress"/);
assert.match(source, /UAA_CHAPTER/);
assert.match(source, /"uaa-fav-all"/);
assert.match(source, /favCrossPage/);
assert.match(source, /favLayout/);
assert.match(source, /FAV_LAYOUTS/);
assert.match(source, /"rows"/);
assert.match(source, /"shelf"/);
assert.match(source, /detailLatest/);
for (const marker of ["FAVGRID", "FAVROWS", "FAVSHELF"]) {
  assert.match(source, new RegExp("/\\*UAA:" + marker + ":START\\*/"), `missing ${marker} block`);
  assert.match(source, new RegExp("/\\*UAA:" + marker + ":END\\*/"), `missing ${marker} end marker`);
}
assert.match(source, /\/\*UAA:D1:START\*\//);
assert.match(source, /"uaa-settings"/);

assert.match(source, /GM_xmlhttpRequest/);
assert.match(source, /dav\.jianguoyun\.com/);
assert.match(source, /"uaa-webdav"/);
assert.match(source, /syncProgress/);
assert.match(source, /scheduleSync/);

/* 设置开关按标记整段裁剪 CSS，每段必须自带闭合花括号，否则后续规则会落进错误的 @media。 */
const cssStart = source.indexOf("let uaaCss = `") + "let uaaCss = `".length;
const cssEnd = source.indexOf("\n`;", cssStart);
assert.ok(cssStart > 0 && cssEnd > cssStart, "cannot locate the injected CSS template");
const fullCss = source.slice(cssStart, cssEnd);
const braceBalance = (css) => (css.match(/\{/g) || []).length - (css.match(/\}/g) || []).length;
assert.equal(braceBalance(fullCss), 0, "injected CSS must be brace-balanced");
for (const key of ["FAVGRID", "FAVROWS", "FAVSHELF", "D1", "D2", "D3", "TAB"]) {
  const stripped = fullCss.replace(
    new RegExp("/\\*UAA:" + key + ":START\\*/[\\s\\S]*?/\\*UAA:" + key + ":END\\*/", "g"),
    "",
  );
  assert.equal(
    braceBalance(stripped),
    0,
    `removing the ${key} block must keep the stylesheet brace-balanced`,
  );
}

/* 收藏页布局：行式 / 书架 两套规则必须各自完整可裁剪。 */
assert.match(
  source,
  /#uaa-fav-all \.cl-card\s*\{[^}]*display:\s*flex !important;[^}]*flex-direction:\s*row !important;/s,
  "row layout must lay each card out horizontally",
);
assert.match(
  source,
  /#uaa-fav-all \.cl-card \.cn-lcard__cv\s*\{[^}]*flex:\s*0 0 48px !important;[^}]*height:\s*72px !important;/s,
  "row layout covers must be 48x72 thumbnails",
);
assert.match(
  source,
  /#uaa-fav-all \.cl-card \.cn-lcard__t\s*\{[^}]*font-size:\s*15px !important;/s,
  "row layout titles must be 15px",
);
assert.match(
  source,
  /\.cl-card\.uaa-unread \.cn-lcard__t::before\s*\{[^}]*border-radius:\s*50% !important;/s,
  "unread books must be marked with a dot instead of a whole text line",
);
assert.match(
  source,
  /\.cl-card \.cn-lcard__by\.uaa-unread\s*\{[^}]*display:\s*none !important;/s,
  "the empty unread line must be hidden in the row layout",
);
assert.match(
  source,
  /#uaa-fav-all \.cl-card \.cl-mini\s*\{[^}]*position:\s*absolute !important;[^}]*right:\s*12px !important;/s,
  "row layout must pin the update time to the card corner",
);
assert.match(
  source,
  /grid-template-columns:\s*repeat\(4, minmax\(0, 1fr\)\) !important;/,
  "shelf layout must show four columns",
);
assert.match(
  source,
  /\.cl-card \.cn-lcard__cv::after\s*\{[^}]*width:\s*var\(--uaa-progress, 0%\) !important;/s,
  "shelf layout must render the reading progress bar",
);
assert.match(source, /--uaa-progress/, "progress bar value must be written by the script");
assert.match(source, /data-uaa-layout/, "settings panel must expose the layout selector");
assert.match(source, /applyResume/, "resume state must also be written as classes");
assert.match(source, /renderProgress/, "reading progress must be rendered from TOC data");
assert.match(source, /progressOf/, "reading progress must come from the TOC / recorded absolute chapter number");
assert.match(source, /fetchToc/, "the chapter list must be fetched instead of parsed from the card title");
assert.match(source, /#detail \.ndc-row/, "the TOC rows carry data-no (absolute chapter number)");
assert.match(source, /data-no/, "absolute chapter numbers come from the data-no attribute");
assert.match(source, /chapter\.chapterCount/, "the chapter page must record the book's total chapter count");
assert.match(source, /uaa-toc:/, "fetched TOCs must be cached per book");
/* 布局样式用 !important 接管容器 display，Tab 显隐必须用内联 !important 才能生效。 */
assert.match(
  source,
  /setProperty\("display", "none", "important"\)/,
  "tab switching must override the layout display with inline !important",
);
assert.match(source, /setVisible\(view, !showAll\)/, "the custom view must toggle through setVisible");
assert.match(source, /setVisible\(grid, showAll\)/, "the site grid must toggle through setVisible");
assert.match(source, /setVisible\(document\.querySelector\("\.mc-pager"\), showAll\)/, "the site pager must toggle through setVisible");

/* 收藏页「最新：」后的章节名只显示一行（行式与三列都要钳到 1 行）。 */
const clamps = [...source.matchAll(/\.uaa-latest__ch\s*\{[^}]*-webkit-line-clamp:\s*(\d+) !important;/g)].map((m) => m[1]);
assert.ok(clamps.length >= 2, "row and grid layouts must both clamp the chapter name");
assert.ok(
  clamps.filter((n) => n === "1").length >= 2,
  "collection layouts must clamp the latest chapter to a single line",
);
assert.match(source, /\.uaa-progress\s*\{[^}]*display:\s*flex !important;/s, "row layout must render the progress row");
assert.match(source, /\.uaa-progress__fill\s*\{[^}]*width:\s*var\(--uaa-progress, 0%\) !important;/s, "progress fill must follow the computed percentage");
assert.match(source, /" · 未读 "/, "progress row must show the remaining chapter count");
assert.match(source, /className = "uaa-progress"/, "progress row must be built by the script");

/* 行式布局右下角显示书本字数：从卡片现有字数或 data-sort-words 取值，不额外打详情页。 */
assert.match(source, /const wordCountOf = \(card\) => \{/, "word count must be read from the card");
assert.match(source, /className = "uaa-wc"/, "row layout must inject a dedicated word-count node");
assert.match(
  source,
  /\.cl-card \.uaa-wc\s*\{[^}]*position:\s*absolute !important;[^}]*right:\s*12px !important;[^}]*bottom:\s*9px !important;/s,
  "word count must be pinned to the bottom-right corner of each row",
);
assert.match(source, /\.cl-card \.cn-lcard__wc\s*\{[^}]*display:\s*none !important;/s, "inline word count must be hidden in row layout");
{
  const start = source.indexOf("const wordCountOf = (card) => {");
  const end = source.indexOf('const WORD_COUNT_KEY = "uaa-word-count";', start);
  assert.ok(start > 0 && end > start, "cannot locate wordCountOf helper");
  const wordCountOf = new Function(`${source.slice(start, end)}; return wordCountOf;`)();
  const card = (wc, words) => ({
    querySelector: (selector) => (selector === ".cn-lcard__wc" && wc ? { textContent: wc } : null),
    getAttribute: () => words,
  });
  assert.equal(wordCountOf(card(" 3.64万字 ", "36375")), "3.64万字", "use the site's formatted word count first");
  assert.equal(wordCountOf(card(null, "36375")), "3.64万字", "fall back to data-sort-words");
  assert.equal(wordCountOf(card(null, "0")), "", "cards without word count show nothing");
}
assert.match(source, /const WORD_COUNT_KEY = "uaa-word-count"/, "word counts must be cached across sessions");
assert.match(source, /querySelectorAll\("\.nd-stats \.nd-stat"\)/, "detail page stats must be parsed for word count");
assert.match(source, /const ensureWordCount = \(card\) => \{/, "missing card word counts must trigger lazy detail lookup");
assert.match(source, /if \(wordCountCache\[card\.id\]\) applyWordCountToCards\(card\.id, wordCountCache\[card\.id\]\)/, "recreated cards must reuse cached word counts");
{
  const start = source.indexOf("const parseDetailWordCount = (html) => {");
  const end = source.indexOf("const applyWordCountToCards = (id, text) => {", start);
  assert.ok(start > 0 && end > start, "cannot locate parseDetailWordCount helper");
  const DOMParserStub = class {
    parseFromString() {
      return {
        querySelectorAll: () => [{
          querySelector: (selector) => (
            selector === ".l" ? { textContent: "字数" } : selector === ".n" ? { textContent: "226.3万" } : null
          ),
        }],
      };
    }
  };
  const parseDetailWordCount = new Function("DOMParser", `${source.slice(start, end)}; return parseDetailWordCount;`)(DOMParserStub);
  assert.equal(parseDetailWordCount("<html></html>"), "226.3万", "detail lookup must read the 字数 stat value");
}

/* 浅色主题：站点切到 data-theme="light" 时，脚本自定义颜色必须跟着换（否则白底白字）。 */
assert.match(
  source,
  /html\[data-theme="light"\] \.uaa-fav-tabs button \{[^}]*color:\s*rgba\(31, 29, 36, 0\.66\) !important;/s,
  "collection tabs must switch to dark text in the light theme",
);
assert.match(
  source,
  /html\[data-theme="light"\] \.uaa-fav-tabs button\.is-on \{[^}]*color:\s*#d81b45 !important;/s,
  "the active collection tab must stay readable on a light background",
);
assert.match(
  source,
  /html\[data-theme="light"\] #uaa-fav-all \.cl-card \.cn-lcard__by\s*\{[^}]*color:\s*rgb\(88, 86, 98\) !important;/s,
  "the 读到/最新 lines must darken in the light theme",
);
assert.match(
  source,
  /html\[data-theme="light"\] #uaa-fav-all \.cl-card \.uaa-latest__label\s*\{[^}]*color:\s*rgb\(111, 108, 122\) !important;/s,
  "the 最新 label must darken in the light theme",
);
/* 详情页 hero 在浅色主题下仍是深色背景，这里必须保持原来的浅色文字，不要再改成深色。 */
assert.doesNotMatch(
  source,
  /html\[data-theme="light"\] #detail \.nd-latest/,
  "the detail hero keeps a dark backdrop in both themes, so its colors must not be flipped",
);
assert.match(
  source,
  /html\[data-theme="light"\] #uaa-fav-all \.cl-card \.uaa-progress__bar\s*\{[^}]*background:\s*rgba\(31, 29, 36, 0\.12\) !important;/s,
  "the progress track must be visible on a light background",
);

/* 目录解析：站点服务端 HTML 不带 data-no，按目录顺序兜底；总章数兜底「全 N 章」。 */
assert.match(source, /index \+ 1/, "TOC row order must be the fallback absolute chapter number");
assert.match(source, /全\\s\*\(\\d\+\)\\s\*\[章集话回\]/, "the declared chapter/episode total must be a fallback for novel, audio and comic");
assert.match(source, /const tocGrew = \(cached, card\) =>/, "a book with new chapters must refresh its cached TOC");
assert.match(source, /if \(card\.latest && cached\.latest && normText\(card\.latest\) !== normText\(cached\.latest\)\) return true;/, "the cached TOC must be refreshed when the card's latest chapter differs");
assert.match(source, /return cardNo != null && cardNo > \(Number\(cached\.total\) \|\| 0\);/, "a latest chapter beyond the cached total must also refresh the TOC");
assert.match(source, /if \(!needsTotal && !stale && !grown\) return;/, "an updated book must not be skipped just because a local total exists");
assert.match(source, /const node = root\.querySelector\("\.uaa-latest__ch"\) \|\| root\.querySelector\("\.cn-lcard__ch"\)/, "the latest chapter must be read from its own node, not from the whole card text");
assert.match(source, /const latestNo = chapterNo\(latestHint\) \|\| 0;/, "the card latest chapter must be able to raise the known total");
assert.match(source, /const total = Math\.max\(toc \? toc\.total : \(local \? local\.total : 0\), latestNo\);/, "a chapter past the cached total must stay unread, not caught up");
assert.match(source, /const info = progressOf\(id, resumeTextOf\(id\), latest\)/, "classification must reuse the TOC-based progress");
assert.match(source, /const reached = Math\.max\(local \? local\.max : 0, info \? info\.max : 0\)/, "classification must go by the watermark only: the account history「续读」is a recent-read pointer, not proof a chapter was finished");
assert.match(source, /if \(reached < total\) return "reading"/, "classification must compare the watermark with the real total");
assert.match(source, /const remoteNo = historyNoOf\(id\)/, "classification must still read the account history (for the resume line and the TOC-less fallback)");
assert.match(source, /const reclassify = \(\)/, "tabs must be reclassified once TOC data arrives");

/* 章节页：只有滚到本章底部（并在底部停留片刻）才写入进度。 */
assert.match(source, /watchChapterEnd/, "chapter pages must watch the end of the chapter instead of recording on entry");
assert.match(source, /markAtBottom/, "the bottom-of-chapter behaviour must be a setting");
assert.match(source, /tailVisible/, "the watcher must detect that the chapter tail is on screen");
assert.match(source, /CHAPTER_TAIL_GAP/, "a small tolerance must be allowed for the scroll gap");
assert.match(source, /dwellTimer = setTimeout\(commitOnce, 600\)/, "the tail must stay visible briefly before recording");
assert.match(source, /document\.addEventListener\("scroll", schedule, true\)/, "the reader scrolls inside a container, so the listener must use capture");
assert.match(source, /commitChapterProgress/, "the progress write must go through one helper");
assert.match(source, /uaa-read-toast/, "recording must give visible feedback");
assert.ok(!/\n  recordChapterProgress\(\);/.test(source.split("const recordChapterProgress = () => {")[1].split("recordChapterProgress();")[0]), "the recorder must not commit synchronously");


/* 同步可靠性（1.3.1-dev.27）：卸载兜底上传、收藏页回写、水位线、失败可见、If-Match。 */
assert.match(source, /uaa-webdav-state/, "sync failures must be persisted, not swallowed");
assert.match(source, /window\.addEventListener\("pagehide", flushOnLeave\)/, "a chapter page can be unloaded before the debounce fires, so the push must be flushed on pagehide");
assert.match(source, /visibilityState === "hidden"/, "the flush must also run when the tab is hidden");
assert.match(source, /const pushMerged = async/, "uploads must retry through one merge helper");
assert.match(source, /If-Match/, "uploads must carry If-Match so a stale map cannot overwrite another device");
assert.match(source, /result\.status !== 412 && result\.status !== 409 && result\.status !== 428/, "conflicting uploads must be retried after re-merging");
assert.match(source, /const diverged = !!remote && signatureOf\(loadProgress\(\)\) !== signatureOf\(remote\.map\)/, "the collection page must write back when its local records diverge from the remote file");
assert.match(source, /const reconcileFromHistory = \(/, "the account-level history must be able to heal a lagging local record");
assert.match(source, /const normalizeEntry = \(/, "progress entries must be normalised before merging");
assert.match(source, /total: next\.total \|\| prev\.total/, "the merge must keep total instead of dropping it");
assert.match(source, /const max = Math\.max\(no, previous \? previous\.max : 0\)/, "writing a chapter must keep the watermark");
assert.match(source, /const left = Math\.max\(0, info\.total - info\.max\)/, "未读 must be counted from the watermark alone: a chapter opened but not read to the bottom is still unread");
assert.match(source, /· 已追平/, "a caught-up book re-read from an early chapter must still show it is caught up");
assert.match(source, /const refreshResume = \(/, "the resume line must be redrawn after reconciliation");
assert.match(source, /data-uaa-diag/, "the settings panel must offer a sync diagnosis");
assert.match(source, /SYNC_MIN_GAP/, "uploads must be rate limited (the WebDAV provider caps request frequency)");
assert.match(source, /const signature = progressSignature\(\);\n    if \(signature === lastPushedSignature\) return;/, "an unchanged map must not be uploaded again");

/* 1.3.1-dev.28：账号历史参与分类/进度；无本地记录的书也能从历史补一条；Tab 徽标可重建。 */
assert.match(source, /const historyNoOf = \(id\) =>/, "the account history must be able to supply a chapter number");
assert.match(source, /const total = Math\.max\(toc \? toc\.total : \(local \? local\.total : 0\), latestNo\)/, "a grown TOC must be able to raise the known total");
assert.match(source, /本机从没读过这本，但站点历史里有/, "a book missing locally must be healed from the account history");
assert.match(source, /const syncTabBadges = \(\),|const syncTabBadges = \(\) =>/, "tab badges must be refreshable after reconciliation");
assert.match(source, /const previous = document\.querySelector\("\.uaa-fav-tabs"\);\n      if \(previous\) previous\.remove\(\);/, "the tab bar must be rebuildable instead of silently returning early");

/* 1.3.1-dev.30：收藏页「小说 / 有声 / 漫画」共用分类 Tab，进度/历史/目录缓存按类型隔离。 */
assert.match(source, /const FAV_TYPES = \{[\s\S]*?grid: "favGridN"[\s\S]*?grid: "favGridA"[\s\S]*?grid: "favGridC"/, "each favourite type must map to its own grid container");
assert.match(source, /new URLSearchParams\(location\.search\)\.get\("type"\)/, "favourite type must come from the URL parameter");
assert.match(source, /uaaCss\.split\("#favGridN"\)\.join\("#" \+ FAV_GRID_ID\)/, "collection layout CSS must target the active type's grid");
assert.match(source, /document\.getElementById\(FAV_GRID_ID\)/, "the collection grid must be discovered by type, not hardcoded to favGridN");
assert.match(source, /const storeId = \(id\) => \(favType === 1 \? String\(id\) : favType \+ ":" \+ id\)/, "non-novel progress keys must be namespaced by type");
assert.match(source, /"\/member\/history\?type=" \+ favType \+ "&page="/, "account history must be read for the current content type");
assert.match(source, /"\/member\/collect\?sub=fav&type=" \+ favType \+ "&sort=1&asc=0&keyword=&page="/, "cross-page collection must fetch the current content type");
assert.match(source, /uaa-fav-history:"[\s\S]*?:t" \+ favType/, "history cache must be isolated per content type");
assert.match(source, /第\\s\*\(\\d\+\)\\s\*\[章集话回\]/, "chapter numbers must accept 章, 集, 话 and 回");
assert.match(source, /const cardDetailPath = \(card\) =>/, "detail URL must follow the card link so audio/comic TOCs are fetched from the right page");
assert.match(source, /fetch\(\(detailPath \|\| FAV_TYPES\[favType\]\.path\) \+ "\?id=" \+ id/, "TOC fetch must use the type-specific detail path");
assert.match(source, /const total = Math\.max\(rows\.length, declared, latestNo\)/, "TOC total must fall back to the card count and latest episode number");
assert.match(source, /tocCache\[storeId\(id\)\] = data/, "TOC cache must be namespaced by type");
assert.match(source, /localProgress\[storeId\(id\)\]/, "progress lookups must use the namespaced key");
assert.match(source, /const CHAPTER_TYPE = chapterPath === "\/comic\/chapter" \? 3/, "comic chapter pages must be recognised");
assert.match(source, /chapterPath === "\/audio\/chapter" \|\| chapterPath === "\/audio\/play"/, "audio player pages must be recognised");
assert.match(source, /el\.addEventListener\("ended", finish\)/, "an audio episode must be marked read only after playback ends");
assert.match(source, /CHAPTER_TYPE === 2 \? "集" : CHAPTER_TYPE === 3 \? "话" : "章"/, "the progress toast must use the right unit");
assert.ok(source.includes("小说 / 有声 / 漫画：阅读中 / 追更 / 已读完"), "the settings label must mention all three tabs");

/* 收藏页首屏性能：缓存快照 + 当前页跳过 + 限并发 + 同步/重分类不挡渲染。 */
assert.match(source, /const currentFavPage = Math\.max\(1, parseInt\(new URLSearchParams\(location\.search\)\.get\("page"\)/, "cross-page refresh must skip the page already present in the DOM");
assert.match(source, /if \(page !== currentFavPage\) pages\.push\(page\);/, "the current page must not be fetched again");
assert.match(source, /const mapWithLimit = async \(items, limit, worker\) =>/, "cross-page fetches must be concurrency-limited");
assert.match(source, /const CARD_CACHE_TTL = 10 \* 60 \* 1000/, "favourite card snapshots must use a bounded cache");
assert.match(source, /const cardsCacheKey = "uaa-fav-cards:"/, "card snapshots must be cached per user, type and layout");
assert.match(source, /const CARD_CACHE_SOFT_TTL = 2 \* 60 \* 1000[\s\S]*?Date\.now\(\) - cached\.ts >= CARD_CACHE_SOFT_TTL/, "a soft TTL must trigger background refresh without blocking first paint");
assert.match(source, /const loadHistory = \(onUpdated\) => \{[\s\S]*?Promise\.resolve\(\)\.then\(\(\) => refreshHistory\(onUpdated\)\)/, "history must be stale-while-revalidate");
assert.match(source, /const queueSync = \(direction\) => \{/, "sync pull must be queued instead of blocking first paint");
assert.match(source, /const scheduleUiRefresh = \(\) => \{/, "TOC arrivals must batch reclassification");
assert.match(source, /document\.createDocumentFragment\(\)/, "cards must be appended to the grid in one fragment");

/* 真机验证：漫画章节页用 UAA_COMIC_CHAPTER，有声播放器内嵌在 /audio/intro 详情页。 */
assert.match(source, /const AUDIO_DETAIL = chapterPath === "\/audio\/intro"/, "audio progress must be recorded on the embedded player page");
assert.match(source, /const recordAudioDetailProgress = \(\) =>/, "audio episodes must be tracked through the detail-page player");
assert.match(source, /value\.comicId\)\) return value/, "UAA_COMIC_CHAPTER must be found by the UAA_* global scan");
assert.match(source, /chapter\.chapterCount \|\| chapter\.total/, "comic chapters carry total instead of chapterCount");
assert.match(source, /document\.addEventListener\("ended", \(event\) =>/, "media events must be captured at document level so a replaced audio element still counts");
assert.match(source, /if \(!detail \|\| !detail\.resourceId\)/, "the audio listener must attach before the player element exists");

/* 设置面板层级与通道表单分组：z-index 上限、事件隔离、滚动链、按通道隐藏。 */
assert.match(
  source,
  /#uaa-settings\s*\{[^}]*z-index:\s*2147483647 !important;/s,
  "the settings overlay must use the maximum z-index so site overlays cannot sit above it",
);
assert.doesNotMatch(source, /z-index:\s*99999 !important/, "the old 99999 overlay level must be gone");
assert.match(source, /#uaa-settings \[hidden\]\s*\{\s*display:\s*none !important;/s, "channel groups need an !important hidden rule");
assert.match(source, /overscroll-behavior:\s*contain !important;/, "panel scrolling must not chain to the page behind it");
assert.match(source, /touch-action:\s*none !important;/, "the mask must not trigger pull-to-refresh");
assert.match(source, /event\.stopPropagation\(\), \{ passive: true \}\)/, "panel events must be isolated from global page listeners");
assert.match(source, /const showPanel = \(panel\) =>/, "opening the panel must lock body scroll");
assert.match(source, /const applyChannel = \(\) =>/, "switching the upload channel must re-render the form groups");
for (const group of ["upstash", "direct relay", "relay"]) {
  assert.ok(source.includes('data-uaa-channel="' + group + '"'), `missing channel group: ${group}`);
}
assert.match(source, /data-uaa-note/, "transient messages need a note element outside the channel groups");
assert.doesNotMatch(
  source,
  /panel\.querySelector\("\.uaa-settings__note"\)/,
  "transient messages must not target a note that can be hidden with a channel group",
);
assert.match(source, /const effectiveSyncMode = \(/, "the default channel must be shared by the panel and the sync logic");
assert.match(source, /const channelVisible = \(/, "channel group visibility must be a pure, testable function");

/* 每个通道专属字段必须真的落在对应分组内，否则切换通道时隐藏不掉。 */
const panelStart = source.indexOf("'<details class=\"uaa-settings__group\"><summary>同步");
const panelEnd = source.indexOf("\"</details>\" +", panelStart);
assert.ok(panelStart > 0 && panelEnd > panelStart, "cannot locate the sync group markup");
const panelMarkup = source.slice(panelStart, panelEnd);
const groupOpens = [...panelMarkup.matchAll(/data-uaa-channel="([^"]+)"\s*>/g)].map((m) => ({ ch: m[1], i: m.index }));
const groupCloses = [...panelMarkup.matchAll(/'\s*<\/div>'\s*\+/g)].map((m) => m.index);
const ownerOf = (index) => {
  const group = groupOpens.filter((o) => o.i < index).pop();
  if (!group) return null;
  return index < groupCloses.find((c) => c > group.i) ? group.ch : null;
};
for (const [field, expected] of [
  ["upstashUrl", "upstash"], ["upstashToken", "upstash"], ["upstashKey", "upstash"],
  ["url", "direct relay"], ["user", "direct relay"], ["pass", "direct relay"],
  ["relayUrl", "relay"], ["relayToken", "relay"],
]) {
  const match = new RegExp('data-uaa-dav="' + field + '"').exec(panelMarkup);
  assert.ok(match, `missing sync field: ${field}`);
  assert.equal(ownerOf(match.index), expected, `${field} must live in the ${expected} channel group`);
}
/* 通道选择器与自动同步开关要始终可见，不能被分组挡住。 */
for (const field of ["mode", "enabled"]) {
  const match = new RegExp('data-uaa-dav="' + field + '"').exec(panelMarkup);
  assert.ok(match, `missing sync field: ${field}`);
  assert.equal(ownerOf(match.index), null, `${field} must stay outside the channel groups`);
}

console.log("userscript metadata and adaptive-title CSS checks passed");
