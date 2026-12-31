"use strict";
{

const ver = f => window.GV?.[f] ? `${f}?v=${GV[f]}` : f;


const js = (f, o, n = o ? 8 : 2) => (window.GP?.[f] || fetch(ver(f), o).then(r => { if (!r.ok) throw f; return r.json(); })).catch(e => n ? new Promise(k => setTimeout(k, o ? 900 * (9 - n) : 900)).then(() => (window.GP && delete GP[f], js(f, o, n - 1))) : Promise.reject(e)), LOW = { priority: "low" }, bad = e => console.error(e);
const $ = id => document.getElementById(id), G = window.GGI, LI = { zh: 0, en: 1, ja: 2, ko: 3, hk: 4 }, TAG = { zh: "zh-CN", hk: "zh-HK", en: "en", ja: "ja", ko: "ko" };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), safe = u => /^https?:\/\//.test(u || "") ? esc(u) : "";
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } } };

const goTo = (e, o) => e.scrollIntoView({ behavior: Math.abs(e.getBoundingClientRect().top) > 2500 || matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth", ...o });
let lang = store.get("gg-lang"); if (!(lang in LI)) { const n = (navigator.language || "").toLowerCase(); lang = /^zh-(hk|tw|mo|hant)/.test(n) ? "hk" : ["zh", "en", "ja", "ko"].find(l => n.startsWith(l)) || "en"; }
const t = (k, v = {}) => String(G.ui[lang]?.[k] ?? G.ui.zh[k] ?? k).replace(/\{(\w)\}/g, (_, x) => v[x] ?? "").replace(/^1 bars\b/, "1 bar").replace(/© /g, "©\u00a0"), gl = (o, k) => o[k]?.[LI[lang]] ?? o[k]?.[0] ?? k, sn = k => G.streets[k][lang] || G.streets[k].zh;
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); return (h ^ h >>> 15) >>> 0; };
const IC = { x: '<path d="M4 4h4.300L20 20h-4.300zM19.500 4l-6.300 7M10.700 13.400L4.700 20"/>', ig: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.700"/><path d="M16.700 7.300v.01"/>', hp: '<circle cx="12" cy="12" r="8.500"/><path d="M3.500 12h17M12 3.500c5 5 5 12 0 17M12 3.500c-5 5-5 12 0 17"/>', fb: '<path d="M14.500 21v-7.500h3l.500-3.500h-3.500V8c0-1.200.500-2 2-2H18V3.200C17.500 3 16.500 3 15.500 3 12.800 3 11 4.700 11 7.600V10H8v3.500h3V21"/>', gl: '<path d="M7 3h10l-1 9.500a4 4 0 0 1-8 0zM12 16.500V21m-4 0h8M7.600 8.500h8.800"/>', bw: '<path d="M3.500 11h17a8.500 8.500 0 0 1-6 8.100V21h-5v-1.900A8.500 8.500 0 0 1 3.500 11zM9 7.500c-1-1.500 1-2 0-4M14 7.500c-1-1.500 1-2 0-4"/>', yen: '<path d="M6 4l6 8 6-8M12 12v8M7.500 12.500h9M7.500 16h9"/>', seat: '<path d="M7 4v8h10V4M7 12v8M17 12v8M7 16h10"/>', say: '<path d="M4 5h16v11h-8l-5 4v-4H4z"/>', tick: '<circle cx="12" cy="12" r="8.500"/><path d="m8 12.300 2.800 2.800L16 9.500"/>', hand: '<path d="M12 8v5m0 3v.01M12 3l9.500 17h-19z"/>', clk: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>', map: '<path d="M12 21s7-6.300 7-11.500a7 7 0 0 0-14 0C5 14.700 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.400"/>', seal: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="6.300"/><path d="M9.500 9.500h5M12 9.500v5.500M9.500 12.300h5"/>', heart: '<path d="M12 20S4 14.800 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 14.800 12 20 12 20z"/>', walk: '<circle cx="13" cy="4.500" r="1.900"/><path d="M12.500 8.500 9 11v3.500M12.500 8.500l1 5 3 3v4M12.500 8.500l3 3 2.500.700M13 13.500l-2 3.500-2.500 3.500"/>' }, icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;


const FONT = { "": ["Klee+One:wght@400;600", "Shippori+Mincho+B1:wght@400;700", "Yuji+Syuku"], zh: ["Noto+Serif+SC:wght@400;500"], hk: ["Iansui", "Noto+Serif+HK:wght@400;500"], en: ["Alegreya+Sans:wght@400;700"], ja: [], ko: ["Gowun+Dodum", "Gowun+Batang:wght@400;700"] };
const fonts = l => { const f = [...FONT[""], ...FONT[l]].filter(x => !fonts[x]); if (!f.length) return; for (const x of f) fonts[x] = true; const e = document.createElement("link"); e.rel = "stylesheet"; e.href = `https://fonts.googleapis.com/css2?${f.map(x => "family=" + x).join("&")}&display=swap`; document.head.append(e); };


let bars = [], by = {}, signs = {}, base = {}, patch = {}, seen = {}, news = [], meta = {}, my = {}, db = null, uid = null, local = !window.claude, scene = false, cur = null, nearL = [[], []];
let xs = {}; const X = b => xs[b.id] ||= { ...(base[lang]?.[b.id] || {}), ...(patch[b.id]?.[lang] || (lang === "hk" && patch[b.id]?.zh) || {}) }, st = { s: "all", q: "", g: new Set(), f: new Set(), mine: false, three: null, set: null, open: false };
const stored = () => { try { return Object(JSON.parse(store.get("gg-my") || "{}")); } catch { return {}; } }; my = stored();

const seenOn = b => [b.ck, seen[b.id]].filter(Boolean).sort().pop() || "";
const held = m => !!(m?.keep || String(m?.note ?? "").trim()), mine = id => my[id] || {}, num = b => b.id.slice(4);

const sign = b => `sign-${num(b)}.webp?v=${window.GV?.sign || 0}`, img = b => `<img loading="lazy" src="${sign(b)}" alt="">`, isSign = e => /\/sign-\d+\.webp/.test(e?.src || "");

const lost = new Set(), redo = e => { const n = +e.dataset.n || 0; if (!e.isConnected || e.naturalWidth) return lost.delete(e); if (n > 7) return; e.dataset.n = n + 1; e.src = e.src.replace(/&r=\d+$/, "") + "&r=" + (n + 1); }, pace = e => 2 ** (+e.dataset.n || 0);
const slow = e => { clearTimeout(e.late); e.late = setTimeout(() => { if (!e.naturalWidth) { lost.add(e); redo(e); slow(e); } }, 12e3 * pace(e)); }, eye = new IntersectionObserver(l => { for (const { isIntersecting: on, target: e } of l) if (on && !e.naturalWidth) slow(e); else clearTimeout(e.late); });
document.addEventListener("error", ({ target: e }) => { if (isSign(e)) { lost.add(e); setTimeout(redo, 1500 * pace(e), e); } }, true); document.addEventListener("load", ({ target: e }) => { if (isSign(e)) { lost.delete(e); clearTimeout(e.late); eye.unobserve(e); } }, true);
const watch = () => { eye.disconnect(); for (const e of document.images) if (isSign(e) && !e.naturalWidth) eye.observe(e); }, mend = () => { if (!document.hidden) for (const e of lost) { e.dataset.n = 0; redo(e); } }; document.addEventListener("visibilitychange", mend); addEventListener("pageshow", mend);

const blobOf = (u, n = 0) => { const a = new AbortController(), k = setTimeout(() => a.abort(), 2e4); return fetch(u, { signal: a.signal }).then(r => { if (r.ok) return r.blob(); if (r.status > 499) throw r.status; return null; }).catch(() => n < 3 ? blobOf(u, n + 1) : null).finally(() => clearTimeout(k)); };

const floor = f => { if (f === "1-2F") return t("F12"); if (f === "B1") return t("B1"); const n = f.replace("F", ""); return t("F", { n }) + (lang === "hk" ? n === "1" ? "（地下）" : `（香港${n - 1}樓）` : ""); }, side = b => (G.side[lang] || G.side.zh)[b.side], where = b => lang === "zh" || lang === "hk" ? `${sn(b.s)}${side(b)}，${floor(b.f)}` : lang === "en" ? [sn(b.s), side(b), floor(b.f)].filter(Boolean).join(", ") : [sn(b.s), side(b), floor(b.f)].filter(Boolean).join(" ");

const DAY = 864e5, isoOf = n => new Date(n).toISOString().slice(0, 10); let tk = null;
function tokyo() { const m = Math.floor(Date.now() / 6e4); if (tk?.m === m) return tk; const n = new Date(m * 6e4 + 324e5), min = n.getUTCHours() * 60 + n.getUTCMinutes(), d = +n - (min < 360 ? DAY : 0); return tk = { m, y: n.getUTCFullYear(), h: min / 60 + (min < 360 ? 24 : 0), wd: new Date(d).getUTCDay(), min, iso: isoOf(d), d: [isoOf(d - DAY), isoOf(d), isoOf(d + DAY)] }; }

const holi = iso => (holi[iso.slice(0, 4)] ||= (() => {
  const y = +iso.slice(0, 4), at = (m, d) => Date.UTC(y, m - 1, d), mon = (m, n) => 1 + (8 - new Date(at(m, 1)).getUTCDay()) % 7 + 7 * (n - 1), eq = c => Math.floor(c + .242194 * (y - 1980)) - Math.floor((y - 1980) / 4);
  const H = new Set([[1, 1], [1, mon(1, 2)], [2, 11], [2, 23], [3, eq(20.8431)], [4, 29], [5, 3], [5, 4], [5, 5], [7, mon(7, 3)], [8, 11], [9, mon(9, 3)], [9, eq(23.2488)], [10, mon(10, 2)], [11, 3], [11, 23]].map(a => at(...a))), more = [];
  for (const d of H) { if (H.has(d + 2 * DAY)) more.push(d + DAY); if (!new Date(d).getUTCDay()) { let n = d + DAY; while (H.has(n)) n += DAY; more.push(n); } } return new Set([...H, ...more].map(isoOf));
})()).has(iso);
const dtext = s => { const m = /^(\d{4})(?:-(\d\d))?(?:-(\d\d))?/.exec(s || ""); if (!m) return ""; const [, y, mo, d] = m; if (lang === "en") return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", year: "numeric", ...(mo && { month: "short" }), ...(d && { day: "numeric" }) }).format(new Date(Date.UTC(+y, (mo || 1) - 1, +(d || 1)))); return lang === "ko" ? `${y}년${mo ? ` ${+mo}월` : ""}${d ? ` ${+d}일` : ""}` : `${y}年${mo ? `${+mo}月` : ""}${d ? `${+d}日` : ""}`; };
const hm = x => { const h = Math.floor(x); return `${x === 24 ? "24" : h % 24}:${String(Math.round((x - h) * 60)).padStart(2, "0")}`; }, wdn = i => (G.wd[lang] || G.wd.zh)[i];
function hours(b) { if (!b.oh) return ""; const [rg, dj, gj] = { en: ["–", ", ", "; "], ja: ["〜", "・", "、"], ko: ["~", "·", ", "] }[lang] || ["至", "、", "；"], nx = { zh: "次日", hk: "翌日", en: "", ja: "翌", ko: "다음 날 " }[lang]; return b.oh.map(({ d, r }) => { const s = [...d].sort((a, z) => (a || 7) - (z || 7)), runs = []; s.forEach(x => { const l = runs[runs.length - 1]; l && (l[l.length - 1] || 7) + 1 === (x || 7) ? l.push(x) : runs.push([x]); }); const days = d.length === 7 ? { zh: "每天", hk: "每日", en: "Daily", ja: "毎日", ko: "매일" }[lang] : runs.map(q => q.length > 2 ? wdn(q[0]) + rg + wdn(q[q.length - 1]) : q.map(wdn).join(dj)).join(dj); return `${days} ${r.map(([a, z]) => z - a >= 24 ? t("h24") : `${hm(a)}–${z > 24 ? nx : ""}${hm(z)}`).join(" / ")}`; }).join(gj); }

const gone = b => ({ closed: "sClosed", moved: "sMoved", paused: "sPaused" })[b.st] || "";


const hol = (b, k = 0) => { const x = X(b), iso = tokyo().d[k + 1]; return (x.hd ||= {})[iso] ??= dayOff(x.c || "", iso); };
const dayOff = (c, iso) => {
  const n1 = iso.endsWith("-01-01"), wd = new Date(iso).getUTCDay(), at = i => isoOf(Date.parse(iso) + i * DAY), free = i => holi(at(i)) || [0, 6].includes((wd + i + 7) % 7);
  if (!wd && +iso.slice(8) < 8 && /第一个(?:周日|星期[日天])|首個星期日|第一個星期日|first sunday|第[一1]日曜|첫(?:째|번째| 번째)? ?일요일/i.test(c) || wd === 1 && at(7).slice(5, 7) !== iso.slice(5, 7) && /最后一个(?:周一|星期一)|最後一個星期一|last monday|最終月曜|最後の月曜|마지막 월요일/i.test(c)) return 1;
  if ((holi(at(-1)) || holi(at(1))) && /前后各一[天日]|前後各一[日天]|days? (?:either side|before and after)|前後の日|前後[1一]日|앞뒤 ?(?:날|하루)/i.test(c)) return 1;
  if (/(?:连休|连续假期|連休|連續假期|연휴).{0,8}(?:最后|最後|最終|마지막)|last day of (?:a )?long weekend|long weekends?, the last day/i.test(c)) { if (free(0) && free(-1) && !free(1) && (holi(iso) || holi(at(-1)))) return 1; if (!wd && holi(at(1)) && /改|instead|ときは|에는/.test(c)) return 2; }
  if (!holi(iso)) return 0;
  const w = wdn(wd), s = c.replace(/(?:祝日の|(?:公眾假期|公众假期|节假日)的|공휴일인 ?)(\S+)|(\w+days?) that (?:are|fall on) (?:a )?public holidays?|day (?:before|after) (?:a )?public holidays?/gi, (m, a, e) => (a || e || "-").startsWith(w) ? m : "");
  const p = s.split(/[；;。（(）)]|\. /).filter(x => /祝日|祝祭日|节假日|公众假期|公眾假期|public holiday|공휴일/i.test(x) && !/しん亭|Shintei|신테이|[1-4](?:F|階|楼|樓|층)/.test(x)), has = r => p.some(x => r.test(x)); // 只講其中一層的那一句，不當整間店休息
  if (n1 && /1月1日|元旦|元日|January 1\b|1 January|New Year[’']s Day|1월 1일|새해 첫날/i.test(s)) return 1; if (!p.length) return 0; if (/官网写|官方網站則寫|website says|サイトでは|홈페이지에는/.test(c)) return 2;
  return has(/不定|irregular|부정기|たまに|偶爾|偶尔|間中|sometimes|occasional|\bsome\b|가끔|possibly|\b(?:see|check|ask)\b|確認|确认|查看|先看|查詢|확인|说法|說法|differ|違う|異なる|엇갈|다르|다름|다릅/i) ? 2 : has(/営業|营业|營業|照常|\bopen\b|영업/i) ? 0 : 1;
};

const nyDays = () => /^(12-(28|29|3)|01-0[1-6])/.test(tokyo().iso.slice(5)), nyOn = b => !!X(b).ny && (!b.nye || tokyo().iso <= b.nye), nyNow = b => !(b.nyo && nyOn(b)) && (nyOn(b) && (b.nye ? /^(12-(28|29|3)|01)/.test(tokyo().iso.slice(5)) : nyDays()) || nyDays() && !!(b.nyr || /年末|年尾|年始|年底|正月|元旦|元日|新年|跨年|大晦日|New Year|year[- ]end|연말|연초|새해|설날|신정/i.test(X(b).c || "")));

const tonight = b => !b.oh || gone(b) || nyNow(b) || hol(b) > 1 ? null : hol(b) ? [] : b.oh.filter(o => o.d.includes(tokyo().wd)).flatMap(o => o.r).sort((x, y) => x[0] - y[0]);
const open = b => { if (gone(b)) return false; if (!b.oh || nyNow(b) || hol(b) > 1) return null; const n = tokyo(), on = (k, h) => b.oh.some(({ d, r }) => d.includes((n.wd + k + 7) % 7) && r.some(([a, z]) => h >= a && h < z)) && hol(b, k) !== 1; return on(0, n.h) || on(-1, n.h + 24) || on(1, n.h - 24); };
const links = b => { const k = b.k || {}, a = []; if (k.x) a.push(["x", "X", `https://x.com/${encodeURIComponent(k.x)}`]); if (k.ig) a.push(["ig", "Instagram", `https://www.instagram.com/${encodeURIComponent(k.ig)}/`]); if (safe(k.hp)) a.push(["hp", t("home"), k.hp]); if (safe(k.fb)) a.push(["fb", "Facebook", k.fb]); return a; };


const over = b => /^(closed|moved)$/.test(b.st), FL = { now: b => open(b) === true, nc: b => b.a.nc && !over(b), ok1: b => b.a.ok1 && !over(b), en: b => b.a.en && !over(b), fd: b => !over(b) && (X(b).m || []).some(m => m[0] === "f"), mn: b => !over(b) && (X(b).m || []).length > 0, f1: b => b.f.startsWith("1"), been: b => mine(b.id).been };


const menuOk = {}, menuBusy = {}, menuIn = l => { menuOk[l] = true; fresh(); if (st.q) draw(); if (l === lang) refresh(); };
const menus = (l, o = LOW) => { if (!menuOk[l]) menuBusy[l] ||= js(`menu.${l}.json`, o).then(m => { for (const k in m) if (base[l][k]) base[l][k].m = m[k]; menuIn(l); }).catch(e => { bad(e); delete menuBusy[l]; if (l === lang) refresh(); }); };


let refsOk = false, refsBusy = null; const cite = o => { for (const id in o) { const b = by[id]; if (b) { b.fs = { ...o[id].fs, ...b.fs }; b.r ||= o[id].r; b.cited = true; } } };
const refs = (o = LOW) => { if (!refsOk) refsBusy ||= js("refs.json", o).then(m => { cite(m); refsOk = true; refresh(); }).catch(e => { bad(e); refsBusy = null; refresh(); }); }, refsOf = b => refsOk || b.cited ? "" : refsBusy ? "wait" : "lost";

let index = null, asked = null; const fresh = () => { index = asked = null; xs = {}; }, find = () => {
  if (!st.q.trim()) return null; if (asked?.q === st.q) return asked;

  index ||= GGFind.make(bars.map(b => { const l = Object.keys(base).map(l => ({ ...base[l][b.id], ...patch[b.id]?.[l] })); return { id: b.id, names: [b.n, b.y, b.rn, ...(b.al || []), ...l.map(x => x.rn)], text: [...l.flatMap(x => [x.d, x.l, x.w, x.p, ...(x.m || []).flatMap(m => [m[1], m[2], m[7]])]), where(b), ...Object.keys(TAG).map(k => G.streets[b.s][k]), ...b.g.flatMap(g => G.genres[g]), ...["nc", "ok1", "en", "fd", "mn", "f1"].filter(k => FL[k](b)).flatMap(k => G.flags[k]), b.k?.ig, b.k?.x].filter(Boolean).join(" ") }; }));
  const w = GGFind.fold(st.q).trim(); return asked = { q: st.q, ...(G.flags.now.some(n => GGFind.fold(n) === w) ? { m: new Map(bars.filter(FL.now).map(b => [b.id, 10])), names: 0 } : index(st.q)) };
}, named = i => (find()?.m.get(i) || 0) > 10, byName = l => l.filter(b => named(b.id)).sort((a, b) => find().m.get(b.id) - find().m.get(a.id));

const hit = (b, free, all) => st.three && !all ? st.three.includes(b.id) : (!st.set || st.set.k === "tonight" || st.set.l.includes(b.id)) && (st.s === "all" || b.s === st.s) && (!st.mine || held(my[b.id])) && [...st.g].every(g => b.g.includes(g)) && [...st.f].every(f => free && f === "now" || FL[f](b)) && (!find() || find().m.has(b.id));


const cost = x => { const p = (x.p || "").split(lang === "en" ? /[;(]|,(?!\d)/ : lang === "ko" ? /[;(]|,(?!\d)|\.(?!\d)/ : /[，；。、（(;]|,(?!\d)/)[0].trim().replace(/(\d),(?=\d{3})/g, lang === "en" ? "$&" : "$1").replace("チャージは情報が分かれる", "チャージ諸説あり").replace(/(\d)\s*[-〜~～]\s*(?=\d)/g, "$1–"), r = /^(?:予算は1人約|1人約|ひとり平均は約|人均消費約|人均消费约|人均約|人均约|About |(?:1인당|일인당) 약 ?)([\d,]+(?:–[\d,]+)?) ?(?:円|日圓|日元|yen|엔)/.exec(p); if (r && (lang !== "en" || /person|each|head/.test(x.p))) return { ja: `1人 ${r[1]}円`, hk: `人均${r[1]}日圓`, zh: `人均${r[1]}日元`, en: `${r[1]} yen a head`, ko: `1인 ${r[1]}엔` }[lang]; return p && p.length <= (lang === "en" ? 34 : lang === "ko" ? 22 : 18) && !/[：:]/.test(p) ? p : ""; }, todayH = b => (tonight(b) || []).map(([a, z]) => z - a >= 24 ? t("h24") : `${hm(a)}–${hm(z)}`).join(" / "), nw = s => esc(s).replace(/\d(?:[\d:.,]*\d)?(?:–(?:翌日?|次日)?\d(?:[\d:.,]*\d)?)?(?: ?(?:円|日圓|日元|yen|엔))?/g, "<span>$&</span>");

const facts = (b, x, m) => {
  const o = open(b), T = todayH(b), P = gone(b) ? "" : cost(x), h = o === null ? (x.h || "").split(lang === "en" ? /[;(]/ : /[，；。（(;]/)[0].trim() : "", R = [["map", esc(where(b)).replace(lang === "zh" || lang === "hk" ? /[^，]+$/ : /\S+$/, "<span>$&</span>")]];
  if (gone(b)) R.push(["off", esc(t(gone(b)))]); else if (nyNow(b)) R.push(["clk", esc(x.ny && x.ny.length <= (lang === "en" || lang === "ko" ? 44 : 22) ? x.ny : t("ny"))]); else if (o !== null) R.push([o ? "on" : "off", T ? nw(T) : t("offDay"), T && t(o ? "nowOpen" : "nowShut")]); else if (h && h.length <= (lang === "en" ? 44 : 26)) R.push(["clk", nw(h)]);
  if (P) R.push(["yen", nw(P)]); if (m) R.push([m[0] === "f" ? "bw" : "gl", esc(m[1])]); return `<ul class="ft">${R.map(([k, v, a]) => `<li class="f-${k}">${k === "on" || k === "off" ? `<i${a ? ` role="img" aria-label="${esc(a)}"` : ""}></i>` : icon(k)}<span>${v}</span></li>`).join("")}</ul>`;

}, sub = (b, x) => [x.rn || (lang === "zh" || lang === "hk" ? b.rn : ""), lang === "ja" || /[\u3040-\u9fff]/.test(b.n) ? b.y : "", b.rn].find(v => v && v !== b.n) || "", pick = (x, b) => { const m = x.m || [], w = st.q.trim() && !named(b.id) ? GGFind.fold(st.q).split(/\s+/).filter(Boolean) : []; return w.length && m.find((k, i) => w.some(q => ((x.fm ||= [])[i] ||= (f => f + " " + f.replace(/[\s\-‐–・·]+/gu, ""))(GGFind.fold([k[1], k[2], k[7]].join(" ")))).includes(q))) || m[0]; };
const nm = n => esc(n).replace(/^(どんがら|モンゴリアン|かおりノ夢ハ|酒乱童)(.+)$/, "<span>$1</span><span>$2</span>"); // 沒有空格的長店名：要分行時分在字義處
const card = b => { const x = X(b), l = links(b), m = over(b) ? null : pick(x, b), s = sub(b, x); return `<li class="it"><button class="card" data-id="${b.id}" aria-label="${esc([b.n, s.toLowerCase() !== b.n.toLowerCase() && s].filter(Boolean).join(" "))}, ${esc(where(b))}${mine(b.id).been ? ", " + t("rDone") : ""}"></button><span class="tile${signs[b.id]?.lt ? " lt" : ""}" style="${shop.tone(signs[b.id]?.c)}">${img(b)}${mine(b.id).been ? `<u aria-hidden="true">済</u>` : ""}</span><b lang="ja">${nm(b.n)}</b><em${/[ぁ-ヶ]/.test(s) ? ` lang="ja"` : ""}>${esc(s)}</em><p>${esc(x.d)}</p><div class="inf">${facts(b, x, m)}<div class="ln">${l.map(([k, n, u]) => `<a href="${safe(u)}" target="_blank" rel="noopener" aria-label="${esc(b.n)} ${esc(n)}" title="${esc(n)}">${icon(k)}</a>`).join("")}</div></div></li>`; };

const keepS = (k, v) => { if (!window.claude) try { sessionStorage.setItem(k, JSON.stringify(v)); } catch {} }, readS = k => { if (!window.claude) try { return JSON.parse(sessionStorage.getItem(k)); } catch {} return null; };
const mark = () => { const c = $("scene").getBoundingClientRect().bottom < 0 && [...document.querySelectorAll("#list .it")].find(e => e.getBoundingClientRect().bottom > 80); return c ? [c.querySelector("[data-id]").dataset.id, c.getBoundingClientRect().top] : null; }, toMark = m => { const c = m && $("list").querySelector(`[data-id="${m[0]}"]`)?.closest(".it"); if (c) scrollBy(0, c.getBoundingClientRect().top - m[1]); return !!c; };

const steady = first => { const l = $("scene").getBoundingClientRect().bottom < 0 ? [...document.querySelectorAll("#list .it")].map(e => [e.querySelector(".card").dataset.id, e.getBoundingClientRect()]).filter(([, r]) => r.bottom > 80 && r.top < innerHeight).sort((a, z) => (z[0] === first) - (a[0] === first)).map(([i, r]) => [i, r.top]) : []; draw(); l.some(m => toMark(m)); };

const keyOf = e => { const r = e?.closest?.("[id]"), k = Object.keys(e?.dataset || {})[0]; return r && k ? `#${r.id} [data-${k}="${CSS.escape(e.dataset[k])}"]` : ""; };
let stale = false, shown = { k: "", c: [] };
function draw() {
  if (!bars.length) return; keepS("gg-st", { q: st.q, g: [...st.g], f: [...st.f], s: st.s, mine: st.mine });
  if ($("room").open) { stale = true; return; } stale = false; // 店頁蓋住名錄時先不重畫，關上才畫一次
  const A = document.activeElement, AK = keyOf(A) || keyOf(A?.closest("#list .it")?.querySelector(".card")), lit = bars.filter(b => hit(b)), full = st.three ? bars.filter(b => hit(b, false, true)) : lit, on = new Set(lit.map(b => b.id)), any = st.q || st.g.size || st.f.size || st.mine || st.three || st.set || st.s !== "all";
  const V = $("streets"), SL = V.scrollLeft; V.innerHTML = [["all", t("all")], ...Object.keys(G.streets).map(k => [k, sn(k)])].map(([k, n]) => `<button data-s="${k}" aria-pressed="${st.s === k}"${scene && Street.street === k ? ` class="at"` : ""}>${esc(n)}</button>${k === "all" ? `<a href="#plan" data-map${CT ? "" : " hidden"}>${icon("map")}${esc(t("mapB"))}</a>` : ""}`).join(""); V.scrollLeft = SL;
  if (draw.s !== st.s) { draw.s = st.s; const e = V.querySelector("[aria-pressed=true]"), a = e.offsetLeft; if (a < SL || a + e.offsetWidth > SL + V.clientWidth) V.scrollLeft = a - 16; } // 換了街才移，平日不搶手勢
  const c = f => full.filter(f).length; $("chips").hidden = !st.open; $("kinds").setAttribute("aria-expanded", st.open);
  const cb = ([a, k, n, m, p]) => m || p ? `<button data-${a}="${k}" aria-pressed="${p}">${esc(n)}<small>${m}</small></button>` : "", QS = $("quick").scrollLeft;
  $("quick").innerHTML = [...st.g].map(k => cb(["g", k, gl(G.genres, k), full.length, true])).join("") + Object.keys(FL).filter(k => k !== "been" || st.f.has(k) || bars.some(FL.been)).map(k => { const n = c(FL[k]), p = st.f.has(k); return `<button data-f="${k}" aria-pressed="${p}"${!n && !p ? " disabled" : ""}>${esc(gl(G.flags, k))}<small>${n}</small></button>`; }).join(""); $("quick").scrollLeft = QS; $("chips").innerHTML = Object.keys(G.genres).map(k => ["g", k, gl(G.genres, k), c(b => b.g.includes(k)), st.g.has(k)]).map(cb).join("");
  $("kinds").textContent = t("kinds") + (st.g.size ? ` ${st.g.size}` : ""); $("three").textContent = t(st.three ? "three2" : "three"); $("saved").innerHTML = icon("heart") + t("saved") + (n => n ? ` ${n}` : "")(Object.values(my).filter(held).length); $("saved").setAttribute("aria-pressed", st.mine);
  { const n = bars.filter(b => mine(b.id).been).length; $("bookB").hidden = !n; $("bookB").innerHTML = `${icon("seal")}<span>${t("rBtn")}</span><b>${n}</b>`; $("bookL").textContent = t("rBtn") + (n ? ` ${n}` : ""); }
  marks(on); const top = st.three ? [] : byName(lit), out = st.three ? [] : byName(bars.filter(b => !on.has(b.id))).slice(0, 4);
  const N = (st.set ? `<b>${esc(rally.title(st.set.k))}</b> ` : "") + `<span>${esc(t("count", { n: lit.length }))}</span>${lit.length < bars.length ? `<span>${esc(t("of", { t: bars.length }))}</span>` : ""}` + (any ? `\u2003<button data-clear>${t("clear")}</button>` : "") + (st.f.has("now") && !st.three ? `<small>${esc(t("rUnk", { n: bars.filter(b => open(b) === null && hit(b, true)).length }))}</small>` : "") + (nyDays() ? `<small>${esc(t("nyAll"))}</small>` : "") + (out.length ? `<small class="fo">${t("fOut")} ${out.map(b => `<button data-id="${b.id}" lang="ja">${esc(b.n)}</button>`).join(" ")}</small>` : ""); if (N !== shown.n) $("count").innerHTML = N; // 讀屏會讀出這一行：沒變就不寫
  const L = (st.three ? [["", st.three.map(i => by[i])]] : top.length ? [[t(find().near ? "fNear" : "fName"), top], [t("fText"), lit.filter(b => !named(b.id))]] : Object.keys(G.streets).map(k => [sn(k), lit.filter(b => b.s === k), k])).filter(x => x[1].length);
  const none = st.mine && !Object.values(my).some(held) ? "emptyS" : st.q.trim() && st.s === "all" && !st.g.size && !st.f.size && !st.mine && !st.set ? "emptyQ" : "empty", end = (L.length ? top.length && find().near ? lack() : "" : `<p class="none">${t(none, { q: esc(st.q.trim()) })}</p>${st.q ? lack() : ""}`) + (st.mine && local ? `<p class="ask">${esc(t("rLoc"))}</p>` : "");

  const H = L.map(([n, l, k]) => n && `<h3 aria-level="2" class="st"${k ? ` data-k="${k}"` : ""}>${esc(n)}<small>${t("count", { n: l.length })}</small></h3>`), C = L.map(x => x[1].map(card)), F = C.flat(), key = JSON.stringify([H, end, L.map(x => x[1].map(b => b.id))]);
  if (key === shown.k && F.filter((h, i) => h !== shown.c[i]).length < 40) { const E = $("list").querySelectorAll(".it"); F.forEach((h, i) => { if (h !== shown.c[i]) E[i].outerHTML = h; }); } else $("list").innerHTML = H.map((h, i) => `${h}<ul class="grid">${C[i].join("")}</ul>`).join("") + end;
  shown = { k: key, c: F, n: N }; hints(); watch(); if (AK && !A.isConnected) document.querySelector(AK)?.focus({ preventScroll: true });
}

function marks(on = new Set(bars.filter(b => hit(b)).map(b => b.id))) { $("spots").innerHTML = rally.places().map(([k, n]) => `<button data-p="${k}" aria-pressed="${rally.spot === k}">${esc(n)}</button>`).join(""); for (const e of document.querySelectorAll("#map [data-id]")) e.setAttribute("class", (on.has(e.dataset.id) ? "on" : "") + (mine(e.dataset.id).keep ? " kept" : "") + (mine(e.dataset.id).been ? " been" : "")); }
const lack = () => `<p class="ask">${t("fAsk")} <a href="https://www.instagram.com/goldenkun.guide" target="_blank" rel="noopener">@goldenkun.guide</a></p>`;
const hints = () => { const e = $("sug"), f = find(), a = f && document.activeElement === $("q") ? byName(bars).slice(0, 6) : [], tx = f && !a.length ? [...f.m.entries()].filter(x => hit(by[x[0]])).sort((x, y) => y[1] - x[1]).slice(0, 5).map(x => by[x[0]]) : []; e.hidden = !f || document.activeElement !== $("q") || !a.length && !f.m.size; if (e.hidden) return; const n = [...f.m.keys()].filter(i => hit(by[i])).length; e.innerHTML = (f.near ? `<li class="nr">${t("fNear")}</li>` : tx.length ? `<li class="nr">${t("fText")}</li>` : "") + (a.length ? a : tx).map(b => `<li><button data-id="${b.id}">${img(b)}<span><b lang="ja">${esc(b.n)}</b><small>${esc([sub(b, X(b)), sn(b.s)].filter(Boolean).join("・"))}</small></span></button></li>`).join("") + (n && !((a.length || tx.length) === n && n < 7) ? `<li><button data-all>${t("fAll", { n })}</button></li>` : ""); };

let restP = null; const rest = () => restP ||= Promise.all(["hk", "zh", "ja", "ko", "en"].filter(l => !base[l]).map(l => js(`text.${l}.json`).then(o => { base[l] = o; menuOk[l] = true; }).catch(() => { restP = null; }))).then(() => { fresh(); if (st.q) draw(); });

const land = () => { if ($("book").open) { bookUp(false); const c = $("count"); c.tabIndex = -1; c.focus({ preventScroll: true }); } goTo(document.querySelector("main")); };
const step3 = () => { const p = bars.filter(b => !mine(b.id).been && !X(b).x && !b.a.mem && !gone(b)), o = p.filter(b => open(b) !== false), u = o.length > 6 ? o : p, a = u[Math.floor(Math.random() * u.length)]; if (!a) return toast(t("rNone")); const at = b => { const f = frontOf(b.id); return f ? [(f.a[0] + f.b[0]) / 2, (f.a[1] + f.b[1]) / 2] : [0, 0]; }, z = at(a), l = p.filter(b => b !== a && open(b) !== false).map(b => [b, Math.abs(at(b)[0] - z[0]) + Math.abs(at(b)[1] - z[1]) + (b.g.some(g => a.g.includes(g)) ? 14 : 0) + Math.random() * 16]).sort((x, y) => x[1] - y[1]).slice(0, 2).map(x => x[0]); wipe(); st.set = { k: "tonight", l: [] }; st.three = [a, ...l].map(b => b.id); draw(); land(); };

function pick3() { const old = new Set(st.three || []); st.three = null; const p = bars.filter(b => hit(b) && !X(b).x && !b.a.mem && !gone(b) && b.g.length), n = []; for (let i = 0; i < 3; i++) { const g = new Set(n.flatMap(b => b.g)), c = p.filter(b => !n.includes(b)).map(b => [b, Math.random() + (b.g.some(x => g.has(x)) ? 0 : .8) + (old.has(b.id) ? -1 : 0)]).sort((a, b) => b[1] - a[1])[0]; if (c) n.push(c[0]); } if (n.length) { st.set = null; st.three = n.map(b => b.id); } draw(); if (!n.length) toast(t("empty")); }
const wipe = () => { st.q = $("q").value = ""; st.g.clear(); st.f.clear(); st.mine = false; st.three = st.set = null; st.s = "all"; };
const colsOf = (k, s) => { const c = {}; bars.filter(b => b.s === k && b.side === s).forEach(b => (c[b.col] ||= []).push(b)); return Object.keys(c).map(Number).sort((a, b) => a - b).map(i => c[i].sort((a, b) => b.f.localeCompare(a.f))); };
function beside(b) { const c = colsOf(b.s, b.side), i = c.findIndex(x => x.includes(b)), j = c[i].indexOf(b), at = n => { const x = c[i + n]; return x && (x.find(y => y.f === b.f) || x[Math.min(j, x.length - 1)]); }, L = b.side === "N" || b.side === "E" || b.side === "U" || b.side === "D", f = frontOf(b.id), lv = x => x.f[0] === "B" ? -1 : parseInt(x.f), o = { nu: c[i][j - 1], nd: c[i][j + 1] };

  for (const [k, z] of [["nl", at(L ? -1 : 1)], ["nr", at(L ? 1 : -1)]]) { const g = z && frontOf(z.id); if (!z || f && g && Math.hypot(f.a[0] + f.b[0] - g.a[0] - g.b[0], f.a[1] + f.b[1] - g.a[1] - g.b[1]) > 18) continue; o[f && f === g && z.f !== b.f ? lv(z) > lv(b) ? "nu" : "nd" : k] ||= z; } return Object.entries(o).filter(x => x[1]);
}
let CT = null; // city.json：真实屋位
const planOf = (box, inner, cls = "") => `<svg class="plan ${cls}" viewBox="${box.join(" ")}" role="group" aria-label="${esc(t("plan"))}">${CT.lots.map(l => `<path class="lot" d="M${l.map(c => `${c[0]} ${-c[1]}`).join("L")}Z"/>`).join("")}${CT.env.map(l => `<path class="env" d="M${l.map(c => `${c[0]} ${-c[1]}`).join("L")}Z"/>`).join("")}${inner}</svg>`;

const doorOf = i => CT.doors?.find(d => d.bars.includes(i)) || frontOf(i);
const plotOf = f => { const w = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1]), nx = -(f.b[1] - f.a[1]) / w, ny = (f.b[0] - f.a[0]) / w, d = f.dp || 3.6; return [f.a, f.b, [f.b[0] + nx * d, f.b[1] + ny * d], [f.a[0] + nx * d, f.a[1] + ny * d]]; }, frontOf = id => CT?.fronts.find(f => f.bars.includes(id));

const ways = (attr, act, bx, pin, fs) => { const put = [], up = ({ l: [p, q] }) => Math.abs(q[1] - p[1]) > Math.abs(q[0] - p[0]), S = Object.entries(CT.streets).filter(([k]) => G.streets[k]), r = pin && (bx[2] - bx[0]) * .03, e = fs * .8, turn = ([, s]) => { const j = +up(s), o = 1 - j; return Math.abs((s.l[0][o] + s.l[1][o]) / 2 - pin[o]) < r + e ? 0 : 2 - j; }; if (pin) S.sort((a, z) => turn(a) - turn(z)); return S.map(([k, s]) => { let [p, q] = s.l; if (bx) { let a = 0, b = 1; for (const [i, lo, hi] of [[0, bx[0], bx[2]], [1, bx[1], bx[3]]]) { const d = q[i] - p[i]; if (Math.abs(d) < 1e-6) { if (p[i] < lo || p[i] > hi) return ""; continue; } const m = (lo - p[i]) / d, n = (hi - p[i]) / d; a = Math.max(a, Math.min(m, n)); b = Math.min(b, Math.max(m, n)); } if ((b - a) * Math.hypot(q[0] - p[0], q[1] - p[1]) < (bx[2] - bx[0]) * .22) return ""; const at = z => [p[0] + (q[0] - p[0]) * z, p[1] + (q[1] - p[1]) * z]; [p, q] = [at(a), at(b)]; } const v = up(s), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], j = +v, o = 1 - j;
  if (pin) {
    const h = [...sn(k)].reduce((a, c) => a + (/[\u2e80-\uffef]/.test(c) ? .5 : .27), 0) * fs, box = z => v ? [m[0] - e, z - h, m[0] + e, z + h] : [z - h, m[1] - e, z + h, m[1] + e]; for (const [i, d] of [[o, e], [j, h]]) m[i] = Math.min(bx[i + 2] - d, Math.max(bx[i] + d, m[i]));
    const z0 = m[j], Z = Array.from({ length: 121 }, (_, i) => z0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * fs / 3).filter(z => z - h > bx[j] - .01 && z + h < bx[j + 2] + .01 && (Math.abs(m[o] - pin[o]) > r + e || Math.abs(z - pin[j]) > h + r));
    const free = z => { const a = box(z); return put.every(c => a[2] < c[0] || a[0] > c[2] || a[3] < c[1] || a[1] > c[3]); };
    let fit = Z.find(free);
    if (fit == null) {
      const center = m[o];
      for (const delta of [.25,-.25,.5,-.5,.75,-.75]) {
        const side = center + delta * fs;
        if (side < bx[o] + e || side > bx[o+2] - e) continue;
        m[o] = side;
        fit = Z.find(z => free(z) && (Math.abs(side - pin[o]) > r + e || Math.abs(z - pin[j]) > h + r));
        if (fit != null) break;
        m[o] = center;
      }
    }
    m[j] = fit ?? Z[0] ?? z0; put.push(box(m[j]));
  }
  const x = m[0], y = -m[1]; return `<text class="way" ${act ? `data-s="${k}"` : ""} ${attr} x="${x}" y="${y}" ${v ? `transform="rotate(-90 ${x} ${y})"` : ""} dy=".36em">${esc(sn(k))}</text>`; }).join(""); };
function drawMap() {
  if (!CT) return; const cells = CT.fronts.filter(f => f.bars.length).flatMap(f => { const P = plotOf(f), n = f.bars.length, L = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k], deep = n > 1 && n <= 3; return f.bars.map((id, i) => { const q = deep ? [L(P[0], P[3], i / n), L(P[1], P[2], i / n), L(P[1], P[2], (i + 1) / n), L(P[0], P[3], (i + 1) / n)] : [L(P[0], P[1], i / n), L(P[0], P[1], (i + 1) / n), L(P[3], P[2], (i + 1) / n), L(P[3], P[2], i / n)], b = by[id]; return `<path data-id="${id}" tabindex="-1" role="button" aria-label="${esc(b.n)}, ${esc(where(b))}" d="M${q.map(c => `${c[0].toFixed(2)} ${(-c[1]).toFixed(2)}`).join("L")}Z"/>`; }); }).join("");
  const nm = ways('tabindex="0" role="button"', true);
  const pl = Object.fromEntries(rally.places()), at = { sk: [-24.6, 14, -90, 0], ku: [-31, -31.4, -90, 0], yu: [15, 49.4, 0, 0], fm: [29, 25.4, 0, 0], jn: [43.4, -28, -90, 0], pk: [-6, 46, 0, 0] }, lm = Object.entries(at).filter(([k]) => pl[k]).map(([k, [x, y, r]]) => `<text class="way lm" data-p="${k}" tabindex="0" role="button" x="${x}" y="${-y}" ${r ? `transform="rotate(${r} ${x} ${-y})"` : ""} dy=".36em">${esc(pl[k])}${/yu|pk/.test(k) ? " ↑" : k === "jn" ? " →" : k === "ku" ? " ←" : ""}</text>`).join("");
  $("map").innerHTML = planOf([-32, -52, 80, 96], cells + nm + lm + `<g class="arch2"><path d="M-29.500 29.800v6.200"/></g>`, "full"); trailDraw();
}
const drawNews = () => { if (!news.length && !meta.at) return; $("newsS").hidden = false; const l = news.filter(n => !n.gone && (n.zh || n.ja)).sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 6), say = n => String((lang === "hk" ? n.hk || n.zhHk || n.zh : n[lang]) || n.ja).replace(/([一-鿿]) (?=\d)/g, "$1").replace(/([^G]\d) (?=[一-鿿])/g, "$1"); /* 中文裏手打的空格不要，G1 通除外 */ $("news").innerHTML = l.map(n => `<li>${by[n.bar] ? `<b lang="ja">${esc(by[n.bar].n)}</b> ` : ""}${esc(say(n))}<small>${esc(dtext(n.date))} ${safe(n.src) ? `<a href="${safe(n.src)}" target="_blank" rel="noopener">${t("src")}</a>` : ""}</small></li>`).join("") || `<li>${t("noNews")}</li>`; $("updAt").textContent = meta.at ? t("upd", { d: new Intl.DateTimeFormat(lang === "en" ? "en-GB" : TAG[lang], { timeZone: "Asia/Tokyo", year: "numeric", month: "short", day: "numeric" }).format(new Date(meta.at)) }) : ""; const late = meta.at ? Math.floor((Date.now() - Date.parse(meta.at)) / 864e5) : 0; $("updAt").classList.toggle("late", late > 3); if (late > 3) $("updAt").textContent += " " + t("updOld", { n: late }); };


const handle = (k, u) => k === "hp" ? (s => s.length > 34 || /%[0-9A-F]{2}/i.test(s) ? s.split("/")[0] : s)(u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")) : k === "fb" ? "" : "@" + decodeURIComponent(u.replace(/\/$/, "").split("/").pop());
function spot(b) { const f = frontOf(b.id); if (!f) return ""; const P = plotOf(f), r = scene && !over(b) && Street.route(b.id), e = doorOf(b.id), c = [(e.a[0] + e.b[0]) / 2, (e.a[1] + e.b[1]) / 2], d = (pts, z = "") => "M" + pts.map(p => `${p[0].toFixed(2)} ${(-p[1]).toFixed(2)}`).join("L") + z; let x0 = -31, x1 = 40, y0 = -45, y1 = 48; if (r) { const xs = [...r.p.map(p => p[0]), c[0]], ys = [...r.p.map(p => p[1]), c[1]]; x0 = Math.min(...xs) - 5; x1 = Math.max(...xs) + 6; y0 = Math.min(...ys) - 6; y1 = Math.max(...ys) + 6; } const W = Math.max(x1 - x0, (y1 - y0) * 1.5, 34), H = W / 1.5; x0 -= (W - (x1 - x0)) / 2; y1 += (H - (y1 - y0)) / 2; const fs = (lang === "en" && innerWidth < 360 ? 12 : 13) * W / Math.min(632, innerWidth - 32); return planOf([x0, -y1, W, H], `${r ? `<path class="rt" d="${d(r.p)}"/>` : ""}<path class="me" d="${d(P, "Z")}"/>${ways(`style="font-size:${fs.toFixed(2)}px" aria-hidden="true"`, false, [x0, y1 - H, x0 + W, y1], c, fs)}<circle class="halo" cx="${c[0]}" cy="${-c[1]}" r="${W / 20}"/><circle class="pin" cx="${c[0]}" cy="${-c[1]}" r="${W / 52}"/>${r ? `<circle class="st" cx="${r.p[0][0]}" cy="${-r.p[0][1]}" r="${W / 90}"/>` : ""}`) + (r ? `<p>${t("walk", { m: Math.round(r.m / 5) * 5, n: Math.max(1, Math.round(r.m / 62)) })}</p>` : ""); }


let seg = null; const whole = s => { if (!window.Intl?.Segmenter) return esc(s); seg ||= new Intl.Segmenter("ja", { granularity: "word" }); return [...seg.segment(s)].map(x => esc(x.segment)).join("<wbr>").replace(/<wbr>(?=[ーぁぃぅぇぉっゃゅょァィゥェォッャュョ、。」』）・〜 ])/g, "").replace(/([「『（])<wbr>/g, "$1").replace(/([「『（][ァ-ヴー]{3})(?=[^ァィゥェォッャュョー][ァ-ヴー]{4})/g, "$1<wbr>"); };
const tate = s => String(s).split(/([-−]?[A-Za-z0-9]+(?:,\d{3})?)/).map((x, i) => !(i % 2) ? whole(x) : x.length <= 2 || /^[-−]?[\d,]{1,5}$/.test(x) ? `<span class="tcy">${esc(x.replace(",", ""))}</span>` : /^[A-Z0-9]{3,6}$/.test(x) ? `<span class="up">${esc(x)}</span>` : esc(x)).join("");

const tag = s => { const m = /^(?:From |每杯|一杯|1杯|한 잔 )?(\d[\d,]*)(?: ?(?:円|日圓|日元|yen|엔))?(起|から|부터|〜|~|～)?$/.exec(s || ""); return m ? `${m[1].replace(/,/g, "")}円${m[2] || /^From/.test(s) ? "〜" : ""}` : ""; };

const strips = m => !menuOk[lang] && m[0].length < 3 ? `<div class="soon" role="status">${menuBusy[lang] ? `<p>${t("menuW")}</p>` : `<p>${t("loadBad")}</p><button class="b" data-again>${t("retry")}</button>`}</div>` : `<div class="rail" role="tablist" aria-label="${esc(t("menu"))}">${m.map((a, i) => `<button role="tab" data-m="${i}" aria-selected="${!i}" class="k${(hash(a[1]) % 4)}${a[0] === "f" ? " fd" : ""}"><span><b lang="ja">${tate(a[7] || a[1])}</b>${tag(a[3]) ? `<i>${tate(tag(a[3]))}</i>` : ""}</span></button>`).join("")}</div><div class="dish" id="dish" role="tabpanel">${dish(m[0])}</div>`;
const dish = a => `<h4>${icon(a[0] === "f" ? "bw" : "gl")}<span>${esc(a[1])}</span>${a[3] ? `<em>${esc(a[3])}</em>` : ""}</h4>${a[2] ? `<p>${esc(a[2])}</p>` : ""}<small>${esc(t("by_" + a[5]))} · ${a[4] ? esc(dtext(String(a[4]))) : t("yq")} · <a href="${safe(a[6])}" target="_blank" rel="noopener">${esc(a[8])}</a></small>`;
let sheet = null; const paper = b => { const e = document.createElement("template"); e.innerHTML = shop.html(b).replace(/>\s*\n\s*</g, "><"); return e.content; }, stateOf = b => tokyo().iso + open(b), nameTab = b => { if (!window.claude) document.title = (b ? b.n + "｜" : "") + t("titleN"); };
function room(id) {
  const b = by[id]; if (!b) return; cur = id; menus(lang, {}); refs(b.cited ? LOW : {}); room.k = stateOf(b); const d = $("room"), was = d.open, T = $("toast"); if (d.contains(T)) document.body.append(T);
  sheet = paper(b); d.replaceChildren(sheet.cloneNode(true)); if (was && !T.hidden) d.append(T); nameTab(b); layer();
  if (was) d.querySelector("article").focus({ preventScroll: true }); else { d.showModal(); if (scene) Street.shift(innerWidth > 1000 ? 310 : 0); } snug(d); d.scrollTop = 0; preview(id); snap(420); watch();
}

const snug = r => { if (lang !== "ja") return; const g = document.createRange(); for (const e of r.querySelectorAll("h4 span")) { const n = e.lastChild, at = i => { g.setStart(n, i); g.setEnd(n, i + 1); return g.getBoundingClientRect(); }; if (n?.nodeType !== 3 || n.length < 3) continue; const k = n.length - 1 - (/[）」』）)]$/.test(n.data) ? 1 : 0), a = at(k - 1), z = at(k); if (Math.abs(a.top - z.top) > 4 && Math.abs(a.left - z.left) > 4) e.style.wordBreak = "normal"; } };

const swap = (e, a, b) => {
  if (a.isEqualNode(b)) return; if (a.nodeName !== b.nodeName) return e.replaceWith(b.cloneNode(true)); if (a.nodeType !== 1) { e.data = b.data; return; } if (a.nodeName === "IMG" && a.getAttribute("src") === b.getAttribute("src")) return; /* 頁上的可能已換了網址再取 */
  for (const { name: n, value: v } of b.attributes) if (a.getAttribute(n) !== v) e.setAttribute(n, v); for (const { name: n } of a.attributes) if (!b.hasAttribute(n)) e.removeAttribute(n);
  const c = [...e.childNodes], o = [...a.childNodes].map(x => [x, kind(x)]); if (c.length !== o.length) return e.replaceChildren(...b.cloneNode(true).childNodes);
  let p = 0; for (const x of b.childNodes) { const K = kind(x); let k = p; while (k < o.length && o[k][1] !== K) k++; if (k === o.length) { e.insertBefore(x.cloneNode(true), c[p] || null); continue; } while (p < k) c[p++].remove(); swap(c[p], o[p][0], x); p++; } while (p < c.length) c[p++].remove();
}, kind = x => x.nodeName + (x.getAttribute?.("class") || "") + (x.dataset?.part || "");
function refresh(force) { // 正在打日期時不換，除非是剛蓋了或撤了章
  const b = by[cur], d = $("room"); if (!b || !d.open || force !== true && "at" in (document.activeElement?.dataset || {})) return; room.k = stateOf(b); nameTab(b); const n = paper(b), A = document.activeElement, at = A !== d && d.contains(A) && A.nodeName !== "ARTICLE" ? A : [...d.querySelectorAll(".cover,.wall,.in>*")].find(e => e.getBoundingClientRect().bottom > 0), y = at?.getBoundingClientRect().top; swap(d.querySelector("article"), sheet.querySelector("article"), n.querySelector("article")); sheet = n; if (at?.isConnected) d.scrollTop += at.getBoundingClientRect().top - y; // 上面多了一段，眼前的不跳
  const m = $("memo"), v = mine(cur).note || ""; if (m && m !== document.activeElement && m.value !== v) m.value = v; if (!$("shot")?.classList.contains("on")) snap(420);
}

document.fonts?.addEventListener("loadingdone", e => { const r = $("room").querySelector(".rail"); if (!r || !e.fontfaces.some(f => /Yuji/.test(f.family))) return; const x = r.scrollLeft; r.style.display = "none"; r.offsetWidth; r.style.display = ""; r.scrollLeft = x; snug($("room")); });


const preview = id => {
  const cv = $("shot");
  if (!cv || !window.FV) return;
  const img = new Image();
  img.fetchPriority = "high";
  img.decoding = "async";
  img.onload = () => {
    if (cur !== id || cv !== $("shot") || cv.classList.contains("on")) return;
    cv.width = img.naturalWidth; cv.height = img.naturalHeight;
    cv.getContext("2d").drawImage(img, 0, 0);
    cv.classList.add("preview");
  };
  img.src = "front-" + id.slice(4) + ".webp?v=" + window.FV;
};

let canShoot = false;
const snap = ms => { clearTimeout(room.t); if (scene && canShoot) room.t = setTimeout(() => { const id = cur; if (id && shoot.on !== id) { shoot.on = id; shoot(id).finally(() => { if (shoot.on === id) shoot.on = null; }); } }, ms); };
const shoot = async id => { for (let n = 0; n < 12 && Street.busy && cur === id; n++) await new Promise(r => setTimeout(r, 200)); for (let i = 0; i < 3; i++) { const cv = $("shot"), k = cv && Math.sqrt(8e5 / Math.max(1, cv.clientWidth * cv.clientHeight)), s = cur === id && cv && await Street.portrait(id, Math.round(cv.clientWidth * k), Math.round(cv.clientHeight * k)); if (cur !== id || !s) return; const c = $("shot"); if (!c) return; c.width = s.width; c.height = s.height; c.getContext("2d").drawImage(s, 0, 0); c.classList.add("on"); if (!Street.busy) return; for (let n = 0; n < 40 && Street.busy; n++) await new Promise(r => setTimeout(r, 300)); } };
const shut = () => $("room").open && $("room").close();





const rootPath = location.pathname.replace(/\/bar-\d+\.html$/, "/");
const here = () => rootPath + location.search,
barPath = id => rootPath.replace(/[^/]*$/, "") + id + ".html",
 isUp = k => k === "big" ? big() : k === "leap" ? !!leap : $(k).open; let pile = [], leap = null, going = 0, due = 0;
const ups = () => pile = [...pile.filter(isUp), ...["big", "leap", "book", "room", "about"].filter(k => isUp(k) && !pile.includes(k))];
const layer = () => { clearTimeout(due); due = setTimeout(() => { try {
  const h = $("room").open ? (window.claude ? here() : barPath(cur) + location.search) + "#" + cur : here(), same = location.pathname + location.search + location.hash === h; if (window.claude) return same || history.replaceState(null, "", $("room").open ? "#" + cur : h); if (Date.now() - going < 1500) return;
  const n = ups().length; let u = history.state?.up | 0; if (n < u) { going = Date.now(); return history.go(n - u); } if (n === u) return same || history.replaceState(history.state, "", h);
  if (!u && by[location.hash.slice(1)]) history.replaceState(null, "", here()); while (u < n) history.pushState({ up: ++u }, "", u < n ? here() : h);
} catch (e) { bad(e); } }); }; // Safari 短時間內次數有限，記不到也照樣打開
const undo = { big: () => $("bigB").click(), leap: () => { const m = leap; leap = null; if (!toMark(m[1])) scrollTo(0, m[0]); if (m[2]) document.querySelector(m[2])?.focus({ preventScroll: true }); } };
addEventListener("popstate", e => {
  const s = e.state?.up | 0, id = location.hash.slice(1); if (!s && by[id]) return id === cur || enter(id); if (window.claude) return; // 頭一句：網址改成某一間店
  const own = Date.now() - going < 1500; going = 0; for (let n = 5; !own && n-- && ups().length > s;) { const k = pile[pile.length - 1]; undo[k] ? undo[k]() : $(k).close(); }
  if (by[id] && (!$("room").open || cur !== id)) return enter(id);
  layer();
});
addEventListener("hashchange", () => { const id = location.hash.slice(1); if (by[id]) { if (id !== cur) enter(id); } else if (!id && window.claude) shut(); });




const dayPic = (h = tokyo().h) => document.documentElement.classList.toggle("day", h >= 6 && h < 17); dayPic();
const FRONT = [-37.6, -33.2, .02, .2], big = () => $("scene").classList.contains("big");
const home = () => big() ? Street.go("gate") : Street.at(...FRONT);

let idle = false; const label = () => { if (!scene && !idle) return; $("bigB").innerHTML = `${icon("walk")}<span>${t(big() ? "small" : "big")}</span>`; $("fly").innerHTML = `${icon("walk")}<span>${t("fly")}</span>`; }, park = on => { idle = on; $("load").hidden = on; for (const c of ["flat", "idle"]) $("scene").classList.toggle(c, on); label(); }, tapped = () => new Promise(k => $("pic").addEventListener("click", k, { once: true, capture: true }));
const wide = on => { if (!scene) return; if (on !== big()) layer(); if (on) Street.full(); const g = Street.data.spots.gate, q = Street.pos, f = on ? FRONT : g; if (on !== big() && Math.hypot(q.x - f[0], q.y - f[1]) < .1 && Math.abs(q.a - f[2]) < .02) Street.at(...(on ? g : FRONT), false); $("scene").classList.toggle("big", on); $("bigB").setAttribute("aria-expanded", on); $("view").tabIndex = on ? 0 : -1; label(); Street.sway(!on); };
let back = null; // 从清单中间进街景：记住当时最上面那张卡，缩小时回到它那里
const look = () => { back = mark(); wide(true); goTo($("scene")); }, bookUp = on => { const d = $("book"); if (on && !rally.ready) return toast(t("loadBad")); if (on && !d.open) { layer(); d.showModal(); d.scrollTop = 0; rally.draw(); } else if (!on && d.open) d.close(); };
function enter(id) { const b = by[id]; if (!b) return; rally.close(); if (scene) Street.focus(id); room(id); }
function street(k) { rally.close(); st.s = k; st.three = st.set = null; draw(); if (scene) (k === "all" ? home() : Street.go(k)); }
const onNear = (l, r) => { nearL = [l, r]; $("near").innerHTML = l.length || r.length ? [["left", l], ["right", r]].map(([k, a]) => a.length ? `<div><i>${t(k)}</i>${a.slice(0, 2).map(b => `<button data-id="${b.id}">${img(b)}<span lang="ja">${esc(b.n)}</span></button>`).join("")}</div>` : "").join("") : `<div><i>${t("tapGo")}</i></div>`; };

function mini() { if (!CT) return; $("mini").innerHTML = planOf([-32, -50, 74, 92], `<g id="you"><path d="M0 0l9-6a11 11 0 0 1 0 12z"/><circle r="2.600"/></g>`); $("mini").hidden = false; onPos(Street.pos.x, Street.pos.y, Street.pos.a); }
const onPos = (x, y, a) => { const v = $("mini").firstElementChild; if (v) { const f = (p, lo, w) => p < lo + 6 ? p - 6 : p > lo + w - 6 ? p - w + 6 : lo, vb = [f(x, -32, 74), f(-y, -50, 92), 74, 92].map(n => n.toFixed(1)).join(" "); if (v.getAttribute("viewBox") !== vb) v.setAttribute("viewBox", vb); } const g = $("you"); if (g) g.setAttribute("transform", `translate(${x.toFixed(2)} ${(-y).toFixed(2)}) rotate(${(-a * 57.2958).toFixed(1)})`); };


let env = null, manual = false; const onLight = e => { env = e; const m = Math.round(e.jst * 60) % 1440, p = e.el > 7 ? "day" : e.el > -9 ? (e.jst < 12 ? "dawn" : "dusk") : "night"; $("clockT").innerHTML = `${String(m / 60 | 0).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}<span> ${t(p)}</span>`; if (!manual) $("clock").value = m; $("clock").setAttribute("aria-valuetext", $("clockT").textContent); $("nowB").textContent = t(manual ? "follow" : "now"); $("nowB").disabled = !manual; };

let was = ""; const tick = () => {
  if (document.hidden || !bars.length) return; const n = tokyo(), s = n.iso + bars.map(open); if (was && s !== was) { asked = null; steady(); } was = s; dayPic(n.h);
  if (cur) room.k !== stateOf(by[cur]) ? refresh() : shop.now($("room")); if (still.at && Date.now() - still.at > 3 * 36e5) still();
};



const tm = {}, busy = new Set(); let pend = new Set(), live = false; try { pend = new Set(JSON.parse(store.get("gg-unsent") || "[]")); } catch {}
const unsent = () => store.set("gg-unsent", JSON.stringify([...pend])), later = (id, ms = 500) => { clearTimeout(tm[id]); tm[id] = setTimeout(() => flush(id), ms); };

let full = false; function save(id, v) { if (!id) return; if (!full) my = { ...my, ...stored() }; my[id] = { ...mine(id), ...v }; const was = full; full = !store.set("gg-my", JSON.stringify(my)); if (full && !was && local) setTimeout(() => toast(t("noStore"))); pend.add(id); unsent(); later(id); }
const again = () => { if (document.hidden || full) return; const o = { ...my, ...stored() }; if (JSON.stringify(o) === JSON.stringify(my)) return; my = o; draw(); rally.merged(); refresh(); }; addEventListener("storage", again); document.addEventListener("visibilitychange", again);
async function flush(id) { if (!db || !uid || !live || busy.has(id) || !pend.has(id)) return; const v = my[id]; if (!v) { pend.delete(id); return unsent(); } busy.add(id); let good = false; try { await db.doc(`data/users/${uid}/${id}`).set(v); good = true; } catch { toast(t("syncBad")); } busy.delete(id); if (good && JSON.stringify(my[id]) === JSON.stringify(v)) { pend.delete(id); unsent(); } else if (good) later(id); }
addEventListener("online", () => { mend(); tick(); if (base[lang]) { menus(lang); refs(); } for (const id of pend) later(id, 800); });

const num0 = (x, m) => Number.isFinite(x) && x >= 0 && x <= m, okOh = a => Array.isArray(a) && a.length && a.every(o => Array.isArray(o?.d) && o.d.length && o.d.every(d => Number.isInteger(d) && num0(d, 6)) && Array.isArray(o.r) && o.r.length && o.r.every(r => r?.length === 2 && num0(r[0], 48) && num0(r[1], 48) && r[0] < r[1])), day0 = s => /^\d{4}-\d\d-\d\d$/.test(s) && s <= isoOf(Date.now() + 2 * DAY);

const str = v => typeof v === "number" ? String(v) : typeof v === "string" || v === null ? v : undefined, clean = p => {
  const r = { at: str(p.at), b: Object(p.b), s: {} }; for (const l in LI) if (p[l] && typeof p[l] === "object") { r[l] = {}; for (const k in p[l]) { const a = p[l][k], v = k !== "m" ? str(a) : Array.isArray(a) ? a.filter(m => Array.isArray(m) && typeof m[1] === "string") : undefined; if (v !== undefined) r[l][k] = v; } }
  for (const k in Object(p.s)) if (Array.isArray(p.s[k])) { const a = p.s[k].filter(Array.isArray).map(q => q.map(z => String(z ?? ""))); if (a.length) r.s[k] = a; } return r;
};
function amend(o) {
  let n = 0; for (let [id, p] of Object.entries(o || {})) {
    const b = by[id]; if (!b || !p || typeof p !== "object" || p.at && b.ck && p.at < b.ck) continue; patch[id] = p = clean(p); n++; const q = p.b;
    if ("st" in q) { b.st = q.st; if (!gone(b)) delete b.st; }
    if (!("oh" in q) && ["zh", "hk", "en", "ja", "ko"].some(l => p[l]?.h)) delete b.oh;  // 只有文字的新時間：舊的時間表不能再用
    if ("oh" in q) { if (okOh(q.oh)) { b.oh = q.oh; delete b.oha; delete b.ohx; } else if (q.oh === null) delete b.oh; } if (/^\d{4}-\d\d-\d\d$/.test(q.nye || "")) b.nye = q.nye; if ("nye" in q || "nyo" in q) b.nyo = q.nyo; b.fs = { ...b.fs, ...p.s };
  }
  if (n) { fresh(); draw(); rally.draw(); refresh(); }
}

const addNews = (l, under) => { if (!Array.isArray(l)) return; const m = new Map(news.map(n => [n.id, n])); for (const n of l) if (n && typeof n === "object") m.set(n.id, { ...(under && n), ...m.get(n.id), ...(!under && n), ...(!under && n.date != null && { date: String(n.date) }) }); news = [...m.values()]; drawNews(); }, addSeen = o => { seen = Object.fromEntries(Object.entries(Object(o)).filter(x => day0(x[1]))); refresh(); }, addMeta = o => { if (Date.parse(o?.at)) { meta = { ...o }; drawNews(); } };

async function still() { if (!local) { local = true; words(lang); draw(); refresh(); } still.at = Date.now(); try { const r = await fetch("live.json", { cache: "no-cache" }); if (!r.ok) throw r.status; const s = await r.text(); if (s === still.s) return; const o = JSON.parse(s); still.s = s; addNews(o.news); amend(o.patch); addSeen(o.seen); addMeta(o.meta); } catch (e) { bad(e); still.at -= 3 * 36e5 - 6e4; } }
async function sync() {
  const use = n => Promise.resolve(window.claude?.use?.(n)).catch(() => null), [d, u] = await Promise.all([use("db"), use("user")]); if (!d) return still(); db = d;
  d.collection("news").onSnapshot(s => addNews(s.docs.map(x => ({ id: x.id, ...x.data() }))), () => {});
  d.collection("patch").onSnapshot(s => amend(Object.fromEntries(s.docs.map(x => [x.id, x.data()]))), () => {}); d.doc("meta/update").onSnapshot(s => { if (s.exists) addMeta(s.data()); }, () => {}); d.doc("meta/seen").onSnapshot(s => { if (s.exists) addSeen(s.data().bars); }, () => {});
  if (!u) return; uid = await u.id(); if (!uid) return; const col = d.collection("data/users/" + uid), take = s => {
    const got = {}, fresh = !s.metadata?.fromCache, was = cur && JSON.stringify(mine(cur)); s.docs.forEach(x => got[x.id] = { ...x.data() }); let ch = false;
    if (got.rally && my.rally) { const c = got.rally.won || [], w = [...new Set([...c, ...(my.rally.won || [])])]; if (w.length > c.length) { got.rally = { ...got.rally, won: w }; if (JSON.stringify(my.rally) !== JSON.stringify(got.rally)) my.rally = got.rally; pend.add("rally"); if (live) later("rally"); } else if (!busy.has("rally")) pend.delete("rally"); unsent(); } // 成就只增不减
    for (const k in got) if (!pend.has(k) && JSON.stringify(my[k]) !== JSON.stringify(got[k])) { my[k] = got[k]; ch = true; }
    if (fresh && !live) { live = true; for (const k in my) if (!got[k]) pend.add(k); unsent(); for (const k of pend) later(k, 200); }
    if (!ch) return; store.set("gg-my", JSON.stringify(my)); draw(); rally.merged(); if (cur && was !== JSON.stringify(mine(cur))) refresh();
  };
  col.onSnapshot(take, () => {}); setTimeout(() => { if (!live) col.get().then(take).catch(() => {}); }, 1e4);
}
let tt; const toast = (s, act, fn) => { const e = $("toast"); e.textContent = s; if (act) { const b = document.createElement("button"); b.textContent = act; b.onclick = () => { e.hidden = true; fn(); }; e.append(b); } ($("room").open ? $("room") : $("book").open ? $("book") : document.body).append(e); e.hidden = false; clearTimeout(tt); tt = setTimeout(() => { e.hidden = true; document.body.append(e); }, act ? 6000 : 3600); };

async function speak(l) {
  if (!base[l]) { const o = await js(`list.${l}.json`); base[l] ||= o; } store.set("gg-lang", l); words(l); fresh(); drawMap(); draw(); if (!weak()) requestAnimationFrame(() => setTimeout(fonts, 0, l)); drawNews(); rally.draw(); if (scene) onNear(...nearL); if (env) onLight(env); if (cur) menus(l, {}); refresh(); if (!cur) requestAnimationFrame(() => setTimeout(() => { menus(l); refs(); })); // 名錄先畫出來，招牌先走
}

function words(l) {
  lang = l; document.documentElement.lang = TAG[l]; for (const e of document.querySelectorAll("[data-t]")) e.textContent = t(e.dataset.t); nameTab(by[cur]); $("locN").textContent = local ? t("rLoc") : ""; about(); label(); if (!bars.length) { $("kinds").textContent = t("kinds"); if ($("wait")) $("wait").firstChild.data = t("wait"); } if ($("load").textContent) $("load").textContent = t("loading"); $("q").placeholder = t("find");
  for (const [i, k] of [["q", "find"], ["view", "tapGo"], ["fwd", "fwd"], ["bck", "back"], ["lft", "turnL"], ["rgt", "turnR"], ["clock", "clock"], ["bookB", "rBtn"]]) $(i).setAttribute("aria-label", t(k)); for (const e of document.querySelectorAll("[data-aboutx],[data-bookx]")) e.setAttribute("aria-label", t("close"));
  $("lang").innerHTML = Object.entries(G.langs).map(([k, n]) => `<option value="${k}"${k === l ? " selected" : ""}>${n}</option>`).join(""); $("rules").innerHTML = (G.rules[l] || G.rules.zh).map(([a, b]) => `<li><b>${esc(a)}</b>${esc(b)}</li>`).join(""); $("srcNote").textContent = G.srcNote[l] || G.srcNote.zh; $("srcs").innerHTML = G.srcs.map(([a, u]) => `<a href="${safe(u)}" target="_blank" rel="noopener"${/[ぁ-ヿ一-鿿]/.test(a) ? ' lang="ja"' : ""}>${esc(a)}</a>`).join("");
}


let trailP = null;
const rally = GGRally({ t, esc, by, sn, where, img, mine, save: (i, v) => { save(i, v); draw(); }, X, icon, signs: new Proxy({}, { get: (_, k) => signs[k] }), safe, dtext, get bars() { return bars; }, get lang() { return lang; }, get cur() { return cur; }, frontOf: i => frontOf(i), shut: () => shut(), only: o => { wipe(); st.set = o; draw(); land(); }, look: () => look(), book: on => bookUp(on),
  get scene() { return scene; }, get local() { return local; }, toast: (...a) => toast(...a), go: k => { if (scene) Street.go(k); }, walk: i => { bookUp(false); shut(); if (scene) { look(); Street.focus(i); } else setTimeout(() => goTo($("scene")), 60); }, path: (l, nx) => { trailP = l && { l, nx }; trailDraw(); }, again: stamped => { refresh(true); if (stamped) $("room").querySelector(".punch .seal")?.classList.add("hit"); } });

function trailDraw() { for (const e of document.querySelectorAll(".trl")) e.remove(); if (!trailP || !CT) return; const { l, nx } = trailP, mid = i => { const f = doorOf(i); return [(f.a[0] + f.b[0]) / 2, (f.a[1] + f.b[1]) / 2]; }; let d = "", q = null; if (!scene) d = "M" + l.map(i => { const p = mid(i); return `${p[0].toFixed(1)} ${(-p[1]).toFixed(1)}`; }).join("L"); else l.forEach(i => { const r = Street.route(i, q); if (r) d += "M" + r.p.map(p => `${p[0].toFixed(1)} ${(-p[1]).toFixed(1)}`).join("L"); q = i; }); for (const s of document.querySelectorAll("#mini svg,#map svg")) { const g = document.createElementNS("http://www.w3.org/2000/svg", "g"); g.setAttribute("class", "trl"); g.innerHTML = `<path d="${d}"/>` + l.map((i, k) => { const p = mid(i); return `<g class="${mine(i).been ? "on" : i === nx ? "now" : ""}"><circle cx="${p[0]}" cy="${-p[1]}" r="1.700"/><text x="${p[0]}" y="${-p[1] + .72}">${k + 1}</text></g>`; }).join(""); s.insertBefore(g, s.querySelector("#you")); } }

const shop = GGShop({ t, esc, nm, X, mine, signs: new Proxy({}, { get: (_, k) => signs[k] }), img, where, icon, links, handle, hours, open, floor, tonight, nyOn, nyDays, strips, refs: refsOf, spot, beside, todayH, cost, dtext, gl, safe, rally, tokyo, by, seenOn, get lang() { return lang; }, get CT() { return CT; }, get local() { return local; }, get scene() { return scene; } });



let lastX = [0, 0, 0]; addEventListener("click", e => { const [at, x, y] = lastX; if (e.detail && e.timeStamp - at < 500 && Math.hypot(e.clientX - x, e.clientY - y) < 24) { e.preventDefault(); return e.stopPropagation(); } if (e.target.closest?.("[data-x],[data-bookx],[data-aboutx]")) lastX = [e.timeStamp, e.clientX, e.clientY]; }, true);
document.addEventListener("click", e => {
  const b = e.target.closest("button,dialog"); if (!b) return; const d = b.dataset; if (b.id === "room") { if (e.target === b && e.clientX < b.getBoundingClientRect().left) shut(); return; }
  if ("share" in d && by[cur]) {
    const url = "https://goldenkun-guide.github.io/" + cur + ".html?v=" + $("edition").textContent, title = by[cur].n;
    const [done, manual] = {hk:["已複製店舖連結","複製店舖連結"],zh:["已复制店铺链接","复制店铺链接"],ja:["お店のリンクをコピーしました","お店のリンクをコピー"],ko:["가게 링크를 복사했어요","가게 링크 복사"],en:["Bar link copied","Copy bar link"]}[lang];
    (async () => {
      if (navigator.share) {
        try { await navigator.share({title, url}); return; }
        catch (err) { if (err.name === "AbortError") return; }
      }
      try { await navigator.clipboard.writeText(url); toast(done); }
      catch { window.prompt(manual, url); }
    })();
    return;
  }
  if (d.id) enter(d.id); else if (d.to) enter(d.to); else if ("x" in d) shut(); else if (d.s) street(d.s); else if (b.id === "three") st.three && st.set?.k === "tonight" ? step3() : pick3(); else if ("again" in d) { menus(lang, {}); refs({}); refresh(); } else if (d.m) { const a = X(by[cur]).m[+d.m]; for (const e of $("room").querySelectorAll("[data-m]")) e.setAttribute("aria-selected", e === b); $("dish").innerHTML = dish(a); snug($("dish")); } else if ("go3" in d) { const id = cur; shut(); bookUp(false); look(); Street.focus(id); }
  else if (d.g || d.f) { const s = d.g ? st.g : st.f, k = d.g || d.f; if (st.three) st.set = null; st.three = null; s.has(k) ? s.delete(k) : s.add(k); if (d.g && innerWidth <= 760) st.open = false; draw(); if (d.g && innerWidth <= 760 && s.has(k)) { $("quick").scrollLeft = 0; document.querySelector("main").scrollIntoView(); } (document.querySelector(d.g ? st.open ? `#chips [data-g="${k}"]` : `#quick [data-g="${k}"]` : `#quick [data-f="${k}"]`) || $("kinds")).focus({ preventScroll: true }); }
  else if ("clear" in d) { wipe(); draw(); if (!e.detail) $("saved").focus({ preventScroll: true }); } else if ("three" in d) step3();
  else if ("keep" in d) { const on = !mine(cur).keep; b.querySelector("span").textContent = t(on ? "kept" : "keep"); b.setAttribute("aria-pressed", on); save(cur, { keep: on }); draw(); if (on && local && !full && !store.get("gg-told")) { store.set("gg-told", "1"); toast(t("told"), t("told2"), () => { shut(); guide(); $("abD").querySelector(".kp").previousElementSibling.scrollIntoView(); }); } } else if ("to1" in d) { const p = $("room").querySelector("[data-punch]"); $("room").querySelector(".punch")?.scrollIntoView({ block: "center" }); p?.click(); }
});

document.addEventListener("click", e => { const a = e.target.closest("a[data-map]"); if (!a) return; e.preventDefault(); const m = document.querySelector(".map"); if (m.hidden) return; leap = [scrollY, mark(), !e.detail && (a.closest("#streets") ? "#streets [data-map]" : ".skip")]; layer(); goTo(m); if (!e.detail) m.focus({ preventScroll: true }); });

document.addEventListener("focusin", e => { const r = e.target.matches(":focus-visible") && e.target.closest(".rail,#quick,#streets,.rtab"); if (!r) return; const a = r.getBoundingClientRect(), b = e.target.getBoundingClientRect(), n = Math.min(b.left - a.left - 16, 0) || Math.max(b.right - a.right + 16, 0); if (n) r.scrollLeft += n; });

document.addEventListener("keydown", e => { const a = e.target.closest?.("[role=tab]"), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!a || !d) return; const l = [...a.parentElement.querySelectorAll("[role=tab]")], n = l[(l.indexOf(a) + d + l.length) % l.length], k = keyOf(n); e.preventDefault(); n.focus(); n.click(); if (!n.isConnected) document.querySelector(k)?.focus(); });
$("room").addEventListener("input", e => { if (e.target.id === "memo") save(cur, { note: e.target.value }); }); $("room").addEventListener("change", e => { if (e.target.id === "memo") { rally.noted(); draw(); } }); $("room").addEventListener("close", () => { if ($("room").open) return; const was = cur; ($("book").open ? $("book") : document.body).append($("toast"));
  setTimeout(() => { const a = document.activeElement; if (!was || a && a !== document.body && a !== $("book") && !$("room").contains(a)) return; const l = [...$($("book").open ? "rally" : "list").querySelectorAll(`[data-id="${was}"]`)]; (l.find(e => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }) || l[0])?.focus({ preventScroll: true }); }, 0);
  cur = null; nameTab(); if (scene) Street.shift(0); layer(); if (stale) steady(was); });
for (const k of ["bookB", "bookL"]) $(k).addEventListener("click", () => bookUp(true)); $("book").addEventListener("click", e => { if (e.target === $("book") || e.target.closest("[data-bookx]")) bookUp(false); }); $("book").addEventListener("close", () => { document.body.append($("toast")); layer(); }); $("scene").addEventListener("keydown", e => { if (e.key === "Escape" && big()) { wide(false); $("bigB").focus({ preventScroll: true }); } }); $("bigB").addEventListener("click", e => { e.stopPropagation(); /* 改字之后原来的字已不在页上，不能再传给街景 */ const on = !big(); wide(on); if (on) goTo($("scene")); else if (toMark(back)) $("list").querySelector(`[data-id="${back[0]}"]`).focus({ preventScroll: true }); back = null; });

const about = () => { const a = G.about[lang]; $("abB").innerHTML = `<span>${esc(a.b)}</span>`; $("abB").setAttribute("aria-label", a.b); $("abD").innerHTML = `<div class="me"><img src="${ver("icon.svg")}" alt=""><b id="abN">${a.n.split(" ").map(x => `<span>${esc(x)}</span>`).join(" ")}</b><span>${esc(a.s)}${$("edition") ? " · " + esc($("edition").textContent) : ""}</span></div><h3>${esc(a.h)}</h3>${a.p.map(p => `<p>${esc(p)}</p>`).join("")}<h3>${esc(a.u)}</h3><dl>${a.l.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl><p class="no">${esc(a.w)}</p><details><summary>${esc(a.r)}</summary><ol>${(G.rules[lang] || G.rules.zh).map(([k, v]) => `<li><b>${esc(k)}</b>${esc(v)}</li>`).join("")}</ol></details>${local ? `<h3>${esc(a.k)}</h3><ul class="kp">${a.kp.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<h3>${esc(t("sibH"))}</h3><div class="sib">${$("sib").outerHTML.replace(' id="sib"', "")}</div><h3>${esc(a.g)}</h3><p class="ask">${esc(a.m)} <a href="https://www.instagram.com/goldenkun.guide" target="_blank" rel="noopener">@goldenkun.guide</a></p>`; };
const guide = () => { about(); layer(); $("about").showModal(); $("about").scrollTop = 0; };
for (const e of document.querySelectorAll("[data-about]")) e.addEventListener("click", v => { v.stopPropagation(); guide(); });
$("about").addEventListener("close", layer); $("about").addEventListener("click", e => { if (e.target === $("about") || e.target.closest("[data-aboutx]")) $("about").close(); });

$("fly").addEventListener("click", e => { const h = [...document.querySelectorAll("#list h3[data-k]")].filter(e => e.getBoundingClientRect().top < innerHeight * .55).pop(), k = h?.dataset.k || "gate"; look(); Street.go(k); if (!e.detail) $("bigB").focus({ preventScroll: true }); });
new IntersectionObserver(([e]) => { $("fly").hidden = e.isIntersecting || !scene; if (!e.isIntersecting) back = null; }, { rootMargin: "-60px 0px 0px" }).observe($("scene")); $("scene").addEventListener("click", e => { if (scene && !$("scene").classList.contains("big") && !e.target.closest("button,select")) wide(true); });

const results = () => { clearTimeout(dq); draw(); if (none()) rest(); $("sug").hidden = true; $("q").blur(); goTo($("count"), { block: "start" }); };
$("q").addEventListener("keydown", e => { if (e.key === "Enter" && !e.isComposing) results(); else if (e.key === "Escape" && !$("sug").hidden) { e.preventDefault(); $("sug").hidden = true; } else if (e.key === "ArrowDown" && !$("sug").hidden) { e.preventDefault(); $("sug").querySelector("button")?.focus(); } });
$("sug").addEventListener("keydown", e => { const l = [...$("sug").querySelectorAll("button")], i = l.indexOf(document.activeElement); if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); (l[i + (e.key === "ArrowDown" ? 1 : -1)] || $("q")).focus(); } else if (e.key === "Escape") { $("q").focus(); $("sug").hidden = true; } });
$("sug").addEventListener("click", e => { if (e.target.closest("[data-all]")) results(); else if (e.target.closest("[data-id]")) $("sug").hidden = true; });
$("q").addEventListener("focus", () => { hints(); watch(); }); document.addEventListener("pointerdown", e => { if (!e.target.closest(".tool")) $("sug").hidden = true; }); document.querySelector(".tool").addEventListener("focusout", e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) $("sug").hidden = true; });

let dq; const none = () => find() && !find().m.size, typed = e => {
  st.q = e.target.value; if (!bars.length) return; if (st.three) st.set = null; st.three = null; const y = document.querySelector("main").getBoundingClientRect().top, mid = e.isComposing; if (st.q && (innerWidth <= 760 && y > 4 || $("count").getBoundingClientRect().top < 74)) scrollTo(0, scrollY + y + 1);
  const raw = mid && /^[ -~]*$/.test(st.q); if (!mid || !none()) hints(); clearTimeout(dq); dq = setTimeout(() => { draw(); if (none() && !raw) rest(); }, !mid || !none() ? 180 : raw && /zh|hk/.test(lang) ? 2500 : 900);
}; $("q").addEventListener("input", typed); $("q").addEventListener("compositionend", typed);
$("kinds").addEventListener("click", () => { const far = $("quick").getBoundingClientRect().bottom < 0; st.open = far || !st.open; $("chips").hidden = !st.open; $("kinds").setAttribute("aria-expanded", st.open); if (far) $("chips").scrollIntoView({ block: "start" }); }); $("saved").addEventListener("click", () => { st.mine = !st.mine; if (st.three) st.set = null; st.three = null; draw(); });

let wish = 0; $("lang").addEventListener("change", e => {
  const s = e.target, l = s.value, n = ++wish, last = () => n === wish, no = e => { if (!last()) return; wish++; bad(e); s.classList.remove("busy"); s.value = lang; toast(t("loadBad"), t("retry"), () => { s.value = l; s.dispatchEvent(new Event("change")); }); };
  s.classList.add("busy"); if (!base[l]) setTimeout(() => base[l] || no("slow"), 15e3); (base[l] ? Promise.resolve() : js(`list.${l}.json`).then(o => { base[l] ||= o; })).then(() => last() && speak(l).then(() => s.classList.remove("busy"))).catch(no);
});
$("clock").addEventListener("input", e => { manual = true; scene && Street.time(e.target.value / 60); }); $("nowB").addEventListener("click", () => { manual = false; scene && Street.time(null); });
for (const [i, v] of [["fwd", 1], ["bck", -1], ["lft", 0], ["rgt", 0]]) { const b = $(i); let tm2 = 0; const go = () => { if (v) Street.hold(v); else { const f = () => Street.turn(i === "lft" ? .07 : -.07); f(); tm2 = setInterval(f, 30); } }, no = () => { clearInterval(tm2); v && Street.hold(0); }; b.addEventListener("pointerdown", e => { e.preventDefault(); if (!scene) return; go(); try { b.setPointerCapture(e.pointerId); } catch {} }); for (const x of ["pointerup", "pointercancel", "lostpointercapture", "blur", "keyup"]) b.addEventListener(x, no); b.addEventListener("keydown", e => { if (/^(Enter| )$/.test(e.key) && !e.repeat) { e.preventDefault(); go(); } }); b.addEventListener("contextmenu", e => e.preventDefault()); }

let aim = ""; const mapHit = e => { const d = e.target.dataset || {}, b = by[d.id]; if (b) { if (e.type === "click" && aim !== d.id && matchMedia("(pointer:coarse)").matches) { aim = d.id; toast(`${b.n}　${where(b)}`, t("rOpen"), () => enter(d.id)); } else { $("toast").hidden = true; enter(d.id); } } else if (d.s) { street(d.s); if (scene) look(); } else if (d.p) rally.place(d.p); }; $("map").addEventListener("click", mapHit); $("map").addEventListener("keydown", e => { if (/^(Enter| )$/.test(e.key)) { e.preventDefault(); mapHit(e); } });
for (const ev of ["pointerover", "focusin"]) $("map").addEventListener(ev, e => { const b = by[e.target.dataset?.id]; $("mapN").textContent = b ? `${b.n}${lang === "en" ? ": " : "："}${X(b).d}` : t("planP"); });
addEventListener("claude:export", e => e.detail.setRows("#list", bars.map(b => { const x = X(b); return { "店名": b.n, [t("where")]: where(b), "♪": x.d, "…": x.l || "", [t("h")]: hours(b) || x.h || "", [t("c")]: x.c || "", [t("p")]: x.p || "", [t("w")]: x.w || "", [t("menu")]: (x.m || []).map(m => m[1] + (m[7] ? ` (${m[7]})` : "") + (m[3] ? ` ${m[3]}` : "")).join("; "), X: b.k?.x ? "https://x.com/" + b.k.x : "", Instagram: b.k?.ig ? "https://www.instagram.com/" + b.k.ig : "", [t("home")]: b.k?.hp || "", [t("src")]: (b.r || []).map(r => r[1]).join(" "), [t("saved")]: mine(b.id).keep ? "✓" : "", [t("rPunch")]: mine(b.id).been ? mine(b.id).at || "✓" : "", [t("memo")]: mine(b.id).note || "" }; }).concat(rally.extras().map(x => ({ "店名": x.n, [t("where")]: x.f, [t("home")]: x.u || "", [t("rPunch")]: x.at })))));

const plan = o => { CT = o; for (const e of document.querySelectorAll("#plan,#streets [data-map]")) e.hidden = false; };

const weak = () => { const cn = navigator.connection, e = performance.getEntriesByType("resource").find(e => /\/list\.\w\w\.json/.test(e.name)), z = e?.transferSize ?? 1e5, slow = !!e && (z > 2e4 ? e.duration > 780 : z > 0 && e.duration > 400); if (slow || e?.transferSize > 2e4) store.set("gg-slow", slow ? Date.now() : 0); return !!(cn?.saveData || /2g|3g/.test(cn?.effectiveType || "") || slow || Date.now() - store.get("gg-slow") < 36e5); };

async function town() {
  const want = readS("gg-big"), poor = !want && weak(), flat = () => { $("load").hidden = true; $("scene").classList.add("flat"); if (!cur) toast(t("no3d")); };

  const line = () => { const c = new AbortController(), s = setTimeout(() => c.abort(), 5e3); return fetch("live.json", { cache: "no-store", signal: c.signal }).then(r => r.ok, () => false).finally(() => clearTimeout(s)); }, retry = async () => { for (;;) { park(true); await tapped(); $("bigB").textContent = t("loading"); if (window.claude || await line()) break; toast(t("loadBad")); } keepS("gg-big", 1); location.reload(); };
  if (!window.DecompressionStream || !window.WebGL2RenderingContext) return flat(); if (poor) { park(true); await tapped(); park(false); } keepS("gg-big", 0); $("load").textContent = t("loading");
  const firstPaint = !cur && !want && !poor && innerWidth < 800 ? new Promise(r => requestAnimationFrame(() => setTimeout(r, 750))) : null;
  const scripts = Promise.all([...document.querySelectorAll("script[type=later]")].map(e => new Promise(k => { const s = document.createElement("script"); s.fetchPriority = "low"; s.src = e.src; s.onload = s.onerror = k; document.head.append(s); })));
  for (let n = 0; n < 12 && !want && !poor && $("list").querySelector("img[data-k]") && !$("list").querySelector("img[src]"); n++) await new Promise(r => setTimeout(r, 100)); // 先讓頭一批招牌到，最多等 1.2 秒
  await scripts; if (!window.THREE || !window.Street) return retry(); // 檔案載不到，不是手機的問題
  if (firstPaint) await firstPaint;

  for (let n = 0; n < 16 && cur && !$("shot")?.classList.contains("preview"); n++) await new Promise(r => setTimeout(r, 100));
  if (cur) await new Promise(r => requestAnimationFrame(() => setTimeout(r, 0)));
  scene = await Street.init($("view"), { lite: true, ver, bar: i => by[i], sign: async id => by[id] ? blobOf(sign(by[id])) : fetch(ver(`${id}.webp`)).then(r => r.ok ? r.blob() : null), onPick: enter, onNear, onPos, onLight, onStreet: k => { for (const e of $("streets").children) e.classList.toggle("at", e.dataset.s === k); }, onReady: tx => { if ($("load").hidden) return; $("load").hidden = true; canShoot = true; if (cur) snap(420); let ok = !tx; tx?.then(() => { ok = true; }); const t0 = Date.now(), go = () => (tx ? !ok : Street.busy) && Date.now() - t0 < (tx && !big() ? 20000 : 5000) ? setTimeout(go, 150) : ($("view").classList.add("on"), Street.sway(!big())); go(); }, onHover: id => { const e = $("view"), n = by[id]?.n || ""; if (e.title !== n) e.title = n; e.style.cursor = n ? "pointer" : ""; }, onLost: () => { wide(false); scene = false; $("mini").hidden = true; rally.draw(); refresh(); retry(); } }).catch(e => { console.error("street", e); return false; });
  if (!scene) return !CT && $("view").getContext("webgl2")?.getExtension("EXT_color_buffer_float") ? retry() : flat(); /* 街圖載不到，不是手機的問題 */ plan(Street.data); drawMap(); marks(); mini(); label(); rally.draw(); if ((want || poor) && $("scene").getBoundingClientRect().bottom > 80) { wide(true); if (document.activeElement === document.body) $("bigB").focus({ preventScroll: true }); } else Street.sway(true);
  if (cur) { Street.shift(innerWidth > 1000 ? 310 : 0); Street.focus(cur); refresh(); } else if (st.s !== "all") Street.go(st.s); else home();
}

const hold = m => { toMark(m); if (!window.ResizeObserver) return; let Y = scrollY, frame = 0;
  const o = new ResizeObserver(() => {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      if (scrollY !== Y) return o.disconnect();
      toMark(m); Y = scrollY;
    });
  });
  o.observe(document.body); setTimeout(() => { o.disconnect(); cancelAnimationFrame(frame); }, 6e3); };
const start = async keep => {

  if (!window.claude) history.scrollRestoration = "manual"; words(lang); const city = js("city.json", { priority: "high" }).then(data => {
    if (!CT) CT = data;
    return data;
  }).catch(bad);
  const l0 = lang, SJ = js("signs.json").catch(e => { bad(e); return {}; }); let a, x;
  try { [a, x] = await Promise.all([js("shops.json"), js(`list.${l0}.json`)]); } catch (e) { bad(e); $("list").innerHTML = `<p class="none" data-t="loadBad">${t("loadBad")}</p><button class="b" data-t="retry">${t("retry")}</button>`; $("list").querySelector("button").onclick = () => location.reload(); return; }
  base[l0] = x; bars = a; bars.forEach(b => { b.g ||= []; b.a ||= {}; by[b.id] = b; if (b.until && !b.st && tokyo().iso > b.until) b.st = "paused"; });  /* until：已公布在現址營業到哪一天 */ cite(window.GR); st.q = $("q").value ||= keep.q || ""; st.g = new Set((keep.g || []).filter(k => G.genres[k])); st.f = new Set((keep.f || []).filter(k => FL[k])); st.open = !!keep.open; st.mine = !!keep.mine; if (G.streets[keep.s]) st.s = keep.s;
  signs = await Promise.race([SJ, new Promise(k => setTimeout(k, 800, signs))]); await speak(lang); if (st.q && !find().m.size) rest(); const h = location.hash.slice(1), y = readS("gg-y"); if (y && scrollY < 10 && (document.wasDiscarded || performance.getEntriesByType("navigation")[0]?.type !== "navigate")) toMark(y[1]) ? hold(y[1]) : scrollTo(0, y[0]); by[h] ? enter(h) : layer();
  let lt; const late = (q, f) => o => { f(o); document.querySelectorAll(q).forEach(e => { e.hidden = false; }); clearTimeout(lt); lt = setTimeout(() => { drawMap(); marks(); rally.draw(); refresh(); }, 80); };
  sync(); SJ.then(o => { if (o !== signs) { signs = o; draw(); refresh(); } }); city.then(data => {
    if (!data) return;
    plan(CT || data);
    if (!$("map").querySelector("[data-id]")) { drawMap(); marks(); refresh(); }
  }).catch(bad); js("rally.json", LOW).then(late(".rx", o => rally.load(o))).catch(bad); js("news.json", LOW).then(o => { addNews(o.news, true); if (!meta.at) addMeta(o.meta); }).catch(bad); if (!base.en) js("text.en.json", LOW).then(o => { base.en = o; menuIn("en"); }).catch(bad);
  tick(); setInterval(tick, 2e4); document.addEventListener("visibilitychange", tick); addEventListener("pageshow", tick); town();
};

addEventListener("pageshow", e => { if (e.persisted) setTimeout(() => { $("q").value = st.q; const y = readS("gg-y"); if (y && scrollY < 10 && !toMark(y[1])) scrollTo(0, y[0]); }); });
const leave = () => { if (bars.length) keepS("gg-y", [scrollY, mark()]); }; addEventListener("pagehide", leave); document.addEventListener("visibilitychange", () => document.hidden && leave());
const hot = window.claude?.hot; hot?.snapshot?.(() => ({ q: st.q, mine: st.mine, open: st.open, g: [...st.g], f: [...st.f], s: st.s })); hot?.ready ? hot.ready(d => start(d || {})) : start(hot?.data ?? readS("gg-st") ?? {});
}
