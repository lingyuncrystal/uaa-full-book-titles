// ==UserScript==
// @name         UAA 阅读增强（书名完整 + 收藏分类 + 进度同步）
// @namespace    https://github.com/lingyuncrystal/uaa-full-book-titles
// @version      1.4.8-dev.1
// @description  完整显示 UAA 的小说书名，并让列表、首页与收藏卡片随长标题自动增高；收藏页的小说 / 有声 / 漫画按「阅读中 / 追更 / 已读完」分类并跨页统计；本地阅读进度分「最近阅读点」与「最高已读水位线」两档，支持 Upstash REST / 坚果云 WebDAV 跨端同步与同步诊断；手机端提供行式 / 书架 / 三列三种收藏布局，行式布局每行右下角显示书本字数。
// @author       Alan
// @license      MIT
// @icon         data:image/x-icon;base64,AAABAAEAICAAAAEAIACoEAAAFgAAACgAAAAgAAAAQAAAAAEAIAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAABYAAAAoAAAAMgAAADQAAAA0AAAAMgAAACgAAAAaAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJVDAAFpFYAB76hAAjVwwAI4dEACOPVAAjj1QAI3csAB8q3AAalmQACVG4AAAFWAAAAQAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAn7BAAJ9F4ACfPdAAn7/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAn7/QAI59kABZONAAAHWgAAAEAAAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ+xIACvuxAAr7/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAJ+/8ACN3LAAEzZAAAAE4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvwSAAr80QAK/P8ACvz/AAr8/wAK/P8ACvz/AAn6+wAJ9akACvtiAAr7TgAK/GIACvyfAAr88wAK/P8ACvz/AAr8/wAK/P8ACe7jAAE4ZgAAAEwAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8AAAK+6sACvz/AAr8/wAK/P8ACvz/AAr8/wAJ+PcABZByAAAYAgAAAAAAAAAAAAAAAAAAAAAACvwgAAr8ywAK/P8ACvz/AAr8/wAK/P8ACOTVAAAOWgAAADYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvw6AAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAe/rQAAACoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvsWAAr83QAK/P8ACvz/AAr8/wAK/P8ABq2dAAAAVgAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK/JsACvz/AAr8/wAK/P8ACvz/AAr8/wAJ+/0AA2B0AAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvxOAAr8/wAK/P8ACvz/AAr8/wAJ8+0AAB1eAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvwAAAr81QAK/P8ACvz/AAr8/wAK/P8ACvz/AAn6+wABK2IAAAAaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK+wIACvzbAAr8/wAK/P8ACvz/AAr7/wAFmZEAAABMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK+wgACvzrAAr8/wAK/P8ACvz/AAr8/wAK/P8ACfr7AAEtYgAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK+5cACvz/AAr8/wAK/P8ACvz/AAjWwwAAAFgAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8CgAK/O8ACvz/AAr8/wAK/P8ACvz/AAr8/wAJ+/0AAkhqAAAAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8YgAK/P8ACvz/AAr8/wAK/P8ACfTvAAAIWgAAACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvwKAAr87wAK/P8ACvz/AAr8/wAK/P8ACvz/AAn7/wADZ3YAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvwuAAr8/QAK/P8ACvz/AAr8/wAJ+/0AA2J0AAAAOgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK/AoACvzvAAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AASIhwAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK/AgACvzxAAr8/wAK/P8ACvz/AAr8/wAGrJ0AAABOAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8CgAK/O8ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8ABp2VAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK/MMACvz/AAr8/wAK/P8ACvz/AAjayQAAAFgAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAACvwKAAr87wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAGuKUAAABIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr7iwAK/P8ACvz/AAr8/wAK/P8ACfbxAAAPXAAAACYAAAAAAAAAAAAAAAAAAAAAAAAAAAAK/AoACvzvAAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAfHtwAAAFAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvxSAAr8/wAK/P8ACvz/AAr8/wAK/P8ABG96AAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8CgAK/O8ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8ACNrHAAAAVgAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJ+xwACvz7AAr8/wAK/P8ACvz/AAr8/wAHuacAAABUAAAABAAAAAAAAAAAAAAAAAAAAAAACfsGAAr75wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAI59sAAABYAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8AgAJ+9sACvz/AAr8/wAK/P8ACvz/AAjk1QAAAFgAAAAYAAAAAAAAAAAAAAAAAAAAAAAK/AQACvzlAAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAn07QAACFoAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8owAK/P8ACvz/AAr8/wAK/P8ACfj3AAEwZAAAADAAAAAAAAAAAAAAAAAAAAAAAAr8AAAK/N0ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8ACfv9AAAcXgAAACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvxmAAr8/wAK/P8ACvz/AAr8/wAK/P8ABY+LAAAASAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr81QAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8AA1lwAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK+yoACvz/AAr8/wAK/P8ACvz/AAr8/wAHy7kAAABYAAAACgAAAAAAAAAAAAAAAAAAAAAACvvLAAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAFiocAAAA8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8BAAK/OcACvz/AAr8/wAK/P8ACvz/AAnw5wAABFgAAAAiAAAAAAAAAAAAAAAAAAAAAAAK+78ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAarnQAAAEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8rQAK/P8ACvz/AAr8/wAK/P8ACfv9AANfcgAAADwAAAAAAAAAAAAAAAAAAAAAAAn7sQAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAK/P8AB8m1AAAAVAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACvxsAAr8/wAK/P8ACvz/AAr8/wAK/P8ABrGhAAAAUgAAAAQAAAAAAAAAAAAAAAAACvyjAAr8/wAK/P8ACvz/AAr8/wAK/P8ACvz/AAr8/wAJ58cAAAAyAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAK/CwACvv9AAr8/wAK/P8ACvz/AAr8/wAI49MAAABYAAAAGAAAAAAAAAAAAAAAAAAK/HQACvy7AAr8qQAK/JsACvyPAAr8hQAJ+3gACvx2AAr7WAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr8AgAK+90ACvz7AAr8/wAK/P8ACvz/AAn6+QABMEoAAAAmAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAr7BgAK/BoACvwyAAr7UgAK/HQACfyXAAr8MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////4B///4AD//4AAf/8A4D/+A/gf/gP8D/wH/g/8B/4H/Af+B/wH/wf8B/8H/AP/A/wD/wP8A/8D/AP/g/wD/4H8A/+B/AP/gfwD/8D8A//A/AH/wPwB/8D8Af/gfAH/4H4P/+B/////f///////////////8=
// @downloadURL  https://raw.githubusercontent.com/lingyuncrystal/uaa-full-book-titles/dev/uaa-full-book-titles.user.js
// @updateURL    https://raw.githubusercontent.com/lingyuncrystal/uaa-full-book-titles/dev/uaa-full-book-titles.user.js
// @match        *://vip261112.com/*
// @match        *://*.vip261112.com/*
// @include      /^https?:\/\/(?:[^/]+\.)?uaa[a-z0-9-]*\.com(?::\d+)?(?:\/|$)/
// @run-at       document-start
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_xmlhttpRequest
// @connect      dav.jianguoyun.com
// @connect      uaa-webdav-relay.app.workbuddy.host
// @connect      *.upstash.io
// @noframes
// ==/UserScript==

(function () {
  "use strict";

  const CONFIG_KEY = "uaa-config";
  const FAV_LAYOUTS = { rows: "FAVROWS", shelf: "FAVSHELF", grid: "FAVGRID" };
  /* 收藏页四类内容各有独立容器：小说 favGridN / 有声 favGridA / 漫画 favGridC / 视频 favGridV。
     站点即使带着 type=2 打开，favGridN 仍渲染成「暂无小说收藏」，所以必须按当前类型选容器。 */
  const FAV_TYPES = {
    1: { key: "novel", path: "/novel/intro", grid: "favGridN" },
    2: { key: "audio", path: "/audio/intro", grid: "favGridA" },
    3: { key: "comic", path: "/comic/intro", grid: "favGridC" },
  };
  const urlType = parseInt(new URLSearchParams(location.search).get("type") || "1", 10);
  const FAV_TYPE = FAV_TYPES[urlType] ? urlType : 1;
  const FAV_GRID_ID = FAV_TYPES[FAV_TYPE].grid;
  /* 跨页刷新时要跳过当前 DOM 已有的那一页，避免重复请求；页码来自站点原生分页参数。 */
  const currentFavPage = Math.max(1, parseInt(new URLSearchParams(location.search).get("page") || "1", 10) || 1);
  const CONFIG_DEFAULTS = { favTabs: true, favCrossPage: true, localProgress: true, favLayout: "rows", detailLatest: true, markAtBottom: true };
  let uaaConfig = CONFIG_DEFAULTS;
  let storedConfig = {};
  try { storedConfig = GM_getValue(CONFIG_KEY, {}) || {}; } catch (error) {}
  uaaConfig = Object.assign({}, CONFIG_DEFAULTS, storedConfig);
  /* 旧版只有 favCompact 开关：关掉紧凑布局等于现在的「原样」。 */
  if (storedConfig.favCompact === false && !storedConfig.favLayout) uaaConfig.favLayout = "site";
  if (!FAV_LAYOUTS[uaaConfig.favLayout] && uaaConfig.favLayout !== "site") uaaConfig.favLayout = "rows";
  /* 设置面板与收藏页是两个闭包：手动同步完成后要靠这个钩子把最新的进度重新分类、刷新 Tab 计数，
     否则点了「立即同步」数字还停在同步前的值（这就是「加完 WebDAV 显示阅读中 30」的现场）。 */
  let favRefreshHook = null;
  const saveUaaConfig = (patch) => {
    uaaConfig = Object.assign({}, uaaConfig, patch);
    try { GM_setValue(CONFIG_KEY, uaaConfig); } catch (error) {}
  };

  let uaaCss = `
    /* 小说列表：书名换行后，标题行与整张卡片随内容自动增高。 */
    a.cn-lcard[href*="/novel/intro"] {
      width: 100% !important;
      max-width: 100% !important;
      min-width: 0 !important;
      height: auto !important;
      min-height: 0 !important;
      box-sizing: border-box !important;
      align-self: start !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__in {
      min-width: 0 !important;
      height: auto !important;
      flex: 1 1 74% !important;
    }

    /* 参考图使用较窄的封面列，让右侧书名、简介和目录拥有更多空间。 */
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__cvcol {
      flex: 0 0 26% !important;
      width: 26% !important;
      min-width: 0 !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__h {
      align-items: flex-start !important;
      height: auto !important;
      min-height: 0 !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__t {
      display: block !important;
      font-size: clamp(14px, 2.5vw, 20px) !important;
      line-height: 1.2 !important;
      white-space: normal !important;
      overflow: visible !important;
      text-overflow: clip !important;
      -webkit-line-clamp: unset !important;
      line-clamp: unset !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      height: auto !important;
      max-height: none !important;
    }

    /* 书籍封面保持参考卡片的竖版比例，文字行距随屏幕宽度平滑缩放。 */
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__cv,
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__cv img {
      aspect-ratio: 2 / 3 !important;
      height: auto !important;
      object-fit: cover !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__h {
      line-height: 1.2 !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__by,
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__cats,
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__meta {
      line-height: 1.25 !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__d {
      display: -webkit-box !important;
      -webkit-box-orient: vertical !important;
      -webkit-line-clamp: 3 !important;
      line-clamp: 3 !important;
      line-height: 1.5 !important;
      max-height: 4.5em !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      margin-top: 1px !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__foot {
      line-height: 1.25 !important;
      margin-top: 2px !important;
    }

    /* 列表目录：“最新：”标签与时间保持单行，章节名最多两行，超出用省略号收尾。 */
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__foot {
      display: flex !important;
      align-items: flex-start !important;
      white-space: nowrap !important;
      min-width: 0 !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__ch {
      display: -webkit-box !important;
      -webkit-box-orient: vertical !important;
      -webkit-line-clamp: 2 !important;
      line-clamp: 2 !important;
      flex: 1 1 auto !important;
      min-width: 0 !important;
      max-width: none !important;
      max-height: 2.5em !important;
      overflow: hidden !important;
      white-space: normal !important;
      text-overflow: ellipsis !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      line-height: 1.25 !important;
      text-align: left !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__ft {
      flex: 0 0 auto !important;
      white-space: nowrap !important;
    }

    /* 带“原创首发”徽标的标题：徽标与首行并排，后续行回到卡片左边对齐。 */
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__h:has(> .cn-lcard__fr) {
      display: block !important;
      position: relative !important;
      width: 100% !important;
      min-width: 0 !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__h:has(> .cn-lcard__fr) .cn-lcard__fr,
    a.cn-lcard[href*="/novel/intro"] .cn-lcard__h:has(> .cn-lcard__fr) .cn-lcard__t {
      display: inline !important;
      width: auto !important;
      max-width: none !important;
      vertical-align: baseline !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__h:has(> .cn-lcard__fr) .cn-lcard__fr {
      white-space: nowrap !important;
      margin-right: 0.45em !important;
    }

    a.cn-lcard[href*="/novel/intro"] .cn-lcard__h:has(> .cn-lcard__fr) .cn-lcard__rate {
      position: absolute !important;
      top: 0 !important;
      right: 0 !important;
    }

    /* 详情页：按参考卡片的无衬线字体、字号和紧凑层级排版。 */
    #detail .nd-t2 {
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif !important;
      font-size: clamp(21px, 3vw, 24px) !important;
      line-height: 1.35 !important;
      font-weight: 700 !important;
      letter-spacing: 0 !important;
    }

    #detail .nd-author,
    #detail .nd-meta {
      font-size: clamp(13px, 1.8vw, 15px) !important;
      line-height: 1.5 !important;
    }

    /*UAA:D1:START*/
    /* 详情页“最新：”行与列表卡片保持一致：小字号、灰白、章节名最多两行、超出省略。 */
    #detail .nd-latest {
      display: flex !important;
      flex-wrap: wrap !important;
      align-items: baseline !important;
      gap: 0 !important;
      min-width: 0 !important;
      max-width: 100% !important;
      white-space: normal !important;
      text-align: left !important;
      font-size: 11.5px !important;
      color: rgb(154, 152, 162) !important;
    }

    #detail .nd-latest > b {
      display: -webkit-box !important;
      -webkit-box-orient: vertical !important;
      -webkit-line-clamp: 2 !important;
      line-clamp: 2 !important;
      flex: 1 1 0 !important;
      min-width: 140px !important;
      max-width: none !important;
      margin-right: 0 !important;
      font-size: 11.5px !important;
      font-weight: 700 !important;
      color: rgb(199, 196, 206) !important;
      line-height: 1.25 !important;
      white-space: normal !important;
      max-height: 2.5em !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      text-align: left !important;
    }

    /*UAA:D1:END*/
    #detail .ndc-name {
      font-size: clamp(12px, 1.7vw, 14px) !important;
      line-height: 1.4 !important;
    }

    #detail .nd-synopsis {
      font-size: clamp(14px, 1.9vw, 15px) !important;
      line-height: 1.6 !important;
    }

    /* 详情页：书名完整换行，同时约束卡片宽度，避免手机横向滚动。 */
    #detail .nd-t2 {
      min-width: 0 !important;
      max-width: 100% !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
    }

    #detail .nd-latest .tm,
    #detail .nd-latest .nd-go {
      flex: 0 0 auto !important;
      white-space: nowrap !important;
    }

    /*UAA:D2:START*/
    #detail .nd-latest .tm {
      margin-left: 0 !important;
      font-size: 11.5px !important;
    }
    /*UAA:D2:END*/

    #detail .ndc-name {
      display: -webkit-box !important;
      -webkit-box-orient: vertical !important;
      -webkit-line-clamp: 2 !important;
      line-clamp: 2 !important;
      max-height: 3em !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
    }

    /* 收藏页“最新：”行：标签单行，章节名最多两行，超出用省略号收尾。 */
    .uaa-latest {
      display: flex !important;
      align-items: flex-start !important;
      gap: 0 !important;
      min-width: 0 !important;
    }

    .uaa-latest__label {
      flex: 0 0 auto !important;
      white-space: nowrap !important;
    }

    .uaa-latest__ch {
      display: -webkit-box !important;
      -webkit-box-orient: vertical !important;
      -webkit-line-clamp: 2 !important;
      line-clamp: 2 !important;
      flex: 1 1 auto !important;
      min-width: 0 !important;
      max-height: 2.5em !important;
      overflow: hidden !important;
      text-overflow: ellipsis !important;
      white-space: normal !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      line-height: 1.25 !important;
      text-align: left !important;
    }

    /*UAA:FAVGRID:START*/
    /* 收藏页手机端三列布局：封面较大，书名与章节名容易截断，PC 端保留站点原始布局。 */
    @media (max-width: 767px) {
      #favGridN.cl-grid,
      #uaa-fav-all {
        grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
        gap: 10px !important;
      }

      #favGridN.cl-grid .cl-card,
      #uaa-fav-all .cl-card {
        display: flex !important;
        flex-direction: column !important;
        min-width: 0 !important;
        width: 100% !important;
        height: auto !important;
        box-sizing: border-box !important;
        padding: 8px !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__cv,
      #uaa-fav-all .cl-card .cn-lcard__cv {
        width: 100% !important;
        height: auto !important;
        aspect-ratio: 2 / 3 !important;
        min-width: 0 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__cv img,
      #uaa-fav-all .cl-card .cn-lcard__cv img {
        width: 100% !important;
        height: 100% !important;
        object-fit: cover !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__in,
      #uaa-fav-all .cl-card .cn-lcard__in {
        width: 100% !important;
        min-width: 0 !important;
        height: auto !important;
        padding-top: 5px !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__t,
      #uaa-fav-all .cl-card .cn-lcard__t {
        font-size: clamp(11px, 2.2vw, 16px) !important;
        line-height: 1.25 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__by,
      #favGridN.cl-grid .cl-card .cn-lcard__cats,
      #uaa-fav-all .cl-card .cn-lcard__by,
      #uaa-fav-all .cl-card .cn-lcard__cats {
        font-size: clamp(9px, 1.7vw, 11px) !important;
        line-height: 1.2 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__catlink,
      #uaa-fav-all .cl-card .cn-lcard__catlink {
        font-size: inherit !important;
        line-height: inherit !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__by,
      #uaa-fav-all .cl-card .cn-lcard__by {
        display: block !important;
        min-width: 0 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      /* “最新：”行由标签与章节名两段组成；收藏页章节名只显示一行。 */
      #favGridN.cl-grid .cl-card .cn-lcard__by.uaa-latest,
      #uaa-fav-all .cl-card .cn-lcard__by.uaa-latest {
        display: flex !important;
        white-space: normal !important;
        overflow: visible !important;
        text-overflow: clip !important;
      }

      #favGridN.cl-grid .cl-card .uaa-latest__ch,
      #uaa-fav-all .cl-card .uaa-latest__ch {
        -webkit-line-clamp: 1 !important;
        line-clamp: 1 !important;
        line-height: 1.35 !important;
        max-height: 1.35em !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__meta,
      #uaa-fav-all .cl-card .cn-lcard__meta {
        display: none !important;
      }

      #favGridN.cl-grid .cl-card .cl-mini__v,
      #uaa-fav-all .cl-card .cl-mini__v {
        display: none !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__foot,
      #uaa-fav-all .cl-card .cn-lcard__foot {
        font-size: clamp(10px, 1.9vw, 13px) !important;
        line-height: 1.25 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__d,
      #uaa-fav-all .cl-card .cn-lcard__d {
        font-size: clamp(10px, 1.8vw, 12px) !important;
        line-height: 1.35 !important;
      }
    }
    /*UAA:FAVGRID:END*/

    /*UAA:FAVROWS:START*/
    /* 收藏页手机端行式布局（默认）：参照书架站比例——大字号书名、48×72 封面、读到/最新各一行、底部进度条。 */
    @media (max-width: 767px) {
      #favGridN.cl-grid,
      #uaa-fav-all {
        display: flex !important;
        flex-direction: column !important;
        gap: 6px !important;
      }

      #favGridN.cl-grid .cl-card,
      #uaa-fav-all .cl-card {
        position: relative !important;
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        gap: 11px !important;
        min-width: 0 !important;
        width: 100% !important;
        height: auto !important;
        box-sizing: border-box !important;
        padding: 8px 12px 8px 8px !important;
        border-radius: 12px !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__cv,
      #uaa-fav-all .cl-card .cn-lcard__cv {
        flex: 0 0 48px !important;
        width: 48px !important;
        height: 72px !important;
        min-width: 0 !important;
        aspect-ratio: auto !important;
        border-radius: 6px !important;
        overflow: hidden !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__cv img,
      #uaa-fav-all .cl-card .cn-lcard__cv img {
        width: 100% !important;
        height: 100% !important;
        object-fit: cover !important;
      }

      /* 48px 封面放不下连载角标与兜底书名，隐藏更干净。 */
      #favGridN.cl-grid .cl-card .cn-stwrap,
      #favGridN.cl-grid .cl-card .cl-upd,
      #favGridN.cl-grid .cl-card .cn-lcard__fb,
      #uaa-fav-all .cl-card .cn-stwrap,
      #uaa-fav-all .cl-card .cl-upd,
      #uaa-fav-all .cl-card .cn-lcard__fb {
        display: none !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__in,
      #uaa-fav-all .cl-card .cn-lcard__in {
        display: flex !important;
        flex-direction: column !important;
        justify-content: center !important;
        gap: 2px !important;
        flex: 1 1 auto !important;
        width: auto !important;
        min-width: 0 !important;
        height: auto !important;
        padding: 0 !important;
      }

      /* 右上角留给更新时间，标题不与之重叠。 */
      #favGridN.cl-grid .cl-card .cn-lcard__h,
      #uaa-fav-all .cl-card .cn-lcard__h {
        display: block !important;
        min-width: 0 !important;
        padding: 0 56px 0 0 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__fr,
      #favGridN.cl-grid .cl-card .cn-lcard__rate,
      #uaa-fav-all .cl-card .cn-lcard__fr,
      #uaa-fav-all .cl-card .cn-lcard__rate {
        display: none !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__t,
      #uaa-fav-all .cl-card .cn-lcard__t {
        display: block !important;
        font-size: 15px !important;
        line-height: 1.3 !important;
        font-weight: 600 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      /* 未读用标题前的小圆点表示，省掉整行「未读」。 */
      #favGridN.cl-grid .cl-card.uaa-unread .cn-lcard__t::before,
      #uaa-fav-all .cl-card.uaa-unread .cn-lcard__t::before {
        content: "" !important;
        display: inline-block !important;
        width: 6px !important;
        height: 6px !important;
        margin: 0 6px 1px 0 !important;
        border-radius: 50% !important;
        background: rgb(255, 45, 85) !important;
        vertical-align: middle !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__by,
      #uaa-fav-all .cl-card .cn-lcard__by {
        display: block !important;
        font-size: 12.5px !important;
        line-height: 1.35 !important;
        color: rgb(165, 163, 175) !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
      }

      /* 没有阅读记录时整行隐藏，只有真读到某章才占一行。 */
      #favGridN.cl-grid .cl-card .cn-lcard__by.uaa-unread,
      #uaa-fav-all .cl-card .cn-lcard__by.uaa-unread {
        display: none !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__by.uaa-read,
      #uaa-fav-all .cl-card .cn-lcard__by.uaa-read {
        color: rgb(224, 222, 230) !important;
      }

      /* 「最新：」行：标签单行，章节名收藏页只显示一行。 */
      #favGridN.cl-grid .cl-card .cn-lcard__by.uaa-latest,
      #uaa-fav-all .cl-card .cn-lcard__by.uaa-latest {
        display: flex !important;
        font-size: 12.5px !important;
      }

      #favGridN.cl-grid .cl-card .uaa-latest__label,
      #uaa-fav-all .cl-card .uaa-latest__label {
        color: rgb(125, 123, 136) !important;
      }

      #favGridN.cl-grid .cl-card .uaa-latest__ch,
      #uaa-fav-all .cl-card .uaa-latest__ch {
        -webkit-line-clamp: 1 !important;
        line-clamp: 1 !important;
        line-height: 1.35 !important;
        max-height: 1.35em !important;
      }

      /* 读到进度：细条 + 「32/335 · 未读 303」。 */
      #favGridN.cl-grid .cl-card .uaa-progress,
      #uaa-fav-all .cl-card .uaa-progress {
        display: flex !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 8px !important;
        margin-top: 3px !important;
        min-width: 0 !important;
      }

      #favGridN.cl-grid .cl-card .uaa-progress__bar,
      #uaa-fav-all .cl-card .uaa-progress__bar {
        flex: 0 0 112px !important;
        width: 112px !important;
        height: 4px !important;
        border-radius: 2px !important;
        background: rgba(255, 255, 255, 0.14) !important;
        overflow: hidden !important;
      }

      #favGridN.cl-grid .cl-card .uaa-progress__fill,
      #uaa-fav-all .cl-card .uaa-progress__fill {
        display: block !important;
        height: 100% !important;
        width: var(--uaa-progress, 0%) !important;
        border-radius: 2px !important;
        background: linear-gradient(90deg, rgb(255, 45, 85), rgb(255, 122, 154)) !important;
      }

      #favGridN.cl-grid .cl-card .uaa-progress__text,
      #uaa-fav-all .cl-card .uaa-progress__text {
        flex: 0 0 auto !important;
        font-size: 11px !important;
        line-height: 1.3 !important;
        color: rgb(143, 141, 153) !important;
        white-space: nowrap !important;
      }

      #favGridN.cl-grid .cl-card .uaa-progress__text strong,
      #uaa-fav-all .cl-card .uaa-progress__text strong {
        color: rgb(255, 92, 122) !important;
        font-weight: 600 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__cats,
      #favGridN.cl-grid .cl-card .cn-lcard__meta,
      #favGridN.cl-grid .cl-card .cn-lcard__d,
      #favGridN.cl-grid .cl-card .cn-lcard__foot,
      #uaa-fav-all .cl-card .cn-lcard__cats,
      #uaa-fav-all .cl-card .cn-lcard__meta,
      #uaa-fav-all .cl-card .cn-lcard__d,
      #uaa-fav-all .cl-card .cn-lcard__foot {
        display: none !important;
      }

      /* 更新时间固定右上角。 */
      #favGridN.cl-grid .cl-card .cl-mini,
      #uaa-fav-all .cl-card .cl-mini {
        position: absolute !important;
        top: 9px !important;
        right: 12px !important;
        width: auto !important;
        margin: 0 !important;
        font-size: 11px !important;
        line-height: 1.2 !important;
        color: rgb(111, 109, 122) !important;
      }

      #favGridN.cl-grid .cl-card .cl-mini .cl-mini__r:first-child,
      #favGridN.cl-grid .cl-card .cl-mini .cl-mini__v,
      #uaa-fav-all .cl-card .cl-mini .cl-mini__r:first-child,
      #uaa-fav-all .cl-card .cl-mini .cl-mini__v {
        display: none !important;
      }

      /* 书本字数：原作者行里的字数收起，统一钉在每行右下角；无数据则整个节点不生成。 */
      #favGridN.cl-grid .cl-card .cn-lcard__wc,
      #uaa-fav-all .cl-card .cn-lcard__wc {
        display: none !important;
      }

      #favGridN.cl-grid .cl-card .uaa-wc,
      #uaa-fav-all .cl-card .uaa-wc {
        position: absolute !important;
        right: 12px !important;
        bottom: 9px !important;
        font-size: 11px !important;
        line-height: 1.2 !important;
        color: rgb(143, 141, 153) !important;
        white-space: nowrap !important;
        pointer-events: none !important;
      }

      #favGridN.cl-grid .cl-card .uaa-progress,
      #uaa-fav-all .cl-card .uaa-progress {
        padding-right: 58px !important;
      }

      /* 浅色主题：读到/最新/时间/进度条都换成深色档，保持层级但不发灰。 */
      html[data-theme="light"] #favGridN.cl-grid .cl-card .cn-lcard__by,
      html[data-theme="light"] #uaa-fav-all .cl-card .cn-lcard__by {
        color: rgb(88, 86, 98) !important;
      }

      html[data-theme="light"] #favGridN.cl-grid .cl-card .cn-lcard__by.uaa-read,
      html[data-theme="light"] #uaa-fav-all .cl-card .cn-lcard__by.uaa-read {
        color: rgb(31, 29, 36) !important;
      }

      html[data-theme="light"] #favGridN.cl-grid .cl-card .uaa-latest__label,
      html[data-theme="light"] #uaa-fav-all .cl-card .uaa-latest__label {
        color: rgb(111, 108, 122) !important;
      }

      html[data-theme="light"] #favGridN.cl-grid .cl-card .cl-mini,
      html[data-theme="light"] #uaa-fav-all .cl-card .cl-mini {
        color: rgb(122, 119, 131) !important;
      }

      html[data-theme="light"] #favGridN.cl-grid .cl-card .uaa-progress__bar,
      html[data-theme="light"] #uaa-fav-all .cl-card .uaa-progress__bar {
        background: rgba(31, 29, 36, 0.12) !important;
      }

      html[data-theme="light"] #favGridN.cl-grid .cl-card .uaa-progress__text,
      html[data-theme="light"] #uaa-fav-all .cl-card .uaa-progress__text {
        color: rgb(111, 108, 122) !important;
      }

      html[data-theme="light"] #favGridN.cl-grid .cl-card .uaa-wc,
      html[data-theme="light"] #uaa-fav-all .cl-card .uaa-wc {
        color: rgb(111, 108, 122) !important;
      }

      html[data-theme="light"] #favGridN.cl-grid .cl-card .uaa-progress__text strong,
      html[data-theme="light"] #uaa-fav-all .cl-card .uaa-progress__text strong {
        color: #d81b45 !important;
      }
    }
    /*UAA:FAVROWS:END*/

    /*UAA:FAVSHELF:START*/
    /* 收藏页手机端书架布局：四列纯封面 + 两行书名，封面底部用细进度条表示读到进度。 */
    @media (max-width: 767px) {
      #favGridN.cl-grid,
      #uaa-fav-all {
        display: grid !important;
        grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
        gap: 10px !important;
      }

      #favGridN.cl-grid .cl-card,
      #uaa-fav-all .cl-card {
        display: block !important;
        width: 100% !important;
        height: auto !important;
        min-width: 0 !important;
        padding: 0 !important;
        border: 0 !important;
        border-radius: 0 !important;
        background: transparent !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__cv,
      #uaa-fav-all .cl-card .cn-lcard__cv {
        position: relative !important;
        width: 100% !important;
        height: auto !important;
        aspect-ratio: 2 / 3 !important;
        border-radius: 8px !important;
        overflow: hidden !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__cv img,
      #uaa-fav-all .cl-card .cn-lcard__cv img {
        width: 100% !important;
        height: 100% !important;
        object-fit: cover !important;
      }

      #favGridN.cl-grid .cl-card .cn-stwrap,
      #favGridN.cl-grid .cl-card .cn-lcard__fb,
      #uaa-fav-all .cl-card .cn-stwrap,
      #uaa-fav-all .cl-card .cn-lcard__fb {
        display: none !important;
      }

      /* 「有更新」角标缩小，避免在小封面上抢戏。 */
      #favGridN.cl-grid .cl-card .cl-upd,
      #uaa-fav-all .cl-card .cl-upd {
        font-size: 8px !important;
        line-height: 1 !important;
        padding: 2px 3px !important;
        border-radius: 3px !important;
        box-shadow: none !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__in,
      #uaa-fav-all .cl-card .cn-lcard__in {
        width: 100% !important;
        min-width: 0 !important;
        height: auto !important;
        padding: 5px 0 0 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__h,
      #uaa-fav-all .cl-card .cn-lcard__h {
        display: block !important;
        min-width: 0 !important;
        padding: 0 !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__fr,
      #favGridN.cl-grid .cl-card .cn-lcard__rate,
      #uaa-fav-all .cl-card .cn-lcard__fr,
      #uaa-fav-all .cl-card .cn-lcard__rate {
        display: none !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__t,
      #uaa-fav-all .cl-card .cn-lcard__t {
        display: -webkit-box !important;
        -webkit-box-orient: vertical !important;
        -webkit-line-clamp: 2 !important;
        line-clamp: 2 !important;
        max-height: 2.6em !important;
        overflow: hidden !important;
        font-size: 10px !important;
        line-height: 1.3 !important;
        font-weight: 500 !important;
        white-space: normal !important;
        overflow-wrap: anywhere !important;
      }

      #favGridN.cl-grid .cl-card .cn-lcard__by,
      #favGridN.cl-grid .cl-card .uaa-latest,
      #favGridN.cl-grid .cl-card .cn-lcard__cats,
      #favGridN.cl-grid .cl-card .cn-lcard__meta,
      #favGridN.cl-grid .cl-card .cn-lcard__d,
      #favGridN.cl-grid .cl-card .cl-mini,
      #favGridN.cl-grid .cl-card .cn-lcard__foot,
      #uaa-fav-all .cl-card .cn-lcard__by,
      #uaa-fav-all .cl-card .uaa-latest,
      #uaa-fav-all .cl-card .cn-lcard__cats,
      #uaa-fav-all .cl-card .cn-lcard__meta,
      #uaa-fav-all .cl-card .cn-lcard__d,
      #uaa-fav-all .cl-card .cl-mini,
      #uaa-fav-all .cl-card .cn-lcard__foot {
        display: none !important;
      }

      /* 读到进度条：脚本只在有阅读记录时写入 --uaa-progress。 */
      #favGridN.cl-grid .cl-card .cn-lcard__cv::after,
      #uaa-fav-all .cl-card .cn-lcard__cv::after {
        content: "" !important;
        position: absolute !important;
        left: 0 !important;
        bottom: 0 !important;
        height: 2px !important;
        width: var(--uaa-progress, 0%) !important;
        background: linear-gradient(90deg, rgb(255, 45, 85), rgb(255, 122, 154)) !important;
        border-radius: 0 2px 2px 0 !important;
      }
    }
    /*UAA:FAVSHELF:END*/

    /*UAA:D3:START*/
    @media (max-width: 767px) {
      /* 详情页手机端：缩小封面列加宽“最新：”行，去掉箭头，让时间与章节名同行。 */
      #detail .nd-hero__in {
        grid-template-columns: 96px minmax(0, 1fr) !important;
      }

      #detail .nd-cover {
        width: 96px !important;
        align-self: start !important;
      }

      #detail .nd-cover img {
        width: 100% !important;
        height: auto !important;
      }

      #detail .nd-latest {
        flex-wrap: nowrap !important;
      }

      #detail .nd-latest > b {
        min-width: 0 !important;
      }

      #detail .nd-latest .nd-go {
        display: none !important;
      }
    }
    /*UAA:D3:END*/

    /* 首页/频道海报：取消一行或两行限制，并由卡片承接新增高度。 */
    a.cn-poster[href*="/novel/intro"] {
      height: auto !important;
      min-height: 0 !important;
      align-self: start !important;
    }

    a.cn-poster[href*="/novel/intro"] .cn-poster__cap,
    a.cn-poster[href*="/novel/intro"] .cn-poster__cap .t {
      height: auto !important;
      max-height: none !important;
    }

    a.cn-poster[href*="/novel/intro"] .cn-poster__cap .t,
    a.cn-poster[href*="/novel/intro"] .cn-poster__info .t {
      display: block !important;
      white-space: normal !important;
      overflow: visible !important;
      text-overflow: clip !important;
      -webkit-line-clamp: unset !important;
      line-clamp: unset !important;
      overflow-wrap: anywhere !important;
      word-break: break-word !important;
      height: auto !important;
      max-height: none !important;
    }

    /*UAA:TAB:START*/
    /* 收藏页分类 Tab：全部 / 阅读中 / 追更 / 已读完。 */
    .uaa-fav-tabs {
      display: flex !important;
      flex-wrap: wrap !important;
      gap: 8px !important;
      margin: 12px 0 14px !important;
    }

    .uaa-fav-tabs button {
      display: inline-flex !important;
      align-items: center !important;
      gap: 4px !important;
      padding: 6px 12px !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      border-radius: 999px !important;
      background: transparent !important;
      color: rgba(255, 255, 255, 0.72) !important;
      font-size: 12px !important;
      line-height: 1.2 !important;
      cursor: pointer !important;
      -webkit-tap-highlight-color: transparent !important;
    }

    .uaa-fav-tabs button.is-on {
      border-color: #ff2d55 !important;
      color: #fff !important;
      background: rgba(255, 45, 85, 0.18) !important;
    }

    .uaa-fav-tabs button i {
      font-style: normal !important;
      font-size: 11px !important;
      opacity: 0.68 !important;
    }

    /* 浅色主题：白底上原配色几乎不可见，改成深色文字 + 克制的选中态。 */
    html[data-theme="light"] .uaa-fav-tabs button {
      border-color: rgba(31, 29, 36, 0.16) !important;
      color: rgba(31, 29, 36, 0.66) !important;
    }

    html[data-theme="light"] .uaa-fav-tabs button.is-on {
      border-color: #ff2d55 !important;
      color: #d81b45 !important;
      background: rgba(255, 45, 85, 0.1) !important;
    }

    html[data-theme="light"] .uaa-fav-tabs button i {
      opacity: 0.75 !important;
    }

    #favGridN .cl-card.uaa-hide {
      display: none !important;
    }
  

    /*UAA:TAB:END*/

    /* UAA 设置面板 */
    #uaa-settings {
      position: fixed !important;
      inset: 0 !important;
      /* 站点浮层常见 99999~2147483647，取 32 位有符号上限才能稳居最顶层。 */
      z-index: 2147483647 !important;
      display: none;
      align-items: center !important;
      justify-content: center !important;
    }

    #uaa-settings .uaa-settings__mask {
      position: absolute !important;
      inset: 0 !important;
      background: rgba(0, 0, 0, 0.55) !important;
      /* 遮罩上滑动不应带动页面滚动或触发下拉刷新。 */
      touch-action: none !important;
      overscroll-behavior: contain !important;
    }

    #uaa-settings .uaa-settings__panel {
      position: relative !important;
      width: min(440px, calc(100vw - 32px)) !important;
      max-height: 80vh !important;
      overflow: auto !important;
      /* 面板滚到边界时不要把滚动链传给 body，避免后面的网页跟着滚。 */
      overscroll-behavior: contain !important;
      -webkit-overflow-scrolling: touch !important;
      border-radius: 14px !important;
      background: #1c1c22 !important;
      color: #e8e6ec !important;
      padding: 16px !important;
      box-shadow: 0 12px 40px rgba(0, 0, 0, 0.5) !important;
      font-size: 13px !important;
      line-height: 1.5 !important;
    }

    #uaa-settings .uaa-settings__head {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      margin-bottom: 12px !important;
      font-size: 15px !important;
    }

    #uaa-settings .uaa-settings__head button {
      border: 0 !important;
      background: transparent !important;
      color: #aaa !important;
      font-size: 20px !important;
      cursor: pointer !important;
    }

    #uaa-settings .uaa-settings__row {
      display: flex !important;
      gap: 8px !important;
      align-items: flex-start !important;
      padding: 8px 0 !important;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
      cursor: pointer !important;
    }

    #uaa-settings .uaa-settings__row input {
      margin-top: 3px !important;
    }

    #uaa-settings .uaa-sync-state {
      margin-top: 10px !important;
      padding: 8px 10px !important;
      border-radius: 8px !important;
      white-space: pre-wrap !important;
      word-break: break-word !important;
      background: rgba(255, 255, 255, 0.06) !important;
      color: rgba(232, 230, 236, 0.9) !important;
      font-size: 12px !important;
      line-height: 1.6 !important;
    }

    #uaa-settings .uaa-sync-state.is-error {
      background: rgba(255, 45, 85, 0.16) !important;
      color: #ffd7de !important;
    }

    #uaa-settings .uaa-settings__foot {
      display: flex !important;
      gap: 8px !important;
      margin-top: 14px !important;
    }

    #uaa-settings .uaa-settings__foot button {
      flex: 1 !important;
      padding: 8px 10px !important;
      border-radius: 8px !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      background: transparent !important;
      color: #e8e6ec !important;
      cursor: pointer !important;
    }

    #uaa-settings .uaa-settings__foot button[data-uaa-save] {
      border-color: #ff2d55 !important;
      background: rgba(255, 45, 85, 0.18) !important;
      color: #fff !important;
    }

    #uaa-settings .uaa-settings__group {
      border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
      padding: 4px 0 !important;
    }

    #uaa-settings .uaa-settings__group summary {
      cursor: pointer !important;
      padding: 8px 0 !important;
      font-weight: 600 !important;
      list-style: none !important;
    }

    #uaa-settings .uaa-settings__group summary::-webkit-details-marker {
      display: none !important;
    }

    #uaa-settings .uaa-settings__group summary::after {
      content: "▾" !important;
      float: right !important;
      color: #888 !important;
    }

    #uaa-settings .uaa-settings__group[open] summary::after {
      content: "▴" !important;
    }

    #uaa-settings .uaa-settings__note {
      margin-top: 10px !important;
      color: #888 !important;
      font-size: 11px !important;
    }
    #uaa-settings .uaa-settings__sep {
      margin-top: 12px !important;
      padding-top: 10px !important;
      border-top: 1px solid rgba(255, 255, 255, 0.08) !important;
    }

    #uaa-settings .uaa-settings__field {
      display: flex !important;
      flex-direction: column !important;
      gap: 4px !important;
      padding: 4px 0 !important;
    }

    #uaa-settings .uaa-settings__field span {
      color: #aaa !important;
      font-size: 11px !important;
    }

    #uaa-settings .uaa-settings__field input,
    #uaa-settings .uaa-settings__field select {
      width: 100% !important;
      box-sizing: border-box !important;
      padding: 6px 8px !important;
      border-radius: 6px !important;
      border: 1px solid rgba(255, 255, 255, 0.16) !important;
      background: rgba(0, 0, 0, 0.2) !important;
      color: #e8e6ec !important;
      font-size: 12px !important;
      font-family: inherit !important;
    }

    /* 上传通道专属表单分组：切换通道时整组隐藏。
       !important 是必需的——上面 .uaa-settings__field 用了 display:flex !important，
       普通的 [hidden] 规则压不住子元素，所以直接压在容器上。 */
    #uaa-settings [hidden] {
      display: none !important;
    }


`;
  /* 收藏页布局三选一（行式 / 书架 / 三列）；favLayout 为 site 时三块全部裁掉，保留站点原样。 */
  Object.keys(FAV_LAYOUTS).forEach((key) => {
    if (key === uaaConfig.favLayout) return;
    const marker = FAV_LAYOUTS[key];
    uaaCss = uaaCss.replace(new RegExp("/\\*UAA:" + marker + ":START\\*/[\\s\\S]*?/\\*UAA:" + marker + ":END\\*/", "g"), "");
  });
  if (!uaaConfig.detailLatest) {
    uaaCss = uaaCss.replace(/\/\*UAA:D1:START\*\/[\s\S]*?\/\*UAA:D1:END\*\//g, "");
    uaaCss = uaaCss.replace(/\/\*UAA:D2:START\*\/[\s\S]*?\/\*UAA:D2:END\*\//g, "");
    uaaCss = uaaCss.replace(/\/\*UAA:D3:START\*\/[\s\S]*?\/\*UAA:D3:END\*\//g, "");
  }
  if (!uaaConfig.favTabs) {
    uaaCss = uaaCss.replace(/\/\*UAA:TAB:START\*\/[\s\S]*?\/\*UAA:TAB:END\*\//g, "");
  }
  /* CSS 模板以 #favGridN 作为小说网格的占位符；有声/漫画页要换成对应容器，否则布局样式全部落空。 */
  if (FAV_GRID_ID !== "favGridN") uaaCss = uaaCss.split("#favGridN").join("#" + FAV_GRID_ID);
  GM_addStyle(uaaCss);

  /* ===== 本地阅读进度（章节页记录，长期保存） ===== */
  const PROGRESS_KEY = "uaa-read-progress";
  const loadProgress = () => {
    try { return GM_getValue(PROGRESS_KEY, {}) || {}; } catch (error) { return {}; }
  };
  const saveProgress = (map) => {
    try { GM_setValue(PROGRESS_KEY, map); } catch (error) {}
  };
  /* ===== 阅读进度同步（坚果云 WebDAV） ===== */
  const SYNC_KEY = "uaa-webdav";
  const SYNC_STATE_KEY = "uaa-webdav-state";
  const loadSyncConfig = () => {
    try { return GM_getValue(SYNC_KEY, {}) || {}; } catch (error) { return {}; }
  };
  const saveSyncConfig = (patch) => {
    const next = Object.assign({}, loadSyncConfig(), patch);
    try { GM_setValue(SYNC_KEY, next); } catch (error) {}
    return next;
  };
  const SYNC_MODES = ["upstash", "direct", "relay"];
  /* 有效通道：没显式选过通道时，填过坚果云三项的老配置继续按直连走（向后兼容），
     全新配置默认 Upstash。运行侧与设置面板共用这个函数，避免两边解释不一致。 */
  const effectiveSyncMode = (cfg) => {
    if (cfg && SYNC_MODES.includes(cfg.mode)) return cfg.mode;
    return cfg && cfg.url && cfg.user && cfg.pass ? "direct" : "upstash";
  };
  /* 面板里 data-uaa-channel="direct relay" 这类分组是否对当前通道可见（纯函数，便于单测）。 */
  const channelVisible = (mode, channels) => String(channels || "").split(/\s+/).includes(mode);
  const syncConfigured = () => {
    const cfg = loadSyncConfig();
    if (cfg.enabled === false) return false;
    /* Upstash REST 通道只用 GET/POST 直连，不需要坚果云账号与 WebDAV 地址。 */
    if (effectiveSyncMode(cfg) === "upstash") return !!(cfg.upstashUrl && cfg.upstashToken);
    return !!(cfg.url && cfg.user && cfg.pass);
  };
  const upstashConfigured = () => {
    const cfg = loadSyncConfig();
    return effectiveSyncMode(cfg) === "upstash" && !!cfg.upstashUrl && !!cfg.upstashToken;
  };
  /* Upstash 没有 ETag：用云端原文的短哈希做应用层乐观锁，让 412 冲突重试链路原样复用。 */
  const simpleHash = (text) => {
    let h = 5381;
    const s = String(text || "");
    for (let i = 0; i < s.length; i += 1) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
    return "h" + h.toString(36);
  };
  /* 同步结果必须落盘：失败静默就会变成「另一台永远少一章」而没人知道原因。 */
  const loadSyncState = () => {
    try { return GM_getValue(SYNC_STATE_KEY, {}) || {}; } catch (error) { return {}; }
  };
  const saveSyncState = (patch) => {
    const next = Object.assign({}, loadSyncState(), patch);
    try { GM_setValue(SYNC_STATE_KEY, next); } catch (error) {}
    return next;
  };
  const recordSyncFailure = (error) => saveSyncState({
    lastSync: Date.now(),
    ok: false,
    error: (error && error.message) || String(error || "未知错误"),
  });
  /* 进度条目：no=最近阅读点，max=历史最高已读章号（水位线），total=全书总章数，ts=最近阅读点写入时间。
     no 与 max 必须允许 no>max：打开最后一章但还没读到章底时，最近阅读点在最后一章、水位线却停在上一章，
     这正是「阅读中」。旧版本只有 {no,total,ts}，没有 max 字段时才回退成 max=no。 */
  const normalizeEntry = (item) => {
    if (!item || typeof item !== "object") return null;
    const no = Math.max(0, Number(item.no) || 0);
    /* 只认显式写下的 max：曾经把 max 当「不小于 no」补齐，结果打开一章就把水位线顶到该章，未读全部消失。 */
    const hasMax = item.max !== null && item.max !== undefined && item.max !== "";
    const max = hasMax ? Math.max(0, Number(item.max) || 0) : no;
    return {
      no,
      max,
      total: Math.max(0, Number(item.total) || 0),
      sort: Number(item.sort) || 0,
      title: item.title || "",
      ts: Number(item.ts) || 0,
    };
  };
  /* 合并：先比水位线（谁读得更远谁赢），再比时间。重读旧章不会把已追平的书拉低，也不会被落后设备改写。 */
  const mergeProgress = (current, incoming) => {
    let changed = false;
    Object.keys(incoming || {}).forEach((id) => {
      const next = normalizeEntry(incoming[id]);
      if (!next) return;
      const prev = normalizeEntry(current[id]);
      if (!prev) {
        current[id] = next;
        changed = true;
        return;
      }
      const newer = next.max > prev.max || (next.max === prev.max && next.ts > prev.ts);
      if (!newer) return;
      current[id] = {
        no: next.no,
        max: next.max,
        /* 合并不许丢字段：旧代码只留 {no,title,ts}，拉取后总章数得靠重抓目录兜底，抓失败就少算一章。 */
        total: next.total || prev.total,
        sort: next.sort || prev.sort,
        title: next.title || prev.title,
        ts: next.ts || prev.ts,
      };
      changed = true;
    });
    return changed;
  };
  const headerOf = (res, name) => {
    const raw = String((res && res.responseHeaders) || "");
    const match = raw.match(new RegExp("^" + name + ":\\s*(.+)$", "im"));
    return match ? match[1].trim().replace(/^W\//, "").replace(/"/g, "") : "";
  };
  /* 网络层失败信息必须自带方法与地址：旧文案写死「请确认 ScriptCat 已允许访问」，
     在亚瑟等手机脚本管理器上是误导，也看不出到底是哪一步、哪个域名失败。 */
  const requestErrorDetail = (detail) => {
    const parts = [];
    try {
      if (detail) {
        /* 不同管理器的 onerror 参数形状不同：TM 给 {error}，有的给 Error 或直接给字符串。 */
        const err = typeof detail === "string" ? detail : (detail.error || detail.message);
        if (err) parts.push("error=" + String(err).slice(0, 160));
        if (detail.status) parts.push("status=" + detail.status);
        if (detail.responseText) parts.push("body=" + String(detail.responseText).slice(0, 160));
        if (detail.responseHeaders) parts.push("headers=" + String(detail.responseHeaders).slice(0, 160));
      }
    } catch (error) {}
    return parts.length ? "（" + parts.join("；") + "）" : "";
  };
  const networkErrorMessage = (method, url, detail, timedOut) =>
    (timedOut ? "请求超时" : "网络错误") + "（" + method + "）→ " + url +
    "：GM_xmlhttpRequest " + (timedOut ? "在超时前未收到响应" : "在网络层失败，未收到 HTTP 响应") +
    requestErrorDetail(detail) +
    "。请确认手机网络能访问该域名，且脚本管理器已允许跨域请求（@connect 授权）。";
  /* 通道检测结论（纯函数，便于单测）：GET 与 PUT 分开判定，
     避免把「脚本管理器不支持 PUT」误判成跨域授权或账号密码问题。 */
  const channelVerdict = (getOk, putOk, relayOk) => {
    if (!getOk) return "GET 就不通：问题在跨域授权 / Token 或账号密码 / 手机网络，与 PUT 无关；先确认脚本管理器已允许访问对应域名。";
    if (!putOk) return relayOk
      ? "GET 通、PUT 不通：该脚本管理器的 GM_xhr 未实现带 body 的 PUT；但 POST 中转通道已可用，上传改走中转即可。"
      : "GET 通、PUT 不通：该脚本管理器的 GM_xhr 对带 body 的 PUT（或自定义 If-Match 头）支持不全，这是「网络错误（PUT）」的根因方向。";
    return "GET / PUT 双通道正常；若仍同步失败，检查 If-Match 冲突、坚果云限流或路径权限。";
  };
  const webdavRequest = (method, payload, urlOverride, timeoutMs, extraHeaders) => new Promise((resolve, reject) => {
    const cfg = loadSyncConfig();
    const target = urlOverride || cfg.url;
    if (!target || !cfg.user || !cfg.pass) return reject(new Error("WebDAV 未配置"));
    const headers = { Authorization: "Basic " + btoa(cfg.user + ":" + cfg.pass) };
    if (payload != null) headers["Content-Type"] = "application/json";
    Object.keys(extraHeaders || {}).forEach((key) => { if (extraHeaders[key]) headers[key] = extraHeaders[key]; });
    const limit = timeoutMs || 15000;
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(networkErrorMessage(method, target, null, true)));
    }, limit);
    const finish = (fn) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn();
    };
    GM_xmlhttpRequest({
      method,
      url: target,
      headers,
      data: payload == null ? undefined : payload,
      timeout: limit,
      onload: (res) => finish(() => resolve(res)),
      ontimeout: (detail) => finish(() => reject(new Error(networkErrorMessage(method, target, detail, true)))),
      /* 有些手机脚本管理器把「收到非 2xx 响应」也走 onerror，但会带 status/headers：
         这时当正常响应交给上层按状态码处理，不能误报成网络层失败。 */
      onerror: (detail) => finish(() => {
        const status = detail && Number(detail.status) ? Number(detail.status) : 0;
        if (status) {
          resolve({
            status,
            responseText: String((detail && detail.responseText) || ""),
            responseHeaders: typeof (detail && detail.responseHeaders) === "string" ? detail.responseHeaders : "",
          });
        } else {
          reject(new Error(networkErrorMessage(method, target, detail, false)));
        }
      }),
    });
  });
  /* Upstash Redis REST：读 GET /get/{key}、写 POST /set/{key}（body 即 value），
     只用亚瑟已实现的 GET/POST，无需坚果云、无需中转服务。Token 走 Bearer 头，不进 URL。 */
  const upstashRequest = (command, payload, timeoutMs) => new Promise((resolve, reject) => {
    const cfg = loadSyncConfig();
    const base = String(cfg.upstashUrl || "").replace(/\/+$/, "");
    if (!base || !cfg.upstashToken) return reject(new Error("Upstash 未配置"));
    const key = encodeURIComponent(cfg.upstashKey || "uaa-read-progress");
    const target = base + "/" + command + "/" + key;
    const method = payload != null ? "POST" : "GET";
    const headers = { Authorization: "Bearer " + cfg.upstashToken };
    if (payload != null) headers["Content-Type"] = "application/json";
    const limit = timeoutMs || 15000;
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(networkErrorMessage(method, target, null, true)));
    }, limit);
    const finish = (fn) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn();
    };
    GM_xmlhttpRequest({
      method,
      url: target,
      headers,
      data: payload != null ? payload : undefined,
      timeout: limit,
      onload: (res) => finish(() => resolve({ status: res.status, responseText: String(res.responseText || "") })),
      ontimeout: (detail) => finish(() => reject(new Error(networkErrorMessage(method, target, detail, true)))),
      onerror: (detail) => finish(() => {
        /* 亚瑟把非 2xx 也走 onerror，但会带完整的 XHR 响应对象（status/responseHeaders）。 */
        const status = detail && Number(detail.status) ? Number(detail.status) : 0;
        if (status) resolve({ status, responseText: String((detail && detail.responseText) || "") });
        else reject(new Error(networkErrorMessage(method, target, detail, false)));
      }),
    });
  });
  const relayConfigured = () => {
    const cfg = loadSyncConfig();
    return effectiveSyncMode(cfg) === "relay" && !!cfg.relayUrl;
  };
  /* 手机端（亚瑟等）的 GM_xhr 没有实现 PUT：把上传数据 POST 到中转服务，由服务端代发 PUT。
     中转服务自身始终回 200，把上游 WebDAV 状态放在 JSON.status 里，避免管理器把 4xx 当 onerror。 */
  const relayRequest = (payload, etag) => new Promise((resolve, reject) => {
    const cfg = loadSyncConfig();
    const target = cfg.relayUrl;
    if (!target) return reject(new Error("中转地址未配置"));
    const headers = { "Content-Type": "application/json" };
    if (cfg.relayToken) headers["X-Relay-Token"] = cfg.relayToken;
    const data = JSON.stringify({ url: cfg.url, user: cfg.user, pass: cfg.pass, payload, etag: etag || "" });
    const limit = 20000;
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      reject(new Error(networkErrorMessage("POST", target, null, true)));
    }, limit);
    const finish = (fn) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn();
    };
    GM_xmlhttpRequest({
      method: "POST",
      url: target,
      headers,
      data,
      timeout: limit,
      onload: (res) => finish(() => {
        let out = {};
        try { out = JSON.parse(res.responseText || "{}"); } catch (error) {}
        resolve({ status: Number(out.status) || res.status || 0, etag: out.etag || "", error: out.error || "" });
      }),
      ontimeout: (detail) => finish(() => reject(new Error(networkErrorMessage("POST", target, detail, true)))),
      onerror: (detail) => finish(() => {
        const status = detail && Number(detail.status) ? Number(detail.status) : 0;
        if (status) resolve({ status, etag: "", error: "" });
        else reject(new Error(networkErrorMessage("POST", target, detail, false)));
      }),
    });
  });
  /* 返回 { map, etag, exportedAt, raw }（raw 是云端原文，供只读 PUT 探测回写）；
     读取失败返回 null，调用方据此拒绝上传，避免用空表覆盖云端。 */
  const pullRemote = async () => {
    try {
      if (upstashConfigured()) {
        const res = await upstashRequest("get");
        if (res.status === 401 || res.status === 403) {
          recordSyncFailure(new Error("Upstash Token 无效或已过期（HTTP " + res.status + "）"));
          return null;
        }
        if (res.status !== 200) {
          recordSyncFailure(new Error("读取 Upstash 记录失败（HTTP " + res.status + "）"));
          return null;
        }
        const out = JSON.parse(res.responseText || "{}");
        const raw = typeof out.result === "string" ? out.result : "";
        let parsed = {};
        try { parsed = raw ? JSON.parse(raw) : {}; } catch (error) { parsed = {}; }
        return {
          map: parsed.progress || parsed || {},
          etag: raw ? simpleHash(raw) : "",
          exportedAt: parsed.exportedAt || "",
          raw,
        };
      }
      const res = await webdavRequest("GET");
      if (res.status === 404) return { map: {}, etag: "", exportedAt: "", raw: "" };
      if (res.status === 401) { recordSyncFailure(new Error("账号或应用密码错误（401）")); return null; }
      if (res.status !== 200) { recordSyncFailure(new Error("读取远程记录失败（HTTP " + res.status + "）")); return null; }
      const parsed = JSON.parse(res.responseText || "{}");
      return { map: parsed.progress || parsed || {}, etag: headerOf(res, "ETag"), exportedAt: parsed.exportedAt || "", raw: res.responseText || "" };
    } catch (error) {
      recordSyncFailure(error);
      return null;
    }
  };
  /* 最近一次成功读取到的远程版本号，卸载兜底上传时带着它，冲突宁可让服务器拒绝也不要覆盖别的设备。 */
  let remoteEtag = "";
  let dirReady = false;
  const ensureParentDir = async () => {
    if (dirReady) return;
    /* 中转模式由服务端 PUT 时处理目录，Upstash 是 KV 无目录概念；都不该发管理器不支持的 MKCOL。 */
    if (relayConfigured() || upstashConfigured()) { dirReady = true; return; }
    const cfg = loadSyncConfig();
    if (!cfg.url) return;
    let url;
    try { url = new URL(cfg.url); } catch (error) { return; }
    const dir = url.pathname.replace(/[^/]*$/, "");
    if (!dir || dir === "/" || dir === "/dav/") { dirReady = true; return; }
    const dirUrl = url.origin + dir;
    try {
      const res = await webdavRequest("MKCOL", null, dirUrl, 5000);
      if (res.status === 401) throw new Error("账号或应用密码错误");
    } catch (error) {
      if (error && error.message === "账号或应用密码错误") throw error;
      /* MKCOL 不被某些脚本管理器支持时忽略，由后续 PUT 兜底；成功过一次就不再重复请求，省配额。 */
    }
    dirReady = true;
  };
  const putRemote = async (etag) => {
    const payload = JSON.stringify({ exportedAt: new Date().toISOString(), progress: loadProgress() }, null, 2);
    if (upstashConfigured()) {
      /* 没有 ETag 就用原文哈希做乐观锁：写前 GET 比对，不一致回 412 交给 pushMerged 重拉合并。 */
      if (etag) {
        const current = await upstashRequest("get");
        if (current.status === 200) {
          const out = JSON.parse(current.responseText || "{}");
          const raw = typeof out.result === "string" ? out.result : "";
          if (simpleHash(raw) !== etag) return { ok: false, status: 412 };
        }
      }
      const res = await upstashRequest("set", payload);
      if (res.status >= 200 && res.status < 300) return { ok: true, etag: simpleHash(payload) };
      if (res.status === 401 || res.status === 403) throw new Error("Upstash Token 无效或已过期（HTTP " + res.status + "）");
      return { ok: false, status: res.status };
    }
    if (relayConfigured()) {
      const out = await relayRequest(payload, etag);
      if (out.status >= 200 && out.status < 300) return { ok: true, etag: out.etag };
      if (out.status === 401) throw new Error("账号或应用密码错误（401，经中转）");
      if (out.status === 404) throw new Error("路径不存在（HTTP 404，经中转）：请确认 WebDAV 地址在坚果云中可写");
      return { ok: false, status: out.status };
    }
    const res = await webdavRequest("PUT", payload, null, 15000, etag ? { "If-Match": etag } : null);
    if (res.status >= 200 && res.status < 300) return { ok: true, etag: headerOf(res, "ETag") };
    if (res.status === 401) throw new Error("账号或应用密码错误（401）");
    if (res.status === 404) throw new Error("路径不存在（HTTP 404）：请确认 WebDAV 地址在坚果云中可写，例如 https://dav.jianguoyun.com/dav/uaa/uaa-read-progress.json");
    return { ok: false, status: res.status };
  };
  /* 只读 PUT 探测：If-Match 给一个必然不匹配的值，通道正常时服务端回 412 而不改文件；
     即使服务端忽略 If-Match，写入的也是刚读到的云端原文，内容仍不变。
     用途：区分「GET 通、PUT 不通」这类脚本管理器兼容问题，不产生文件内容变更，也不算一次真实上传。 */
  const PROBE_ETAG = '"uaa-diagnostic-probe-never-match"';
  const probePut = async (rawText) => {
    try {
      const res = await webdavRequest("PUT", rawText || "{}", null, 10000, { "If-Match": PROBE_ETAG });
      return { ok: true, status: res.status };
    } catch (error) {
      return { ok: false, error: (error && error.message) || String(error || "未知错误") };
    }
  };
  /* 梯度探测：逐项排除「PUT 方法 / 请求体 / 自定义头」哪一层不被脚本管理器支持。
     每项都写回刚读到的云端原文，且尽量带必然不匹配的 If-Match，文件内容不会变。 */
  const PROBE_VARIANTS = [
    { key: "PUT（仅必要头，无 If-Match）", method: "PUT", extra: null },
    { key: "PUT + If-Match", method: "PUT", extra: { "If-Match": PROBE_ETAG } },
    { key: "POST + X-HTTP-Method-Override: PUT", method: "POST", extra: { "X-HTTP-Method-Override": "PUT", "If-Match": PROBE_ETAG } },
  ];
  const probeVariants = async (rawText) => {
    const payload = rawText || "{}";
    const results = [];
    /* Upstash 通道无需测 WebDAV 的 PUT 梯度：只测一次 GET + 一次「写回云端原文」的 POST，文件内容不变。
       云端尚无记录时会写入 {} 占位，属无害初始化。 */
    if (upstashConfigured()) {
      try {
        const read = await upstashRequest("get");
        results.push({ key: "Upstash GET 读取", ok: read.status > 0 && read.status < 500, status: read.status });
      } catch (error) {
        results.push({ key: "Upstash GET 读取", ok: false, error: (error && error.message) || String(error || "未知错误") });
      }
      try {
        const write = await upstashRequest("set", payload);
        results.push({ key: "Upstash POST 写入", ok: write.status >= 200 && write.status < 300, status: write.status });
      } catch (error) {
        results.push({ key: "Upstash POST 写入", ok: false, error: (error && error.message) || String(error || "未知错误") });
      }
      return results;
    }
    for (const variant of PROBE_VARIANTS) {
      try {
        const res = await webdavRequest(variant.method, payload, null, 8000, variant.extra);
        results.push({ key: variant.key, ok: true, status: res.status });
      } catch (error) {
        results.push({ key: variant.key, ok: false, error: (error && error.message) || String(error || "未知错误") });
      }
    }
    /* 已配置中转时再验一次 POST 中转通道：带必然不匹配的 If-Match，服务端转发后云端文件不变。 */
    if (relayConfigured()) {
      try {
        const out = await relayRequest(payload, PROBE_ETAG);
        results.push({ key: "POST 中转", ok: out.status > 0 && out.status < 500, status: out.status, error: out.error || "" });
      } catch (error) {
        results.push({ key: "POST 中转", ok: false, error: (error && error.message) || String(error || "未知错误") });
      }
    }
    return results;
  };
  /* 由梯度结果给出可执行的修复方向（纯函数，便于单测）。 */
  const variantVerdict = (results) => {
    const byKey = (key) => results.find((r) => r.key === key);
    const plainPut = byKey("PUT（仅必要头，无 If-Match）");
    const ifMatchPut = byKey("PUT + If-Match");
    const postOverride = byKey("POST + X-HTTP-Method-Override: PUT");
    const relay = byKey("POST 中转");
    const upstashWrite = byKey("Upstash POST 写入");
    const upstashRead = byKey("Upstash GET 读取");
    if (upstashWrite && upstashWrite.ok) {
      return "Upstash REST 通道可用（GET " + (upstashRead ? upstashRead.status : "?") + " / POST " + upstashWrite.status +
        "）：把「上传通道」设为 Upstash REST 即可，读 GET 写 POST，无需坚果云账号与中转服务。";
    }
    if (relay && relay.ok) {
      return "POST 中转通道可用（上游 HTTP " + relay.status + "）：把「上传通道」设为 POST 中转即可，服务端代发 PUT 到坚果云。";
    }
    if (plainPut && plainPut.ok && (!ifMatchPut || !ifMatchPut.ok)) {
      return "PUT 方法可用，问题只在 If-Match 自定义头：可去掉该头，改由读后比对/合并保证不覆盖别的设备。";
    }
    if (plainPut && plainPut.ok) return "PUT 与 If-Match 都可用；本次失败可能是限流或偶发，重试一次同步确认。";
    if (postOverride && postOverride.ok) {
      return "PUT 不可达，但 POST 通道可达（服务端回 HTTP " + postOverride.status +
        "，坚果云不接受 POST/override）：用 POST 中转服务代发 PUT 即可，无需换存储。";
    }
    return "写方法（PUT/POST 带 body）在该脚本管理器上均不可达：只能换中转通道（Worker/自建代理转发 PUT）或换存储，fetch 兜底已被 CORS 实测排除。";
  };
  /* 上传：带 If-Match 防止覆盖别的设备刚写进去的进度；冲突就重新拉取合并再写，最多三轮。 */
  const pushMerged = async (etag) => {
    await ensureParentDir();
    let currentEtag = etag || "";
    let lastError = null;
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const result = await putRemote(currentEtag);
      if (result.ok) {
        remoteEtag = result.etag || currentEtag;
        return true;
      }
      if (result.status !== 412 && result.status !== 409 && result.status !== 428) {
        throw new Error("HTTP " + result.status);
      }
      const fresh = await pullRemote();
      if (!fresh) throw new Error("上传冲突（HTTP " + result.status + "）后重新读取远程记录失败");
      const map = loadProgress();
      if (mergeProgress(map, fresh.map)) saveProgress(map);
      currentEtag = fresh.etag;
      lastError = new Error("远程文件已被其他设备更新（HTTP " + result.status + "），已重新合并");
    }
    throw lastError || new Error("上传冲突，重试三轮仍未成功");
  };
  const syncProgress = async (direction) => {
    const needPull = direction === "pull" || direction === "both";
    const needPush = direction === "push" || direction === "both";
    const remote = needPull || needPush ? await pullRemote() : null;
    if (remote) {
      remoteEtag = remote.etag || remoteEtag;
      const current = loadProgress();
      if (mergeProgress(current, remote.map)) saveProgress(current);
    }
    /* 收藏页只拉不推会让云端永远停在旧记录（书追完后不再有章节页触发上传）：
       合并后只要本地与云端内容仍不一致（本地更新），就回写一次。 */
    const diverged = !!remote && signatureOf(loadProgress()) !== signatureOf(remote.map);
    if (needPush || diverged) {
      if (!remote) {
        if (needPush) throw new Error("读取远程记录失败，已取消上传以避免覆盖；请检查网络或权限");
      } else {
        try {
          await pushMerged(remote.etag);
        } catch (error) {
          recordSyncFailure(error);
          throw error;
        }
      }
    }
    if (remote) saveSyncState({ lastSync: Date.now(), ok: true, error: "", exportedAt: remote.exportedAt || "" });
    return loadProgress();
  };
  /* 章节页读完一章就可能被导航卸载：2 秒防抖等不到，必须自己留一条卸载兜底。
     坚果云对 WebDAV 有限流，连读多章时合并成一次 PUT（最短间隔 8 秒），内容没变就不发。 */
  const SYNC_DEBOUNCE = 1200;
  const SYNC_MIN_GAP = 8000;
  let syncTimer = null;
  let pendingSync = false;
  let lastPushAt = 0;
  let lastPushedSignature = "";
  const signatureOf = (map) => Object.keys(map || {}).sort()
    .map((id) => {
      const entry = normalizeEntry(map[id]);
      return entry ? id + ":" + entry.no + ":" + entry.max + ":" + entry.ts : "";
    })
    .join("|");
  const progressSignature = () => signatureOf(loadProgress());
  const flushSync = () => {
    if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
    if (!pendingSync) return;
    pendingSync = false;
    if (!syncConfigured()) return;
    const signature = progressSignature();
    if (signature === lastPushedSignature) return;
    syncProgress("push").then(() => { lastPushedSignature = signature; }).catch(() => {});
  };
  const scheduleSync = (delayMs) => {
    if (!syncConfigured()) return;
    pendingSync = true;
    const gap = Math.max(0, SYNC_MIN_GAP - (Date.now() - lastPushAt));
    const wait = Math.max(SYNC_DEBOUNCE, gap, Number(delayMs) || 0);
    if (syncTimer) clearTimeout(syncTimer);
    syncTimer = setTimeout(() => { lastPushAt = Date.now(); flushSync(); }, wait);
  };
  /* 页面隐藏/卸载时补一次上传：GM_xmlhttpRequest 由扩展后台发出，标签页关掉也常能写完。
     这里不先 GET，直接 PUT 本地合并结果，并带上最近一次读到的 ETag，冲突时让服务器拒绝而不是覆盖别人。 */
  const flushOnLeave = () => {
    if (syncTimer) { clearTimeout(syncTimer); syncTimer = null; }
    if (!pendingSync) return;
    pendingSync = false;
    if (!syncConfigured()) return;
    lastPushedSignature = progressSignature();
    putRemote(remoteEtag).then((result) => {
      saveSyncState(result.ok
        ? { lastSync: Date.now(), ok: true, error: "" }
        : { lastSync: Date.now(), ok: false, error: "离开页面时上传失败（HTTP " + result.status + "），下次打开会自动补传" });
    }).catch((error) => { recordSyncFailure(error); });
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flushOnLeave();
  });
  window.addEventListener("pagehide", flushOnLeave);

  /* ===== 章节页：读到章节底部才记为已读 ===== */
  const CHAPTER_TAIL_GAP = 32;

  const showReadToast = (text) => {
    try {
      let el = document.getElementById("uaa-read-toast");
      const light = document.documentElement.getAttribute("data-theme") === "light";
      if (!el) {
        el = document.createElement("div");
        el.id = "uaa-read-toast";
        el.setAttribute(
          "style",
          "position:fixed;left:50%;bottom:24px;z-index:2147483000;padding:8px 14px;border-radius:999px;" +
            "font-size:12.5px;line-height:1.2;pointer-events:none;opacity:0;transform:translate(-50%,12px);" +
            "transition:opacity .18s ease,transform .18s ease;box-shadow:0 6px 20px rgba(0,0,0,.28);"
        );
        document.body.appendChild(el);
      }
      el.style.background = light ? "rgba(31,29,36,.9)" : "rgba(255,255,255,.92)";
      el.style.color = light ? "#ffffff" : "#1f1d24";
      el.textContent = text;
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translate(-50%,0)";
      });
      clearTimeout(showReadToast.timer);
      showReadToast.timer = setTimeout(() => {
        el.style.opacity = "0";
        el.style.transform = "translate(-50%,12px)";
      }, 2200);
    } catch (error) {}
  };

  /* 章节/剧集页路径决定进度键前缀：小说沿用原来的纯数字键（兼容已有记录与云端同步），
     有声 / 漫画加前缀，避免三类的数字 ID 撞车后互相覆盖。 */
  const chapterPath = location.pathname.replace(/\/+$/, "");
  /* 有声没有独立章节页：播放器内嵌在 /audio/intro 详情页，按当前选中的「第N集」记账。 */
  const AUDIO_DETAIL = chapterPath === "/audio/intro";
  const CHAPTER_TYPE = chapterPath === "/comic/chapter" ? 3
    : (AUDIO_DETAIL || chapterPath === "/audio/chapter" || chapterPath === "/audio/play") ? 2
    : chapterPath === "/novel/chapter" ? 1 : 0;
  const chapterStoreId = (id) => (CHAPTER_TYPE && CHAPTER_TYPE !== 1 ? CHAPTER_TYPE + ":" + id : String(id));

  const commitChapterProgress = (chapter) => {
    const map = loadProgress();
    const id = chapter.novelId || chapter.bookId || chapter.audioId || chapter.comicId;
    if (!id) return;
    /* no 是全书绝对章号（跨卷连续），chapterCount 是全书总章数，避免按标题里的「第N章」误算。
       max 是历史最高已读章号（水位线）：重读旧章时 no 会变小，max 不会，未读章数按 max 算才不会虚增。 */
    const no = Number(chapter.no || 0);
    const total = Number(chapter.chapterCount || chapter.total || 0);
    const key = chapterStoreId(id);
    const previous = normalizeEntry(map[key]);
    const max = Math.max(no, previous ? previous.max : 0);
    map[key] = { no, max, total: total || (previous ? previous.total : 0), sort: Number(chapter.sort) || 0, title: chapter.title || "", ts: Date.now() };
    saveProgress(map);
    scheduleSync();
    const unit = CHAPTER_TYPE === 2 ? "集" : CHAPTER_TYPE === 3 ? "话" : "章";
    showReadToast("已记下进度：" + (chapter.title || "第 " + no + " " + unit));
  };

  /* 观察阅读区底部：滚到本章末尾（或整章一屏可见）并停留片刻才记账，进页面不直接算已读。 */
  const watchChapterEnd = (commit) => {
    let done = false;
    let scrollHost = null;
    let dwellTimer = null;
    let pollTimer = null;

    const host = () => {
      if (scrollHost && scrollHost.isConnected) return scrollHost;
      const content = document.getElementById("readerContent");
      let el = content ? content.parentElement : null;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight + 8) {
          scrollHost = el;
          return el;
        }
        el = el.parentElement;
      }
      scrollHost = document.scrollingElement || document.documentElement;
      return scrollHost;
    };

    const tailVisible = () => {
      const box = host();
      if (!box) return false;
      const nav = document.querySelector(".r-nextnav");
      if (nav) {
        const rect = nav.getBoundingClientRect();
        const boxRect = box.getBoundingClientRect();
        const top = Math.max(rect.top, boxRect.top);
        const bottom = Math.min(rect.bottom, boxRect.bottom);
        if (bottom - top > 4) return true;
      }
      const gap = box.scrollHeight - box.scrollTop - box.clientHeight;
      if (gap <= CHAPTER_TAIL_GAP) return true;
      /* 短章或宽屏下整章一屏可见时，同样算读到本章末尾。 */
      return box.scrollHeight <= box.clientHeight + CHAPTER_TAIL_GAP;
    };

    const stop = () => {
      document.removeEventListener("visibilitychange", visibilityChanged);
      document.removeEventListener("scroll", schedule, true);
      window.removeEventListener("resize", schedule);
      if (pollTimer) clearInterval(pollTimer);
      if (dwellTimer) clearTimeout(dwellTimer);
    };

    const commitOnce = () => {
      if (done || document.hidden) return;
      done = true;
      stop();
      commit();
    };

    const schedule = () => {
      if (done) return;
      if (document.hidden || !tailVisible()) {
        if (dwellTimer) clearTimeout(dwellTimer);
        dwellTimer = null;
        return;
      }
      if (dwellTimer) return;
      /* 停留 600ms 再记账：快速划过、误触滚动都不会把整章算成已读。 */
      dwellTimer = setTimeout(commitOnce, 600);
    };

    const visibilityChanged = () => {
      clearInterval(pollTimer);
      pollTimer = null;
      schedule(); // 切到后台时取消正在等待的已读确认。
      if (!document.hidden && !done) pollTimer = setInterval(schedule, 800);
    };
    document.addEventListener("visibilitychange", visibilityChanged);
    if (!document.hidden) pollTimer = setInterval(schedule, 800);
    document.addEventListener("scroll", schedule, true);
    window.addEventListener("resize", schedule);
    schedule();
  };

  /* 各内容类型的章节页共用站点模板，但全局变量名可能不同：先认常见名字，再扫 UAA_* 对象兜底。 */
  const findChapter = (pageWindow) => {
    const direct = pageWindow.UAA_CHAPTER || pageWindow.UAA_COMIC || pageWindow.UAA_AUDIO || pageWindow.UAA_EPISODE || pageWindow.UAA_PLAY;
    if (direct) return direct;
    try {
      for (const key of Object.keys(pageWindow)) {
        if (!/^UAA_/.test(key)) continue;
        const value = pageWindow[key];
        if (value && typeof value === "object" && (value.novelId || value.bookId || value.audioId || value.comicId)) return value;
      }
    } catch (error) {}
    return null;
  };

  /* 有声详情页：播放器内嵌，选集按钮带 data-episode / dt-li--on，播完那一集才记进度。 */
  const recordAudioDetailProgress = () => {
    const pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
    let attempts = 0;
    const committed = {};
    const timer = setInterval(() => {
      const detail = pageWindow.UAA_DETAIL;
      /* 播放器节点是点「播放」后才创建的，不能等它出现再挂监听；
         只要拿到作品 ID 就挂 document 捕获监听，之后创建的 <audio>/<video> 一样能收到事件。 */
      if (!detail || !detail.resourceId) {
        if (++attempts > 40) clearInterval(timer);
        return;
      }
      clearInterval(timer);
      const total = document.querySelectorAll(".dt-li[data-episode]").length || 0;
      if (uaaConfig.markAtBottom === false) {
        const current = document.querySelector(".dt-li--on[data-episode]");
        const no = Number(current && current.getAttribute("data-episode")) || 0;
        if (no) commitChapterProgress({ novelId: detail.resourceId, no, chapterCount: total, title: "第" + no + "集" });
        return;
      }
      const finish = () => {
        /* 播完时再读选集按钮：用户可能已经切到下一集，用当前集数才不会记错。 */
        const activeNow = document.querySelector(".dt-li--on[data-episode]");
        const no = Number(activeNow && activeNow.getAttribute("data-episode")) || 0;
        if (!no || committed[no]) return;
        committed[no] = true;
        commitChapterProgress({ novelId: detail.resourceId, no, chapterCount: total, title: "第" + no + "集" });
      };
      /* 媒体事件不冒泡，用捕获阶段监听 document，播放器换 <audio> 节点后依然有效。 */
      document.addEventListener("ended", (event) => {
        if (!event.target || !/^(AUDIO|VIDEO)$/.test(event.target.tagName)) return;
        finish();
      }, true);
      document.addEventListener("timeupdate", (event) => {
        const el = event.target;
        if (!el || !/^(AUDIO|VIDEO)$/.test(el.tagName) || !el.duration || el.currentTime < el.duration - 2) return;
        /* 拖到结尾也算听完，避免结尾几秒缓冲导致 ended 不触发。 */
        finish();
      }, true);
    }, 250);
  };

  const recordChapterProgress = () => {
    if (!uaaConfig.localProgress || !CHAPTER_TYPE) return;
    if (AUDIO_DETAIL) { recordAudioDetailProgress(); return; }
    const pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
    let attempts = 0;
    const timer = setInterval(() => {
      const chapter = findChapter(pageWindow);
      if (chapter && (chapter.novelId || chapter.bookId || chapter.audioId || chapter.comicId)) {
        clearInterval(timer);
        if (uaaConfig.markAtBottom === false) {
          commitChapterProgress(chapter);
          return;
        }
        let waits = 0;
        const start = () => {
          /* 等阅读区渲染出来再挂观察，避免章节页懒加载时算错高度。 */
          const ready = document.getElementById("readerContent") || document.querySelector(".reader-body");
          if (!ready && ++waits < 20) {
            setTimeout(start, 300);
            return;
          }
          if (CHAPTER_TYPE === 2) {
            /* 有声播放器没有可滚动正文：播完（或拖到结尾）才算听完了这一集，打开页面不算已读。 */
            const media = [...document.querySelectorAll("audio, video")];
            let listened = false;
            const finish = () => {
              if (listened) return;
              listened = true;
              commitChapterProgress(chapter);
            };
            media.forEach((el) => {
              el.addEventListener("ended", finish);
              el.addEventListener("timeupdate", () => {
                if (el.duration && el.currentTime >= el.duration - 2) finish();
              });
            });
            /* 自定义播放器且页面里没有媒体元素时不猜「已听完」，只靠账号历史显示读到哪一集。 */
            return;
          }
          watchChapterEnd(() => commitChapterProgress(chapter));
        };
        start();
        return;
      }
      if (++attempts > 40) clearInterval(timer);
    }, 250);
  };
  recordChapterProgress();

  /* ===== 收藏页分类：本地进度 + 服务器历史，支持跨页全量 ===== */
  (function initFavTabs() {
    const path = location.pathname.replace(/\/+$/, "");
    if (path !== "/member/collect.html" && path !== "/member/collect") return;
    if (!uaaConfig.favTabs) return;

    /* 三类内容的数字 ID 会撞车，进度/历史/目录缓存必须按类型隔离，否则有声第 1 集会盖掉小说第 1 章。 */
    const favType = FAV_TYPE;
    const storeId = (id) => (favType === 1 ? String(id) : favType + ":" + id);

    const uidKey = Object.keys(localStorage).find((key) => key.startsWith("uaa_dsync:"));
    const cacheKey = "uaa-fav-history:" + (uidKey ? uidKey.split(":")[1] : "anon") + (favType === 1 ? "" : ":t" + favType);
    const TTL = 30 * 60 * 1000;
    /* 卡片快照缓存：短TTL内直接命中，长TTL内先用旧快照渲染再后台刷新。
       布局参与 key，因为快照里的 html 已经带了该布局注入的节点。 */
    const CARD_CACHE_TTL = 10 * 60 * 1000;
    const CARD_CACHE_SOFT_TTL = 2 * 60 * 1000;
    const cardsCacheKey = "uaa-fav-cards:" + (uidKey ? uidKey.split(":")[1] : "anon") + ":t" + favType + ":" + uaaConfig.favLayout;
    let localProgress = loadProgress();
    const historyMap = {};

    /* 小说用「章」、有声用「集」、漫画用「话」（偶见「回」），统一取数字做水位线比较。 */
    const chapterNo = (text) => {
      const match = String(text || "").match(/第\s*(\d+)\s*[章集话回]/);
      return match ? parseInt(match[1], 10) : null;
    };
    /* 「最新：」后的章节名优先取章节节点本身（站点自带的 .cn-lcard__ch，或脚本另建的 .uaa-latest__ch），
       其次取「最新：」标签后面的那个元素。都不行才退回整卡正则 —— 那条正则会连带把
       「都市 2.92K… 13小时前收藏」一起吞进来，字符串里还带着会变的相对时间，
       既比不出「站点加了新章」，又会让每次刷新都误判成有变化：
       读完进追更的书更新后回不到「阅读中」，一半原因就在这里。 */
    const latestOf = (root) => {
      const node = root.querySelector(".uaa-latest__ch") || root.querySelector(".cn-lcard__ch");
      const text = node ? node.textContent.replace(/\s+/g, " ").trim() : "";
      if (text) return text;
      const label = [...root.querySelectorAll("b, span, em, i, div")].find(
        (el) => el.textContent.replace(/\s+/g, "") === "最新："
      );
      const next = label && label.nextElementSibling;
      const after = next ? next.textContent.replace(/\s+/g, " ").trim() : "";
      if (after) return after;
      const match = root.textContent.replace(/\s+/g, " ").match(/最新：\s*(第[^（(]{0,60})/);
      return match ? match[1].trim() : null;
    };
    const finishedOf = (card) => {
      const status = card.querySelector(".cn-st");
      return /完结/.test((status ? status.className + " " + status.textContent : "") + card.textContent);
    };
    const cardLink = (card) => card.querySelector('a[href*="/intro"]');
    const cardId = (card) => {
      const idEl = card.querySelector("[data-id]");
      if (idEl) return idEl.getAttribute("data-id");
      const link = cardLink(card);
      const match = link && link.getAttribute("href").match(/id=(\d+)/);
      return match ? match[1] : null;
    };
    /* 详情页路径跟着卡片走：/novel/intro、/audio/intro、/comic/intro 目录结构一致。 */
    const cardDetailPath = (card) => {
      const link = cardLink(card);
      const match = link && (link.getAttribute("href") || "").match(/(\/(?:novel|audio|comic)\/intro)\b/);
      return match ? match[1] : FAV_TYPES[favType].path;
    };
    /* 卡片上的「52话 · 观看 …」是总集数，服务端目录抓不到时用它兜底。 */
    const cardTotal = (card) => {
      const match = card.textContent.replace(/\s+/g, " ").match(/(\d+)\s*[章集话回]\s*·/);
      return match ? parseInt(match[1], 10) : 0;
    };
    /* 行式布局右下角显示的书本字数：优先用卡片现成的「3.64万字」或 data-sort-words；
       收藏卡片这两种数据都可能没有，此时按 id 懒加载详情页 .nd-stats 的「字数」，结果长期缓存。 */
    const wordCountOf = (card) => {
      const node = card.querySelector(".cn-lcard__wc");
      const text = node ? node.textContent.replace(/\s+/g, " ").trim() : "";
      if (text) return text;
      const words = parseInt(card.getAttribute("data-sort-words"), 10);
      if (!Number.isFinite(words) || words <= 0) return "";
      return (words / 10000).toFixed(2).replace(/\.?0+$/, "") + "万字";
    };
    const WORD_COUNT_KEY = "uaa-word-count";
    let wordCountCache = {};
    try { wordCountCache = GM_getValue(WORD_COUNT_KEY, {}) || {}; } catch (error) {}
    // 字数是可重建缓存：合并批量更新，避免每本书都重写整个对象。
    let wordCountSaveTimer = null;
    let wordCountDirty = false;
    const flushWordCounts = () => {
      clearTimeout(wordCountSaveTimer);
      wordCountSaveTimer = null;
      if (!wordCountDirty) return;
      const keys = Object.keys(wordCountCache);
      keys.slice(0, Math.max(0, keys.length - 2000)).forEach((key) => delete wordCountCache[key]);
      try { GM_setValue(WORD_COUNT_KEY, wordCountCache); wordCountDirty = false; } catch (error) {}
    };
    const saveWordCounts = () => {
      wordCountDirty = true;
      if (!wordCountSaveTimer) wordCountSaveTimer = setTimeout(flushWordCounts, 5000);
    };
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) flushWordCounts();
    });
    window.addEventListener("pagehide", flushWordCounts);
    const parseDetailWordCount = (html) => {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const stat = [...doc.querySelectorAll(".nd-stats .nd-stat")].find((el) => {
        const label = el.querySelector(".l");
        return label && label.textContent.replace(/\s+/g, "") === "字数";
      });
      const value = stat && stat.querySelector(".n");
      return value ? value.textContent.replace(/\s+/g, " ").trim() : "";
    };
    const applyWordCountToCards = (id, text) => {
      if (!text || uaaConfig.favLayout !== "rows") return;
      document.querySelectorAll("#uaa-fav-all .cl-card, #" + FAV_GRID_ID + " .cl-card").forEach((card) => {
        if (cardId(card) !== id || card.querySelector(".uaa-wc")) return;
        const wc = document.createElement("span");
        wc.className = "uaa-wc";
        wc.textContent = text;
        card.appendChild(wc);
      });
    };
    const wordCountQueue = [];
    const wordCountQueued = new Set();
    const wordCountAttempted = new Set();
    let wordCountPumpStarted = false;
    const pumpWordCountQueue = async () => {
      if (wordCountPumpStarted) return;
      wordCountPumpStarted = true;
      while (wordCountQueue.length) {
        const item = wordCountQueue.shift();
        wordCountQueued.delete(item.id);
        if (!wordCountCache[item.id] && !wordCountAttempted.has(item.id)) {
          wordCountAttempted.add(item.id);
          try {
            const response = await fetch(item.url, { credentials: "same-origin", cache: "force-cache" });
            if (response.ok) {
              const text = parseDetailWordCount(await response.text());
              if (text) {
                wordCountCache[item.id] = text;
                saveWordCounts();
                applyWordCountToCards(item.id, text);
              }
            }
          } catch (error) {}
          await new Promise((resolve) => setTimeout(resolve, 200));
        }
      }
      wordCountPumpStarted = false;
    };
    const ensureWordCount = (card) => {
      if (uaaConfig.favLayout !== "rows") return;
      const id = cardId(card);
      if (!id) return;
      const cached = wordCountCache[id] || wordCountOf(card);
      if (cached) {
        if (!wordCountCache[id]) {
          wordCountCache[id] = cached;
          saveWordCounts();
        }
        applyWordCountToCards(id, cached);
        return;
      }
      if (wordCountQueued.has(id) || wordCountAttempted.has(id)) return;
      const link = cardLink(card);
      const url = (link && link.getAttribute("href")) || cardDetailPath(card) + "?id=" + encodeURIComponent(id);
      wordCountQueued.add(id);
      wordCountQueue.push({ id, url });
      pumpWordCountQueue();
    };

    /* 账号历史的「续读 第N章」= 最近打开过的章节，不是「已读完到第N章」：
       站点一打开章节页就写这条记录。所以它只能补「最近阅读点」，绝不能抬已读水位线——
       否则没读完的一章会被算成已读，书还会被提前推进「追更」。 */
    const historyNoOf = (id) => {
      const text = historyMap[id];
      if (!text) return 0;
      const toc = readTocCache(id);
      const no = toc ? matchChapterNo(toc, text) : chapterNo(text);
      return Number(no) || 0;
    };

    const classify = (id, latest, finished) => {
      const local = normalizeEntry(localProgress[storeId(id)]);
      const remote = historyMap[id] || "";
      const remoteNo = historyNoOf(id);
      const info = progressOf(id, resumeTextOf(id), latest);
      if (!local && !remoteNo && !info) return "reading";
      /* 有全书绝对章号 / 目录总数时直接比大小，避免「每卷从第1章重新计数」把追更算成阅读中。 */
      const total = (info && info.total) || 0;
      /* 只认水位线（真读到章底），不认账号历史的「续读」：那是打开页面就写的最近阅读点。
         把它算进来会让「刚点开最新章」立刻变成「已追平」，正是书没读完就跳进「追更」的原因。 */
      const reached = Math.max(local ? local.max : 0, info ? info.max : 0);
      if (total > 0) {
        /* 分类看水位线：追平过就算追更，重读旧章不会把书退回「阅读中」。 */
        if (!reached) return "reading";
        if (reached < total) return "reading";
        return finished ? "finished" : "following";
      }
      /* 没有目录时的兜底同样只认水位线：历史里出现「最新那一章的标题」只说明打开过它。
         本地一次都没读到章底（reached=0）时，这本书必须留在「阅读中」。 */
      if (!reached) return "reading";
      /* 没有目录时先比标题：账号历史的「续读」就是卡片上的「最新」→ 已经追平，
         这比拿「第N章」的数字硬比可靠（站点每卷重新计数，而且章名会带卷名）。 */
      const latestText = normText(latest);
      const historyText = normText(remote);
      if (latestText && historyText && (historyText.indexOf(latestText) >= 0 || latestText.indexOf(historyText) >= 0)) {
        return finished ? "finished" : "following";
      }
      const latestNo = chapterNo(latest);
      if (latestNo != null && reached >= latestNo) return finished ? "finished" : "following";
      return "reading";
    };

    let historyRefreshStarted = false;
    const refreshHistory = (onUpdated) => new Promise((resolve) => {
      if (historyRefreshStarted) return resolve();
      historyRefreshStarted = true;
      const done = () => {
        try { GM_setValue(cacheKey, { ts: Date.now(), map: historyMap }); } catch (error) {}
        if (typeof onUpdated === "function") onUpdated();
        resolve();
      };
      const step = (page) => {
        if (page > 10) return done();
        fetch("/member/history?type=" + favType + "&page=" + page, { credentials: "include" })
          .then((res) => (res.ok ? res.text() : ""))
          .then((html) => {
            if (!html) return done();
            const doc = new DOMParser().parseFromString(html, "text/html");
            const items = doc.querySelectorAll(".hi-item");
            if (!items.length) return done();
            items.forEach((item) => {
              const id = item.getAttribute("data-id");
              const go = item.querySelector(".cn-lact--go");
              if (id && go) historyMap[id] = go.textContent.replace(/^\s*续读\s*/, "").trim();
            });
            step(page + 1);
          })
          .catch(() => done());
      };
      step(1);
    });
    const loadHistory = (onUpdated) => {
      let fresh = false;
      try {
        const cached = GM_getValue(cacheKey, null);
        if (cached && cached.map) {
          Object.assign(historyMap, cached.map);
          fresh = !!(cached.ts && Date.now() - cached.ts < TTL);
        }
      } catch (error) {}
      /* 缓存即使过期也先装进内存；刷新放后台，首屏不再串行等最多 10 页历史。 */
      if (fresh) return Promise.resolve();
      Promise.resolve().then(() => refreshHistory(onUpdated));
      return Promise.resolve();
    };

    /* 账号级浏览历史是跨浏览器共享的「最新事实」：本地记录落后时（例如另一台读到了末章、
       但那次上传被页面卸载掐掉），直接用水位线补齐并把本地推回云端，避免永久卡在「未读 1」。 */
    const reconcileFromHistory = () => {
      let changed = false;
      Object.keys(historyMap).forEach((id) => {
        const storeKey = storeId(id);
        let entry = normalizeEntry(localProgress[storeKey]);
        const toc = readTocCache(id);
        if (!entry) {
          /* 本机从没读过这本，但站点历史里有：补一条只为显示「读到第几章」，
             水位线写 0 —— 历史只能证明「打开过这一章」，不能证明「读到章底」。 */
          const no = toc ? matchChapterNo(toc, historyMap[id]) : chapterNo(historyMap[id]);
          if (no == null) return;
          localProgress[storeKey] = { no, max: 0, total: toc ? toc.total : 0, sort: 0, title: historyMap[id], ts: Date.now() };
          changed = true;
          return;
        }
        /* 目录里认不出这个标题时（站点改了章节名/目录还没抓回来）宁可不动，也不写一个猜出来的章号。 */
        let no = toc ? matchChapterNo(toc, historyMap[id]) : null;
        /* 目录还没抓回来时用「第N章」兜底：同卷内的章号仍然可比，只是可能虚高，先保证不把已读判成未读。 */
        if (no == null && !toc) no = chapterNo(historyMap[id]);
        if (no == null) return;
        const total = entry.total || (toc ? toc.total : 0);
        if (no > Math.max(entry.no, entry.max)) {
          /* 账号历史比本地更靠后：只推「最近阅读点」，水位线原地不动。
             站点的「续读 第N章」是打开页面就会写的，它证明「打开了第N章」，不证明「读完了第N章」；
             拿它抬水位线等于替用户宣布已读完，未读直接清零、书也被推进「追更」。 */
          localProgress[storeKey] = { no, max: entry.max, total, sort: entry.sort, title: historyMap[id], ts: Date.now() };
          changed = true;
        } else if (no === Math.max(entry.no, entry.max) && historyMap[id] && normText(historyMap[id]) !== normText(entry.title)) {
          /* 同一章：本地没存标题，或站点改了章名（「第252章 魏家（完）」是后来补的写法）——以历史为准。
             章号对不上时不动手：分卷书同名章节很多，猜错比不填更糟。 */
          localProgress[storeKey] = { no: entry.no, max: entry.max, total, sort: entry.sort, title: historyMap[id], ts: entry.ts };
          changed = true;
        }
      });
      if (changed) saveProgress(localProgress);
      return changed;
    };

    const resumeTextOf = (id) => {
      const local = localProgress[storeId(id)];
      if (local && local.title) return local.title;
      return historyMap[id] || "";
    };

    const resumeLabel = (text) => (text ? "读到：" + text : "未读");
    /* 读到 / 未读同时写成 class，行式布局据此显示进度行和未读圆点。 */
    const applyResume = (card, text) => {
      const hasRead = !!text;
      const by = card.querySelector(".cn-lcard__by");
      if (by) {
        by.textContent = resumeLabel(text);
        by.classList.toggle("uaa-read", hasRead);
        by.classList.toggle("uaa-unread", !hasRead);
      }
      card.classList.toggle("uaa-read", hasRead);
      card.classList.toggle("uaa-unread", !hasRead);
    };
    /* ===== 章节进度：总章数与绝对章号（按目录，不按标题里的「第N章」） ===== */
    const TOC_TTL = 30 * 24 * 60 * 60 * 1000;
    const tocCache = {};
    const tocKey = (id) => "uaa-toc:" + storeId(id);
    const normText = (text) => String(text || "").replace(/\s+/g, "");

    const readTocCache = (id) => {
      const key = storeId(id);
      if (tocCache[key]) return tocCache[key];
      try {
        const data = GM_getValue(tocKey(id), null);
        if (data && data.ts && data.total && Date.now() - data.ts < TOC_TTL) {
          tocCache[key] = data;
          return data;
        }
      } catch (error) {}
      return null;
    };

    const fetchToc = (id, latestHint, detailPath, totalHint) => new Promise((resolve) => {
      /* 小说仍是 /novel/intro；有声 /audio/intro、漫画 /comic/intro 的目录结构与小说一致。 */
      fetch((detailPath || FAV_TYPES[favType].path) + "?id=" + id, { credentials: "include" })
        .then((res) => (res.ok ? res.text() : ""))
        .then((html) => {
          if (!html) return resolve(null);
          const doc = new DOMParser().parseFromString(html, "text/html");
          const rows = [];
          doc.querySelectorAll("#detail .ndc-row").forEach((row, index) => {
            /* 服务端 HTML 没有 data-no（站点是运行时补的），此时目录顺序就是全书绝对章号。 */
            const no = parseInt(row.getAttribute("data-no"), 10) || index + 1;
            const volBox = row.closest(".ndc-vol");
            const volEl = volBox ? volBox.querySelector(".ndc-vol__t") : null;
            rows.push({
              no,
              title: (row.getAttribute("title") || (row.querySelector(".ndc-name") ? row.querySelector(".ndc-name").textContent : "")).trim(),
              vol: volEl ? volEl.textContent.trim() : "",
            });
          });
          const declared = parseInt((html.match(/全\s*(\d+)\s*[章集话回]/) || [])[1], 10)
            || parseInt((html.match(/共\s*(\d+)\s*[章集话回]/) || [])[1], 10)
            || Number(totalHint) || 0;
          /* 有声/漫画详情的目录多为前端渲染，服务端只给「最新：第N集/话」；用卡片总数与最新集数兜底，
             不要因为只抓到一个「最新」链接就把总数当成 1（否则追更 book 会被误判成已读完）。 */
          const latestNo = chapterNo(latestHint) || 0;
          const total = Math.max(rows.length, declared, latestNo);
          if (!total) return resolve(null);
          if (!rows.length && latestHint) rows.push({ no: total, title: latestHint, vol: "" });
          const data = { ts: Date.now(), total, rows, latest: latestHint };
          tocCache[storeId(id)] = data;
          // 大目录仍保留在当前页用于精确匹配，但不重复持久化大对象。
          try {
            if (JSON.stringify(data).length <= 128 * 1024) GM_setValue(tocKey(id), data);
          } catch (error) {}
          resolve(data);
        })
        .catch(() => resolve(null));
    });

    /* 把「读到」的章节标题落回目录里的绝对章号；多卷同名章节用卷名消歧。 */
    const matchChapterNo = (toc, readText) => {
      const text = normText(readText);
      if (!text) return null;
      const rows = toc.rows || [];
      let hits = rows.filter((row) => row.title && normText(row.title) === text);
      if (!hits.length) hits = rows.filter((row) => row.title && text.indexOf(normText(row.title)) >= 0);
      if (!hits.length) return null;
      if (hits.length > 1) {
        const byVol = hits.filter((row) => {
          const volName = normText(row.vol).replace(/^第[一二三四五六七八九十百零\d]+卷/, "");
          return volName && text.indexOf(volName) >= 0;
        });
        return byVol.length === 1 ? byVol[0].no : null;
      }
      return hits[0].no;
    };

    /* done=最近阅读点（进度条按它走），max=历史最高已读章号（「未读」按它算）。
       两者分开后：重读旧章不会让未读暴涨，落后设备也不会把已追平的书显示成未读 N。
       max 允许小于 done：打开最后一章但还没读到章底时，水位线就停在上一章，那一章仍算未读。 */
    const progressOf = (id, readText, latestHint) => {
      const local = normalizeEntry(localProgress[storeId(id)]);
      const toc = readTocCache(id);
      /* 站点目录会加章（新更、补番外），本地旧总数会把「读到末章」算成差一章：有目录就以目录为准。
         目录还没抓回来或抓取失败时，卡片上的「最新：第N章/集/话」是总章数的硬下限：
         读完进「追更」的书更新后，旧缓存里的总数会让它一直显示已追平、永远回不到「阅读中」。 */
      const latestNo = chapterNo(latestHint) || 0;
      const total = Math.max(toc ? toc.total : (local ? local.total : 0), latestNo);
      if (!total) return null;
      if (local) {
        /* 进度条跟「本地记下的最近阅读点」；本地从没记过才用账号历史兜底（历史是打开页面就写的）。 */
        const pointer = local.no || historyNoOf(id) || local.max;
        const done = Math.max(0, Math.min(pointer, total));
        const max = Math.max(0, Math.min(local.max, total));
        return { done, max, total };
      }
      /* 本机没记录：只按目录把历史/卡片上的「读到」标题落成章号，水位线留 0（没读到章底就是没读）。 */
      const no = toc ? matchChapterNo(toc, readText) : null;
      const done = no == null ? 0 : Math.max(0, Math.min(no, total));
      return { done, max: 0, total };
    };

    /* 行式布局写进度条 + 「93/103 · 未读 10」，书架布局只写 --uaa-progress 给封面细条。 */
    const renderProgress = (card, info) => {
      const rowsLayout = uaaConfig.favLayout === "rows";
      let row = card.querySelector(".uaa-progress");
      if (!rowsLayout || !info) {
        if (row) row.remove();
      } else {
        if (!row) {
          const box = card.querySelector(".cn-lcard__in");
          if (!box) return;
          row = document.createElement("div");
          row.className = "uaa-progress";
          const bar = document.createElement("span");
          bar.className = "uaa-progress__bar";
          const fill = document.createElement("i");
          fill.className = "uaa-progress__fill";
          bar.append(fill);
          const text = document.createElement("span");
          text.className = "uaa-progress__text";
          row.append(bar, text);
          box.append(row);
        }
        const textEl = row.querySelector(".uaa-progress__text");
        textEl.textContent = "";
        if (info.done > 0) {
          textEl.append(document.createTextNode(info.done + "/" + info.total));
          /* 未读只按水位线 max 算：最近阅读点可以领先（打开新章还没读到章底），
             那一章没读完就得继续算作未读，否则卡片会显示「42/42」像是已经追平。 */
          const left = Math.max(0, info.total - info.max);
          if (left > 0) {
            const strong = document.createElement("strong");
            strong.textContent = " · 未读 " + left;
            textEl.append(strong);
          } else if (info.done < info.total) {
            /* 进度条按最近阅读点走，未读按水位线算：曾经追平、现在回看旧章时把状态写清楚。 */
            const done = document.createElement("strong");
            done.textContent = " · 已追平";
            textEl.append(done);
          }
        } else {
          textEl.textContent = "共 " + info.total + " 章";
        }
      }
      if (info && info.done > 0) {
        /* 首章也留一点长度，避免进度条看起来像渲染残影。 */
        const percent = Math.max(4, Math.min(100, Math.round((info.done / info.total) * 100)));
        card.style.setProperty("--uaa-progress", percent + "%");
      } else {
        card.style.removeProperty("--uaa-progress");
      }
    };

    const cardReadText = (card) => {
      const by = card.querySelector(".cn-lcard__by");
      return by ? by.textContent.replace(/^读到[:：]/, "") : "";
    };

    const refreshProgress = () => {
      document.querySelectorAll("#uaa-fav-all .cl-card, #" + FAV_GRID_ID + " .cl-card").forEach((card) => {
        const id = cardId(card);
        if (!id) return;
        /* 卡片上的「最新」也是总章数的下限：目录没抓回来时靠它判断这本书是不是又被更新了。 */
        renderProgress(card, progressOf(id, cardReadText(card), latestOf(card)));
      });
    };
    /* 对账把本地记录抬高之后，「读到」那一行也得重画，否则数字变了文案还是旧的。 */
    const refreshResume = () => {
      document.querySelectorAll("#uaa-fav-all .cl-card, #" + FAV_GRID_ID + " .cl-card").forEach((card) => {
        const id = cardId(card);
        if (id) applyResume(card, resumeTextOf(id));
      });
    };

    /* 目录按需抓取：先读本地缓存，缺失时逐本拉详情页（串行 + 间隔），取到就刷新进度。 */
    let tocQueueStarted = false;
    /* 抓目录失败（被限流/网络抖动）会让这本书永远算不出进度、赖在「阅读中」：失败的单独排一轮重试。 */
    const tocFailed = [];
    /* 卡片的「最新」比缓存里的目录新：站点加了章，缓存的总章数已经过时，必须重抓。
       读完进「追更」的书更新后不回「阅读中」就是这个 —— 老逻辑先看 needsTotal/stale，
       本地有 total 且历史标题没变就直接 return，压根没走到「最新」的比较，缓存总数永远停在旧值。 */
    const tocGrew = (cached, card) => {
      if (!cached) return false;
      if (card.latest && cached.latest && normText(card.latest) !== normText(cached.latest)) return true;
      const cardNo = chapterNo(card.latest);
      return cardNo != null && cardNo > (Number(cached.total) || 0);
    };
    const prefetchTocs = (cards, retryPass) => {
      if (tocQueueStarted && !retryPass) return;
      tocQueueStarted = true;
      const ids = [];
      const seen = {};
      cards.forEach((card) => {
        const id = card.id;
        if (!id || seen[id]) return;
        seen[id] = 1;
        const local = normalizeEntry(localProgress[storeId(id)]);
        const cached = readTocCache(id);
        /* 本地记录和账号历史里的「续读」章节不一致时必须抓一次目录：分卷书的第N章不能直接比大小，
           没有目录就没法判断到底是谁更新（这正是「另一台读到 252，这台还停在 251」的场景）。 */
        const history = historyMap[id] || "";
        const stale = history && local && local.title && normText(history).indexOf(normText(local.title)) < 0;
        const needsTotal = !local || !local.total;
        /* 站点更新过（卡片最新 ≠ 缓存最新）时，无论本地记录多完整都要重抓一次目录。 */
        const grown = tocGrew(cached, card);
        if (!needsTotal && !stale && !grown) return;
        if (cached && !stale && !grown && (!cached.latest || !card.latest || normText(cached.latest) === normText(card.latest))) return;
        ids.push({ id, latest: card.latest || "", detail: card.detail, total: card.total });
      });
      if (!ids.length) return;
      let index = 0;
      const step = () => {
        if (index >= ids.length) {
          reclassify();
          return;
        }
        const item = ids[index++];
        fetchToc(item.id, item.latest, item.detail, item.total).then((data) => {
          if (!data && !retryPass) tocFailed.push(item);
          scheduleUiRefresh();
          setTimeout(step, 120);
        });
      };
      setTimeout(step, 400);
      /* 失败的一轮只重试一次：脚本限流时反复拉目录会把收藏页拖慢。 */
      setTimeout(() => {
        if (!tocFailed.length) return;
        const retry = tocFailed.splice(0, tocFailed.length);
        // 重试也保持串行，避免一次失败后同时解析大量详情页。
        (async () => {
          for (const item of retry) {
            await fetchToc(item.id, item.latest, item.detail, item.total);
            scheduleUiRefresh();
            await new Promise((resolve) => setTimeout(resolve, 300));
          }
        })();
      }, 6000);
    };

    const applyCardLayout = (card) => {
      if (card.getAttribute("data-uaa-layout") === "1") return;
      card.setAttribute("data-uaa-layout", "1");
      if (uaaConfig.favLayout === "rows") {
        const id = cardId(card);
        const words = (id && wordCountCache[id]) || wordCountOf(card);
        if (words && !card.querySelector(".uaa-wc")) {
          const wc = document.createElement("span");
          wc.className = "uaa-wc";
          wc.textContent = words;
          card.appendChild(wc);
        }
        if (id && words && !wordCountCache[id]) {
          wordCountCache[id] = words;
          saveWordCounts();
        }
        if (id && !words) ensureWordCount(card);
      }
      const mini = card.querySelector(".cl-mini");
      const by = card.querySelector(".cn-lcard__by");
      const foot = card.querySelector(".cn-lcard__foot");
      const chapter = card.querySelector(".cn-lcard__ch");
      if (mini) {
        const firstRow = mini.querySelector(".cl-mini__r");
        if (firstRow) firstRow.style.display = "none";
      }
      if (by && chapter) {
        /* “最新：”标签与章节名分开：标签单行，章节名最多两行（样式见 .uaa-latest__ch）。 */
        const line = document.createElement("div");
        line.className = "cn-lcard__by uaa-latest";
        const label = document.createElement("span");
        label.className = "uaa-latest__label";
        label.textContent = "最新：";
        const text = document.createElement("span");
        text.className = "uaa-latest__ch";
        text.textContent = chapter.textContent.trim();
        line.append(label, text);
        by.after(line);
        if (foot) foot.style.display = "none";
      }
    };
    const readCard = (card) => {
      const id = cardId(card);
      const resumeText = resumeTextOf(id);
      const clone = card.cloneNode(true);
      applyResume(clone, resumeText);
      applyCardLayout(clone);
      renderProgress(clone, progressOf(id, resumeText, latestOf(card)));
      return {
        id,
        title: card.getAttribute("data-title") || "",
        latest: latestOf(card),
        finished: finishedOf(card),
        detail: cardDetailPath(card),
        total: cardTotal(card),
        resumeText,
        html: clone.outerHTML,
      };
    };

    const collectCards = () => [...document.querySelectorAll("#" + FAV_GRID_ID + " .cl-card")].map(readCard);

    const favPageCount = () => {
      const links = [...document.querySelectorAll('a[href*="page="]')].map((a) => a.getAttribute("href") || "");
      let maxPage = 1;
      links.forEach((href) => {
        const match = href.match(/[?&]page=(\d+)/);
        if (match) maxPage = Math.max(maxPage, parseInt(match[1], 10));
      });
      return Math.min(Math.max(maxPage, 1), 30);
    };

    const fetchFavPage = (page) => {
      const base = "/member/collect?sub=fav&type=" + favType + "&sort=1&asc=0&keyword=&page=";
      return fetch(base + page, { credentials: "include" })
        .then((res) => (res.ok ? res.text() : ""))
        .then((html) => {
          if (!html) return [];
          const doc = new DOMParser().parseFromString(html, "text/html");
          return [...doc.querySelectorAll("#" + FAV_GRID_ID + " .cl-card")].map(readCard);
        })
        .catch(() => []);
    };

    const mapWithLimit = async (items, limit, worker) => {
      const results = new Array(items.length);
      let cursor = 0;
      const runners = Array.from({ length: Math.min(limit, items.length) }, async () => {
        while (cursor < items.length) {
          const index = cursor;
          cursor += 1;
          results[index] = await worker(items[index], index);
        }
      });
      await Promise.all(runners);
      return results;
    };

    /* 当前页已在 DOM 中，只抓其它页，再按页码拼回原顺序。 */
    const collectCardsAllPages = () => {
      const firstCards = collectCards();
      const maxPage = favPageCount();
      const pages = [];
      for (let page = 1; page <= maxPage; page += 1) {
        if (page !== currentFavPage) pages.push(page);
      }
      return mapWithLimit(pages, 2, fetchFavPage).then((batches) => {
        const byPage = {};
        pages.forEach((page, index) => { byPage[page] = batches[index] || []; });
        byPage[currentFavPage] = firstCards;
        const cards = [];
        for (let page = 1; page <= maxPage; page += 1) cards.push(...(byPage[page] || []));
        return cards;
      });
    };

    const readCardsCache = () => {
      try {
        const cached = GM_getValue(cardsCacheKey, null);
        if (cached && Array.isArray(cached.cards) && cached.ts && Date.now() - cached.ts < CARD_CACHE_TTL) return cached;
      } catch (error) {}
      return null;
    };
    const saveCardsCache = (cards) => {
      try {
        const snapshot = { ts: Date.now(), maxPage: favPageCount(), cards };
        // 超大书架继续正常显示，只跳过可重建的 HTML 快照缓存。
        if (JSON.stringify(snapshot).length <= 512 * 1024) GM_setValue(cardsCacheKey, snapshot);
      } catch (error) {}
    };

    const renderView = (grid, cards, category) => {
      let view = document.getElementById("uaa-fav-all");
      if (!view) {
        view = document.createElement("div");
        view.id = "uaa-fav-all";
        view.className = "cl-grid";
        grid.parentNode.insertBefore(view, grid.nextSibling);
      }
      view.innerHTML = "";
      const fragment = document.createDocumentFragment();
      cards
        .filter((card) => category === "all" || card.category === category)
        .forEach((card) => {
          const holder = document.createElement("div");
          holder.innerHTML = card.html;
          const el = holder.firstElementChild;
          if (el) {
            /* 卡片 html 是收集时拍的快照：插进视图前按当前进度重画，切换 Tab 才不会回到旧文案。 */
            applyResume(el, resumeTextOf(card.id));
            renderProgress(el, progressOf(card.id, resumeTextOf(card.id), card.latest));
            fragment.appendChild(el);
            if (wordCountCache[card.id]) applyWordCountToCards(card.id, wordCountCache[card.id]);
            else ensureWordCount(el);
          }
        });
      view.appendChild(fragment);
      view.querySelectorAll("img[data-src]").forEach((img) => {
        const src = img.getAttribute("data-src");
        if (src) img.src = src;
      });
      return view;
    };

    /* 布局样式用 !important 接管容器 display，所以显隐也必须用内联 !important 才能覆盖回来。 */
    const setVisible = (el, visible) => {
      if (!el) return;
      if (visible) {
        el.style.removeProperty("display");
      } else {
        el.style.setProperty("display", "none", "important");
      }
    };

    const applyTab = (grid, cards, key) => {
      const view = renderView(grid, cards, key);
      const showAll = key === "all";
      setVisible(view, !showAll);
      setVisible(grid, showAll);
      setVisible(document.querySelector(".mc-pager"), showAll);
    };

    let tabsBar = null;
    let gridRef = null;
    let cardsRef = [];
    let activeTabKey = "reading";

    /* 计数与徽标分开维护：分类变化（尤其是同步/对账之后）必须能整块重建，否则 Tab 数字会停在第一次渲染时的值。 */
    const syncTabBadges = () => {
      if (!tabsBar) return;
      const counts = countOf(cardsRef);
      tabsBar.querySelectorAll("[data-uaa-tab]").forEach((button) => {
        const badge = button.querySelector("i");
        if (badge) badge.textContent = counts[button.getAttribute("data-uaa-tab")];
      });
    };

    const buildTabs = (grid, cards) => {
      const counts = { all: cards.length, reading: 0, following: 0, finished: 0 };
      cards.forEach((card) => { counts[card.category] += 1; });
      const bar = document.createElement("div");
      bar.className = "uaa-fav-tabs";
      bar.setAttribute("role", "tablist");
      bar.innerHTML = [
        ["reading", "阅读中"],
        ["following", "追更"],
        ["finished", "已读完"],
        ["all", "全部"],
      ]
        .map(([key, text]) => '<button type="button" role="tab" data-uaa-tab="' + key + '" class="' + (key === "reading" ? "is-on" : "") + '">' + text + "<i>" + counts[key] + "</i></button>")
        .join("");
      const previous = document.querySelector(".uaa-fav-tabs");
      if (previous) previous.remove();
      grid.parentNode.insertBefore(bar, grid);
      tabsBar = bar;
      gridRef = grid;
      cardsRef = cards;
      bar.querySelectorAll("[data-uaa-tab]").forEach((btn) => {
        btn.classList.toggle("is-on", btn.getAttribute("data-uaa-tab") === activeTabKey);
      });
      bar.addEventListener("click", (event) => {
        const button = event.target.closest("[data-uaa-tab]");
        if (!button) return;
        const key = button.getAttribute("data-uaa-tab");
        activeTabKey = key;
        bar.querySelectorAll("button").forEach((btn) => btn.classList.toggle("is-on", btn === button));
        /* 后台补齐跨页后 cardsRef 会被替换，Tab 点击必须读最新引用。 */
        applyTab(grid, cardsRef, key);
      });
      applyTab(grid, cardsRef, activeTabKey);
    };

    const countOf = (cards) => {
      const counts = { all: cards.length, reading: 0, following: 0, finished: 0 };
      cards.forEach((card) => { counts[card.category] += 1; });
      return counts;
    };

    /* 同步串行排队：拉取不挡首屏；历史对账触发的回写排在拉取之后，避免两边互相覆盖。 */
    let syncChain = Promise.resolve();
    const queueSync = (direction) => {
      syncChain = syncChain.then(() => syncProgress(direction)).catch(() => {});
      return syncChain;
    };

    /* 目录/总章数抓回来后重新分类：分卷书的「追更 / 阅读中」会随之纠正。 */
    const reclassify = () => {
      if (!cardsRef.length) return;
      /* 目录抓回来后补一次历史对账：本地落后于账号历史时把水位线抬上去。 */
      const healed = reconcileFromHistory();
      if (healed) {
        localProgress = loadProgress();
        refreshResume();
        refreshProgress();
        if (syncConfigured()) queueSync("push").catch(() => {});
      }
      let changed = false;
      cardsRef.forEach((card) => {
        const next = classify(card.id, card.latest, card.finished);
        if (next !== card.category) {
          card.category = next;
          changed = true;
        }
      });
      if (!changed) {
        if (healed) { refreshResume(); refreshProgress(); }
        return;
      }
      syncTabBadges();
      if (gridRef) {
        applyTab(gridRef, cardsRef, activeTabKey);
        refreshProgress();
      }
    };

    /* 目录逐本回来时合并成一次重绘，避免每抓完一本就全量重建卡片。 */
    let uiRefreshTimer = null;
    const scheduleUiRefresh = () => {
      if (uiRefreshTimer) return;
      uiRefreshTimer = setTimeout(() => {
        uiRefreshTimer = null;
        refreshProgress();
        reclassify();
      }, 120);
    };

    const cardsSignature = (cards) => cards
      .map((card) => [card.id, card.latest, card.finished, card.total, card.category].join(":"))
      .join("|");

    let favRefreshStarted = false;
    const refreshFavCards = () => {
      if (favRefreshStarted) return Promise.resolve(null);
      favRefreshStarted = true;
      return collectCardsAllPages()
        .then((cards) => { saveCardsCache(cards); return cards; })
        .catch(() => null)
        .then((cards) => { favRefreshStarted = false; return cards; });
    };

    const run = (grid) => {
      gridRef = grid;

      /* 同步拉取与首屏并行：云端慢/超时也不再卡住收藏页。 */
      if (syncConfigured()) {
        queueSync("pull").then(() => {
          localProgress = loadProgress();
          refreshResume();
          if (cardsRef.length) reclassify();
        }).catch(() => {});
      }

      /* 历史缓存立即装入；过期或缺失时后台刷新，完成后再补一次分类。 */
      loadHistory(() => {
        localProgress = loadProgress();
        const healed = reconcileFromHistory();
        if (healed && syncConfigured()) queueSync("push").catch(() => {});
        if (cardsRef.length) {
          reclassify();
          syncTabBadges();
        }
      });
      localProgress = loadProgress();
      const healed = reconcileFromHistory();
      if (healed && syncConfigured()) queueSync("push").catch(() => {});

      /* 当前页先渲染，用户无需等跨页网络。 */
      grid.querySelectorAll(".cl-card").forEach((card) => {
        const cardIdValue = cardId(card);
        applyResume(card, resumeTextOf(cardIdValue));
        applyCardLayout(card);
        renderProgress(card, progressOf(cardIdValue, resumeTextOf(cardIdValue), latestOf(card)));
      });
      const firstCards = collectCards();
      firstCards.forEach((card) => {
        card.category = classify(card.id, card.latest, card.finished);
      });
      buildTabs(grid, firstCards);
      if (healed) refreshResume();
      refreshProgress();

      const installCards = (cards) => {
        if (!cards || !cards.length) return;
        cards.forEach((card) => {
          card.category = classify(card.id, card.latest, card.finished);
        });
        if (cardsSignature(cards) === cardsSignature(cardsRef)) {
          cardsRef = cards;
          syncTabBadges();
          refreshProgress();
          return;
        }
        buildTabs(grid, cards);
        refreshProgress();
      };

      if (!uaaConfig.favCrossPage) {
        prefetchTocs(cardsRef);
        return;
      }

      const cached = readCardsCache();
      if (cached) {
        installCards(cached.cards);
        prefetchTocs(cardsRef);
        /* 软TTL内完全不抓；超过软TTL仍先用缓存渲染，再把刷新丢到后台。 */
        if (Date.now() - cached.ts >= CARD_CACHE_SOFT_TTL) {
          refreshFavCards().then((cards) => { if (cards) installCards(cards); });
        }
        return;
      }
      refreshFavCards().then((cards) => {
        if (cards) installCards(cards);
        prefetchTocs(cardsRef);
      });
    };

    favRefreshHook = () => {
      if (!cardsRef.length) return;
      localProgress = loadProgress();
      reclassify();
      syncTabBadges();
    };

    const waitForGrid = () => {
      const grid = document.getElementById(FAV_GRID_ID);
      if (grid) return run(grid);
      const timer = setInterval(() => {
        const found = document.getElementById(FAV_GRID_ID);
        if (found) {
          clearInterval(timer);
          run(found);
        }
      }, 300);
      setTimeout(() => clearInterval(timer), 10000);
    };

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", waitForGrid);
    } else {
      waitForGrid();
    }
  })();

  /* ===== UAA 设置面板（脚本菜单打开） ===== */
  (function initSettings() {
    let savedBodyOverflow = "";
    const hidePanel = (panel) => {
      panel.style.display = "none";
      document.body.style.overflow = savedBodyOverflow;
    };
    const showPanel = (panel) => {
      savedBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      /* 同 z-index 时 DOM 靠后者在上：站点可能后插入浮层，每次打开都把面板挪回末尾。
         移动节点不会丢失已绑定的事件。 */
      document.body.appendChild(panel);
      panel.style.display = "flex";
    };
    const GROUPS = [
      {
        title: "收藏页",
        open: false,
        fields: [
          ["favTabs", "收藏页分类 Tab（小说 / 有声 / 漫画：阅读中 / 追更 / 已读完）"],
          ["favCrossPage", "收藏页跨页统计（Tab 计数覆盖全部收藏，不限当前页）"],
          ["detailLatest", "详情页「最新：」行样式（缩小封面、去掉箭头、时间同行）"],
          ["localProgress", "本地阅读进度（章节页记录，长期保存，不受服务器 90 天限制）"],
          ["markAtBottom", "读完本章才记进度（滚到章节底部并停留片刻，进入页面不算已读）"],
        ],
        extra:
          '<label class="uaa-settings__field"><span>收藏页手机端布局</span>' +
          '<select data-uaa-layout>' +
          '<option value="rows">行式（推荐：书名与最新章节都能读全）</option>' +
          '<option value="shelf">书架（四列纯封面，滚动最短）</option>' +
          '<option value="grid">三列（封面较大，信息易截断）</option>' +
          '<option value="site">原样（不套用布局，只保留「最新：」行）</option>' +
          "</select></label>" +
          '<div class="uaa-settings__foot">' +
          '<button type="button" data-uaa-export>导出阅读记录</button>' +
          '<button type="button" data-uaa-import>导入阅读记录</button>' +
          "</div>" +
          '<div class="uaa-settings__foot">' +
          '<button type="button" data-uaa-clear>清除本地阅读记录</button>' +
          "</div>",
      },
    ];
    const open = () => {
      const davConfig = loadSyncConfig();
      const defaultMode = effectiveSyncMode(davConfig);
      let panel = document.getElementById("uaa-settings");
      if (!panel) {
        panel = document.createElement("div");
        panel.id = "uaa-settings";
        const rowOf = ([key, label]) => '<label class="uaa-settings__row"><input type="checkbox" data-uaa-field="' + key + '"' + (uaaConfig[key] ? " checked" : "") + '><span>' + label + "</span></label>";
        panel.innerHTML =
          '<div class="uaa-settings__mask"></div>' +
          '<div class="uaa-settings__panel">' +
          '<div class="uaa-settings__head"><b>UAA 脚本设置</b><button type="button" data-uaa-close aria-label="关闭">×</button></div>' +
          GROUPS.map((group) =>
            '<details class="uaa-settings__group"' + (group.open ? " open" : "") + '>' +
            "<summary>" + group.title + "</summary>" +
            group.fields.map(rowOf).join("") +
            (group.extra || "") +
            "</details>"
          ).join("") +
          '<details class="uaa-settings__group"><summary>同步（Upstash REST / 坚果云 WebDAV）</summary>' +
          '<label class="uaa-settings__field"><span>上传通道</span><select data-uaa-dav="mode">' +
          '<option value="upstash"' + (defaultMode === "upstash" ? " selected" : "") + '>Upstash REST（推荐，GET+POST 直连）</option>' +
          '<option value="direct"' + (defaultMode === "direct" ? " selected" : "") + '>直连 WebDAV（PUT，桌面端）</option>' +
          '<option value="relay"' + (defaultMode === "relay" ? " selected" : "") + '>POST 中转（亚瑟等手机管理器）</option>' +
          '</select></label>' +
          /* 表单按通道分组，切换时只显示当前通道需要的项；隐藏项仍会被保存，切回来配置不丢。 */
          '<div class="uaa-settings__channel" data-uaa-channel="upstash">' +
          '<label class="uaa-settings__field"><span>Upstash REST URL（如 https://us1-xxx.upstash.io）</span><input type="text" data-uaa-dav="upstashUrl" placeholder="https://…upstash.io" value="' + String(davConfig.upstashUrl || "").replace(/"/g, "&quot;") + '"></label>' +
          '<label class="uaa-settings__field"><span>Upstash Token（控制台 REST 页复制，不是登录密码）</span><input type="password" data-uaa-dav="upstashToken" value="' + String(davConfig.upstashToken || "").replace(/"/g, "&quot;") + '"></label>' +
          '<label class="uaa-settings__field"><span>Upstash 键名（可选，默认 uaa-read-progress；两台设备须一致）</span><input type="text" data-uaa-dav="upstashKey" placeholder="uaa-read-progress" value="' + String(davConfig.upstashKey || "").replace(/"/g, "&quot;") + '"></label>' +
          '<div class="uaa-settings__note">只用 GET/POST，无需坚果云账号、应用密码与中转服务；每人用自己的免费额度，两台设备填同一 URL + Token + 键名即可。</div>' +
          '</div>' +
          '<div class="uaa-settings__channel" data-uaa-channel="direct relay">' +
          '<label class="uaa-settings__field"><span>WebDAV 文件地址</span><input type="text" data-uaa-dav="url" value="' + (davConfig.url || "https://dav.jianguoyun.com/dav/uaa/uaa-read-progress.json") + '"></label>' +
          '<label class="uaa-settings__field"><span>账号（坚果云邮箱）</span><input type="text" data-uaa-dav="user" value="' + (davConfig.user || "") + '"></label>' +
          '<label class="uaa-settings__field"><span>应用密码（在坚果云安全选项中生成，不是登录密码）</span><input type="password" data-uaa-dav="pass" value="' + (davConfig.pass || "") + '"></label>' +
          '<div class="uaa-settings__note">直连 / POST 中转通道都需要以上坚果云三项；应用密码不是登录密码。</div>' +
          '</div>' +
          '<div class="uaa-settings__channel" data-uaa-channel="relay">' +
          '<label class="uaa-settings__field"><span>中转地址（按中转服务提供的完整地址填写）</span><input type="text" data-uaa-dav="relayUrl" placeholder="https://…/sync?sharecode=…" value="' + String(davConfig.relayUrl || "").replace(/"/g, "&quot;") + '"></label>' +
          '<label class="uaa-settings__field"><span>中转密钥（可选）</span><input type="text" data-uaa-dav="relayToken" value="' + String(davConfig.relayToken || "").replace(/"/g, "&quot;") + '"></label>' +
          '</div>' +
          '<label class="uaa-settings__row"><input type="checkbox" data-uaa-dav="enabled"' + (davConfig.enabled !== false ? " checked" : "") + '><span>自动同步（记录后合并上传；收藏页打开时拉取并由较新的一方回写）</span></label>' +
          '<div class="uaa-sync-state" data-uaa-sync-state></div>' +
          '<div class="uaa-settings__foot"><button type="button" data-uaa-sync>立即同步</button></div>' +
          '<div class="uaa-settings__foot"><button type="button" data-uaa-diag>同步诊断</button></div>' +
          /* 独立的操作提示区：放在通道分组之外，任何通道下都可见，不会被分组隐藏。 */
          '<div class="uaa-settings__note" data-uaa-note></div>' +
          "</details>" +
          '<div class="uaa-settings__foot">' +
          '<button type="button" data-uaa-save>保存并刷新</button>' +
          "</div>" +
          '<input type="file" accept=".json,application/json" data-uaa-file hidden>' +
          '<div class="uaa-settings__note">保存后页面会刷新，开关立即生效。</div>' +
          "</div>";
        document.body.appendChild(panel);
        const layoutSelect = panel.querySelector("[data-uaa-layout]");
        if (layoutSelect) layoutSelect.value = uaaConfig.favLayout;
        /* 面板在最顶层，但站点常在 document/window 上挂全局监听（自定义滚动、点击关菜单、
           下拉刷新等）。冒泡到面板就截断，面板内部交互不受影响，后面的网页收不到事件。 */
        ["click", "mousedown", "mouseup", "pointerdown", "pointerup", "touchstart", "touchend", "wheel", "touchmove"]
          .forEach((type) => panel.addEventListener(type, (event) => event.stopPropagation(), { passive: true }));
        /* 上传通道切换：只显示当前通道的表单分组。隐藏项仍在 DOM 里，保存时一并写入，
           所以来回切通道不会丢掉另一条通道的凭据。 */
        const modeSelect = panel.querySelector('[data-uaa-dav="mode"]');
        const applyChannel = () => {
          const mode = modeSelect.value;
          panel.querySelectorAll("[data-uaa-channel]").forEach((group) => {
            group.hidden = !channelVisible(mode, group.getAttribute("data-uaa-channel"));
          });
        };
        modeSelect.addEventListener("change", applyChannel);
        applyChannel();
        panel.querySelector("[data-uaa-close]").addEventListener("click", () => { hidePanel(panel); });
        panel.querySelector(".uaa-settings__mask").addEventListener("click", () => { hidePanel(panel); });
        panel.querySelector("[data-uaa-save]").addEventListener("click", () => {
          const patch = {};
          panel.querySelectorAll("[data-uaa-field]").forEach((input) => {
            patch[input.getAttribute("data-uaa-field")] = input.checked;
          });
          const layoutInput = panel.querySelector("[data-uaa-layout]");
          if (layoutInput) patch.favLayout = layoutInput.value;
          const dav = {};
          panel.querySelectorAll("[data-uaa-dav]").forEach((input) => {
            const key = input.getAttribute("data-uaa-dav");
            dav[key] = input.type === "checkbox" ? input.checked : input.value.trim();
          });
          saveSyncConfig(dav);
          saveUaaConfig(patch);
          location.reload();
        });
        const stateEl = panel.querySelector("[data-uaa-sync-state]");
        const renderSyncState = () => {
          if (!stateEl) return;
          const state = loadSyncState();
          if (!state.lastSync) {
            stateEl.textContent = "同步状态：本机还没有同步记录。";
            return;
          }
          const when = new Date(state.lastSync);
          const stamp = when.toLocaleString("zh-CN", { hour12: false });
          stateEl.textContent = state.ok
            ? "同步状态：上次成功 " + stamp + "，本机共 " + Object.keys(loadProgress()).length + " 本记录。"
            : "同步状态：上次失败 " + stamp + " —— " + (state.error || "未知错误");
          stateEl.classList.toggle("is-error", !state.ok);
        };
        renderSyncState();
        panel.querySelector("[data-uaa-diag]").addEventListener("click", () => {
          const stateEl2 = panel.querySelector("[data-uaa-sync-state]");
          const lines = ["同步诊断 · 通道检测"];
          const render = () => { stateEl2.textContent = lines.join("\n"); };
          stateEl2.classList.remove("is-error");
          lines.push("正在检测 GET 通道…");
          render();
          /* GET 与 PUT 分开测：GET 通而 PUT 不通时，结论是脚本管理器不支持带 body 的 PUT，
             而不是跨域授权或账号密码问题；PUT 探测只读，不会改动云端文件。 */
          pullRemote().then(async (remote) => {
            if (!remote) {
              lines.push("GET ✗ " + (loadSyncState().error ||
                (upstashConfigured() ? "读取 Upstash 记录失败（请检查 REST URL / Token / 手机网络）" : "读取云端失败（请检查地址/账号/应用密码）")));
              lines.push("结论：" + channelVerdict(false, false));
              stateEl2.classList.add("is-error");
              render();
              return;
            }
            const isUpstash = upstashConfigured();
            lines.push("GET ✓ HTTP 200" + (remote.etag && !isUpstash ? "，ETag " + remote.etag : "") +
              "，云端 " + Object.keys(remote.map).length + " 本");
            lines.push(isUpstash ? "正在检测 Upstash REST 通道（只读探测，云端文件不变）…" : "正在梯度检测写方法（只读探测，不会改动云端文件）…");
            render();
            const variants = await probeVariants(remote.raw);
            lines[lines.length - 1] = isUpstash
              ? "Upstash REST 通道检测（POST 写回云端原文，文件不变）："
              : "写方法梯度检测（均写回云端原文，文件不变）：";
            variants.forEach((v) => {
              lines.push(v.ok ? "  ✓ " + v.key + " → HTTP " + v.status : "  ✗ " + v.key + " → " + v.error);
            });
            let channelOk;
            if (isUpstash) {
              const readOk = variants.some((v) => v.key === "Upstash GET 读取" && v.ok);
              const writeOk = variants.some((v) => v.key === "Upstash POST 写入" && v.ok);
              channelOk = readOk && writeOk;
              lines.push("通道结论：" + (channelOk
                ? "Upstash REST 读 / 写通道正常（GET + POST），无需坚果云账号与中转服务。"
                : "Upstash REST 通道异常：检查 REST URL、Token 与手机网络能否访问该域名。"));
            } else {
              /* 只看前两项直连 PUT：第三项 POST override 收到 501 只说明 POST 能到服务端，
                 不代表直连写通道可用；更不能把「POST 中转可用」误说成直连 PUT 正常。 */
              const directPutOk = variants.slice(0, 2).some((v) => v.ok);
              const relayOk = variants.some((v) => v.key === "POST 中转" && v.ok);
              channelOk = directPutOk || relayOk;
              lines.push("通道结论：" + channelVerdict(true, directPutOk, relayOk));
            }
            lines.push("修复方向：" + variantVerdict(variants));
            const local = loadProgress();
            const ids = Object.keys(Object.assign({}, local, remote.map));
            let behind = 0;
            const rows = ids
              .map((id) => {
                const l = normalizeEntry(local[id]);
                const r = normalizeEntry(remote.map[id]);
                const ln = l ? Math.max(l.no, l.max) : 0;
                const rn = r ? Math.max(r.no, r.max) : 0;
                if (ln !== rn) behind += 1;
                const name = (l && l.title) || (r && r.title) || id;
                return (ln === rn ? "  " : "≠ ") + name + "  本地 " + ln + " / 云端 " + rn;
              })
              .slice(0, 12);
            /* 只有一边有的书才是「阅读中」数量对不上的典型原因，单独点出来。 */
            const onlyLocal = ids.filter((id) => local[id] && !remote.map[id]).length;
            const onlyRemote = ids.filter((id) => !local[id] && remote.map[id]).length;
            if (!ids.length) {
              lines.push("本地与云端都还没有阅读记录。");
            } else {
              lines.push("本地 " + Object.keys(local).length + " 本 / 云端 " + Object.keys(remote.map).length +
                " 本，差异 " + behind + " 本；仅本地有 " + onlyLocal + " 本，仅云端有 " + onlyRemote + " 本（云端更新于 " +
                (remote.exportedAt ? new Date(remote.exportedAt).toLocaleString("zh-CN", { hour12: false }) : "未知") + "）");
              lines.push(...rows);
            }
            render();
            stateEl2.classList.toggle("is-error", !channelOk || behind > 0);
          }).catch((error) => {
            lines.push("检测异常：" + ((error && error.message) || String(error)));
            stateEl2.classList.add("is-error");
            render();
          });
        });
        panel.querySelector("[data-uaa-clear]").addEventListener("click", () => {
          saveProgress({});
          panel.querySelector("[data-uaa-note]").textContent = "本地阅读记录已清除。";
        });
        panel.querySelector("[data-uaa-export]").addEventListener("click", () => {
          const data = { exportedAt: new Date().toISOString(), progress: loadProgress() };
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");
          link.href = url;
          link.download = "uaa-read-progress-" + new Date().toISOString().slice(0, 10) + ".json";
          document.body.appendChild(link);
          link.click();
          link.remove();
          setTimeout(() => URL.revokeObjectURL(url), 1000);
          panel.querySelector("[data-uaa-note]").textContent = "已导出，保存到 OneDrive 文件夹后可在其他设备导入。";
        });
        const fileInput = panel.querySelector("[data-uaa-file]");
        panel.querySelector("[data-uaa-import]").addEventListener("click", () => fileInput.click());
        fileInput.addEventListener("change", () => {
          const file = fileInput.files && fileInput.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = () => {
            try {
              const parsed = JSON.parse(String(reader.result || "{}"));
              const progress = parsed.progress || parsed;
              const current = loadProgress();
              mergeProgress(current, progress);
              saveProgress(current);
              panel.querySelector("[data-uaa-note]").textContent = "已导入并合并，共 " + Object.keys(current).length + " 本书的记录。";
            } catch (error) {
              panel.querySelector("[data-uaa-note]").textContent = "导入失败：文件不是有效的 JSON。";
            }
          };
          reader.readAsText(file);
          fileInput.value = "";
        });
        let syncing = false;
        panel.querySelector("[data-uaa-sync]").addEventListener("click", () => {
          if (syncing) return;
          syncing = true;
          const dav = {};
          panel.querySelectorAll("[data-uaa-dav]").forEach((input) => {
            const key = input.getAttribute("data-uaa-dav");
            dav[key] = input.type === "checkbox" ? input.checked : input.value.trim();
          });
          saveSyncConfig(dav);
          const note = panel.querySelector("[data-uaa-note]");
          note.textContent = "正在同步…";
          syncProgress("both").then(() => {
            note.textContent = "同步完成，共 " + Object.keys(loadProgress()).length + " 本书的记录。";
            renderSyncState();
            /* 同步可能刚补回一批阅读记录：立刻重算分类与 Tab 计数，不必刷新页面。 */
            if (typeof favRefreshHook === "function") favRefreshHook();
          }).catch((error) => {
            note.textContent = "同步失败：" + error.message;
            renderSyncState();
          }).then(() => {
            syncing = false;
          });
        });
      }
      showPanel(panel);
    };
    if (typeof GM_registerMenuCommand === "function") {
      try { GM_registerMenuCommand("UAA 设置", open); } catch (error) {}
    }
  })();
})();