"use strict";
// 店里那一页：封面是这家店晚上八点的门面，往下是酒牌、营业、故事、渊源、位置。
window.GGShop = c => {
const { t, esc, X, mine, signs, img, where, icon, links, handle, hours, open, strips, spot, beside, todayH, cost, dtext, gl, safe, rally, tokyo, by } = c;
// 从招牌颜色取一支看得清的灯光色
function tone(h) {
  const n = parseInt((h || "#ffcf8a").slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, M = Math.max(r, g, b) / 255, m = Math.min(r, g, b) / 255, d = M - m, l = (M + m) / 2; let s = d ? d / (1 - Math.abs(2 * l - 1) || 1) : 0, H = 0;
  if (d) H = M === r / 255 ? ((g - b) / 255 / d + 6) % 6 : M === g / 255 ? (b - r) / 255 / d + 2 : (r - g) / 255 / d + 4; H *= 60; if (s < .14 || l > .93 || l < .07) { H = 36; s = .8; }
  return `--g:hsl(${H.toFixed(0)} ${Math.min(95, s * 100).toFixed(0)}% 58%);--k1:hsl(${H.toFixed(0)} ${Math.min(82, 34 + s * 42).toFixed(0)}% ${H > 215 && H < 292 ? 80 : 74}%);--k2:hsl(${H.toFixed(0)} ${Math.min(72, 34 + s * 34).toFixed(0)}% ${H > 38 && H < 200 ? 27 : 36}%);--h:${H.toFixed(0)}`;
}
// 开业年份已经用大字写了，故事里单独一句“某年开业”就不再重复
const BORN = /^(\d{4}年(\d+月)?(\d+日)?(开业|開業|開店|オープン)。|Opened (in|on) [A-Za-z0-9 ,]+\.|\d{4}년( ?\d+월)?( ?\d+일)?에 문을 열었다\.)\s*/;
const wide = s => [...s].reduce((a, x) => a + (/[\u2e80-\uffef]/.test(x) ? 1 : /[A-Z]/.test(x) ? .68 : .52), 0), size = n => { const w = wide(n), l = Math.max(...n.split(/\s+/).map(wide)); return w <= 4 ? 66 : w <= 6.5 ? 56 : w <= 10 ? 44 : w <= 16 || l <= 8 ? 36 : 29; };
const hm = x => { const h = Math.floor(x); return `${h % 24 === 0 && h ? "24" : h % 24}:${String(Math.round((x - h) * 60)).padStart(2, "0")}`; };

function time(b, x, yr) {
  const n = tokyo(), H = hours(b) || x.h; if (!H) return `<p class="dim">${t(links(b).length ? "noHours" : "noHours0")}</p>`; const src = b.oh ? [b.oha ? t("ownD", { d: dtext(b.oha) }) : b.ohx ? t("own") : yr].filter(Boolean).join("") : yr, R = b.oh ? b.oh.filter(o => o.d.includes(n.wd)).flatMap(o => o.r) : null, A = 11, Z = 31, k = h => (Math.max(A, Math.min(Z, h)) - A) / (Z - A) * 100;
  return `<div class="hrs">${R ? `<p class="now"><small>${t("today")}</small>${R.length ? R.map(([a, z]) => z - a >= 24 ? "<b>24h</b>" : `<b>${hm(a)}</b><i>–</i><b>${hm(z)}</b>`).join(`<i>/</i>`) : `<b class="of">${t("offToday")}</b>`}</p><div class="ax" aria-hidden="true"><div class="ln">${R.map(([s, e]) => `<i style="left:${k(s)}%;width:${k(e) - k(s)}%"></i>`).join("")}<b style="left:${k(n.h < 11 ? n.h + 24 : n.h)}%"></b></div><div class="tk">${[12, 15, 18, 21, 24, 27, 30].map(h => `<span style="left:${k(h)}%">${h > 24 ? h - 24 : h}</span>`).join("")}</div></div>` : ""}<p class="wk">${esc(H)}${x.c ? `<br>${t("c")}${/^(en|ko)$/.test(c.lang) ? ": " : "："}${esc(x.c)}` : ""}</p>${src ? `<p class="dim">${esc(src)}</p>` : ""}</div>`;
}
// 左右楼上楼下，照实际方位摆
function near(b) {
  const N = Object.fromEntries(beside(b)), cell = (k, z) => z ? `<button data-to="${z.id}" class="${k}${mine(z.id).been ? " done" : ""}"><span class="t${signs[z.id]?.lt ? " lt" : ""}">${img(z)}</span><small>${t(k)}</small><b lang="ja">${esc(z.n)}</b></button>` : "";
  return Object.keys(N).length ? `<section><h3>${t("besides")}</h3><div class="nb">${cell("nu", N.nu)}${cell("nl", N.nl)}<div class="me"><span class="t${signs[b.id]?.lt ? " lt" : ""}">${img(b)}</span><small>${t("thisOne")}</small></div>${cell("nr", N.nr)}${cell("nd", N.nd)}</div></section>` : "";
}

function html(b) {
  const x = X(b), m = mine(b.id), s = signs[b.id] || {}, on = open(b), yr = b.fy === 0 ? t("yrNo") : b.fy && b.fy !== 2026 ? t("yr", { y: b.fy }) : x.fy || "", op = /^(\d{4})年(?:(\d+)月)?(?:(\d+)日)?/.exec(b.op || ""), l = links(b), M = x.m || [], P = rally.ready ? rally.panel(b) : ["", ""], age = op ? tokyo().y - op[1] : 0, gm = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.n + " 新宿ゴールデン街")}`;
  const fact = [["p", x.p || t("noPrice"), x.p ? yr : ""], ["z", x.z], ["e", x.e], ["w", x.w]].filter(f => f[1]), tale = op ? (x.l || "").replace(BORN, "") : x.l || "", L = tale.match(/^.*?(?:[。！？](?![」』”）)])|[.!?](?=\s|$))/)?.[0] || tale, rest = tale.slice(L.length).trim();
  return `<article style="${tone(s.c)}" tabindex="-1" autofocus>
  <div class="cover"><div class="amb" aria-hidden="true"></div><canvas id="shot" aria-hidden="true"></canvas><div class="veil"></div>
   <div class="ttl"><div class="sg ${s.kind || "box"}${s.lt ? " lt" : ""}">${img(b)}</div><h2 lang="ja" style="--fs:${size(b.n)}px">${esc(b.n)}</h2><p class="kana">${esc([x.rn || (c.lang === "zh" || c.lang === "hk" ? b.rn : ""), c.lang === "ja" ? "" : b.y].filter((v, i, a) => v && v !== b.n && a.indexOf(v) === i).join(" · "))}</p></div></div>
  <div class="bar2"><button data-x aria-label="${t("close")}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
  <div class="in">
   <p class="lead">${esc(x.d)}</p>
   <ul class="st">${on === null ? "" : `<li class="${on ? "yes" : "no"}">${t(on ? "nowOpen" : "nowShut")}${todayH(b) ? ` ${esc(todayH(b))}` : ""}</li>`}${cost(x) ? `<li>${esc(cost(x))}</li>` : ""}<li>${esc(where(b))}</li>${b.g.slice(0, 4).map(g => `<li>${esc(gl(window.GGI.genres, g))}</li>`).join("")}${b.a.mem ? `<li>${t("mem")}</li>` : ""}</ul>
   ${x.x ? `<p class="warn">${icon("hand")}<span>${esc(x.x)}</span></p>` : ""}
   <section><h3>${t("hoursT")}</h3>${time(b, x, yr)}</section>
   ${fact.length ? `<section><h3>${t("facts")}</h3><dl class="fx">${fact.map(([k, v, z]) => `<div><dt>${t(k)}</dt><dd>${esc(v)}${z ? `<small>${esc(z)}</small>` : ""}</dd></div>`).join("")}</dl></section>` : ""}
   ${c.CT ? `<section class="loc"><h3>${t("loc")}</h3>${spot(b)}</section>` : ""}
   <div class="go">${l.map(([k, n, u]) => `<a href="${safe(u)}" target="_blank" rel="noopener">${icon(k)}<span><b>${esc(n)}</b>${handle(k, u) ? `<small>${esc(handle(k, u))}</small>` : ""}</span></a>`).join("")}<a href="${gm}" target="_blank" rel="noopener">${icon("map")}<span><b>${t("gmap")}</b></span></a></div>${l.length ? "" : `<p class="dim">${t("noLink")}</p>`}
  </div>
  <section class="wall"><div class="in"><h3>${t("menu")}</h3><p class="dim">${t(M.length ? "menuP" : "noMenu")}</p></div>${M.length ? strips(M) : ""}</section>
  <div class="in">
   ${x.l || op ? `<section class="tale"><h3>${t("story")}</h3>${op ? `<p class="since"><b>${op[1]}</b><span>${(d => c.lang === "en" ? `${t("op")} ${esc(d)}` : `${esc(d)}${c.lang === "ko" ? " " : ""}${t("op")}`)(dtext([op[1], op[2]?.padStart(2, "0"), op[3]?.padStart(2, "0")].filter(Boolean).join("-")))}${age > 1 ? `<br>${t("ageN", { n: age })}` : ""}</span></p>` : ""}${L ? `<p class="first">${esc(L)}</p>` : ""}${rest ? `<p>${esc(rest)}</p>` : ""}</section>` : ""}
   ${near(b)}
   ${P[1]}
   <section><h3>${t("memo")}</h3><textarea id="memo" aria-label="${t("memo")}" placeholder="${t(c.local ? "memoLoc" : "memoPh")}">${esc(m.note)}</textarea></section>
   ${P[0]}
   ${c.local ? `<p class="dim kpn">${t("rLoc")}</p>` : ""}
   <footer>${s.g ? `<p>${t("gen")}</p>` : ""}<p>${esc(t(b.v >= "2026-08" ? "s8" : b.v >= "2026-04" ? "s4" : "s2"))}</p>${c.scene ? `<p>${t("shotN")}</p>` : ""}${(b.r || []).length ? `<details><summary>${t("more")}</summary>${b.r.map(([a, u]) => safe(u) && `<a href="${safe(u)}" target="_blank" rel="noopener">${esc(a)}</a>`).join("")}</details>` : ""}<p class="ask">${t("wrong")} <a href="https://www.instagram.com/goldenkun.guide" target="_blank" rel="noopener">@goldenkun.guide</a></p></footer>
  </div>
  <div class="act"><button data-keep aria-pressed="${!!m.keep}">${icon("heart")}<span>${t(m.keep ? "kept" : "keep")}</span></button><a href="${gm}" target="_blank" rel="noopener">${icon("map")}<span>${t("gmap")}</span></a>${c.scene ? `<button data-go3>${icon("walk")}<span>${t("go3")}</span></button>` : ""}<button class="cl" data-x aria-label="${t("close")}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
  </article>`;
}
return { html, tone };
};
