/* leadstreet-balk bovenaan de voorstelpagina's.
   Laden met: <script src="ls-bar.js" data-brand="Covarte" data-other="Coeck" data-other-url="https://…/modules.html" defer></script> */
(function () {
  'use strict';
  var CONTACT = {
    name: 'Juaro Rosweide',
    role: '',                       // bv. 'Designer'
    email: 'juaro@leadstreet.be',
    phone: '',                      // bv. '+32 …'
    photo: 'assets/img/juaro.jpg',  // leeg laten of bestand ontbreekt → initialen
    initials: 'JR'
  };

  var me = document.currentScript;
  var BRAND = (me && me.getAttribute('data-brand')) || '';
  var OTHER = (me && me.getAttribute('data-other')) || '';
  var OTHER_URL = (me && me.getAttribute('data-other-url')) || '';
  var PAGE = location.pathname.split('/').pop() || 'index.html';

  var css = '' +
    '.lsb,.lsb *{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;letter-spacing:normal;text-transform:none}' +
    '.lsb{position:relative;z-index:2147483000;background:#ce181b;color:#fff;font-size:14px;line-height:20px}' +
    '.lsb-in{max-width:1440px;margin:0 auto;padding:12px clamp(16px,3vw,32px);display:flex;align-items:center;gap:24px}' +
    '.lsb a{color:inherit;text-decoration:none;background:none;padding:0;display:inline-flex;font-size:14px;font-weight:400;line-height:20px;gap:0;justify-content:flex-start;min-height:0}' +
    '.lsb-logo img{height:28px;width:auto;display:block}' +
    '.lsb-sep{width:1px;height:24px;background:rgba(255,255,255,.35)}' +
    '.lsb-ctx{color:rgba(255,255,255,.8);white-space:nowrap}' +
    '.lsb-ctx b{color:#fff;font-weight:600}' +
    '.lsb-nav{display:flex;flex-direction:row;gap:4px;margin-left:auto}' +
    '.lsb-nav a{padding:8px 12px;border-radius:999px;color:rgba(255,255,255,.88);white-space:nowrap}' +
    '.lsb-nav a:hover{background:rgba(255,255,255,.14)}' +
    '.lsb-nav a[aria-current=page]{background:rgba(255,255,255,.2);color:#fff;font-weight:600}' +
    '.lsb-me{position:relative}' +
    '.lsb-me>button{display:flex;align-items:center;gap:10px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.1);border-radius:999px;padding:4px 14px 4px 4px;font:inherit;color:inherit;cursor:pointer}' +
    '.lsb-me>button:hover{background:rgba(255,255,255,.2)}' +
    '.lsb-av{width:32px;height:32px;border-radius:50%;background:#fff;color:#ce181b!important;color:#fff;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:0 0 auto}' +
    '.lsb-av img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.lsb-card{color:#1f1f1f;position:absolute;right:0;top:calc(100% + 10px);width:300px;background:#fff;border-radius:12px;box-shadow:0 20px 48px -16px rgba(0,0,0,.3);border:1px solid #ececec;padding:20px;display:flex;flex-direction:column;gap:14px}' +
    '.lsb-card[hidden]{display:none}' +
    '.lsb-card .lsb-av{width:56px;height:56px;font-size:18px;background:#ce181b;color:#fff!important}' +
    '.lsb-who{display:flex;align-items:center;gap:14px}' +
    '.lsb-who b{display:block;font-size:16px}' +
    '.lsb-who span{color:#6b6b6b;font-size:13px}' +
    '.lsb-row{display:flex;flex-direction:column;gap:6px}' +
    '.lsb-row a{color:#1f1f1f;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}' +
    '.lsb .lsb-cta{justify-content:center;height:40px;align-items:center;border-radius:999px;background:#ce181b!important;color:#fff!important;font-weight:600;text-decoration:none!important}' +
    '.lsb .lsb-cta:hover{background:#b81f24!important}' +
    '@media (max-width:860px){.lsb-ctx,.lsb-sep{display:none}.lsb-name{display:none}.lsb-me>button{padding:4px}}' +
    '@media (max-width:560px){.lsb-in{gap:8px 12px;flex-wrap:wrap;padding-top:10px;padding-bottom:8px}.lsb-nav{order:3;width:100%;margin-left:-12px;overflow-x:auto}.lsb-me{margin-left:auto}.lsb-card{width:min(300px,calc(100vw - 32px))}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function avatar() {
    return '<span class="lsb-av">' + (CONTACT.photo ? '<img src="' + esc(CONTACT.photo) + '" alt="" onerror="this.parentNode.textContent=\'' + CONTACT.initials + '\'">' : CONTACT.initials) + '</span>';
  }
  function link(href, label) {
    return '<a href="' + esc(href) + '"' + (href === PAGE ? ' aria-current="page"' : '') + '>' + esc(label) + '</a>';
  }

  var bar = document.createElement('header');
  bar.className = 'lsb';
  bar.innerHTML =
    '<div class="lsb-in">' +
    '<a class="lsb-logo" href="https://www.leadstreet.be" target="_blank" rel="noopener" aria-label="leadstreet"><img src="assets/img/leadstreet-logo-wit.png" alt="leadstreet"></a>' +
    '<span class="lsb-sep"></span>' +
    '<span class="lsb-ctx">Voorstel landingspagina\'s' + (BRAND ? ' · <b>' + esc(BRAND) + '</b>' : '') + '</span>' +
    '<div class="lsb-nav" role="navigation" aria-label="Voorstel">' +
    link('index.html', 'Pagina\'s') + link('modules.html', 'Modules') +
    (OTHER_URL ? '<a href="' + esc(OTHER_URL) + '">' + esc(OTHER) + ' →</a>' : '') +
    '</div>' +
    '<div class="lsb-me"><button type="button" aria-expanded="false" aria-haspopup="true">' + avatar() + '<span class="lsb-name">' + esc(CONTACT.name.split(' ')[0]) + '</span></button>' +
    '<div class="lsb-card" hidden>' +
    '<div class="lsb-who">' + avatar() + '<div><b>' + esc(CONTACT.name) + '</b><span>' + esc(CONTACT.role ? CONTACT.role + ' · leadstreet' : 'Je aanspreekpunt bij leadstreet') + '</span></div></div>' +
    '<div class="lsb-row">' +
    '<a href="mailto:' + esc(CONTACT.email) + '">' + esc(CONTACT.email) + '</a>' +
    (CONTACT.phone ? '<a href="tel:' + esc(CONTACT.phone.replace(/\s/g, '')) + '">' + esc(CONTACT.phone) + '</a>' : '') +
    '</div>' +
    '<a class="lsb-cta" href="mailto:' + esc(CONTACT.email) + '?subject=' + encodeURIComponent('Voorstel landingspagina\'s' + (BRAND ? ' ' + BRAND : '')) + '">Stuur een mail</a>' +
    '</div></div>' +
    '</div>';

  function mount() {
    document.body.insertBefore(bar, document.body.firstChild);
    var btn = bar.querySelector('.lsb-me>button'), card = bar.querySelector('.lsb-card');
    function set(open) { card.hidden = !open; btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(card.hidden); });
    document.addEventListener('click', function (e) { if (!card.hidden && !card.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
