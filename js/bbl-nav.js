/* Phone menu for the new-look pages (2026-12-19). Below 900px the top-bar links are hidden by the page CSS; this adds a
   "Menu" button that opens them as a drop-down under the bar. Self-contained: styles are injected here. */
(function () {
  var css = '.nav .menu-btn{display:none;margin-left:auto;background:none;border:1px solid rgba(255,255,255,.3);color:#E8EEF6;' +
    'border-radius:10px;padding:8px 14px;font:inherit;font-size:15px;cursor:pointer}' +
    '@media (max-width:900px){.nav .menu-btn{display:block}.nav.open .links{display:flex!important;position:absolute;top:100%;left:0;right:0;' +
    'flex-direction:column;align-items:stretch;gap:4px;padding:12px 16px 18px;background:rgba(6,11,22,.97);border-bottom:1px solid rgba(255,182,45,.3)}' +
    '.nav.open .links a{padding:12px 6px;font-size:17px}.nav.open .links a.cta,.nav.open .links a.signin{text-align:center;margin-top:6px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function mount() {
    var nav = document.querySelector('.nav'); if (!nav || nav.querySelector('.menu-btn')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'menu-btn'; b.textContent = 'Menu';
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function () { var o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.textContent = o ? 'Close' : 'Menu'; });
    nav.querySelectorAll('.links a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); b.textContent = 'Menu'; }); });
    var links = nav.querySelector('.links'); nav.insertBefore(b, links);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
