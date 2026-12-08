/* bymarccc "Download the app" popup — shows 5 s after arriving OR once the visitor scrolls past the first screen.
   Every (re)load shows it again after those 5 s (nothing is remembered between loads). After "Not now" / × it comes back ONCE more,
   exactly 120 s later. Not shown inside the app itself. Standalone: touches nothing else on the page. */
(function () {
  'use strict';
  var LINK = 'https://apps.apple.com/ro/app/bymarccc/id6840714025';
  var AGAIN_MS = 120000;                                       // "Not now" → one more time after exactly 120 s
  var again = false;                                           // the second showing has been scheduled / done
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (lsGet('bym.app') === '1') return;                       // inside the app WebView
  var shown = false;

  var css = '' +
    '#bymAppPop{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(0,0,0,.45);opacity:0;transition:opacity .35s ease;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px)}' +
    '#bymAppPop.on{opacity:1}' +
    '#bymAppPop .ap-card{position:relative;width:100%;max-width:300px;background:#fff;border-radius:22px;box-shadow:0 20px 60px rgba(0,0,0,.35);overflow:hidden;transform:translateY(18px) scale(.97);transition:transform .35s ease;font-family:Jost,-apple-system,BlinkMacSystemFont,"Helvetica Neue",Arial,sans-serif;color:#111;text-align:center}' +
    '#bymAppPop.on .ap-card{transform:none}' +
    '#bymAppPop .ap-x{position:absolute;top:10px;right:12px;width:34px;height:34px;border:0;background:transparent;font-size:26px;line-height:1;cursor:pointer;color:#111;z-index:5}' +
    '#bymAppPop .ap-stage{position:relative;height:200px;margin:0 0 4px;background:#fff}' +
    '#bymAppPop .ap-stage img{position:absolute;display:block;mix-blend-mode:multiply;-webkit-user-drag:none;user-select:none}' +
    '#bymAppPop .ap-jacket{width:112px;left:-12px;top:8px;transform:rotate(-8deg)}' +
    '#bymAppPop .ap-tee{width:78px;right:26px;top:22px;transform:rotate(7deg)}' +
    '#bymAppPop .ap-jeans{width:62px;right:-2px;bottom:-6px;transform:rotate(-5deg)}' +
    '#bymAppPop .ap-sweat{width:58px;left:10px;bottom:-8px;transform:rotate(5deg)}' +
    '#bymAppPop .ap-jog{width:62px;right:56px;bottom:-8px;transform:rotate(-3deg)}' +
    '#bymAppPop .ap-top{width:100px;left:4px;bottom:-6px;transform:rotate(6deg)}' +
    '#bymAppPop .ap-alien{left:50%;top:50%;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:15px;object-fit:cover;mix-blend-mode:normal!important;box-shadow:0 8px 24px rgba(0,0,0,.28);border:4px solid #fff;z-index:3;transform:rotate(-2deg)}' +
    '#bymAppPop .ap-body{padding:4px 20px 18px}' +
    '#bymAppPop .ap-k{font-size:12px;letter-spacing:.12em;color:#777;margin:0 0 6px}' +
    '#bymAppPop h2{font-size:22px;line-height:1.1;font-weight:500;margin:0 0 8px;letter-spacing:-.01em}' +
    '#bymAppPop p{font-size:13.5px;line-height:1.45;color:#333;margin:0 0 16px}#bymAppPop p b{font-weight:700;color:#111}' +
    '#bymAppPop .ap-btn{display:block;width:100%;box-sizing:border-box;background:#000;color:#fff;text-decoration:none;padding:13px 12px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;border-radius:0}' +
    '#bymAppPop .ap-later{display:inline-block;margin-top:12px;background:none;border:0;color:#777;font-size:12.5px;cursor:pointer;text-decoration:underline;font-family:inherit}' +
    '';

  function close(later) {
    var el = document.getElementById('bymAppPop');
    if (!el) return;
    el.classList.remove('on');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 380);
    var css0 = document.getElementById('bymAppPopCss'); if (css0) css0.parentNode.removeChild(css0);
    shown = false;
    if (later && !again) { again = true; setTimeout(show, AGAIN_MS); }   // dismissed → exactly 120 s later, once more
  }

  function show() {
    if (shown || document.getElementById('bymAppPop')) return; shown = true;
    window.removeEventListener('scroll', onScroll);
    var st = document.createElement('style'); st.id = 'bymAppPopCss'; st.textContent = css; document.head.appendChild(st);
    var wrap = document.createElement('div'); wrap.id = 'bymAppPop'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-label', 'Download the bymarccc app');
    wrap.innerHTML = '' +
      '<div class="ap-card">' +
        '<button class="ap-x" type="button" aria-label="Close">&times;</button>' +
        '<div class="ap-stage">' +
          '<img class="ap-jacket" src="/assets/img/home/app-pop-jacket.webp" alt="" width="150" height="136">' +
          '<img class="ap-tee" src="/assets/img/home/app-pop-tee.webp" alt="" width="104" height="119">' +
          '<img class="ap-sweat" src="/assets/img/home/app-pop-sweatpants.webp" alt="" width="58" height="108">' +
          '<img class="ap-jog" src="/assets/img/home/app-pop-joggers.webp" alt="" width="62" height="97">' +
          '<img class="ap-jeans" src="/assets/img/home/app-pop-jeans.webp" alt="" width="96" height="120">' +
          '<img class="ap-alien" src="/assets/img/home/8792861034.webp" alt="bymarccc alien wearing headphones" width="90" height="90">' +
        '</div>' +
        '<div class="ap-body">' +
          '<div class="ap-k">bymarccc App</div>' +
          '<h2>Download the app</h2>' +
          '<p>GET <b>20%</b> OFF EVERYTHING</p>' +
          '<a class="ap-btn" href="' + LINK + '" target="_blank" rel="noopener">Download on the App Store</a>' +
          '<button class="ap-later" type="button">Not now</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(wrap);
    requestAnimationFrame(function () { requestAnimationFrame(function () { wrap.classList.add('on'); }); });
    wrap.querySelector('.ap-x').addEventListener('click', function () { close(true); });
    wrap.querySelector('.ap-later').addEventListener('click', function () { close(true); });
    wrap.querySelector('.ap-btn').addEventListener('click', function () { again = true; });   // went to the App Store: no second showing
    wrap.addEventListener('click', function (e) { if (e.target === wrap) close(true); });
  }

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y > (window.innerHeight || 700) * 0.9) show();   // scrolled past the first screen
  }

  function start() {
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(show, 5000);                                // or simply 5 s after arriving
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
