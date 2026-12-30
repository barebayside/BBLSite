/* Contact pop-up (Edward 2026-12-19: "I don't even think on my actual website I actually have a contact us button.
   have that pop up"). The same form and wiring as /pages/contact/: Catalyst bbl_lead_capture with form:"contact"
   (lands in CRM as a Lead, Source_of_submission = "Contact Form", emails Edward, never starts a snapshot), honeypot,
   UTM/click IDs from sessionStorage bbl_tracking, fill_seconds, text/plain so it stays a CORS-"simple" request,
   PageSense goal contact_form_submitted. Opens from any link ending "#contact" or anything with data-contact,
   and on load when the address ends in #contact. Self-contained: builds its own markup and styles. */
(function () {
  var URL_LEAD = 'https://bbl-pipeline-7006497428.catalystserverless.com.au/server/bbl_lead_capture/';
  var KEYS = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','gclid','fbclid','msclkid'];
  var stored = {};
  try { stored = JSON.parse(sessionStorage.getItem('bbl_tracking') || '{}') || {}; } catch (e) {}
  try { var u = new URL(location.href); KEYS.forEach(function (k) { var v = u.searchParams.get(k); if (v) stored[k] = v; });
        sessionStorage.setItem('bbl_tracking', JSON.stringify(stored)); } catch (e) {}

  var css = '.bblc{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;padding:16px}' +
    '.bblc.open{display:flex}.bblc .bk{position:absolute;inset:0;background:rgba(3,6,12,.72);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}' +
    '.bblc .cd{position:relative;width:100%;max-width:500px;max-height:92vh;overflow-y:auto;padding:30px 28px 24px;border-radius:18px;background:#0a1220;' +
    'border:1px solid rgba(255,182,45,.45);box-shadow:0 30px 90px rgba(0,0,0,.6);color:#E8EEF6;font-family:inherit}' +
    '.bblc h2{margin:0 0 4px;font-size:28px;font-weight:400;color:#fff}.bblc .s{margin:0 0 18px;color:#A9B6C8;font-size:15px}' +
    '.bblc label{display:block;font-size:14px;color:#cfd6e2;margin:0 0 6px}' +
    '.bblc input,.bblc textarea{width:100%;box-sizing:border-box;padding:13px 15px;border-radius:10px;border:1px solid rgba(255,255,255,.16);' +
    'background:rgba(255,255,255,.04);color:#fff;font:inherit;font-size:16px;margin:0 0 14px}' +
    '.bblc input:focus,.bblc textarea:focus{outline:none;border-color:#FFB62D}.bblc textarea{resize:vertical;min-height:110px}' +
    '.bblc button.go{width:100%;padding:14px 20px;border:0;border-radius:11px;background:#FFB62D;color:#120C02;font:inherit;font-weight:700;font-size:16px;cursor:pointer}' +
    '.bblc button.go:disabled{opacity:.6;cursor:default}.bblc .x{position:absolute;top:10px;right:12px;width:38px;height:38px;border:0;background:none;color:#A9B6C8;font-size:28px;cursor:pointer}' +
    '.bblc .st{display:none;margin:12px 0 0;font-size:15px}.bblc .alt{margin:14px 0 0;font-size:13.5px;color:#A9B6C8}.bblc .alt a{color:#FFB62D}' +
    '.bblc .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'bblc'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Contact us');
  box.innerHTML = '<div class="bk" data-x></div><div class="cd"><button class="x" type="button" data-x aria-label="Close">&times;</button>' +
    '<h2>Send us a message</h2><p class="s">A question, or a product you want to talk about. We reply within 24 hours.</p>' +
    '<form novalidate><div class="hp" aria-hidden="true"><input type="text" name="company_url" tabindex="-1" autocomplete="off"></div>' +
    '<label for="bblc-n">Your name</label><input id="bblc-n" type="text" name="full_name" autocomplete="name" required>' +
    '<label for="bblc-e">Email</label><input id="bblc-e" type="email" name="email" autocomplete="email" required>' +
    '<label for="bblc-t">Business type</label><input id="bblc-t" type="text" name="service_type" placeholder="e.g. Plumber, Physio, Restaurant">' +
    '<label for="bblc-m">What do you need help with?</label><textarea id="bblc-m" name="message" required rows="4"></textarea>' +
    '<button class="go" type="submit">Send my message</button><p class="st" role="status"></p>' +
    '<p style="font-size:12px;line-height:1.4;opacity:.75;margin:8px 0 0;color:#A9B6C8">We use your details as our <a href="/pages/privacy/" style="color:inherit;text-decoration:underline">privacy page</a> explains.</p>' +
    '<p class="alt">After the free competitor snapshot? <a href="/pages/competitor-intel/#snapshot">Start here instead</a>.</p></form></div>';

  function mount() {
    document.body.appendChild(box);
    var form = box.querySelector('form'), status = box.querySelector('.st'), btn = box.querySelector('button.go'), openedAt = 0;
    function say(t, ok) { status.textContent = t; status.style.display = 'block'; status.style.color = ok ? '#34D399' : '#F87171'; }
    var h2 = box.querySelector('h2'), sub = box.querySelector('.s'), msg = box.querySelector('#bblc-m');
    /* data-topic (e.g. the Full Lab Setup's Book a call, 2026-12-19): the same form, titled for a call, the message started */
    function open(e, topic) { if (e) e.preventDefault(); openedAt = Date.now();
      if (topic) { h2.textContent = 'Book a call'; sub.textContent = 'About the ' + topic + '. Tell us a little about your business and a good time to call. We reply within 24 hours.';
        if (!msg.value.trim()) msg.value = "I'd like to book a call about the " + topic + '.'; }
      else { h2.textContent = 'Send us a message'; sub.textContent = 'A question, or a product you want to talk about. We reply within 24 hours.'; }
      box.classList.add('open'); document.body.style.overflow = 'hidden';
      setTimeout(function () { box.querySelector('#bblc-n').focus(); }, 50); }
    function close() { box.classList.remove('open'); document.body.style.overflow = ''; }
    box.querySelectorAll('[data-x]').forEach(function (b) { b.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && box.classList.contains('open')) close(); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href$="#contact"],[data-contact]');
      if (a) open(e, a.getAttribute('data-topic'));
    });
    if (location.hash === '#contact') open();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = String(v).trim(); });
      if (!data.full_name || !data.email || data.email.indexOf('@') < 1 || !data.message) { say('Please fill in your name, email and message.', false); return; }
      KEYS.forEach(function (k) { if (stored[k]) data[k] = stored[k]; });
      data.form = 'contact'; data.page = location.pathname; data.referrer = document.referrer || '';
      data.fill_seconds = Math.round((Date.now() - (openedAt || Date.now())) / 1000);
      btn.disabled = true; say('Sending…', true);
      fetch(URL_LEAD, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || j.status !== 'ok') throw new Error(j.message || r.status); return j; }); })
        .then(function () {
          form.reset(); btn.disabled = false;
          say("Thanks, it's in. We'll reply within 24 hours.", true);
          (function ps(i){try{var q=window.pagesense=window.pagesense||[];if(q.push!==Array.prototype.push||i>=60){q.push(['trackEvent','contact_form_submitted']);return;}setTimeout(function(){ps(i+1);},250);}catch(e){}})(0);
        })
        .catch(function () { btn.disabled = false; say("That didn't send. Please try again, or email service@barebaysidelabs.com.", false); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
