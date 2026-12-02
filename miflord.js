/*!
 * Mi Flord Boutique — custom homepage (Figma: miflordboutique)
 * Hosted on GitHub: Ahmed-Shoman/miflord — served via jsDelivr
 */
(function () {
  'use strict';
  if (window.__MF_LOADED__) return;
  window.__MF_LOADED__ = true;

  // 'simple' = Figma node 1-2 (logo hero + 4 product sections); 'full' = node 45-1231
  var LAYOUT = 'simple';
  var CDN = 'https://cdn.jsdelivr.net/gh/Ahmed-Shoman/miflord@main/';
  try {
    var me = document.currentScript || document.querySelector('script[src*="Ahmed-Shoman/miflord@"]');
    if (me && me.src) CDN = me.src.replace(/miflord\.js.*$/, '');
  } catch (e) {}
  var IMG = CDN + 'images/';

  // Store categories (slug/cID) — taken from the store menu
  var CATS = {
    best:            { name: 'الاكثر مبيعا',      path: 'الاكثر-مبيعا/c1602691606',      id: 1602691606 },
    bouquets:        { name: 'باقات زهور طبيعية', path: 'باقات-زهور-طبيعية/c1219617781', id: 1219617781 },
    naturalVases:    { name: 'فازات طبيعية',       path: 'فازات-طبيعية/c1670435387',       id: 1670435387 },
    artificialVases: { name: 'فازات صناعية',       path: 'فازات-صناعية/c1094139539',       id: 1094139539 },
    naturalTrays:    { name: 'صواني ورد طبيعي',    path: 'صواني-ورد-طبيعي/c2005904196',    id: 2005904196 },
    artificialTrays: { name: 'صواني ورد صناعي',    path: 'صواني-ورد-صناعي/c1269481003',    id: 1269481003 },
    valentine:       { name: 'يوم الحب',           path: 'يوم-الحب/c934376434',            id: 934376434 }
  };

  var CAT_STRIP = [
    ['naturalVases', 'cat-natural-vases.webp'],
    ['artificialVases', 'cat-artificial-vases.webp'],
    ['naturalTrays', 'cat-natural-trays.webp'],
    ['artificialTrays', 'cat-artificial-trays.webp'],
    ['valentine', 'cat-valentine.webp']
  ];

  /* ---------- helpers ---------- */
  function S() { return window.salla; }
  function url(p) {
    p = p || '';
    try { if (S() && S().url && S().url.get) return S().url.get(p); } catch (e) {}
    return '/' + p;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function cfg(k, d) {
    try { var v = S().config.get(k); return v == null ? d : v; } catch (e) { return d; }
  }
  function isHome() {
    return document.body.classList.contains('index');
  }
  function el(html) {
    var t = document.createElement('template');
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function toArabicDigits(n) {
    var ar = cfg('store.settings.arabic_numbers_enabled', false);
    var s = String(n);
    return ar ? s.replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }) : s;
  }
  function money(v) {
    if (v == null || v === '') return '';
    var n = Number(v);
    if (isNaN(n)) return esc(v);
    var s = (Math.round(n * 100) / 100).toString();
    return toArabicDigits(s) + ' ر.س';
  }

  /* ---------- icons ---------- */
  var IC = {
    chev: '<svg width="10" height="10" viewBox="0 0 10 10" fill="none"><path d="M2 3.5l3 3 3-3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.6"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    heart: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 20s-7.5-4.6-9.2-9.1C1.6 7.6 3.8 4.5 7 4.5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.2 0 5.4 3.1 4.2 6.4C19.5 15.4 12 20 12 20z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    bag: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 8h14l-1 12H6L5 8z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 8V6a3 3 0 016 0v2" stroke="currentColor" stroke-width="1.6"/></svg>',
    burger: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    close: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.6"/><path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  /* ---------- header ---------- */
  function buildHeader() {
    if (document.querySelector('.mf-header')) return;
    var logo = cfg('store.logo', '');
    var name = cfg('store.name', 'Mi Flord Boutique');
    var catLinks = Object.keys(CATS).map(function (k) {
      return '<a href="' + esc(url(CATS[k].path)) + '">' + esc(CATS[k].name) + '</a>';
    }).join('');

    var h = el(
      '<header class="mf-header" dir="rtl">' +
        '<div class="mf-header__in">' +
          '<div class="mf-header__start">' +
            '<button type="button" class="mf-burger" aria-label="القائمة">' + IC.burger + '</button>' +
            '<a class="mf-logo" href="' + esc(url('')) + '" aria-label="' + esc(name) + '">' +
              (logo ? '<img src="' + esc(logo) + '" alt="' + esc(name) + '">' : esc(name)) +
            '</a>' +
          '</div>' +
            '<nav class="mf-nav">' + Object.keys(CATS).map(function (k) {
              var on = location.pathname.indexOf('/c' + CATS[k].id) > -1;
              return '<a class="mf-nav__link' + (on ? ' is-active' : '') + '" href="' + esc(url(CATS[k].path)) + '">' + esc(CATS[k].name) + '</a>';
            }).join('') + '</nav>' +
          '<div class="mf-actions">' +
            '<button type="button" class="mf-icon mf-search-btn" aria-label="بحث">' + IC.search + '</button>' +
            '<a class="mf-icon mf-hide-sm" href="' + esc(url('wishlist')) + '" aria-label="المفضلة">' + IC.heart + '</a>' +
            '<a class="mf-icon mf-cart" href="' + esc(url('cart')) + '" aria-label="السلة">' + IC.bag +
              '<span class="mf-badge">' + toArabicDigits(0) + '</span></a>' +
          '</div>' +
        '</div>' +
      '</header>'
    );

    var drawer = el(
      '<div class="mf-drawer" dir="rtl" aria-hidden="true">' +
        '<div class="mf-drawer__panel">' +
          '<div class="mf-drawer__top">' +
            (logo ? '<img src="' + esc(logo) + '" alt="">' : '') +
            '<button type="button" class="mf-drawer__close" aria-label="إغلاق">' + IC.close + '</button>' +
          '</div>' +
          '<div class="mf-drawer__title">الاقسام</div>' + catLinks +
          '<a href="' + esc(url('wishlist')) + '">المفضلة</a>' +
        '</div>' +
      '</div>'
    );

    var anchor = document.querySelector('header.store-header') || document.querySelector('.app-inner') ;
    if (anchor && anchor.parentNode && anchor.tagName === 'HEADER') anchor.parentNode.insertBefore(h, anchor);
    else (document.querySelector('.app-inner') || document.body).prepend(h);
    document.body.appendChild(drawer);
    document.documentElement.classList.add('mf-on');

    // events
    function login() {
      try { S().event.dispatch('login::open'); return; } catch (e) {}
      location.href = url('profile');
    }
    h.querySelector('.mf-search-btn').addEventListener('click', function () {
      var s = document.querySelector('salla-search');
      if (s && s.open) { s.open(); return; }
      location.href = url('search');
    });
    function setDrawer(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
      document.documentElement.classList.toggle('mf-lock', open);
    }
    h.querySelector('.mf-burger').addEventListener('click', function () { setDrawer(true); });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer || e.target.closest('.mf-drawer__close')) setDrawer(false);
    });

    // cart count
    var badge = h.querySelector('.mf-badge');
    function setCount(n) {
      n = Number(n) || 0;
      badge.textContent = toArabicDigits(n);
      badge.classList.toggle('is-empty', n === 0);
    }
    setCount(0);
    function readThemeCount() {
      var c = document.querySelector('header.store-header .s-cart-summary-count, salla-cart-summary .s-cart-summary-count');
      if (!c) return;
      var t = c.textContent.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\D/g, '');
      setCount(t || 0);
    }
    readThemeCount();
    var src = document.querySelector('header.store-header .s-cart-summary-count');
    if (src) new MutationObserver(readThemeCount).observe(src, { childList: true, characterData: true, subtree: true });
    try {
      S().cart.event.onUpdated(function (cart) {
        var n = cart && (cart.count != null ? cart.count : (cart.items ? cart.items.length : null));
        if (n != null) setCount(n); else readThemeCount();
      });
      S().cart.event.onItemAdded(function () { setTimeout(readThemeCount, 400); });
    } catch (e) {}
  }

  /* ---------- product card ---------- */
  function productCard(p) {
    var img = (p.image && p.image.url) || (p.thumbnail) || '';
    var alt = (p.image && p.image.alt) || p.name;
    var sale = p.is_on_sale && p.sale_price;
    var price = sale ? p.sale_price : (p.price != null ? p.price : p.starting_price);
    var old = sale ? p.regular_price : (p.regular_price && p.regular_price > p.price ? p.regular_price : null);
    var out = p.is_out_of_stock || p.is_available === false;
    return (
      '<div class="mf-card" data-id="' + esc(p.id) + '">' +
        '<a class="mf-card__img" href="' + esc(p.url) + '">' +
          (img ? '<img loading="lazy" src="' + esc(img) + '" alt="' + esc(alt) + '">' : '') +
        '</a>' +
        '<a class="mf-card__name" href="' + esc(p.url) + '">' + esc(p.name) + '</a>' +
        '<div class="mf-card__prices">' +
          '<span class="mf-card__price">' + money(price) + '</span>' +
          (old ? '<span class="mf-card__old">' + money(old) + '</span>' : '') +
        '</div>' +
        '<div class="mf-card__actions">' +
          '<button type="button" class="mf-card__wish" aria-label="المفضلة">' + IC.heart + '</button>' +
          '<button type="button" class="mf-card__add"' + (out ? ' disabled' : '') + ' data-url="' + esc(p.url) + '" data-opts="' + (p.has_options ? 1 : 0) + '">' +
            (out ? 'نفدت الكمية' : 'اضافة للسلة') +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function bindCards(root) {
    root.addEventListener('click', function (e) {
      var add = e.target.closest('.mf-card__add');
      if (add && !add.disabled) {
        var card = add.closest('.mf-card');
        var id = card.getAttribute('data-id');
        if (add.getAttribute('data-opts') === '1') { location.href = add.getAttribute('data-url'); return; }
        add.classList.add('is-loading');
        var pr;
        try { pr = S().cart.addItem({ id: id, quantity: 1 }); } catch (err) { pr = Promise.reject(err); }
        Promise.resolve(pr).then(function () {
          add.classList.remove('is-loading');
        }).catch(function () {
          add.classList.remove('is-loading');
          location.href = add.getAttribute('data-url');
        });
        return;
      }
      var w = e.target.closest('.mf-card__wish');
      if (w) {
        var pid = w.closest('.mf-card').getAttribute('data-id');
        var on = w.classList.contains('is-on');
        try {
          var guest = S().config.isGuest();
          if (guest) { S().event.dispatch('login::open'); return; }
          (on ? S().wishlist.remove(pid) : S().wishlist.add(pid));
          w.classList.toggle('is-on', !on);
        } catch (err) { location.href = url('wishlist'); }
      }
    });
  }

  function loadProducts(box, query) {
    var grid = box.querySelector('.mf-grid');
    try {
      S().product.fetch(query).then(function (r) {
        var list = (r && r.data) || [];
        if (!list.length) { box.style.display = 'none'; return; }
        grid.innerHTML = list.slice(0, 4).map(productCard).join('');
      }).catch(function () { box.style.display = 'none'; });
    } catch (e) { box.style.display = 'none'; }
  }

  function productsSection(id, title, query, link) {
    var s = el(
      '<section class="mf-products" id="' + id + '">' +
        '<h2 class="mf-title"><a href="' + esc(link) + '">' + esc(title) + '</a></h2>' +
        '<div class="mf-grid">' + new Array(5).join('<div class="mf-card mf-card--ph"></div>') + '</div>' +
      '</section>'
    );
    loadProducts(s, query);
    return s;
  }

  /* ---------- homepage ---------- */
  function heroBanner(cls, img, imgM, eyebrow, title, text, btn, link) {
    return el(
      '<section class="mf-banner ' + cls + '">' +
        '<picture class="mf-banner__bg">' +
          '<source media="(max-width: 767px)" srcset="' + IMG + imgM + '">' +
          '<img src="' + IMG + img + '" alt="" ' + (cls === 'mf-hero' ? 'fetchpriority="high"' : 'loading="lazy"') + '>' +
        '</picture>' +
        '<div class="mf-banner__glow"></div>' +
        '<div class="mf-banner__content">' +
          '<div class="mf-eyebrow"><span></span><b>' + eyebrow + '</b><span></span></div>' +
          '<h2 class="mf-banner__title">' + title + '</h2>' +
          '<p class="mf-banner__text">' + text + '</p>' +
          '<a class="mf-btn" href="' + esc(link) + '">' + btn + '</a>' +
        '</div>' +
      '</section>'
    );
  }

  function buildHome() {
    if (!isHome() || document.querySelector('.mf-home')) return;
    var main = document.querySelector('main#main-content') || document.querySelector('main');
    if (!main) return;

    var home = el('<div class="mf-home" dir="rtl"></div>');

    if (LAYOUT === 'simple') {
      home.classList.add('mf-home--simple');
      home.appendChild(el(
        '<section class="mf-logo-hero">' +
          '<picture>' +
            '<source media="(max-width: 767px)" srcset="' + IMG + 'hero-logo-m.webp">' +
            '<img src="' + IMG + 'hero-logo.webp" alt="Mi Flord Boutique" fetchpriority="high">' +
          '</picture>' +
        '</section>'
      ));
      home.appendChild(productsSection('mf-best', 'الاكثر مبيعا',
        { source: 'categories', source_value: [CATS.best.id], limit: 4 }, url(CATS.best.path)));
      home.appendChild(productsSection('mf-new', 'وصل حديثا',
        { source: 'latest', limit: 4 }, url('')));
      home.appendChild(productsSection('mf-bouquets', 'باقات زهور طبيعية',
        { source: 'categories', source_value: [CATS.bouquets.id], limit: 4 }, url(CATS.bouquets.path)));
      home.appendChild(productsSection('mf-nvases', 'فازات طبيعية',
        { source: 'categories', source_value: [CATS.naturalVases.id], limit: 4 }, url(CATS.naturalVases.path)));
      bindCards(home);
      main.prepend(home);
      document.documentElement.classList.add('mf-home-on');
      return;
    }

    home.appendChild(heroBanner('mf-hero', 'hero.webp', 'hero-m.webp',
      'NATURAL BOUQUETS',
      'أهدِ شعورًا… لا مجرد ورد',
      'باقات من الزهور الطبيعية، مختارة<br>بعناية ومنسّقة لتروي حكاية كل مناسبة',
      'اختر باقتك الآن', url(CATS.bouquets.path)));

    var cats = el('<section class="mf-cats" id="mf-cats"><div class="mf-cats__row"></div></section>');
    cats.querySelector('.mf-cats__row').innerHTML = CAT_STRIP.map(function (c) {
      var cat = CATS[c[0]];
      return '<a class="mf-cat" href="' + esc(url(cat.path)) + '">' +
        '<span class="mf-cat__img"><img loading="lazy" src="' + IMG + c[1] + '" alt="' + esc(cat.name) + '"></span>' +
        '<span class="mf-cat__name">' + esc(cat.name) + '</span></a>';
    }).join('');
    home.appendChild(cats);

    home.appendChild(productsSection('mf-best', 'الاكثر مبيعا',
      { source: 'categories', source_value: [CATS.best.id], limit: 4 }, url(CATS.best.path)));

    home.appendChild(heroBanner('mf-vases', 'vases-banner.webp', 'vases-banner-m.webp',
      'NATURAL FLOWER VASES',
      'للمكان روحٌ حين يزهر',
      'تنسيقات طبيعية تجمع بين رقي التفاصيل<br>وسحر الزهور، لتمنح مساحتك جمالًا مختلفًا',
      'اكتشف التشكيلة', url(CATS.naturalVases.path)));

    home.appendChild(productsSection('mf-new', 'وصل حديثا',
      { source: 'latest', limit: 4 }, url('')));
    home.appendChild(productsSection('mf-bouquets', 'باقات زهور طبيعية',
      { source: 'categories', source_value: [CATS.bouquets.id], limit: 4 }, url(CATS.bouquets.path)));
    home.appendChild(productsSection('mf-nvases', 'فازات طبيعية',
      { source: 'categories', source_value: [CATS.naturalVases.id], limit: 4 }, url(CATS.naturalVases.path)));

    home.appendChild(el(
      '<section class="mf-story">' +
        '<picture class="mf-banner__bg">' +
          '<source media="(max-width: 767px)" srcset="' + IMG + 'story-m.webp">' +
          '<img src="' + IMG + 'story.webp" alt="" loading="lazy">' +
        '</picture>' +
        '<div class="mf-story__content">' +
          '<div class="mf-eyebrow mf-eyebrow--italic"><span></span><b>Our Story</b><span></span></div>' +
          '<h2 class="mf-story__title">قصة مي فلورد</h2>' +
          '<p class="mf-story__sub">من شغف بالزهور إلى حكايات لا تُنسى</p>' +
          '<p class="mf-story__text">بدأنا بإيماننا بأن الوردة ليست مجرد هدية، بل رسالة تحمل الكثير من المشاعر. في مي فلورد، نختار زهورنا بعناية وننسقها بشغف، لتكون جزءًا من مناسباتكم الجميلة وذكرياتكم التي لا تُنسى.</p>' +
          '<div class="mf-story__stats">' +
            '<div><b>+12,000</b><span>مشاركة في مناسباتكم</span></div>' +
            '<i></i>' +
            '<div><b>+250</b><span>زهرة في تشكيلتنا</span></div>' +
          '</div>' +
        '</div>' +
      '</section>'
    ));

    bindCards(home);
    main.prepend(home);
    document.documentElement.classList.add('mf-home-on');
  }

  /* ---------- footer ---------- */
  function buildFooter() {
    if (document.querySelector('.mf-footer')) return;
    var tax = cfg('store.settings.tax.number', '');
    var name = cfg('store.name', 'Mi Flord Boutique');
    var wa = cfg('store.contacts.whatsapp', '');
    var support = wa ? 'https://wa.me/' + String(wa).replace(/\D/g, '') : url('contact');
    function li(href, t) { return '<li><a href="' + esc(href) + '">' + t + '</a></li>'; }

    var f = el(
      '<footer class="mf-footer" dir="rtl">' +
        '<div class="mf-footer__in">' +
          '<div class="mf-footer__cols">' +
            '<div class="mf-footer__col"><h4>الرئيسية</h4><ul class="mf-links">' +
              li(url(''), 'منتجات مميزة') + li(url('orders'), 'طلباتي') +
              li(url('offers'), 'عروض تنتهي قريبا') + li(url('') + '#mf-new', 'وصل حديثا') +
            '</ul></div>' +
            '<div class="mf-footer__col"><h4>روابط مهمة</h4><ul class="mf-links">' +
              li(url('') + '#mf-cats', 'الاقسام') + li(url('offers'), 'التخفيضات') +
              li(url(CATS.best.path), 'الاكثر مبيعا') + li(support, 'الدعم الفنى') +
            '</ul></div>' +
            '<div class="mf-footer__col"><h4>تواصل معنا</h4><salla-contacts></salla-contacts></div>' +
            '<div class="mf-footer__col"><h4>تابعنا على</h4><salla-social></salla-social></div>' +
          '</div>' +
          '<div class="mf-footer__bottom">' +
            '<p>الحقوق محفوظة لـ ' + esc(name) + ' © ' + toArabicDigits(new Date().getFullYear()) + '</p>' +
            '<div class="mf-footer__pay">' +
              (tax ? '<span class="mf-footer__tax">الرقم الضريبي : ' + esc(tax) + '</span>' : '') +
              '<salla-payments></salla-payments>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</footer>'
    );
    var old = document.querySelector('footer.store-footer');
    if (old && old.parentNode) old.parentNode.insertBefore(f, old.nextSibling);
    else (document.querySelector('.app-inner') || document.body).appendChild(f);
  }

  function init() {
    try { buildHeader(); } catch (e) { console.warn('[mf] header', e); }
    try { buildHome(); } catch (e) { console.warn('[mf] home', e); }
    try { buildFooter(); } catch (e) { console.warn('[mf] footer', e); }
  }

  function start() {
    var s = S();
    if (s && typeof s.onReady === 'function') s.onReady(init);
    else init();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
