/* =========================================================
   아이엠에스(IMS) — 1차 시안 스크립트
   헤더 · 모바일 메뉴 · 스크롤 등장 · 복사 · 견적 메일 작성
   ========================================================= */
(function () {
  'use strict';

  var EMAIL = 'ims4386@daum.net';

  /* ---------- 화면 언어 (<html lang> 기준) ---------- */
  var LANG = (document.documentElement.getAttribute('lang') || 'ko').slice(0, 2);
  var I18N = {
    ko: {
      menuOpen: '메뉴 열기', menuClose: '메뉴 닫기',
      copied: '복사했습니다 — ', copyFail: '복사가 되지 않았습니다. 길게 눌러 직접 복사해 주세요.',
      zoomAria: ' 사진 크게 보기', photoPending: '사진이 등록되면 눌러서 크게 보실 수 있습니다.', photoAlt: '납품실적 사진',
      busyLabel: '접수 중…', submitLabel: '웹에서 바로 보내기', notSure: '품목 미정',
      greeting: '안녕하세요, 아이엠에스에 인쇄 견적을 문의드립니다.',
      fItem: '· 품목: ', fQty: '· 수량: ', fSize: '· 규격/사이즈: ', fDue: '· 희망 납기: ', fWho: '· 담당자/연락처: ', fMemo: '· 요청 사항:', thanks: '감사합니다.',
      statusWho: '연락받으실 담당자와 연락처를 적어 주세요. 연락처가 있어야 견적을 안내드릴 수 있습니다.',
      statusBusy: '견적 문의를 접수하는 중입니다… 잠시만 기다려 주세요.',
      statusOk: '견적 문의가 접수되었습니다. 확인 후 빠르게 연락드리겠습니다.',
      statusTimeout: '연결이 지연되어 접수가 끝나지 않았습니다. 잠시 후 다시 시도하시거나, ‘이메일 앱으로’ 또는 ‘내용 복사’로 보내주세요.',
      statusFail: '전송하지 못했습니다. 잠시 후 다시 시도하시거나, ‘이메일 앱으로’ 또는 ‘내용 복사’로 보내주세요.',
      toastOk: '견적 문의가 접수되었습니다.',
      toastMail: '메일 앱을 엽니다. 디자인 파일을 첨부해 보내주세요.',
      toastCopy: '문의 내용을 복사했습니다.',
      toastCopyFail: '복사가 되지 않았습니다. 직접 선택해 복사해 주세요.'
    },
    en: {
      menuOpen: 'Open menu', menuClose: 'Close menu',
      copied: 'Copied — ', copyFail: 'Could not copy. Press and hold to copy manually.',
      zoomAria: ' — view photo larger', photoPending: 'Photos will be viewable here once uploaded.', photoAlt: 'Delivery photo',
      busyLabel: 'Sending…', submitLabel: 'Send from this page', notSure: 'Not specified',
      greeting: 'Hello, I would like a printing quote from IMS.',
      fItem: '· Item: ', fQty: '· Quantity: ', fSize: '· Size: ', fDue: '· Required by: ', fWho: '· Contact: ', fMemo: '· Notes:', thanks: 'Thank you.',
      statusWho: 'Please add the contact name and number so we can send you a quote.',
      statusBusy: 'Sending your quote request… please wait a moment.',
      statusOk: 'Your request has been received. We will contact you shortly.',
      statusTimeout: 'The connection timed out. Please try again, or use “Email app” or “Copy details”.',
      statusFail: 'The request could not be sent. Please try again, or use “Email app” or “Copy details”.',
      toastOk: 'Your quote request has been received.',
      toastMail: 'Opening your mail app. Please attach your design files.',
      toastCopy: 'Request details copied.',
      toastCopyFail: 'Could not copy. Please select and copy manually.'
    },
    ja: {
      menuOpen: 'メニューを開く', menuClose: 'メニューを閉じる',
      copied: 'コピーしました — ', copyFail: 'コピーできませんでした。長押しして直接コピーしてください。',
      zoomAria: ' の写真を拡大表示', photoPending: '写真が登録されると、ここから拡大表示できます。', photoAlt: '納品実績の写真',
      busyLabel: '送信中…', submitLabel: 'このページから送信', notSure: '品目未定',
      greeting: 'こんにちは。IMS（アイエムエス）に印刷のお見積りを依頼します。',
      fItem: '・品目: ', fQty: '・数量: ', fSize: '・サイズ: ', fDue: '・希望納期: ', fWho: '・ご担当者/連絡先: ', fMemo: '・ご要望:', thanks: 'よろしくお願いいたします。',
      statusWho: 'ご担当者名とご連絡先をご記入ください。お見積りのご案内に必要です。',
      statusBusy: 'お見積り依頼を送信しています…少々お待ちください。',
      statusOk: 'お見積り依頼を受け付けました。確認のうえ、早めにご連絡いたします。',
      statusTimeout: '通信が遅延し、送信が完了しませんでした。しばらくしてから再度お試しいただくか、「メールアプリで送る」「内容をコピー」をご利用ください。',
      statusFail: '送信できませんでした。しばらくしてから再度お試しいただくか、「メールアプリで送る」「内容をコピー」をご利用ください。',
      toastOk: 'お見積り依頼を受け付けました。',
      toastMail: 'メールアプリを開きます。デザインデータを添付してお送りください。',
      toastCopy: 'お問い合わせ内容をコピーしました。',
      toastCopyFail: 'コピーできませんでした。直接選択してコピーしてください。'
    },
    fr: {
      menuOpen: 'Ouvrir le menu', menuClose: 'Fermer le menu',
      copied: 'Copié — ', copyFail: 'Copie impossible. Appuyez longuement pour copier manuellement.',
      zoomAria: ' — agrandir la photo', photoPending: 'Les photos s’afficheront ici dès leur mise en ligne.', photoAlt: 'Photo de livraison',
      busyLabel: 'Envoi…', submitLabel: 'Envoyer depuis cette page', notSure: 'Non précisé',
      greeting: 'Bonjour, je souhaite demander un devis d’impression à IMS.',
      fItem: '· Produit : ', fQty: '· Quantité : ', fSize: '· Format : ', fDue: '· Délai souhaité : ', fWho: '· Contact : ', fMemo: '· Précisions :', thanks: 'Merci d’avance.',
      statusWho: 'Merci d’indiquer le nom et le numéro de la personne à contacter pour vous adresser le devis.',
      statusBusy: 'Envoi de votre demande de devis… veuillez patienter.',
      statusOk: 'Votre demande a bien été reçue. Nous vous répondrons rapidement.',
      statusTimeout: 'La connexion a expiré. Réessayez dans un instant ou utilisez « Application e-mail » ou « Copier le contenu ».',
      statusFail: 'L’envoi a échoué. Réessayez dans un instant ou utilisez « Application e-mail » ou « Copier le contenu ».',
      toastOk: 'Votre demande de devis a bien été reçue.',
      toastMail: 'Ouverture de votre application e-mail. Merci de joindre vos fichiers.',
      toastCopy: 'Demande copiée.',
      toastCopyFail: 'Copie impossible. Sélectionnez et copiez manuellement.'
    },
    de: {
      menuOpen: 'Menü öffnen', menuClose: 'Menü schließen',
      copied: 'Kopiert — ', copyFail: 'Kopieren nicht möglich. Zum manuellen Kopieren lange drücken.',
      zoomAria: ' – Foto vergrößern', photoPending: 'Fotos erscheinen hier, sobald sie hochgeladen sind.', photoAlt: 'Lieferfoto',
      busyLabel: 'Wird gesendet …', submitLabel: 'Direkt hier senden', notSure: 'Nicht angegeben',
      greeting: 'Guten Tag, ich möchte ein Druckangebot von IMS anfragen.',
      fItem: '· Produkt: ', fQty: '· Menge: ', fSize: '· Format: ', fDue: '· Wunschtermin: ', fWho: '· Ansprechpartner: ', fMemo: '· Anmerkungen:', thanks: 'Vielen Dank.',
      statusWho: 'Bitte Name und Telefonnummer der Kontaktperson angeben, damit wir das Angebot senden können.',
      statusBusy: 'Ihre Anfrage wird gesendet … einen Moment bitte.',
      statusOk: 'Ihre Anfrage ist eingegangen. Wir melden uns kurzfristig.',
      statusTimeout: 'Die Verbindung hat zu lange gedauert. Bitte erneut versuchen oder „E-Mail-App“ bzw. „Inhalt kopieren“ nutzen.',
      statusFail: 'Senden fehlgeschlagen. Bitte erneut versuchen oder „E-Mail-App“ bzw. „Inhalt kopieren“ nutzen.',
      toastOk: 'Ihre Angebotsanfrage ist eingegangen.',
      toastMail: 'E-Mail-App wird geöffnet. Bitte Design-Dateien anhängen.',
      toastCopy: 'Anfrage kopiert.',
      toastCopyFail: 'Kopieren nicht möglich. Bitte manuell markieren und kopieren.'
    },
    es: {
      menuOpen: 'Abrir menú', menuClose: 'Cerrar menú',
      copied: 'Copiado — ', copyFail: 'No se pudo copiar. Mantén pulsado para copiar manualmente.',
      zoomAria: ' — ampliar foto', photoPending: 'Las fotos se mostrarán aquí cuando se suban.', photoAlt: 'Foto de entrega',
      busyLabel: 'Enviando…', submitLabel: 'Enviar desde esta página', notSure: 'Sin especificar',
      greeting: 'Hola, quisiera solicitar un presupuesto de impresión a IMS.',
      fItem: '· Producto: ', fQty: '· Cantidad: ', fSize: '· Formato: ', fDue: '· Fecha deseada: ', fWho: '· Contacto: ', fMemo: '· Observaciones:', thanks: 'Gracias.',
      statusWho: 'Indica el nombre y el teléfono de contacto para poder enviarte el presupuesto.',
      statusBusy: 'Enviando tu solicitud… un momento.',
      statusOk: 'Hemos recibido tu solicitud. Te contactaremos en breve.',
      statusTimeout: 'La conexión tardó demasiado. Inténtalo de nuevo o usa «Aplicación de correo» o «Copiar contenido».',
      statusFail: 'No se pudo enviar. Inténtalo de nuevo o usa «Aplicación de correo» o «Copiar contenido».',
      toastOk: 'Hemos recibido tu solicitud de presupuesto.',
      toastMail: 'Abriendo tu aplicación de correo. Adjunta los archivos de diseño.',
      toastCopy: 'Solicitud copiada.',
      toastCopyFail: 'No se pudo copiar. Selecciona y copia manualmente.'
    }
  };
  var T = I18N[LANG] || I18N.ko;
  function t(key) { return T[key] || I18N.ko[key] || ''; }

  /* ---------- 토스트 ---------- */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2200);
  }

  /* ---------- 헤더 스크롤 상태 ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 모바일 메뉴 ---------- */
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');

  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? t('menuClose') : t('menuOpen'));
    }
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      setNav(!document.body.classList.contains('nav-open'));
    });
  }
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
      setNav(false);
      if (navToggle) navToggle.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (!document.body.classList.contains('nav-open')) return;
    if (e.target.closest('#primaryNav') || e.target.closest('#navToggle')) return;
    setNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) setNav(false);
  });

  /* ---------- 스크롤 등장 애니메이션 ---------- */
  var reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.transitionDelay = Math.min(siblings, 6) * 60 + 'ms';
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { revealObserver.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- 현재 섹션 표시 ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__list a'));
  var sections = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { sectionObserver.observe(s); });
  }

  /* ---------- 클립보드 복사 ---------- */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        ok ? resolve() : reject(new Error('copy failed'));
      } catch (err) {
        reject(err);
      }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy') || '';
      copyText(value).then(function () {
        toast(t('copied') + value);
        btn.classList.add('is-done');
        setTimeout(function () { btn.classList.remove('is-done'); }, 1400);
      }).catch(function () {
        toast(t('copyFail'));
      });
    });
  });

  /* ---------- 납품실적: 품목 필터 · 확대 보기 ---------- */
  var worksGrid = document.getElementById('worksGrid');
  if (worksGrid) {
    var workCards = Array.prototype.slice.call(worksGrid.querySelectorAll('.work-card'));
    var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.works__filter'));
    var worksEmpty = document.getElementById('worksEmpty');

    function cardPhoto(card) {
      return card ? card.querySelector('.work-card__media img') : null;
    }

    function photoCards() {
      return workCards.filter(function (card) { return !!cardPhoto(card); });
    }

    // 사진이 들어간 카드만 키보드로 열 수 있게 한다
    workCards.forEach(function (card) {
      if (!cardPhoto(card)) return;
      var title = card.querySelector('h3');
      card.classList.add('is-zoomable');
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      if (title) card.setAttribute('aria-label', title.textContent + t('zoomAria'));
    });

    function applyFilter(filter) {
      var shown = 0;
      workCards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.hidden = !match;
        if (match) shown++;
      });
      filterBtns.forEach(function (btn) {
        var on = btn.getAttribute('data-filter') === filter;
        btn.classList.toggle('is-active', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (worksEmpty) worksEmpty.hidden = shown > 0;
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') || 'all');
      });
    });

    var lightbox = document.getElementById('lightbox');
    var lbImg = document.getElementById('lbImage');
    var lbCaption = document.getElementById('lbCaption');
    var lbCount = document.getElementById('lbCount');
    var lbClose = document.getElementById('lbClose');
    var lbPrev = document.getElementById('lbPrev');
    var lbNext = document.getElementById('lbNext');
    var lbIndex = 0;
    var lastFocused = null;

    function openLightbox(index) {
      var list = photoCards();
      if (!list.length || !lightbox) return;
      lbIndex = Math.max(0, Math.min(index, list.length - 1));
      var card = list[lbIndex];
      var img = cardPhoto(card);
      var title = card.querySelector('h3');
      if (lbImg && img) {
        lbImg.src = img.getAttribute('src');
        lbImg.alt = img.getAttribute('alt') || (title ? title.textContent : t('photoAlt'));
      }
      if (lbCaption) lbCaption.textContent = title ? title.textContent : '';
      if (lbCount) lbCount.textContent = list.length > 1 ? (lbIndex + 1) + ' / ' + list.length : '';
      if (lbPrev) lbPrev.hidden = list.length < 2;
      if (lbNext) lbNext.hidden = list.length < 2;
      lastFocused = document.activeElement;
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('is-locked');
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('is-locked');
      if (lbImg) lbImg.removeAttribute('src');
      if (lastFocused && lastFocused.focus) lastFocused.focus();
      lastFocused = null;
    }

    function stepLightbox(dir) {
      var list = photoCards();
      if (list.length < 2) return;
      openLightbox((lbIndex + dir + list.length) % list.length);
    }

    worksGrid.addEventListener('click', function (e) {
      var card = e.target.closest('.work-card');
      if (!card) return;
      var idx = photoCards().indexOf(card);
      if (idx === -1) {
        toast(t('photoPending'));
        return;
      }
      openLightbox(idx);
    });

    worksGrid.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
      var card = e.target.closest('.work-card');
      if (!card) return;
      var idx = photoCards().indexOf(card);
      if (idx === -1) return;
      e.preventDefault();
      openLightbox(idx);
    });

    if (lightbox) {
      if (lbClose) lbClose.addEventListener('click', closeLightbox);
      if (lbPrev) lbPrev.addEventListener('click', function () { stepLightbox(-1); });
      if (lbNext) lbNext.addEventListener('click', function () { stepLightbox(1); });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') { closeLightbox(); return; }
        if (e.key === 'ArrowRight') stepLightbox(1);
        else if (e.key === 'ArrowLeft') stepLightbox(-1);
      });
    }

    applyFilter('all');
  }

  /* ---------- 연도 ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- 견적 문의 작성 · 전송 ---------- */
  var form = document.getElementById('quoteForm');
  if (!form) return;

  var ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;
  var statusEl = document.getElementById('quoteStatus');
  var submitBtn = document.getElementById('quoteSubmit');
  var submitLabel = submitBtn ? submitBtn.querySelector('.btn__label') : null;
  var actionsEl = form.querySelector('.quote-form__actions');
  var whoField = document.getElementById('qWho');
  var whoWrap = whoField ? whoField.closest('.field') : null;
  var whoError = document.getElementById('qWhoError');
  var isSending = false;

  function val(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || '').trim() : '';
  }

  function setStatus(kind, message) {
    if (!statusEl) return;
    statusEl.classList.remove('is-busy', 'is-success', 'is-error');
    statusEl.textContent = message || '';
    if (message) statusEl.classList.add('is-' + kind);
  }

  function clearWhoError() {
    if (!whoWrap) return;
    whoWrap.classList.remove('has-error');
    if (whoField) whoField.removeAttribute('aria-invalid');
    if (whoError) whoError.hidden = true;
  }

  function showWhoError() {
    if (!whoWrap || !whoField) return;
    whoWrap.classList.add('has-error');
    whoField.setAttribute('aria-invalid', 'true');
    if (whoError) whoError.hidden = false;
    whoField.focus();
  }

  function setBusy(busy) {
    isSending = busy;
    if (!submitBtn) return;
    submitBtn.disabled = busy;
    submitBtn.setAttribute('aria-busy', busy ? 'true' : 'false');
    if (submitLabel) submitLabel.textContent = busy ? t('busyLabel') : t('submitLabel');
  }

  function buildBody() {
    var lines = [
      t('greeting'),
      '',
      t('fItem') + (val('qItem') || '-'),
      t('fQty') + (val('qQty') || '-'),
      t('fSize') + (val('qSize') || '-'),
      t('fDue') + (val('qDue') || '-'),
      t('fWho') + (val('qWho') || '-')
    ];
    var memo = val('qMemo');
    if (memo) {
      lines.push('', t('fMemo'), memo);
    }
    lines.push('', t('thanks'));
    return lines.join('\n');
  }

  function buildPayload() {
    var item = val('qItem') || t('notSure');
    return {
      _subject: '[아이엠에스 홈페이지] 견적 문의 - ' + item,
      _template: 'table',
      _captcha: 'false',
      _honey: '',
      '품목': item,
      '수량': val('qQty') || '-',
      '규격/사이즈': val('qSize') || '-',
      '희망 납기': val('qDue') || '-',
      '담당자/연락처': val('qWho'),
      '요청 사항': val('qMemo') || '-',
      '접수 경로': '아이엠에스 홈페이지 견적 문의 폼'
    };
  }

  function buildMailtoUrl() {
    var subject = '[아이엠에스] 인쇄 견적 문의 — ' + (val('qItem') || t('notSure'));
    return 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(buildBody());
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (isSending) return;

    if (!val('qWho')) {
      showWhoError();
      setStatus('error', t('statusWho'));
      return;
    }
    clearWhoError();
    setStatus('busy', t('statusBusy'));
    setBusy(true);
    if (actionsEl) actionsEl.classList.remove('is-hint');

    var controller = null;
    var timer = null;
    if (typeof AbortController !== 'undefined') {
      controller = new AbortController();
      timer = setTimeout(function () { controller.abort(); }, 20000);
    }

    // JSON 본문은 CORS 사전요청(preflight)을 일으켜 FormSubmit의 Cloudflare 보호에 막힙니다.
    // 폼 인코딩(UTF-8)으로 보내면 사전요청 없이 전송되고 한글도 그대로 전달됩니다.
    var payload = buildPayload();
    var body = new URLSearchParams();
    Object.keys(payload).forEach(function (key) {
      body.append(key, payload[key]);
    });

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: body,
      signal: controller ? controller.signal : undefined
    }).then(function (res) {
      return res.text().then(function (text) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        var data = null;
        try { data = JSON.parse(text); } catch (err) { data = null; }
        if (!data) throw new Error('unexpected response');
        if (String(data.success).toLowerCase() !== 'true') {
          throw new Error(data.message || 'rejected');
        }
        return data;
      });
    }).then(function () {
      if (timer) clearTimeout(timer);
      setBusy(false);
      setStatus('success', t('statusOk'));
      toast(t('toastOk'));
      form.reset();
      clearWhoError();
    }).catch(function (err) {
      if (timer) clearTimeout(timer);
      setBusy(false);
      var timedOut = err && err.name === 'AbortError';
      setStatus('error', timedOut ? t('statusTimeout') : t('statusFail'));
      if (actionsEl) actionsEl.classList.add('is-hint');
    });
  });

  var mailQuote = document.getElementById('mailQuote');
  if (mailQuote) {
    mailQuote.addEventListener('click', function () {
      if (val('qWho')) clearWhoError();
      window.location.href = buildMailtoUrl();
      toast(t('toastMail'));
    });
  }

  var copyQuote = document.getElementById('copyQuote');
  if (copyQuote) {
    copyQuote.addEventListener('click', function () {
      copyText(buildBody()).then(function () {
        toast(t('toastCopy'));
      }).catch(function () {
        toast(t('toastCopyFail'));
      });
    });
  }

  if (whoField) whoField.addEventListener('input', clearWhoError);
  form.addEventListener('input', function () {
    if (!statusEl || !statusEl.classList.contains('is-error')) return;
    setStatus('', '');
    if (actionsEl) actionsEl.classList.remove('is-hint');
  });
})();
