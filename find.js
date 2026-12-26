"use strict";
// 搜索：先看店名，再看介绍。空格、大小写、平假名片假名、繁简日汉字、长音、一两个错字都不影响
window.GGFind = (() => {
  // 两个字一组：异体字、归到的字
  const V = "髙高﨑崎濵滨邉边嶋岛両两並竝乗乘乾干亀龟亂乱予豫亜亚亞亚仏佛仮假伝传佔占併倂來来価价係系倆俩個个們们倫伦側侧傑杰備备傳传僅仅僕仆價价儀仪優优儲储兇凶兌兑児儿兒儿內内兩两円圆冊册処处凱凯別别則则剛刚剝剥創创劃划劇剧労劳勁劲動动務务勝胜勞劳勢势勧劝勸劝區区協协単单卻却厠厕厳严參参収收員员問问啓启啟启喫吃單单営营嗎吗嘆叹嘗尝嘩哗嚇吓嚐尝嚴严団团囲围図图國国圍围圏圈園园圓圆圖图團团執执堝埚報报場场塊块塗涂塚冢塩盐墊垫増增壇坛売卖壽寿変变夠够夢梦夥伙夾夹奧奥奨奖婦妇媽妈嬌娇孫孙學学実实宮宫寛宽實实寧宁寫写寬宽寶宝対对専专將将專专尋寻對对導导層层屬属岡冈島岛峽峡巻卷師师帯带帰归帳帐帶带幣币幫帮幹干幾几広广庫库廁厕廂厢廈厦廚厨廣广弁辨張张強强弾弹彈弹彌弥彎弯彥彦彫雕後后従从從从復复徳德徴征徵征応应恆恒恵惠悅悦悪恶悽凄惡恶愛爱慣惯憑凭憶忆應应懐怀懶懒懷怀戀恋戦战戯戏戰战戲戏戶户戻戾払拂抜拔択择拠据拡扩挙擧挿插捜搜捲卷掃扫掛挂採采掲揭揚扬換换揺摇搖摇摂摄撃击撥拨撲扑擇择擊击擔担據据擠挤擬拟擴扩擺摆攝摄攤摊敵敌數数斉齐斷断於于時时晝昼晩晚暢畅暦历暫暂曆历書书曽曾會会東东査查栄荣桜樱桝枡條条検检業业楽乐概槪榮荣構构槍枪様样樂乐樓楼標标樣样権权樹树橋桥機机橢椭橫横檔档檢检檸柠檻槛櫃柜櫻樱欄栏權权欖榄欠缺歐欧歓欢歡欢歩步歲岁歳岁歴历歷历歸归殘残殺杀殻壳殼壳毎每氈毡気气氣气決决沒没沖冲沢泽沪滤況况浄净浜滨涼凉淨净淵渊淺浅済济渋澁減减渦涡測测湊凑湯汤満满準准溫温滝泷滾滚滿满漢汉漬渍潑泼潔洁澤泽濁浊濃浓濟济濱滨濾滤瀏浏瀧泷瀨濑瀬濑灑洒灘滩灣湾災灾為为烏乌無无焼烧煙烟熱热燈灯燉炖燒烧營营燦灿燭烛燻熏爐炉爲为爾尔牆墙狀状狹狭猟猎猶犹獎奖獨独獲获獵猎獷犷獻献現现環环瓶甁甕瓮產产産产畢毕畫画異异畳叠當当疊叠療疗癒愈癮瘾発发發发盜盗盞盏盡尽監监盤盘県县眾众研硏砕碎確确碼码磚砖礦矿祕秘禍祸禮礼稅税種种稱称穂穗積积穏稳穩稳竜龙競竞筆笔節节築筑簡简籌筹籠笼籤签粋粹粛肃糰团糲粝紀纪約约紅红紋纹納纳純纯紙纸級级紮扎細细紳绅紹绍終终組组経经結结絕绝絡络給给絨绒統统絵绘絶绝經经継继続续綠绿維维綱纲網网綴缀綽绰緊紧総总緑绿緒緖線线締缔編编練练縄绳縣县縮缩總总繕缮繩绳繪绘繼继續续缽钵羅罗羣群義义習习翻飜聖圣聞闻聯联聲声聴听職职聽听肅肃脫脱腳脚腸肠膠胶膽胆臉脸臘腊臟脏臨临臺台與与興兴舉举舊旧舖铺芸艺荘庄莊庄莢荚華华萊莱萬万葉叶葷荤蓋盖蓮莲蓽荜蔔卜蔥葱蔵藏蕎荞薑姜薦荐薩萨薫薰薬药藍蓝藝艺藥药蘆芦蘇苏蘋苹蘭兰蘿萝處处虛虚號号蛍萤蝋蜡螢萤蠔蚝蠟蜡蠣蛎衆众術术衛衞衝冲裏里補补裝装裡里製制複复襯衬覇霸見见規规視视覚觉覧览親亲観观覺觉覽览觀观訂订計计訊讯訓训記记訪访設设許许訳译訴诉診诊註注証证評评詞词詢询試试詩诗話话該该詳详誇夸誌志認认誘诱語语誤误說说説说読读誰谁調调談谈請请論论諜谍諧谐諮咨諾诺謎谜講讲謝谢謠谣謡谣譁哗證证識识譯译議议譲让護护讀读變变讓让讚赞豊丰豎竖豐丰豬猪貓猫貝贝負负貢贡貨货責责買买貸贷費费貼贴資资賊贼賑赈賛赞賞赏賣卖質质賬账賴赖賽赛贈赠贊赞跡迹踴踊躍跃車车軒轩軟软転转軽轻較较載载輕轻輪轮輯辑輸输轉转辦办辮辫農农辺边迴回這这連连週周進进遅迟遊游運运過过達达違违遠远適适遲迟遷迁選选遺遗還还邊边郎郞郷鄕鄉乡鄰邻酔醉醃腌醤酱醫医醬酱醸酿釀酿釈释釋释釐厘釘钉釣钓鈔钞鈴铃鉄铁鉢钵銀银銘铭銭钱銷销鋪铺鋼钢錄录錐锥錢钱錨锚錯错録录鍾钟鎮镇鏘锵鏡镜鐘钟鐵铁鑽钻鑿凿長长門门閃闪閉闭開开閒闲間间関关閣阁閱阅閲阅闆板闊阔關关陣阵陰阴陳陈陸陆険险陽阳隊队階阶際际隠隐隨随險险隱隐隻只雑杂雖虽雙双雜杂雞鸡離离難难雲云電电霊灵霧雾靈灵靜静韓韩響响頁页頂顶頃顷項项順顺須须頌颂預预頑顽頭头頻频頼赖顆颗題题額额顏颜顔颜顕显類类顧顾顯显風风飄飘飛飞飢饥飯饭飲饮飽饱飾饰餃饺餅餠養养餓饿餘余餚肴館馆餾馏馬马馳驰駅驿駐驻駒驹駕驾駛驶駝驼駱骆騎骑騒骚験验騷骚騾骡驗验驛驿髏髅髒脏體体髪发髮发鬆松鬧闹鬱郁魚鱼魷鱿鮑鲍鮮鲜鯨鲸鱈鳕鳥鸟鵝鹅鶏鸡鶴鹤鷹鹰鹹咸鹽盐麗丽麥麦麴曲麵面麹曲麺面麼么黃黄黒黑點点齊齐齡龄齢龄龍龙龜龟窓窗呑吞瑠琉", M = new Map(); { const a = [...V]; for (let i = 0; i < a.length; i += 2) M.set(a[i], a[i + 1]); }
  const fold = s => (s || "").normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").normalize("NFC").replace(/[‘’`´]/g, "'").replace(/[\u30a1-\u30f6]/g, c => String.fromCharCode(c.charCodeAt(0) - 96)).replace(/\p{Script=Han}/gu, c => M.get(c) || c)
    .replace(/whiske/g, "whisk").replace(/theatre?/g, "theater").replace(/drau(?:gh?)?/g, "draf").replace(/no charge/g, "no cover").replace(/うぃ/g, "うい").replace(/まんが/g, "漫画").replace(/红酒/g, "葡萄酒").replace(/生啤酒/g, "生啤").replace(/琴酒|毡酒/g, "金酒").replace(/ktv/g, "卡拉ok")
    // 同一樣東西的其他叫法，歸到店舖文字用的那個詞
    .replace(/(\d),(?=\d{3})/g, "$1").replace(/\b(?:movi(?:es?)?|cinema?)\b/g, "film").replace(/credit(?: c(?:a(?:rd?)?)?)?/g, "card").replace(/nihonshu/g, "sake").replace(/(?:ちゃーじ|席料)(?:なし|无し|无料|ぜろ)/g, "のーちゃーじ").replace(/うおっか|うぉとか/g, "うぉっか").replace(/[赤白]わいん/g, "わいん").replace(/らむ酒/g, "らむ").replace(/烟草/g, "たばこ").replace(/노래방/g, "가라오케").replace(/데킬라/g, "테킬라").replace(/신용 ?카드/g, "카드").replace(/니혼슈|일본술/g, "사케").replace(/(?:노 ?|차지 ?)(?:차지|없음)/g, "자릿세 없음").replace(/혼술/g, "혼자").replace(/唱k|\bk[歌房]|卡啦ok/g, "卡拉ok").replace(/(?:无|没有|不设|不用|免收)座位费/g, "免座位费").replace(/咖哩/g, "咖喱").replace(/无烟/g, "禁烟").replace(/[抽食]烟/g, "吸烟").replace(/扎啤|鲜啤/g, "生啤").replace(/高球酒?/g, "嗨棒").replace(/\b(?:(ground|1st)|(2nd|second)|(3rd|third))[ -]floor/g, (_, a, b) => a ? "1f" : b ? "2f" : "3f").replace(/[一二三](?=[阶楼])/g, d => ({ 一: 1, 二: 2, 三: 3 })[d]).replace(/일층/g, "1층").replace(/이층/g, "2층")
    .replace(/[1358](?=番)/g, d => ({ 1: "一", 3: "三", 5: "五", 8: "八" })[d]).replace(/\b([1358])[ -]?(?=bangai|bang?a?$)/g, (_, d) => ({ 1: "ichi", 3: "san", 5: "go", 8: "hachi" })[d]).replace(/(\d)\s*[×✕*]\s*(?=\d)/g, "$1x");
  const tight = s => fold(s).replace(/[^\p{L}\p{N}]+/gu, "").replace(/(\p{Script=Han})[之的](?=\p{Script=Han})/gu, "$1の");
  // 更松的写法：不管长音、叠字、小假名、罗马字拼法
  const small = { ぁ: "あ", ぃ: "い", ぅ: "う", ぇ: "え", ぉ: "お", っ: "つ", ゃ: "や", ゅ: "ゆ", ょ: "よ", ゎ: "わ" };
  const loose = s => s.replace(/ー/g, "").replace(/[ぁぃぅぇぉっゃゅょゎ]/g, c => small[c]).replace(/ou|oh(?![aeiou])/g, "o").replace(/tsu/g, "tu").replace(/shi/g, "si").replace(/chi/g, "ti").replace(/([a-z])\1+/g, "$1");
  const core = s => { const r = s.replace(/^(?:the|bar|ばー|酒吧)+/, "").replace(/(?:bar|ばー|酒吧)$/, ""); return r.length > 1 ? r : s; };
  const HERE = /新宿区?|しんじゅく|shinjuku|신주쿠|golden ?gai|ごーるでん ?街|黄金街|골든 ?가이|golden ?street/g, NOISE = /新宿区?|しんじゅく|shinjuku|(?:golden ?gai|ごーるでん ?街|黄金街|골든 ?가이|golden ?street)|(?:^|\s)(?:the|bar|bars|ばー|酒吧|酒场|居酒屋|바)(?=\s|$)/g;
  // 在 name 里找最像 q 的一段，返回要改几个字
  const near = (q, name) => { let a = new Array(name.length + 1).fill(0), p = null; for (let i = 1; i <= q.length; i++) { const r = [i]; for (let j = 1; j <= name.length; j++) { const c = q[i - 1] === name[j - 1] ? 0 : 1; r[j] = Math.min(a[j] + 1, r[j - 1] + 1, a[j - 1] + c); if (p && i > 1 && j > 1 && q[i - 1] === name[j - 2] && q[i - 2] === name[j - 1]) r[j] = Math.min(r[j], p[j - 2] + 1); } p = a; a = r; } return Math.min(...a); };
  // list：[{ id, names, text }]
  return { fold, make(list) {
    const L = list.map(o => { const text = fold(o.text), names = [...new Set(o.names.filter(Boolean).map(tight).filter(Boolean))]; return { id: o.id, raw: o.names.filter(Boolean).map(fold), names, cores: names.map(core), all: names.join(" "), text, gap: text.replace(/[\s\-‐–・·]+/gu, "") }; });
    const go = raw => {
      const f = fold(raw).trim().replace(/(\p{Script=Han}|[\p{L}\p{N}]{2})(ばー|酒吧|吧|바)(?=\s|$)/gu, "$1 $2"), W = f.match(/\bno [a-z]+|[\p{L}\p{N}+＋℉°'&]+/gu) || [], Q = tight(raw), C = core(Q), m = new Map(); if (!Q) { for (const o of f ? L : []) if (o.raw.some(n => n.includes(f))) m.set(o.id, 100); return { m, names: m.size }; }
      const T = W.map(w => w.replace(/[^\p{L}\p{N}]+/gu, "")).filter(Boolean), one = /^[a-z0-9]$/.test(Q), has = W.map(w => { const g = w.replace(/[^\p{L}\p{N}]+/gu, "") || w, r = /^[a-z ]+$/.test(w) && new RegExp("(?:^|[^a-z])" + w); return o => (r ? r.test(o.text) : o.text.includes(w)) || g.length > (r ? 6 : 2) && o.gap.includes(g); }); let names = 0;
      for (const o of L) {
        let s = 0; o.names.forEach((n, i) => { const c = o.cores[i]; s = Math.max(s, n === Q || c === C ? 100 : n.startsWith(Q) || c.startsWith(C) ? 80 - Math.min(9, n.length - Q.length) / 10 : !one && (n.includes(Q) || C.length > 1 && n.includes(C)) ? 60 - Math.min(9, n.length - Q.length) / 10 : 0); });
        if (!s && T.length > 1 && T.every(w => o.all.includes(w))) s = 50;
        if (s) names++; else if (W.every((w, i) => has[i](o) || o.all.includes(w.replace(/[^\p{L}\p{N}]+/gu, "") || w))) s = 10;
        if (s) m.set(o.id, s);
      }
      // 打多了字：「酒場こどじ」「One Coin Bar Champion」里面有整个店名
      if (!names) { let best = 0; const x = []; for (const o of L) for (const c of o.cores) if (c.length > 1 && c.length < Q.length && (T.length > 1 && c.length > (/\p{Script=Han}/u.test(c) ? 1 : 2) && T.includes(c) || c.length >= (/^\p{Script=Han}+$/u.test(c) ? 2 : /^[a-z0-9]+$/.test(c) ? 5 : 3) && c.length / Q.length >= .3 && Q.includes(c))) { x.push([o.id, c.length]); best = Math.max(best, c.length); } for (const [i, n] of x) if (n === best) { m.set(i, 45); names++; } }
      return { m, names, Q };
    };
    return q => {
      let r = go(q); if (r.names || !r.Q) return r;
      // 連街區的名一起打（「golden gai jazz」）：街區的名不當條件，否則只剩介紹裏剛好提到它的幾間
      const here = fold(q).trim(), bare = here.replace(HERE, " ").trim(); if (bare && bare !== here) { const x = go(bare); if (x.names) return x; if (x.m.size) r = x; }
      const less = fold(q).replace(NOISE, " ").trim(); if (less && less !== fold(q).trim()) { const x = go(less); if (x.names || x.m.size && !r.m.size) return x; if (tight(less)) r.Q = tight(less); }
      if (r.m.size) return r;
      // 一个都没有：找拼法相近的店名
      const l = loose(core(r.Q)), han = /\p{Script=Han}/u.test(l), k = han ? (l.length > 3 ? 1 : 0) : l.length > 7 ? 2 : l.length > 3 ? 1 : 0, m = new Map();
      if (l.length > 1) for (const o of L) { let b = 9; for (const c of o.cores) { const n = loose(c); if (n.length < 2) continue; const d = n.includes(l) && l.length > 2 ? 0 : n.length > 3 && l.length - n.length <= k && (l.length > 4 || n.length - l.length <= 1) ? near(l, n) : 9; b = Math.min(b, d + Math.abs(n.length - l.length) / 100); } if (b < k + 1) m.set(o.id, 40 - b * 5); }
      const best = Math.max(0, ...m.values()); for (const [i, v] of m) if (v < best - 5.2) m.delete(i);
      return { m, names: m.size, near: true, Q: r.Q };
    };
  } };
})();
