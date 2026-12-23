// Reading the chat: header, place, people, romance meters. Pure functions, no page access.
import { CAST, LOOKS, PLACES, INSIDE } from './data.js';

export const byId = new Map(CAST.map((c) => [c.id, c]));
export const placeById = new Map(PLACES.map((p) => [p.id, p]));

export const STAGES = [[0, 'Stranger'], [10, 'Acquainted'], [25, 'Curious'], [40, 'Drawn'], [55, 'Smitten'], [70, 'In love'], [85, 'Devoted'], [100, 'Hopelessly in love']];
export function stage(v) {
  let s = STAGES[0][1];
  for (const [min, name] of STAGES) if (v >= min) s = name;
  return s;
}

const ALIAS = new Map();
for (const c of CAST) for (const a of c.al) ALIAS.set(a, c.id);
/** "Yuki Suou (angel mode)" -> "yuki". Given names win over surnames. */
export function whoIs(name) {
  const words = String(name || '').replace(/\([^)]*\)/g, ' ').toLowerCase().replace(/[’']s\b/g, '').split(/[\s"“”.:]+/).filter(Boolean);
  for (const w of words) {
    const id = ALIAS.get(w) || ALIAS.get(w.replace(/-(san|kun|chan|sama|senpai|paisen|sensei|san?a)$/, ''));
    if (!id) continue;
    // a bare family name only counts when it is the whole name
    const c = byId.get(id);
    if (words.length > 1 && w !== c.n.toLowerCase() && c.f.toLowerCase().endsWith(' ' + w)
      && !words.some((x) => c.al.includes(x) && x !== w)) continue;
    return id;
  }
  return null;
}

const HEART = /♥\uFE0F?\s*([A-Za-zА-Яа-яЁё][A-Za-zА-Яа-яЁё'’-]*)\s+(\?|\d{1,3})\s*%?(?:\s*([+\-−–]\s*\d{1,2})(?!\d))?/g;
export function readHearts(line) {
  const out = [];
  for (const m of String(line).matchAll(HEART)) {
    const id = whoIs(m[1]) || m[1].toLowerCase();
    if (m[2] === '?') { out.push({ id, name: m[1], v: null, d: 0 }); continue; }
    const v = Number(m[2]);
    if (v > 100) continue;
    out.push({ id, name: m[1], v, d: m[3] ? Number(m[3].replace(/[−–]/, '-').replace(/\s/g, '')) : 0 });
  }
  return out;
}

const field = (h, label) => {
  const m = h.match(new RegExp('^[ \\t>*_]*(?:' + label + ')[ \\t*_]*(?::|—)[ \\t*_]*(.+)$', 'im'));
  return m ? m[1].trim() : '';
};

/** Everything one message says about the world. */
export function readMessage(text) {
  const t = String(text || '').replace(/\r\n?/g, '\n');
  const out = { hasHeader: false, hearts: [], scene: [], cast: [] };
  // Meters, in the order they are written: header line, save block, closing roster.
  for (const m of t.matchAll(/^[ \t>*_`]*(\[HEARTS\]|Hearts[ \t]*:)[ \t*_:—-]*\n?[ \t>*_]*(?=♥)(.+)$/gim)) {
    const list = readHearts(m[2]);
    const roster = m[1][0] === '[';
    out.hearts.push(...list);
    if (roster) out.roster = list.map((x) => x.id);
    else out.scene.push(...list.filter((x) => x.v != null).map((x) => x.id));
  }
  // The last header in the message counts (a save or a "PANEL CHECK" can hold more than one).
  const at = t.search(/###\s*WORLD\s*STATE\s*###(?![\s\S]*###\s*WORLD\s*STATE\s*###)/i);
  let h = '';
  if (at >= 0) h = t.slice(at).split(/\n[ \t]*\*{3,}[ \t]*(?:\n|$)/)[0].slice(0, 6000);
  else if (/^[ \t>*_]*◆/m.test(t)) h = t.slice(0, 6000);
  if (!h) return out;
  const day = h.match(/^[ \t>*_]*((?:(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|Day[ \t]*\d+)\b[^\n]*)$/im);
  out.day = day ? day[1].replace(/[*_]+/g, '').trim() : '';
  const bits = out.day.split('|');
  out.period = bits.length > 1 ? bits.slice(1).join('|').trim() : '';
  out.date = bits[0].trim();
  const pl = h.match(/^[ \t>*_]*◆\uFE0F?[ \t]*(?:Location[ \t]*:[ \t]*)?(.+)$/im);
  out.place = pl ? pl[1].replace(/[*_`]+/g, '').trim() : '';
  out.hasHeader = !!(out.place || out.day);        // the title pages only mention the header
  if (!out.hasHeader) return out;
  const code = h.match(/ROSHI-(ARC|INT)-(\d{1,3})/i);
  const vol = h.match(/Vol(?:ume|\.)?[ \t]*(\d{1,2}(?:\.5)?)/i);
  out.volume = vol ? vol[1] : '';
  out.arc = code ? Number(code[2]) : vol ? (vol[1] === '9.5' ? 95 : Math.floor(Number(vol[1]))) : null;
  out.chrono = field(h, 'Chronology');
  out.identity = field(h, 'Identity');
  out.player = whoIs(out.identity.split('|')[0].split('—')[0]);
  out.event = field(h, 'Event');
  const threads = field(h, 'Threads');
  out.threads = threads;
  const cast = h.match(/Cast present[ \t]*:[ \t]*([^;\n]+)/i);
  if (cast) {
    const flat = cast[1].replace(/\([^)]*\)/g, '').split(/\.\s|\s—\s/)[0];
    for (const raw of flat.split(/\s*(?:,|、|&|\band\b|\+)\s*/)) {
      const name = raw.replace(/[*_.]+$/g, '').replace(/^[*_]+/, '').trim();
      if (!name || name.length > 40 || /^(none|you|player|nobody)$/i.test(name)) continue;
      const id = whoIs(name);
      if (!out.cast.some((c) => (id ? c.id === id : c.name === name))) out.cast.push({ id, name });
    }
  }
  return out;
}

const seen = new WeakMap();
const cachedRead = (m) => {
  const c = seen.get(m);
  if (c && c.text === m.mes) return c.info;
  const info = readMessage(m.mes);
  seen.set(m, { text: m.mes, info });
  return info;
};

/**
 * Romance meters and scene for a chat, up to and including message `upto`.
 * It is worked out from the messages every time, so swipes, edits and deletes are always right,
 * and somebody the model forgets to list keeps their last known number.
 */
export function readChat(chat, upto = chat.length - 1) {
  const meters = new Map();
  let head = null, headAt = -1, roster = [], player = null;
  for (let i = 0; i <= upto && i < chat.length; i++) {
    const m = chat[i];
    if (!m || typeof m.mes !== 'string') continue;
    const r = cachedRead(m);
    // the card's title page shows a sample hearts line; it is not a score
    const sample = !m.is_user && !r.hasHeader && r.roster && !/_CAMPAIGN_SAVE===/.test(m.mes);
    if (sample && i === 0) continue;
    const turn = new Map();
    for (const h of r.hearts) turn.set(h.id, { ...h, d: h.d || (turn.get(h.id) || {}).d || 0 });
    for (const [id, h] of turn) {
      const old = meters.get(id) || { v: null, log: [], name: h.name };
      if (h.v == null) { if (old.v == null) meters.set(id, { ...old, d: 0 }); continue; } // "?" never wipes a known number
      const log = old.v === h.v ? old.log : [...old.log, { i, v: h.v, day: r.day || (head && head.day) || '' }];
      meters.set(id, { v: h.v, log, name: h.name, d: h.d || (old.v != null ? h.v - old.v : 0), at: i });
    }
    if (r.roster && r.roster.length > 2) roster = r.roster;
    if (r.hasHeader && !m.is_user) { head = r; headAt = i; }
    if (r.player) player = r.player;
  }
  for (const m of meters.values()) if (m.at !== headAt) m.d = 0;
  const order = [...roster, ...[...meters.keys()].filter((id) => !roster.includes(id))];
  const scene = head ? [...new Set([...head.scene, ...head.cast.map((c) => c.id).filter(Boolean)])] : [];
  return { meters, order, head, headAt, player, scene };
}

/** The whole roster in the card's own format, for pasting into a new chat. */
export function heartsLine(state) {
  return '[HEARTS] ' + state.order.map((id) => {
    const m = state.meters.get(id);
    return '♥' + ((byId.get(id) || {}).n || (m && m.name) || id) + ' ' + (m && m.v != null ? m.v : '?');
  }).join(' · ');
}

// ---------------------------------------------------------------- places
const norm = (s) => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[‘’`´]/g, "'").replace(/[‐-―]/g, '-').toLowerCase().replace(/\s+/g, ' ').trim();
const matchers = PLACES.map((p) => ({ p, re: new RegExp("(?<![a-z0-9'])(?:" + p.a + ")(?![a-z0-9])", 'g') }));
const NOT_CAMPUS = new Set(['kujou', 'kuze', 'suou', 'grandparents', 'cottage', 'villa']);

function longest(re, seg) { let n = 0; for (const m of seg.matchAll(re)) n = Math.max(n, m[0].length); return n; }

/** Find the place a location line talks about, finest part first. */
export function findPlace(line) {
  const segs = String(line || '').split(/\s*(?:->|→|=>|»|\||;|,|\(|\)|\[|\]|—)\s*/).map((x) => norm(x).replace(/(.) (?:near|next to|across from|not far from) .*$/, '$1')).filter(Boolean);
  let group = '';
  const groups = segs.map((seg) => {
    let best = null;
    for (const { p, re } of matchers) if (p.g) { const n = longest(re, seg); if (n && (!best || n > best.n)) best = { g: p.g, n }; }
    if (best) group = best.g;
    return group;
  });
  const anyGroup = groups[groups.length - 1] || '';
  for (let i = segs.length - 1; i >= 0; i--) {
    const g = groups[i] || anyGroup;
    if (g && NOT_CAMPUS.has(g) && INSIDE.test(segs[i])) {     // "kitchen", "balcony": stay with the home itself
      const special = matchers.find(({ p, re }) => p.s === g && longest(re, segs[i]) === segs[i].length);
      if (!special) continue;
    }
    let best = null;
    for (const { p, re } of matchers) {
      const n = longest(re, segs[i]);
      if (!n) continue;
      if (p.s && p.s !== g && !(p.s === 'campus' && !g)) continue;      // campus rooms also work when only the room is named
      const score = n * 2 + (p.s && p.s === g ? 9 : 0) + (n === segs[i].length ? 3 : 0) - (p.id === 'city' ? 8 : p.s && !g ? 4 : 0);
      if (!best || score > best.score) best = { p, score };
    }
    if (best) return best.p;
  }
  return null;
}

export function readPlace(line) {
  const tr = String(line || '').match(/in[ -]transit\s*:?\s*(.+?)\s*(?:->|→|=>|\bto\b)\s*([^\]\n]+)/i);
  if (tr) {
    const from = findPlace(tr[1]), to = findPlace(tr[2]);
    return { place: from || to, transit: { from, to, fromText: tr[1].trim(), toText: tr[2].trim() } };
  }
  return { place: findPlace(line), transit: null };
}

/** d = day, e = sunset, n = night */
export function lightOf(period) {
  const p = norm(period);
  const clock = p.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)?\b/);
  if (/midnight|late night|\bnight|before dawn/.test(p)) return 'n';
  if (/evening|sunset|dusk|twilight|golden/.test(p)) return 'e';
  if (/morning|noon|lunch|day|class|homeroom|after school|dawn/.test(p)) return 'd';
  if (clock && (clock[2] || clock[3])) {
    let h = Number(clock[1]) % 12 + (clock[3] === 'pm' ? 12 : 0);
    if (!clock[3]) h = Number(clock[1]);
    return h >= 19 || h < 5 ? 'n' : h >= 17 ? 'e' : 'd';
  }
  return 'd';
}

export function picturesFor(place, light) {
  const rank = (t) => (t === light ? 0 : t === '' ? 1 : light === 'n' && t === 'e' ? 2 : light === 'e' && t === 'n' ? 3 : t === 'd' ? 2 : 4);
  return place ? place.img.map((im, i) => ({ f: im[0], t: im[1], i })).sort((a, b) => rank(a.t) - rank(b.t) || a.i - b.i) : [];
}

// ---------------------------------------------------------------- portraits
const FESTIVE = new Set(['shrinefest', 'fireworks', 'shrine']);
const HOMES = new Set(['kujou', 'kuze', 'suou', 'grandparents']);
const EATING = new Set(['cafe', 'catcafe', 'familyrest', 'cauldron']);
/** What kind of scene is this? Used to choose clothes. */
export function sceneTags(head, place, charId) {
  const tags = new Set();
  if (!head) return tags;
  const when = norm(head.date + ' ' + head.chrono), said = norm(head.threads + ' ' + head.event);
  const g = place ? place.s || place.g || '' : '';
  const weekend = /saturday|sunday|holiday|summer (break|vacation)|winter (break|vacation)|golden week/.test(when);
  const month = (when.match(/january|february|march|april|may|june|july|august|september|october|november|december/) || [''])[0];
  const cold = /december|january|february/.test(month) || /winter|christmas|snow/.test(when);
  if (place) {
    if (HOMES.has(g)) tags.add('home').add('casual');
    if (place.m === 'coast') tags.add('casual');
    if (place.m === 'city' && weekend && !HOMES.has(g)) tags.add('casual');
    if (FESTIVE.has(place.id) || /yukata/.test(said)) tags.add('festival');
    if (/newyear|new year/.test(when.replace(/'/g, '')) || (place.id === 'shrine' && month === 'january')) tags.add('newyear');
    if (place.id === 'festcafe' || (g === 'suou' && charId === 'ayano')) tags.add('maid');
    if (place.id === 'stagefest' || (place.id === 'auditorium' && /concert|band|perform|sing/.test(said))) tags.add('stage');
    if (['music', 'pianoclub', 'suoupiano', 'lightmusic'].includes(place.id)) tags.add('music');
    if (['ballroom', 'xmas'].includes(place.id)) tags.add('party');
    if (EATING.has(place.id)) tags.add('food');
    if (cold && place.m !== 'campus' && !HOMES.has(g)) tags.add('winter');
  }
  if (head.arc === 6 && /festival/.test(when + said + norm(head.place))) tags.add('cosplay').add('maid');
  if (/field day|sports (day|festival)|cavalry|relay|p\.?e\.? (class|kit|uniform)|gym class/.test(said + when)) tags.add('field');
  if (/birthday|party/.test(said)) tags.add('party');
  if (month === 'april') tags.add('spring');
  if (head.arc === 0 || /junior high|middle school/.test(when)) tags.add('past');
  return tags;
}

export function chooseLook(charId, head, place, pages = true) {
  const list = LOOKS[charId];
  if (!list) return null;
  const arc = head && head.arc != null ? head.arc : 1;
  const a = arc === 95 ? 9.5 : arc;
  const tags = sceneTags(head, place, charId);
  let best = null;
  const colour = list.filter((l) => !l.g);
  for (const l of !pages && colour.length ? colour : list) {
    const arcs = (l.a || []).map((x) => (x === 95 ? 9.5 : x));
    const hit = arcs.includes(a);
    let s = hit ? 5 + 4 / arcs.length : arcs.length ? -Math.min(...arcs.map((x) => Math.abs(x - a))) * 0.5 : 0;
    if (l.x) s += tags.has(l.x) ? (l.x === 'casual' || l.x === 'home' ? 6 : 9) : hit && l.x !== 'festival' ? -6 : -20;
    else if (tags.has('casual')) s -= hit ? 3 : 5;
    if (l.g) s -= 1.5;
    if (!best || s > best.s) best = { l, s };
  }
  return best.l;
}
