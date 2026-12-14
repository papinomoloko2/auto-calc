(function () {
  'use strict';

  const cfg = Object.assign(
    { defaultCurrency: 'RUB', kztRate: 5.5, bundleDiscountPct: 10, botToken: '', chatId: '' },
    window.CALC_CONFIG || {}
  );
  const services = window.DEFAULT_SERVICES || [];
  const categories = window.SERVICE_CATEGORIES || [];
  const carClasses = window.CAR_CLASSES || [];
  const bundles = window.BUNDLES || [];

  // Optional URL currency override (?currency=KZT)
  const params = new URLSearchParams(window.location.search);
  const initialCur = (params.get('currency') || cfg.defaultCurrency).toUpperCase() === 'KZT' ? 'KZT' : 'RUB';

  const state = {
    currency: initialCur,
    carClassId: 'crossover',
    carModel: '',
    activeCategory: 'all',
    selectedIds: new Set(['polish', 'ceramic']),
    lastMessage: ''
  };

  // Telegram Mini App init (if opened inside Telegram)
  try {
    const tg = window.Telegram && window.Telegram.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
    }
  } catch (_) {}

  function haptic(type) {
    try {
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.HapticFeedback) {
        if (type === 'select') tg.HapticFeedback.selectionChanged();
        else tg.HapticFeedback.impactOccurred('light');
      }
    } catch (_) {}
  }

  function roundNice(val) {
    const step = state.currency === 'KZT' ? 1000 : 500;
    return Math.round(val / step) * step;
  }

  function formatMoney(val) {
    const sym = state.currency === 'KZT' ? '₸' : '₽';
    return `${val.toLocaleString('ru-RU')} ${sym}`;
  }

  function formatDuration(hours) {
    if (hours <= 0) return '—';
    if (hours <= 8) return `~${hours} ч`;
    const days = Math.ceil(hours / 10);
    if (days === 1) return '~1 день';
    if (days >= 2 && days <= 4) return `~${days} дня`;
    return `~${days} дней`;
  }

  function getCarClass() {
    return carClasses.find(c => c.id === state.carClassId) || carClasses[0];
  }

  function getServicePrice(service) {
    const car = getCarClass();
    const rate = state.currency === 'KZT' ? cfg.kztRate : 1;
    return roundNice(service.basePrice * rate * car.multiplier);
  }

  function calcTotals() {
    let rawTotal = 0;
    let totalHours = 0;
    const picked = [];

    services.forEach(s => {
      if (state.selectedIds.has(s.id)) {
        const price = getServicePrice(s);
        rawTotal += price;
        totalHours += s.hours;
        picked.push({ ...s, price });
      }
    });

    const discountPct = picked.length >= 2 ? cfg.bundleDiscountPct : 0;
    const discountAmount = discountPct > 0 ? roundNice(rawTotal * (discountPct / 100)) : 0;
    const finalTotal = Math.max(0, rawTotal - discountAmount);

    return { picked, rawTotal, discountPct, discountAmount, finalTotal, totalHours };
  }

  // --- Render Currency Switch ---
  function renderCurrencySwitch() {
    document.querySelectorAll('.currency-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.cur === state.currency);
    });
  }

  document.querySelectorAll('.currency-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.currency = btn.dataset.cur;
      haptic('select');
      renderAll();
    });
  });

  // --- Render Car Classes ---
  function renderCarClasses() {
    const grid = document.getElementById('carGrid');
    grid.innerHTML = carClasses.map(c => `
      <button type="button" class="car-card ${state.carClassId === c.id ? 'active' : ''}" data-car="${c.id}">
        <div class="car-svg">${c.svg}</div>
        <div class="car-name">${c.label}</div>
        <div class="car-examples">${c.examples}</div>
      </button>
    `).join('');

    grid.querySelectorAll('.car-card').forEach(btn => {
      btn.addEventListener('click', () => {
        state.carClassId = btn.dataset.car;
        haptic('select');
        renderAll();
      });
    });
  }

  // --- Render Bundles ---
  function isBundleActive(bundle) {
    if (bundle.serviceIds.length !== state.selectedIds.size) return false;
    return bundle.serviceIds.every(id => state.selectedIds.has(id));
  }

  function renderBundles() {
    const row = document.getElementById('bundlesRow');
    row.innerHTML = bundles.map(b => {
      let raw = 0;
      b.serviceIds.forEach(id => {
        const svc = services.find(s => s.id === id);
        if (svc) raw += getServicePrice(svc);
      });
      const finalP = roundNice(raw * (1 - cfg.bundleDiscountPct / 100));
      const active = isBundleActive(b);

      return `
        <button type="button" class="bundle-card ${active ? 'active' : ''}" data-bundle="${b.id}">
          <div>
            <span class="bundle-tag">${b.tag}</span>
            <div class="bundle-name">${b.name}</div>
            <div class="bundle-desc">${b.desc}</div>
          </div>
          <div class="bundle-price">
            ${formatMoney(finalP)}
            <s>${formatMoney(raw)}</s>
          </div>
        </button>
      `;
    }).join('');

    row.querySelectorAll('.bundle-card').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = bundles.find(x => x.id === btn.dataset.bundle);
        if (!b) return;
        state.selectedIds = new Set(b.serviceIds);
        haptic('impact');
        renderAll();
      });
    });
  }

  // --- Render Category Tabs ---
  function renderCategoryTabs() {
    const box = document.getElementById('categoryTabs');
    box.innerHTML = categories.map(cat => `
      <button type="button" class="cat-tab ${state.activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
        ${cat.label}
      </button>
    `).join('');

    box.querySelectorAll('.cat-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeCategory = btn.dataset.cat;
        haptic('select');
        renderCategoryTabs();
        renderServices();
      });
    });
  }

  // --- Render Services ---
  function renderServices() {
    const list = document.getElementById('servicesList');
    const filtered = state.activeCategory === 'all'
      ? services
      : services.filter(s => s.category === state.activeCategory);

    list.innerHTML = filtered.map(s => {
      const selected = state.selectedIds.has(s.id);
      const price = getServicePrice(s);
      return `
        <div class="service-item ${selected ? 'selected' : ''}" data-svc="${s.id}" role="checkbox" aria-checked="${selected}" tabindex="0">
          <div class="service-left">
            <div class="check-box">
              ${selected ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>' : ''}
            </div>
            <div>
              <div class="service-title-row">
                <span class="service-name">${s.name}</span>
                ${s.tag ? `<span class="service-tag">${s.tag}</span>` : ''}
              </div>
              <div class="service-desc">${s.desc}</div>
            </div>
          </div>
          <div class="service-right">
            <div class="service-price">${formatMoney(price)}</div>
            <div class="service-time">${formatDuration(s.hours)}</div>
          </div>
        </div>
      `;
    }).join('');

    list.querySelectorAll('.service-item').forEach(el => {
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

  // --- Render Desktop Sidebar + Mobile Bar ---
  function renderSummary() {
    const car = getCarClass();
    const { picked, rawTotal, discountPct, discountAmount, finalTotal, totalHours } = calcTotals();

    // Desktop sidebar
    document.getElementById('sidebarCarPill').textContent = car.label;
    const receiptList = document.getElementById('receiptList');
    const discRow = document.getElementById('receiptDiscount');
    const oldEl = document.getElementById('sidebarOldTotal');
    const totalEl = document.getElementById('sidebarTotal');
    const timeEl = document.getElementById('sidebarTime');
    const desktopBtn = document.getElementById('desktopBookBtn');

    if (picked.length === 0) {
      receiptList.innerHTML = '<div class="receipt-empty">Выберите одну или несколько услуг слева, чтобы увидеть расчёт.</div>';
      discRow.style.display = 'none';
      oldEl.style.display = 'none';
      totalEl.textContent = formatMoney(0);
      timeEl.textContent = 'Ориентировочный срок: —';
      desktopBtn.disabled = true;
    } else {
      receiptList.innerHTML = picked.map(s => `
        <div class="receipt-row">
          <span class="receipt-row-name">${s.name}</span>
          <span class="receipt-row-price">${formatMoney(s.price)}</span>
        </div>
      `).join('');

      if (discountPct > 0) {
        discRow.style.display = 'flex';
        document.getElementById('receiptDiscountVal').textContent = `−${formatMoney(discountAmount)}`;
        oldEl.style.display = 'inline';
        oldEl.textContent = formatMoney(rawTotal);
      } else {
        discRow.style.display = 'none';
        oldEl.style.display = 'none';
      }

      totalEl.textContent = formatMoney(finalTotal);
      timeEl.textContent = `Ориентировочный срок: ${formatDuration(totalHours)}`;
      desktopBtn.disabled = false;
    }

    // Mobile bar
    const mobileLabel = document.getElementById('mobileLabel');
    const mobileTotal = document.getElementById('mobileTotal');
    const mobileBtn = document.getElementById('mobileBookBtn');

    if (picked.length === 0) {
      mobileLabel.innerHTML = 'Выберите услуги';
      mobileTotal.innerHTML = formatMoney(0);
      mobileBtn.disabled = true;
    } else {
      mobileBtn.disabled = false;
      mobileLabel.innerHTML = `
        <span>${picked.length} усл. • ${formatDuration(totalHours)}</span>
        ${discountPct > 0 ? `<span class="discount-chip">−${discountPct}%</span>` : ''}
      `;
      mobileTotal.innerHTML = `
        <span>${formatMoney(finalTotal)}</span>
        ${discountPct > 0 ? `<span class="receipt-old-val" style="margin:0;">${formatMoney(rawTotal)}</span>` : ''}
      `;
    }
  }

  function renderAll() {
    renderCurrencySwitch();
    renderCarClasses();
    renderBundles();
    renderCategoryTabs();
    renderServices();
    renderSummary();
  }

  // --- Booking Modal ---
  const modalBackdrop = document.getElementById('bookingModal');
  const formView = document.getElementById('bookingFormView');
  const successView = document.getElementById('bookingSuccessView');

  function buildOrderMessage(clientName, clientPhone, preferredDate) {
    const car = getCarClass();
    const { picked, discountPct, finalTotal, totalHours } = calcTotals();
    const lines = [
      'Новая заявка из калькулятора',
      '',
      `Класс авто: ${car.label}`,
      state.carModel.trim() ? `Автомобиль: ${state.carModel.trim()}` : null,
      '',
      'Выбранные услуги:',
      ...picked.map(s => `— ${s.name} (${formatMoney(s.price)})`),
      '',
      discountPct > 0 ? `Скидка за комплекс: −${discountPct}%` : null,
      `Итого расчёт: ${formatMoney(finalTotal)} (${formatDuration(totalHours)})`,
      '',
      `Клиент: ${clientName}`,
      `Контакт: ${clientPhone}`,
      preferredDate ? `Удобный день: ${preferredDate}` : null
    ];
    return lines.filter(l => l !== null).join('\n');
  }

  function openModal() {
    const { picked, discountPct, finalTotal, totalHours } = calcTotals();
    if (picked.length === 0) return;

    const car = getCarClass();
    document.getElementById('modalSummary').innerHTML = `
      <div class="modal-summary-row">
        <span>Автомобиль</span>
        <strong>${car.label}${state.carModel.trim() ? ` (${state.carModel.trim()})` : ''}</strong>
      </div>
      ${picked.map(s => `
        <div class="modal-summary-row">
          <span>${s.name}</span>
          <strong>${formatMoney(s.price)}</strong>
        </div>
      `).join('')}
      ${discountPct > 0 ? `
        <div class="modal-summary-row" style="color:var(--green);">
          <span>Скидка за комплекс</span>
          <strong style="color:var(--green);">−${discountPct}%</strong>
        </div>
      ` : ''}
      <div class="modal-summary-total">
        <span>Итого (${formatDuration(totalHours)})</span>
        <span>${formatMoney(finalTotal)}</span>
      </div>
    `;

    formView.style.display = 'block';
    successView.style.display = 'none';
    document.getElementById('copiedBadge').classList.remove('show');
    modalBackdrop.classList.add('open');
    haptic('impact');
  }

  function closeModal() {
    modalBackdrop.classList.remove('open');
  }

  document.getElementById('desktopBookBtn').addEventListener('click', openModal);
  document.getElementById('mobileBookBtn').addEventListener('click', openModal);
  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  document.getElementById('closeSuccessXBtn').addEventListener('click', closeModal);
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
    state.lastMessage = msg;

    const btn = document.getElementById('submitLeadBtn');
    btn.disabled = true;
    btn.textContent = 'Формируем...';

    // Live Telegram Bot API hook (active when configured for a paying studio)
    if (cfg.botToken && cfg.chatId) {
      try {
        await fetch(`https://api.telegram.org/bot${cfg.botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: cfg.chatId, text: msg })
        });
      } catch (_) {}
    }

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('tgTimeNow').textContent = `${hh}:${mm}`;
    document.getElementById('tgBubbleText').textContent = msg;

    btn.disabled = false;
    btn.textContent = 'Отправить расчёт';
    formView.style.display = 'none';
    successView.style.display = 'block';
    haptic('impact');
  });

  document.getElementById('copyLeadBtn').addEventListener('click', () => {
    if (!state.lastMessage) return;
    navigator.clipboard.writeText(state.lastMessage);
    const badge = document.getElementById('copiedBadge');
    badge.classList.add('show');
    setTimeout(() => badge.classList.remove('show'), 2000);
  });

  // Initial render
  renderAll();
})();
