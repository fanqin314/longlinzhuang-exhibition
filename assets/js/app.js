/* ═══════════════════════════════════════════════════════════
   龙鳞装 · 线上特展  |  app.js
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const $ = (s, p) => (p || document).querySelector(s);
  const $$ = (s, p) => Array.from((p || document).querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ───────────── 一、韵书摹绘数据（数字摹绘示意，非原件影像） ───────────── */
  // tone 声调 · rhyme 韵目 · fanqie 反切 · chars 小韵首字（繁体，依韵书体例摘摹）
  const FRONT = [
    { tone: '上平声', rhyme: '東第一', simp: '东第一', fanqie: '德紅切', fq: '德红切', chars: '東同中蟲終忡崇嵩戎弓融雄瞢穹窮馮風豐充隆空公蒙籠洪叢翁聰通蓬' },
    { tone: '上平声', rhyme: '冬第二', simp: '冬第二', fanqie: '都宗切', fq: '都宗切', chars: '冬農宗琮淙悰賨鬆' },
    { tone: '上平声', rhyme: '鍾第三', simp: '钟第三', fanqie: '職容切', fq: '职容切', chars: '鍾龍舂松衝容庸封胸凶雍重從逢峰鋒烽蛩筇恭供龔樅蹤茸邛' },
    { tone: '上平声', rhyme: '江第四', simp: '江第四', fanqie: '古雙切', fq: '古双切', chars: '江邦降雙龐撞窗樁幢' },
    { tone: '上平声', rhyme: '支第五', simp: '支第五', fanqie: '章移切', fq: '章移切', chars: '支移爲垂吹陂奇宜儀皮兒離知池規危' },
    { tone: '上平声', rhyme: '脂第六', simp: '脂第六', fanqie: '旨夷切', fq: '旨夷切', chars: '脂夷私尸伊追龜眉悲帷綏誰維遺梨葵' },
    { tone: '上平声', rhyme: '之第七', simp: '之第七', fanqie: '止而切', fq: '止而切', chars: '之其基疑思詞時詩欺姬醫癡治釐慈兹' },
    { tone: '上平声', rhyme: '微第八', simp: '微第八', fanqie: '無非切', fq: '无非切', chars: '微暉歸韋圍違飛非肥威祈機希衣依沂' },
    { tone: '上平声', rhyme: '魚第九', simp: '鱼第九', fanqie: '語居切', fq: '语居切', chars: '魚初書居諸除如墟虛徐鉏疏閭廬余與' },
    { tone: '上平声', rhyme: '虞第十', simp: '虞第十', fanqie: '遇俱切', fq: '遇俱切', chars: '虞朱殊儒須趨扶符無夫膚俱驅區厨愚' },
    { tone: '上平声', rhyme: '模十一', simp: '模十一', fanqie: '莫胡切', fq: '莫胡切', chars: '模胡湖壺孤徒圖都租蘇烏吾呼蒲枯奴' },
    { tone: '上平声', rhyme: '齊十二', simp: '齐十二', fanqie: '徂奚切', fq: '徂奚切', chars: '齊低題雞溪西棲迷泥啼圭攜奚兮黎妻' },
    { tone: '上平声', rhyme: '佳十三', simp: '佳十三', fanqie: '古膎切', fq: '古膎切', chars: '佳街鞋牌柴釵崖娃媧蝸' },
    { tone: '上平声', rhyme: '皆十四', simp: '皆十四', fanqie: '古諧切', fq: '古谐切', chars: '皆諧骸排埋齋懷淮豺乖揩' },
    { tone: '上平声', rhyme: '灰十五', simp: '灰十五', fanqie: '呼恢切', fq: '呼恢切', chars: '灰恢回徊枚梅媒雷催摧杯醅推頹堆隈' },
    { tone: '上平声', rhyme: '咍十六', simp: '咍十六', fanqie: '呼來切', fq: '呼来切', chars: '咍開哀臺苔來才材財裁栽災胎該孩埃' },
    { tone: '上平声', rhyme: '真十七', simp: '真十七', fanqie: '側鄰切', fq: '侧邻切', chars: '真因銀鄰珍塵春辰人仁神親新津秦賓民身申頻' },
    { tone: '上平声', rhyme: '諄十八', simp: '谆十八', fanqie: '章倫切', fq: '章伦切', chars: '諄脣純淳均鈞旬巡循遵倫輪淪勻' },
    { tone: '上平声', rhyme: '臻十九', simp: '臻十九', fanqie: '側詵切', fq: '侧诜切', chars: '臻莘榛詵駪蓁溱' },
    { tone: '上平声', rhyme: '文二十', simp: '文二十', fanqie: '無分切', fq: '无分切', chars: '文聞雲云分芬紛群君軍勳熏薰汾雰員' },
    { tone: '上平声', rhyme: '欣廿一', simp: '欣廿一', fanqie: '許斤切', fq: '许斤切', chars: '欣斤筋勤芹殷忻昕堇' },
    { tone: '上平声', rhyme: '元廿二', simp: '元廿二', fanqie: '愚袁切', fq: '愚袁切', chars: '元袁園猿垣煩繁蕃樊翻言軒源冤鴛暄萱' },
    { tone: '上平声', rhyme: '魂廿三', simp: '魂廿三', fanqie: '戶昆切', fq: '户昆切', chars: '魂昆琨鯤坤昏婚閽溫孫尊存敦屯豚村盆奔' },
    { tone: '上平声', rhyme: '痕廿四', simp: '痕廿四', fanqie: '戶恩切', fq: '户恩切', chars: '痕根跟恩吞' }
  ];
  const BACK = [
    { tone: '下平声', rhyme: '先第一', simp: '先第一', fanqie: '蘇前切', fq: '苏前切', chars: '先前天千箋堅肩賢弦煙燕蓮憐田年顛巔邊編玄懸淵涓鵑' },
    { tone: '下平声', rhyme: '仙第二', simp: '仙第二', fanqie: '相然切', fq: '相然切', chars: '仙鮮錢煎然延筵氈旃蟬禪連聯漣篇偏便綿全泉宣川穿船專磚圓權拳焉虔愆騫' },
    { tone: '下平声', rhyme: '蕭第三', simp: '萧第三', fanqie: '蘇彫切', fq: '苏雕切', chars: '蕭簫貂凋雕迢調挑跳聊遼寥僚寮饒燒遙搖瑤謠朝潮超昭招韶苗描腰要邀喬橋僑驕嬌' },
    { tone: '下平声', rhyme: '宵第四', simp: '宵第四', fanqie: '相邀切', fq: '相邀切', chars: '宵消霄銷超朝潮遙搖瑤燒饒標飆瓢苗描腰邀喬橋驕嬌妖' },
    { tone: '下平声', rhyme: '肴第五', simp: '肴第五', fanqie: '胡茅切', fq: '胡茅切', chars: '肴交郊教巢澆嘲敲拋苞包膠茅梢蛟淆炮庖匏鐃' },
    { tone: '下平声', rhyme: '豪第六', simp: '豪第六', fanqie: '胡刀切', fq: '胡刀切', chars: '豪毫高膏皋勞牢醪刀桃逃陶萄曹槽遭糟操毛旄袍褒熬嗷螯遨' },
    { tone: '下平声', rhyme: '歌第七', simp: '歌第七', fanqie: '古俄切', fq: '古俄切', chars: '歌多羅河何荷柯阿娥鵝俄那他' },
    { tone: '下平声', rhyme: '戈第八', simp: '戈第八', fanqie: '古禾切', fq: '古禾切', chars: '戈禾和科窠波坡婆磨摩過莎蓑梭蹉頗' },
    { tone: '下平声', rhyme: '麻第九', simp: '麻第九', fanqie: '莫霞切', fq: '莫霞切', chars: '麻花家加嘉車奢瓜華霞沙紗衙牙芽茶叉巴葩爬琶蛇遮' },
    { tone: '下平声', rhyme: '覃第十', simp: '覃第十', fanqie: '徒含切', fq: '徒含切', chars: '覃潭譚參南男諳庵含函涵蠶探貪耽堪龕' },
    { tone: '下平声', rhyme: '談十一', simp: '谈十一', fanqie: '徒甘切', fq: '徒甘切', chars: '談甘柑三酣擔藍籃婪慚蚶憨' },
    { tone: '下平声', rhyme: '陽十二', simp: '阳十二', fanqie: '與章切', fq: '与章切', chars: '陽楊揚羊洋詳祥翔良梁糧房防方芳坊亡芒茫霜章彰昌商傷常裳嘗張長場王匡狂強疆姜香鄉央秧鴦' },
    { tone: '下平声', rhyme: '唐十三', simp: '唐十三', fanqie: '徒郎切', fq: '徒郎切', chars: '唐堂棠郎廊狼琅當湯桑喪康糠岡剛鋼蒼倉滄荒忙茫旁傍光黃皇凰煌' },
    { tone: '下平声', rhyme: '庚十四', simp: '庚十四', fanqie: '古行切', fq: '古行切', chars: '庚更羹盲鳴明盟榮兵京荊驚英平評萍生笙牲擎迎行卿' },
    { tone: '下平声', rhyme: '耕十五', simp: '耕十五', fanqie: '古莖切', fq: '古茎切', chars: '耕莖鶯櫻鸚宏肱觥萌氓棚爭箏橙澄崢' },
    { tone: '下平声', rhyme: '清十六', simp: '清十六', fanqie: '七情切', fq: '七情切', chars: '清情晴精睛盈楹瀛贏輕傾瓊營嬰纓成城誠程聲升征旌晶貞呈' },
    { tone: '下平声', rhyme: '青十七', simp: '青十七', fanqie: '倉經切', fq: '仓经切', chars: '青經形刑亭庭霆寧丁釘聽廳冥溟銘瓶屏萍星腥靈齡鈴零扃螢' },
    { tone: '下平声', rhyme: '蒸十八', simp: '蒸十八', fanqie: '煮仍切', fq: '煮仍切', chars: '蒸烝承丞懲陵凌菱綾冰凝鷹膺蠅繩乘升勝興稱繒層曾增憎' },
    { tone: '下平声', rhyme: '登十九', simp: '登十九', fanqie: '都滕切', fq: '都滕切', chars: '登燈僧能弘薨朋鵬崩滕藤騰謄恒稜' },
    { tone: '下平声', rhyme: '尤二十', simp: '尤二十', fanqie: '羽求切', fq: '羽求切', chars: '尤郵優憂流留榴劉由油游悠攸牛秋酋囚抽儔籌綢稠酬愁周舟州洲柔收丘休羞修搜鄒' },
    { tone: '下平声', rhyme: '侯廿一', simp: '侯廿一', fanqie: '戶鉤切', fq: '户钩切', chars: '侯喉猴謳甌鷗樓婁頭投鉤溝兜篝摳偷' },
    { tone: '下平声', rhyme: '幽廿二', simp: '幽廿二', fanqie: '於虯切', fq: '于虬切', chars: '幽呦虯樛繆彪' },
    { tone: '下平声', rhyme: '侵廿三', simp: '侵廿三', fanqie: '七林切', fq: '七林切', chars: '侵尋林臨針箴斟沈深淫心琴禽欽衾吟金今襟森岑簪陰音琳霖' },
    { tone: '下平声', rhyme: '鹽廿四', simp: '盐廿四', fanqie: '余廉切', fq: '余廉切', chars: '鹽檐廉簾纖簽尖潛炎淹閹瞻占沾黏砭' }
  ];

  function pageHTML(r, stamp) {
    const nCols = 10;
    const chars = Array.from(r.chars);
    const per = Math.max(1, Math.ceil(chars.length / nCols));
    let cols = '';
    for (let c = 0; c < nCols; c++) {
      const chunk = chars.slice(c * per, (c + 1) * per);
      if (!chunk.length) break;
      cols += '<div class="pg-col txt">' + chunk.map((ch, idx) =>
        (idx ? '<span class="pg-dot"></span>' : '') + '<b>' + ch + '</b>'
      ).join('') + '</div>';
    }
    return '<div class="page"><div class="pg-col head"><span class="pg-book">刊謬補缺切韻</span><span class="pg-rhyme">' +
      r.rhyme + '</span><span class="pg-fanqie">' + r.fanqie + '</span></div>' + cols + '</div>' +
      '<span class="pg-stamp" aria-hidden="true">' + (stamp || '鱗') + '</span>';
  }

  /* ───────────── 二、声音（Kenney Interface Sounds · CC0） ───────────── */
  const Sound = {
    on: true,
    pool: {},
    src: { click: 'assets/audio/click.mp3', paste: 'assets/audio/paste.mp3', unroll: 'assets/audio/unroll.mp3', flip: 'assets/audio/flip.mp3' },
    vol: { click: 0.3, paste: 0.5, unroll: 0.42, flip: 0.36 },
    play(name) {
      if (!this.on || !this.src[name]) return;
      try {
        const a = new Audio(this.src[name]);
        a.volume = this.vol[name] || 0.35;
        if (name === 'unroll') a.playbackRate = 0.9;
        a.play().catch(function () {});
      } catch (e) { /* 忽略音频失败 */ }
    },
    toggle() {
      this.on = !this.on;
      const b = $('#soundBtn');
      b.setAttribute('aria-pressed', String(this.on));
      b.title = '声音：' + (this.on ? '开' : '关');
      if (this.on) this.play('click');
    }
  };

  /* ───────────── 三、序厅：可展卷 · 逐叶翻飞的龙鳞装 ───────────── */
  const stage = $('#stage');
  const stageInner = $('#stageInner');
  const reel = $('#reel');
  const basePaper = $('#basePaper');
  const leavesBox = $('#leaves');
  const rollShell = $('#rollShell');
  const roller = $('#roller');
  const swirl = $('#swirl');
  const leafCaption = $('#leafCaption');
  const btnUnroll = $('#btnUnroll');
  const btnFlip = $('#btnFlip');
  const btnRoll = $('#btnRoll');
  const stageHint = $('#stageHint');

  const S = {
    N: 24, narrow: false, W: 280, H: 360, step: 22, padR: 78, tailW: 72,
    baseInset: 10, leafTop: 24, len: 1000, rollerW: 58,
    leaves: [],            // { el, i, angle, vel, target, flipped, flipping, hinge, swaySeed }
    active: 0, flipCount: 0,
    progress: 0, targetProgress: 0,
    dragging: false, dragStartX: 0, dragStartP: 0, moved: 0,
    rolling: false, rollTimers: [], inited: false, visible: true, lastT: 0,
    display: true, uiOpen: false   // display: 展卷后的“鳞片立起”观展态；翻叶后进入平铺阅读态
  };

  function finAngle(i) {
    const base = S.narrow ? 67 : 73;
    return base + ((i % 3) - 1) * 1.4;
  }

  function buildLeaves() {
    leavesBox.innerHTML = '';
    S.leaves = [];
    const N = S.N;
    // DOM 顺序：由底到顶（N-1 → 0），保证共面时靠前的叶绘于上层
    for (let i = N - 1; i >= 0; i--) {
      const el = document.createElement('div');
      el.className = 'leaf';
      el.dataset.i = String(i);
      const r = FRONT[i];
      const b = BACK[i];
      let backHTML;
      if (i === 0) {
        backHTML = '<div class="page"><div class="pg-col head"><span class="pg-book">刊謬補缺切韻</span><span class="pg-rhyme">卷首</span><span class="pg-fanqie">首葉單面書<br>全幅粘裱</span></div></div><span class="pg-stamp" aria-hidden="true">首</span>';
      } else {
        backHTML = pageHTML(b, '背');
      }
      el.innerHTML = '<div class="leaf-face front">' + pageHTML(r, '鱗') + '</div>' +
                     '<div class="leaf-face back">' + backHTML + '</div>' +
                     '<span class="leaf-shade" aria-hidden="true"></span>';
      el.style.zIndex = String(100 - i);
      el.style.right = (S.padR + (i === 0 ? 0 : S.W + (i - 1) * S.step)) + 'px';
      el.style.top = S.leafTop + 'px';
      leavesBox.appendChild(el);
      S.leaves.push({
        el: el, i: i, angle: 0, vel: 0, target: 0, flipped: false, flipping: false,
        hinge: S.padR + (i === 0 ? 0 : S.W + i * S.step)
      });
    }
    S.leaves.sort(function (a, b) { return a.i - b.i; });
  }

  function computeLayout() {
    const sw = stageInner.clientWidth || 1200;
    const sh = stageInner.clientHeight || 420;
    const narrow = sw < 640;
    const N = narrow ? 8 : 24;
    const W = Math.round(clamp(sw * (narrow ? 0.365 : 0.238), narrow ? 116 : 250, 300));
    const padR = narrow ? 32 : 78;
    const tailW = narrow ? 16 : 72;
    const baseInset = narrow ? 6 : 10;
    const leafTop = narrow ? 14 : 24;
    const rollerW = narrow ? 30 : 58;
    const maxStep = narrow ? 9 : 27;
    const minStep = narrow ? 4 : 8;
    const avail = sw - 8 - baseInset - padR - tailW - 2 * W - 10;
    const step = clamp(avail / (N - 1), minStep, maxStep);
    const len = padR + 2 * W + (N - 1) * step + tailW + 8;
    const H = Math.max(180, sh - 2 * (baseInset + leafTop));

    const structureChanged = (N !== S.N) || !S.inited;
    S.narrow = narrow; S.N = N; S.W = W; S.H = H; S.step = step;
    S.padR = padR; S.tailW = tailW; S.baseInset = baseInset; S.leafTop = leafTop;
    S.len = len; S.rollerW = rollerW;

    stageInner.style.setProperty('--leaf-w', W + 'px');
    stageInner.style.setProperty('--leaf-h', H + 'px');
    stageInner.style.setProperty('--len', len + 'px');
    stageInner.style.setProperty('--tail-w', tailW + 'px');
    stageInner.style.setProperty('--base-inset', baseInset + 'px');
    stageInner.style.setProperty('--roller-w', rollerW + 'px');
    rollShell.style.width = 'var(--len)';

    if (structureChanged) {
      const wasOpen = S.progress > 0.5;
      resetScrollState();
      buildLeaves();
      S.progress = wasOpen ? 1 : 0;
      S.targetProgress = wasOpen ? 1 : 0;
      S.inited = true;
    } else {
      // 仅尺寸变化：重排现有叶子的位置
      S.leaves.forEach(function (lf) {
        lf.el.style.right = (S.padR + (lf.i === 0 ? 0 : S.W + (lf.i - 1) * S.step)) + 'px';
        lf.el.style.top = S.leafTop + 'px';
        lf.hinge = S.padR + (lf.i === 0 ? 0 : S.W + (lf.i - 1) * S.step);
      });
    }
    applyTransforms(0);
  }

  function resetScrollState() {
    S.rollTimers.forEach(clearTimeout);
    S.rollTimers = [];
    S.leaves.forEach(function (lf) {
      lf.angle = 0; lf.vel = 0; lf.target = 0; lf.flipped = false; lf.flipping = false;
    });
    // 首页（第 1 叶）全幅粘裱、固定不翻；自第 2 叶起逐叶翻飞
    S.active = S.N > 1 ? 1 : 0; S.flipCount = 0; S.rolling = false; S.uiOpen = false;
    S.display = true;
    updateCaption(true);
    updateControls();
  }

  function updateCaption(force) {
    const k = S.display ? 0 : Math.min(Math.max(S.active, 1), S.N - 1);
    const r = FRONT[k];
    const idx = String(k + 1).padStart(2, '0');
    leafCaption.innerHTML =
      '<span class="lc-index">第 <b>' + idx + '</b> 叶</span>' +
      '<span class="lc-sep"></span>' +
      '<span class="lc-tone">' + r.tone + '</span>' +
      '<span class="lc-rhyme">' + r.simp + '</span>' +
      '<span class="lc-note">' + r.fq + ' · 韵书内页摹绘</span>';
    if (!force) {
      leafCaption.classList.remove('is-swap');
      void leafCaption.offsetWidth;
      leafCaption.classList.add('is-swap');
    }
  }

  function updateControls() {
    const opened = S.targetProgress > 0.5 && S.progress > 0.56;
    const done = !S.display && S.active >= S.N;
    btnUnroll.querySelector('span').textContent = S.targetProgress > 0.5 ? '合卷' : '展卷';
    btnUnroll.setAttribute('aria-label', S.targetProgress > 0.5 ? '合卷' : '展卷');
    btnFlip.disabled = !(opened && !done && !S.rolling && !S.leaves.some(function (l) { return l.flipping; }));
    btnRoll.disabled = !(S.targetProgress > 0.5);
    if (S.targetProgress < 0.5) {
      writeHint('按住书卷向左拖动，或点击「展卷」——看鳞片次第立起。');
    } else if (done) {
      writeHint('展卷至末，仍合为一卷。点击「收卷」，看它如旋风回旋。');
    } else if (S.display) {
      writeHint('鳞片已展，首页静卧右端。点击书叶或「翻一叶」，看后叶逐页翻飞。');
    } else {
      writeHint('已翻过 ' + (S.active - 1) + ' 叶。继续点击书叶，或按空格翻下一页。');
    }
  }
  let lastHint = '';
  function writeHint(t) {
    if (t === lastHint) return;
    lastHint = t;
    stageHint.textContent = t;
  }

  function applyTransforms(t) {
    const shellW = S.len + (S.rollerW - S.len) * easeInOut(S.targetProgress > 0.5 ? Math.min(1, S.progress * 1.04) : S.progress);
    rollShell.style.width = Math.max(S.rollerW, shellW) + 'px';
    rollShell.style.opacity = (S.progress > 0.985) ? '0' : '1';
    const revealed = S.len - shellW;
    for (let n = 0; n < S.leaves.length; n++) {
      const lf = S.leaves[n];
      let sway = 0;
      if (S.display && lf.i > 0 && !lf.flipped && !lf.flipping && lf.angle > 5 && !reduceMotion) {
        sway = Math.sin(t * 0.0011 + lf.i * 0.42) * 2.1;
      }
      const z = lf.flipped ? 6 + n * 0.01 : (lf.angle > 1 ? 0.4 : 0);
      lf.el.style.transform = 'translateZ(' + z + 'px) rotateY(' + (lf.angle + sway).toFixed(2) + 'deg)';
      const shade = lf.flipped ? 0 : clamp((lf.angle - 2) / 95, 0, 1) * 0.72;
      lf.el.style.setProperty('--sh', shade.toFixed(3));
    }
    S.leaves.forEach(function (lf) {
      lf.el.classList.toggle('is-active', !S.display && lf.i === S.active && lf.i > 0 && !lf.flipped && S.progress > 0.9 && lf.angle < 4);
    });
  }

  function easeInOut(x) { return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2; }

  function tick(now) {
    if (!S.inited) { requestAnimationFrame(tick); return; }
    const dt = Math.min(0.034, Math.max(0.001, (now - S.lastT) / 1000 || 0.016));
    S.lastT = now;
    if (!S.visible) { requestAnimationFrame(tick); return; }
    stepPhysics(dt, now);
    applyTransforms(now);
    requestAnimationFrame(tick);
  }

  function stepPhysics(dt, now) {
    // 卷轴开合（阻尼趋近）
    const dp = S.targetProgress - S.progress;
    if (Math.abs(dp) > 0.0005) {
      const rate = S.dragging ? 13 : 4.6;
      S.progress += dp * (1 - Math.exp(-dt * rate));
    } else {
      S.progress = S.targetProgress;
    }
    // 开合越过阈值时刷新按钮与提示
    const isOpenNow = S.targetProgress > 0.5 && S.progress > 0.56;
    if (isOpenNow !== S.uiOpen) {
      S.uiOpen = isOpenNow;
      updateControls();
    }
    const shellW = S.len + (S.rollerW - S.len) * easeInOut(S.targetProgress > 0.5 ? Math.min(1, S.progress * 1.04) : S.progress);
    const revealed = S.len - shellW;

    for (let n = 0; n < S.leaves.length; n++) {
      const lf = S.leaves[n];
      let target;
      if (lf.i === 0) {
        target = 0; // 首页全幅粘裱，始终平铺
      } else if (lf.flipped || lf.flipping) {
        target = 180;
      } else if (S.display) {
        // 观展态：首页之外的书叶鳞次立起，被卷起的部分仍合拢
        target = (lf.hinge < revealed - 2) ? finAngle(lf.i) : 0;
      } else if (lf.i === S.active || lf.i > S.active) {
        target = 0; // 阅读态：当前叶平铺可读，后叶平叠于其下，只露左缘
      } else {
        target = 180;
      }
      const stiff = lf.flipping ? 62 : 48;
      const damp = lf.flipping ? 12.5 : 10.5;
      lf.vel += (target - lf.angle) * stiff * dt;
      lf.vel *= Math.exp(-damp * dt);
      lf.angle += lf.vel * dt;
      if (lf.flipping && lf.angle > 177.5) {
        lf.flipped = true; lf.flipping = false; lf.angle = 180; lf.vel = 0;
        lf.el.style.zIndex = String(200 + (++S.flipCount));
        finishFlip(lf);
      }
    }
  }

  function finishFlip(lf) {
    S.active = lf.i + 1;
    // 新露出的书叶轻轻掀起再落定，提示“翻到了这一页”
    if (S.active < S.N) {
      const nxt = S.leaves[S.active];
      if (nxt && !reduceMotion) nxt.vel = 34;
    }
    updateCaption(false);
    updateControls();
    if (S.active >= S.N) {
      gsap && gsap.fromTo('.stage-controls .ctl', { scale: 1 }, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' });
    }
  }

  function openScroll() {
    if (S.targetProgress > 0.5 || S.rolling) return;
    S.targetProgress = 1;
    Sound.play('unroll');
    updateControls();
  }

  function flipLeaf() {
    if (S.targetProgress < 0.5 || S.active >= S.N || S.rolling) return;
    if (S.leaves.some(function (l) { return l.flipping; })) return;
    const lf = S.leaves[S.active];
    if (!lf || lf.flipped) return;
    S.display = false;   // 由观展态进入阅读态：后叶随之平叠
    lf.flipping = true;
    lf.target = 180;
    Sound.play('flip');
    updateControls();
  }

  function rollUp() {
    if (S.rolling) return;
    const hasOpenState = S.targetProgress > 0.5 || !S.display || S.leaves.some(function (l) { return l.flipped || l.flipping; });
    if (!hasOpenState) return;
    S.rolling = true;
    S.display = true;   // 收卷时书叶重新立起、鳞次旋转
    S.targetProgress = 0;
    Sound.play('unroll');
    updateControls();
    // 旋风
    if (window.gsap && !reduceMotion) {
      gsap.killTweensOf(swirl);
      gsap.fromTo(swirl, { opacity: 0, scale: 0.5, rotation: -40 }, { opacity: 0.9, scale: 1.05, rotation: 200, duration: 1.25, ease: 'power2.out' });
      gsap.to(swirl, { opacity: 0, scale: 0.7, duration: 0.5, delay: 0.95, ease: 'power1.in' });
    }
    // 已翻书叶由后向前依次落回
    const flipped = S.leaves.filter(function (l) { return l.flipped || l.flipping; }).sort(function (a, b) { return b.i - a.i; });
    flipped.forEach(function (lf, idx) {
      const t = setTimeout(function () {
        lf.flipped = false; lf.flipping = false;
        lf.vel = 30;
        lf.el.style.zIndex = String(100 - lf.i);
      }, 70 * idx);
      S.rollTimers.push(t);
    });
    const done = setTimeout(function () {
      S.active = S.N > 1 ? 1 : 0; S.flipCount = 0; S.rolling = false; S.display = true;
      S.leaves.forEach(function (lf) { lf.angle = 0; lf.vel = 0; lf.flipped = false; lf.flipping = false; lf.el.style.zIndex = String(100 - lf.i); });
      updateCaption(true);
      updateControls();
      lastHint = '';
      updateControls();
    }, 520 + 80 * Math.min(flipped.length, 24));
    S.rollTimers.push(done);
  }

  function bindStage() {
    let pDown = null;
    stage.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      pDown = { x: e.clientX, y: e.clientY, p: S.targetProgress, id: e.pointerId };
      S.dragging = false; S.moved = 0;
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    });
    stage.addEventListener('pointermove', function (e) {
      if (!pDown) return;
      const dx = e.clientX - pDown.x;
      const dy = e.clientY - pDown.y;
      S.moved = Math.max(S.moved, Math.abs(dx), Math.abs(dy));
      if (!S.dragging && Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy)) {
        S.dragging = true;
        stage.classList.add('is-dragging');
        S.dragStartP = pDown.p;
        S.dragStartX = pDown.x;
        if (S.rollTimers.length) { S.rollTimers.forEach(clearTimeout); S.rollTimers = []; }
        S.rolling = false;
      }
      if (S.dragging) {
        const dist = stage.clientWidth * 0.52;
        S.targetProgress = clamp(S.dragStartP + (S.dragStartX - e.clientX) / dist, 0, 1);
        S.progress += (S.targetProgress - S.progress) * 0.35;
        updateControls();
      }
    });
    function endDrag(e) {
      if (!pDown) return;
      const wasDrag = S.dragging;
      S.dragging = false;
      stage.classList.remove('is-dragging');
      try { stage.releasePointerCapture(pDown.id); } catch (err) {}
      pDown = null;
      if (wasDrag) {
        if (S.targetProgress > 0.5) {
          S.targetProgress = 1;
          Sound.play('unroll');
          updateControls();
        } else {
          rollUp();   // 未过半则合卷归位，并恢复为观展态
        }
      } else if (S.moved < 7) {
        // 轻点：已展卷时翻叶；合卷时展卷
        if (S.targetProgress > 0.5) { if (S.progress > 0.9) flipLeaf(); }
        else openScroll();
      }
    }
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);

    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (S.targetProgress < 0.5) openScroll();
        else if (e.key !== 'ArrowRight') flipLeaf();
        else flipLeaf();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (S.targetProgress > 0.5) rollUp();
      }
    });

    btnUnroll.addEventListener('click', function () {
      Sound.play('click');
      if (S.targetProgress > 0.5) rollUp(); else openScroll();
    });
    btnFlip.addEventListener('click', function () {
      Sound.play('click');
      flipLeaf();
    });
    btnRoll.addEventListener('click', function () {
      Sound.play('click');
      rollUp();
    });

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        S.visible = entries[0].isIntersecting;
      }, { threshold: 0.02 }).observe(stage);
    }
  }

  function initStage() {
    computeLayout();
    bindStage();
    requestAnimationFrame(tick);
  }

  /* ───────────── 四、展厅：滚入显现与侧签 ───────────── */
  function initReveal() {
    const groups = ['.plates-row', '.works', '.legacy-facts', '.evo-list'];
    groups.forEach(function (sel) {
      $$(sel).forEach(function (box) {
        $$('.reveal', box).forEach(function (el, i) { el.style.setProperty('--d', (i * 90) + 'ms'); });
      });
    });
    if (!('IntersectionObserver' in window) || reduceMotion) {
      $$('.reveal').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    $$('.reveal').forEach(function (el) { io.observe(el); });
  }

  function initChrome() {
    const head = $('#siteHead');
    const rail = $('#rail');
    const railLinks = $$('#rail a');
    const darkIds = ['prologue', 'relic', 'legacy'];
    const ids = ['prologue', 'form', 'history', 'relic', 'craft', 'legacy', 'coda'];
    const sections = ids.map(function (id) { return document.getElementById(id); });

    function onScroll() {
      const y = window.scrollY || window.pageYOffset;
      const isDark = darkIds.some(function (id) {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= 78 && r.bottom > 78;
      });
      head.classList.toggle('is-dark', isDark);
      head.classList.toggle('is-solid', !isDark && y > 40);
      rail.classList.toggle('is-night', isDark);
      let cur = 0;
      const probe = window.innerHeight * 0.42;
      sections.forEach(function (el, i) {
        if (el && el.getBoundingClientRect().top <= probe) cur = i;
      });
      railLinks.forEach(function (a, i) { a.classList.toggle('on', i === cur); });
    }
    let ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
    }, { passive: true });
    onScroll();

    $('#soundBtn').addEventListener('click', function () { Sound.toggle(); });
    $$('#rail a, .brand, .scroll-cue').forEach(function (a) {
      a.addEventListener('click', function () { Sound.play('click'); });
    });
    const toTop = $('#toTop');
    if (toTop) toTop.addEventListener('click', function () {
      Sound.play('click');
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ───────────── 五、结构剖解热点 ───────────── */
  const ANATOMY = {
    '1': { idx: '01', title: '命纸 · 底纸', text: '比书叶略宽的长条厚纸，是整卷书的骨架。书叶彼此并不直接相连，而是依次粘裱在这张底纸上；底纸左端镶丝织包首，右端装木轴。', meta: '关键词 · 长条厚纸 / 骨架 / 包首' },
    '2': { idx: '02', title: '首页 · 全幅粘裱', text: '第一叶单面书写，整幅粘裱在命纸右端，相当于全卷的“首页”。首页展卷即见，不参与翻动；其余书叶由它身后向左排开。', meta: '关键词 · 单面书 / 全幅粘裱 / 卷首' },
    '3': { idx: '03', title: '错缝约 1 厘米', text: '其余书叶只在右端纸边涂浆，依次向左错开约一厘米，粘在命纸上。叶与叶像屋瓦、鱼鳞般层层相叠——这“一厘米”，正是整卷书能够逐页翻飞的关键。', meta: '关键词 · 错缝 / 纸边涂浆 / 鳞次相积' },
    '4': { idx: '04', title: '鳞次相积 · 逐页翻飞', text: '展卷时，后一叶只露出左缘一条；轻轻掀起，整叶便可翻向右侧，翻过的书叶叠在上方，露出下一叶全貌。展至卷末，仍合为一卷。', meta: '关键词 · 翻检 / 两面书写 / 合卷' },
    '5': { idx: '05', title: '木轴 · 收卷如旋风', text: '底纸四周镶丝织品，背面再裱两层宣纸，绷平、砑光；右端装木轴、左端装细木条。收藏时自右向左卷起，书叶鳞次朝同一方向旋转，宛如旋风——故又名“旋风装”。', meta: '关键词 · 木轴 / 自右向左 / 旋风装' }
  };
  function initAnatomy() {
    const wrap = $('#anatomy');
    if (!wrap) return;
    const hots = $$('.hot', wrap);
    const panel = $('#anatomyPanel');
    function setKey(k, silent) {
      wrap.dataset.active = k;
      const d = ANATOMY[k];
      hots.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.key === k)); });
      const idx = $('#apIndex'), title = $('#apTitle'), text = $('#apText'), meta = $('#apMeta');
      idx.textContent = d.idx; title.textContent = d.title; text.textContent = d.text; meta.textContent = d.meta;
      if (!silent && window.gsap && !reduceMotion) {
        gsap.fromTo(panel, { y: 8, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
      }
    }
    hots.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.key === wrap.dataset.active));
      b.addEventListener('click', function () { Sound.play('click'); setKey(b.dataset.key); });
      b.addEventListener('mouseenter', function () { if (window.matchMedia('(hover:hover)').matches) setKey(b.dataset.key, true); });
    });
  }

  /* ───────────── 六、工序手风琴 ───────────── */
  function initSteps() {
    const steps = $$('#steps .step');
    function open(step) {
      steps.forEach(function (s) {
        const on = s === step;
        s.classList.toggle('is-open', on);
        $('.step-btn', s).setAttribute('aria-expanded', String(on));
      });
    }
    steps.forEach(function (s) {
      $('.step-btn', s).addEventListener('click', function () {
        Sound.play('click');
        if (!s.classList.contains('is-open')) open(s); else { /* 保持一项展开，再点不收起以免布局跳空 */ }
      });
    });
  }

  /* ───────────── 七、装帧工坊 ───────────── */
  const B = {
    N: 10, count: 0, rolled: false, autoTimer: null, busy: false,
    bw: 90, bh: 122, step: 12, padR: 16, baseRight: 30, len: 400, baseTop: 74, leafTop: 86
  };
  function initBench() {
    const bench = $('#bench');
    if (!bench) return;
    const stageEl = $('#benchStage');
    const baseEl = $('#benchBase');
    const leavesEl = $('#benchLeaves');
    const rollEl = $('#benchRoll');
    const swirlEl = $('#benchSwirl');
    const countEl = $('#benchCount');
    const totalEl = $('#benchTotal');
    const tipEl = $('#benchTip');
    const rulerEl = $('#benchRuler');
    const btnPaste = $('#btnPaste');
    const btnAuto = $('#btnAuto');
    const btnRoll = $('#btnBenchRoll');
    const btnReset = $('#btnBenchReset');
    const stepEls = $$('#steps .step');
    totalEl.textContent = String(B.N);

    function layoutBench() {
      const sw = stageEl.clientWidth || 560;
      const sh = stageEl.clientHeight || 286;
      const narrow = sw < 480;
      const N = B.N;
      const bw = Math.round(clamp(sw * (narrow ? 0.18 : 0.16), narrow ? 56 : 74, 94));
      const bh = narrow ? 112 : 126;
      const padR = narrow ? 12 : 18;
      const tail = narrow ? 12 : 28;
      const avail = sw - 28 - padR - tail - 2 * bw - 14;
      const step = clamp(avail / (N - 1), 4, 14);
      const len = padR + 2 * bw + (N - 1) * step + tail;
      const baseRight = Math.max(10, (sw - len) / 2);
      const baseTop = narrow ? 56 : 74;
      const leafTop = baseTop + 12;
      B.bw = bw; B.bh = bh; B.step = step; B.padR = padR; B.len = len; B.baseRight = baseRight;
      B.baseTop = baseTop; B.leafTop = leafTop;
      baseEl.style.right = baseRight + 'px';
      baseEl.style.width = len + 'px';
      baseEl.style.top = baseTop + 'px';
      baseEl.style.height = (narrow ? 136 : 150) + 'px';
      rollEl.style.height = ((narrow ? 136 : 150) + 12) + 'px';
      rollEl.style.top = (baseTop - 6) + 'px';
      // 刻度尺
      let ticks = '';
      for (let x = 0; x <= len; x += 8) {
        const major = x % 40 === 0;
        ticks += '<i class="' + (major ? 'major' : '') + '" style="left:' + x + 'px"' + (major ? ' data-cm="' + Math.round(x / 20 * 10) / 10 + 'cm"' : '') + '></i>';
      }
      rulerEl.innerHTML = ticks;
      $$('.b-leaf', leavesEl).forEach(function (el, i) { placeBenchLeaf(el, i); });
    }
    function benchLeafRight(i) {
      return B.baseRight + B.padR + (i === 0 ? 0 : B.bw + (i - 1) * B.step);
    }
    function placeBenchLeaf(el, i) {
      el.style.right = benchLeafRight(i) + 'px';
      el.style.top = B.leafTop + 'px';
      el.style.width = B.bw + 'px';
      el.style.height = B.bh + 'px';
      el.style.zIndex = String(100 - i);
    }
    function setTip(t, swap) {
      tipEl.textContent = t;
      if (swap) { tipEl.classList.remove('is-swap'); void tipEl.offsetWidth; tipEl.classList.add('is-swap'); }
    }
    function setStep(n) {
      stepEls.forEach(function (s) {
        const on = s.dataset.step === String(n);
        s.classList.toggle('is-open', on);
        $('.step-btn', s).setAttribute('aria-expanded', String(on));
      });
    }
    function syncBtns() {
      btnPaste.disabled = B.rolled || B.count >= B.N || B.busy;
      btnAuto.disabled = B.rolled || B.count >= B.N || B.busy;
      btnRoll.disabled = !(B.count >= B.N && !B.rolled && !B.busy);
      btnReset.disabled = B.busy && !B.rolled ? false : false;
    }
    function addLeaf(animated) {
      if (B.count >= B.N || B.rolled) return;
      const i = B.count;
      const el = document.createElement('div');
      el.className = 'b-leaf';
      el.innerHTML = '<span class="b-rules"></span><span class="b-ink"></span><span class="b-seal">鱗</span>';
      placeBenchLeaf(el, i);
      leavesEl.appendChild(el);
      B.count++;
      countEl.textContent = String(B.count);
      Sound.play('paste');
      if (window.gsap && animated && !reduceMotion) {
        gsap.fromTo(el, { rotationY: 82, opacity: 0, z: 26, y: -10 }, { rotationY: 0, opacity: 1, z: 0, y: 0, duration: 0.72, ease: 'back.out(1.45)', onStart: function () { el.classList.add('is-pressed'); } });
      }
      if (B.count === 1) { setTip('首页单面书写，整幅粘裱于命纸右端。', true); setStep(2); }
      else if (B.count < B.N) setTip('第 ' + B.count + ' 叶：只在右端纸边涂浆，向左错开一点，轻轻按实。', true);
      else { setTip('十叶粘毕，鳞次相积。点击「收卷」，看它如旋风回旋。', true); setStep(2); }
      syncBtns();
    }
    function pasteOne() {
      if (B.count >= B.N || B.rolled || B.busy) return;
      addLeaf(true);
    }
    function autoPlay() {
      if (B.busy || B.rolled || B.count >= B.N) return;
      B.busy = true; syncBtns();
      let delay = 0;
      for (let k = B.count; k < B.N; k++) {
        (function (k) {
          const t = setTimeout(function () {
            addLeaf(true);
            if (k === B.N - 1) {
              B.busy = false; syncBtns();
            }
          }, delay);
          B.autoTimer = t;
          delay += 470;
        })(k);
      }
    }
    function benchRoll() {
      if (B.rolled || B.count < B.N || B.busy) return;
      if (B.autoTimer) { clearTimeout(B.autoTimer); B.autoTimer = null; }
      B.rolled = true; B.busy = true; syncBtns();
      Sound.play('unroll'); Sound.play('flip');
      const leaves = $$('.b-leaf', leavesEl);
      if (window.gsap && !reduceMotion) {
        gsap.killTweensOf(leaves);
        gsap.to(leaves.slice().reverse(), { rotationY: 78, duration: 0.5, ease: 'power2.in', stagger: 0.045 });
        gsap.fromTo(rollEl, { opacity: 0, width: 40 }, { opacity: 1, width: B.len + 10, duration: 0.95, delay: 0.28, ease: 'power2.inOut', onStart: function () { rollEl.style.right = (B.baseRight - 5) + 'px'; } });
        gsap.fromTo(swirlEl, { opacity: 0, scale: 0.4, rotation: -30 }, { opacity: 0.85, scale: 1, rotation: 210, duration: 1.3, ease: 'power2.out' });
        gsap.to(swirlEl, { opacity: 0, duration: 0.4, delay: 1.15 });
        gsap.delayedCall(1.35, function () {
          B.busy = false; syncBtns();
          setTip('收卷完成：书叶朝同一方向旋转，宛如旋风——这就是「旋风装」。点「重来」再装一函。', true);
          setStep(4);
        });
      } else {
        rollEl.style.opacity = '1';
        rollEl.style.width = (B.len + 10) + 'px';
        rollEl.style.right = (B.baseRight - 5) + 'px';
        B.busy = false; syncBtns();
        setTip('收卷完成：书叶朝同一方向旋转，宛如旋风——这就是「旋风装」。', true);
        setStep(4);
      }
    }
    function benchReset(silent) {
      if (B.autoTimer) { clearTimeout(B.autoTimer); B.autoTimer = null; }
      if (window.gsap) {
        gsap.killTweensOf($$('.b-leaf', leavesEl));
        gsap.killTweensOf([rollEl, swirlEl]);
      }
      leavesEl.innerHTML = '';
      B.count = 0; B.rolled = false; B.busy = false;
      countEl.textContent = '0';
      rollEl.style.opacity = '0';
      rollEl.style.width = '40px';
      rollEl.style.right = '8px';
      swirlEl.style.opacity = '0';
      if (!silent) { setTip('先裁好命纸。点击「粘一叶」，把书叶一叶一叶粘上去。', true); setStep(1); }
      syncBtns();
    }

    btnPaste.addEventListener('click', function () { Sound.play('click'); pasteOne(); });
    btnAuto.addEventListener('click', function () { Sound.play('click'); autoPlay(); });
    btnRoll.addEventListener('click', function () { benchRoll(); });
    btnReset.addEventListener('click', function () { Sound.play('click'); benchReset(false); });

    layoutBench();
    setStep(1);
    window.addEventListener('resize', debounce(function () {
      layoutBench();
      if (B.count > 0 || B.rolled) benchReset(true);
    }, 220));
  }

  /* ───────────── 八、鳞光带、灯箱 ───────────── */
  function initSheen() {
    const sheen = $('#sheen');
    if (!sheen) return;
    const light = $('.sheen-light', sheen);
    sheen.addEventListener('pointermove', function (e) {
      const r = sheen.getBoundingClientRect();
      light.style.animation = 'none';
      light.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      light.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
    sheen.addEventListener('pointerleave', function () {
      light.style.animation = '';
      light.style.removeProperty('--sx');
      light.style.removeProperty('--sy');
    });
  }

  function initLightbox() {
    const lb = $('#lightbox');
    const img = $('#lbImg');
    const cap = $('#lbCap');
    if (!lb) return;
    let lastTrigger = null;
    function openLb(btn) {
      const fig = btn.closest('.plate');
      img.src = fig.dataset.full;
      img.alt = $('img', fig).alt;
      cap.innerHTML = fig.dataset.caption;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      lastTrigger = btn;
      Sound.play('click');
      $('.lb-close', lb).focus();
    }
    function closeLb() {
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastTrigger) lastTrigger.focus();
    }
    $$('.plate-btn').forEach(function (btn) {
      btn.addEventListener('click', function () { openLb(btn); });
    });
    $$('[data-close]', lb).forEach(function (el) { el.addEventListener('click', closeLb); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !lb.hidden) closeLb();
    });
  }

  /* ───────────── 九、时间轴（GSAP ScrollTrigger） ───────────── */
  function initHistory() {
    const pin = $('#histPin');
    const track = $('#histTrack');
    const vp = $('#histViewport');
    const bar = $('#histBar');
    const tip = $('#histTip');
    if (!pin || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', function () {
      const getDist = function () { return Math.max(0, track.scrollWidth - vp.clientWidth); };
      const st = gsap.to(track, {
        x: function () { return -getDist(); },
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: function () { return '+=' + (getDist() + window.innerHeight * 0.35); },
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            if (bar) bar.style.width = (self.progress * 100).toFixed(1) + '%';
            if (tip) {
              if (self.progress > 0.97) tip.innerHTML = '已至卷末 · 继续向下观展 <i>↓</i>';
              else tip.innerHTML = '左右滚动，沿时间的长卷前行 <i>→</i>';
            }
          }
        }
      });
      return function () { st.scrollTrigger && st.scrollTrigger.kill(); st.kill(); };
    });
    // 字体/图片加载完成后刷新测量
    window.addEventListener('load', function () { setTimeout(function () { ScrollTrigger.refresh(); }, 300); });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { setTimeout(function () { ScrollTrigger.refresh(); }, 120); });
    }
  }

  function debounce(fn, ms) {
    let t;
    return function () {
      clearTimeout(t);
      const args = arguments, ctx = this;
      t = setTimeout(function () { fn.apply(ctx, args); }, ms);
    };
  }

  /* ───────────── 十、启动 ───────────── */
  function revealSite() {
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    const loader = $('#loader');
    if (loader) loader.classList.add('is-done');
    // 序厅微动效
    if (window.gsap && !reduceMotion) {
      gsap.fromTo('.hero-eyebrow .eyebrow-rule', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power3.out', delay: 0.2 });
      gsap.fromTo('.hero-glow', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' });
    }
    S.lastT = performance.now();
    setTimeout(function () {
      if (S.targetProgress < 0.5) { S.targetProgress = 1; updateControls(); }
    }, reduceMotion ? 200 : 1100);
    if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 500);
  }

  function boot() {
    initStage();
    initReveal();
    initChrome();
    initAnatomy();
    initSteps();
    initBench();
    initSheen();
    initLightbox();
    initHistory();

    window.addEventListener('resize', debounce(function () {
      computeLayout();
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    }, 200));

    // 加载页：等字体就绪（或 1.4s 超时）再揭幕
    const started = performance.now();
    const finish = function () {
      const wait = Math.max(0, 750 - (performance.now() - started));
      setTimeout(revealSite, wait);
    };
    if (document.fonts && document.fonts.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise(function (res) { setTimeout(res, 1600); })
      ]).then(finish, finish);
    } else {
      finish();
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
