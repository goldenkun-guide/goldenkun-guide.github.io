"use strict";
// 打卡全制霸：盖章、里程碑、任务、有渊源的路线、同类型的路线、印章帖。
window.GGRally = c => {
const { t, esc, by, sn, where, img, mine, save, X, icon, signs, safe, dtext } = c, $ = id => document.getElementById(id), kv = o => o?.[c.lang] ?? o?.zh ?? "", hash = s => [...s].reduce((h, x) => Math.imul(h ^ x.codePointAt(0), 16777619) >>> 0, 2166136261);
let D = null, tab = "task", book = "ma", more = false, trail = null, quiet = true, step = -1, skipped = new Set();
const all = () => c.bars, ok = id => !!mine(id).been, got = () => all().filter(b => ok(b.id)), id = k => "bar-" + k, gone = i => D.x.gone.includes(+i.slice(4)) || !!by[i]?.st, has = (k, b) => D.x[k].includes(+b.id.slice(4)), tied = r => r.b.map(id).filter(i => by[i]), ids = r => tied(r).filter(i => ok(i) || !by[i].st), nDone = r => ids(r).filter(ok).length, whole = r => ids(r).length > 0 && nDone(r) === ids(r).length, me = () => mine("rally"); // 已結業的店不再算進路線，除非去過
// 过了零点还算前一晚
const night = () => { const p = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit" }).formatToParts(new Date(Date.now() - 6 * 36e5)).map(x => [x.type, x.value])); return `${p.year}-${p.month}-${p.day}`; };

// ---- 任务：每条返回 [已做, 要做, 还能去的店] ----  老铺：有开业年份的看年份（约四十年），没有的才看类型
const yr = b => +(/^\d{4}/.exec(b.op || "") || [0])[0], off = b => gone(b.id) || !!b.a?.mem, left = f => all().filter(b => !ok(b.id) && !off(b) && f(b)).map(b => b.id), any = (n, f) => [Math.min(n, got().filter(f).length), n, left(f)], gs = (...g) => b => b.g.some(x => g.includes(x)), menu = b => X(b).m || [];
const col = b => Math.floor(b.col), house = b => b.s + b.side + col(b), hs = r => r.flatMap(o => o.r);
const TASK = {
  street: () => { const S = [...new Set(all().map(b => b.s))], h = new Set(got().map(b => b.s)); return [h.size, S.length, left(b => !h.has(b.s))]; },
  up: () => any(5, b => /^[234]F/.test(b.f)), base: () => any(3, b => b.f === "B1"), old: () => any(5, b => yr(b) ? yr(b) <= 1988 : b.g.includes("old")), fresh: () => any(3, b => yr(b) >= 2024 || has("fresh", b)),
  eat: () => any(3, b => menu(b).some(m => m[0] === "f") && !has("nofood", b)), tune: () => any(5, gs("rock", "music")), page: () => any(3, gs("book", "film")),
  ask: () => { const n = b => (mine(b.id).note || "").trim(), q = b => !menu(b).length; return [Math.min(3, got().filter(b => q(b) && n(b)).length), 3, [...got().filter(b => q(b) && !n(b)).map(b => b.id), ...left(q)]]; },
  row: () => { let best = 0; const add = []; for (const k of new Set(all().map(b => b.s + b.side))) { const l = all().filter(b => b.s + b.side === k), cs = [...new Set(l.map(col))].sort((a, b) => a - b), on = cs.map(x => l.some(b => col(b) === x && ok(b.id))); let n = 0; on.forEach((v, i) => { n = v ? n + 1 : 0; best = Math.max(best, n); if (!v && (on[i - 1] || on[i + 1])) add.push(...l.filter(b => col(b) === cs[i] && !off(b)).map(b => b.id)); }); } return [Math.min(4, best), 4, add]; },
  house: () => { const h = {}; all().filter(b => b.s !== "mb" && !off(b)).forEach(b => (h[house(b)] ||= []).push(b)); const l = Object.values(h).filter(a => a.length > 1); return [l.some(a => a.every(b => ok(b.id))) ? 1 : 0, 1, l.filter(a => a.some(b => ok(b.id))).flat().filter(b => !ok(b.id)).map(b => b.id)]; },
  day: () => any(1, b => has("day", b) || b.oh && hs(b.oh).some(r => r[0] < 17)), late: () => any(1, b => b.oh && hs(b.oh).some(r => r[1] >= 28 || r[1] - r[0] >= 24)),
  three: () => { const n = {}; got().forEach(b => { const a = mine(b.id).at; if (a) n[a] = (n[a] || 0) + 1; }); return [Math.min(3, Math.max(0, ...Object.values(n))), 3, left(() => true)]; },
  kinds: () => { const h = new Set(got().flatMap(b => b.g)); return [Math.min(8, h.size), 8, left(b => b.g.some(g => !h.has(g)))]; },
  pair: () => { const l = D.ties.filter(r => !r.q && /owner|sister/.test(r.k) && ids(r).length > 1 && !ids(r).some(gone)); return [Math.min(3, l.filter(r => ids(r).every(ok)).length), 3, [...new Set(l.flatMap(ids))].filter(i => !ok(i))]; },
  kin: () => [Math.min(1, D.groups.filter(whole).length), 1, [...new Set(D.groups.flatMap(ids))].filter(i => !ok(i))]
};
const goals = () => D.steps.map(s => ({ ...s, n: s.n || all().filter(b => ok(b.id) || !off(b)).length })), rank = n => goals().filter(s => s.n <= n).pop(), next = n => goals().find(s => s.n > n);

// ---- 印章 ----
const cjk = s => /^[\u3000-\u9fff\uff00-\uffef・ー々〆\s]+$/.test(s);
const short = n => { const p = n.split(/[\s・]+/).filter(w => !/^(bar|the|snack|バー|スナック|酒場|cafe|&)$/i.test(w)); return cjk(n.replace(/\s/g, "")) || p.length < 2 ? (p.join(" ") || n) : p.join(" ").length <= 14 ? p.join(" ") : p[0]; };
function seal(b, big) {
  const h = hash(b.id), n0 = b.n.replace(/[（(].*?[)）]/g, "").replace(/[…‥。、!！]+$/, "").trim(), n = big ? n0 : short(n0), L = [...n], v = cjk(n) && L.length <= 12, per = v ? (L.length <= 5 ? L.length : Math.ceil(L.length / (L.length > 10 ? 3 : 2))) : 0, W = n.split(/[\s・]+/).map(w => [...w].reduce((a, x) => a + (cjk(x) ? 1 : /[HMWＷm@]/.test(x) ? .86 : /[A-Z]/.test(x) ? .72 : .54), 0)), at = mine(b.id).at, dated = big && at, sz = v ? Math.min(33, (dated ? 58 : 76) / per, 68 / Math.ceil(L.length / per)) : Math.min(27, (dated ? 58 : 62) / Math.max(...W, 1.8), (dated ? 48 : 62) / Math.max(1, W.length));
  return `<span class="seal s${h % 3}${big ? " big" : ""}" style="--r:${(h >> 4) % 17 - 8}deg;--fs:${Math.max(8, sz).toFixed(1)}"><b lang="ja" class="${v ? "v" : ""}">${v ? Array.from({ length: Math.ceil(L.length / per) }, (_, i) => `<span>${esc(L.slice(i * per, i * per + per).join(""))}</span>`).join("") : esc(n)}</b>${big && at ? `<i>${at.slice(2).replace(/-/g, ".")}</i>` : ""}</span>`;
}
const chip = (i, rel) => { const b = by[i]; return `<button class="stop${ok(i) ? " done" : ""}" data-id="${i}"><span class="t${signs[i]?.lt ? " lt" : ""}">${img(b)}${ok(i) ? `<u aria-hidden="true">済</u>` : ""}</span><b lang="ja">${esc(b.n)}</b>${rel ? `<small>${esc(rel)}</small>` : ""}</button>`; };
const line = (n, m) => `<span class="pg" role="img" aria-label="${n} / ${m}"><i style="width:${m ? Math.min(100, n / m * 100) : 0}%"></i></span>`;

// ---- 路线：从离拱牌最近的开始，一家接一家走最近的 ----
const pos = i => { const f = c.frontOf(i); return f ? [(f.a[0] + f.b[0]) / 2, (f.a[1] + f.b[1]) / 2] : [0, 0]; }, dist = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]);
function order(l) { const r = [...l], o = []; let p = [-28, -33]; while (r.length) { r.sort((a, b) => dist(p, pos(a)) - dist(p, pos(b))); const x = r.shift(); o.push(x); p = pos(x); } return o; }
const metres = (l, k) => { if (D.metres[k]) return D.metres[k]; let s = 0; for (let i = 1; i < l.length; i++) s += dist(pos(l[i - 1]), pos(l[i])); return Math.max(20, Math.round(s * 1.15 / 10) * 10); };
const find = k => D.groups.find(r => "k:" + r.id === k) || D.types.find(r => "g:" + r.id === k);
const relOf = (i, l) => { const r = D.ties.find(r => r.b.includes(+i.slice(4)) && ids(r).some(x => x !== i && l.includes(x))); return r ? kv(D.kinds[r.k]) : ""; };
function routeCard(r, k, kin) {
  const l = order(ids(r)), n = nDone(r), full = n === l.length, G = kin ? null : all().filter(b => b.g.includes(r.id));
  return `<li class="route${full ? " full" : ""}"><header><h4>${esc(kv(r.n))}</h4><span>${n} / ${l.length}</span></header>${kv(r.w) ? `<p>${esc(kv(r.w))}</p>` : ""}<div class="chain">${l.map(i => chip(i, kin ? relOf(i, l) : "")).join("")}</div><div class="ft"><small>${t("rLen", { m: metres(l, k) })}${G ? ` · ${t("rAll", { n: G.filter(b => ok(b.id)).length, t: G.length })}` : ""}</small>${G ? `<button class="b" data-set="g:${r.id}">${t("rSeeAll")}</button>` : ""}<button class="b go1" data-trail="${k}">${t(full ? "rAgain" : n ? "rCont" : "rGo")}</button></div></li>`;
}

const keyOf = e => { const d = e && e !== document.body && e.dataset, k = d && Object.keys(d)[0]; return k ? `[data-${k.replace(/[A-Z]/g, m => "-" + m.toLowerCase())}="${CSS.escape(d[k])}"]` : ""; };
function keep(root, fn) { const e = root.contains(document.activeElement) ? keyOf(document.activeElement) : ""; fn(); if (e) root.querySelector(e)?.focus({ preventScroll: true }); }
const centre = el => { const s = el?.querySelector("[aria-selected=true],[aria-pressed=true]"); if (s) el.scrollLeft = s.offsetLeft - el.offsetLeft - (el.clientWidth - s.offsetWidth) / 2; };
function draw() {
  if (!D || !$("rally")) return; const n = got().length, T = goals().pop().n, r = rank(n), x = next(n), G = goals();
  const top = `<div class="rtop"><div class="cnt"><b>${n}</b><span>/ ${T}</span></div><div class="rk"><h2 id="bookN">${t("rTitle")}</h2><p>${r ? esc(kv(r.t)) : t("rZero")}${x ? `<span>${t("rNext", { n: x.n - n, t: kv(x.t) })}${nx() ? ` · ${t("xN", { n: nx() })}` : ""}</span>` : ""}</p><div class="track">${line(n, T)}${G.map(s => `<em aria-hidden="true" class="${s.n <= n ? "on" : x && s.n === x.n ? "nx" : ""}" style="left:${s.n / T * 100}%"><s>${s.n}</s></em>`).join("")}</div>${T < all().length ? `<small class="gn">${t("rGoneN", { n: all().length - T, t: all().length })}</small>` : ""}</div><button class="b" data-three>${t("rTonight")}</button></div>`;
  const tabs = [["task", "rTask"], ["kin", "rKin"], ["type", "rType"], ["book", "rBook"]], bar = `<div class="rtab" role="tablist">${tabs.map(([k, l]) => `<button role="tab" data-rt="${k}" aria-selected="${tab === k}">${t(l)}</button>`).join("")}</div>`;
  let body = "";
  if (tab === "task") { const L = Object.keys(TASK).map(k => [k, TASK[k]()]).sort((a, b) => (a[1][0] >= a[1][1]) - (b[1][0] >= b[1][1])); body = `<ul class="tasks">${L.map(([k, [a, m, l]]) => { const d = a >= m; return `<li class="${d ? "fin" : ""}"><div class="mk" aria-hidden="true">${d ? "済" : esc(kv(D.tasks[k].i))}</div><div><h4>${esc(kv(D.tasks[k].n))}</h4><p>${esc(kv(D.tasks[k].d))}</p><div class="pr">${line(a, m)}<span>${a} / ${m}</span></div>${!d && l.length && l.length < T - n ? `<button data-set="t:${k}">${t("rWhich", { n: l.length })}</button>` : ""}</div></li>`; }).join("")}</ul>`; }
  else if (tab === "kin" || tab === "type") { const kin = tab === "kin", L = (kin ? D.groups : D.types).filter(r => ids(r).length), show = more ? L : L.slice(0, 6); body = `<p class="sub">${t(kin ? "rKinP" : "rTypeP")}</p><ul class="routes">${show.map(r => routeCard(r, (kin ? "k:" : "g:") + r.id, kin)).join("")}</ul>${more || L.length <= 6 ? "" : `<button class="b wide" data-more>${t("rMore", { n: L.length - 6 })}</button>`}`; }
  else { const S = Object.keys(window.GGI.streets), L = all().filter(b => b.s === book); body = `<div class="pick">${S.map(s => { const a = all().filter(b => b.s === s); return `<button data-book="${s}" aria-pressed="${s === book}">${esc(sn(s))}<small>${a.filter(b => ok(b.id)).length}/${a.length}</small></button>`; }).join("")}</div><h3 class="bk">${esc(sn(book))}<small>${L.filter(b => ok(b.id)).length} / ${L.length}</small></h3><ul class="book">${L.map(b => `<li><button data-id="${b.id}" aria-label="${esc(b.n)}${ok(b.id) ? ", " + t("rDone") : ""}">${ok(b.id) ? seal(b) : `<span class="slot"></span>`}<small lang="ja">${esc(b.n)}</small></button></li>`).join("")}</ul>`; }
  const e = $("rally"); keep(e, () => e.innerHTML = top + bar + `<div class="rbody" role="tabpanel">${body}</div>`); if ($("book").open) { centre(e.querySelector(".rtab")); centre(e.querySelector(".pick")); }
}

// ---- 店里那一格：盖章和渊源 ----
function panel(b) {
  const m = mine(b.id), k = +b.id.slice(4), R = D ? D.ties.filter(r => r.b.includes(k)) : [];
  return [`<section class="punch${m.been ? " in2" : ""}"><div class="pad">${m.been ? seal(b, true) : `<span class="slot big">${t("rHere")}</span>`}</div><div><h3>${t(m.been ? "rDone" : "rPunch")}</h3><p>${m.been ? t("rNo", { n: got().length, t: goals().pop().n }) : t("rPunchP")}</p>${m.been ? `<label>${t("rDate")}<input type="date" data-at value="${esc(m.at || "")}" min="1960-01-01" max="${night()}"></label><button class="tx" data-undo>${t("rUndo")}</button>` : `<button class="b go1" data-punch>${t("rDo")}</button>`}</div></section>`, R.length ? `<section class="ties"><h3>${t("rTies")}</h3><ul>${R.map(r => `<li><span class="kd">${esc(kv(D.kinds[r.k]))}</span><p>${esc(kv(r.t))}</p>${tied(r).filter(i => i !== b.id).length ? `<div class="chain">${tied(r).filter(i => i !== b.id).map(i => chip(i)).join("")}</div>` : ""}<small>${r.q ? t("rLikely") + " · " : ""}${r.y ? esc(dtext(String(r.y))) + " · " : ""}${r.s.slice(0, 2).filter(s => safe(s[1])).map(s => `<a href="${safe(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(" · ")}</small></li>`).join("")}</ul>${(l => l.length ? `<div class="do">${l.map(r => `<button class="b" data-trail="k:${r.id}">${t("rStart", { t: esc(kv(r.n)) })}<small>${nDone(r)}/${ids(r).length}</small></button>`).join("")}</div>` : "")(D.groups.filter(r => r.b.includes(k)))}</section>` : ""];
}

// ---- 盖章与庆祝 ----
const state = () => { const n = got().length; return [...goals().filter(s => s.n <= n).map(s => "s" + s.n), ...Object.keys(TASK).filter(k => { const [a, m] = TASK[k](); return a >= m; }).map(k => "t:" + k), ...D.groups.filter(whole).map(r => "k:" + r.id), ...D.types.filter(whole).map(r => "g:" + r.id)]; };
function check() { if (!D) return; const had = new Set(me().won || []), now = state(), fresh = now.filter(x => !had.has(x)); if (!fresh.length) return; save("rally", { won: [...new Set([...had, ...fresh])] }); if (!quiet) cheer(fresh); }
function cheer(l) { const s = l.filter(x => x[0] === "s").pop(), g = s && goals().find(a => "s" + a.n === s), it = l.filter(x => x[0] !== "s").map(x => kv(x[0] === "t" ? D.tasks[x.slice(2)].n : find(x).n)); c.toast([g && `${t("rGot", { n: g.n })} · ${kv(g.t)}`, it.length && `${t("rFin")} · ${it.slice(0, 2).join(" / ")}${it.length > 2 ? " …" : ""}`].filter(Boolean).join("　"), t("rSee"), () => { c.shut(); c.book(true); }); }
// 撤掉的章，日期只記到關掉頁面為止：手快撤錯可以找回，下次真的再去就用新的日期
const old = {}; function punch(i, on = true) { if (!i) return; quiet = false; const m = mine(i); save(i, on ? { been: true, at: m.at || old[i] || night(), was: null } : { been: false, at: null, was: null }); old[i] = on ? "" : m.at; if (on) check(); draw(); bar(); if (!on) c.toast(t("rOff"), t("undo"), () => { punch(i); if (c.cur === i) { c.again(); focusIn("[data-undo]"); } }); }

// ---- 周边：区役所通入口、石板路、テルマー湯、停车场、便利店、神社 ----
let spotK = null; const xid = i => "x-" + i, xs = () => D.places.flatMap(p => p.x || []), nx = () => xs().filter(x => ok(xid(x.id))).length;
function cap() {
  const e = $("cap"), P = D?.places.find(p => p.id === spotK); if (!e) return; e.hidden = !P; $("scene").classList.toggle("cap", !!P); for (const b of document.querySelectorAll("[data-p]")) b.setAttribute("aria-pressed", b.dataset.p === spotK); if (!P) return;
  keep(e, () => e.innerHTML = `<button class="cx" data-capx aria-label="${t("close")}"></button><h2>${esc(kv(P.n))}</h2><p>${esc(kv(P.d))}</p>${P.x ? `<details${cap.open ? " open" : ""}><summary>${t("xBars", { n: nx(), t: P.x.length })}</summary><ul>${P.x.map(x => `<li><div><b lang="ja">${esc(x.n)}</b><small>${esc(x.f)} · ${esc(kv(x.w))}${safe(x.u) ? ` · <a href="${safe(x.u)}" target="_blank" rel="noopener">${t("home")}</a>` : ""}</small></div><button data-extra="${x.id}" aria-pressed="${ok(xid(x.id))}">${t(ok(xid(x.id)) ? "rDone" : "rDo")}</button></li>`).join("")}</ul></details>` : ""}<small>${P.s.map(s => `<a href="${safe(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(" · ")}</small>`);
  const d = e.querySelector("details"); if (d) d.addEventListener("toggle", () => cap.open = d.open);
}
const place = k => { spotK = k === spotK ? null : k; cap(); if (spotK) { const far = $("map").contains(document.activeElement); c.book(false); c.look(); c.go(k); if (far) $("cap").querySelector("button").focus({ preventScroll: true }); } };

// ---- 跟着路线走 ----
function bar() {
  const e = $("trail"); if (!e) return; const r = trail && find(trail); e.hidden = !r; if (!r) { c.path(null); return; } const l = order(ids(r)), n = nDone(r), open = l.filter(i => !ok(i)), nx = step >= 0 ? l[step] : open.find(i => !skipped.has(i)) || open[0];
  keep(e, () => e.innerHTML = `<div><small>${esc(kv(r.n))} ${step >= 0 ? step + 1 : n}/${l.length}</small><b>${nx ? `${t("rNx")} <span lang="ja">${esc(by[nx].n)}</span>` : t("rFin")}</b><i>${nx ? esc(where(by[nx])) : ""}</i></div><ol>${l.map((i, k) => `<li class="${i === nx ? "now" : (step >= 0 ? k < step : ok(i)) ? "on" : ""}"></li>`).join("")}</ol><div class="tb">${nx ? `${c.scene ? `<button data-walk="${nx}">${t("rWalk")}</button>` : ""}<button data-id="${nx}">${t("rOpen")}</button>${step >= 0 || open.length > 1 ? `<button data-skip="${nx}"${step >= 0 ? " data-re" : ""}>${t(step >= 0 ? "rNextB" : "rSkip")}</button>` : ""}` : ""}<button class="cx" data-end aria-label="${t("rEnd")}"></button></div>`); c.path(l, nx);
}
function follow(k) { trail = k; skipped = new Set(); step = -1; try { localStorage.setItem("gg-trail", k || ""); } catch {} if (!k) return bar(); spotK = null; cap(); const r = find(k), l = order(ids(r)); if (nDone(r) === l.length) step = 0; bar(); c.walk(step >= 0 ? l[0] : l.find(i => !ok(i)) || l[0]); $("trail").querySelector("button")?.focus({ preventScroll: true }); }
function skip(i) { const l = order(ids(find(trail))); if (step >= 0) { step++; if (step >= l.length) { follow(null); return c.toast(t("rEndT")); } } else { skipped.add(i); if (l.filter(x => !ok(x)).every(x => skipped.has(x))) skipped = new Set([i]); } bar(); const n = step >= 0 ? l[step] : l.find(x => !ok(x) && !skipped.has(x)); if (n && c.scene) c.walk(n); }
const title = k => k === "tonight" ? t("rTonight") : D ? kv(k[0] === "t" ? D.tasks[k.slice(2)].n : D.types.find(r => r.id === k.slice(2)).n) : "", filter = k => ({ k, l: k[0] === "t" ? TASK[k.slice(2)]()[2] : all().filter(b => b.g.includes(k.slice(2))).map(b => b.id) });

// 蓋章、撤掉的掣會互換位置：0.7 秒內在同一間店再按一下，當作手快連按，不算（用事件的時間，手機忙的時候也準）
let tap = -1e4, tapK = ""; const twice = (k, e) => { const r = k === tapK && e.timeStamp - tap < 700; if (!r) { tapK = k; tap = e.timeStamp; } return r; };
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b || !D) return; const d = b.dataset;
  if (d.p) return place(d.p); if ("capx" in d) { spotK = null; return cap(); } if (d.extra) { if (twice(d.extra, e)) return; const i = xid(d.extra), on = !ok(i); save(i, on ? { been: true, at: night() } : { been: false, at: null }); cap(); draw(); return; }
  if (d.rt) { tab = d.rt; more = false; draw(); } else if (d.book) { book = d.book; draw(); } else if ("more" in d) { more = true; draw(); $("rally").querySelectorAll(".route")[6]?.querySelector("button")?.focus({ preventScroll: true }); } else if (d.skip) skip(d.skip);
  else if (d.set) c.only(filter(d.set)); else if (d.trail) follow(d.trail); else if ("end" in d) follow(null); else if (d.walk) c.walk(d.walk);
  else if ("punch" in d || "undo" in d) { if (twice(c.cur, e)) return; const on = "punch" in d; punch(c.cur, on); c.again(on); focusIn(on ? "[data-undo]" : "[data-punch]"); }
});
const focusIn = q => $("room").querySelector(q)?.focus({ preventScroll: true });
// 日期清空了或填了將來的日子：離開那一格時變回已存的
document.addEventListener("focusout", e => { if ("at" in (e.target.dataset || {}) && c.cur) e.target.value = mine(c.cur).at || ""; });
// 打字改日期时浏览器每敲一段就报一次 change：只存，不重画整页
document.addEventListener("change", e => { const v = e.target.value; if (!("at" in (e.target.dataset || {})) || !c.cur || !v || !e.target.validity.valid || v < "1960-01-01" || v > night()) return; save(c.cur, { at: v }); check(); const p = $("room").querySelector(".punch .pad"); if (p) p.innerHTML = seal(by[c.cur], true); draw(); });

return { title, noted: () => { if (!D) return; quiet = false; check(); draw(); }, extras: () => D ? D.places.flatMap(p => (p.x || []).map(x => ({ n: x.n, f: x.f, u: x.u, at: ok(xid(x.id)) ? mine(xid(x.id)).at || "✓" : "" }))) : [], place, get spot() { return spotK; }, orderOf: k => order(ids(find(k))), keys: () => [...D.groups.map(r => "k:" + r.id), ...D.types.map(r => "g:" + r.id)], load: o => { D = o; quiet = true; check(); quiet = false; try { const k = localStorage.getItem("gg-trail"); if (k && find(k) && !whole(find(k))) trail = k; } catch {} draw(); bar(); }, draw: () => { draw(); bar(); cap(); }, places: () => D ? D.places.map(p => [p.id, kv(p.n)]) : [], close: () => { if (spotK) { spotK = null; cap(); } }, merged: () => { quiet = true; check(); quiet = false; draw(); bar(); }, panel, seal, get ready() { return !!D; } };
};
