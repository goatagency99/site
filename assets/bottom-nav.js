/* bymarccc — phone bottom navigation: Home · Shop · Search · Account · Bag.
   Big white pill at the top of a page, shrinks (icons only) while scrolling down, grows again on scroll up.
   Shop returns to the product page you were on. Phone only (< 900 px). */
(function () {
  'use strict';
  if (window.BYM_BNAV) return; window.BYM_BNAV = true;
  var mq = matchMedia('(max-width: 899px)');
  var path = location.pathname;
  if (/checkout|order\.html|pay-in-2|privacy|terms|custom-baby-tee|rail-preview/.test(path)) return;

  var ICON = {
    home: '<path d="M3.5 11 12 4l8.500 7v9H14v-6h-4v6H3.500z"/>',
    shop: '<rect x="4" y="4" width="6.500" height="6.500" rx="1"/><rect x="13.500" y="4" width="6.500" height="6.500" rx="1"/><rect x="4" y="13.500" width="6.500" height="6.500" rx="1"/><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1"/>',
    search: '<circle cx="11" cy="11" r="6.500"/><path d="M20 20l-4.200-4.200"/>',
    account: '<circle cx="12" cy="8.500" r="3.800"/><path d="M4.500 20.500c.8-4 3.700-6 7.500-6s6.700 2 7.500 6"/>',
    bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.500a3 3 0 016 0V8"/>'
  };
  function btn(id, label) {
    return '<button type="button" class="bnav__b" data-k="' + id + '" aria-label="' + label + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[id] + '</svg><span>' + label + '</span><i class="bnav__n" hidden></i></button>';
  }

  var css = '' +
    ':root{--bnav-h:0px}' +
    '.bnav{position:fixed;left:12px;right:12px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:130;display:none;align-items:stretch;justify-content:space-around;background:#fff;color:#111;border-radius:999px;box-shadow:0 6px 28px rgba(0,0,0,.18),0 0 0 1px rgba(0,0,0,.05);padding:10px 8px;font-family:"Jost","Helvetica Neue",Arial,sans-serif;transition:padding .28s cubic-bezier(.22,1,.36,1),left .28s,right .28s,transform .28s;-webkit-tap-highlight-color:transparent}' +
    '.bnav__b{position:relative;flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;border:0;background:none;color:inherit;font:inherit;padding:6px 0;cursor:pointer;min-width:0}' +
    '.bnav__b svg{width:30px;height:30px;transition:width .28s,height .28s}' +
    '.bnav__b span{font-size:11.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;max-height:16px;opacity:1;transition:max-height .28s,opacity .2s,margin .28s}' +
    '.bnav__b.is-on{box-shadow:inset 0 -2px 0 #111}' +
    '.bnav__n{position:absolute;top:2px;left:calc(50% + 8px);min-width:16px;height:16px;border-radius:8px;background:#111;color:#fff;font:700 10px/16px "Jost",Arial,sans-serif;text-align:center;font-style:normal;padding:0 4px}' +
    '.bnav.is-small{left:calc(50% - 150px);right:calc(50% - 150px);padding:4px 6px}' +
    '.bnav.is-small .bnav__b{padding:6px 0;gap:0}' +
    '.bnav.is-small .bnav__b svg{width:23px;height:23px}' +
    '.bnav.is-small .bnav__b span{max-height:0;opacity:0}' +
    '@media(max-width:899px){.bnav{display:flex}body{padding-bottom:calc(var(--bnav-h) + 6px)}' +
    '.pdp-bar,.pdp-sticky,.pdp-buy,[class*="pdp-cta"]{margin-bottom:0}' +
    '.bmp{--bmp-b:calc(var(--bnav-h) + 14px)!important}.ai-launch{--ai-offset:calc(var(--bnav-h) + 12px)!important}}' +
    '.bnav-s{position:fixed;inset:0;z-index:200;background:#fff;color:#111;display:flex;flex-direction:column;font-family:"Jost","Helvetica Neue",Arial,sans-serif;transform:translateY(12px);opacity:0;transition:opacity .25s,transform .25s}' +
    '.bnav-s.is-in{opacity:1;transform:none}.bnav-s[hidden]{display:none}' +
    '.bnav-s__top{display:flex;gap:10px;align-items:center;padding:calc(14px + env(safe-area-inset-top,0px)) 16px 12px;border-bottom:1px solid #e4e4e1}' +
    '.bnav-s__in{flex:1;height:46px;border:1px solid #c9c9c5;border-radius:999px;padding:0 18px;font:inherit;font-size:16px}' +
    '.bnav-s__x{border:0;background:none;font:inherit;font-size:13px;letter-spacing:.08em;text-transform:uppercase;padding:8px}' +
    '.bnav-s__res{flex:1;overflow:auto;padding:6px 16px 120px}' +
    '.bnav-s__r{display:grid;grid-template-columns:64px 1fr auto;gap:14px;align-items:center;padding:10px 0;border-bottom:1px solid #eee;color:inherit;text-decoration:none}' +
    '.bnav-s__r img{width:64px;height:84px;object-fit:cover;background:#f2f2f0;border-radius:4px}' +
    '.bnav-s__r b{font-weight:500;font-size:14px;letter-spacing:.04em;text-transform:uppercase}.bnav-s__r em{font-style:normal;font-size:14px}' +
    '.bnav-s__e{padding:30px 4px;color:#777;font-size:14px}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var nav = document.createElement('nav'); nav.className = 'bnav'; nav.setAttribute('aria-label', 'Main');
  nav.innerHTML = btn('home', 'Home') + btn('shop', 'Shop') + btn('search', 'Search') + btn('account', 'Account') + btn('bag', 'Bag');
  document.body.appendChild(nav);
  function measure() { document.documentElement.style.setProperty('--bnav-h', mq.matches ? (nav.offsetHeight + 12) + 'px' : '0px'); }
  measure(); addEventListener('resize', measure); setTimeout(measure, 400);

  /* remember the last product page so SHOP can return to it */
  function isPdp() { return /bymarccc-product\.html/.test(location.pathname) || /[?&]p=[^&]/.test(location.search); }
  function remember() { try { if (isPdp()) sessionStorage.setItem('bym.lastPdp', location.pathname + location.search); } catch (e) {} }
  remember(); setInterval(remember, 700);

  function cartCount() { try { var a = JSON.parse(sessionStorage.getItem('bym.bag') || localStorage.getItem('bym.bag') || '[]'); return Array.isArray(a) ? a.reduce(function (n, x) { return n + (x.qty || x.quantity || 1); }, 0) : 0; } catch (e) { return 0; } }
  function badge() { var n = nav.querySelector('[data-k="bag"] .bnav__n'), c = cartCount(); if (n) { n.hidden = !c; n.textContent = c; } }
  badge(); setInterval(badge, 1500);

  /* ---- search ---- */
  var ov = null;
  function catalog() { var C = (window.BYMARCCC_CATALOG && window.BYMARCCC_CATALOG.CATALOG) || (window.BYMARCCC_PRODUCT_DATA && window.BYMARCCC_PRODUCT_DATA.products) || {}; return C; }
  function openSearch() {
    if (!ov) {
      ov = document.createElement('div'); ov.className = 'bnav-s'; ov.hidden = true;
      ov.innerHTML = '<div class="bnav-s__top"><input class="bnav-s__in" type="search" placeholder="Search bymarccc" autocomplete="off" enterkeyhint="search"><button class="bnav-s__x" type="button">Close</button></div><div class="bnav-s__res"></div>';
      document.body.appendChild(ov);
      var inp = ov.querySelector('input'), res = ov.querySelector('.bnav-s__res');
      ov.querySelector('.bnav-s__x').addEventListener('click', closeSearch);
      inp.addEventListener('input', function () {
        var q = inp.value.trim().toLowerCase(), C = catalog(), out = [];
        if (q.length < 2) { res.innerHTML = ''; return; }
        Object.keys(C).forEach(function (k) {
          var p = C[k]; if (!p || !p.title || out.length >= 40) return;
          var hay = (p.title + ' ' + (p.collections || []).join(' ') + ' ' + (p.genders || [p.gender || '']).join(' ') + ' ' + (p.cut || '')).toLowerCase();
          if (q.split(/\s+/).every(function (w) { return hay.indexOf(w) > -1; })) out.push([k, p]);
        });
        res.innerHTML = out.length ? out.map(function (o) {
          var p = o[1], im = (p.gallery && p.gallery[0] && p.gallery[0].src) || '', pr = p.salePrice || p.price;
          return '<a class="bnav-s__r" href="bymarccc-product.html?p=' + encodeURIComponent(o[0]) + '"><img src="' + im + '" alt="" loading="lazy"><b>' + String(p.title).replace(/</g, '&lt;') + '</b><em>' + (pr || '') + ' ' + (p.currency || 'RON') + '</em></a>';
        }).join('') : '<p class="bnav-s__e">No results.</p>';
      });
    }
    ov.hidden = false; requestAnimationFrame(function () { ov.classList.add('is-in'); ov.querySelector('input').focus(); });
  }
  function closeSearch() { if (!ov) return; ov.classList.remove('is-in'); setTimeout(function () { ov.hidden = true; }, 250); }

  /* ---- actions ---- */
  function act(k) {
    if (k === 'home') { location.href = '/'; return; }
    if (k === 'shop') {
      var last = null; try { last = sessionStorage.getItem('bym.lastPdp'); } catch (e) {}
      if (last && !isPdp()) { location.href = last; return; }
      if (isPdp()) { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      var s = document.getElementById('shopWomen') || document.getElementById('shop'); if (s) s.scrollIntoView({ behavior: 'smooth' }); else location.href = '/#shop'; return;
    }
    if (k === 'search') { openSearch(); return; }
    if (k === 'account') {
      var a = window.BYMARCCC && window.BYMARCCC.account; if (a && a.open) { a.open(); return; }
      var l = document.getElementById('pdpAcct') || document.querySelector('.acct-launch'); if (l) { l.click(); return; }
      location.href = 'members.html'; return;
    }
    if (k === 'bag') {
      var b = document.getElementById('pdpBag'); if (b) { b.click(); return; }
      location.href = 'checkout.html';
    }
  }
  nav.addEventListener('click', function (e) { var b = e.target.closest('.bnav__b'); if (b) act(b.dataset.k); });

  /* shrink on scroll down, grow on scroll up */
  var lastY = scrollY, tick = false;
  addEventListener('scroll', function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () {
      var y = scrollY, d = y - lastY;
      if (y < 40) nav.classList.remove('is-small');
      else if (d > 6) nav.classList.add('is-small');
      else if (d < -6) nav.classList.remove('is-small');
      if (Math.abs(d) > 6) lastY = y;
      tick = false;
    });
  }, { passive: true });
})();
