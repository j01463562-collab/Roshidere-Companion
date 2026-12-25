// Roshidere Companion 1.2.0 for Lumiverse. Built from index.js and the files beside it.
const __OPT = {"id":"roshidere_companion","name":"Roshidere Companion","short":"Roshidere","about":"Hearts, map and people for the Roshidere world card","words":["roshidere","alya","hearts","map"],"icon":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 20S4 15 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z\"/></svg>","parts":"#roshidere-companion,.rc-overlay","backend":false,"below":false};

// c:css
var css_default = `/* Roshidere Companion */
.rc-card, .rc-overlay, .rc-strip { --ink: #f4edf6; --soft: #c0b3cc; --rose: #ff8fb3; --line: rgba(255, 160, 195, .28); --bg: #17131f; font-family: inherit; box-sizing: border-box; }
.rc-card *, .rc-overlay *, .rc-strip * { box-sizing: border-box; }
.rc-card button, .rc-overlay button, .rc-strip { font: inherit; color: inherit; background: none; border: 0; margin: 0; padding: 0; cursor: pointer; text-align: inherit; }
.rc-card :focus-visible, .rc-overlay :focus-visible, .rc-strip:focus-visible { outline: 2px solid var(--rose); outline-offset: 2px; }

.rc-card { position: fixed; right: 12px; top: 58px; z-index: 3000; width: min(348px, calc(100vw - 16px)); max-height: calc(100dvh - 130px); display: flex; flex-direction: column; overflow: hidden; border-radius: 18px; border: 1px solid var(--line); background: linear-gradient(170deg, #1d1626, var(--bg) 60%, #131a28); color: var(--ink); box-shadow: 0 12px 36px rgba(0, 0, 0, .5); font-size: 14px; line-height: 1.35; }
.rc-card[hidden] { display: none; }

/* place picture */
.rc-hero { position: relative; flex: none; height: 198px; overflow: hidden; background: #221b2e; }
.rc-pic { width: 100%; height: 100%; object-fit: cover; display: block; }
.rc-pic.new { animation: rcIn .5s ease; }
.rc-pic.dim { filter: brightness(.45) saturate(.8) hue-rotate(12deg); }
@keyframes rcIn { from { opacity: 0; } }
.rc-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(18, 12, 26, .5), transparent 34%, transparent 42%, rgba(18, 12, 26, .92)); }
.rc-top { position: absolute; inset: 0 0 auto; padding: 8px; display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; cursor: grab; touch-action: none; }
.rc-chip { font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 99px; background: rgba(24, 16, 34, .72); max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rc-btns { display: flex; gap: 4px; }
.rc-card .rc-btns button { width: 28px; height: 28px; border-radius: 50%; background: rgba(24, 16, 34, .72); text-align: center; line-height: 28px; font-size: 15px; }
.rc-card .rc-btns button:hover, .rc-card .rc-nav:hover { background: rgba(255, 143, 179, .6); }
.rc-card .rc-nav { position: absolute; top: 62px; width: 28px; height: 36px; text-align: center; font-size: 20px; border-radius: 8px; background: rgba(24, 16, 34, .5); }
.rc-nav.l { left: 6px; } .rc-nav.r { right: 6px; }
.rc-count { position: absolute; top: 40px; left: 12px; font-size: 11px; padding: 1px 7px; border-radius: 99px; background: rgba(24, 16, 34, .6); }
.rc-where { position: absolute; left: 12px; right: 104px; bottom: 10px; text-shadow: 0 1px 4px #000; }
.rc-title { font-size: 17px; font-weight: 700; line-height: 1.2; text-wrap: balance; }
.rc-crumb { font-size: 12px; color: #ddd0e4; margin-top: 2px; }

/* maps */
.rc-card .rc-mini { position: absolute; right: 10px; bottom: 10px; width: 84px; height: 84px; border-radius: 14px; overflow: hidden; border: 2px solid rgba(255, 255, 255, .85); box-shadow: 0 3px 12px rgba(0, 0, 0, .5); }
.rc-mini-in { position: absolute; display: block; }
.rc-mini-in img { position: absolute; inset: 0; width: 100%; height: 100%; }
.rc-mini.e img, .rc-stagein > img.e { filter: sepia(.35) saturate(1.25) brightness(.93); }
.rc-mini.n img, .rc-stagein > img.n { filter: brightness(.55) saturate(.85) hue-rotate(14deg); }
.rc-dot { position: absolute; width: 14px; height: 14px; margin: -7px 0 0 -7px; border-radius: 50%; background: #ff4f86; border: 2.5px solid #fff; box-shadow: 0 0 10px 3px rgba(255, 79, 134, .8); pointer-events: none; }
.rc-dot::after { content: ""; position: absolute; inset: -10px; border-radius: 50%; border: 2px solid #ff4f86; animation: rcRing 1.8s ease-out infinite; }
@keyframes rcRing { from { transform: scale(.35); opacity: 1; } to { transform: scale(1.25); opacity: 0; } }
.rc-route { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.rc-route line { stroke: #ff4f86; stroke-width: 4px; stroke-dasharray: 9 7; vector-effect: non-scaling-stroke; }
.rc-end { position: absolute; width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border-radius: 50%; background: #fff; border: 2px solid #ff4f86; pointer-events: none; }

/* people */
.rc-body { overflow-y: auto; padding: 4px 12px 14px; overscroll-behavior: contain; scrollbar-width: thin; }
.rc-body h4 { margin: 12px 0 6px; font-size: 13px; font-weight: 700; color: #ffc6d9; }
.rc-body h4 span, .rc-others summary span { color: var(--soft); font-weight: 500; margin-left: 4px; }
.rc-empty { margin: 4px 0; font-size: 12.5px; color: var(--soft); }
.rc-face { flex: none; display: inline-block; width: 38px; height: 38px; border-radius: 50%; overflow: hidden; border: 2px solid var(--c); background: #2a2238; }
.rc-face img { width: 100%; height: 100%; object-fit: cover; display: block; border-radius: 0; }
.rc-noart { display: inline-flex; align-items: center; justify-content: center; font-size: 17px; background: radial-gradient(circle at 35% 25%, color-mix(in srgb, var(--c) 55%, #fff), color-mix(in srgb, var(--c) 55%, #2a2238)); }
.rc-card .rc-row { display: flex; align-items: center; gap: 9px; width: 100%; padding: 5px 6px; border-radius: 12px; min-width: 0; }
.rc-row:hover, .rc-person:not(:disabled):hover { background: rgba(255, 255, 255, .06); }
.rc-row.big { background: linear-gradient(90deg, color-mix(in srgb, var(--c) 17%, transparent), transparent); margin-bottom: 5px; padding: 7px 8px; }
.rc-row.big .rc-face { width: 58px; height: 58px; }
.rc-rowtext { flex: 1; min-width: 0; display: block; }
.rc-line { display: flex; align-items: baseline; gap: 6px; }
.rc-name { font-weight: 650; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rc-num { margin-left: auto; font-weight: 700; font-variant-numeric: tabular-nums; color: color-mix(in srgb, var(--c) 70%, #fff); }
.rc-stage { font-size: 11.5px; color: var(--soft); display: block; }
.rc-row:not(.big) .rc-stage { font-size: 11px; }
.rc-d { font-size: 11px; white-space: nowrap; } .rc-d.up { color: #ff9dbd; } .rc-d.down { color: #93b7ee; }
.rc-bar { position: relative; display: block; height: 7px; margin: 5px 0 4px; border-radius: 9px; background: rgba(255, 255, 255, .13); }
.rc-bar i { position: absolute; inset: 0 auto 0 0; border-radius: 9px; background: linear-gradient(90deg, var(--c), #ff6f9d); transition: width .6s ease; }
.rc-bar u { position: absolute; top: 50%; width: 15px; height: 14px; transform: translate(-50%, -50%); background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 22'%3E%3Cpath d='M12 21C5 15 1 11.500 1 7a5.800 5.800 0 0 1 11-2.600A5.800 5.800 0 0 1 23 7c0 4.500-4 8-11 14z' fill='%23ff5b8e' stroke='%23fff' stroke-width='1.500'/%3E%3C/svg%3E") center / contain no-repeat; filter: drop-shadow(0 0 4px rgba(255, 91, 142, .8)); }
.rc-row:not(.big) .rc-bar { height: 5px; margin: 4px 0 3px; } .rc-row:not(.big) .rc-bar u { font-family: Arial, 'Segoe UI Symbol', 'Apple Symbols', sans-serif; font-size: 11px; }
.rc-bar-none { background: repeating-linear-gradient(90deg, rgba(255, 255, 255, .16) 0 4px, transparent 4px 8px); }
.rc-row.unmet .rc-face { filter: grayscale(.9) brightness(.65); } .rc-row.unmet .rc-name, .rc-row.unmet .rc-num { color: var(--soft); }
.rc-row.full .rc-bar i { background: linear-gradient(90deg, #ff6f9d, #ffd1e0, #ff6f9d); }
.rc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2px 6px; margin: 0 -4px; }
.rc-people { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
.rc-card .rc-person { display: flex; flex-direction: column; align-items: center; gap: 3px; width: 62px; padding: 4px 2px; border-radius: 10px; font-size: 11px; color: var(--soft); text-align: center; overflow-wrap: anywhere; }
.rc-others { margin-top: 12px; border-top: 1px solid var(--line); padding-top: 8px; } .rc-others summary { cursor: pointer; font-size: 13px; color: #ffc6d9; font-weight: 700; }
.rc-card .rc-back { font-size: 12.5px; color: #ffc6d9; padding: 7px 0; }
.rc-card .rc-link { display: inline-block; font-size: 13px; padding: 6px 12px; margin: 6px 0; border-radius: 99px; border: 1px solid var(--line); }
.rc-link:hover { background: rgba(255, 143, 179, .18); } .rc-link:disabled { opacity: .5; }

/* one person */
.rc-big { position: relative; margin: 2px auto 10px; width: 100%; text-align: center; }
.rc-face.xl { width: 210px; height: 210px; border-radius: 20px; border-width: 3px; font-size: 80px; }
.rc-big .rc-nav { top: 88px; }
.rc-sheet { text-align: center; } .rc-sheet .rc-back { display: block; }
.rc-sheetmeter { margin: 12px 0 0; text-align: left; } .rc-sheet h4 { text-align: left; }
.rc-chart { width: 100%; display: block; } .rc-chart polygon { fill: color-mix(in srgb, var(--c) 18%, transparent); } .rc-chart polyline { fill: none; stroke: var(--c); stroke-width: 2.2; stroke-linejoin: round; } .rc-chart circle { fill: #ff6f9d; }
.rc-moves { list-style: none; margin: 6px 0 0; padding: 0; font-size: 12.5px; } .rc-card .rc-moves button { display: flex; justify-content: space-between; gap: 8px; width: 100%; padding: 4px 6px; border-radius: 6px; } .rc-moves button:hover { background: rgba(255, 255, 255, .06); } .rc-moves span { color: var(--soft); }

/* settings */
.rc-settings label { display: flex; gap: 9px; align-items: flex-start; margin: 8px 0; cursor: pointer; } .rc-settings small { display: block; color: var(--soft); font-size: 12px; }
.rc-settings select { width: 100%; margin: 4px 0; padding: 6px 8px; border-radius: 8px; border: 1px solid var(--line); background: #221b2e; color: var(--ink); font: inherit; font-size: 13px; } .rc-settings .rc-sel { display: block; }

/* small bar */
.rc-card.folded { width: auto; max-width: calc(100vw - 16px); border-radius: 99px; }
.rc-pill { display: flex; align-items: center; gap: 8px; padding: 5px 6px; cursor: grab; touch-action: none; }
.rc-pill > img { width: 40px; height: 40px; border-radius: 50%; object-fit: cover; }
.rc-pilltext { font-weight: 650; font-size: 13px; max-width: 120px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.rc-mini-m { display: flex; align-items: center; gap: 3px; font-size: 12px; } .rc-mini-m .rc-face { width: 30px; height: 30px; font-size: 14px; } .rc-mini-m b { color: #ff9dbd; }
.rc-card .rc-pill > button { width: 32px; height: 32px; flex: none; border-radius: 50%; background: rgba(255, 143, 179, .25); text-align: center; font-size: 18px; line-height: 32px; }

/* big map */
.rc-overlay { position: fixed; inset: 0; width: 100vw; height: 100dvh; z-index: 4000; display: flex; align-items: center; justify-content: center; padding: 10px; background: rgba(12, 8, 18, .8); color: var(--ink); font-size: 14px; }
.rc-mapcard { width: min(1080px, 100%, calc((100dvh - 210px) * 1.4545)); min-width: min(340px, 100%); max-height: 100%; display: flex; flex-direction: column; overflow: hidden; border-radius: 18px; border: 1px solid var(--line); background: linear-gradient(170deg, #1d1626, var(--bg)); }
.rc-maphead { display: flex; justify-content: space-between; align-items: center; padding: 8px 10px; }
.rc-tabs { display: flex; gap: 4px; flex-wrap: wrap; } .rc-overlay .rc-tabs button, .rc-overlay .rc-same button { padding: 5px 12px; border-radius: 99px; font-size: 13px; } .rc-overlay .rc-tabs .on, .rc-overlay .rc-same .on { background: rgba(255, 143, 179, .28); }
.rc-overlay .rc-x { width: 34px; height: 34px; font-size: 22px; text-align: center; }
.rc-stagebox { position: relative; overflow: hidden; flex: 0 1 auto; min-height: 0; touch-action: none; cursor: grab; }
.rc-stagein { position: relative; width: 100%; transform-origin: 0 0; --k: 1; }
.rc-stagein > img { width: 100%; height: 100%; display: block; }
.rc-overlay .rc-pin { position: absolute; width: 26px; height: 26px; margin: -13px 0 0 -13px; transform: scale(calc(1 / var(--k))); }
.rc-pin i { position: absolute; left: 6px; top: 6px; width: 14px; height: 14px; border-radius: 50%; background: #7a5fd0; border: 2px solid #fff; box-shadow: 0 1px 4px rgba(0, 0, 0, .5); }
.rc-pin span { position: absolute; left: 23px; top: 3px; white-space: nowrap; font-size: 12px; font-weight: 650; padding: 1px 7px; border-radius: 99px; background: rgba(28, 20, 40, .82); display: none; }
.rc-pin:hover, .rc-pin.on, .rc-pin.now { z-index: 3; }
.rc-pin.key span, .near .rc-pin span, .rc-pin:hover span, .rc-pin.on span, .rc-pin.now span { display: block; } .rc-pin.on i { background: #ffb347; } .rc-pin.now i { opacity: 0; }
.rc-dot.big { width: 18px; height: 18px; margin: -9px 0 0 -9px; transform: scale(calc(1 / var(--k))); }
.rc-stagein .rc-end { transform: scale(calc(1 / var(--k))); }
.rc-zoom { position: absolute; right: 10px; bottom: 10px; display: grid; gap: 5px; } .rc-overlay .rc-zoom button { width: 34px; height: 34px; border-radius: 10px; background: rgba(28, 20, 40, .85); text-align: center; font-size: 18px; }
.rc-mapfoot { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 14px; padding: 10px 12px; } .rc-mapfoot p { margin: 0; color: var(--soft); font-size: 13px; }
.rc-gal { display: flex; gap: 6px; overflow-x: auto; max-width: 100%; } .rc-gal img { height: 84px; border-radius: 10px; } .rc-same { display: flex; flex-wrap: wrap; gap: 2px; margin-top: 3px; }

/* in the chat */
.rc-hide-roster .mes [data-rosh-hud="roster"], .rc-hide-roster .rc-raw { display: none !important; }
:is(.mes, .lumi-slot) .rc-strip { display: flex; align-items: center; gap: 9px; width: 100%; margin: 4px 0 8px; padding: 4px 8px 4px 4px; border-radius: 12px; border: 1px solid var(--line); background: linear-gradient(90deg, rgba(255, 143, 179, .13), transparent); font-size: 13px; }
.rc-strip > img { width: 64px; height: 38px; object-fit: cover; border-radius: 9px; } .rc-faces { margin-left: auto; display: flex; } .rc-faces .rc-face { width: 32px; height: 32px; margin-left: -7px; font-size: 14px; }
@media (max-width: 700px) { .rc-card { top: 48px; right: 8px; max-height: calc(100dvh - 150px); } .rc-hero { height: 170px; } .rc-hero .rc-nav.r { top: 44px; } .rc-stagein:not(.near) .rc-pin.key:not(.on, .now, :hover) span { display: none; } .rc-gal img { height: 60px; } }
@media (prefers-reduced-motion: reduce) { .rc-card *, .rc-overlay * { animation: none !important; transition: none !important; } }
.rc-wear { list-style: none; margin: 4px 0 8px; padding: 0; display: grid; gap: 8px; }
.rc-wear li { display: flex; gap: 9px; align-items: flex-start; font-size: 12px; line-height: 1.45; }
.rc-wear .rc-face { width: 52px; height: 52px; border-radius: 12px; }
.rc-wear b { display: block; font-size: 11px; opacity: .75; }
.rc-wear li.now b { color: var(--c); opacity: 1; }
.rc-wear li > span:last-child { text-align: left; }

/* A window like any other: move it by its picture, pull an edge or a corner */
.rc-hero { cursor: grab; touch-action: none; } .rc-card.lw-moving .rc-hero { cursor: grabbing; }
.rc-card.sized .rc-hero { height: var(--hero); }
.rc-card.sized .rc-grid { grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
.rc-card.sized .rc-body { flex: 1 1 auto; min-height: 0; }
.rc-maphead { cursor: grab; touch-action: none; }
.rc-mapcard { position: relative; box-shadow: 0 16px 50px rgba(0, 0, 0, .6); }
.rc-mapcard.sized .rc-stagebox { flex: 1 1 0; height: auto; }
@media (min-width: 701px) { .rc-overlay { background: none; pointer-events: none; } .rc-mapcard { pointer-events: auto; } }
@media (min-width: 701px) { .rc-mapcard .rc-maphead { padding-top: 17px; background-image: linear-gradient(var(--soft), var(--soft)); background-size: 54px 3px; background-position: center 6px; background-repeat: no-repeat; } }
`;

// c:app
function app_default(__B, __HERE) {
  (() => {
    var CAST = [
      { id: "alya", n: "Alya", f: "Alisa Mikhailovna Kujou", c: "#9fd3ff", e: "❄", s: "g", t: 1, al: ["alisa", "alya", "аля", "алиса", "alechka"] },
      { id: "maria", n: "Maria", f: "Maria Mikhailovna Kujou", c: "#ffb0c8", e: "🌷", s: "g", t: 1, al: ["maria", "mariya", "masha", "маша", "мария", "mah"] },
      { id: "yuki", n: "Yuki", f: "Yuki Suou", c: "#c4a2ff", e: "🎮", s: "g", t: 1, al: ["yuki"] },
      { id: "ayano", n: "Ayano", f: "Ayano Kimishima", c: "#c9c1dd", e: "🎀", s: "g", t: 1, al: ["ayano"] },
      { id: "nonoa", n: "Nonoa", f: "Nonoa Miyamae", c: "#ffd36e", e: "✨", s: "g", t: 1, al: ["nonoa", "miyamae"] },
      { id: "sayaka", n: "Sayaka", f: "Sayaka Taniyama", c: "#8fd3b0", e: "📘", s: "g", t: 1, al: ["sayaka", "sayacchi", "taniyama"] },
      { id: "chisaki", n: "Chisaki", f: "Chisaki Sarashina", c: "#ff8a73", e: "👊", s: "g", t: 1, al: ["chisaki", "sarashina"] },
      { id: "elena", n: "Elena", f: "Elena Narahashi", c: "#ffab5e", e: "🎺", s: "g", t: 1, al: ["elena", "narahashi"] },
      { id: "sumire", n: "Sumire", f: "Sumire Kiryuuin", c: "#b9a0ff", e: "🪻", s: "g", t: 1, al: ["sumire", "violet"] },
      { id: "miyabi", n: "Miyabi", f: "Miyabi Shikumagawa", c: "#ee8cc4", e: "🧵", s: "g", t: 1, al: ["miyabi", "shikumagawa", "slit-paisen"] },
      { id: "aoi", n: "Aoi", f: "Aoi Tsukamoto", c: "#73c8dc", e: "🎹", s: "g", t: 1, al: ["aoi", "tsukamoto"] },
      { id: "nao", n: "Nao", f: "Nao Shiratori", c: "#ff92b6", e: "🎤", s: "g", t: 1, al: ["nao", "shiratori"] },
      { id: "riho", n: "Riho", f: "Riho Minase", c: "#b2dd96", e: "🎼", s: "g", t: 1, al: ["riho", "minase"] },
      { id: "kirika", n: "Kirika", f: "Kirika Asama", c: "#e0b07a", e: "🏓", s: "g", t: 1, al: ["kirika", "asama"] },
      { id: "misu", n: "Misu", f: "Miss Misu", c: "#a98af0", e: "🔮", s: "g", t: 1, al: ["misu"] },
      { id: "masachika", n: "Masachika", f: "Masachika Kuze", c: "#a5bcff", e: "🌙", s: "b", t: 1, al: ["masachika", "saa-kun", "sah", "kuze"] },
      { id: "takeshi", n: "Takeshi", f: "Takeshi Maruyama", c: "#ffa24d", e: "🔥", s: "b", t: 1, al: ["takeshi"] },
      { id: "hikaru", n: "Hikaru", f: "Hikaru Kiyomiya", c: "#7fd6c8", e: "🍀", s: "b", t: 1, al: ["hikaru", "kiyomiya"] },
      { id: "touya", n: "Touya", f: "Touya Kenzaki", c: "#6f9be0", e: "🛡", s: "b", t: 1, al: ["touya", "kenzaki"] },
      { id: "yuushou", n: "Yuushou", f: "Yuushou Kiryuuin", c: "#e2bd45", e: "👑", s: "b", t: 1, al: ["yuushou", "yuusho", "yusho"] },
      { id: "taiki", n: "Taiki", f: "Taiki Kaji", c: "#a9b4c0", e: "⚖", s: "b", t: 1, al: ["taiki", "kaji"] },
      { id: "ryuuichi", n: "Ryuuichi", f: "Ryuuichi Kasugano", c: "#7bb4e8", e: "🎸", s: "b", t: 1, al: ["ryuuichi", "ryuichi", "kasugano"] },
      { id: "yumi", n: "Yumi", f: "Yumi Suou", c: "#b98fb0", e: "🎹", s: "", t: 0, al: ["yumi"] },
      { id: "gensei", n: "Gensei", f: "Gensei Suou", c: "#8c93a8", e: "🏯", s: "", t: 0, al: ["gensei"] },
      { id: "kyoutarou", n: "Kyoutarou", f: "Kyoutarou Kuze", c: "#8ba6b5", e: "💼", s: "", t: 0, al: ["kyoutarou", "kyotaro"] },
      { id: "tomohisa", n: "Tomohisa", f: "Tomohisa Kuze", c: "#a9b98a", e: "🎩", s: "", t: 0, al: ["tomohisa"] },
      { id: "asae", n: "Asae", f: "Asae Kuze", c: "#c7a98a", e: "🍵", s: "", t: 0, al: ["asae"] },
      { id: "akemi", n: "Akemi", f: "Akemi Kujou", c: "#c78f9f", e: "🍲", s: "", t: 0, al: ["akemi"] },
      { id: "mikhail", n: "Mikhail", f: "Mikhail Makarovich Kujou", c: "#8fb3c7", e: "🐻", s: "", t: 0, al: ["mikhail"] },
      { id: "natsu", n: "Natsu", f: "Natsu Kimishima", c: "#a79bb5", e: "🧹", s: "", t: 0, al: ["natsu"] },
      { id: "kanau", n: "Kanau", f: "Kanau Maruyama", c: "#e8b08a", e: "⚾", s: "", t: 0, al: ["kanau"] },
      { id: "andou", n: "Andou", f: "Andou", c: "#c79a7a", e: "🎒", s: "", t: 0, al: ["andou", "ando"] }
    ], LOOKS = {
      alya: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei blazer" },
        { id: "v1", a: [1], l: "Volume 1" },
        { id: "v1b", a: [1], l: "Volume 1, class", g: 1 },
        { id: "v2", a: [2], l: "Volume 2", g: 1 },
        { id: "v2b", a: [2], l: "Volume 2, close", g: 1 },
        { id: "date", a: [1, 2], x: "food", l: "Parfait break" },
        { id: "v3", a: [3], x: "casual", l: "Volume 3, day out" },
        { id: "v3b", a: [3], l: "Volume 3", g: 1 },
        { id: "yukata", a: [4], x: "festival", l: "Volume 4, yukata" },
        { id: "v4", a: [4], l: "Volume 4.5", g: 1 },
        { id: "summer", a: [5, 6, 8], l: "New summer uniform" },
        { id: "v5", a: [5], l: "Volume 5" },
        { id: "v5b", a: [5], l: "Volume 5, class", g: 1 },
        { id: "elf", a: [6], x: "cosplay", l: "Volume 6, festival elf", g: 1 },
        { id: "stage", a: [6], x: "stage", l: "Volume 6, on stage" },
        { id: "v6", a: [6], l: "Volume 6", g: 1 },
        { id: "v7", a: [7], l: "Volume 7", g: 1 },
        { id: "v8", a: [8], x: "winter", l: "Volume 8, winter" },
        { id: "v8b", a: [8], l: "Volume 8", g: 1 },
        { id: "v9", a: [9], l: "Volume 9", g: 1 },
        { id: "v9b", a: [9], x: "winter", l: "Volume 9, scarf", g: 1 },
        { id: "v95", a: [95], l: "Volume 9.5", g: 1 },
        { id: "v10", a: [10], l: "Volume 10" },
        { id: "v10b", a: [10], l: "Volume 10, school", g: 1 },
        { id: "v11", a: [11], l: "Volume 11", g: 1 },
        { id: "v12", a: [12], l: "Volume 12", g: 1 },
        { id: "v12b", a: [12], l: "Volume 12, council", g: 1 },
        { id: "casual", x: "casual", l: "Day clothes" },
        { id: "casual2", x: "casual", l: "Day clothes, dark" },
        { id: "coat", x: "winter", l: "Christmas lights" },
        { id: "kimono", x: "newyear", l: "New Year kimono" },
        { id: "birthday", x: "party", l: "Birthday" },
        { id: "sakura", x: "spring", l: "Under the cherry trees" },
        { id: "cafe", x: "food", l: "Drink stop" },
        { id: "anime", a: [1, 2, 3], l: "Anime, evening light" },
        { id: "middle", x: "past", l: "Middle school" },
        { id: "beret", x: "winter", l: "Beret and braids" }
      ],
      maria: [
        { id: "uniform", a: [1, 2, 3, 8, 12], l: "Seirei blazer" },
        { id: "v1", a: [1], l: "Volume 1", g: 1 },
        { id: "v2", a: [2], l: "Volume 2" },
        { id: "v2b", a: [2], l: "Volume 2, council", g: 1 },
        { id: "anime", a: [1, 2], l: "Anime" },
        { id: "v3", a: [3], l: "Volume 3", g: 1 },
        { id: "v45", a: [4], x: "casual", l: "Volume 4.5, sundress" },
        { id: "summer", a: [5, 6], l: "New summer uniform" },
        { id: "v5", a: [5], l: "Volume 5", g: 1 },
        { id: "v6", a: [6], l: "Volume 6", g: 1 },
        { id: "v6b", a: [6], x: "cosplay", l: "Volume 6, festival dress", g: 1 },
        { id: "v6c", a: [6], x: "maid", l: "Volume 6, café staff" },
        { id: "v7", a: [7], l: "Volume 7", g: 1 },
        { id: "v7pe", a: [7], x: "field", l: "Volume 7, sports day" },
        { id: "v9", a: [9, 95], l: "Volume 9", g: 1 },
        { id: "v10", a: [10], l: "Volume 10", g: 1 },
        { id: "v11", a: [11], l: "Volume 11" },
        { id: "v12", a: [12, 8], x: "winter", l: "Volume 12, Christmas" },
        { id: "casual", x: "casual", l: "Day clothes" },
        { id: "casual2", x: "casual", l: "Day clothes, hand on cheek" },
        { id: "home", x: "home", l: "At home" },
        { id: "pe", x: "field", l: "PE kit" },
        { id: "yukata", a: [4], x: "festival", l: "Yukata" },
        { id: "coat", x: "winter", l: "Christmas lights" },
        { id: "birthday", x: "party", l: "Party clothes" },
        { id: "fan", l: "Fan portrait" }
      ],
      yuki: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei blazer" },
        { id: "v1", a: [1], l: "Volume 1", g: 1 },
        { id: "anime", a: [1, 2], l: "Anime" },
        { id: "v2", a: [2], l: "Volume 2", g: 1 },
        { id: "v3", a: [3], l: "Volume 3", g: 1 },
        { id: "v3b", a: [3], l: "Volume 3, laughing", g: 1 },
        { id: "yukata", a: [4], x: "festival", l: "Yukata" },
        { id: "summer", a: [5, 6, 7], l: "New summer uniform" },
        { id: "v5", a: [5], x: "home", l: "Volume 5, at home", g: 1 },
        { id: "v8", a: [8], x: "party", l: "Volume 8, dressed up", g: 1 },
        { id: "v9", a: [9], x: "winter", l: "Volume 9" },
        { id: "v95", a: [95], x: "casual", l: "Volume 9.5, pigtails", g: 1 },
        { id: "v11", a: [11], x: "maid", l: "Volume 11, maid café" },
        { id: "v12", a: [12], l: "Volume 12", g: 1 },
        { id: "casual", x: "casual", l: "Day clothes" },
        { id: "casual2", x: "casual", l: "Home gamer" },
        { id: "home", x: "home", l: "At Masachika's place" },
        { id: "home2", x: "home", l: "Pyjamas" },
        { id: "miko", x: "newyear", l: "Shrine maiden" },
        { id: "coat", a: [10], x: "winter", l: "Winter coat" },
        { id: "evening", l: "Profile" },
        { id: "fan", l: "Fan portrait" },
        { id: "fan2", a: [10], l: "Fan portrait, uniform" }
      ],
      ayano: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei blazer" },
        { id: "v2", a: [2], l: "Volume 2", g: 1 },
        { id: "maid", a: [3], x: "maid", l: "Maid of the Suou house" },
        { id: "v3", a: [3], x: "maid", l: "Volume 3, maid" },
        { id: "v45", a: [4], x: "casual", l: "Volume 4.5" },
        { id: "summer", a: [5, 6, 7, 8], l: "New summer uniform" },
        { id: "v6", a: [6], x: "maid", l: "Volume 6, maid", g: 1 },
        { id: "v9", a: [9], x: "maid", l: "Volume 9, maid" },
        { id: "v95", a: [95], x: "maid", l: "Volume 9.5, reading manga", g: 1 },
        { id: "v10", a: [10], x: "maid", l: "Volume 10, maid", g: 1 },
        { id: "v11", a: [11, 12], x: "casual", l: "Volume 11, sweater", g: 1 },
        { id: "casual", x: "casual", l: "Day clothes, red skirt" },
        { id: "casual2", x: "casual", l: "Black dress" },
        { id: "anime", a: [1, 2, 9, 10, 11, 12], l: "Anime" }
      ],
      nonoa: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei uniform" },
        { id: "v45", a: [4], x: "casual", l: "Volume 4.5, in disguise", g: 1 },
        { id: "v4", a: [4], x: "casual", l: "Volume 4", g: 1 },
        { id: "summer", a: [5, 7, 8, 9], l: "New summer uniform" },
        { id: "v5", a: [5], l: "Volume 5", g: 1 },
        { id: "v6", a: [6], x: "maid", l: "Volume 6, maid café" },
        { id: "v7", a: [7], x: "cosplay", l: "Volume 7, police costume", g: 1 },
        { id: "v7b", a: [7], x: "party", l: "Volume 7, with Sayaka", g: 1 },
        { id: "v10", a: [10], l: "Volume 10" },
        { id: "v11", a: [11, 12], l: "Volume 11", g: 1 },
        { id: "casual", x: "casual", l: "Day clothes" },
        { id: "casual2", x: "casual", l: "Lilac jacket" },
        { id: "anime", a: [1, 2, 3], l: "Anime, classroom" }
      ],
      sayaka: [
        { id: "uniform", a: [1, 2, 3, 95, 12], l: "Seirei blazer" },
        { id: "v2", a: [2], l: "Volume 2", g: 1 },
        { id: "v45", a: [4], x: "casual", l: "Volume 4.5", g: 1 },
        { id: "summer", a: [5, 6, 8, 9], l: "New summer uniform" },
        { id: "v5", a: [5], x: "stage", l: "Volume 5, with the bass" },
        { id: "v7", a: [7], x: "party", l: "Volume 7, with Nonoa", g: 1 },
        { id: "v10", a: [10, 11], l: "Volume 10", g: 1 },
        { id: "v12", a: [12], x: "party", l: "Volume 12, party dress", g: 1 },
        { id: "casual", x: "casual", l: "Striped top" },
        { id: "casual2", x: "casual", l: "Day clothes" },
        { id: "anime", a: [1, 2, 3], l: "Anime, evening" }
      ],
      chisaki: [
        { id: "uniform", a: [1, 2, 3, 9, 10, 11, 12], l: "Seirei blazer" },
        { id: "v4", a: [4], l: "Volume 4", g: 1 },
        { id: "summer", a: [5, 6, 7, 8], l: "New summer uniform" },
        { id: "v9", a: [9], l: "Volume 9", g: 1 },
        { id: "v10", a: [10, 11], l: "Volume 10" },
        { id: "anime", a: [1, 2, 3], l: "Anime" },
        { id: "casual", x: "casual", l: "Navy shirt" },
        { id: "casual2", x: "casual", l: "White shirt" },
        { id: "art", l: "Portrait" }
      ],
      elena: [
        { id: "v7", a: [7], l: "Volume 7", g: 1 },
        { id: "wink", a: [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12], l: "Wink", g: 1 },
        { id: "v8", a: [8], x: "cosplay", l: "Volume 8, magical girl" }
      ],
      sumire: [
        { id: "v6", a: [6], l: "Volume 6", g: 1 },
        { id: "v7", a: [7], x: "party", l: "Volume 7, sun hat" },
        { id: "anime", a: [1, 2, 3, 4, 5, 8, 9, 10, 11, 12], l: "Anime" }
      ],
      miyabi: [
        { id: "smile", l: "Portrait", g: 1 },
        { id: "manga", l: "Manga", g: 1 }
      ],
      masachika: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei blazer" },
        { id: "v1", a: [1], l: "Volume 1", g: 1 },
        { id: "anime", a: [1, 2], l: "Anime" },
        { id: "anime2", a: [2, 3], l: "Anime, evening light" },
        { id: "v2", a: [2], l: "Volume 2", g: 1 },
        { id: "home", x: "home", l: "At home" },
        { id: "yukata", a: [4], x: "festival", l: "Yukata" },
        { id: "summer", a: [5, 6, 8], l: "New summer uniform" },
        { id: "v5", a: [5], l: "Volume 5", g: 1 },
        { id: "v6", a: [6], x: "music", l: "Volume 6, at the piano", g: 1 },
        { id: "v7", a: [7], x: "home", l: "Volume 7", g: 1 },
        { id: "v11", a: [11], x: "maid", l: "Volume 11, butler" },
        { id: "v11b", a: [11], l: "Volume 11", g: 1 },
        { id: "casual", a: [4], x: "casual", l: "Blue jacket" },
        { id: "casual2", x: "casual", l: "Day clothes" },
        { id: "art", a: [9, 95, 10, 12], l: "Uniform, relaxed" },
        { id: "think", a: [10, 12], l: "Thinking" },
        { id: "kimono", x: "newyear", l: "New Year kimono" }
      ],
      takeshi: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei blazer" },
        { id: "v5", a: [5], l: "Volume 5", g: 1 },
        { id: "art", a: [9, 10, 11, 12], l: "Portrait" },
        { id: "casual", x: "casual", l: "Hoodie" },
        { id: "casual2", a: [4], x: "casual", l: "Checked shirt" }
      ],
      hikaru: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei blazer" },
        { id: "v5", a: [5], l: "Volume 5", g: 1 },
        { id: "art", a: [9, 10, 11, 12], l: "Portrait" },
        { id: "casual", a: [4], x: "casual", l: "White shirt" },
        { id: "casual2", x: "casual", l: "Cardigan" }
      ],
      touya: [
        { id: "uniform", a: [1, 2, 3], l: "Seirei blazer" },
        { id: "summer", a: [5, 6, 8], l: "Summer uniform" },
        { id: "anime", a: [1, 2, 3], l: "Anime" },
        { id: "v7", a: [7], x: "field", l: "Volume 7, sports day", g: 1 },
        { id: "art", a: [9, 10, 11, 12], l: "Portrait" },
        { id: "casual", a: [4], x: "casual", l: "Dark jacket" },
        { id: "casual2", x: "casual", l: "Striped shirt" }
      ],
      yuushou: [
        { id: "art", l: "Portrait" }
      ],
      andou: [
        { id: "art", l: "Anime" }
      ],
      yumi: [
        { id: "anime", l: "Anime" },
        { id: "kimono", a: [7], l: "Volume 7", g: 1 }
      ],
      gensei: [
        { id: "anime", l: "Anime" },
        { id: "ln", l: "Light novel", g: 1 }
      ],
      kyoutarou: [
        { id: "ln", l: "Volume 7", g: 1 }
      ],
      tomohisa: [
        { id: "anime", l: "Anime" }
      ],
      akemi: [
        { id: "anime", l: "Anime" }
      ]
    }, PLACES = [
      { id: "academy", n: "Seirei Academy", m: "campus", x: 715, y: 440, a: "seire[in]( private)?( academy)?( high school)?|the school|school grounds|campus", img: [["w732", "d"], ["s5754698", "e"], ["s5754993", "n"], ["w733", ""]], g: "campus" },
      { id: "gate", n: "Front gate", m: "campus", x: 485, y: 590, a: "(front|main|school|side) gates?|(school )?approach|gate|shoe lockers?|entrance hall|entrance", img: [["s5754702", "d"], ["s5754698", "e"], ["s5754993", "n"], ["w68", "d"]], s: "campus" },
      { id: "main", n: "Main building", m: "campus", x: 800, y: 380, a: "main building|school building|central building|(second|third)-year building|staff ?room|faculty (room|office)|teachers'? (room|lounge)|principal'?s? office|guidance (room|office)", img: [["s4386513", "d"], ["s4029663", "e"], ["s4661250", "n"]], s: "campus" },
      { id: "hallway", n: "Hallway", m: "campus", x: 520, y: 382, a: "hallways?|corridors?|passage|walkway|landing", img: [["s5172627", "d"], ["s4661295", "e"], ["s7011351", "n"]], s: "campus" },
      { id: "stairs", n: "Stairwell", m: "campus", x: 575, y: 362, a: "stair(s|well|way|case)?|emergency (stairs?|staircase)|fire escape|outdoor stairs", img: [["s4147364", ""]], s: "campus" },
      { id: "c1b", n: "Class 1-B", m: "campus", x: 455, y: 398, a: "(class|classroom|room)? ?1-?b( classroom)?", img: [["s4661115", "d"], ["s7010036", "e"], ["s7010034", "n"], ["w76", "d"]], s: "campus" },
      { id: "classroom", n: "Classroom", m: "campus", x: 490, y: 412, a: "class ?room|empty classroom|class [1-3]-[a-g]|homeroom|home ec(onomics)? room|lecture room|science (room|lab)|chemistry (room|lab)|first-year building|art room|computer room|av room|broadcast(ing)? (room|booth)|radio (room|booth|studio)", img: [["s7010037", "d"], ["s4661297", "e"], ["s7010034", "n"], ["w90", ""]], s: "campus" },
      { id: "council", n: "Student council room", m: "campus", x: 770, y: 350, a: "(student )?council( room| office)?", img: [["s4090707", "d"], ["s4090706", "e"], ["s4090705", "n"], ["w148", "d"]], s: "campus" },
      { id: "cafeteria", n: "Cafeteria", m: "campus", x: 1030, y: 410, a: "cafeteria|dining hall|canteen|lunch ?room|school store", img: [["w72", "d"], ["s5605430", "d"]], s: "campus" },
      { id: "library", n: "Library", m: "campus", x: 870, y: 400, a: "(school )?library|reading room|archives?", img: [["s4110015", "d"], ["s6027228", "d"], ["s4109982", "e"]] },
      { id: "infirmary", n: "Infirmary", m: "campus", x: 640, y: 372, a: "infirmary|nurse'?s? (office|room)|health room", img: [["s6901906", "d"], ["s4079957", "d"], ["s7110988", "d"]], s: "campus" },
      { id: "music", n: "Music room", m: "campus", x: 735, y: 150, a: "music (room|wing)( [a-c])?|(wind|brass) (band|ensemble) (room|club)( room)?|piano rooms?", img: [["s5983967", "d"], ["s6993776", "e"]], s: "campus" },
      { id: "pianoclub", n: "Piano club room", m: "campus", x: 700, y: 190, a: "piano club( ?room)?|practice room", img: [["s6035034", ""], ["s5346454", ""]], s: "campus" },
      { id: "lightmusic", n: "Light music club room", m: "campus", x: 672, y: 150, a: "light music( club)?( ?room)?|band (room|practice)|rehearsal (room|space)|studio", img: [["s6909045", "d"], ["s4244880", ""]], s: "campus" },
      { id: "club", n: "Club building", m: "campus", x: 705, y: 170, a: "club (building|house|wing|room)s?|clubrooms?|handicrafts? (club )?(room)?|disciplinary committee( room)?|committee room|storage room|store ?room|warehouse", img: [["s4661408", "d"], ["s6909061", "d"], ["s6665255", "e"]], s: "campus" },
      { id: "auditorium", n: "Auditorium", m: "campus", x: 920, y: 290, a: "auditorium|assembly hall|lecture hall|stage wings?|backstage|ceremony hall|green room|dressing room", img: [["w160", ""], ["s7067853", ""]], s: "campus" },
      { id: "gym", n: "Gymnasium", m: "campus", x: 720, y: 665, a: "gym(nasium)?|court", img: [["s5055788", "d"], ["s4371881", "e"], ["s4371872", "n"], ["s4371876", "d"]], s: "campus" },
      { id: "gymstore", n: "Gym storeroom", m: "campus", x: 660, y: 690, a: "(gym|p\\.?e\\.?|equipment|sports)[ -]?(equipment )?(storage|store ?room|storehouse|shed|locker)( room)?", img: [["s5135298", ""]], s: "campus" },
      { id: "pool", n: "School pool", m: "campus", x: 560, y: 215, a: "(school )?pool( ?side)?", img: [["s5858306", "d"]], s: "campus" },
      { id: "rooftop", n: "Rooftop", m: "campus", x: 600, y: 300, a: "roof ?top|roof", img: [["s7010026", "d"], ["s7010025", "e"], ["s7010020", "n"], ["s6882434", "d"]], s: "campus" },
      { id: "courtyard", n: "Courtyard", m: "campus", x: 600, y: 430, a: "court ?yard|gardens?|flower ?beds?|inner garden|bench(es)?|behind the (school|gym|building)|back of the school", img: [["s5998193", "d"], ["s4386513", "d"]], s: "campus" },
      { id: "grounds", n: "Sports grounds", m: "campus", x: 420, y: 270, a: "sports? (ground|field)s?|athletic (ground|field)s?|(school )?(field|track|grounds)|tennis courts?|(school)?yard|field day", img: [["s5813000", "d"], ["s5813168", "e"], ["s5813262", "n"], ["w137", "d"]], s: "campus" },
      { id: "stagefest", n: "Festival outdoor stage", m: "campus", x: 800, y: 470, a: "(outdoor|festival|live|main) stage|stage", img: [["s4661246", "d"], ["s4661244", "e"]], s: "campus" },
      { id: "festcafe", n: "Festival class café", m: "campus", x: 430, y: 425, a: "(class [1-3]-[a-g]'?s? )?(maid|butler|class|cosplay|festival|croquis) (cafe|coffee ?shop)|cafe|haunted house|festival (booth|stalls?|classroom)|booths?|autumn heights festival|school festival", img: [["s4661207", "d"]], s: "campus" },
      { id: "station", n: "Station square", m: "city", x: 1036, y: 775, a: "station( square| front| plaza)?|ticket gates?|bus (stop|terminal|rotary)|taxi (stand|rank)", img: [["s4611310", "d"], ["s6859715", "d"], ["s6254360", "d"]] },
      { id: "platform", n: "Station platform", m: "city", x: 1085, y: 742, a: "(station |train )?platform", img: [["s4537051", "d"], ["s4695441", "d"]] },
      { id: "train", n: "On the train", m: "city", x: 1220, y: 718, a: "(commuter |express )?train( car)?|car(riage)?", img: [["s4290016", "d"], ["s4661382", "d"]] },
      { id: "cram", n: "Cram-school row", m: "city", x: 930, y: 640, a: "cram[ -]?school( row)?|prep school", img: [["s6803622", "d"], ["s4391860", "n"]] },
      { id: "shopping", n: "Shopping district", m: "city", x: 1130, y: 640, a: "shopping (district|street|arcade|area)|downtown|shops?|boutique|clothing store|book ?(store|shop)|bakery|market|anime (goods )?(shop|store)|jewell?er[ys]?|instrument (shop|store)|music (shop|store)|cake shop|supermarket", img: [["s6745762", "d"], ["s4695383", "d"], ["s5828905", "d"], ["s5830967", "e"], ["s5828866", "n"]] },
      { id: "mall", n: "Shopping mall", m: "city", x: 1210, y: 850, a: "(shopping )?(mall|center|centre|complex)|department store|food court", img: [["s5787986", ""], ["s5781295", ""]] },
      { id: "arcade", n: "Game arcade", m: "city", x: 1165, y: 795, a: "(game )?arcade|game (center|centre)|crane games?", img: [["s6672671", ""]] },
      { id: "cinema", n: "Movie theater", m: "city", x: 1255, y: 790, a: "(movie|film) theat(er|re)|cinema|theat(er|re)|movies", img: [["s5864122", ""]] },
      { id: "alley", n: "Back alley", m: "city", x: 905, y: 585, a: "(back )?alley(way)?|side street", img: [["s4092317", "n"], ["s6065736", "d"]] },
      { id: "karaoke", n: "Karaoke box", m: "city", x: 880, y: 560, a: "karaoke( box| parlou?r| room)?", img: [["s5854971", ""], ["s4092317", "n"]] },
      { id: "familyrest", n: "Family restaurant", m: "city", x: 905, y: 690, a: "(family )?(restaurant|diner)|ramen( shop)?|burger|fast food|saizeriya", img: [["s7011343", "d"], ["s7011342", "e"], ["w143", ""]] },
      { id: "cauldron", n: "The Cauldron of Hell", m: "city", x: 870, y: 830, a: "(the )?cauldron( of hell)?|spicy (ramen|restaurant|place)", img: [["w753", ""], ["w757", ""], ["w754", ""]] },
      { id: "convenience", n: "Convenience store", m: "city", x: 560, y: 690, a: "(convenience|corner) store|konbini|pharmacy|drug ?store", img: [["s5954737", "d"], ["s4427435", "n"]] },
      { id: "cafe", n: "Café", m: "city", x: 1010, y: 880, a: "cafe|coffee ?(shop|house)|tea ?(house|room)|dessert|parfait( shop)?", img: [["s5716477", "d"], ["s4095897", "d"]] },
      { id: "catcafe", n: "Cat café", m: "city", x: 1050, y: 950, a: "cat cafe", img: [["s4094205", "d"], ["s4095897", "d"]] },
      { id: "aquarium", n: "Aquarium", m: "city", x: 1800, y: 830, a: "aquarium|penguin|jellyfish( hall)?|dolphin show", img: [["s5852895", ""]] },
      { id: "amusement", n: "Amusement park", m: "city", x: 1530, y: 965, a: "(amusement|theme) park|ferris wheel|roller ?coaster|carousel|merry-go-round", img: [["s7111277", "d"], ["s7111274", "e"], ["s7111273", "n"], ["s4290010", "d"]] },
      { id: "smallpark", n: "Neighbourhood park", m: "city", x: 930, y: 1130, a: "(small|neighbou?rhood|local|nearby|kujou) park|park( bench)?|bench", img: [["s5820476", "d"], ["s5820179", "e"], ["s5820254", "n"]] },
      { id: "bigpark", n: "The park with the dome", m: "city", x: 1480, y: 520, a: "(childhood|massive|old|big|large|promise|dome) park|park with the dome|dome( playground)?|playground|sand ?box", img: [["s7011212", "d"], ["s5864650", "d"], ["s5864647", "e"], ["s5864645", "n"]] },
      { id: "river", n: "Riverbank park", m: "city", x: 560, y: 860, a: "river( ?bank| ?side)?( park| path)?|embankment|bridge|levee|canal", img: [["s4317102", "d"], ["s5865686", "e"], ["s4333581", "n"]] },
      { id: "kujoustreet", n: "Kujou home street", m: "city", x: 860, y: 1175, a: "kujou (home )?street|street|residential (street|area|district)|neighbou?rhood|way home|walk home|sidewalk|crossing|intersection", img: [["s4111403", "d"], ["s4950984", "e"], ["s4111401", "n"], ["w127", "n"]] },
      { id: "kujouhome", n: "Kujou apartment", m: "city", x: 850, y: 1090, a: "kujou( family)?( home| apartment| residence| household| condo(minium)?)?|(alya|alisa|masha|maria)'?s? (home|apartment|house|place)", img: [["s5725829", "d"], ["s5728246", "e"], ["s5729577", "n"]], g: "kujou" },
      { id: "alyaroom", n: "Alya's room", m: "city", x: 850, y: 1090, a: "(alya|alisa)'?s? (bed)?room|bedroom", img: [["s4661190", "d"]], s: "kujou" },
      { id: "mariaroom", n: "Maria's room", m: "city", x: 850, y: 1090, a: "(masha|maria|mariya)'?s? (bed)?room", img: [["s4661459", "d"]], s: "kujou" },
      { id: "kuzeapt", n: "Kuze apartment", m: "city", x: 470, y: 520, a: "kuze( family)?( home| apartment| residence| household| condo(minium)?)?|masachika'?s? (home|apartment|house|place)", img: [["s4157413", "d"], ["w106", ""]], g: "kuze" },
      { id: "masaroom", n: "Masachika's room", m: "city", x: 470, y: 520, a: "(masachika|kuze)'?s? (bed)?room|bedroom", img: [["s5084599", "d"], ["s5084598", "n"]], s: "kuze" },
      { id: "grandparents", n: "Kuze grandparents' house", m: "city", x: 1290, y: 395, a: "(kuze )?grandparents?'?s?( house| home)?|(kuze )?grandfather'?s? (house|home)|tomohisa'?s? (house|home)", img: [["s5271549", "d"], ["s4386496", ""], ["s4492922", "d"]], g: "grandparents" },
      { id: "suoumanor", n: "Suou manor", m: "city", x: 1700, y: 240, a: "suou( family)?( manor| mansion| estate| residence| household| house| home)?|manor|mansion", img: [["s4493360", "d"], ["s5071580", "e"], ["s4835278", "n"]], g: "suou" },
      { id: "suoudining", n: "Suou dining hall", m: "city", x: 1700, y: 240, a: "dining (room|hall)|reception (room|hall)|banquet hall|drawing room|parlou?r", img: [["s4835281", "d"], ["s4835278", "n"]], s: "suou" },
      { id: "suoupiano", n: "Suou piano room", m: "city", x: 1700, y: 240, a: "(piano|music) room", img: [["s4484648", ""]], s: "suou" },
      { id: "suoustudy", n: "Gensei's study", m: "city", x: 1700, y: 240, a: "(gensei'?s? )?(study|office)", img: [["s4551857", ""]], s: "suou" },
      { id: "yukiroom", n: "Yuki's room", m: "city", x: 1700, y: 240, a: "(yuki|ayano|yumi)'?s? (bed)?room|bedroom|servants?'? (room|quarters)", img: [["s4784747", "d"]], s: "suou" },
      { id: "hills", n: "Suou hills", m: "city", x: 1590, y: 440, a: "(suou |upscale |wealthy )(hills?|district|neighbou?rhood)|hills", img: [["s6803543", "d"]] },
      { id: "hospital", n: "Hospital", m: "city", x: 520, y: 1125, a: "hospital( room)?|clinic|ward", img: [["s6547165", "d"], ["s6547161", "e"], ["s6547160", "n"]] },
      { id: "dojo", n: "Sarashina dojo", m: "city", x: 330, y: 215, a: "(sarashina )?dojo|sarashina( home| house| residence)?|training hall", img: [["s5769888", "d"], ["s5770051", "e"], ["s5770477", "n"]] },
      { id: "hotelpool", n: "Hotel pool", m: "city", x: 1385, y: 800, a: "(hotel|kiryuuin|resort|rooftop|kids'?|water) pool( ?side)?|pool( ?side)?|hotel|water park", img: [["s5858306", "d"]] },
      { id: "ballroom", n: "Ballroom", m: "city", x: 1385, y: 800, a: "ball ?room|(party|wedding|banquet) (hall|venue)|kiryuuin (manor|mansion|residence|estate|home)|concert hall|recital hall|event hall", img: [["s4835281", "d"], ["s4835278", "n"]] },
      { id: "xmas", n: "Christmas lights", m: "city", x: 1210, y: 900, a: "christmas (lights|market|tree)|illuminations?|winter lights", img: [["s4835264", "n"], ["s5783979", ""]] },
      { id: "fireworks", n: "Fireworks sky", m: "coast", x: 560, y: 900, a: "fireworks( viewing)?( spot)?", img: [["s4347599", "n"], ["s4835272", "n"]] },
      { id: "cottage", n: "Kenzaki seaside house", m: "coast", x: 590, y: 735, a: "(kenzaki|touya'?s?) (vacation |seaside |summer |beach )*(home|house|villa|cottage|residence)|(vacation|seaside|beach) (home|house|villa|cottage)|cottage|kenzaki", img: [["s4517581", "d"], ["s5865694", "d"], ["s5865693", "e"]], g: "cottage" },
      { id: "beach", n: "Beach", m: "coast", x: 628, y: 560, a: "(private )?(beach|seaside|shore(line)?|coast|ocean|sea)|cove|cliffs?|rocky area", img: [["s7011320", "d"], ["s7011319", "e"], ["s4347599", "n"], ["s7170664", "d"]] },
      { id: "shrinefest", n: "Shrine festival", m: "coast", x: 900, y: 825, a: "(shrine|summer|local|fireworks) festival|festival( (stalls?|street|grounds))?|(food )?stalls?|yatai", img: [["s4085171", "n"], ["s4835272", "n"], ["s5752269", "d"]] },
      { id: "shrine", n: "Shrine", m: "coast", x: 1130, y: 900, a: "shrine( grounds| steps| stairs)?|torii|temple", img: [["s5752269", "d"], ["s5167906", "n"], ["s4649637", "d"]] },
      { id: "localtrain", n: "Seaside station", m: "coast", x: 930, y: 530, a: "(seaside|coastal|rural|local|country) (station|train|line)", img: [["s4516299", "d"], ["s4516298", "e"]] },
      { id: "villa", n: "Sarashina mountain villa", m: "coast", x: 1300, y: 185, a: "(sarashina |mountain )+(villa|lodge|cabin|retreat|house)|mountains?( trail| path)?|forest|woods|campsite|waterfall", img: [["s4358950", "d"], ["s4203276", "e"]], g: "villa" },
      { id: "city", n: "Roshidere city", m: "city", x: 1036, y: 690, a: "city|town|tokyo|japan", img: [["s4364904", "d"], ["s4317102", "d"], ["s5865686", "e"], ["s4333581", "n"]] }
    ], INSIDE = new RegExp("^(?:living ?room|kitchen|balcony|veranda|bath ?room|dining (room|table)|genkan|entrance|hall(way)?|common room|guest room|garden|table)$"), MAPS = {
      city: { n: "City", w: 2e3, h: 1375 },
      campus: { n: "Seirei campus", w: 1400, h: 788 },
      coast: { n: "Coast and mountains", w: 1600, h: 1100 }
    }, OUTFITS = {
      alya: [{
        a: [1],
        t: "A pure-white one-piece dress from the station-front shop, later her usual off-campus look; a short skirt and top she tried on once and never bought."
      }, {
        a: [3],
        t: `An apron over everyday clothes at Masachika's sickbed ("I just need to put on an apron, and problem solved").`
      }, {
        a: [4],
        t: "A sky-blue striped swimsuit with a white pareu at the beach; a summer yukata at the night festival, obi tied by Ayano."
      }, {
        a: [4],
        t: "The qipao from her mother's college costume box, worn under protest and photographed."
      }, {
        a: [6],
        t: "The craft club's white-and-green elf costume with pointed ears, the booth's headliner; the Fortitude stage look, her own styling, hair bound for performance; the white dress again for the craft-club window photo."
      }, {
        a: [7],
        t: "A white sailor uniform with a blue schoolbag and a slice of bread for the costume race, first place."
      }, {
        a: [8, 9],
        t: "The gown from the autumn festival dance, which the school still talks about; two anonymous birthday gifts of clothing the committee took in as evidence and she never wore."
      }, {
        a: [11],
        t: 'A formal evening gown with braided, pinned-up hair and light makeup for the Christmas party, then a second dress "dark as a moonless ocean" whose fastening gave out, so she changed back.'
      }, {
        a: [2, 5, 10],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      masachika: [{
        a: [4],
        t: "His grandfather's yukata, the only one among the boys at the night festival; it survived the water-balloon splash."
      }, {
        a: [6],
        t: "The café's kitchen wizard, robe and pointed hat with an apron over them."
      }, {
        a: [11],
        t: "A frilly black-and-white gothic lolita dress and a long silver wig for the fashion show, his own idea; a butler uniform opposite Yuki's maid; the off-the-rack formal suithe bought in spring, worn on Christmas Eve."
      }, {
        a: [1, 2, 3, 5, 7, 8, 9, 10],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      yuki: [{
        a: [1],
        t: "One of his old shirts as pajamas, from the visit she made without a change of clothes; Alisa never learned what the joke meant."
      }, {
        a: [4],
        t: "A pink checkered swimsuit and flip-flops at the beach."
      }, {
        a: [5],
        t: "Her school swimsuit and a water pistol for the inflatable-pool ambush on the Kuze back porch."
      }, {
        a: [6],
        t: "The craft club's short festival yukata with frilly lapels, hair in a side ponytail with a large ornament."
      }, {
        a: [7],
        t: `A shrine maiden's white kosode and red hakama, golden crown and bell, for the costume race ("holiness and elegance… as long as she kept her mouth shut").`
      }, {
        a: [8],
        t: "The witch costume she arrived in at the party and never changed out of."
      }, {
        a: [11],
        t: "A maid uniform opposite Masachika's butler."
      }, {
        a: [2, 3, 9, 10],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      maria: [{
        a: [4],
        t: "A ruffled white swimsuit at the beach; light cherry-blossom-pink summer pajamas at the Kenzaki house, worn in the talk that ended his crying; a rented yukata at the night festival."
      }, {
        a: [7],
        t: 'A nurse costume with a toy syringe and binder for the costume race ("Hellooo, nurse!"), fourth in the race and first in feigned illnesses.'
      }, {
        a: [95],
        t: "A magician-bartender's costume; the cocktail tricks worked and the card tricks collapsed."
      }, {
        a: [11],
        t: 'Her Christmas party dress ("Second daughter! Maria-chan!").'
      }, {
        a: [1, 2, 3, 5, 6, 8, 9, 10],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      ayano: [{
        a: [],
        t: "Every arc: the frilly maid uniform, long-sleeved in winter and short-sleeved in summer, with a frilly headband; Yuki petitioned Gensei for the frills. With guests present she wears the Suou staff's plain dress."
      }, {
        a: [4],
        t: "A plain one-piece swimsuit at the beach, with her maid's headband."
      }, {
        a: [4],
        t: "A nightdress at the pajama party, chosen because a skirt lets her reach her pens."
      }, {
        a: [7],
        t: 'A T-rex mascot suit, Ayano-saurus, for the costume race ("Run, dino-girl! Run!"); the gym uniform for support duty.'
      }, {
        a: [10],
        t: "A nurse outfit for the infirmary contest."
      }, {
        a: [11],
        t: "Her everyday uniform between Yuki's maid and Masachika's butler, politely confused and quietly happy."
      }, {
        a: [1, 2, 3, 5, 6, 8, 9],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      akemi: [{
        a: [],
        t: "College days: a fighting-game qipao made for a cosplay café, kept in storage and brought back to dress a protesting Alya; Akemi and Maria took photographs."
      }, {
        a: [],
        t: "At home: the hostess's apron for the borscht and the birthday table."
      }],
      miyabi: [{
        a: [6],
        t: "A red qipao at the festival committee meeting, worn as a sample for the fashion show; a referee's ring-side outfit."
      }, {
        a: [6, 7, 8, 9, 10, 11],
        t: "Made by her: the elf costume, the window display's white dress, the mannequin room of wedding dress and gothic lolita, and the anonymous gown sent to Alisa."
      }, {
        a: [],
        t: "Default: a work apron with pins, fabric dust, long black hair tied back in a ponytail."
      }, {
        a: [10, 11],
        t: "The disguise's composed stranger."
      }, {
        a: [7, 8, 9],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      elena: [{
        a: [7],
        t: `A Chinese gown for the costume race, first across the line with "a hint of shyness flushing her cheeks. 'Yay!'"; the Mystery Mask, a mask plus a ponytail on the wrong side, for the cavalry battle on Alisa's team; gym clothes at volley training.`
      }, {
        a: [95],
        t: `Tragical Girl Elena; the fantasy-armor costume the handicrafts club put her in after her sacrifice ("Ngh... I'll never be able to get married now...").`
      }, {
        a: [],
        t: "Concerts: the brass band president's formal wear, trumpet in hand."
      }, {
        a: [8, 9, 10, 11],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      sumire: [{
        a: [7],
        t: `A medieval noblewoman's gown with a wide-brimmed hat, a flamboyant fan and her cascading curls for the costume race; "incredibly fast" in it, heels and all.`
      }, {
        a: [6, 7],
        t: "The disciplinary committee's riot-shield regalia; the sword-play stage costume, also worn on patrol as advertising."
      }, {
        a: [],
        t: "Practice: keikogi and bogu as the girls' kendo club vice-captain."
      }, {
        a: [11],
        t: 'She designed Scarlet-chan for her cousin ("I, for one, would like to see Scarlet-chan again").'
      }, {
        a: [8, 9, 10],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      yuushou: [{
        a: [6],
        t: "The Prince of Piano's formal wear for recitals and the festival duel."
      }, {
        a: [11],
        t: `SCARLET-CHAN, a convincing magical girl with red twin-tails, Sumire's design; Aoi's verdict was "Gross."`
      }, {
        a: [],
        t: "Off duty: tailored clothes worn like formal wear, even in his regular karaoke booth, where he sings Western songs."
      }, {
        a: [5, 7, 8, 9, 10],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      hikaru: [{
        a: [4],
        t: "Dark-lensed goggles at the pool and the beach, hiding a face that would rather not be looked at."
      }, {
        a: [6, 7, 8, 9, 10, 11],
        t: "The Fortitude stage kit behind the drums, the one place the performance and the comfort coexist; before V5, the Luminous kit."
      }, {
        a: [],
        t: "Festival days: ordinary casual clothes that draw attention anyway."
      }, {
        a: [1, 2, 3, 5, 7, 8, 9, 10, 11],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      takeshi: [{
        a: [4],
        t: "Swim shorts at the beach; ordinary clothes at the night festival."
      }, {
        a: [6, 7, 8, 9, 10, 11],
        t: "The Fortitude stage kit, guitar strapped, grinning through everything; before V5, the Luminous kit."
      }, {
        a: [1, 2, 3, 5, 7, 8, 9, 10, 11],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      chisaki: [{
        a: [4],
        t: 'A high-necked athletic swimsuit at the beach ("a warrior and a cleric?").'
      }, {
        a: [6, 7],
        t: "The disciplinary committee's working kit of armband, radio, riot shield and a shinai within reach."
      }, {
        a: [],
        t: 'The rosary she wears like brass knuckles ("You can punch ghosts.").'
      }, {
        a: [],
        t: "Off duty: a cardigan over athletic wear; a dogi at the family dojo."
      }, {
        a: [1, 2, 3, 5, 8, 9, 10, 11],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      touya: [{
        a: [4],
        t: `Swim trunks and disposable contact lenses at the beach ("like a professional wrestler"); the host's yukata at the night festival; an apron at the beach house.`
      }, {
        a: [],
        t: "Summer: the short-sleeved uniform he won for the school."
      }, {
        a: [11],
        t: 'A china dress held together by safety pins for the fashion show, walked chest-out ("The big boss, Touya Kenzaki-san!!!"), the single most dignified catastrophic garment in school history.'
      }, {
        a: [1, 2, 3, 5, 6, 7, 8, 9, 10],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      nonoa: [{
        a: [6],
        t: `The frilliest maid uniform in the class café ("Master ♡, Princesses ♡, welcome home!"); the keyboardist's stage kit, with the rock vocals hidden until needed.`
      }, {
        a: [7],
        t: 'A police officer costume for the costume race ("some sort of crooked cop in a comic book who would chew gum and blow bubbles").'
      }, {
        a: [4, 10],
        t: "Plain clothes, glasses and hair down at home, a look nobody at school would believe."
      }, {
        a: [],
        t: "The pink ranger, the comedy costume that never reached the stage; the outfits on her modeling billboard."
      }, {
        a: [1, 2, 3, 5, 8, 9, 11],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      sayaka: [{
        a: [6],
        t: "The café's deadpan head maid, long plain skirt and glinting spectacles, business only, the raffle defended as formal argument; the bassist's stage kit and a commander's stance."
      }, {
        a: [7],
        t: `NOIR on patrol with a walkie-talkie ("This is first-year Taniyama… Requesting backup…"); the committee's working kit.`
      }, {
        a: [],
        t: "Off duty: plain clothes for Animade shopping runs, glasses on."
      }, {
        a: [1, 2, 3, 4, 5, 8, 9, 10, 11],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      aoi: [{
        a: [],
        t: "Recitals: a formal concert dress."
      }, {
        a: [],
        t: `School events: her everyday uniform. She turns down the craft club's costumes and is the fashion show's least impressed spectator ("Gross.").`
      }, {
        a: [10, 11],
        t: "The season's school uniform on campus, plain clothes at home."
      }],
      taiki: [{
        a: [],
        t: "Off duty: a cardigan, politeness worn like armor. The books describe no other outfit."
      }]
    }, byId = new Map(CAST.map((c) => [c.id, c])), placeById = new Map(PLACES.map((p) => [p.id, p])), STAGES = [[0, "Stranger"], [10, "Acquainted"], [25, "Curious"], [40, "Drawn"], [55, "Smitten"], [70, "In love"], [85, "Devoted"], [100, "Hopelessly in love"]];
    function stage(v) {
      let s = STAGES[0][1];
      for (let [min, name] of STAGES) v >= min && (s = name);
      return s;
    }
    var ALIAS = /* @__PURE__ */ new Map();
    for (let c of CAST) for (let a of c.al) ALIAS.set(a, c.id);
    function whoIs(name) {
      let words = String(name || "").replace(/\([^)]*\)/g, " ").toLowerCase().replace(/[’']s\b/g, "").split(/[\s"“”.:]+/).filter(Boolean);
      for (let w of words) {
        let id = ALIAS.get(w) || ALIAS.get(w.replace(/-(san|kun|chan|sama|senpai|paisen|sensei|san?a)$/, ""));
        if (!id) continue;
        let c = byId.get(id);
        if (!(words.length > 1 && w !== c.n.toLowerCase() && c.f.toLowerCase().endsWith(" " + w) && !words.some((x) => c.al.includes(x) && x !== w)))
          return id;
      }
      return null;
    }
    var HEART = /♥\uFE0F?\s*([A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё'’-]*)\s+(\?|\d{1,3})\s*%?(?:\s*([+\-−–]\s*\d{1,2})(?!\d))?/g;
    function readHearts(line) {
      let out = [];
      for (let m of String(line).matchAll(HEART)) {
        let id = whoIs(m[1]) || m[1].toLowerCase();
        if (m[2] === "?") {
          out.push({ id, name: m[1], v: null, d: 0 });
          continue;
        }
        let v = Number(m[2]);
        v > 100 || out.push({ id, name: m[1], v, d: m[3] ? Number(m[3].replace(/[−–]/, "-").replace(/\s/g, "")) : 0 });
      }
      return out;
    }
    var field = (h, label) => {
      let m = h.match(new RegExp("^[ \\t>*_]*(?:" + label + ")[ \\t*_]*(?::|—)[ \\t*_]*(.+)$", "im"));
      return m ? m[1].trim() : "";
    };
    function readMessage(text) {
      let t = String(text || "").replace(/\r\n?/g, `
`), out = { hasHeader: !1, hearts: [], scene: [], cast: [] };
      for (let m of t.matchAll(/^[ \t>*_`]*(\[HEARTS\]|Hearts[ \t]*:)[ \t*_:—-]*\n?[ \t>*_]*(?=♥)(.+)$/gim)) {
        let list = readHearts(m[2]), roster = m[1][0] === "[";
        out.hearts.push(...list), roster ? out.roster = list.map((x) => x.id) : out.scene.push(...list.filter((x) => x.v != null).map((x) => x.id));
      }
      let at = t.search(/###\s*WORLD\s*STATE\s*###(?![\s\S]*###\s*WORLD\s*STATE\s*###)/i), h = "";
      if (at >= 0 ? h = t.slice(at).split(/\n[ \t]*\*{3,}[ \t]*(?:\n|$)/)[0].slice(0, 6e3) : /^[ \t>*_]*◆/m.test(t) && (h = t.slice(0, 6e3)), !h) return out;
      let day = h.match(/^[ \t>*_]*((?:(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|Day[ \t]*\d+)\b[^\n]*)$/im);
      out.day = day ? day[1].replace(/[*_]+/g, "").trim() : "";
      let bits = out.day.split("|");
      out.period = bits.length > 1 ? bits.slice(1).join("|").trim() : "", out.date = bits[0].trim();
      let pl = h.match(/^[ \t>*_]*◆\uFE0F?[ \t]*(?:Location[ \t]*:[ \t]*)?(.+)$/im);
      if (out.place = pl ? pl[1].replace(/[*_`]+/g, "").trim() : "", out.hasHeader = !!(out.place || out.day), !out.hasHeader) return out;
      let code = h.match(/ROSHI-(ARC|INT)-(\d{1,3})/i), vol = h.match(/Vol(?:ume|\.)?[ \t]*(\d{1,2}(?:\.5)?)/i);
      out.volume = vol ? vol[1] : "", out.arc = code ? Number(code[2]) : vol ? vol[1] === "9.5" ? 95 : Math.floor(Number(vol[1])) : null, out.chrono = field(h, "Chronology"), out.identity = field(h, "Identity"), out.player = whoIs(out.identity.split("|")[0].split("—")[0]), out.event = field(h, "Event");
      let threads = field(h, "Threads");
      out.threads = threads;
      let cast = h.match(/Cast present[ \t]*:[ \t]*([^;\n]+)/i);
      if (cast) {
        let flat = cast[1].replace(/\([^)]*\)/g, "").split(/\.\s|\s—\s/)[0];
        for (let raw of flat.split(/\s*(?:,|、|&|\band\b|\+)\s*/)) {
          let name = raw.replace(/[*_.]+$/g, "").replace(/^[*_]+/, "").trim();
          if (!name || name.length > 40 || /^(none|you|player|nobody)$/i.test(name)) continue;
          let id = whoIs(name);
          out.cast.some((c) => id ? c.id === id : c.name === name) || out.cast.push({ id, name });
        }
      }
      return out;
    }
    var seen = /* @__PURE__ */ new WeakMap(), cachedRead = (m) => {
      let c = seen.get(m);
      if (c && c.text === m.mes) return c.info;
      let info = readMessage(m.mes);
      return seen.set(m, { text: m.mes, info }), info;
    };
    function readChat(chat, upto = chat.length - 1) {
      let meters = /* @__PURE__ */ new Map(), head = null, headAt = -1, roster = [], player = null;
      for (let i = 0; i <= upto && i < chat.length; i++) {
        let m = chat[i];
        if (!m || typeof m.mes != "string") continue;
        let r = cachedRead(m);
        if (!m.is_user && !r.hasHeader && r.roster && !/_CAMPAIGN_SAVE===/.test(m.mes) && i === 0) continue;
        let turn = /* @__PURE__ */ new Map();
        for (let h of r.hearts) turn.set(h.id, { ...h, d: h.d || (turn.get(h.id) || {}).d || 0 });
        for (let [id, h] of turn) {
          let old = meters.get(id) || { v: null, log: [], name: h.name };
          if (h.v == null) {
            old.v == null && meters.set(id, { ...old, d: 0 });
            continue;
          }
          let log = old.v === h.v ? old.log : [...old.log, { i, v: h.v, day: r.day || head && head.day || "" }];
          meters.set(id, { v: h.v, log, name: h.name, d: h.d || (old.v != null ? h.v - old.v : 0), at: i });
        }
        r.roster && r.roster.length > 2 && (roster = r.roster), r.hasHeader && !m.is_user && (head = r, headAt = i), r.player && (player = r.player);
      }
      for (let m of meters.values()) m.at !== headAt && (m.d = 0);
      let order = [...roster, ...[...meters.keys()].filter((id) => !roster.includes(id))], scene = head ? [.../* @__PURE__ */ new Set([...head.scene, ...head.cast.map((c) => c.id).filter(Boolean)])] : [];
      return { meters, order, head, headAt, player, scene };
    }
    function heartsLine(state) {
      return "[HEARTS] " + state.order.map((id) => {
        let m = state.meters.get(id);
        return "♥" + ((byId.get(id) || {}).n || m && m.name || id) + " " + (m && m.v != null ? m.v : "?");
      }).join(" · ");
    }
    var norm = (s) => String(s || "").normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[‘’`´]/g, "'").replace(/[‐-―]/g, "-").toLowerCase().replace(/\s+/g, " ").trim(), matchers = PLACES.map((p) => ({ p, re: new RegExp("(?<![a-z0-9'])(?:" + p.a + ")(?![a-z0-9])", "g") })), NOT_CAMPUS = /* @__PURE__ */ new Set(["kujou", "kuze", "suou", "grandparents", "cottage", "villa"]);
    function longest(re, seg) {
      let n = 0;
      for (let m of seg.matchAll(re)) n = Math.max(n, m[0].length);
      return n;
    }
    function findPlace(line) {
      let segs = String(line || "").split(/\s*(?:->|→|=>|»|\||;|,|\(|\)|\[|\]|—)\s*/).map((x) => norm(x).replace(/(.) (?:near|next to|across from|not far from) .*$/, "$1")).filter(Boolean), group = "", groups = segs.map((seg) => {
        let best = null;
        for (let { p, re } of matchers) if (p.g) {
          let n = longest(re, seg);
          n && (!best || n > best.n) && (best = { g: p.g, n });
        }
        return best && (group = best.g), group;
      }), anyGroup = groups[groups.length - 1] || "";
      for (let i = segs.length - 1; i >= 0; i--) {
        let g = groups[i] || anyGroup;
        if (g && NOT_CAMPUS.has(g) && INSIDE.test(segs[i]) && !matchers.find(({ p, re }) => p.s === g && longest(re, segs[i]) === segs[i].length))
          continue;
        let best = null;
        for (let { p, re } of matchers) {
          let n = longest(re, segs[i]);
          if (!n || p.s && p.s !== g && !(p.s === "campus" && !g)) continue;
          let score = n * 2 + (p.s && p.s === g ? 9 : 0) + (n === segs[i].length ? 3 : 0) - (p.id === "city" ? 8 : p.s && !g ? 4 : 0);
          (!best || score > best.score) && (best = { p, score });
        }
        if (best) return best.p;
      }
      return null;
    }
    function readPlace(line) {
      let tr = String(line || "").match(/in[ -]transit\s*:?\s*(.+?)\s*(?:->|→|=>|\bto\b)\s*([^\]\n]+)/i);
      if (tr) {
        let from = findPlace(tr[1]), to = findPlace(tr[2]);
        return { place: from || to, transit: { from, to, fromText: tr[1].trim(), toText: tr[2].trim() } };
      }
      return { place: findPlace(line), transit: null };
    }
    function lightOf(period) {
      let p = norm(period), clock = p.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/);
      if (/midnight|late night|\bnight|before dawn/.test(p)) return "n";
      if (/evening|sunset|dusk|twilight|golden/.test(p)) return "e";
      if (/morning|noon|lunch|day|class|homeroom|after school|dawn/.test(p)) return "d";
      if (clock && (clock[2] || clock[3])) {
        let h = Number(clock[1]) % 12 + (clock[3] === "pm" ? 12 : 0);
        return clock[3] || (h = Number(clock[1])), h >= 19 || h < 5 ? "n" : h >= 17 ? "e" : "d";
      }
      return "d";
    }
    function picturesFor(place2, light) {
      let rank = (t) => t === light ? 0 : t === "" ? 1 : light === "n" && t === "e" ? 2 : light === "e" && t === "n" ? 3 : t === "d" ? 2 : 4;
      return place2 ? place2.img.map((im, i) => ({ f: im[0], t: im[1], i })).sort((a, b) => rank(a.t) - rank(b.t) || a.i - b.i) : [];
    }
    var FESTIVE = /* @__PURE__ */ new Set(["shrinefest", "fireworks", "shrine"]), HOMES = /* @__PURE__ */ new Set(["kujou", "kuze", "suou", "grandparents"]), EATING = /* @__PURE__ */ new Set(["cafe", "catcafe", "familyrest", "cauldron"]);
    function sceneTags(head, place2, charId) {
      let tags = /* @__PURE__ */ new Set();
      if (!head) return tags;
      let when = norm(head.date + " " + head.chrono), said = norm(head.threads + " " + head.event), g = place2 && (place2.s || place2.g) || "", weekend = /saturday|sunday|holiday|summer (break|vacation)|winter (break|vacation)|golden week/.test(when), month = (when.match(/january|february|march|april|may|june|july|august|september|october|november|december/) || [""])[0], cold = /december|january|february/.test(month) || /winter|christmas|snow/.test(when);
      return place2 && (HOMES.has(g) && tags.add("home").add("casual"), place2.m === "coast" && tags.add("casual"), place2.m === "city" && weekend && !HOMES.has(g) && tags.add("casual"), (FESTIVE.has(place2.id) || /yukata/.test(said)) && tags.add("festival"), (/newyear|new year/.test(when.replace(/'/g, "")) || place2.id === "shrine" && month === "january") && tags.add("newyear"), (place2.id === "festcafe" || g === "suou" && charId === "ayano") && tags.add("maid"), (place2.id === "stagefest" || place2.id === "auditorium" && /concert|band|perform|sing/.test(said)) && tags.add("stage"), ["music", "pianoclub", "suoupiano", "lightmusic"].includes(place2.id) && tags.add("music"), ["ballroom", "xmas"].includes(place2.id) && tags.add("party"), EATING.has(place2.id) && tags.add("food"), cold && place2.m !== "campus" && !HOMES.has(g) && tags.add("winter")), head.arc === 6 && /festival/.test(when + said + norm(head.place)) && tags.add("cosplay").add("maid"), /field day|sports (day|festival)|cavalry|relay|p\.?e\.? (class|kit|uniform)|gym class/.test(said + when) && tags.add("field"), /birthday|party/.test(said) && tags.add("party"), month === "april" && tags.add("spring"), (head.arc === 0 || /junior high|middle school/.test(when)) && tags.add("past"), tags;
    }
    function chooseLook(charId, head, place2, pages = !0) {
      let list = LOOKS[charId];
      if (!list) return null;
      let arc = head && head.arc != null ? head.arc : 1, a = arc === 95 ? 9.5 : arc, tags = sceneTags(head, place2, charId), best = null, colour = list.filter((l) => !l.g);
      for (let l of !pages && colour.length ? colour : list) {
        let arcs = (l.a || []).map((x) => x === 95 ? 9.5 : x), hit = arcs.includes(a), s = hit ? 5 + 4 / arcs.length : arcs.length ? -Math.min(...arcs.map((x) => Math.abs(x - a))) * 0.5 : 0;
        l.x ? s += tags.has(l.x) ? l.x === "casual" || l.x === "home" ? 6 : 9 : hit && l.x !== "festival" ? -6 : -20 : tags.has("casual") && (s -= hit ? 3 : 5), l.g && (s -= 1.5), (!best || s > best.s) && (best = { l, s });
      }
      return best.l;
    }
    var STYLE = `
.lw-frame{position:fixed;pointer-events:none;background:none;border:0;margin:0;padding:0}
.lw-grip{position:absolute;pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none}
.lw-grip.n{top:-5px;left:14px;right:14px;height:9px;cursor:ns-resize}.lw-grip.s{bottom:-5px;left:14px;right:14px;height:10px;cursor:ns-resize}
.lw-grip.w{left:-5px;top:14px;bottom:14px;width:9px;cursor:ew-resize}.lw-grip.e{right:-5px;top:14px;bottom:14px;width:9px;cursor:ew-resize}
.lw-grip.nw,.lw-grip.ne,.lw-grip.sw,.lw-grip.se{width:18px;height:18px}.lw-grip.se{width:24px;height:24px}
.lw-grip.nw{left:-5px;top:-5px;cursor:nwse-resize}.lw-grip.se{right:-5px;bottom:-5px;cursor:nwse-resize}.lw-grip.ne{right:-5px;top:-5px;cursor:nesw-resize}.lw-grip.sw{left:-5px;bottom:-5px;cursor:nesw-resize}
.lw-grip.se::after{content:"";position:absolute;right:10px;bottom:10px;width:9px;height:9px;border-right:2px solid #fff;border-bottom:2px solid #fff;border-radius:0 0 4px;opacity:.65;filter:drop-shadow(0 0 1px #000)}
.lw-grip.se:hover::after,.lw-grip.se:focus-visible::after{opacity:1}.lw-grip:focus-visible{outline:none}
.lw-moving,.lw-moving *{user-select:none!important;-webkit-user-select:none!important}
@media (pointer:coarse){.lw-grip.sw,.lw-grip.se{width:34px;height:34px}}
`, SIDES = ["n", "s", "w", "e", "nw", "ne", "sw", "se"];
    function makeFrame(down, keys) {
      if (!document.getElementById("lw-win-style")) {
        let s = document.createElement("style");
        s.id = "lw-win-style", s.textContent = STYLE, document.head.append(s);
      }
      let frame = document.createElement("div");
      frame.className = "lw-frame";
      for (let s of SIDES) {
        let g = document.createElement("div");
        g.className = `lw-grip ${s}`, g.dataset.grip = s, s === "se" && (g.tabIndex = 0, g.title = "Drag to resize", g.setAttribute("role", "separator"), g.setAttribute("aria-label", "Resize. Use the arrow keys.")), frame.append(g);
      }
      frame.addEventListener("pointerdown", down), frame.addEventListener("keydown", keys);
      let box = null, eye = typeof ResizeObserver == "function" ? new ResizeObserver(() => sync()) : null;
      function sync() {
        let r = box?.isConnected ? box.getBoundingClientRect() : null;
        if (!r?.width) {
          frame.remove();
          return;
        }
        box.nextSibling !== frame && box.after(frame), Object.assign(frame.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px`, zIndex: getComputedStyle(box).zIndex });
      }
      let ends = ["transitionend", "animationend"];
      return { around(b) {
        if (b !== box) {
          eye?.disconnect();
          for (let n of ends)
            box?.removeEventListener(n, sync), b?.addEventListener(n, sync);
          box = b, b && eye?.observe(b);
        }
        sync();
      } };
    }
    var fit = (v, lo, hi) => Math.max(lo, Math.min(Math.max(lo, hi), v));
    function makeWindow({ host, el, drag, get, set, min = [260, 180], small = () => !1, off = () => !1, changed = () => {
    } }) {
      let frame = makeFrame((e) => down(e), (e) => keys(e)), clear = (z) => {
        for (let k of ["left", "top", "right", "bottom", "width", "height", "maxWidth", "maxHeight", "position", "margin"]) z[k] = "";
      };
      function place2() {
        let box = el();
        if (!box) {
          frame.around(null);
          return;
        }
        settle(box), frame.around(off() || small() ? null : box);
      }
      function settle(box) {
        let folded = small(), none = off(), z = box.style, g = none ? null : get();
        if (clear(z), box.classList.toggle("sized", !!g?.w && !folded), !g) {
          changed(box, null);
          return;
        }
        z.position = "fixed", z.margin = "0", z.right = z.bottom = "auto", z.maxWidth = "none";
        let w = g.w && !folded ? fit(g.w, Math.min(min[0], innerWidth), innerWidth) : 0, h = g.h && !folded ? fit(g.h, Math.min(min[1], innerHeight), innerHeight) : 0;
        w && (z.width = `${w}px`), h && (z.height = `${h}px`, z.maxHeight = "none");
        let W = w || box.offsetWidth, H = h || Math.min(box.offsetHeight, folded ? 80 : min[1]), x = fit(g.x, 0, innerWidth - W), y = fit(g.y, 0, innerHeight - H);
        z.left = `${x}px`, z.top = `${y}px`, !h && !folded && (z.maxHeight = `${Math.max(min[1], innerHeight - y - 8)}px`), changed(box, { w, h });
      }
      let tapped = 0;
      function down(e) {
        let box = el();
        if (!box || off() || e.button > 0 || !e.target.closest) return;
        let grip = e.target.closest(".lw-grip"), bar = !grip && e.target.closest(drag);
        if (!(grip || box.contains(bar)) || !grip && e.target.closest("button,a,input,select,textarea,summary,label")) return;
        let side = grip?.dataset.grip || "", r = box.getBoundingClientRect(), x0 = e.clientX, y0 = e.clientY, on = !1, move = (v) => {
          if (v.pointerId !== e.pointerId) return;
          let dx = v.clientX - x0, dy = v.clientY - y0;
          if (!on && Math.hypot(dx, dy) < 4) return;
          on || (on = !0, box.classList.add("lw-moving"));
          let old = get() || {};
          if (!side) set({ ...old, x: fit(r.left + dx, 0, innerWidth - r.width), y: fit(r.top + dy, 0, innerHeight - 40) });
          else {
            let L = side.includes("w"), T = side.includes("n"), wide = L || side.includes("e"), tall = T || side.includes("s"), w = wide ? fit(L ? r.width - dx : r.width + dx, min[0], L ? r.right : innerWidth - r.left) : r.width, h = tall ? fit(T ? r.height - dy : r.height + dy, min[1], T ? r.bottom : innerHeight - r.top) : old.h;
            set({ x: L ? r.right - w : r.left, y: T ? r.bottom - h : r.top, w, ...h ? { h } : {} });
          }
          place2();
        }, up = (v) => {
          if (v.pointerId === e.pointerId) {
            if ((0, __B.offWindow)("pointermove", move), (0, __B.offWindow)("pointerup", up), (0, __B.offWindow)("pointercancel", up), el()?.classList.remove("lw-moving"), on) {
              tapped = 0, set(get(), !0);
              let eat = (c) => {
                c.stopPropagation(), c.preventDefault();
              };
              (0, __B.onWindow)("click", eat, { capture: !0, once: !0 }), setTimeout(() => (0, __B.offWindow)("click", eat, !0), 0);
            } else if (bar) {
              let t = Date.now();
              t - tapped < 380 ? (tapped = 0, set(null, !0), place2()) : tapped = t;
            }
          }
        };
        (0, __B.onWindow)("pointermove", move), (0, __B.onWindow)("pointerup", up), (0, __B.onWindow)("pointercancel", up), (e.pointerType !== "touch" || grip) && e.preventDefault();
      }
      function keys(e) {
        let step = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
        if (!step || !e.target.closest?.(".lw-grip")) return;
        e.preventDefault(), e.stopPropagation();
        let r = el().getBoundingClientRect();
        set({ x: r.left, y: r.top, w: fit(r.width + step[0], min[0], innerWidth - r.left), h: fit(r.height + step[1], min[1], innerHeight - r.top) }, !0), place2();
      }
      return host.addEventListener("pointerdown", down), { place: place2 };
    }
    var HERE = new URL(".", __HERE).href, PLACE_PIC = (f) => `${HERE}images/places/${f}.webp`, FACE_PIC = (id, look) => `${HERE}images/portraits/${id}_${look}.webp`, MAP_PIC = (id, small) => `${HERE}images/maps/${id}${small ? "_s" : ""}.webp`, esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]), KEY = "roshidere_companion", DEFAULTS = { open: !0, fold: !1, hideRoster: !0, strip: !0, unmet: !0, pages: !0, sort: "card", pos: null, map: null, pins: {}, places: {}, others: !1, wear: !1 }, S = { ...DEFAULTS };
    try {
      S = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch {
    }
    var save = () => {
      try {
        localStorage.setItem(KEY, JSON.stringify(S));
      } catch {
      }
    }, ctx = () => __B.st?.getContext?.(), view = null, viewAt = null, picAt = 0, picFor = "", shownPic, person = null, panel = "scene", card, mapBox, ours = () => {
      let c = ctx();
      return /roshidere|roshi-?dere|alya sometimes|hides her feelings/i.test(`${c?.name2 || ""} ${c?.characters?.[c?.characterId]?.name || ""}`) || view?.headAt >= 0 && /seirei|ROSHI-ARC/i.test(String(c?.chat?.[view.headAt]?.mes || "").slice(0, 3e3));
    }, chatId = () => {
      let c = ctx();
      return String(c?.getCurrentChatId?.() ?? c?.chatId ?? "");
    };
    function compute(upto) {
      let chat = ctx()?.chat || [], st = readChat(chat, upto ?? chat.length - 1), found = st.head ? readPlace(st.head.place) : { place: null, transit: null }, fix = st.head && S.places[st.head.place];
      return fix && placeById.has(fix) && (found.place = placeById.get(fix), found.transit = null, found.fixed = !0), { ...st, ...found, light: lightOf(st.head?.period) };
    }
    function lookOf(id, v = view) {
      let pin = S.pins[chatId()]?.[id], list = LOOKS[id];
      return list ? list.find((l) => l.id === pin) || chooseLook(id, v?.head, v?.place, S.pages) : null;
    }
    function face(id, name, cls = "", look = lookOf(id)) {
      let c = byId.get(id), tint = `style="--c:${c?.c || "#c9b8d8"}"`;
      return look ? `<span class="rc-face ${cls}" ${tint}><img src="${FACE_PIC(id, look.id)}" alt="${esc(c?.n || name)}" loading="lazy" draggable="false"></span>` : `<span class="rc-face rc-noart ${cls}" ${tint} role="img" aria-label="${esc(c?.n || name)}">${c ? c.e : esc((name || "?")[0])}</span>`;
    }
    var delta = (d) => d ? `<b class="rc-d ${d > 0 ? "up" : "down"}">${d > 0 ? "▲" : "▼"} ${Math.abs(d)}</b>` : "";
    function meter(v) {
      return v == null ? '<span class="rc-bar rc-bar-none"></span>' : `<span class="rc-bar" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${v}%"></i><u style="left:${Math.min(97, Math.max(3, v))}%"></u></span>`;
    }
    function row(id, big) {
      let c = byId.get(id), m = view.meters.get(id), name = c?.n || m?.name || id, v = m?.v ?? null;
      return `<button class="rc-row ${big ? "big" : ""} ${v == null ? "unmet" : ""} ${v === 100 ? "full" : ""}" data-person="${esc(id)}" style="--c:${c?.c || "#c9b8d8"}">
    ${face(id, name)}
    <span class="rc-rowtext"><span class="rc-line"><span class="rc-name">${esc(name)}</span>${delta(m?.d)}<span class="rc-num">${v ?? "?"}</span></span>
    ${meter(v)}<span class="rc-stage">${v == null ? "Not met yet" : stage(v)}</span></span></button>`;
    }
    var CAMPUS_IN_CITY = { x: 690, y: 415 };
    function spotOf(place2, map) {
      return place2 ? place2.m === map ? place2 : map === "city" && place2.m === "campus" ? CAMPUS_IN_CITY : map === "city" && place2.m === "coast" ? { x: 1965, y: 672 } : null : null;
    }
    function pinCss(p, map) {
      return `left:${(p.x / MAPS[map].w * 100).toFixed(2)}%;top:${(p.y / MAPS[map].h * 100).toFixed(2)}%`;
    }
    function route(map) {
      let t = view.transit, a = t && spotOf(t.from, map), b = t && spotOf(t.to, map);
      return !a || !b || a.x === b.x && a.y === b.y ? null : { a, b, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }
    var routeSvg = (r, map) => `<svg class="rc-route" viewBox="0 0 ${MAPS[map].w} ${MAPS[map].h}" preserveAspectRatio="none"><line x1="${r.a.x}" y1="${r.a.y}" x2="${r.b.x}" y2="${r.b.y}"/></svg><i class="rc-end" style="${pinCss(r.a, map)}"></i><i class="rc-end" style="${pinCss(r.b, map)}"></i>`;
    function homeMap() {
      let t = view.transit;
      return t && t.from && t.to ? t.from.m === t.to.m ? t.from.m : "city" : view.place?.m || "city";
    }
    function miniMap() {
      let map = homeMap(), r = route(map), p = r || spotOf(view.place, map), M = MAPS[map], z = 3.2, px = p ? p.x / M.w : 0.5, py = p ? p.y / M.h : 0.5, left = Math.min(0, Math.max(100 - z * 100 * 1, 50 - px * z * 100)), hPct = z * 100 * (M.h / M.w), top = Math.min(0, Math.max(100 - hPct, 50 - py * hPct));
      return `<button class="rc-mini ${view.light}" data-act="map" title="Open the map" aria-label="Open the map">
    <span class="rc-mini-in" style="width:${z * 100}%;height:${hPct}%;left:${left}%;top:${top}%"><img src="${MAP_PIC(map, !0)}" alt="" draggable="false">${r ? routeSvg(r, map) : ""}${p ? `<i class="rc-dot" style="${pinCss(p, map)}"></i>` : ""}</span></button>`;
    }
    var KEY_PINS = /* @__PURE__ */ new Set(["dojo", "suoumanor", "grandparents", "bigpark", "aquarium", "amusement", "hospital", "station", "river", "kuzeapt", "kujouhome", "mall", "gate", "grounds", "auditorium", "gym", "courtyard", "rooftop", "cafeteria", "council", "c1b", "cottage", "beach", "shrinefest", "shrine", "localtrain", "villa"]), ROMAN = ["0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"], arcName = (h) => h?.arc == null ? "" : h.arc === 95 ? "Interlude 9.5" : `Arc ${ROMAN[h.arc] || h.arc}`;
    function hero() {
      let h = view.head, p = view.place, pics = picturesFor(p, view.light), key = `${p?.id}|${view.light}|${view.headAt}`;
      key !== picFor && (picFor = key, picAt = 0), pics.length && (picAt = (picAt + pics.length) % pics.length);
      let pic = pics[picAt], hasMatch = pics.some((x) => x.t === view.light), tint = pic && pic.t !== view.light && !hasMatch && view.light === "n" ? "dim" : "", fresh = pic?.f !== shownPic;
      shownPic = pic?.f;
      let parts = String(h?.place || "").replace(/^\[|\]$/g, "").split(/\s*(?:->|→)\s*/), title = view.transit ? `On the way to ${view.transit.toText}` : parts[parts.length - 1] || p?.n || "Somewhere in Roshidere city", crumb = view.transit ? `from ${view.transit.fromText}` : parts.slice(0, -1).join(" › ");
      return `<div class="rc-hero">
    ${pic ? `<img class="rc-pic ${tint} ${fresh ? "new" : ""}" src="${PLACE_PIC(pic.f)}" alt="${esc(p.n)}" draggable="false">` : `<img class="rc-pic" src="${MAP_PIC("city", !0)}" alt="City map" draggable="false">`}
    <div class="rc-shade"></div>
    <div class="rc-top" data-drag><span class="rc-chip">${esc(h?.date?.split("—")[0].trim() || "Waiting for the first scene")}${h?.period ? ` · ${esc(h.period)}` : ""}</span>
      <span class="rc-btns"><button data-act="fold" title="Fold" aria-label="Fold">–</button><button data-act="settings" title="Settings" aria-label="Settings">⚙</button><button data-act="close" title="Close" aria-label="Close">×</button></span></div>
    ${pics.length > 1 ? `<button class="rc-nav l" data-act="prev" aria-label="Previous picture">‹</button><button class="rc-nav r" data-act="next" aria-label="Next picture">›</button><span class="rc-count">${picAt + 1}/${pics.length}</span>` : ""}
    <div class="rc-where"><div class="rc-title">${esc(title)}</div><div class="rc-crumb">${esc(crumb)}${arcName(h) ? `${crumb ? " · " : ""}${arcName(h)}` : ""}</div></div>
    ${miniMap()}</div>`;
    }
    function people() {
      let inScene = view.scene.filter((id) => id !== view.player), tracked = new Set(view.order), here = inScene.filter((id) => tracked.has(id)), strangers = (view.head?.cast || []).filter((c) => !(c.id && (tracked.has(c.id) || c.id === view.player))), rest = view.order.filter((id) => !here.includes(id) && id !== view.player);
      S.unmet || (rest = rest.filter((id) => view.meters.get(id)?.v != null)), S.sort === "high" && (rest = [...rest].sort((a, b) => (view.meters.get(b)?.v ?? -1) - (view.meters.get(a)?.v ?? -1)));
      let others = CAST.filter((c) => !tracked.has(c.id) && c.id !== view.player && !(view.head?.cast || []).some((x) => x.id === c.id)), chip = (id, name) => `<button class="rc-person" ${id ? `data-person="${id}"` : "disabled"}>${face(id, name)}<span>${esc(byId.get(id)?.n || name)}</span></button>`, none = !view.order.length;
      return `
    ${viewAt != null ? '<button class="rc-back" data-act="now">You are looking at an earlier scene. Back to now</button>' : ""}
    <h4>In this scene</h4>
    ${here.map((id) => row(id, !0)).join("") || `<p class="rc-empty">${none ? "The meters appear here after the first reply that carries a hearts line." : "Nobody with a romance meter is here right now."}</p>`}
    ${strangers.length ? `<div class="rc-people">${strangers.map((c) => chip(c.id, c.name)).join("")}</div>` : ""}
    ${none ? "" : `<h4>Everyone else <span>${rest.length}</span></h4><div class="rc-grid">${rest.map((id) => row(id)).join("")}</div>`}
    <details class="rc-others" ${S.others ? "open" : ""}><summary>No meter <span>${others.length}</span></summary><div class="rc-people">${others.map((c) => chip(c.id, c.n)).join("")}</div></details>`;
    }
    function chart(log) {
      let pts = log.slice(-24);
      if (pts.length < 2) return '<p class="rc-empty">The line starts once the number has moved.</p>';
      let W = 300, H = 74, lo = Math.max(0, Math.min(...pts.map((p) => p.v)) - 4), hi = Math.min(100, Math.max(...pts.map((p) => p.v)) + 4), xy = pts.map((p, i) => [8 + i * (W - 16) / (pts.length - 1), H - 8 - (p.v - lo) / (hi - lo || 1) * (H - 16)]), line = xy.map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
      return `<svg class="rc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Meter from ${pts[0].v} to ${pts[pts.length - 1].v}"><polygon points="8,${H} ${line} ${W - 8},${H}"/><polyline points="${line}"/>${xy.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i === xy.length - 1 ? 4 : 2.2}"><title>${esc(pts[i].day)}: ${pts[i].v}</title></circle>`).join("")}</svg>`;
    }
    var arcsText = (a) => {
      let runs = [];
      for (let n of a) {
        let l = runs[runs.length - 1];
        l && l[1] === n - 1 ? l[1] = n : runs.push([n, n]);
      }
      let one = (n) => n === 95 ? "Interlude 9.5" : ROMAN[n] || n;
      return (a[0] === 95 ? "" : a.length > 1 ? "Arcs " : "Arc ") + runs.map(([x, y]) => x === y ? one(x) : `${one(x)}–${one(y)}`).join(", ");
    };
    function wardrobe(id) {
      let all = OUTFITS[id];
      if (!all) return "";
      let arc = view.head?.arc, line = (o, now2) => {
        let look = o.a.length ? chooseLook(id, { arc: now2 ? arc : o.a[0], date: "", chrono: "", threads: "", event: "", place: "" }, null, S.pages) : null;
        return `<li class="${now2 ? "now" : ""}">${look ? face(id, "", "", look) : ""}<span><b>${o.a.length ? esc(arcsText(o.a)) : "Any time"}</b>${esc(o.t)}</span></li>`;
      }, now = arc == null ? [] : all.filter((o) => o.a.includes(arc)), rest = all.filter((o) => !now.includes(o));
      return `<h4>Outfits by arc</h4>${now.length ? `<ul class="rc-wear">${now.map((o) => line(o, !0)).join("")}</ul>` : ""}
    ${rest.length ? `<details class="rc-others" data-keep="wear" ${S.wear ? "open" : ""}><summary>${now.length ? "Other arcs" : "All arcs"} <span>${rest.length}</span></summary><ul class="rc-wear">${rest.map((o) => line(o)).join("")}</ul></details>` : ""}`;
    }
    function sheet(id) {
      let c = byId.get(id), m = view.meters.get(id), list = LOOKS[id] || [], auto = chooseLook(id, view.head, view.place, S.pages), now = lookOf(id), pinned = !!S.pins[chatId()]?.[id], moves = (m?.log || []).slice(-6).reverse(), before = (i) => {
        let l = m.log, k = l.indexOf(moves[i]);
        return k > 0 ? l[k - 1].v : null;
      };
      return `<div class="rc-sheet" style="--c:${c?.c || "#c9b8d8"}"><button class="rc-back" data-act="people">‹ Everyone</button>
    <div class="rc-big">${face(id, m?.name || id, "xl")}${list.length > 1 ? '<button class="rc-nav l" data-act="look-prev" aria-label="Previous look">‹</button><button class="rc-nav r" data-act="look-next" aria-label="Next look">›</button>' : ""}</div>
    <div class="rc-title">${esc(c?.f || m?.name || id)}</div>
    <div class="rc-crumb">${list.length ? `${esc(now.l)}${pinned ? " · pinned" : now === auto ? " · picked for this arc and scene" : ""}` : "No official or fan art found yet"}</div>
    ${pinned ? '<button class="rc-link" data-act="unpin">Let the story choose again</button>' : ""}
    ${m ? `<div class="rc-sheetmeter"><span class="rc-line"><span class="rc-name">${m.v == null ? "Not met yet" : stage(m.v)}</span>${delta(m.d)}<span class="rc-num">${m.v ?? "?"}</span></span>${meter(m.v)}</div>
      ${m.v == null ? "" : `<h4>How it moved</h4>${chart(m.log)}<ul class="rc-moves">${moves.map((e, i) => {
        let b = before(i);
        return `<li><button data-goto="${e.i}"><span>${esc(e.day.split("|")[0] || `Message ${e.i}`)}</span><b>${b == null ? `starts at ${e.v}` : `${b} → ${e.v}`}</b></button></li>`;
      }).join("")}</ul>`}` : '<p class="rc-empty">The card keeps no romance meter for this person.</p>'}${wardrobe(id)}</div>`;
    }
    function settings() {
      let box = (k, label, hint) => `<label><input type="checkbox" data-set="${k}" ${S[k] ? "checked" : ""}><span>${label}<small>${hint}</small></span></label>`, line = view.head?.place || "";
      return `<div class="rc-settings"><button class="rc-back" data-act="people">‹ Back</button>
    ${box("hideRoster", "Keep the full roster out of the chat", "Replies show only the bars of people in the scene. Everyone stays here.")}
    ${box("strip", "Small scene strip above replies", "Place picture and faces. Tap one to look back at that scene.")}
    ${box("unmet", "List people you have not met", "They show a question mark.")}
    ${box("pages", "Use black and white novel pages", "They match each volume best. Turn off to choose colour art only.")}
    <label class="rc-sel"><span>Order of everyone else</span><select data-set="sort"><option value="card" ${S.sort === "card" ? "selected" : ""}>As the card lists them</option><option value="high" ${S.sort === "high" ? "selected" : ""}>Highest first</option></select></label>
    ${line ? `<h4>Wrong place?</h4><p class="rc-empty">The header says “${esc(line)}”. Pick what it should show from now on.</p>
      <select data-act-place><option value="">${view.fixed ? "Choose automatically" : `Automatic (${esc(view.place?.n || "nothing found")})`}</option>${PLACES.map((p) => `<option value="${p.id}" ${view.fixed && view.place === p ? "selected" : ""}>${esc(p.n)}</option>`).join("")}</select>` : ""}
    <h4>Meters</h4><button class="rc-link" data-act="copy" ${view.order.length ? "" : "disabled"}>Copy everyone's numbers</button><p class="rc-empty">Copies one [HEARTS] line you can paste into a new chat.</p>
    <button class="rc-link" data-act="resetpos">Put the panel back in the corner</button></div>`;
    }
    var cardWin, mapWin, grow = (el, size) => {
      size?.w ? el.style.setProperty("--hero", `${Math.round(Math.max(120, Math.min(Math.max(198, size.w * 0.52), (size.h || innerHeight) * 0.5)))}px`) : el.style.removeProperty("--hero");
    }, place = () => cardWin?.place();
    function draw() {
      if (!card) return;
      if (__B.root.classList.toggle("rc-hide-roster", !!S.hideRoster), !S.open) {
        card.hidden = !0;
        return;
      }
      if (viewAt != null && viewAt >= (ctx()?.chat?.length || 0) && (viewAt = null), view = compute(viewAt ?? void 0), card.hidden = !ours(), card.hidden) return;
      let scroll = card.querySelector(".rc-body")?.scrollTop || 0, mode = person || panel;
      if (card.className = `rc-card ${S.fold ? "folded" : ""}`, S.fold) {
        let here = view.scene.filter((id) => id !== view.player && view.meters.has(id)).slice(0, 4), pic = picturesFor(view.place, view.light)[0];
        card.innerHTML = `<div class="rc-pill" data-drag>${pic ? `<img src="${PLACE_PIC(pic.f)}" alt="" draggable="false">` : ""}<span class="rc-pilltext">${esc(view.place?.n || "Roshidere Companion")}</span>${here.map((id) => `<span class="rc-mini-m" style="--c:${byId.get(id)?.c}">${face(id)}<b>${view.meters.get(id).v ?? "?"}</b></span>`).join("")}<button data-act="fold" title="Open" aria-label="Open the panel">+</button></div>`;
      } else {
        card.innerHTML = `${hero()}<div class="rc-body">${person ? sheet(person) : panel === "settings" ? settings() : people()}</div>`;
        let body = card.querySelector(".rc-body");
        mode === draw.mode && (body.scrollTop = scroll);
      }
      draw.mode = mode, place();
    }
    var queued = !1;
    function refresh() {
      queued || (queued = !0, setTimeout(() => {
        queued = !1;
        try {
          draw(), decorate(), mapBox && drawMap();
        } catch (e) {
          console.error("[Roshidere Companion]", e);
        }
      }, 60));
    }
    var messagesShown = () => ctx()?.lumi?.slots() || [...document.querySelectorAll("#chat .mes")].map((el) => {
      let box = el.querySelector(".mes_text");
      return { i: Number(el.getAttribute("mesid")), box, get node() {
        return el.querySelector(".rc-strip");
      }, put(n) {
        el.querySelector(".rc-strip")?.remove(), n && box.before(n);
      } };
    });
    function decorate() {
      let chat = ctx()?.chat || [];
      for (let at of messagesShown()) {
        let { i, box } = at, m = chat[i];
        if (!m || box === null) continue;
        if (box && /\[HEARTS\]/.test(box.textContent) && !box.querySelector(".rc-raw")) {
          let walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT), hits = [];
          for (; walk.nextNode(); ) /^\s*\[HEARTS\]\s*♥/.test(walk.currentNode.data) && !walk.currentNode.parentElement.closest("[data-rosh-hud],pre,details,textarea") && hits.push(walk.currentNode);
          for (let n of hits) {
            let s = document.createElement("span");
            s.className = "rc-raw", n.replaceWith(s), s.append(n);
          }
        }
        let old = at.node, info = S.strip && !m.is_user && ours() ? readMessage(m.mes) : null;
        if (!info?.hasHeader || !info.place) {
          old && at.put(null);
          continue;
        }
        let key = JSON.stringify([info.place, info.period, info.arc, info.cast.map((c) => c.id), S.pins[chatId()], S.places[info.place], S.pages]);
        if (old?.dataset.key === key) continue;
        let spot = S.places[info.place] ? { place: placeById.get(S.places[info.place]) } : readPlace(info.place), pic = picturesFor(spot.place, lightOf(info.period))[0], strip = document.createElement("button");
        strip.className = "rc-strip", strip.dataset.key = key, strip.dataset.at = i, strip.title = "Look at this scene in the companion";
        let v = { head: info, place: spot.place }, faces = [.../* @__PURE__ */ new Set([...info.scene, ...info.cast.map((c) => c.id)])].filter((id) => id && id !== info.player).slice(0, 6);
        strip.innerHTML = `${pic ? `<img src="${PLACE_PIC(pic.f)}" alt="" loading="lazy">` : ""}<span>${esc(spot.place?.n || info.place)}</span><span class="rc-faces">${faces.map((id) => face(id, "", "", lookOf(id, v))).join("")}</span>`, at.put(strip);
      }
    }
    var mapAt = "city", mapPick = null, zoom = { k: 1, x: 0, y: 0 };
    function openMap() {
      mapAt = homeMap(), mapPick = null, zoom = { k: 1, x: 0, y: 0 }, mapBox = document.createElement("div"), mapBox.className = "rc-overlay", mapBox.setAttribute("role", "dialog"), mapBox.setAttribute("aria-label", "Map"), __B.root.append(mapBox), mapBox.addEventListener("click", onMapClick), mapBox.addEventListener("wheel", onWheel, { passive: !1 }), mapBox.addEventListener("pointerdown", onPan), mapWin = makeWindow({ host: mapBox, el: () => mapBox?.querySelector(".rc-mapcard"), drag: ".rc-maphead", min: [320, 300], get: () => S.map, set: (g, done) => {
        S.map = g, done && save();
      }, off: () => innerWidth <= 700, changed: () => applyZoom() }), __B.onDocument("keydown", onKey, !0), drawMap();
    }
    function closeMap() {
      mapBox?.remove(), mapBox = mapWin = null, __B.offDocument("keydown", onKey, !0);
    }
    var onKey = (e) => {
      e.key === "Escape" && (e.stopPropagation(), closeMap());
    };
    function drawMap() {
      let M = MAPS[mapAt], r = route(mapAt), here = r || spotOf(view.place, mapAt), spots = /* @__PURE__ */ new Map();
      for (let p of PLACES) if (p.m === mapAt && p.id !== "city" && p.id !== "train") {
        let k = `${p.x},${p.y}`;
        spots.has(k) || spots.set(k, []), spots.get(k).push(p);
      }
      let pin = ([k, ps]) => {
        let now = !view.transit && ps.includes(view.place);
        return `<button class="rc-pin ${ps.some((p) => KEY_PINS.has(p.id)) ? "key" : ""} ${now ? "now" : ""} ${ps.some((p) => p.id === mapPick) ? "on" : ""}" data-pin="${(now ? view.place : ps[0]).id}" style="${pinCss(ps[0], mapAt)}"><i></i><span>${esc(ps[0].n)}</span></button>`;
      }, sel = placeById.get(mapPick) || (view.place?.m === mapAt ? view.place : null), pics = sel ? picturesFor(sel, view.light) : [], same = sel ? PLACES.filter((p) => p.m === sel.m && p.x === sel.x && p.y === sel.y) : [], where = view.transit ? `On the way: ${view.transit.fromText} → ${view.transit.toText}` : view.head?.place ? `You are here: ${view.head.place}` : "No scene yet";
      mapBox.innerHTML = `<div class="rc-mapcard"><div class="rc-maphead"><div class="rc-tabs">${Object.entries(MAPS).map(([id, m]) => `<button data-map="${id}" class="${id === mapAt ? "on" : ""}">${m.n}</button>`).join("")}</div><button class="rc-x" data-act="closemap" aria-label="Close map">×</button></div>
    <div class="rc-stagebox"><div class="rc-stagein" style="aspect-ratio:${M.w}/${M.h}"><img class="${view.light}" src="${MAP_PIC(mapAt)}" alt="${esc(M.n)} map" draggable="false">${r ? routeSvg(r, mapAt) : ""}${[...spots].map(pin).join("")}${mapAt === "city" ? `<button class="rc-pin key" data-map="campus" style="${pinCss(CAMPUS_IN_CITY, "city")}"><i></i><span>Seirei Academy</span></button>` : ""}${here ? `<i class="rc-dot big" style="${pinCss(here, mapAt)}"></i>` : ""}</div>
      <div class="rc-zoom"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button data-z="me" aria-label="Zoom to me" title="Zoom to me">◎</button></div></div>
    <div class="rc-mapfoot">${sel ? `<div class="rc-gal">${pics.map((p) => `<img src="${PLACE_PIC(p.f)}" alt="${esc(sel.n)}" loading="lazy">`).join("")}</div><div><b>${esc(sel.n)}</b>${same.length > 1 ? `<div class="rc-same">${same.map((p) => `<button data-pin="${p.id}" class="${p === sel ? "on" : ""}">${esc(p.n)}</button>`).join("")}</div>` : ""}</div>` : ""}<p>${esc(where)}</p></div></div>`, mapWin?.place(), applyZoom();
    }
    function applyZoom() {
      let el = mapBox?.querySelector(".rc-stagein");
      if (!el) return;
      let W = el.offsetWidth, H = el.offsetHeight;
      zoom.k = Math.min(6, Math.max(1, zoom.k));
      let box = el.parentElement;
      zoom.x = Math.min(0, Math.max(Math.min(W, box.clientWidth) - W * zoom.k, zoom.x)), zoom.y = Math.min(0, Math.max(Math.min(H, box.clientHeight) - H * zoom.k, zoom.y)), el.style.transform = `translate(${zoom.x}px,${zoom.y}px) scale(${zoom.k})`, el.style.setProperty("--k", zoom.k), el.classList.toggle("near", zoom.k > 1.7);
    }
    function zoomAt(k, cx, cy) {
      let n = Math.min(6, Math.max(1, k));
      zoom.x = cx - (cx - zoom.x) * n / zoom.k, zoom.y = cy - (cy - zoom.y) * n / zoom.k, zoom.k = n, applyZoom();
    }
    function onWheel(e) {
      let box = e.target.closest?.(".rc-stagebox");
      if (!box) return;
      e.preventDefault();
      let b = box.getBoundingClientRect();
      zoomAt(zoom.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX - b.left, e.clientY - b.top);
    }
    var fingers = /* @__PURE__ */ new Map(), panned = !1;
    function onPan(e) {
      let box = e.target.closest(".rc-stagebox");
      if (!box || e.target.closest(".rc-zoom")) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY }), panned = !1;
      let move = (ev) => {
        let was = fingers.get(ev.pointerId);
        if (was) {
          if (fingers.size === 2) {
            let other = [...fingers].find(([id]) => id !== ev.pointerId)[1], b = box.getBoundingClientRect(), d0 = Math.hypot(was.x - other.x, was.y - other.y), d1 = Math.hypot(ev.clientX - other.x, ev.clientY - other.y);
            zoomAt(zoom.k * d1 / (d0 || 1), (ev.clientX + other.x) / 2 - b.left, (ev.clientY + other.y) / 2 - b.top), panned = !0;
          } else {
            let dx = ev.clientX - was.x, dy = ev.clientY - was.y;
            if (!panned && Math.hypot(dx, dy) < 5) return;
            panned = !0, zoom.x += dx, zoom.y += dy, applyZoom();
          }
          fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
        }
      }, up = (ev) => {
        ev.pointerId === e.pointerId && (fingers.delete(ev.pointerId), (0, __B.offWindow)("pointermove", move), (0, __B.offWindow)("pointerup", up), (0, __B.offWindow)("pointercancel", up));
      };
      (0, __B.onWindow)("pointermove", move), (0, __B.onWindow)("pointerup", up), (0, __B.onWindow)("pointercancel", up);
    }
    function onMapClick(e) {
      if (e.target === mapBox || e.target.closest('[data-act="closemap"]')) return closeMap();
      if (panned) {
        panned = !1;
        return;
      }
      let tab = e.target.closest("[data-map]"), p = e.target.closest("[data-pin]"), z = e.target.closest("[data-z]");
      if (tab)
        mapAt = tab.dataset.map, mapPick = null, zoom = { k: 1, x: 0, y: 0 }, drawMap();
      else if (p)
        mapPick = p.dataset.pin, drawMap();
      else if (z) {
        let el = mapBox.querySelector(".rc-stagein"), W = el.offsetWidth, H = el.offsetHeight;
        if (z.dataset.z === "me") {
          !spotOf(view.place, mapAt) && !route(mapAt) && (mapAt = homeMap(), mapPick = null, drawMap());
          let s = route(mapAt) || spotOf(view.place, mapAt), M = MAPS[mapAt], st = mapBox.querySelector(".rc-stagein");
          s && (zoom.k = 3, zoom.x = st.offsetWidth / 2 - s.x / M.w * st.offsetWidth * 3, zoom.y = st.offsetHeight / 2 - s.y / M.h * st.offsetHeight * 3, applyZoom());
        } else zoomAt(zoom.k * (z.dataset.z === "in" ? 1.5 : 1 / 1.5), W / 2, H / 2);
      }
    }
    function stepLook(by) {
      let list = LOOKS[person], at = list.indexOf(lookOf(person)), id = chatId();
      S.pins[id] = { ...S.pins[id], [person]: list[(at + by + list.length) % list.length].id }, save(), refresh(), draw();
    }
    var actions = {
      fold() {
        S.fold = !S.fold, save();
      },
      close() {
        S.open = !1, save();
      },
      settings() {
        person = null, panel = panel === "settings" ? "scene" : "settings";
      },
      people() {
        person = null, panel = "scene";
      },
      now() {
        viewAt = null;
      },
      prev() {
        picAt--;
      },
      next() {
        picAt++;
      },
      map() {
        openMap();
      },
      "look-prev"() {
        stepLook(-1);
      },
      "look-next"() {
        stepLook(1);
      },
      unpin() {
        let p = S.pins[chatId()];
        delete p[person], Object.keys(p).length || delete S.pins[chatId()], save(), refresh();
      },
      resetpos() {
        S.pos = S.map = null, save();
      }
    };
    async function copyHearts(btn) {
      let text = heartsLine(view), ok = !0;
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        let t = document.createElement("textarea");
        t.value = text, __B.root.append(t), t.select(), ok = document.execCommand("copy"), t.remove();
      }
      btn.textContent = ok ? "Copied" : "Could not copy";
    }
    function onCardClick(e) {
      let act = e.target.closest("[data-act]"), who = e.target.closest("[data-person]"), go = e.target.closest("[data-goto]");
      if (act?.dataset.act === "copy") return void copyHearts(act);
      if (act) actions[act.dataset.act]?.();
      else if (go) {
        let mes = document.querySelector(`#chat .mes[mesid="${go.dataset.goto}"]`);
        ctx()?.lumi?.scrollTo(Number(go.dataset.goto)) || (mes ? mes.scrollIntoView({ block: "center" }) : (viewAt = Number(go.dataset.goto), person = null));
      } else if (who)
        person = who.dataset.person, panel = "scene";
      else return;
      draw();
    }
    function onCardChange(e) {
      let k = e.target.dataset.set;
      if (k)
        S[k] = e.target.type === "checkbox" ? e.target.checked : e.target.value, save();
      else if (e.target.matches("[data-act-place]")) {
        let line = view.head.place;
        e.target.value ? S.places[line] = e.target.value : delete S.places[line], save();
      }
      refresh();
    }
    function toggle() {
      S.open = !S.open, S.open && (S.fold = !1), save(), draw();
    }
    function menuItem(icon, label, fn) {
      if (ctx()?.lumi) {
        ctx().lumi.menu(label, fn);
        return;
      }
      let menu = document.getElementById("extensionsMenu");
      if (!menu) return;
      let el = document.createElement("div");
      el.className = "list-group-item flex-container flexGap5 interactable", el.tabIndex = 0, el.innerHTML = `<div class="fa-solid ${icon} extensionsMenuExtensionButton"></div><span>${label}</span>`, el.addEventListener("click", fn), menu.append(el);
    }
    function start(c) {
      localStorage.getItem(KEY) == null && innerWidth < 700 && (S.fold = !0), card = document.createElement("div"), card.id = "roshidere-companion", __B.root.append(card), card.addEventListener("click", onCardClick), card.addEventListener("change", onCardChange), cardWin = makeWindow({ host: card, el: () => card, drag: ".rc-hero, [data-drag]", get: () => S.pos, set: (g, done) => {
        S.pos = g, done && save();
      }, small: () => S.fold, changed: grow }), card.addEventListener("toggle", (e) => {
        let k = e.target.dataset?.keep || "others";
        e.target.matches(".rc-others") && S[k] !== e.target.open && (S[k] = e.target.open, save());
      }, !0), __B.onDocument("click", (e) => {
        let s = e.target.closest?.(".rc-strip");
        if (!s) return;
        let at = Number(s.dataset.at), chat = ctx()?.chat || [];
        viewAt = readChat(chat).headAt === at ? null : at, person = null, panel = "scene", S.open = !0, S.fold = !1, save(), draw();
      }), (0, __B.onWindow)("resize", () => {
        place(), mapWin?.place(), applyZoom();
      }), menuItem("fa-heart", "Roshidere Companion", toggle), menuItem("fa-map-location-dot", "Roshidere map", () => {
        view = compute(), mapBox || openMap();
      });
      let E = c.eventTypes || c.event_types || {}, fresh = () => {
        viewAt = null, refresh();
      };
      for (let n of ["CHARACTER_MESSAGE_RENDERED", "USER_MESSAGE_RENDERED", "MESSAGE_SWIPED", "MESSAGE_DELETED"]) E[n] && c.eventSource.on(E[n], fresh);
      for (let n of ["MESSAGE_EDITED", "MESSAGE_UPDATED", "MORE_MESSAGES_LOADED"]) E[n] && c.eventSource.on(E[n], refresh);
      E.CHAT_CHANGED && c.eventSource.on(E.CHAT_CHANGED, () => {
        person = null, panel = "scene", fresh();
      }), refresh();
    }
    (function boot(n = 0) {
      let c = ctx();
      c?.eventSource && __B.root ? start(c) : n < 240 && setTimeout(() => boot(n + 1), 250);
    })();
  })();
}

// shared/bridge.js
var EV = {
  APP_INITIALIZED: "app_initialized",
  APP_READY: "app_ready",
  CHAT_CHANGED: "chat_id_changed",
  MESSAGE_SENT: "message_sent",
  MESSAGE_RECEIVED: "message_received",
  USER_MESSAGE_RENDERED: "user_message_rendered",
  CHARACTER_MESSAGE_RENDERED: "character_message_rendered",
  MESSAGE_SWIPED: "message_swiped",
  MESSAGE_DELETED: "message_deleted",
  MESSAGE_EDITED: "message_edited",
  MESSAGE_UPDATED: "message_updated",
  MORE_MESSAGES_LOADED: "more_messages_loaded",
  GENERATION_STARTED: "generation_started",
  GENERATION_AFTER_COMMANDS: "generation_after_commands",
  GENERATION_ENDED: "generation_ended",
  GENERATION_STOPPED: "generation_stopped",
  MESSAGE_SWIPE_DELETED: "message_swipe_deleted",
  WORLD_INFO_ACTIVATED: "world_info_activated",
  WORLDINFO_ENTRIES_LOADED: "worldinfo_entries_loaded",
  CONNECTION_PROFILE_LOADED: "connection_profile_loaded",
  SETTINGS_UPDATED: "settings_updated"
}, PAGE = 200;
function createBridge(L, opt) {
  let dead = !1, undo = [], log = (...a) => console.warn(`[${opt.name}]`, ...a), root = document.documentElement, hooks = /* @__PURE__ */ new Set(), listen = (target) => (type2, fn, o) => {
    target.addEventListener(type2, fn, o), o?.once || hooks.add({ target, type: type2, fn, o });
  }, unlisten = (target) => (type2, fn, o) => {
    target.removeEventListener(type2, fn, o);
    for (let h of hooks) if (h.target === target && h.type === type2 && h.fn === fn) {
      hooks.delete(h);
      break;
    }
  }, every = (fn, ms) => {
    let t = setInterval(fn, ms);
    return undo.push(() => clearInterval(t)), t;
  }, heard = /* @__PURE__ */ new Map(), eventSource = {
    on(e, f) {
      return e && f && (heard.has(e) || heard.set(e, /* @__PURE__ */ new Set()), heard.get(e).add(f)), this;
    },
    once(e, f) {
      let g = (...a) => (this.off(e, g), f(...a));
      return this.on(e, g);
    },
    off(e, f) {
      return heard.get(e)?.delete(f), this;
    },
    removeListener(e, f) {
      return this.off(e, f);
    },
    makeFirst(e, f) {
      let s = heard.get(e);
      return heard.set(e, /* @__PURE__ */ new Set([f, ...s || []])), this;
    },
    makeLast(e, f) {
      return this.off(e, f), this.on(e, f);
    },
    async emit(e, ...a) {
      if (!dead)
        for (let f of [...heard.get(e) || []])
          try {
            await f(...a);
          } catch (x) {
            log(e, x);
          }
    }
  }, chatId = null, charId = null, charName = "", rows = [], chat = [], index = /* @__PURE__ */ new Map(), loading = 0, shown = (m) => {
    let s = Array.isArray(m.swipes) && m.swipes[m.swipe_id];
    return typeof s == "string" && !m.content ? s : String(m.content ?? "");
  }, conv = (m, old) => Object.assign(old || {}, {
    id: m.id,
    mes: shown(m),
    name: m.name,
    is_user: !!m.is_user,
    is_system: !!m.extra?.hidden || m.extra?.spindle_role === "system",
    send_date: m.send_date,
    swipe_id: m.swipe_id || 0,
    swipes: (m.swipes || []).map((x, i) => i === (m.swipe_id || 0) ? shown(m) : x ?? ""),
    extra: old?.extra || {}
  }), byOrder = (a, b) => a.index_in_chat - b.index_in_chat, fresh = null;
  function rebuild() {
    let was = new Map(chat.map((m) => [m.id, m])), saved = meta.lumi_rows || {};
    rows.sort(byOrder), chat.length = 0, index = /* @__PURE__ */ new Map();
    let empty = rows.at(-1);
    for (let r of rows) {
      if (r === empty && !r.is_user && (r.swipes?.length || 0) < 2 && !String(shown(r) || "").trim()) continue;
      let old = was.get(r.id);
      !old && fresh && !r.is_user && shown(r) === fresh.mes && (old = fresh, fresh = null, setTimeout(saveMarks, 0)), index.set(r.id, chat.length), chat.push(conv(r, old || (saved[r.id] ? { ...saved[r.id] } : null)));
    }
  }
  let OWN = /* @__PURE__ */ new Set(["id", "mes", "name", "is_user", "is_system", "send_date", "swipe_id", "swipes", "extra", "swipe_info"]);
  function saveMarks() {
    let all = {};
    for (let m of chat) {
      if (!m.id) continue;
      let o = Object.fromEntries(Object.entries(m).filter(([k]) => !OWN.has(k)));
      Object.keys(o).length && (all[m.id] = o);
    }
    return !Object.keys(all).length && !meta.lumi_rows ? Promise.resolve() : (meta.lumi_rows = all, saveMeta());
  }
  let lastUser = null, lastReply = "", mark = (m) => `${m.id}|${m.swipe_id}|${m.mes.length}`, quiet = () => {
    let u = [...chat].reverse().find((m) => m.is_user), r = chat[chat.length - 1];
    lastUser = u?.id || null, lastReply = r && !r.is_user ? mark(r) : "";
  };
  async function announce(done) {
    let i = chat.length - 1, m = chat[i];
    m && (m.is_user && m.id !== lastUser && (lastUser = m.id, await eventSource.emit(EV.MESSAGE_SENT, i)), done && !m.is_user && mark(m) !== lastReply && (lastReply = mark(m), await eventSource.emit(EV.MESSAGE_RECEIVED, i, "normal")));
  }
  function merge(list, whole) {
    if (!list?.length) return;
    let have = new Map(rows.map((r) => [r.id, r]));
    for (let m of list) {
      if (m.chat_id && m.chat_id !== chatId) continue;
      let o = have.get(m.id);
      o && (o.revision || 0) > (m.revision || 0) || have.set(m.id, m);
    }
    if (rows = [...have.values()], whole) {
      let ids = new Set(list.map((m) => m.id)), from = Math.min(...list.map((m) => m.index_in_chat));
      rows = rows.filter((r) => r.index_in_chat < from || ids.has(r.id));
    }
  }
  let recent = () => {
    try {
      return L.messages.getRecent(PAGE) || [];
    } catch {
      return [];
    }
  };
  function fromStore() {
    let r = recent();
    if (r.length && r[0].chat_id === chatId) merge(r, !0);
    else if (!r.length && !loading)
      try {
        L.messages.listMessageIds().length || (rows = []);
      } catch {
      }
    rebuild();
  }
  async function loadAll(id) {
    loading++;
    try {
      let page = await L.chats.getMessages(id, { limit: PAGE, tail: !0 }), list = page.data || [];
      for (; list.length && list.length < (page.total || 0) && id === chatId; ) {
        let first = [...list].sort(byOrder)[0], r = await fetch(`/api/v1/chats/${encodeURIComponent(id)}/messages?limit=1000&beforeIndex=${first.index_in_chat}&beforeId=${encodeURIComponent(first.id)}`, { credentials: "same-origin" });
        if (!r.ok) break;
        let more2 = (await r.json()).data || [];
        if (!more2.length) break;
        list = [...more2, ...list];
      }
      if (id !== chatId || dead) return;
      rows = list, fromStore();
    } catch (e) {
      log("Could not read the older messages", e), id === chatId && fromStore();
    } finally {
      loading--;
    }
  }
  let asked = /* @__PURE__ */ new Map(), nr = 0, talks = !!opt.backend, send = (m) => {
    try {
      L.sendToBackend(m);
    } catch (e) {
      log(e);
    }
  }, ask = (m, ms = 6e3) => new Promise((ok, no) => {
    let id = `${Date.now()}-${++nr}`, t = setTimeout(() => {
      asked.delete(id), no(new Error("no answer from the extension backend"));
    }, ms);
    asked.set(id, (v) => {
      clearTimeout(t), v?.error ? no(new Error(v.error)) : ok(v);
    }), send({ ...m, id });
  }), prompts = /* @__PURE__ */ new Map(), before = [], notes = () => [...prompts].filter(([, p]) => p.value).map(([key, p]) => ({ key, ...p })), sending = 0, pushNotes = () => {
    talks && (clearTimeout(sending), sending = setTimeout(() => {
      !dead && chatId && send({ t: "notes", chat: chatId, notes: notes() });
    }, 120));
  };
  talks && undo.push(L.onBackendMessage(async (m) => {
    if (!(dead || !m)) {
      if (m.t === "answer") {
        asked.get(m.id)?.(m), asked.delete(m.id);
        return;
      }
      if (m.t === "want") {
        if (m.chat !== chatId) return;
        let stop = !1;
        m.gate && send({ t: "busy", req: m.req });
        try {
          let p = await L.chats.getMessages(chatId, { limit: 20, tail: !0 });
          if (merge(p.data, !0), rebuild(), await announce(), await eventSource.emit(EV.GENERATION_AFTER_COMMANDS, m.type || "normal", {}, !1), m.gate) for (let f of before) await f(m.type || "normal") && (stop = !0);
        } catch (e) {
          log(e);
        }
        send({ t: "notes", chat: chatId, notes: notes(), req: m.req, stop });
      }
    }
  }));
  let meta = {}, metaOf = null, saving = 0, cache = (id) => `${opt.id}:chat:${id}`;
  async function loadMeta(id) {
    let m = null;
    if (talks && id)
      try {
        m = (await ask({ t: "meta.get", chat: id })).data;
      } catch (e) {
        log(e);
      }
    if (!m)
      try {
        m = JSON.parse(localStorage.getItem(cache(id)) || "null");
      } catch {
      }
    id === chatId && (meta = m || {}, metaOf = id);
  }
  let saveMeta = () => {
    if (!metaOf) return Promise.resolve();
    let id = metaOf, data = JSON.parse(JSON.stringify(meta));
    if (!talks) {
      try {
        localStorage.setItem(cache(id), JSON.stringify(data));
      } catch {
      }
      return Promise.resolve();
    }
    return ask({ t: "meta.set", chat: id, data }).catch((e) => {
      log("Could not save", e);
      try {
        localStorage.setItem(cache(id), JSON.stringify(data));
      } catch {
      }
    });
  }, saveMetaSoon = () => {
    clearTimeout(saving);
    let id = metaOf;
    saving = setTimeout(() => {
      id === metaOf && saveMeta();
    }, 300);
  }, lastName = (user) => {
    for (let i = chat.length - 1; i >= 0; i--) if (chat[i].is_user === user && chat[i].name) return chat[i].name;
    return "";
  }, slots = /* @__PURE__ */ new Map(), pic = null, more = document.createElement("div"), dropSlots = () => {
    for (let s of slots.values())
      try {
        L.dom.uninject(s.el);
      } catch {
      }
    slots.clear();
  }, context = {
    host: "lumiverse",
    eventSource,
    eventTypes: EV,
    event_types: EV,
    mainApi: "openai",
    groups: [],
    groupId: null,
    extensionPrompts: {},
    get chat() {
      return chat;
    },
    get chatId() {
      return chatId || "";
    },
    getCurrentChatId: () => chatId || void 0,
    get chatMetadata() {
      return meta;
    },
    saveMetadata: saveMeta,
    saveMetadataDebounced: saveMetaSoon,
    saveChat: () => saveMarks(),
    /** Puts a message that the companion wrote itself into the chat. */
    addOneMessage(m) {
      return fresh = m, ask({ t: "append", chat: chatId, message: { role: "assistant", content: m.mes, name: m.name, ...charId ? { characterId: charId } : {} } }, 15e3).catch((e) => {
        fresh = null, log(e), tell(opt.name, "Could not write into the chat. Give the extension its permissions in the Extensions panel.", 9e3);
      });
    },
    get name1() {
      return lastName(!0) || "You";
    },
    get name2() {
      return charName || lastName(!1);
    },
    get characterId() {
      return charId ? 0 : void 0;
    },
    get characters() {
      return charId ? [{ name: charName, avatar: charId, data: context.card?.data || context.card || {}, ...context.card || {} }] : [];
    },
    card: null,
    setExtensionPrompt(key, value, position = 1, depth = 0, scan = !1, role = 0) {
      let n = { value: String(value || ""), position, depth, scan: !!scan, role: role || 0 }, o = prompts.get(key);
      o && JSON.stringify(o) === JSON.stringify(n) || (prompts.set(key, n), pushNotes());
    },
    ogHost: "lumiverse",
    ogType: (text) => type(text),
    lumi: {
      root,
      ctx: L,
      ask,
      send,
      notes,
      beforePrompt: (f) => before.push(f),
      /** One place above each visible message where the companion may put its strip. */
      slots() {
        let out = [], list = [];
        try {
          list = L.dom.listMessageElements();
        } catch {
          return out;
        }
        let seen = /* @__PURE__ */ new Set();
        for (let { messageId, element } of list) {
          if (seen.has(messageId) || element.parentElement?.closest("[data-message-id]")) continue;
          seen.add(messageId);
          let i = index.get(messageId);
          i != null && out.push({
            i,
            get node() {
              return slots.get(messageId)?.el.querySelector(".lumi-slot")?.firstElementChild || null;
            },
            element,
            put(n) {
              let s = slots.get(messageId);
              if (!n) {
                s && (L.dom.uninject(s.el), slots.delete(messageId));
                return;
              }
              (!s || !s.el.isConnected) && (s && L.dom.uninject(s.el), s = { el: L.dom.inject(element, '<div class="lumi-slot"></div>', opt.below ? "beforeend" : "afterbegin") }, s.el.style.cssText = "position:relative;z-index:2;max-width:100%;pointer-events:auto", slots.set(messageId, s)), s.el.querySelector(".lumi-slot").replaceChildren(n);
            }
          });
        }
        return out;
      },
      /** The player's picture, as Lumiverse shows it beside their messages. */
      userPic() {
        try {
          for (let { messageId, element } of L.dom.listMessageElements()) {
            if (!chat[index.get(messageId)]?.is_user) continue;
            let p = element.querySelector('img[class*="vatar"]');
            if (p?.src) {
              pic = { src: p.src };
              break;
            }
          }
        } catch {
        }
        return pic;
      },
      /** Lumiverse draws a card's own windows in closed-off boxes inside the message; look in there as well. */
      findAll(q) {
        let out = [];
        try {
          for (let { element } of L.dom.listMessageElements()) {
            out.push(...element.querySelectorAll(q));
            for (let e of element.querySelectorAll("*")) e.shadowRoot && out.push(...e.shadowRoot.querySelectorAll(q));
          }
        } catch {
        }
        return out;
      },
      onDocument: listen(document),
      menu: (label, fn) => menu(label, fn),
      more,
      scrollTo(i) {
        let e = chat[i] && L.dom.findMessageElement(chat[i].id);
        return e ? (e.scrollIntoView({ block: "center" }), !0) : !1;
      }
    }
  };
  function type(text) {
    let c = L.composer;
    try {
      let s = c?.getState();
      if (s?.mounted) {
        c.setText(s.text ? `${s.text.replace(/\s+$/, "")} ${text}` : text), c.focus();
        return;
      }
    } catch (e) {
      log(e);
    }
    navigator.clipboard?.writeText(text).then(() => tell("Copied", "Paste it into the message box.")).catch(() => {
    });
  }
  function tell(title, text, ms = 5e3) {
    let d = document.createElement("div");
    d.setAttribute("role", "status"), d.style.cssText = "position:fixed;right:16px;top:16px;z-index:10050;max-width:min(340px,90vw);padding:11px 15px;border-radius:12px;background:#1d1a24;color:#f3eefc;border:1px solid #ffffff33;box-shadow:0 8px 30px #000a;font:14px/1.4 system-ui,sans-serif";
    let b = document.createElement("b");
    b.textContent = title || opt.name, b.style.display = "block", d.append(b, String(text || "").replace(/<[^>]+>/g, "")), root.append(d);
    let t = setTimeout(() => d.remove(), ms);
    d.onclick = () => {
      clearTimeout(t), d.remove();
    }, undo.push(() => d.remove());
  }
  let plain = (s) => {
    let t = document.createElement("textarea");
    return t.innerHTML = String(s ?? "").replace(/<[^>]+>/g, ""), t.value;
  }, toastr = Object.fromEntries(["success", "info", "warning", "error"].map((k) => [k, (text, title) => tell(title && plain(title), plain(text), k === "error" ? 9e3 : 5e3)]));
  toastr.clear = toastr.remove = () => {
  };
  let tab = null, items = [];
  function menu(label, fn) {
    try {
      let a = L.ui.registerInputBarAction({ id: `m${items.length}`, label, iconSvg: opt.icon });
      a.onClick(() => {
        try {
          fn();
        } catch (e) {
          log(e);
        }
      }), undo.push(() => a.destroy());
    } catch (e) {
      log(e);
    }
    if (items.push([label, fn]), !tab)
      try {
        tab = L.ui.registerDrawerTab({ id: "main", title: opt.name, shortName: opt.short, headerTitle: opt.name, description: opt.about, keywords: opt.words || [], iconSvg: opt.icon }), undo.push(() => tab.destroy());
      } catch (e) {
        log(e);
        return;
      }
    let box = document.createElement("div");
    box.style.cssText = "display:flex;flex-direction:column;gap:10px;padding:14px;color:var(--lumiverse-text,#eee);font-size:14px;line-height:1.45";
    let p = document.createElement("p");
    p.style.margin = "0", p.textContent = `${opt.about}. The panel floats over the chat: drag it by its top, pull an edge or a corner to resize it, double-click the top to put it back.`, box.append(p);
    for (let [name, f] of items) {
      let b = document.createElement("button");
      b.type = "button", b.textContent = name, b.style.cssText = "font:inherit;padding:10px 14px;border-radius:10px;border:1px solid var(--lumiverse-border,#ffffff33);background:var(--lumiverse-fill-subtle,#ffffff14);color:inherit;cursor:pointer;text-align:left", b.onclick = () => f(), box.append(b);
    }
    tab.root.replaceChildren(box, more);
  }
  let lastSig = "", timer = 0, sig = () => {
    let m = chat[chat.length - 1];
    return `${chatId}|${chat.length}|${m?.id}|${m?.swipe_id}|${m?.mes.length}`;
  };
  function changed(ev) {
    clearTimeout(timer), timer = setTimeout(async () => {
      if (dead || !chatId || loading) return;
      let n = chat.length;
      fromStore();
      let s = sig(), grew = chat.length - n;
      if (s === lastSig && !ev) return;
      lastSig = s;
      let i = chat.length - 1;
      await announce(ev === EV.CHARACTER_MESSAGE_RENDERED), grew < 0 ? await eventSource.emit(EV.MESSAGE_DELETED, chat.length) : ev ? await eventSource.emit(ev, i) : await eventSource.emit(chat[i]?.is_user ? EV.USER_MESSAGE_RENDERED : EV.CHARACTER_MESSAGE_RENDERED, i);
    }, 90);
  }
  async function open(id, force) {
    if (id = id || null, !(id === chatId && !force)) {
      if (metaOf && saving && (clearTimeout(saving), saving = 0, saveMeta()), dropSlots(), chatId = id, metaOf = null, meta = {}, rows = [], chat = [], index = /* @__PURE__ */ new Map(), charId = null, charName = "", context.card = null, prompts.clear(), fresh = null, id) {
        let c = (() => {
          try {
            return L.getActiveChat();
          } catch {
            return {};
          }
        })();
        charId = c?.chatId === id ? c.characterId : null;
        let card = async () => {
          try {
            if (!charId) {
              let r = await fetch(`/api/v1/chats/${encodeURIComponent(id)}`, { credentials: "include" }), was = r.ok ? await r.json() : null;
              if (id !== chatId) return;
              charId = was?.character_id || null;
            }
            let x = charId ? await L.characters.get(charId) : null;
            id === chatId && x && (context.card = x, charName = x.name || "");
          } catch (e) {
            log(e);
          }
        };
        if (await Promise.all([loadAll(id), loadMeta(id), card()]), id !== chatId || dead) return;
      }
      meta.lumi_rows && (chat = [], rebuild()), quiet(), lastSig = sig(), await eventSource.emit(EV.CHAT_CHANGED, id || void 0);
    }
  }
  let here = () => {
    try {
      return L.getActiveChat()?.chatId || null;
    } catch {
      return null;
    }
  }, on = (e, f) => undo.push(L.events.on(e, (p) => {
    dead || f(p || {});
  })), mine = (p) => p.chatId === chatId, took = (ev) => (p) => {
    mine(p) && (p.message?.id && (merge([p.message]), rebuild()), changed(ev));
  };
  on("CHAT_SWITCHED", () => setTimeout(() => {
    dead || open(here());
  }, 60)), on("MESSAGE_SENT", took()), on("MESSAGE_EDITED", took(EV.MESSAGE_EDITED)), on("MESSAGE_SWIPED", took(EV.MESSAGE_SWIPED)), on("SWIPE_EDITED", took(EV.MESSAGE_SWIPED)), on("MESSAGE_DELETED", (p) => {
    if (!mine(p)) return;
    let n = rows.length;
    rows = rows.filter((r) => r.id !== p.messageId), n !== rows.length && (rebuild(), lastSig = ""), setTimeout(() => {
      !dead && mine(p) && (fromStore(), eventSource.emit(EV.MESSAGE_DELETED, chat.length));
    }, 90);
  }), on("GENERATION_STARTED", (p) => {
    mine(p) && eventSource.emit(EV.GENERATION_STARTED, "normal", {}, !1);
  });
  for (let e of ["GENERATION_ENDED", "GENERATION_STOPPED"]) on(e, (p) => {
    mine(p) && (changed(EV.CHARACTER_MESSAGE_RENDERED), setTimeout(() => {
      dead || eventSource.emit(EV[e], chat.length);
    }, 200));
  });
  for (let e of ["CHARACTER_MESSAGE_RENDERED", "USER_MESSAGE_RENDERED"]) on(e, (p) => {
    mine(p) && changed();
  });
  try {
    undo.push(L.state.subscribe("chat.active", (v) => {
      open(v?.chatId);
    })), undo.push(L.state.subscribe("chat.messageCount", () => changed()));
  } catch {
  }
  let near = "";
  return every(() => {
    if (!chatId || document.hidden || loading) return;
    let ids = "";
    try {
      ids = L.dom.listMessageElements().map((m) => m.messageId).join();
    } catch {
      return;
    }
    if (ids !== near)
      near = ids, eventSource.emit(EV.MORE_MESSAGES_LOADED);
    else if (!recent().length == !chat.length) {
      let m = recent().pop();
      if (m && !dead) {
        let h = chat[chat.length - 1];
        h && (h.id !== m.id || h.mes !== shown(m)) && changed();
      }
    }
  }, 1200), (() => {
    try {
      return L.assets ? null : !1;
    } catch {
      return !1;
    }
  })() === !1 && tell(opt.name, "This Lumiverse is too old to show pictures from an extension. Please update Lumiverse.", 12e3), {
    st: { getContext: () => dead ? void 0 : context },
    context,
    EV,
    L,
    root,
    toastr,
    menu,
    tell,
    log,
    undo,
    every,
    /** Address of a file of this extension; also used as a prefix, so a folder with its slash is fine. */
    url: (path) => {
      if (!L.assets) return path;
      let dir = /\/$/.test(path) || !path, u = L.assets.url(dir ? `${path}_` : path);
      return dir ? u.slice(0, -1) : u;
    },
    onWindow: listen(window),
    onDocument: listen(document),
    offWindow: unlisten(window),
    offDocument: unlisten(document),
    start: () => open(here(), !0),
    stop() {
      if (!dead) {
        clearTimeout(saving), saving && metaOf && saveMeta(), dropSlots(), dead = !0, clearTimeout(timer), clearTimeout(sending);
        for (let f of undo.reverse())
          try {
            f?.();
          } catch {
          }
        undo.length = 0;
        for (let h of hooks) h.target.removeEventListener(h.type, h.fn, h.o);
        hooks.clear(), heard.clear();
      }
    }
  };
}

// shared/entry.js
function setup(L) {
  let B = createBridge(L, __OPT), here = new URL(B.url(""), location.href).href;
  return B.undo.push(L.dom.addStyle(`${__OPT.parts}{font-family:${getComputedStyle(document.body).fontFamily}}
${css_default.replace("__HERE__", here)}`)), B.undo.push(() => {
    for (let e of document.querySelectorAll(__OPT.parts)) e.remove();
  }), app_default(B, here), B.start(), () => B.stop();
}
export {
  setup
};
