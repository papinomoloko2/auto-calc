(function () {
  'use strict';

  // --- Utilities ---
  function hexToRgb(hex) {
    const clean = (hex || '#f59e0b').replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map(c => c + c).join('') : clean;
    const num = parseInt(full, 16);
    if (isNaN(num)) return '245, 158, 11';
    return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
  }

  function roundNice(val, currency) {
    const step = currency === 'KZT' ? 1000 : 500;
    return Math.round(val / step) * step;
  }

  function formatMoney(val, currency) {
    const sym = currency === 'KZT' ? '₸' : '₽';
    return `${val.toLocaleString('ru-RU')} ${sym}`;
  }

  function formatDuration(hours) {
    if (hours <= 0) return '—';
    if (hours <= 8) return `${hours} ч`;
    const days = Math.ceil(hours / 10);
    if (days === 1) return '1 день';
    if (days >= 2 && days <= 4) return `${days} дня`;
    return `${days} дней`;
  }

  function haptic(type) {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.HapticFeedback) {
        if (type === 'select') tg.HapticFeedback.selectionChanged();
        else tg.HapticFeedback.impactOccurred('light');
      }
    } catch (_) {}
  }

  // --- Resolve Studio Config ---
  function loadStudioConfig() {
    const params = new URLSearchParams(window.location.search);
    const presetKey = params.get('studio') || 'default';
    const basePreset = (window.STUDIO_PRESETS && window.STUDIO_PRESETS[presetKey]) ||
      (window.STUDIO_PRESETS && window.STUDIO_PRESETS.default) || {};

    // Allow standalone exported HTML to inject window.STUDIO_CONFIG directly
    const embedded = window.STUDIO_CONFIG || {};
    const cfg = Object.assign({}, basePreset, embedded);

    // URL overrides for instant zero-code personalization
    if (params.get('name')) cfg.name = params.get('name');
    if (params.get('city')) cfg.city = params.get('city');
    if (params.get('address')) cfg.address = params.get('address');
    if (params.get('phone')) cfg.phone = params.get('phone');
    if (params.get('wa')) cfg.whatsapp = params.get('wa').replace(/\D/g, '');
    if (params.get('tg')) cfg.telegram = params.get('tg').replace(/^@/, '');
    if (params.get('accent')) cfg.accent = params.get('accent');
    if (params.get('currency')) cfg.currency = params.get('currency').toUpperCase();
    if (params.get('mult')) {
      const m = parseFloat(params.get('mult'));
      if (!isNaN(m) && m > 0) cfg.rateMultiplier = m;
    }
    if (params.get('gift')) cfg.giftText = params.get('gift');
    if (params.get('demo') === '0') cfg.isDemoBanner = false;
    if (params.get('demo') === '1') cfg.isDemoBanner = true;

    return cfg;
  }

  const studio = loadStudioConfig();
  const services = window.CUSTOM_SERVICES || window.DEFAULT_SERVICES;
  const carClasses = window.CAR_CLASSES;
  const bundles = window.BUNDLES;

  // Apply accent color
  if (studio.accent) {
    document.documentElement.style.setProperty('--accent', studio.accent);
    document.documentElement.style.setProperty('--accent-rgb', hexToRgb(studio.accent));
  }

  // Telegram Mini App Init
  try {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
    }
  } catch (_) {}

  // --- App State ---
  const state = {
    carClassId: 'crossover',
    carModel: '',
    selectedIds: new Set(['polish', 'ceramic'])
  };

  // --- Pricing Math ---
  function getCarClass() {
    return carClasses.find(c => c.id === state.carClassId) || carClasses[0];
  }

  function getServicePrice(service) {
    const car = getCarClass();
    const mult = (studio.rateMultiplier || 1) * car.multiplier;
    return roundNice(service.basePrice * mult, studio.currency);
  }

  function calcTotals() {
    let rawTotal = 0;
    let totalHours = 0;
    const picked = [];

    services.forEach(s => {
      if (state.selectedIds.has(s.id)) {
        const p = getServicePrice(s);
        rawTotal += p;
        totalHours += s.hours;
        picked.push({ ...s, price: p });
      }
    });

    const discountPct = picked.length >= 2 ? (studio.bundleDiscountPct || 10) : 0;
    const discountAmount = discountPct > 0 ? roundNice(rawTotal * (discountPct / 100), studio.currency) : 0;
    const finalTotal = Math.max(0, rawTotal - discountAmount);

    return { picked, rawTotal, discountPct, discountAmount, finalTotal, totalHours };
  }

  // --- Render Functions ---
  function renderHeader() {
    document.title = `${studio.name} — Онлайн-калькулятор детейлинга`;
    document.getElementById('brandName').textContent = studio.name;
    document.getElementById('studioCity').textContent = studio.city || 'Ваш город';
    document.getElementById('giftText').textContent = studio.giftText || 'Антидождь в подарок при онлайн-записи';

    const footerAddr = document.getElementById('footerAddress');
    footerAddr.textContent = [studio.city, studio.address].filter(Boolean).join(' • ');

    const footerPhone = document.getElementById('footerPhone');
    if (studio.phone) {
      footerPhone.textContent = studio.phone;
      footerPhone.href = `tel:${studio.phone.replace(/[^\d+]/g, '')}`;
    } else {
      footerPhone.style.display = 'none';
    }

    const ribbon = document.getElementById('demoRibbon');
    if (studio.isDemoBanner) {
      ribbon.classList.remove('hidden');
      document.getElementById('demoStudioLabel').textContent = studio.name;
    } else {
      ribbon.classList.add('hidden');
    }
  }

  function renderCarClasses() {
    const container = document.getElementById('carGrid');
    container.innerHTML = carClasses.map(c => `
      <button type="button" class="car-card ${state.carClassId === c.id ? 'active' : ''}" data-car="${c.id}">
        <div class="car-svg">${c.svg}</div>
        <div class="car-name">${c.label}</div>
        <div class="car-examples">${c.examples}</div>
      </button>
    `).join('');

    container.querySelectorAll('.car-card').forEach(btn => {
      btn.addEventListener('click', () => {
        state.carClassId = btn.dataset.car;
        haptic('select');
        renderAll();
      });
    });
  }

  function isBundleActive(bundle) {
    if (bundle.serviceIds.length !== state.selectedIds.size) return false;
    return bundle.serviceIds.every(id => state.selectedIds.has(id));
  }

  function renderBundles() {
    const container = document.getElementById('bundlesRow');
    container.innerHTML = bundles.map(b => {
      let raw = 0;
      b.serviceIds.forEach(id => {
        const svc = services.find(s => s.id === id);
        if (svc) raw += getServicePrice(svc);
      });
      const disc = studio.bundleDiscountPct || 10;
      const finalP = roundNice(raw * (1 - disc / 100), studio.currency);
      const active = isBundleActive(b);

      return `
        <button type="button" class="bundle-card ${active ? 'active' : ''}" data-bundle="${b.id}">
          <div>
            <span class="bundle-tag">${b.tag}</span>
            <div class="bundle-name" style="margin-top:8px;">${b.name}</div>
            <div class="bundle-desc" style="margin-top:4px;">${b.desc}</div>
          </div>
          <div class="bundle-price">
            ${formatMoney(finalP, studio.currency)}
            <s>${formatMoney(raw, studio.currency)}</s>
          </div>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.bundle-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = bundles.find(x => x.id === btn.dataset.bundle);
        if (!b) return;
        state.selectedIds = new Set(b.serviceIds);
        haptic('impact');
        renderAll();
      });
    });
  }

  function renderServices() {
    const container = document.getElementById('servicesList');
    container.innerHTML = services.map(s => {
      const selected = state.selectedIds.has(s.id);
      const price = getServicePrice(s);
      return `
        <div class="service-item ${selected ? 'selected' : ''}" data-svc="${s.id}" role="checkbox" aria-checked="${selected}" tabindex="0">
          <div class="service-left">
            <div class="check-box">
              ${selected ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
            </div>
            <div>
              <div class="service-title-row">
                <span class="service-name">${s.name}</span>
                ${s.badge ? `<span class="service-badge">${s.badge}</span>` : ''}
              </div>
              <div class="service-desc">${s.desc}</div>
            </div>
          </div>
          <div class="service-right">
            <div class="service-price">${formatMoney(price, studio.currency)}</div>
            <div class="service-time">~ ${formatDuration(s.hours)}</div>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.service-item').forEach(el => {
      const toggle = () => {
        const id = el.dataset.svc;
        if (state.selectedIds.has(id)) state.selectedIds.delete(id);
        else state.selectedIds.add(id);
        haptic('select');
        renderAll();
      };
      el.addEventListener('click', toggle);
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  function renderSummary() {
    const { picked, rawTotal, discountPct, finalTotal, totalHours } = calcTotals();
    const labelEl = document.getElementById('summaryLabel');
    const totalEl = document.getElementById('summaryTotal');
    const bookBtn = document.getElementById('openBookingBtn');

    if (picked.length === 0) {
      labelEl.innerHTML = 'Выберите хотя бы 1 услугу';
      totalEl.innerHTML = formatMoney(0, studio.currency);
      bookBtn.disabled = true;
      return;
    }

    bookBtn.disabled = false;
    labelEl.innerHTML = `
      <span>${picked.length} усл. • ~ ${formatDuration(totalHours)}</span>
      ${discountPct > 0 ? `<span class="discount-pill">−${discountPct}% за комплекс</span>` : ''}
    `;

    totalEl.innerHTML = `
      <span>${formatMoney(finalTotal, studio.currency)}</span>
      ${discountPct > 0 ? `<span class="summary-old">${formatMoney(rawTotal, studio.currency)}</span>` : ''}
    `;
  }

  function renderAll() {
    renderCarClasses();
    renderBundles();
    renderServices();
    renderSummary();
  }

  // --- Booking Modal Logic ---
  const modalBackdrop = document.getElementById('bookingModal');
  const formView = document.getElementById('bookingFormView');
  const successView = document.getElementById('bookingSuccessView');

  function buildOrderMessage(clientName, clientPhone, preferredDate) {
    const car = getCarClass();
    const { picked, discountPct, finalTotal, totalHours } = calcTotals();
    const lines = [
      `🚗 Новая заявка — ${studio.name}`,
      ``,
      `Класс авто: ${car.label}`,
      state.carModel.trim() ? `Автомобиль: ${state.carModel.trim()}` : null,
      ``,
      `Выбранные услуги:`,
      ...picked.map(s => `• ${s.name} — ${formatMoney(s.price, studio.currency)}`),
      ``,
      discountPct > 0 ? `Скидка за комплекс: -${discountPct}%` : null,
      `Итого расчёт: ${formatMoney(finalTotal, studio.currency)} (~${formatDuration(totalHours)})`,
      `Бонус: ${studio.giftText}`,
      ``,
      `Имя: ${clientName}`,
      `Телефон: ${clientPhone}`,
      preferredDate ? `Удобная дата: ${preferredDate}` : null
    ];
    return lines.filter(l => l !== null).join('\n');
  }

  function openModal() {
    const { picked, discountPct, finalTotal, totalHours } = calcTotals();
    if (picked.length === 0) return;

    const car = getCarClass();
    const preview = document.getElementById('orderPreview');
    preview.innerHTML = `
      <div class="order-preview-row">
        <span>Автомобиль</span>
        <strong>${car.label}${state.carModel.trim() ? ` (${state.carModel.trim()})` : ''}</strong>
      </div>
      ${picked.map(s => `
        <div class="order-preview-row">
          <span>${s.name}</span>
          <strong>${formatMoney(s.price, studio.currency)}</strong>
        </div>
      `).join('')}
      ${discountPct > 0 ? `
        <div class="order-preview-row" style="color:#4ade80;">
          <span>Скидка за комплекс</span>
          <strong style="color:#4ade80;">−${discountPct}%</strong>
        </div>
      ` : ''}
      <div class="order-preview-total">
        <span>Итого (~${formatDuration(totalHours)})</span>
        <span>${formatMoney(finalTotal, studio.currency)}</span>
      </div>
    `;

    formView.style.display = 'block';
    successView.style.display = 'none';
    modalBackdrop.classList.add('open');
    haptic('impact');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
  }

  document.getElementById('openBookingBtn').addEventListener('click', openModal);
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('closeSuccessBtn').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.getElementById('carModelInput').addEventListener('input', e => {
    state.carModel = e.target.value;
  });

  document.getElementById('bookingForm').addEventListener('submit', async function (e) {
    e.preventDefault();
    const name = document.getElementById('clientName').value.trim();
    const phone = document.getElementById('clientPhone').value.trim();
    const date = document.getElementById('clientDate').value.trim();
    if (!name || !phone) return;

    const msg = buildOrderMessage(name, phone, date);
    const submitBtn = document.getElementById('submitLeadBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправляем...';

    // 1. If Telegram Bot API credentials configured, send directly to studio chat
    if (studio.botToken && studio.chatId) {
      try {
        await fetch(`https://api.telegram.org/bot${studio.botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: studio.chatId, text: msg })
        });
      } catch (err) {
        console.warn('Bot API send failed:', err);
      }
    }

    // 2. If inside Telegram Mini App, also allow sendData if launched via KeyboardButton
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && typeof tg.sendData === 'function' && tg.initDataUnsafe && tg.initDataUnsafe.query_id) {
        // Optional Mini App hook
      }
    } catch (_) {}

    // Show success screen with direct WhatsApp / Telegram one-tap buttons
    document.getElementById('leadMsgPreview').textContent = msg;

    const waBtn = document.getElementById('sendWaBtn');
    const tgBtn = document.getElementById('sendTgBtn');

    if (studio.whatsapp) {
      waBtn.style.display = 'block';
      waBtn.href = `https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(msg)}`;
    } else {
      waBtn.style.display = 'none';
    }

    if (studio.telegram) {
      tgBtn.style.display = 'block';
      tgBtn.href = `https://t.me/${studio.telegram}?text=${encodeURIComponent(msg)}`;
    } else {
      tgBtn.style.display = 'none';
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'Зафиксировать расчёт и бонус';
    formView.style.display = 'none';
    successView.style.display = 'block';
    haptic('impact');
  });

  // --- Initial Render ---
  renderHeader();
  renderAll();
})();
