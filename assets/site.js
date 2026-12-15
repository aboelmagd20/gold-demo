/* AURUM demo: language, theme, menu, reveals. No dependencies. */
(function () {
  'use strict';

  var COPY = {
    ar: {
      docTitle: 'أورُم | AURUM · ذهب ومجوهرات',
      metaDesc: 'أورُم · نموذج موقع لذهب ومجوهرات: مجموعات، صنعة، ضمان مكتوب، وزيارة المحل. عيار معلن ووزن أمامك وختم دمغة على كل قطعة.',
      skip: 'تخطَّ إلى المحتوى',
      announce: 'نموذج عرض · كل اسم ورقم في هذه الصفحة قابل للاستبدال باسم محلك.',
      brandAr: 'أورُم', brandLat: 'AURUM',
      navCollections: 'المجموعات', navCraft: 'الصنعة', navAssurance: 'الضمان', navVisit: 'زيارة المحل',
      headCta: 'احجز زيارة',
      heroEyebrow: 'ذهب عيار ٢١ و١٨ · صياغة يدوية',
      heroTitle: 'ذهبٌ يشبه من يلبسه',
      heroSub: 'قطع محدودة تُصاغ في الورشة: عيار معلن، وزن يُقاس أمامك، وختم دمغة على كل قطعة.',
      heroCta1: 'تصفّح المجموعات', heroCta2: 'اسأل عن قطعة',
      heroAlt: 'طقم قلائد ذهبية على خلفية داكنة',
      heroAltLight: 'إسوارة ذهب مشغولة يدويًا ومرصّعة بأحجار سوداء على خلفية بيضاء',
      heroSubShort: 'عيار معلن، ووزن يُقاس أمامك، وختم على كل قطعة.',
      fact1: 'ختم دمغة على كل قطعة', fact2: 'الوزن يُقاس أمامك', fact3: 'استبدال وكسر بسعر اليوم',
      fact4: 'تفصيل وتعديل حسب الطلب',
      colLabel: 'المجموعات', colTitle: 'اختيارات الموسم',
      colNote: 'لا نعرض أسعارًا هنا. سعر القطعة = وزن الذهب × سعر اليوم + المصنعية.',
      colNote2: ' نحسبها أمامك في المحل ونثبّتها في الفاتورة.',
      t1: 'قلائد', t1n: 'سلاسل خفيفة تُلبَس كل يوم', t1alt: 'سلسلة ذهبية رقيقة على حرير أسود',
      t2: 'تعليقات', t2n: 'قطعة واحدة تكفي لتغيير السلسلة', t2alt: 'تعليقة ذهبية مربعة على قماش كريمي',
      t3: 'غوايش وأسورة', t3n: 'وزن محسوس وصياغة ناعمة', t3alt: 'غوايش ذهبية بنقش دقيق',
      t4: 'أقراط', t4n: 'حلقات صغيرة، تُلبَس وحدها أو مع غيرها', t4alt: 'أذن ترتدي حلقًا ذهبيًا صغيرًا',
      t5: 'هدايا', t5n: 'تُغلَّف وتُسلَّم ببطاقة مكتوبة بخط اليد', t5alt: 'قلادة ذهبية موضوعة على صفحة كتاب',
      edLabel: 'اللبس', edTitle: 'القطعة لا تكتمل على الرف',
      edP1: 'الذهب يتغيّر مع الضوء، ومع طول السلسلة على الرقبة، ومع حركة اليد. لذلك نجرب القطعة عليك قبل الختم النهائي، ونضبط الطول والوزن حتى تجلس كما يجب.',
      edP2: 'وإن لم يوجد مقاسك، نصوغه من جديد على مقاسك.',
      edP1Short: 'الذهب يتغيّر مع الضوء وطول السلسلة وحركة اليد، لذلك نجرّب القطعة عليك ونضبط الطول قبل الختم.',
      edAlt: 'امرأة ترتدي قطعًا ذهبية على خلفية داكنة',
      edDetailAlt: 'قلادة ذهبية على قطعة قماش داكنة', edDetailCap: 'تجربة على الرقبة قبل الختم',
      craftLabel: 'الصنعة', craftTitle: 'من السبيكة إلى الختم',
      craftAlt1: 'صانعة مجوهرات تعمل على خاتم على طاولة الورشة',
      s1t: 'اختيار الخامة', s1p: 'سبائك معتمدة، والعيار يُوثَّق قبل أول لحام.',
      s2t: 'التشكيل', s2p: 'سحب ولحام وتشكيل على البارد؛ كل وصلة تُصنع بيد واحدة.',
      s3t: 'التشطيب', s3p: 'تلميع على مراحل، ثم تفاصيل تُنهى باليد لا بالماكينة.',
      s4t: 'الفحص والختم', s4p: 'وزن أمامك، دمغة العيار، وفاتورة مكتوب فيها كل شيء.',
      craftAlt2: 'يد تعمل على تعليقة ذهبية بلهب صغير', craftCap: 'لحام تعليقة · ورشة أورُم',
      asLabel: 'الضمان', asTitle: 'ما نضمنه مكتوبًا',
      a1t: 'الدمغة والعيار', a1p: 'كل قطعة مختومة بدمغة العيار، ومصحوبة بفاتورة تذكر العيار والوزن والمصنعية.',
      a2t: 'الاستبدال والكسر', a2p: 'نشتري ونستبدل بسعر اليوم، على الوزن الصافي وبعد الخصم المعتاد للمصنعية.',
      a3t: 'التفصيل والتعديل', a3p: 'تعديل الطول أو المقاس، أو صياغة قطعة من رسمك، بمدة تتفق عليها قبل البدء.',
      a4t: 'الصيانة', a4p: 'تنظيف وتلميع مجانًا، وفحص التركيبات والأحجار مرة كل سنة.',
      asNote: 'البنود أعلاه نموذجية للعرض، وتُستبدل بسياسة المحل الفعلية.',
      vLabel: 'الزيارة', vTitle: 'تعال نقيسها على يدك',
      vAddrL: 'العنوان', vAddr: '[عنوان المحل · الشارع والحي]',
      vPhoneL: 'تليفون وواتساب', vHoursL: 'المواعيد', vHours: '[يوميًا من ١١ صباحًا حتى ١١ مساءً]',
      vWa: 'راسلنا واتساب', vCall: 'اتصل', vMap: 'الاتجاهات',
      ratesTag: 'أسعار استرشادية · بيانات تجريبية', ratesCap: 'سعر جرام الذهب حسب العيار',
      k24: 'عيار ٢٤', k22: 'عيار ٢٢', k21: 'عيار ٢١', k18: 'عيار ١٨',
      ratesUnit: 'جنيه مصري للجرام', ratesNote: 'أرقام توضيحية فقط. في النسخة الحقيقية تُحدَّث من المحل كل يوم.',
      footBrand: 'أورُم · ذهب ومجوهرات',
      footNote: 'نموذج عرض لموقع محل ذهب. الاسم والشعار وبيانات التواصل للاستبدال.',
      footCredit: 'الصور من Pexels برخصة استخدام مجاني.',
      langBtn: 'EN', themeTo: 'الوضع الفاتح'
    },
    en: {
      docTitle: 'AURUM · Gold & Jewellery',
      metaDesc: 'AURUM · a demo site for a gold house: collections, craft, written assurance, and a shop visit. Declared karat, weighing in front of you, a hallmark on every piece.',
      skip: 'Skip to content',
      announce: 'Demo template · every name and number on this page is a placeholder for your own shop.',
      brandAr: 'AURUM', brandLat: 'GOLD HOUSE',
      navCollections: 'Collections', navCraft: 'Craft', navAssurance: 'Assurance', navVisit: 'Visit',
      headCta: 'Book a visit',
      heroEyebrow: '21k & 18k gold · Hand-finished',
      heroTitle: 'Gold that suits the one who wears it',
      heroSub: 'Small runs, made in the workshop: declared karat, weight measured in front of you, and a hallmark on every piece.',
      heroCta1: 'See the collections', heroCta2: 'Ask about a piece',
      heroAlt: 'Layered gold necklaces on a dark background',
      heroAltLight: 'A hand-engraved gold bracelet set with black stones on white',
      heroSubShort: 'Declared karat, weighed in front of you, and a hallmark on every piece.',
      fact1: 'Hallmarked, every piece', fact2: 'Weighed in front of you', fact3: 'Exchange and buy-back at the day rate',
      fact4: 'Custom work and resizing',
      colLabel: 'Collections', colTitle: 'This season',
      colNote: 'No prices here. A piece costs its gold weight at the day rate plus the making charge.',
      colNote2: ' We work it out with you at the counter and write it on the invoice.',
      t1: 'Necklaces', t1n: 'Light chains for every day', t1alt: 'A fine gold chain on black silk',
      t2: 'Pendants', t2n: 'One piece changes the whole chain', t2alt: 'A square gold pendant on cream fabric',
      t3: 'Bangles', t3n: 'Weight you feel, a soft finish', t3alt: 'Gold bangles with fine engraving',
      t4: 'Earrings', t4n: 'Small hoops, worn alone or layered', t4alt: 'An ear wearing a small gold hoop',
      t5: 'Gifts', t5n: 'Wrapped and handed over with a handwritten card', t5alt: 'A gold necklace resting on a book page',
      edLabel: 'Worn', edTitle: 'A piece is never finished on a shelf',
      edP1: 'Gold changes with the light, with where a chain sits on the neck, with the movement of a hand. So we try the piece on you before the final hallmark, and adjust length and weight until it sits right.',
      edP2: 'If your size does not exist, we make it again to your size.',
      edP1Short: 'Gold changes with the light and with where a chain sits, so we try the piece on you and adjust it before the hallmark.',
      edAlt: 'A woman wearing gold pieces against a dark background',
      edDetailAlt: 'A gold necklace on dark fabric', edDetailCap: 'Tried on the neck before the hallmark',
      craftLabel: 'Craft', craftTitle: 'From ingot to hallmark',
      craftAlt1: 'A jeweller working on a ring at the workshop bench',
      s1t: 'The material', s1p: 'Certified ingots, and the karat documented before the first solder.',
      s2t: 'Forming', s2p: 'Drawing, soldering and cold working; every joint made by one pair of hands.',
      s3t: 'Finishing', s3p: 'Polishing in stages, then the details finished by hand, not by machine.',
      s4t: 'Test and hallmark', s4p: 'Weighed in front of you, struck with the karat mark, written on the invoice.',
      craftAlt2: 'A hand working a gold pendant with a small flame', craftCap: 'Soldering a pendant · the AURUM workshop',
      asLabel: 'Assurance', asTitle: 'What we put in writing',
      a1t: 'Hallmark and karat', a1p: 'Every piece is struck with the karat mark and comes with an invoice stating karat, weight and making charge.',
      a2t: 'Exchange and buy-back', a2p: 'We buy and exchange at the day rate, on the net weight and after the usual deduction on the making charge.',
      a3t: 'Custom work', a3p: 'Length and size adjustments, or a piece made from your own drawing, with a date agreed before we start.',
      a4t: 'Care', a4p: 'Free cleaning and polishing, and a yearly check of settings and stones.',
      asNote: 'The terms above are sample wording for the demo; replace them with the shop’s own policy.',
      vLabel: 'Visit', vTitle: 'Come and try it on',
      vAddrL: 'Address', vAddr: '[Shop address · street and district]',
      vPhoneL: 'Phone & WhatsApp', vHoursL: 'Hours', vHours: '[Daily, 11 am to 11 pm]',
      vWa: 'Message on WhatsApp', vCall: 'Call', vMap: 'Directions',
      ratesTag: 'Indicative rates · sample data', ratesCap: 'Gold price per gram by karat',
      k24: '24k', k22: '22k', k21: '21k', k18: '18k',
      ratesUnit: 'Egyptian pounds per gram', ratesNote: 'Sample numbers only. On a live site the shop updates them daily.',
      footBrand: 'AURUM · Gold & Jewellery',
      footNote: 'A demo site for a gold shop. Name, mark and contact details are placeholders.',
      footCredit: 'Photography from Pexels, under their free licence.',
      langBtn: 'عربي', themeTo: 'Light mode'
    }
  };

  var root = document.documentElement;
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var lang = store.get('aurum-lang') === 'en' ? 'en' : 'ar';
  var theme = store.get('aurum-theme') === 'dark' ? 'dark' : 'light';

  var langBtn = document.getElementById('langBtn');
  var themeBtn = document.getElementById('themeBtn');
  var head = document.getElementById('head');
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  var metaTheme = document.getElementById('metaTheme');
  var mapLink = document.getElementById('mapLink');

  function applyTheme() {
    root.setAttribute('data-theme', theme);
    themeBtn.setAttribute('aria-label', COPY[lang].themeTo);
    themeBtn.setAttribute('title', COPY[lang].themeTo);
    if (metaTheme) metaTheme.setAttribute('content', theme === 'dark' ? '#0a0908' : '#f8f4ec');
  }

  function applyLang() {
    var c = COPY[lang];
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = c.docTitle;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', c.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = c[el.getAttribute('data-i18n')];
      if (v !== undefined) el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var v = c[el.getAttribute('data-i18n-alt')];
      if (v !== undefined) el.setAttribute('alt', v);
    });
    langBtn.textContent = c.langBtn;
    langBtn.setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    themeBtn.setAttribute('aria-label', c.themeTo);
    themeBtn.setAttribute('title', c.themeTo);
    if (mapLink) {
      mapLink.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(c.vAddr.replace(/[\[\]]/g, ''));
    }
  }

  langBtn.addEventListener('click', function () {
    lang = lang === 'ar' ? 'en' : 'ar';
    store.set('aurum-lang', lang);
    applyLang();
  });

  themeBtn.addEventListener('click', function () {
    theme = theme === 'dark' ? 'light' : 'dark';
    store.set('aurum-theme', theme);
    applyTheme();
  });

  /* header state */
  var lastStuck = false;
  function onScroll() {
    var stuck = window.scrollY > 24;
    if (stuck !== lastStuck) { head.classList.toggle('is-stuck', stuck); lastStuck = stuck; }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* mobile menu */
  function setMenu(open) {
    menu.hidden = !open;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () {
    setMenu(menu.hidden);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) setMenu(false);
  });

  /* reveals */
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach(function (el) {
      var sibs = Array.prototype.filter.call(el.parentNode.children, function (n) { return n.classList.contains('reveal'); });
      var i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty('--d', Math.min(i, 5) * 0.09 + 's');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  applyTheme();
  applyLang();
  onScroll();
})();
