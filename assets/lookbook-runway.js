/* LOOKBOOK runway (phone view): every look as a full-body model on a transparent background, side by side.
   The middle model is sharp, the neighbours are smaller and blurred; swipe left / right with the finger.
   Tap the middle model -> that look's product page (buy the whole outfit). Tap a neighbour -> it slides to the middle.
   Under the models: the look's name and its pieces (each one opens its own product page).
   Cut-out photos: assets/img/lookbook-cut/<look key>.webp (all the same height, feet at the bottom edge).
   index.html has <section class="lbr lbr--home" id="runway" data-gender="women" data-switch="1"> as section 2 (after the music); fill() builds it.
   data-switch adds WOMEN / MEN buttons under the title.
   Laptop / desktop (>= 900 px): fillDesk() — the same looks as a wide row of models (centre one bigger), a side panel with the look's pieces + price and a
   SHOP THIS LOOK button, arrows / drag / trackpad scroll. No blur there. */
(function () {
  'use strict';
  if (window.BYM_RUNWAY) return;

  // look key -> width / height of its cut-out (a look shows up here only once its cut-out exists)
  var CUT = {"sale-look-art-dept":0.3533,"sale-look-not-from-paris":0.3367,"sale-look-grey-check":0.335,"sale-look-western":0.3192,"sale-look-rhinestone":0.3467,"sale-look-turtleneck":0.2858,"look-w25-bambi-set":0.455,"look-w24-love-authenticity-pink-set":0.2618,"look-2-tech-set":0.3142,"look-8-mantis-art-set":0.4133,"look-9-platinum-cross-set":0.335,"look-w14-art-set":0.2692,"look-w15-crochet-set":0.16,"look-w16-satin-set":0.3,"look-w13-black-wind-set":0.3375,"look-w12-hot-pink-zip-set":0.3292,"look-7-hot-pink-zip-set":0.3317,"look-w11-red-zip-set":0.3267,"look-6-red-zip-set":0.3467,"look-w3-delulu-blazer-set":0.2817,"look-w7-muse-blazer-set":0.285,"look-w8-lace-set":0.2633,"look-w5-black-charm-set":0.2733,"look-w6-black-zip-set":0.3217,"look-w7-grey-zip-set":0.3325,"look-w4-burgundy-charm-set":0.2658,"look-w3-sporty-set":0.4325,"look-3-pink-zip-set":0.3525,"look-4-black-zip-set":0.3533,"look-5-grey-zip-set":0.3525,"look-2-blue-zip-set":0.3342,"look-w2-blue-zip-set":0.3392,"look-1-tech-set":0.3492,"look-w1-logo-set":0.3433,"look-w1-burgundy-baby-wind-set":0.2758,"look-w19-black-leggings-set":0.27,"look-w20-walking-art-blue-set":0.2733,"look-w21-ivory-sporty-set":0.2667,"look-w22-walking-art-black-set":0.2708,"look-w18-love-authenticity-set":0.2842,"look-w23-love-authenticity-black-set":0.2817,"sale-look-velvet-black":0.3125,"sale-look-velvet-beige":0.3233,"sale-look-velvet-khaki":0.24};
  var DIR = 'assets/img/lookbook-cut/';
  var CUTV = { 'look-2-tech-set': 2, 'look-8-mantis-art-set': 1, 'look-9-platinum-cross-set': 1, 'look-w16-satin-set': 2, 'look-w14-art-set': 2, 'look-w15-crochet-set': 2 };   // cut-outs that were replaced by a new photo: a version number so phones drop the old cached file
  /* the Mantis is ~8% taller than the 185 cm models (head to floor); its cut-out has extra room for the antennae above and the insect's legs below the floor line:
     f = cut-out height / standard model height, d = how far the insect legs go under the floor line (both as fractions of the standard model height) */
  var TALL = { 'look-8-mantis-art-set': { f: 1.1034, d: 0.0171 } };
  var tallFix = function (b, im, key) { var T = TALL[key]; if (!T) return; b.style.aspectRatio = String(CUT[key]); im.style.cssText = 'position:absolute;left:0;transform:translateX(12%);bottom:' + (-T.d * 100).toFixed(2) + '%;height:' + (T.f * 100).toFixed(2) + '%;width:auto'; };
  var LEAD = ['look-2-tech-set', 'look-8-mantis-art-set', 'look-9-platinum-cross-set'];   // always the first looks of the MEN carousel, in this order
  /* looks made only of SALES pieces (not catalog looks): tapping the model or a piece opens that piece on the SALES rail below (window.BYM_OPEN_SALE in index.html) */
  var SALE_LOOKS = [
    { key: 'sale-look-velvet-black', gender: 'men', title: 'LOOK 10 — BLACK VELVET SET', items: ['archive-men-velvet-jacket-m', 'archive-men-velvet-sweatpants-black-s'] },
    { key: 'sale-look-velvet-beige', gender: 'men', title: 'LOOK 11 — BEIGE VELVET SET', items: ['archive-men-velvet-jacket-m', 'archive-men-velvet-sweatpants-beige-m'] },
    { key: 'sale-look-velvet-khaki', gender: 'men', title: 'LOOK 12 — KHAKI VELVET SET', items: ['archive-men-velvet-jacket-m', 'archive-men-velvet-sweatpants-khaki-m'] },
    { key: 'sale-look-art-dept', gender: 'men', title: 'LOOK 13 — ART DEPT SET', items: ['archive-men-art-dept-jacket-m', 'archive-men-art-dept-painted-pants-m'] },
    { key: 'sale-look-not-from-paris', gender: 'men', title: 'LOOK 14 — NOT FROM PARIS SET', items: ['archive-men-not-from-paris-jacket-m', 'archive-men-not-from-paris-sweatpants'] },
    { key: 'sale-look-grey-check', gender: 'men', title: 'LOOK 15 — GREY CHECK SET', items: ['archive-men-not-from-paris-jacket-m', 'archive-men-grey-check-pants-s'] },
    { key: 'sale-look-western', gender: 'men', title: 'LOOK 16 — WESTERN SET', items: ['archive-men-western-jacket-not-from-paris-m', 'archive-men-blue-check-logo-pants-s'] },
    { key: 'sale-look-rhinestone', gender: 'men', title: 'LOOK 17 — RHINESTONE SWEATSHIRT', items: ['archive-men-bymarccc-paris-rhinestone-sweatshirt-m'] },
    { key: 'sale-look-turtleneck', gender: 'men', title: 'LOOK 18 — BLACK TURTLENECK', items: ['archive-men-black-turtleneck-m'] }
  ];
  var PHONE = '(max-width: 899px)';

  var CSS = [
    '.lbr{grid-column:1/-1;position:relative;width:100vw;margin:0 0 6px calc(50% - 50vw);padding:2px 0 18px;background:linear-gradient(180deg,#f3f3f2 0%,#f6f6f5 62%,#fff 100%);color:#111;overflow:hidden;font-family:"Jost","Helvetica Neue",Helvetica,Arial,sans-serif;user-select:none;-webkit-user-select:none}',
    '.lbr:empty,.lbr[hidden]{display:none}',
    '.lbr--home{display:flow-root;margin:0;width:100%;overflow:visible;padding-top:0}',
    '.lbr--home .lbr__stage{overflow:hidden}',
    '.lbr--home::before{content:"";position:absolute;left:0;right:0;top:-86px;height:86px;background:linear-gradient(180deg,rgba(243,243,242,0) 0%,rgba(243,243,242,.55) 62%,#f3f3f2 100%);pointer-events:none;z-index:1}',   /* soft fade from the colourful section 1 into the grey of section 2 */
    '.lbr--home .lbr__head{padding-top:0}',
    '.lbr--home .lbr__g{position:relative;z-index:5;justify-content:center;gap:34px;margin:calc(env(safe-area-inset-top,0px) + 26px) 0 0}',
    '.lbr--home .lbr__g button{font-size:15px;letter-spacing:.24em;padding:0 2px 13px;border-bottom-width:1.5px;color:rgba(17,17,17,.42)}',
    '.lbr--home .lbr__g button[aria-pressed="true"]{color:#111}',
    '.lbr__g{display:flex;gap:22px;margin-top:12px}',
    '.lbr__g button{padding:3px 0;border:0;border-bottom:1px solid transparent;background:none;font:inherit;font-size:11px;letter-spacing:.2em;color:#9a9a96;cursor:pointer}',
    '.lbr__g button[aria-pressed="true"]{color:#111;border-bottom-color:#111}',
    '@media(min-width:900px){.lbr:not(.lbr--home){display:none}}',
    '.lbr__head{padding:18px 18px 0}',
    '.lbr__title{margin:0;font-size:27px;font-weight:400;letter-spacing:-.01em;line-height:1.1}',
    '.lbr__sub{margin:6px 0 0;font-size:12px;color:#6f6f6f;letter-spacing:.01em}',
    '.lbr__stage{position:relative;height:min(60svh,540px);margin-top:8px;touch-action:pan-y}',
    '.lbr--home .lbr__stage{height:min(calc(70svh + 5svh),720px);margin-top:-12px}',
    '.lbr--home .lbr__m{height:calc((100% - 66px - 5svh) / 1.093)}',
    '.lbr__m{position:absolute;left:50%;bottom:58px;height:calc(100% - 70px);transform-origin:50% 62%;will-change:transform,filter;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.lbr__m img{display:block;height:100%;width:auto;-webkit-user-drag:none;pointer-events:none;-webkit-box-reflect:below 1px linear-gradient(transparent 88%,rgba(255,255,255,.16))}',
    '.lbr__floor{position:absolute;left:0;right:0;bottom:0;height:104px;background:linear-gradient(180deg,rgba(0,0,0,.05) 0%,rgba(0,0,0,.025) 30%,rgba(255,255,255,.35) 100%);pointer-events:none}',
    '.lbr__bar{position:relative;width:110px;height:2px;margin:6px auto 0;background:rgba(0,0,0,.12);border-radius:2px;overflow:hidden}',
    '.lbr__fill{position:absolute;top:0;bottom:0;left:0;background:#111;border-radius:2px;transition:transform .35s cubic-bezier(.22,1,.36,1)}',
    '.lbr__info{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:22px 18px 10px}',
    '.lbr--home .lbr__info{display:block;padding:6px 18px 6px}',
    '.lbr__meta{display:flex;align-items:center;gap:12px}',
    '.lbr__lk{flex:0 0 auto;font-size:10px;letter-spacing:.2em;color:#6f6f6f;white-space:nowrap}',
    '.lbr__meta .lbr__bar{flex:1 1 auto;min-width:36px;max-width:96px;margin:0 auto}',
    '.lbr__meta .lbr__count{flex:0 0 auto;text-align:right}',
    '.lbr--home .lbr__name{margin:4px 0 0;font-size:18px}',
    '.lbr--home .lbr__items{gap:8px;padding-bottom:2px}',
    '.lbr--home .lbr__it{gap:10px;padding:7px 14px 7px 7px;border-radius:12px}',
    '.lbr--home .lbr__it img{width:46px;height:58px;border-radius:7px}',
    '.lbr--home .lbr__it em{min-width:30px;min-height:30px;display:grid;place-items:center;margin-left:6px}',
    '.lbr__name{margin:0;font-size:18px;font-weight:400;letter-spacing:.005em}',
    '.lbr__name small{display:block;font-size:10px;letter-spacing:.2em;color:#6f6f6f;margin-bottom:3px}',
    '.lbr__count{font-size:10px;letter-spacing:.18em;color:#555;white-space:nowrap}',
    '.lbr__items{display:flex;gap:10px;overflow-x:auto;padding:0 18px 4px;scroll-padding:0 18px;scroll-snap-type:x mandatory;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}',
    '.lbr__items::-webkit-scrollbar{display:none}',
    '.lbr__it{flex:0 0 auto;display:flex;align-items:center;gap:12px;width:auto;max-width:68vw;padding:10px 16px 10px 10px;border-radius:14px;background:#fff;box-shadow:0 1px 0 rgba(0,0,0,.04),0 6px 22px rgba(0,0,0,.05);color:#111;text-decoration:none;scroll-snap-align:start}',
    '.lbr__it img{flex:0 0 auto;width:56px;height:72px;object-fit:cover;border-radius:8px;background:#f0f0f0}',
    '.lbr__it span{flex:0 1 auto;min-width:0;font-size:13px;line-height:1.35}',
    '.lbr__it b{display:block;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.lbr__it i{font-style:normal;color:#555}',
    '.lbr__it em{flex:0 0 auto;margin-left:10px;font-style:normal;font-size:22px;font-weight:300;line-height:1;color:#111}',
    '.lbr__mo{display:inline-block;margin-left:8px;padding:2px 7px;border:1px solid #111;border-radius:999px;font-size:9px;letter-spacing:.16em;vertical-align:middle}',
    '.lbd{max-width:1500px;margin:0 auto;padding:26px clamp(22px,4vw,64px) 34px}',
    '.lbd__top{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:20px;margin-bottom:12px}',
    '.lbd__top .lbr__g{margin:0 auto}',
    '.lbd__n{position:absolute;right:0;bottom:12px}',
    '.lbd .lbr__g{margin:0;gap:34px}',
    '.lbd .lbr__g button{font-size:18px;letter-spacing:.26em;padding:2px 2px 10px;border-bottom-width:1.5px;color:rgba(17,17,17,.4)}',
    '.lbd .lbr__g button[aria-pressed="true"]{color:#111}',
    '.lbd .lbr__g button:hover{color:#111}',
    '.lbd__n{font-size:11px;letter-spacing:.2em;color:#777;padding-bottom:12px}',
    '.lbd__body{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:26px;align-items:stretch}',
    '.lbd__stage{position:relative;height:clamp(462px,68svh,660px);overflow:hidden;cursor:grab;touch-action:pan-y;outline:none}',
    '.lbd__stage:active{cursor:grabbing}',
    '.lbd__m{position:absolute;left:50%;bottom:30px;height:calc(100% - 36px);transform-origin:50% 100%;will-change:transform;cursor:pointer}',
    '.lbd__m img{display:block;height:100%;width:auto;-webkit-user-drag:none;pointer-events:none;-webkit-box-reflect:below 1px linear-gradient(transparent 90%,rgba(255,255,255,.14))}',
    '.lbd__m.is-front::after{content:"+";position:absolute;left:50%;top:36%;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:rgba(255,255,255,.92);color:#111;font-size:20px;font-weight:300;line-height:29px;text-align:center;box-shadow:0 2px 10px rgba(0,0,0,.18);pointer-events:none}',
    '.lbd__panel{background:#fff;border-radius:18px;padding:22px 20px 20px;box-shadow:0 1px 0 rgba(0,0,0,.04),0 10px 34px rgba(0,0,0,.06);display:flex;flex-direction:column;min-height:0}',
    '.lbd__pk{font-size:10px;letter-spacing:.2em;color:#6f6f6f}',
    '.lbd__pn{margin:6px 0 14px;font-size:22px;font-weight:400;letter-spacing:-.005em;line-height:1.15}',
    '.lbd__list{display:flex;flex-direction:column;gap:10px;flex:1 1 auto;overflow:auto;scrollbar-width:thin}',
    '.lbd__it{display:flex;align-items:center;gap:12px;padding:8px;border-radius:12px;background:#f7f7f6;color:#111;text-decoration:none}',
    '.lbd__it:hover{background:#efefed}',
    '.lbd__it img{width:52px;height:68px;object-fit:cover;border-radius:8px;background:#eee;flex:0 0 auto}',
    '.lbd__it span{flex:1 1 auto;min-width:0;font-size:13px;line-height:1.35}',
    '.lbd__it b{display:block;font-weight:500}',
    '.lbd__it i{font-style:normal;color:#555}',
    '.lbd__it em{flex:0 0 auto;font-style:normal;font-size:20px;font-weight:300;padding-right:4px}',
    '.lbd__tot{display:flex;justify-content:space-between;align-items:baseline;margin:16px 2px 12px;font-size:11px;letter-spacing:.16em;color:#555}',
    '.lbd__pr{font-size:16px;letter-spacing:.02em;color:#111;font-weight:600}',
    '.lbd__pr s{color:#999;font-weight:400;font-size:13px;margin-right:8px}',
    '.lbd__cta{display:block;text-align:center;background:#111;color:#fff;text-decoration:none;font-size:12px;letter-spacing:.18em;padding:15px 12px;border-radius:999px}',
    '.lbd__cta:hover{background:#000}',
    '.lbd__nav{display:flex;align-items:center;gap:16px;margin-top:16px}',
    '.lbd__arrow{width:40px;height:40px;border-radius:50%;border:1px solid #d8d8d6;background:#fff;color:#111;display:grid;place-items:center;cursor:pointer;padding:0}',
    '.lbd__arrow:hover{border-color:#111}',
    '.lbd__arrow svg{width:16px;height:16px}',
    '.lbd__nav .lbr__bar{margin:0;width:180px}',
    '.lbd__cnt{font-size:11px;letter-spacing:.18em;color:#555}',
    '@media(max-width:1100px){.lbd__body{grid-template-columns:minmax(0,1fr) 290px}}'
  ].join('\n');

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var money = function (n) { return typeof window.BYM_FMT === 'function' ? window.BYM_FMT(n) : n + ' RON'; };
  var go = function (url) { var s = /^#sale=(\w+)\/(.+)$/.exec(url); if (s) { if (window.BYM_OPEN_SALE) window.BYM_OPEN_SALE(s[1], s[2].split('/')[0], s[2].split('/')[1]); return; } if (window.BYM_NAV && window.BYM_NAV.navigate) window.BYM_NAV.navigate(url); else location.href = url; };
  var pieceUrl = function (k, q, col) { return q.railArchive || /^archive-/.test(k) ? '#sale=' + (q.gender || 'men') + '/' + String(q.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '/' + encodeURIComponent(((q.colours || [])[0] || {}).name || '') : 'bymarccc-product.html?p=' + encodeURIComponent(k) + (col ? '&c=' + encodeURIComponent(col) : ''); };
  var lookUrl = function (x) { var C = window.BYMARCCC_CATALOG.CATALOG, k = x.p.lookItems && x.p.lookItems[0]; return x.p.sale ? pieceUrl(k, C[k]) : 'bymarccc-product.html?p=' + encodeURIComponent(x.key); };
  var priceHtml = function (q) { var p = typeof q.salePrice === 'number' ? q.salePrice : q.price; return typeof p !== 'number' ? '' : (q.railArchive && q.price > p ? '<s style="color:#999;margin-right:5px">' + esc(money(q.price)) + '</s>' : '') + esc(money(p)); };
  var titleCase = function (s) { return String(s || '').toLowerCase().replace(/(^|[\s&-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); };

  function looksFor(gender) {
    var C = (window.BYMARCCC_CATALOG || {}).CATALOG || {};
    var list = Object.keys(C).filter(function (k) {
      var p = C[k]; if (!p || !CUT[k] || p.hidden || !(p.collections || []).includes('looks')) return false;
      return (p.genders || [p.gender || 'men']).indexOf(gender) !== -1;
    }).sort(function (a, b) { return (C[a].lookNo || 99) - (C[b].lookNo || 99); }).map(function (k) { return { key: k, p: C[k] }; });
    var sale = SALE_LOOKS.filter(function (s) { return s.gender === gender && s.items.every(function (k) { return C[k]; }); }).map(function (s) {
      var sum = function (f) { return s.items.reduce(function (n, k) { return n + f(C[k]); }, 0); };
      return { key: s.key, p: { title: s.title, lookItems: s.items, sale: s.gender, currency: 'RON', price: sum(function (q) { return q.price; }), salePrice: sum(function (q) { return q.salePrice || q.price; }) } };
    });
    return sale.concat(list);   // right after the LEAD looks
  }

  /* section 3 follows the switch: WOMEN → the women's shop right under section 2; MEN → the men's shop is moved up there (the other one goes below it / back to its place) */
  function placeShops(host, gender) {
    var women = document.getElementById('shopWomen'), men = document.getElementById('shop'), cust = document.getElementById('shopCustomize');
    if (!women || !men || !host.parentNode) return;
    var sales = document.getElementById('shopSales');
    if (!sales || !cust) {
      if (gender === 'men') { if (host.nextElementSibling !== men) host.after(men); }
      else { if (host.nextElementSibling !== women) host.after(women); if (cust && cust.previousElementSibling !== men) cust.before(men); }
      return;
    }
    /* section 3 = that gender's shop, section 4 = that gender's SALES, then CUSTOMIZE, then the other gender's shop */
    var first = gender === 'men' ? men : women, other = gender === 'men' ? women : men;
    var sales2 = document.getElementById('shopSales2'), otherG = gender === 'men' ? 'women' : 'men';
    [first, sales, cust, other].concat(sales2 ? [sales2] : []).reduce(function (prev, el) { if (prev.nextElementSibling !== el) prev.after(el); return el; }, host);
    function railFor(sec, g) {
      var rail = sec.querySelector('bym-women-sale-rail');
      if (sec.dataset.gender !== g || !rail || rail.dataset.gender !== g) {
        sec.dataset.gender = g;
        var fresh = document.createElement('bym-women-sale-rail'); fresh.dataset.gender = g;
        if (rail) rail.replaceWith(fresh); else sec.querySelector('.shop__grid').appendChild(fresh);
      }
    }
    railFor(sales, gender);
    if (sales2) railFor(sales2, otherG);   /* phone: the other gender's SALES sits under its shop too (hidden on laptop) */
  }

  function fill(host) {
    if (!host || host.dataset.lbrReady === '1') return;
    if (matchMedia('(min-width: 900px)').matches) return fillDesk(host);
    if (!matchMedia(PHONE).matches) return;
    if (host._lbrAbort) host._lbrAbort.abort();
    var ab = host._lbrAbort = new AbortController(), sig = { signal: ab.signal };
    var gender = host.dataset.gender === 'men' ? 'men' : 'women';
    var L = looksFor(gender); if (L.length < 2) { host.hidden = true; return; }
    var first = L.findIndex(function (look) { return look.key === host.dataset.firstLook; });
    if (first > 0) L.unshift(L.splice(first, 1)[0]);
    if (gender === 'men') { for (var li = LEAD.length - 1; li >= 0; li--) { var lk = L.findIndex(function (look) { return look.key === LEAD[li]; }); if (lk > 0) L.unshift(L.splice(lk, 1)[0]); } }
    host.dataset.lbrReady = '1';
    if (!document.getElementById('lbr-css')) { var st = document.createElement('style'); st.id = 'lbr-css'; st.textContent = CSS; document.head.appendChild(st); }
    var C = window.BYMARCCC_CATALOG.CATALOG, N = L.length;
    host.innerHTML = '<div class="lbr__head">' + (host.dataset.switch ? '' : '<h3 class="lbr__title">' + (gender === 'men' ? 'Men' : 'Women') + ' Lookbook</h3><p class="lbr__sub">' + N + ' looks, styled head to toe. Tap the look to shop it.</p>') +
      (host.dataset.switch ? '<nav class="lbr__g" aria-label="Lookbook"><button type="button" data-g="women" aria-pressed="' + (gender === 'women') + '">WOMEN</button><button type="button" data-g="men" aria-pressed="' + (gender === 'men') + '">MEN</button></nav>' : '') + '</div>' +
      '<div class="lbr__stage" aria-roledescription="carousel" aria-label="Lookbook"><div class="lbr__floor"></div></div>' +
      (host.dataset.switch ? '<div class="lbr__info"><div class="lbr__meta"><small class="lbr__lk"></small><div class="lbr__bar"><div class="lbr__fill"></div></div><span class="lbr__count"></span></div><h4 class="lbr__name"></h4></div>'   // home: LOOK n · progress · PIECES in one row
        : '<div class="lbr__bar"><div class="lbr__fill"></div></div><div class="lbr__info"><h4 class="lbr__name"></h4><span class="lbr__count"></span></div>') + '<div class="lbr__items"></div>';
    var stage = host.querySelector('.lbr__stage'), fillEl = host.querySelector('.lbr__fill'), nameEl = host.querySelector('.lbr__name'),
      countEl = host.querySelector('.lbr__count'), itemsEl = host.querySelector('.lbr__items'), lkEl = host.querySelector('.lbr__lk');
    fillEl.style.width = (100 / N) + '%';
    host.querySelectorAll('.lbr__g button').forEach(function (bt) { bt.addEventListener('click', function () { if (bt.dataset.g === gender) return; if (raf) cancelAnimationFrame(raf); host.dataset.gender = bt.dataset.g; host.dataset.lbrReady = ''; fill(host); if (host.dataset.switch) placeShops(host, bt.dataset.g); }); });

    var els = L.map(function (x, i) {
      var b = document.createElement('div'); b.className = 'lbr__m'; b.setAttribute('role', 'button'); b.tabIndex = 0;
      b.setAttribute('aria-label', x.p.title);
      var im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false; if (i > 3) im.loading = 'lazy'; im.src = DIR + x.key + '.webp' + (CUTV[x.key] ? '?v=' + CUTV[x.key] : '');
      tallFix(b, im, x.key); b.appendChild(im); stage.appendChild(b);
      b.addEventListener('click', function () { if (moved) return; if (i === idxOf(pos)) go(lookUrl(x)); else snapTo(Math.round(pos) + wrapD(i - pos)); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(lookUrl(x)); });
      return b;
    });

    var pos = 0, target = 0, raf = 0, shown = -1, moved = false;
    function stepPx() { return Math.min(window.innerWidth * 0.34, 180); }
    var wrapD = function (d) { d = ((d % N) + N) % N; return d > N / 2 ? d - N : d; };   // endless: left of LOOK 1 sits the last look
    var idxOf = function (p) { return ((Math.round(p) % N) + N) % N; };
    function paint() {
      var step = stepPx(), h = els[0].offsetHeight || (stage.clientHeight - 70);
      els.forEach(function (b, i) {
        var d = wrapD(i - pos), ad = Math.abs(d);
        if (ad > 2.6) { b.style.visibility = 'hidden'; return; }
        b.style.visibility = '';
        var k = Math.min(1, ad), sc = (1 - 0.14 * k - 0.07 * Math.max(0, ad - 1)) * (1 + 0.10 * (1 - k));   // neighbours only a little smaller, and lifted (scaled around the hips, not the feet)
        var w = h * CUT[L[i].key];
        var x = Math.sign(d) * (k * step + Math.max(0, ad - 1) * step * 0.58);
        b.style.transform = 'translate3d(' + (x - w / 2) + 'px,0,0) scale(' + sc + ')';
        b.style.filter = k > 0.02 ? 'blur(' + (k * 2.8 + Math.max(0, ad - 1) * 1.4).toFixed(2) + 'px)' : 'none';
        b.style.opacity = String(1 - 0.12 * k - 0.2 * Math.max(0, ad - 1));
        b.style.zIndex = String(100 - Math.round(ad * 10));
      });
      var cur = idxOf(pos);
      fillEl.style.transform = 'translateX(' + (cur * 100) + '%)';
      if (cur !== shown) { shown = cur; info(cur); }
    }
    function info(i) {
      var x = L[i], p = x.p, m = /^LOOK\s*(\d+)\s*[—-]\s*(.+)$/i.exec(String(p.title || ''));
      var lk = (m ? 'LOOK ' + m[1] : 'LOOK') + (p.membersOnly ? '<span class="lbr__mo">MEMBERS ONLY</span>' : '');
      if (lkEl) { lkEl.innerHTML = lk; nameEl.textContent = titleCase(m ? m[2] : p.title); }
      else nameEl.innerHTML = '<small>' + lk + '</small>' + esc(titleCase(m ? m[2] : p.title));
      var items = (p.lookItems || []).map(function (k) { return [k, C[k]]; }).filter(function (e) { return e[1] && e[1].gallery && e[1].gallery.length; });
      countEl.textContent = items.length ? items.length + (items.length === 1 ? ' PIECE' : ' PIECES') : '';
      itemsEl.innerHTML = items.map(function (e) {
        var q = e[1], col = (p.lookColour || {})[e[0]], ci = col && q.slideColours ? q.slideColours.indexOf(col) : -1;   // a look can use one colour of a piece (e.g. the black tee)
        var g = q.gallery[ci > 0 ? ci : 0], src = g.src || g;
        return '<a class="lbr__it" href="' + pieceUrl(e[0], q, col) + '"><img src="' + esc(src) + '" alt="" loading="lazy" decoding="async">' +
          '<span><b>' + esc(q.title) + '</b><i>' + priceHtml(q) + '</i></span><em aria-hidden="true">+</em></a>';
      }).join('');
      itemsEl.scrollLeft = 0;
    }
    itemsEl.addEventListener('click', function (e) { var a = e.target.closest('a.lbr__it'); if (!a) return; e.preventDefault(); go(a.getAttribute('href')); });

    function animate() {
      raf = 0; var d = target - pos;
      if (Math.abs(d) < 0.001) { pos = target; paint(); return; }
      pos += d * 0.18; paint(); raf = requestAnimationFrame(animate);
    }
    function snapTo(i) { target = Math.round(i); if (!raf) raf = requestAnimationFrame(animate); }

    // finger / mouse drag
    var drag = null;
    function start(x, y) { if (raf) { cancelAnimationFrame(raf); raf = 0; } moved = false; drag = { x0: x, y0: y, p0: pos, axis: null, t: performance.now(), lx: x, v: 0 }; }
    function move(x, y) {
      if (!drag) return false; var dx = x - drag.x0, dy = y - drag.y0;
      if (!drag.axis) { if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return false; drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; }
      if (drag.axis !== 'x') return false;
      moved = true; var now = performance.now(); drag.v = (x - drag.lx) / Math.max(1, now - drag.t); drag.t = now; drag.lx = x;
      pos = drag.p0 - dx / stepPx(); paint(); return true;
    }
    function end() {
      if (!drag) return; var axis = drag.axis, v = drag.v, p0 = drag.p0; drag = null; if (axis !== 'x') return;
      var t = Math.round(pos);   // a quick flick moves one look even when the finger travelled less than half a step
      if (t === Math.round(p0) && Math.abs(v) > 0.35) t = Math.round(p0) + (v < 0 ? 1 : -1);
      snapTo(t);
      setTimeout(function () { moved = false; }, 60);
    }
    stage.addEventListener('touchstart', function (e) { var t = e.touches[0]; start(t.clientX, t.clientY); }, { passive: true });
    stage.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (move(t.clientX, t.clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
    stage.addEventListener('touchend', end); stage.addEventListener('touchcancel', end);
    stage.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') start(e.clientX, e.clientY); });
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && drag) move(e.clientX, e.clientY); }, sig);
    window.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') end(); }, sig);
    window.addEventListener('resize', function () { if (host.isConnected) paint(); }, sig);
    paint();
  }

  /* ---------- laptop / desktop ---------- */
  function fillDesk(host) {
    if (host._lbrAbort) host._lbrAbort.abort();
    var ab = host._lbrAbort = new AbortController(), sig = { signal: ab.signal };
    var gender = host.dataset.gender === 'men' ? 'men' : 'women';
    var L = looksFor(gender); if (L.length < 2) { host.hidden = true; return; }
    var first = L.findIndex(function (look) { return look.key === host.dataset.firstLook; });
    if (first > 0) L.unshift(L.splice(first, 1)[0]);
    if (gender === 'men') { for (var li = LEAD.length - 1; li >= 0; li--) { var lk = L.findIndex(function (look) { return look.key === LEAD[li]; }); if (lk > 0) L.unshift(L.splice(lk, 1)[0]); } }
    host.dataset.lbrReady = '1';
    if (!document.getElementById('lbr-css')) { var st = document.createElement('style'); st.id = 'lbr-css'; st.textContent = CSS; document.head.appendChild(st); }
    var C = window.BYMARCCC_CATALOG.CATALOG, N = L.length;
    var arrow = function (d) { return '<button class="lbd__arrow" type="button" data-d="' + d + '" aria-label="' + (d < 0 ? 'Previous look' : 'Next look') + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + (d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7') + '"/></svg></button>'; };
    host.innerHTML = '<div class="lbd"><div class="lbd__top">' +
      (host.dataset.switch ? '<nav class="lbr__g" aria-label="Lookbook"><button type="button" data-g="women" aria-pressed="' + (gender === 'women') + '">WOMEN</button><button type="button" data-g="men" aria-pressed="' + (gender === 'men') + '">MEN</button></nav>' : '<h3 class="lbr__title">' + (gender === 'men' ? 'Men' : 'Women') + ' Lookbook</h3>') +
      '<span class="lbd__n">' + N + ' LOOKS</span></div>' +
      '<div class="lbd__body"><div class="lbd__stage" tabindex="0" aria-roledescription="carousel" aria-label="Lookbook"><div class="lbr__floor"></div></div><aside class="lbd__panel" aria-live="polite"></aside></div>' +
      '<div class="lbd__nav">' + arrow(-1) + '<div class="lbr__bar"><div class="lbr__fill"></div></div>' + arrow(1) + '<span class="lbd__cnt"></span></div></div>';
    var stage = host.querySelector('.lbd__stage'), panel = host.querySelector('.lbd__panel'), fillEl = host.querySelector('.lbr__fill'), cntEl = host.querySelector('.lbd__cnt');
    fillEl.style.width = (100 / N) + '%';
    host.querySelectorAll('.lbr__g button').forEach(function (bt) { bt.addEventListener('click', function () { if (bt.dataset.g === gender) return; host.dataset.gender = bt.dataset.g; host.dataset.lbrReady = ''; fill(host); if (host.dataset.switch) placeShops(host, bt.dataset.g); }); });

    var pos = 0, target = 0, raf = 0, shown = -1, moved = false, wt = 0;
    var M = N >= 10 ? N : N * Math.ceil(10 / N);   // few looks (men): the ring repeats them so the line-up on the left is always long
    var wrapD = function (d) { d = ((d % M) + M) % M; return d > M / 2 ? d - M : d; };
    var idxOf = function (p) { return ((Math.round(p) % M) + M) % M; };
    var stepPx = function () { return Math.max(118, Math.min(196, stage.clientWidth * 0.158)); };
    var els = Array.from({ length: M }, function (_, i) { return L[i % N]; }).map(function (x, i) {
      var b = document.createElement('div'); b.className = 'lbd__m'; b.setAttribute('role', 'button'); b.tabIndex = -1; b.setAttribute('aria-label', x.p.title);
      var im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false; if (i > 4) im.loading = 'lazy'; im.src = DIR + x.key + '.webp' + (CUTV[x.key] ? '?v=' + CUTV[x.key] : '');
      tallFix(b, im, x.key); b.appendChild(im); stage.appendChild(b);
      b.addEventListener('click', function () { if (moved) return; if (i === idxOf(pos)) go(lookUrl(x)); else snapTo(Math.round(pos) + wrapD(i - pos)); });
      return b;
    });
    function paint() {
      /* Catwalk line-up: the active look stands big at the RIGHT of the stage, the looks already seen line up to its left, smaller and smaller (like a
         receding line); the next look waits blurred behind the front one and steps forward (sharpening, growing) while the old front slides into the line. */
      var W = stage.clientWidth, h = stage.clientHeight - 36, wF = h * 0.42, xF = W - wF / 2 - 6, A = 0.6 * wF, r = 0.84;
      els.forEach(function (b, i) {
        var d = wrapD(i - pos), ad = Math.abs(d);
        if (d > 1.02 || ad > 8.5) { b.style.visibility = 'hidden'; return; }
        b.style.visibility = '';
        var sc, cx, blur = 0, op = 1;
        if (d > 0) {                                   // coming forward from behind
          sc = 1 - 0.14 * d; cx = xF - 18 * d; blur = 10 * d; op = 1 - 0.65 * d;
        } else {                                       // front (d = 0) and the line-up on its left
          sc = ad < 1 ? 1 - 0.24 * ad : 0.76 * Math.pow(0.9, ad - 1);
          cx = xF - A * (1 - Math.pow(r, ad)) / (1 - r);
          blur = ad < 1 ? 1.2 * ad : 0; op = ad > 5.5 ? Math.max(0, 1 - (ad - 5.5) / 3) : 1;
        }
        var w = h * CUT[L[i % N].key], lift = (1 - sc) * 16;
        b.style.transform = 'translate3d(' + (cx - W / 2 - w / 2) + 'px,' + (-lift).toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ')';
        b.style.opacity = op.toFixed(3);
        b.style.filter = blur > 0.25 ? 'blur(' + blur.toFixed(1) + 'px)' : '';
        b.style.pointerEvents = d > 0.05 ? 'none' : '';
        b.style.zIndex = String(d > 0 ? Math.round(95 - d * 10) : 100 - Math.round(ad * 10));
        b.classList.toggle('is-front', ad < 0.5);
      });
      var cur = idxOf(pos) % N;
      fillEl.style.transform = 'translateX(' + (cur * 100) + '%)';
      if (cur !== shown) { shown = cur; info(cur); }
    }
    function info(i) {
      var x = L[i], p = x.p, m = /^LOOK\s*(\d+)\s*[—-]\s*(.+)$/i.exec(String(p.title || ''));
      var items = (p.lookItems || []).map(function (k) { return [k, C[k]]; }).filter(function (e) { return e[1] && e[1].gallery && e[1].gallery.length; });
      var rows = items.map(function (e) {
        var q = e[1], col = (p.lookColour || {})[e[0]], ci = col && q.slideColours ? q.slideColours.indexOf(col) : -1;
        var g = q.gallery[ci > 0 ? ci : 0], src = g.src || g;
        return '<a class="lbd__it" href="' + pieceUrl(e[0], q, col) + '"><img src="' + esc(src) + '" alt="" loading="lazy" decoding="async">' +
          '<span><b>' + esc(q.title) + '</b><i>' + priceHtml(q) + '</i></span><em aria-hidden="true">+</em></a>';
      }).join('');
      var price = p.membersOnly ? '' : (typeof p.salePrice === 'number' ? '<s>' + esc(money(p.price)) + '</s>' + esc(money(p.salePrice)) : (typeof p.price === 'number' ? esc(money(p.price)) : ''));
      panel.innerHTML = '<div class="lbd__pk">' + (m ? 'LOOK ' + m[1] : 'LOOK') + (p.membersOnly ? '<span class="lbr__mo">MEMBERS ONLY</span>' : '') + '</div>' +
        '<h3 class="lbd__pn">' + esc(titleCase(m ? m[2] : p.title)) + '</h3><div class="lbd__list">' + rows + '</div>' +
        '<div class="lbd__tot"><span>' + items.length + (items.length === 1 ? ' PIECE' : ' PIECES') + '</span><span class="lbd__pr">' + price + '</span></div>' +
        '<a class="lbd__cta" href="' + lookUrl(x) + '">SHOP THIS LOOK</a>';
      cntEl.textContent = (i + 1) + ' / ' + N;
    }
    panel.addEventListener('click', function (e) { var a = e.target.closest('a'); if (!a) return; e.preventDefault(); go(a.getAttribute('href')); });
    function animate() { raf = 0; var d = target - pos; if (Math.abs(d) < 0.001) { pos = target; paint(); return; } pos += d * 0.16; paint(); raf = requestAnimationFrame(animate); }
    function snapTo(i) { target = Math.round(i); if (!raf) raf = requestAnimationFrame(animate); }
    host.querySelectorAll('.lbd__arrow').forEach(function (a) { a.addEventListener('click', function () { snapTo(Math.round(pos) + Number(a.dataset.d)); }); });
    stage.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); snapTo(Math.round(pos) + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); snapTo(Math.round(pos) - 1); } else if (e.key === 'Enter') go(lookUrl(L[idxOf(pos)])); });
    stage.addEventListener('wheel', function (e) {   // trackpad two-finger sideways scroll
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); if (raf) { cancelAnimationFrame(raf); raf = 0; }
      pos += e.deltaX / (stepPx() * 1.5); paint(); clearTimeout(wt); wt = setTimeout(function () { snapTo(Math.round(pos)); }, 140);
    }, { passive: false });
    // mouse / finger drag
    var drag = null;
    function start(x, y) { if (raf) { cancelAnimationFrame(raf); raf = 0; } moved = false; drag = { x0: x, y0: y, p0: pos, axis: null, t: performance.now(), lx: x, v: 0 }; }
    function move(x, y) {
      if (!drag) return false; var dx = x - drag.x0, dy = y - drag.y0;
      if (!drag.axis) { if (Math.abs(dx) < 5 && Math.abs(dy) < 5) return false; drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; }
      if (drag.axis !== 'x') return false;
      moved = true; var now = performance.now(); drag.v = (x - drag.lx) / Math.max(1, now - drag.t); drag.t = now; drag.lx = x;
      pos = drag.p0 - dx / stepPx(); paint(); return true;
    }
    function end() {
      if (!drag) return; var axis = drag.axis, v = drag.v, p0 = drag.p0; drag = null; if (axis !== 'x') return;
      var t = Math.round(pos); if (t === Math.round(p0) && Math.abs(v) > 0.35) t = Math.round(p0) + (v < 0 ? 1 : -1);
      snapTo(t); setTimeout(function () { moved = false; }, 60);
    }
    stage.addEventListener('touchstart', function (e) { var t = e.touches[0]; start(t.clientX, t.clientY); }, { passive: true });
    stage.addEventListener('touchmove', function (e) { var t = e.touches[0]; if (move(t.clientX, t.clientY) && e.cancelable) e.preventDefault(); }, { passive: false });
    stage.addEventListener('touchend', end); stage.addEventListener('touchcancel', end);
    stage.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse') start(e.clientX, e.clientY); });
    window.addEventListener('pointermove', function (e) { if (e.pointerType === 'mouse' && drag) move(e.clientX, e.clientY); }, sig);
    window.addEventListener('pointerup', function (e) { if (e.pointerType === 'mouse') end(); }, sig);
    window.addEventListener('resize', function () { if (host.isConnected) paint(); }, sig);
    paint();
  }

  // phone <-> laptop: rebuild with the right layout when the window crosses 900 px
  try { matchMedia('(min-width: 900px)').addEventListener('change', function () { document.querySelectorAll('.lbr--home').forEach(function (h) { if (h._lbrAbort) h._lbrAbort.abort(); h.hidden = false; h.dataset.lbrReady = ''; h.innerHTML = ''; fill(h); }); }); } catch (e) {}

  function fillAll() { document.querySelectorAll('.lbr:not([data-lbr-ready="1"])').forEach(fill); }
  window.BYM_RUNWAY = { fill: fill, fillAll: fillAll };
  fillAll();
})();
