"use strict";

window.GGShop = c => {
const { t, esc, X, mine, signs, img, where, icon, links, handle, hours, open, strips, spot, beside, todayH, cost, dtext, gl, safe, rally, tokyo, by } = c;

function tone(h) {
  const n = parseInt((h || "#ffcf8a").slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, M = Math.max(r, g, b) / 255, m = Math.min(r, g, b) / 255, d = M - m, l = (M + m) / 2; let s = d ? d / (1 - Math.abs(2 * l - 1) || 1) : 0, H = 0;
  if (d) H = M === r / 255 ? ((g - b) / 255 / d + 6) % 6 : M === g / 255 ? (b - r) / 255 / d + 2 : (r - g) / 255 / d + 4; H *= 60; if (s < .14 || l > .93 || l < .07) { H = 36; s = .8; }
  return `--g:hsl(${H.toFixed(0)} ${Math.min(95, s * 100).toFixed(0)}% 58%);--k1:hsl(${H.toFixed(0)} ${Math.min(82, 34 + s * 42).toFixed(0)}% ${H > 215 && H < 292 ? 80 : 74}%);--k2:hsl(${H.toFixed(0)} ${Math.min(72, 34 + s * 34).toFixed(0)}% ${H > 38 && H < 200 ? 27 : 35}%);--h:${H.toFixed(0)}`;
}

const BORN = /^(\d{4}年(\d+月)?(\d+日)?(开业|開業|開店|オープン)。|Opened (in|on) [A-Za-z0-9 ,]+\.|\d{4}년( ?\d+월)?( ?\d+일)?에 문을 열었다\.)\s*/;
const wide = s => [...s].reduce((a, x) => a + (/[\u2e80-\uffef]/.test(x) ? 1 : /[A-Z]/.test(x) ? .68 : .52), 0), size = n => { const w = wide(n), l = Math.max(...n.split(/\s+/).map(wide)); return w <= 4 ? 66 : w <= 6.5 && l <= 6 ? 56 : w <= 10 ? 44 : w <= 16 || l <= 8 ? 36 : 29; }, long = n => Math.max(1, ...(n.match(/[A-Za-z0-9'’.&-]+/g) || []).map(wide)) * 1.22; // long：最長的英文字有多闊，窄屏上不拆開它
const hm = x => { const h = Math.floor(x); return `${x === 24 ? "24" : h % 24}:${String(Math.round((x - h) * 60)).padStart(2, "0")}`; };


const SRC = { "@x": ["店家的X", "店方X", "the bar’s X", "店のX", "가게 X"], "@ig": ["店家的Instagram", "店方Instagram", "the bar’s Instagram", "店のInstagram", "가게 인스타그램"], "@fb": ["店家的Facebook", "店方Facebook", "the bar’s Facebook", "店のFacebook", "가게 페이스북"], "@hp": ["店家网站", "店方網站", "the bar’s website", "店のサイト", "가게 홈페이지"], "食べログ": ["食べログ", "食べログ", "Tabelog", "食べログ", "타베로그"], "納涼感謝祭 2026": ["2026年纳凉感谢祭名单", "2026年納涼感謝祭名單", "Summer festival list 2026", "納涼感謝祭 2026", "2026년 납량 감사제 명단"], "桜まつり 2026": ["2026年樱花祭名单", "2026年櫻花祭名單", "Cherry blossom festival list 2026", "桜まつり 2026", "2026년 벚꽃 축제 명단"], "浴衣でゴールデン街 2026": ["2026年浴衣活动名单", "2026年浴衣活動名單", "Yukata event list 2026", "浴衣でゴールデン街 2026", "2026년 유카타 행사 명단"], "組合の店舗紹介": ["商店会的店铺介绍", "商店會的店舖介紹", "the association’s bar page", "組合の店舗紹介", "상점가 조합의 가게 소개"], "組合の配置図": ["商店会的店铺分布图", "商店會的店舖分佈圖", "the association’s map", "組合の配置図", "상점가 조합의 가게 배치도"] };
const srcN = n => SRC[n]?.[["zh", "hk", "en", "ja", "ko"].indexOf(c.lang)] || n;

const DAY = 864e5, days = d => Math.floor((Date.now() - Date.parse(d + (d.length > 7 ? "" : d.length > 4 ? "-15" : "-07-01") + "T00:00:00+09:00")) / DAY);


const late = b => c.refs?.(b), from = (b, k) => { const l = b.fs?.[k]?.slice(0, 2); if (!l?.length) { const n = +b.q?.["xhcpzewo".indexOf(k)]; return n && late(b) === "wait" ? `<span class="fr">${"<br>".repeat(n - 1)}&nbsp;</span>` : ""; } const one = ([n, u, d, s], i) => `<span>${i ? `<em>${t("also")}</em>` : ""}<a href="${safe(u)}" target="_blank" rel="noopener">${esc(i ? srcN(n) : srcN(n).replace(/^the /, "The "))}</a>${{ en: ", ", ko: ", ", ja: "、" }[c.lang] || "，"}<time>${esc(d ? dtext(d) : t("seen", { d: dtext(s || c.seenOn(b) || "") }))}</time></span>`, D = l.map(x => x[2] || x[3] || c.seenOn(b) || "").sort().pop(); return `<span class="fr">${l.map(one).join(" ")}${D && days(D) > 540 ? `<i>${esc(t("oldSrc"))}</i>` : ""}</span>`; };

const checked = b => { const d = c.seenOn(b); if (!d) return `<p class="ck old">${icon("hand")}<span>${esc(t("ckNo"))}</span></p>`; const n = days(d); return `<p class="ck${n > 60 ? " old" : ""}">${icon(n > 60 ? "hand" : "tick")}<span>${esc(t("ck", { d: dtext(b.ck || d) }) + (b.ck && d > b.ck ? t("ckS", { d: dtext(d) }) : ""))}${n > 60 ? (/^(en|ko)$/.test(c.lang) ? ". " : "。") + esc(t("ckOld", { n })) : ""}</span></p>`; };
const own = b => links(b).filter(l => l[0] !== "fb" || links(b).length === 1).slice(0, 3).map(([k, n, u]) => `<a href="${safe(u)}" target="_blank" rel="noopener">${esc(k === "hp" || k === "fb" ? n : `${n} ${handle(k, u)}`)}</a>`).join(c.lang === "en" || c.lang === "ko" ? ", " : "、");

const bare = s => !s.replace(/\d+|翌日?|次日|每[日天]|毎日|(?:星期|[周週])?[一二三四五六日月火水木金土](?:曜日?)?|[はまでから起至到時間]|小[時时]|hours?|시간|(?:the )?next (?:day|morning)|daily|every day|(?:mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?|sun)(?:day)?s?\b|\b(?:to|until|and|on|from)\b|다음 날|매일|[월화수목금토일](?:요일)?|부터|까지|[은는]/gi, "").replace(/[\s\p{P}\p{S}]+/gu, "");
const shutOn = v => c.lang === "en" && /^(open|no .*clos|irregular clos|one source|sources)/i.test(v) || /^(?:营业日|營業日|営業日|영업일)|^[^，。（(；;]*?(?:营业|營業|営業|영업)(?=$|[，。、,（(；;])/.test(v) ? esc(v) : `${t("c")}${/^(en|ko)$/.test(c.lang) ? ": " : "："}${esc(v)}`;

const A = 11, Z = 31, k = h => (Math.max(A, Math.min(Z, h)) - A) / (Z - A) * 100, pos = () => { const h = tokyo().h; return h >= 7 && h < 11 ? null : k(h < 11 ? h + 24 : h); };
const now = d => { const m = d.querySelector(".ax .ln>b"), p = pos(); if (m) { m.hidden = p === null; m.style.left = (p ?? 0) + "%"; } };
function time(b, x, yr) {
  const H = hours(b) || x.h; if (!H) return `<p class="dim">${t(links(b).length ? "noneH" : "noneH0")}${links(b).length ? (c.lang === "en" || c.lang === "ko" ? " " : "") + own(b) : ""}</p>${x.c ? `<p class="wk">${shutOn(x.c)}</p>${from(b, "c")}` : ""}`;
  const src = b.fs?.h || late(b) ? "" : b.oh ? [b.oha ? t("ownD", { d: dtext(b.oha) }) : b.ohx ? t("own") : yr].filter(Boolean).join("") : yr, R = c.tonight(b), p = pos(), one = ([a, z]) => z - a >= 24 ? `<b class="al">${t("h24")}</b>` : `<b>${hm(a)}</b><i>–</i><b>${hm(z)}</b>`;
  return `<div class="hrs">${R ? `<p class="now">${R.length ? `<small>${t("today")}</small>` + R.map((r, i) => `<span class="rg">${one(r)}${R[i + 1] ? "<i>/</i>" : ""}</span>`).join("") : `<b class="of">${t("offToday")}</b>`}</p>${R.length ? `<div class="ax" aria-hidden="true"><div class="ln">${R.flatMap(([s, e]) => e - s >= 24 ? [[A, Z]] : s < A ? [[s, e], [s + 24, e + 24]] : [[s, e]]).filter(([s, e]) => e > A && s < Z).map(([s, e]) => `<i style="left:${k(s)}%;width:${k(e) - k(s)}%"></i>`).join("")}<b${p === null ? " hidden" : ""} style="left:${p ?? 0}%"></b></div><div class="tk">${[12, 15, 18, 21, 24, 27, 30].map(h => `<span style="left:${k(h)}%">${h > 24 ? h - 24 : h}</span>`).join("")}</div></div>` : ""}` : ""}<p class="wk">${esc(H)}${b.oh && x.h && !bare(x.h) ? `<br>${esc(x.h)}` : ""}${x.c ? `<br>${shutOn(x.c)}` : ""}</p>${src ? `<p class="dim">${esc(src)}</p>` : from(b, "h")}${(b.fs?.h || []).some(s => s[1] === b.fs.c?.[0]?.[1]) ? "" : from(b, "c")}${c.nyDays() && !c.nyOn(b) ? `<p class="dim">${t("nyAll")}</p>` : ""}</div>`;
}

function near(b) {
  const N = Object.fromEntries(beside(b)), cell = (k, z) => z ? `<button data-to="${z.id}" class="${k}${mine(z.id).been ? " done" : ""}"><span class="t${signs[z.id]?.lt ? " lt" : ""}">${img(z)}</span><small>${t(k)}${/^n[lr]$/.test(k) && z.f !== b.f ? ` · <span class="nw">${esc(c.floor(z.f))}</span>` : ""}</small><b lang="ja">${esc(z.n)}</b></button>` : "";
  return Object.keys(N).length ? `<section data-part="n"><h3>${t("besides")}</h3><div class="nb">${cell("nu", N.nu)}${cell("nl", N.nl)}<div class="me"><span class="t${signs[b.id]?.lt ? " lt" : ""}">${img(b)}</span><small>${t("thisOne")}</small></div>${cell("nr", N.nr)}${cell("nd", N.nd)}</div></section>` : "";
}

function html(b) {
  const x = X(b), m = mine(b.id), s = signs[b.id] || {}, on = open(b), yr = b.fy === 0 ? t("yrNo") : b.fy && b.fy !== tokyo().y ? t("yr", { y: b.fy }) : x.fy || "", op = /^(\d{4})年(?:(\d+)月)?(?:(\d+)日)?/.exec(b.op || ""), about = /ごろ$/.test(b.op || ""), l = links(b), M = x.m || [], P = rally.ready ? rally.panel(b) : ["", ""], age = op ? tokyo().iso.slice(0, 4) - op[1] - (/^(zh|hk|en)$/.test(c.lang) && +(op[2] || 0) > +tokyo().iso.slice(5, 7) ? 1 : 0) : 0;
  const fact = [["p", x.p || t("noneP"), x.p && !b.fs?.p && !late(b) ? yr : ""], ["z", x.z], ["e", x.e], ["w", x.w]].filter(f => f[1]), gone = b.st && { closed: "sClosed", moved: "sMoved", paused: "sPaused" }[b.st], end = b.st === "closed" || b.st === "moved", gm = end ? "" : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.n + " 新宿ゴールデン街")}`, ny = c.nyOn(b), tale = op ? (x.l || "").replace(BORN, "") : x.l || "", L = tale.match(/^(?:「[^」]*」|『[^』]*』|“[^”]*”|《[^》]*》|（[^）]*）|\([^)]*\)|.)*?(?:[。！？](?![」』”）)])|[.!?](?=\s|$))/)?.[0] || tale, rest = tale.slice(L.length).trim();
  return `<article style="${tone(s.c)}" tabindex="-1" autofocus>
  <div class="cover"><div class="amb" aria-hidden="true"></div><canvas id="shot" aria-hidden="true"></canvas><div class="veil"></div>
   <div class="ttl"><div class="sg ${s.kind || "box"}${s.lt ? " lt" : ""}">${img(b)}</div><h2 id="roomN" lang="ja" style="--fs:${size(b.n)}px;--l:${long(b.n).toFixed(2)}">${c.nm(b.n)}</h2><p class="kana" id="roomK">${esc([x.rn || (c.lang === "zh" || c.lang === "hk" ? b.rn : ""), c.lang === "ja" ? "" : b.y].filter((v, i, a) => v && v !== b.n && a.indexOf(v) === i).join(" · "))}</p></div></div>
  <div class="bar2"><button data-x aria-label="${t("close")}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
  <div class="in">
   <p class="lead">${esc(x.d)}</p>
   <ul class="st">${gone ? `<li class="no gone">${t(gone)}</li>` : ""}${gone || on === null ? "" : `<li class="${on ? "yes" : "no"}">${t(on ? "nowOpen" : todayH(b) ? "nowShut" : "offDay")}${todayH(b) ? `${on ? " " : ` · ${t("today")} `}${esc(todayH(b))}` : ""}</li>`}${cost(x) && !end ? `<li>${esc(cost(x))}</li>` : ""}<li>${esc(where(b))}</li>${b.g.slice(0, 4).map(g => `<li>${esc(gl(window.GGI.genres, g))}</li>`).join("")}${b.a.mem ? `<li>${t("mem")}</li>` : ""}</ul>
   <div class="shareRow">${checked(b)}<button type="button" data-share><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V2m-5 5 5-5 5 5M6 10H4v11h16V10h-2"/></svg>${({hk:"分享店舖",zh:"分享店铺",ja:"お店を共有",ko:"가게 공유",en:"Share bar"})[c.lang]}</button></div>
   ${x.x ? `<p class="warn">${icon("hand")}<span>${esc(x.x)}${from(b, "x")}</span></p>` : ""}
   ${ny ? `<p class="warn ny">${icon("clk")}<span><b>${t("ny")}</b>${esc(x.ny)}${from(b, "ny")}</span></p>` : ""}
   ${end ? "" : `<section data-part="h"><h3>${t("hoursT")}</h3>${time(b, x, yr)}</section>`}
   ${fact.length && !end ? `<section data-part="f"><h3>${t("facts")}</h3><dl class="fx">${fact.map(([k, v, z]) => `<div><dt>${t(k)}</dt><dd>${esc(v)}${z ? `<small>${esc(z)}</small>` : ""}${from(b, k)}</dd></div>`).join("")}</dl></section>` : ""}
   ${c.CT ? `<section class="loc"><h3>${t(end ? "locOld" : "loc")}</h3>${x.o && !end ? `<p class="how">${esc(x.o)}${from(b, "o")}</p>` : ""}${spot(b)}</section>` : ""}
   ${l.length || gm ? `<div class="go">${l.map(([k, n, u]) => `<a href="${safe(u)}" target="_blank" rel="noopener">${icon(k)}<span><b>${esc(n)}</b>${handle(k, u) ? `<small>${esc(handle(k, u))}</small>` : ""}</span></a>`).join("")}${gm && `<a href="${gm}" target="_blank" rel="noopener">${icon("map")}<span><b>${t("gmap")}</b></span></a>`}</div>` : ""}${l.length ? "" : `<p class="dim">${t("noLink")}</p>`}
  </div>
  ${end ? "" : `<section class="wall"><div class="in"><h3>${t("menu")}</h3><p class="dim">${t(M.length ? "menuP" : "noMenu")}</p></div>${M.length ? strips(M) : ""}</section>`}
  <div class="in">
   ${x.l || op ? `<section class="tale"><h3>${t("story")}</h3>${op ? `<p class="since"><b>${op[1]}</b><span>${(d => c.lang === "en" ? `${t("op")} ${about ? "around " : ""}${esc(d)}` : c.lang === "ko" ? `${esc(d)}${about ? "경" : ""} ${t("op")}` : c.lang === "ja" ? `${esc(d)}${about ? "ごろ" : ""}${t("op")}` : `${about ? (c.lang === "zh" ? "约" : "約") : ""}${esc(d)}${t("op")}`)(dtext([op[1], op[2]?.padStart(2, "0"), op[3]?.padStart(2, "0")].filter(Boolean).join("-")))}${age > 1 && !about ? `<br>${t("ageN", { n: age })}` : ""}</span></p>` : ""}${L ? `<p class="first">${esc(L)}</p>` : ""}${rest ? `<p>${esc(rest)}</p>` : ""}</section>` : ""}
   ${near(b)}
   ${P[1]}
   <section data-part="m"><h3>${t("memo")}</h3><textarea id="memo" aria-label="${t("memo")}" placeholder="${t(c.local ? "memoLoc" : "memoPh")}">${esc(m.note)}</textarea></section>
   ${P[0]}
   ${c.local ? `<p class="dim kpn">${t("rLoc")}</p>` : ""}
   <footer>${s.g ? `<p>${t("gen")}</p>` : ""}<p>${esc(t(b.v >= "2026-08" ? "s8" : b.v >= "2026-04" ? "s4" : "s2"))}</p>${c.scene || window.FV ? `<p>${t("shotN")}</p>` : ""}${(b.r || []).length ? `<details><summary>${t("more")}</summary>${b.r.map(([a, u]) => safe(u) && `<a href="${safe(u)}" target="_blank" rel="noopener">${esc(a)}</a>`).join("")}</details>` : late(b) === "lost" ? `<p>${t("more")}${/^(en|ko)$/.test(c.lang) ? ": " : "："}${t("loadBad")}</p><button class="b" data-again>${t("retry")}</button>` : ""}<p class="ask">${t("wrong")} <a href="https://www.instagram.com/goldenkun.guide" target="_blank" rel="noopener">@goldenkun.guide</a></p></footer>
  </div>
  <div class="act"><button data-keep aria-pressed="${!!m.keep}">${icon("heart")}<span>${t(m.keep ? "kept" : "keep")}</span></button>${gm && `<a href="${gm}" target="_blank" rel="noopener">${icon("map")}<span>${t("gmap")}</span></a>`}${c.scene ? `<button data-go3>${icon("walk")}<span>${t("go3")}</span></button>` : ""}<button class="cl" data-x aria-label="${t("close")}"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg></button></div>
  </article>`;
}
return { html, tone, now };
};
