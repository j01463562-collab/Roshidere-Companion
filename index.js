// Roshidere Companion for SillyTavern.
// Reads the WORLD STATE header and the hearts lines already in the chat. It never calls a model,
// never adds anything to the prompt and loads every picture from its own folder.
import { CAST, LOOKS, OUTFITS, PLACES, MAPS } from './data.js';
import { byId, placeById, stage, readChat, readMessage, readPlace, lightOf, picturesFor, chooseLook, heartsLine } from './core.js';

import { makeWindow } from './win.js';

const HERE = new URL('.', import.meta.url).href;
const PLACE_PIC = (f) => `${HERE}images/places/${f}.webp`;
const FACE_PIC = (id, look) => `${HERE}images/portraits/${id}_${look}.webp`;
const MAP_PIC = (id, small) => `${HERE}images/maps/${id}${small ? '_s' : ''}.webp`;
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ------------------------------------------------------------------ settings
const KEY = 'roshidere_companion';
const DEFAULTS = { open: true, fold: false, hideRoster: true, strip: true, unmet: true, pages: true, sort: 'card', pos: null, map: null, pins: {}, places: {}, others: false, wear: false };
let S = { ...DEFAULTS };
try { S = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { /* first run */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* storage full or blocked */ } };

// ------------------------------------------------------------------ state
const ctx = () => window.SillyTavern?.getContext?.();
let view = null;          // what the panel is showing
let viewAt = null;        // message index when looking back, null = now
let picAt = 0;            // which picture of the place
let picFor = '', shownPic;
let person = null;        // open character sheet
let panel = 'scene';      // scene | settings
let card, mapBox;

/** Only speak up in chats of this world; other cards stay untouched. */
const ours = () => { const c = ctx(); return /roshidere|roshi-?dere|alya sometimes|hides her feelings/i.test(`${c?.name2 || ''} ${c?.characters?.[c?.characterId]?.name || ''}`) || (view?.headAt >= 0 && /seirei|ROSHI-ARC/i.test(String(c?.chat?.[view.headAt]?.mes || '').slice(0, 3000))); };
const chatId = () => { const c = ctx(); return String(c?.getCurrentChatId?.() ?? c?.chatId ?? ''); };

function compute(upto) {
  const chat = ctx()?.chat || [];
  const st = readChat(chat, upto ?? chat.length - 1);
  const found = st.head ? readPlace(st.head.place) : { place: null, transit: null };
  const fix = st.head && S.places[st.head.place];
  if (fix && placeById.has(fix)) { found.place = placeById.get(fix); found.transit = null; found.fixed = true; }
  return { ...st, ...found, light: lightOf(st.head?.period) };
}

function lookOf(id, v = view) {
  const pin = S.pins[chatId()]?.[id];
  const list = LOOKS[id];
  if (!list) return null;
  return list.find((l) => l.id === pin) || chooseLook(id, v?.head, v?.place, S.pages);
}
function face(id, name, cls = '', look = lookOf(id)) {
  const c = byId.get(id);
  const tint = `style="--c:${c?.c || '#c9b8d8'}"`;
  if (look) return `<span class="rc-face ${cls}" ${tint}><img src="${FACE_PIC(id, look.id)}" alt="${esc(c?.n || name)}" loading="lazy" draggable="false"></span>`;
  return `<span class="rc-face rc-noart ${cls}" ${tint} role="img" aria-label="${esc(c?.n || name)}">${c ? c.e : esc((name || '?')[0])}</span>`;
}

// ------------------------------------------------------------------ pieces
const delta = (d) => (d ? `<b class="rc-d ${d > 0 ? 'up' : 'down'}">${d > 0 ? '▲' : '▼'} ${Math.abs(d)}</b>` : '');
function meter(v) {
  if (v == null) return '<span class="rc-bar rc-bar-none"></span>';
  return `<span class="rc-bar" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${v}%"></i><u style="left:${Math.min(97, Math.max(3, v))}%"></u></span>`;
}
function row(id, big) {
  const c = byId.get(id), m = view.meters.get(id);
  const name = c?.n || m?.name || id, v = m?.v ?? null;
  return `<button class="rc-row ${big ? 'big' : ''} ${v == null ? 'unmet' : ''} ${v === 100 ? 'full' : ''}" data-person="${esc(id)}" style="--c:${c?.c || '#c9b8d8'}">
    ${face(id, name)}
    <span class="rc-rowtext"><span class="rc-line"><span class="rc-name">${esc(name)}</span>${delta(m?.d)}<span class="rc-num">${v == null ? '?' : v}</span></span>
    ${meter(v)}<span class="rc-stage">${v == null ? 'Not met yet' : stage(v)}</span></span></button>`;
}

const CAMPUS_IN_CITY = { x: 690, y: 415 };
function spotOf(place, map) {
  if (!place) return null;
  if (place.m === map) return place;
  if (map === 'city' && place.m === 'campus') return CAMPUS_IN_CITY;
  if (map === 'city' && place.m === 'coast') return { x: 1965, y: 672 };       // the line out of town
  return null;
}
function pinCss(p, map) { return `left:${(p.x / MAPS[map].w * 100).toFixed(2)}%;top:${(p.y / MAPS[map].h * 100).toFixed(2)}%`; }
function route(map) {
  const t = view.transit;
  const a = t && spotOf(t.from, map), b = t && spotOf(t.to, map);
  if (!a || !b || (a.x === b.x && a.y === b.y)) return null;
  return { a, b, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}
const routeSvg = (r, map) => `<svg class="rc-route" viewBox="0 0 ${MAPS[map].w} ${MAPS[map].h}" preserveAspectRatio="none"><line x1="${r.a.x}" y1="${r.a.y}" x2="${r.b.x}" y2="${r.b.y}"/></svg><i class="rc-end" style="${pinCss(r.a, map)}"></i><i class="rc-end" style="${pinCss(r.b, map)}"></i>`;
function homeMap() {
  const t = view.transit;
  if (t && t.from && t.to) return t.from.m === t.to.m ? t.from.m : 'city';
  return view.place?.m || 'city';
}

function miniMap() {
  const map = homeMap();
  const r = route(map), p = r || spotOf(view.place, map);
  const M = MAPS[map], z = 3.2;
  const px = p ? p.x / M.w : 0.5, py = p ? p.y / M.h : 0.5;
  // keep the spot in the middle of the little window without showing past the map edge
  const left = Math.min(0, Math.max(100 - z * 100 * 1, 50 - px * z * 100));
  const hPct = z * 100 * (M.h / M.w);
  const top = Math.min(0, Math.max(100 - hPct, 50 - py * hPct));
  return `<button class="rc-mini ${view.light}" data-act="map" title="Open the map" aria-label="Open the map">
    <span class="rc-mini-in" style="width:${z * 100}%;height:${hPct}%;left:${left}%;top:${top}%"><img src="${MAP_PIC(map, true)}" alt="" draggable="false">${r ? routeSvg(r, map) : ''}${p ? `<i class="rc-dot" style="${pinCss(p, map)}"></i>` : ''}</span></button>`;
}

// pins that keep their label at every zoom
const KEY_PINS = new Set(['dojo', 'suoumanor', 'grandparents', 'bigpark', 'aquarium', 'amusement', 'hospital', 'station', 'river', 'kuzeapt', 'kujouhome', 'mall', 'gate', 'grounds', 'auditorium', 'gym', 'courtyard', 'rooftop', 'cafeteria', 'council', 'c1b', 'cottage', 'beach', 'shrinefest', 'shrine', 'localtrain', 'villa']);

const ROMAN = ['0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];
const arcName = (h) => (h?.arc == null ? '' : h.arc === 95 ? 'Interlude 9.5' : `Arc ${ROMAN[h.arc] || h.arc}`);

function hero() {
  const h = view.head, p = view.place;
  const pics = picturesFor(p, view.light);
  const key = `${p?.id}|${view.light}|${view.headAt}`;
  if (key !== picFor) { picFor = key; picAt = 0; }
  if (pics.length) picAt = (picAt + pics.length) % pics.length;
  const pic = pics[picAt];
  const hasMatch = pics.some((x) => x.t === view.light);
  const tint = pic && pic.t !== view.light && !hasMatch && view.light === 'n' ? 'dim' : '';   // no night picture: darken the day one
  const fresh = pic?.f !== shownPic;
  shownPic = pic?.f;
  const parts = String(h?.place || '').replace(/^\[|\]$/g, '').split(/\s*(?:->|→)\s*/);
  const title = view.transit ? `On the way to ${view.transit.toText}` : (parts[parts.length - 1] || p?.n || 'Somewhere in Roshidere city');
  const crumb = view.transit ? `from ${view.transit.fromText}` : parts.slice(0, -1).join(' › ');
  return `<div class="rc-hero">
    ${pic ? `<img class="rc-pic ${tint} ${fresh ? 'new' : ''}" src="${PLACE_PIC(pic.f)}" alt="${esc(p.n)}" draggable="false">` : `<img class="rc-pic" src="${MAP_PIC('city', true)}" alt="City map" draggable="false">`}
    <div class="rc-shade"></div>
    <div class="rc-top" data-drag><span class="rc-chip">${esc(h?.date?.split('—')[0].trim() || 'Waiting for the first scene')}${h?.period ? ` · ${esc(h.period)}` : ''}</span>
      <span class="rc-btns"><button data-act="fold" title="Fold" aria-label="Fold">–</button><button data-act="settings" title="Settings" aria-label="Settings">⚙</button><button data-act="close" title="Close" aria-label="Close">×</button></span></div>
    ${pics.length > 1 ? `<button class="rc-nav l" data-act="prev" aria-label="Previous picture">‹</button><button class="rc-nav r" data-act="next" aria-label="Next picture">›</button><span class="rc-count">${picAt + 1}/${pics.length}</span>` : ''}
    <div class="rc-where"><div class="rc-title">${esc(title)}</div><div class="rc-crumb">${esc(crumb)}${arcName(h) ? `${crumb ? ' · ' : ''}${arcName(h)}` : ''}</div></div>
    ${miniMap()}</div>`;
}

function people() {
  const inScene = view.scene.filter((id) => id !== view.player);
  const tracked = new Set(view.order);
  const here = inScene.filter((id) => tracked.has(id));
  const strangers = (view.head?.cast || []).filter((c) => !(c.id && (tracked.has(c.id) || c.id === view.player)));
  let rest = view.order.filter((id) => !here.includes(id) && id !== view.player);
  if (!S.unmet) rest = rest.filter((id) => view.meters.get(id)?.v != null);
  if (S.sort === 'high') rest = [...rest].sort((a, b) => (view.meters.get(b)?.v ?? -1) - (view.meters.get(a)?.v ?? -1));
  const others = CAST.filter((c) => !tracked.has(c.id) && c.id !== view.player && !(view.head?.cast || []).some((x) => x.id === c.id));
  const chip = (id, name) => `<button class="rc-person" ${id ? `data-person="${id}"` : 'disabled'}>${face(id, name)}<span>${esc(byId.get(id)?.n || name)}</span></button>`;
  const none = !view.order.length;
  return `
    ${viewAt != null ? '<button class="rc-back" data-act="now">You are looking at an earlier scene. Back to now</button>' : ''}
    <h4>In this scene</h4>
    ${here.map((id) => row(id, true)).join('') || `<p class="rc-empty">${none ? 'The meters appear here after the first reply that carries a hearts line.' : 'Nobody with a romance meter is here right now.'}</p>`}
    ${strangers.length ? `<div class="rc-people">${strangers.map((c) => chip(c.id, c.name)).join('')}</div>` : ''}
    ${none ? '' : `<h4>Everyone else <span>${rest.length}</span></h4><div class="rc-grid">${rest.map((id) => row(id)).join('')}</div>`}
    <details class="rc-others" ${S.others ? 'open' : ''}><summary>No meter <span>${others.length}</span></summary><div class="rc-people">${others.map((c) => chip(c.id, c.n)).join('')}</div></details>`;
}

function chart(log) {
  const pts = log.slice(-24);
  if (pts.length < 2) return '<p class="rc-empty">The line starts once the number has moved.</p>';
  const W = 300, H = 74, lo = Math.max(0, Math.min(...pts.map((p) => p.v)) - 4), hi = Math.min(100, Math.max(...pts.map((p) => p.v)) + 4);
  const xy = pts.map((p, i) => [8 + i * (W - 16) / (pts.length - 1), H - 8 - (p.v - lo) / (hi - lo || 1) * (H - 16)]);
  const line = xy.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
  return `<svg class="rc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Meter from ${pts[0].v} to ${pts[pts.length - 1].v}"><polygon points="8,${H} ${line} ${W - 8},${H}"/><polyline points="${line}"/>${xy.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i === xy.length - 1 ? 4 : 2.2}"><title>${esc(pts[i].day)}: ${pts[i].v}</title></circle>`).join('')}</svg>`;
}

const arcsText = (a) => {
  const runs = [];
  for (const n of a) { const l = runs[runs.length - 1]; if (l && l[1] === n - 1) l[1] = n; else runs.push([n, n]); }
  const one = (n) => (n === 95 ? 'Interlude 9.5' : ROMAN[n] || n);
  return (a[0] === 95 ? '' : a.length > 1 ? 'Arcs ' : 'Arc ') + runs.map(([x, y]) => (x === y ? one(x) : `${one(x)}–${one(y)}`)).join(', ');
};
/** What this person wears, arc by arc. The current arc comes first. */
function wardrobe(id) {
  const all = OUTFITS[id];
  if (!all) return '';
  const arc = view.head?.arc;
  const line = (o, now) => {
    const look = o.a.length ? chooseLook(id, { arc: now ? arc : o.a[0], date: '', chrono: '', threads: '', event: '', place: '' }, null, S.pages) : null;
    return `<li class="${now ? 'now' : ''}">${look ? face(id, '', '', look) : ''}<span><b>${o.a.length ? esc(arcsText(o.a)) : 'Any time'}</b>${esc(o.t)}</span></li>`;
  };
  const now = arc == null ? [] : all.filter((o) => o.a.includes(arc)), rest = all.filter((o) => !now.includes(o));
  return `<h4>Outfits by arc</h4>${now.length ? `<ul class="rc-wear">${now.map((o) => line(o, true)).join('')}</ul>` : ''}
    ${rest.length ? `<details class="rc-others" data-keep="wear" ${S.wear ? 'open' : ''}><summary>${now.length ? 'Other arcs' : 'All arcs'} <span>${rest.length}</span></summary><ul class="rc-wear">${rest.map((o) => line(o)).join('')}</ul></details>` : ''}`;
}

function sheet(id) {
  const c = byId.get(id), m = view.meters.get(id), list = LOOKS[id] || [];
  const auto = chooseLook(id, view.head, view.place, S.pages), now = lookOf(id);
  const pinned = !!S.pins[chatId()]?.[id];
  const moves = (m?.log || []).slice(-6).reverse();
  const before = (i) => { const l = m.log, k = l.indexOf(moves[i]); return k > 0 ? l[k - 1].v : null; };
  return `<div class="rc-sheet" style="--c:${c?.c || '#c9b8d8'}"><button class="rc-back" data-act="people">‹ Everyone</button>
    <div class="rc-big">${face(id, m?.name || id, 'xl')}${list.length > 1 ? '<button class="rc-nav l" data-act="look-prev" aria-label="Previous look">‹</button><button class="rc-nav r" data-act="look-next" aria-label="Next look">›</button>' : ''}</div>
    <div class="rc-title">${esc(c?.f || m?.name || id)}</div>
    <div class="rc-crumb">${list.length ? `${esc(now.l)}${pinned ? ' · pinned' : now === auto ? ' · picked for this arc and scene' : ''}` : 'No official or fan art found yet'}</div>
    ${pinned ? '<button class="rc-link" data-act="unpin">Let the story choose again</button>' : ''}
    ${m ? `<div class="rc-sheetmeter"><span class="rc-line"><span class="rc-name">${m.v == null ? 'Not met yet' : stage(m.v)}</span>${delta(m.d)}<span class="rc-num">${m.v ?? '?'}</span></span>${meter(m.v)}</div>
      ${m.v == null ? '' : `<h4>How it moved</h4>${chart(m.log)}<ul class="rc-moves">${moves.map((e, i) => { const b = before(i); return `<li><button data-goto="${e.i}"><span>${esc(e.day.split('|')[0] || `Message ${e.i}`)}</span><b>${b == null ? `starts at ${e.v}` : `${b} → ${e.v}`}</b></button></li>`; }).join('')}</ul>`}` : '<p class="rc-empty">The card keeps no romance meter for this person.</p>'}${wardrobe(id)}</div>`;
}

function settings() {
  const box = (k, label, hint) => `<label><input type="checkbox" data-set="${k}" ${S[k] ? 'checked' : ''}><span>${label}<small>${hint}</small></span></label>`;
  const line = view.head?.place || '';
  return `<div class="rc-settings"><button class="rc-back" data-act="people">‹ Back</button>
    ${box('hideRoster', 'Keep the full roster out of the chat', 'Replies show only the bars of people in the scene. Everyone stays here.')}
    ${box('strip', 'Small scene strip above replies', 'Place picture and faces. Tap one to look back at that scene.')}
    ${box('unmet', 'List people you have not met', 'They show a question mark.')}
    ${box('pages', 'Use black and white novel pages', 'They match each volume best. Turn off to choose colour art only.')}
    <label class="rc-sel"><span>Order of everyone else</span><select data-set="sort"><option value="card" ${S.sort === 'card' ? 'selected' : ''}>As the card lists them</option><option value="high" ${S.sort === 'high' ? 'selected' : ''}>Highest first</option></select></label>
    ${line ? `<h4>Wrong place?</h4><p class="rc-empty">The header says “${esc(line)}”. Pick what it should show from now on.</p>
      <select data-act-place><option value="">${view.fixed ? 'Choose automatically' : `Automatic (${esc(view.place?.n || 'nothing found')})`}</option>${PLACES.map((p) => `<option value="${p.id}" ${view.fixed && view.place === p ? 'selected' : ''}>${esc(p.n)}</option>`).join('')}</select>` : ''}
    <h4>Meters</h4><button class="rc-link" data-act="copy" ${view.order.length ? '' : 'disabled'}>Copy everyone's numbers</button><p class="rc-empty">Copies one [HEARTS] line you can paste into a new chat.</p>
    <button class="rc-link" data-act="resetpos">Put the panel back in the corner</button></div>`;
}

// ------------------------------------------------------------------ drawing
let cardWin, mapWin;
/** The picture grows with the panel. */
const grow = (el, size) => { if (size?.w) el.style.setProperty('--hero', `${Math.round(Math.max(120, Math.min(Math.max(198, size.w * 0.52), (size.h || innerHeight) * 0.5)))}px`); else el.style.removeProperty('--hero'); };
const place = () => cardWin?.place();

function draw() {
  if (!card) return;
  document.body.classList.toggle('rc-hide-roster', !!S.hideRoster);
  if (!S.open) { card.hidden = true; return; }
  if (viewAt != null && viewAt >= (ctx()?.chat?.length || 0)) viewAt = null;      // that message was deleted
  view = compute(viewAt ?? undefined);
  card.hidden = !ours();
  if (card.hidden) return;
  const scroll = card.querySelector('.rc-body')?.scrollTop || 0;
  const mode = person || panel;
  card.className = `rc-card ${S.fold ? 'folded' : ''}`;
  if (S.fold) {
    const here = view.scene.filter((id) => id !== view.player && view.meters.has(id)).slice(0, 4);
    const pic = picturesFor(view.place, view.light)[0];
    card.innerHTML = `<div class="rc-pill" data-drag>${pic ? `<img src="${PLACE_PIC(pic.f)}" alt="" draggable="false">` : ''}<span class="rc-pilltext">${esc(view.place?.n || 'Roshidere Companion')}</span>${here.map((id) => `<span class="rc-mini-m" style="--c:${byId.get(id)?.c}">${face(id)}<b>${view.meters.get(id).v ?? '?'}</b></span>`).join('')}<button data-act="fold" title="Open" aria-label="Open the panel">+</button></div>`;
  } else {
    card.innerHTML = `${hero()}<div class="rc-body">${person ? sheet(person) : panel === 'settings' ? settings() : people()}</div>`;
    const body = card.querySelector('.rc-body');
    if (mode === draw.mode) body.scrollTop = scroll;
  }
  draw.mode = mode;
  place();
}

let queued = false;
function refresh() {           // many chat events arrive together: one redraw is enough
  if (queued) return;
  queued = true;
  setTimeout(() => { queued = false; try { draw(); decorate(); if (mapBox) drawMap(); } catch (e) { console.error('[Roshidere Companion]', e); } }, 60);
}

// ------------------------------------------------------------------ chat messages
/** The messages on the page, each with the spot for its strip: in SillyTavern, and in Lumiverse. */
const messagesShown = () => ctx()?.lumi?.slots() || [...document.querySelectorAll('#chat .mes')].map((el) => {
  const box = el.querySelector('.mes_text');
  return { i: Number(el.getAttribute('mesid')), box, get node() { return el.querySelector('.rc-strip'); }, put(n) { el.querySelector('.rc-strip')?.remove(); if (n) box.before(n); } };
});
function decorate() {
  const chat = ctx()?.chat || [];
  for (const at of messagesShown()) {
    const { i, box } = at, m = chat[i];
    if (!m || box === null) continue;
    // A roster line the card's display scripts did not turn into a box
    if (box && /\[HEARTS\]/.test(box.textContent) && !box.querySelector('.rc-raw')) {
      const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
      const hits = [];
      while (walk.nextNode()) if (/^\s*\[HEARTS\]\s*♥/.test(walk.currentNode.data) && !walk.currentNode.parentElement.closest('[data-rosh-hud],pre,details,textarea')) hits.push(walk.currentNode);
      for (const n of hits) { const s = document.createElement('span'); s.className = 'rc-raw'; n.replaceWith(s); s.append(n); }
    }
    const old = at.node;
    const info = S.strip && !m.is_user && ours() ? readMessage(m.mes) : null;
    if (!info?.hasHeader || !info.place) { if (old) at.put(null); continue; }
    const key = JSON.stringify([info.place, info.period, info.arc, info.cast.map((c) => c.id), S.pins[chatId()], S.places[info.place], S.pages]);
    if (old?.dataset.key === key) continue;
    const spot = S.places[info.place] ? { place: placeById.get(S.places[info.place]) } : readPlace(info.place);
    const pic = picturesFor(spot.place, lightOf(info.period))[0];
    const strip = document.createElement('button');
    strip.className = 'rc-strip'; strip.dataset.key = key; strip.dataset.at = i; strip.title = 'Look at this scene in the companion';
    const v = { head: info, place: spot.place };
    const faces = [...new Set([...info.scene, ...info.cast.map((c) => c.id)])].filter((id) => id && id !== info.player).slice(0, 6);
    strip.innerHTML = `${pic ? `<img src="${PLACE_PIC(pic.f)}" alt="" loading="lazy">` : ''}<span>${esc(spot.place?.n || info.place)}</span><span class="rc-faces">${faces.map((id) => face(id, '', '', lookOf(id, v))).join('')}</span>`;
    at.put(strip);
  }
}

// ------------------------------------------------------------------ map
let mapAt = 'city', mapPick = null, zoom = { k: 1, x: 0, y: 0 };
function openMap() {
  mapAt = homeMap(); mapPick = null; zoom = { k: 1, x: 0, y: 0 };
  mapBox = document.createElement('div');
  mapBox.className = 'rc-overlay';
  mapBox.setAttribute('role', 'dialog');
  mapBox.setAttribute('aria-label', 'Map');
  document.body.append(mapBox);
  mapBox.addEventListener('click', onMapClick);
  mapBox.addEventListener('wheel', onWheel, { passive: false });
  mapBox.addEventListener('pointerdown', onPan);
  mapWin = makeWindow({ host: mapBox, el: () => mapBox?.querySelector('.rc-mapcard'), drag: '.rc-maphead', min: [320, 300], get: () => S.map, set: (g, done) => { S.map = g; if (done) save(); }, off: () => innerWidth <= 700, changed: () => applyZoom() });
  document.addEventListener('keydown', onKey, true);
  drawMap();
}
function closeMap() { mapBox?.remove(); mapBox = mapWin = null; document.removeEventListener('keydown', onKey, true); }
const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); closeMap(); } };

function drawMap() {
  const M = MAPS[mapAt], r = route(mapAt), here = r || spotOf(view.place, mapAt);
  // places that share a spot are shown as one pin
  const spots = new Map();
  for (const p of PLACES) if (p.m === mapAt && p.id !== 'city' && p.id !== 'train') { const k = `${p.x},${p.y}`; if (!spots.has(k)) spots.set(k, []); spots.get(k).push(p); }
  const pin = ([k, ps]) => {
    const now = !view.transit && ps.includes(view.place);
    return `<button class="rc-pin ${ps.some((p) => KEY_PINS.has(p.id)) ? 'key' : ''} ${now ? 'now' : ''} ${ps.some((p) => p.id === mapPick) ? 'on' : ''}" data-pin="${(now ? view.place : ps[0]).id}" style="${pinCss(ps[0], mapAt)}"><i></i><span>${esc(ps[0].n)}</span></button>`;
  };
  const sel = placeById.get(mapPick) || (view.place?.m === mapAt ? view.place : null);
  const pics = sel ? picturesFor(sel, view.light) : [];
  const same = sel ? PLACES.filter((p) => p.m === sel.m && p.x === sel.x && p.y === sel.y) : [];
  const where = view.transit ? `On the way: ${view.transit.fromText} → ${view.transit.toText}` : view.head?.place ? `You are here: ${view.head.place}` : 'No scene yet';
  mapBox.innerHTML = `<div class="rc-mapcard"><div class="rc-maphead"><div class="rc-tabs">${Object.entries(MAPS).map(([id, m]) => `<button data-map="${id}" class="${id === mapAt ? 'on' : ''}">${m.n}</button>`).join('')}</div><button class="rc-x" data-act="closemap" aria-label="Close map">×</button></div>
    <div class="rc-stagebox"><div class="rc-stagein" style="aspect-ratio:${M.w}/${M.h}"><img class="${view.light}" src="${MAP_PIC(mapAt)}" alt="${esc(M.n)} map" draggable="false">${r ? routeSvg(r, mapAt) : ''}${[...spots].map(pin).join('')}${mapAt === 'city' ? `<button class="rc-pin key" data-map="campus" style="${pinCss(CAMPUS_IN_CITY, 'city')}"><i></i><span>Seirei Academy</span></button>` : ''}${here ? `<i class="rc-dot big" style="${pinCss(here, mapAt)}"></i>` : ''}</div>
      <div class="rc-zoom"><button data-z="in" aria-label="Zoom in">+</button><button data-z="out" aria-label="Zoom out">−</button><button data-z="me" aria-label="Zoom to me" title="Zoom to me">◎</button></div></div>
    <div class="rc-mapfoot">${sel ? `<div class="rc-gal">${pics.map((p) => `<img src="${PLACE_PIC(p.f)}" alt="${esc(sel.n)}" loading="lazy">`).join('')}</div><div><b>${esc(sel.n)}</b>${same.length > 1 ? `<div class="rc-same">${same.map((p) => `<button data-pin="${p.id}" class="${p === sel ? 'on' : ''}">${esc(p.n)}</button>`).join('')}</div>` : ''}</div>` : ''}<p>${esc(where)}</p></div></div>`;
  mapWin?.place();
  applyZoom();
}
function applyZoom() {
  const el = mapBox?.querySelector('.rc-stagein');
  if (!el) return;
  const W = el.offsetWidth, H = el.offsetHeight;
  zoom.k = Math.min(6, Math.max(1, zoom.k));
  const box = el.parentElement;
  zoom.x = Math.min(0, Math.max(Math.min(W, box.clientWidth) - W * zoom.k, zoom.x)); zoom.y = Math.min(0, Math.max(Math.min(H, box.clientHeight) - H * zoom.k, zoom.y));
  el.style.transform = `translate(${zoom.x}px,${zoom.y}px) scale(${zoom.k})`;
  el.style.setProperty('--k', zoom.k);
  el.classList.toggle('near', zoom.k > 1.7);
}
function zoomAt(k, cx, cy) { const n = Math.min(6, Math.max(1, k)); zoom.x = cx - (cx - zoom.x) * n / zoom.k; zoom.y = cy - (cy - zoom.y) * n / zoom.k; zoom.k = n; applyZoom(); }
function onWheel(e) {
  const box = e.target.closest?.('.rc-stagebox');
  if (!box) return;
  e.preventDefault();
  const b = box.getBoundingClientRect();
  zoomAt(zoom.k * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX - b.left, e.clientY - b.top);
}
const fingers = new Map();
let panned = false;
function onPan(e) {
  const box = e.target.closest('.rc-stagebox');
  if (!box || e.target.closest('.rc-zoom')) return;
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  panned = false;
  const move = (ev) => {
    const was = fingers.get(ev.pointerId);
    if (!was) return;
    if (fingers.size === 2) {
      const other = [...fingers].find(([id]) => id !== ev.pointerId)[1], b = box.getBoundingClientRect();
      const d0 = Math.hypot(was.x - other.x, was.y - other.y), d1 = Math.hypot(ev.clientX - other.x, ev.clientY - other.y);
      zoomAt(zoom.k * d1 / (d0 || 1), (ev.clientX + other.x) / 2 - b.left, (ev.clientY + other.y) / 2 - b.top);
      panned = true;
    } else {
      const dx = ev.clientX - was.x, dy = ev.clientY - was.y;
      if (!panned && Math.hypot(dx, dy) < 5) return;        // a tap, not a drag
      panned = true; zoom.x += dx; zoom.y += dy; applyZoom();
    }
    fingers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
  };
  const up = (ev) => { if (ev.pointerId !== e.pointerId) return; fingers.delete(ev.pointerId); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
function onMapClick(e) {
  if (e.target === mapBox || e.target.closest('[data-act="closemap"]')) return closeMap();
  if (panned) { panned = false; return; }
  const tab = e.target.closest('[data-map]'), p = e.target.closest('[data-pin]'), z = e.target.closest('[data-z]');
  if (tab) { mapAt = tab.dataset.map; mapPick = null; zoom = { k: 1, x: 0, y: 0 }; drawMap(); }
  else if (p) { mapPick = p.dataset.pin; drawMap(); }
  else if (z) {
    const el = mapBox.querySelector('.rc-stagein'), W = el.offsetWidth, H = el.offsetHeight;
    if (z.dataset.z === 'me') {
      if (!spotOf(view.place, mapAt) && !route(mapAt)) { mapAt = homeMap(); mapPick = null; drawMap(); }
      const s = route(mapAt) || spotOf(view.place, mapAt), M = MAPS[mapAt];
      const st = mapBox.querySelector('.rc-stagein');
      if (s) { zoom.k = 3; zoom.x = st.offsetWidth / 2 - s.x / M.w * st.offsetWidth * 3; zoom.y = st.offsetHeight / 2 - s.y / M.h * st.offsetHeight * 3; applyZoom(); }
    } else zoomAt(zoom.k * (z.dataset.z === 'in' ? 1.5 : 1 / 1.5), W / 2, H / 2);
  }
}

// ------------------------------------------------------------------ input
function stepLook(by) {
  const list = LOOKS[person], at = list.indexOf(lookOf(person));
  const id = chatId();
  S.pins[id] = { ...S.pins[id], [person]: list[(at + by + list.length) % list.length].id };
  save(); refresh(); draw();
}
const actions = {
  fold() { S.fold = !S.fold; save(); },
  close() { S.open = false; save(); },
  settings() { person = null; panel = panel === 'settings' ? 'scene' : 'settings'; },
  people() { person = null; panel = 'scene'; },
  now() { viewAt = null; },
  prev() { picAt--; }, next() { picAt++; },
  map() { openMap(); },
  'look-prev'() { stepLook(-1); }, 'look-next'() { stepLook(1); },
  unpin() { const p = S.pins[chatId()]; delete p[person]; if (!Object.keys(p).length) delete S.pins[chatId()]; save(); refresh(); },
  resetpos() { S.pos = S.map = null; save(); },
};
async function copyHearts(btn) {
  const text = heartsLine(view);
  let ok = true;
  try { await navigator.clipboard.writeText(text); }
  catch { const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); ok = document.execCommand('copy'); t.remove(); }
  btn.textContent = ok ? 'Copied' : 'Could not copy';
}
function onCardClick(e) {
  const act = e.target.closest('[data-act]'), who = e.target.closest('[data-person]'), go = e.target.closest('[data-goto]');
  if (act?.dataset.act === 'copy') return void copyHearts(act);
  if (act) actions[act.dataset.act]?.();
  else if (go) {
    const mes = document.querySelector(`#chat .mes[mesid="${go.dataset.goto}"]`);
    if (ctx()?.lumi?.scrollTo(Number(go.dataset.goto))) { /* Lumiverse went there */ }
    else if (mes) mes.scrollIntoView({ block: 'center' });
    else { viewAt = Number(go.dataset.goto); person = null; }                       // SillyTavern has not loaded that far back
  }
  else if (who) { person = who.dataset.person; panel = 'scene'; }
  else return;
  draw();
}
function onCardChange(e) {
  const k = e.target.dataset.set;
  if (k) { S[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; save(); }
  else if (e.target.matches('[data-act-place]')) { const line = view.head.place; if (e.target.value) S.places[line] = e.target.value; else delete S.places[line]; save(); }
  refresh();
}

function toggle() { S.open = !S.open; if (S.open) S.fold = false; save(); draw(); }
function menuItem(icon, label, fn) {
  if (ctx()?.lumi) { ctx().lumi.menu(label, fn); return; }
  const menu = document.getElementById('extensionsMenu');
  if (!menu) return;
  const el = document.createElement('div');
  el.className = 'list-group-item flex-container flexGap5 interactable'; el.tabIndex = 0;
  el.innerHTML = `<div class="fa-solid ${icon} extensionsMenuExtensionButton"></div><span>${label}</span>`;
  el.addEventListener('click', fn);
  menu.append(el);
}

function start(c) {
  if (localStorage.getItem(KEY) == null && innerWidth < 700) S.fold = true;      // phones start with the small bar
  card = document.createElement('div');
  card.id = 'roshidere-companion';
  document.body.append(card);
  card.addEventListener('click', onCardClick);
  card.addEventListener('change', onCardChange);
  cardWin = makeWindow({ host: card, el: () => card, drag: '.rc-hero, [data-drag]', get: () => S.pos, set: (g, done) => { S.pos = g; if (done) save(); }, small: () => S.fold, changed: grow });
  card.addEventListener('toggle', (e) => { const k = e.target.dataset?.keep || 'others'; if (e.target.matches('.rc-others') && S[k] !== e.target.open) { S[k] = e.target.open; save(); } }, true);
  document.addEventListener('click', (e) => {
    const s = e.target.closest?.('.rc-strip');
    if (!s) return;
    const at = Number(s.dataset.at);
    const chat = ctx()?.chat || [];
    viewAt = readChat(chat).headAt === at ? null : at;
    person = null; panel = 'scene'; S.open = true; S.fold = false; save(); draw();
  });
  addEventListener('resize', () => { place(); mapWin?.place(); applyZoom(); });
  menuItem('fa-heart', 'Roshidere Companion', toggle);
  menuItem('fa-map-location-dot', 'Roshidere map', () => { view = compute(); if (!mapBox) openMap(); });
  const E = c.eventTypes || c.event_types || {};
  const fresh = () => { viewAt = null; refresh(); };
  for (const n of ['CHARACTER_MESSAGE_RENDERED', 'USER_MESSAGE_RENDERED', 'MESSAGE_SWIPED', 'MESSAGE_DELETED']) if (E[n]) c.eventSource.on(E[n], fresh);
  for (const n of ['MESSAGE_EDITED', 'MESSAGE_UPDATED', 'MORE_MESSAGES_LOADED']) if (E[n]) c.eventSource.on(E[n], refresh);
  if (E.CHAT_CHANGED) c.eventSource.on(E.CHAT_CHANGED, () => { person = null; panel = 'scene'; fresh(); });
  refresh();
}

(function boot(n = 0) {
  const c = ctx();
  if (c?.eventSource && document.body) start(c);
  else if (n < 240) setTimeout(() => boot(n + 1), 250);
})();
