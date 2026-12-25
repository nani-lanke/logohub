/* ════════════════════════════════════════════════════════════
   LOGOHUB — analytics.js  (shared by every page)

   Google Analytics 4, only after the visitor says yes.

   1. No choice yet  → a small notice at the bottom: No thanks / Allow
   2. Allow          → loads Google's tag and counts the visit
   3. No thanks      → nothing from Google is loaded, no cookies set
   4. Any button with data-cookie-settings opens the notice again
      (the Privacy Policy has one), so a visitor can change their mind

   The choice is kept in localStorage under 'logohub-analytics'.
   ════════════════════════════════════════════════════════════ */
(function () {
  var ID  = 'G-61MS8HLPLQ';
  var KEY = 'logohub-analytics';
  var loaded = false;
  var box = null;

  function getChoice() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function setChoice(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* private mode */ }
  }

  // Google's standard queue. Everything starts as "denied".
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });

  function load() {
    gtag('consent', 'update', { analytics_storage: 'granted' });
    if (loaded) return;
    loaded = true;
    gtag('js', new Date());
    gtag('config', ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }

  // Withdrawing consent: stop Google and remove its _ga cookies
  function stop() {
    gtag('consent', 'update', { analytics_storage: 'denied' });
    var host = location.hostname;
    var domains = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (name.indexOf('_ga') !== 0) return;
      domains.forEach(function (d) {
        document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function hide() {
    if (box) { box.remove(); box = null; }
  }

  function show() {
    if (box) return;
    box = document.createElement('div');
    box.className = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Cookie choice');
    box.innerHTML =
      '<p><strong>Can we count your visit?</strong> With your OK, Google Analytics sets cookies so we can see how many ' +
      'people visit and which logos get clicked. No ads, and nothing is sold. ' +
      '<a href="/termsandconditions.html#cookies">Read more</a></p>' +
      '<div class="consent-actions">' +
        '<button type="button" class="btn btn-ghost btn-sm" data-choice="no">No thanks</button>' +
        '<button type="button" class="btn btn-primary btn-sm" data-choice="yes">Allow</button>' +
      '</div>';
    box.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-choice]');
      if (!btn) return;
      var yes = btn.getAttribute('data-choice') === 'yes';
      setChoice(yes ? 'yes' : 'no');
      if (yes) load(); else stop();
      hide();
    });
    document.body.appendChild(box);
  }

  if (getChoice() === 'yes') load();

  document.addEventListener('DOMContentLoaded', function () {
    if (!getChoice()) show();
    document.querySelectorAll('[data-cookie-settings]').forEach(function (btn) {
      btn.addEventListener('click', show);
    });
  });
})();
