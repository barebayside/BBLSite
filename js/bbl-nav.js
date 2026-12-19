/* Phone menu for the new-look pages (2026-12-19). Below 900px the top-bar links are hidden by the page CSS; this shows
   a hamburger with a Sign in button beside it (Edward: "it should be the hamburger, and then the one next to it should
   be the sign in"). The hamburger opens the links as a drop-down under the bar. Uses the page's own .burger when it has
   one (Home), otherwise adds it. Self-contained: styles are injected here. */
(function () {
  var css = '.nav .burger{display:none;margin-left:10px;background:none;border:0;padding:6px;cursor:pointer}' +
    '.nav .burger span{display:block;width:24px;height:2px;background:#fff;margin:5px 0;transition:transform .2s,opacity .2s}' +
    '.nav.open .burger span:nth-child(1){transform:translateY(7px) rotate(45deg)}.nav.open .burger span:nth-child(2){opacity:0}' +
    '.nav.open .burger span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}' +
    '.nav .m-signin{display:none;margin-left:auto;color:#E8EEF6;text-decoration:none;font-size:15px;border:1px solid rgba(255,255,255,.38);' +
    'border-radius:10px;padding:7px 14px;white-space:nowrap;background:rgba(6,11,22,.62);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}' +
    '@media (max-width:900px){.nav .burger,.nav .m-signin{display:block}' +
    '.nav.open .links{display:flex!important;position:absolute;top:100%;left:0;right:0;' +
    'flex-direction:column;align-items:stretch;gap:4px;padding:12px 16px 18px;background:#060b16!important;opacity:1!important;z-index:7;border-bottom:1px solid rgba(255,182,45,.3)}' +
    '.nav.open .links a{padding:12px 6px;font-size:17px}.nav.open .links a.signin{display:none}' +
    '.nav.open .links a.cta{text-align:center;margin-top:6px}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  function mount() {
    var nav = document.querySelector('.nav'), links = nav && nav.querySelector('.links');
    if (!nav || !links || nav.querySelector('.m-signin')) return;
    var b = nav.querySelector('.burger');
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.className = 'burger';
      b.innerHTML = '<span></span><span></span><span></span>';
      nav.appendChild(b);
    }
    b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-expanded', 'false');
    var si = links.querySelector('a.signin');
    var m = document.createElement('a'); m.className = 'm-signin'; m.textContent = 'Sign in';
    m.href = si ? si.href : 'https://account.barebaysidelabs.com/';
    nav.insertBefore(m, b);
    function set(o) { nav.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }
    b.addEventListener('click', function () { set(!nav.classList.contains('open')); });
    links.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
