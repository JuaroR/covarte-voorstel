/* leadstreet-balk bovenaan de voorstelpagina's, in de stijl van de leadstreet-navigatie.
   Laden met: <script src="ls-bar.js" data-brand="Covarte" data-other="Coeck" data-other-url="https://…/modules.html" defer></script> */
(function () {
  'use strict';
  var CONTACT = {
    name: 'Juaro Rosweide',
    role: '',                       // bv. 'Designer'
    email: 'juaro@leadstreet.be',
    phone: '',                      // bv. '+32 …'
    photo: 'assets/img/juaro.jpg',  // ontbreekt het bestand → initialen
    initials: 'JR'
  };
  var RED = '#ce181b';

  var me = document.currentScript;
  var BRAND = (me && me.getAttribute('data-brand')) || '';
  var OTHER = (me && me.getAttribute('data-other')) || '';
  var OTHER_URL = (me && me.getAttribute('data-other-url')) || '';
  var PAGE = location.pathname.split('/').pop() || 'index.html';
  var IS_LANDING = PAGE !== 'index.html' && PAGE !== 'modules.html';

  var css = '' +
    '.lsb,.lsb *{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;letter-spacing:normal;text-transform:none}' +
    '.lsb{position:relative;z-index:2147483000;padding:12px clamp(12px,2.5vw,32px);color:#1f1f1f;font-size:15px;line-height:20px;' +
      'background-color:' + RED + ';' +
      'background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(115deg,#d81e22 0%,' + RED + ' 45%,#8e0d10 100%);' +
      'background-size:118px 118px,118px 118px,100% 100%;background-position:-1px -1px,-1px -1px,0 0}' +
    '.lsb-box{max-width:1440px;margin:0 auto;min-height:64px;padding:8px 10px 8px 24px;display:flex;align-items:center;gap:28px;background:#fafafa;border-radius:16px;box-shadow:0 10px 30px -14px rgba(0,0,0,.45)}' +
    '.lsb a{color:inherit;text-decoration:none;background:none;padding:0;display:inline-flex;align-items:center;font-size:15px;font-weight:500;line-height:20px;gap:0;justify-content:flex-start;min-height:0;border:0;border-radius:0}' +
    '.lsb .lsb-logo img{height:30px;width:auto;display:block}' +
    '.lsb-ctx{color:#6b6b6b;font-size:13px;white-space:nowrap;padding-left:20px;border-left:1px solid #e1e1e1}' +
    '.lsb-ctx b{color:#1f1f1f;font-weight:600}' +
    '.lsb-nav{display:flex;flex-direction:row;gap:28px}' +
    '.lsb .lsb-nav a{color:#2b2b2b;white-space:nowrap;padding:6px 0;border-bottom:2px solid transparent}' +
    '.lsb .lsb-nav a:hover{color:' + RED + '}' +
    '.lsb .lsb-nav a[aria-current=page]{border-bottom-color:' + RED + ';color:#1f1f1f}' +
    '.lsb-end{margin-left:auto;display:flex;align-items:center;gap:12px}' +
    '.lsb-me{position:relative}' +
    '.lsb-me>button{display:flex;align-items:center;gap:10px;height:46px;border:1.5px solid ' + RED + ';background:#fff;border-radius:999px;padding:4px 18px 4px 4px;font:inherit;font-weight:600;color:#1f1f1f;cursor:pointer}' +
    '.lsb-me>button:hover{background:#fff4f4}' +
    '.lsb-av{width:36px;height:36px;border-radius:50%;background:' + RED + ';color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;overflow:hidden;flex:0 0 auto}' +
    '.lsb-av img{width:100%;height:100%;object-fit:cover;display:block}' +
    '.lsb .lsb-cta{height:46px;padding:0 22px;border-radius:999px;background:' + RED + ';color:#fff;font-weight:600;justify-content:center;white-space:nowrap}' +
    '.lsb .lsb-cta:hover{background:#a91316}' +
    '.lsb-card{position:absolute;right:0;top:calc(100% + 12px);width:300px;background:#fff;border-radius:16px;box-shadow:0 24px 56px -18px rgba(0,0,0,.35);border:1px solid #ececec;padding:20px;display:flex;flex-direction:column;gap:14px;color:#1f1f1f}' +
    '.lsb-card[hidden]{display:none}' +
    '.lsb-card .lsb-av{width:60px;height:60px;font-size:18px}' +
    '.lsb-who{display:flex;align-items:center;gap:14px}' +
    '.lsb-who b{display:block;font-size:16px;line-height:22px}' +
    '.lsb-who span{color:#6b6b6b;font-size:13px}' +
    '.lsb-row{display:flex;flex-direction:column;gap:6px}' +
    '.lsb .lsb-row a{font-weight:400;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}' +
    '.lsb .lsb-card .lsb-cta{height:42px}' +
    '@media (max-width:1100px){.lsb-ctx{display:none}}' +
    '@media (max-width:820px){.lsb-end>.lsb-cta{display:none}.lsb-name{display:none}.lsb-me>button{padding:4px}.lsb-box{gap:20px}}' +
    '@media (max-width:600px){.lsb-box{flex-wrap:wrap;gap:10px 16px;padding:10px 10px 6px 16px}.lsb-nav{order:3;width:100%;gap:22px;overflow-x:auto}.lsb .lsb-logo img{height:26px}.lsb-card{width:min(300px,calc(100vw - 40px))}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function avatar() {
    return '<span class="lsb-av">' + (CONTACT.photo ? '<img src="' + esc(CONTACT.photo) + '" alt="" onerror="this.parentNode.textContent=\'' + CONTACT.initials + '\'">' : CONTACT.initials) + '</span>';
  }
  function link(href, label) {
    var cur = href === PAGE || (href === 'index.html' && IS_LANDING);
    return '<a href="' + esc(href) + '"' + (cur ? ' aria-current="page"' : '') + '>' + esc(label) + '</a>';
  }
  var mail = 'mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('Voorstel landingspagina\'s' + (BRAND ? ' ' + BRAND : ''));

  var bar = document.createElement('header');
  bar.className = 'lsb';
  bar.innerHTML =
    '<div class="lsb-box">' +
    '<a class="lsb-logo" href="https://www.leadstreet.be" target="_blank" rel="noopener" aria-label="leadstreet"><img src="assets/img/leadstreet-logo.png" alt="leadstreet"></a>' +
    '<span class="lsb-ctx">Voorstel landingspagina\'s' + (BRAND ? ' · <b>' + esc(BRAND) + '</b>' : '') + '</span>' +
    '<div class="lsb-nav" role="navigation" aria-label="Voorstel">' +
    link('index.html', 'Pagina\'s') + link('modules.html', 'Modules') +
    (OTHER_URL ? '<a href="' + esc(OTHER_URL) + '">' + esc(OTHER) + ' →</a>' : '') +
    '</div>' +
    '<div class="lsb-end">' +
    '<div class="lsb-me"><button type="button" aria-expanded="false" aria-haspopup="true">' + avatar() + '<span class="lsb-name">' + esc(CONTACT.name.split(' ')[0]) + '</span></button>' +
    '<div class="lsb-card" hidden>' +
    '<div class="lsb-who">' + avatar() + '<div><b>' + esc(CONTACT.name) + '</b><span>' + esc(CONTACT.role ? CONTACT.role + ' · leadstreet' : 'Je aanspreekpunt bij leadstreet') + '</span></div></div>' +
    '<div class="lsb-row"><a href="mailto:' + esc(CONTACT.email) + '">' + esc(CONTACT.email) + '</a>' +
    (CONTACT.phone ? '<a href="tel:' + esc(CONTACT.phone.replace(/\s/g, '')) + '">' + esc(CONTACT.phone) + '</a>' : '') + '</div>' +
    '<a class="lsb-cta" href="' + esc(mail) + '">Stuur een mail</a>' +
    '</div></div>' +
    '<a class="lsb-cta" href="' + esc(mail) + '">Contacteer ons</a>' +
    '</div></div>';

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
