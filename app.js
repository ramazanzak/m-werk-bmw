const CHASSIS_INFO = {
  G82: 'Кузов G82 · BMW M4 Competition · S58 3.0L',
  G30: 'Кузов G30 · BMW 540i xDrive · B58 3.0L',
  F30: 'Кузов F30 · BMW 335i / 340i · N55 / B58',
  G05: 'Кузов G05 · BMW X5 M50i · N63 4.4L V8',
};

const HOTSPOT_DATA = {
  brakes: {
    code: 'OEM 34 11 2 284 901',
    title: 'Тормозная система M Carbon',
    desc: 'Карбон-керамические диски 400 мм и 6-поршневые суппорты для трека и города.',
    price: 'от 42 800 ₽',
  },
  engine: {
    code: 'OEM 11 65 8 091 472',
    title: 'Двигатель и турбонаддув',
    desc: 'Турбокомпрессоры TwinPower, интеркулеры, свечи и комплекты ТО для моторов S58 и B58.',
    price: 'от 18 500 ₽',
  },
  wheels: {
    code: 'OEM 36 11 8 093 838',
    title: 'Кованые диски и подвеска',
    desc: 'Лёгкие кованые диски 826M и адаптивные стойки M Adaptive с завода BMW AG.',
    price: 'от 54 000 ₽',
  },
  exhaust: {
    code: 'OEM 18 30 8 092 310',
    title: 'Выхлоп и карбон кузова',
    desc: 'Титановые банки M Performance, заслонки выхлопа и сплиттеры из сухого карбона.',
    price: 'от 36 900 ₽',
  },
};

const PARTS = [
  {
    id: 'brk-1',
    oem: '34 11 8 092 114',
    name: 'Тормозной комплект M Carbon Ceramic (передняя ось)',
    brand: 'BMW Genuine / Brembo',
    category: 'brakes',
    chassis: ['G82', 'G30'],
    stock: 4,
    price: 246000,
  },
  {
    id: 'brk-2',
    oem: '34 11 6 889 585',
    name: 'Передние тормозные колодки M Sport (состав без пыли)',
    brand: 'BMW Genuine',
    category: 'brakes',
    chassis: ['G30', 'F30', 'G05'],
    stock: 14,
    price: 19400,
  },
  {
    id: 'brk-3',
    oem: '34 21 8 091 600',
    name: 'Перфорированный тормозной диск 380×28 мм (задний)',
    brand: 'Zimmermann Sport',
    category: 'brakes',
    chassis: ['G82', 'F30'],
    stock: 8,
    price: 42800,
  },
  {
    id: 'whl-1',
    oem: '36 11 8 093 838',
    name: 'Кованый диск M Double-Spoke 826M 20×10.5J',
    brand: 'BMW M Performance',
    category: 'wheels',
    chassis: ['G82'],
    stock: 6,
    price: 118400,
  },
  {
    id: 'whl-2',
    oem: '31 31 6 879 211',
    name: 'Адаптивная передняя стойка EDC M Suspension',
    brand: 'Sachs / BMW OEM',
    category: 'wheels',
    chassis: ['G30', 'F30'],
    stock: 5,
    price: 54000,
  },
  {
    id: 'whl-3',
    oem: '37 10 6 892 404',
    name: 'Пневмобаллон задней подвески (правый / левый)',
    brand: 'BMW Genuine',
    category: 'wheels',
    chassis: ['G05'],
    stock: 7,
    price: 68500,
  },
  {
    id: 'eng-1',
    oem: '11 65 8 091 472',
    name: 'Турбокомпрессор M TwinPower S58 (с актуатором)',
    brand: 'BMW AG',
    category: 'engine',
    chassis: ['G82'],
    stock: 2,
    price: 189900,
  },
  {
    id: 'eng-2',
    oem: '12 12 0 047 555',
    name: 'Комплект иридиевых свечей зажигания B58 / S58 (6 шт.)',
    brand: 'NGK Laser Iridium OEM',
    category: 'engine',
    chassis: ['G82', 'G30', 'F30'],
    stock: 22,
    price: 18500,
  },
  {
    id: 'eng-3',
    oem: '11 42 8 583 898',
    name: 'Масляный фильтр с прокладками теплообменника',
    brand: 'Mann-Filter OEM',
    category: 'engine',
    chassis: ['G30', 'F30', 'G05'],
    stock: 36,
    price: 3900,
  },
  {
    id: 'exh-1',
    oem: '18 30 8 092 310',
    name: 'Титановая задняя банка глушителя M Performance',
    brand: 'Akrapovič / BMW M',
    category: 'exhaust',
    chassis: ['G82'],
    stock: 2,
    price: 294000,
  },
  {
    id: 'exh-2',
    oem: '51 19 2 455 832',
    name: 'Передний сплиттер из сухого карбона M Performance',
    brand: 'BMW M Performance',
    category: 'exhaust',
    chassis: ['G82', 'G30'],
    stock: 3,
    price: 86500,
  },
  {
    id: 'exh-3',
    oem: '51 11 8 070 541',
    name: 'Решётка радиатора M Shadowline (чёрный глянец)',
    brand: 'BMW Genuine',
    category: 'exhaust',
    chassis: ['G30', 'F30', 'G05'],
    stock: 9,
    price: 36900,
  },
];

const state = {
  chassis: 'ALL',
  category: 'ALL',
  search: '',
  cart: [],
};

const formatRub = (n) => `${new Intl.NumberFormat('ru-RU').format(n)} ₽`;

const els = {
  heroStage: document.getElementById('heroStage'),
  heroMedia: document.getElementById('heroMedia'),
  heroChassisLabel: document.getElementById('heroChassisLabel'),
  heroChassisPills: document.getElementById('heroChassisPills'),
  hotspots: document.getElementById('hotspots'),
  inspectorCode: document.getElementById('inspectorCode'),
  inspectorTitle: document.getElementById('inspectorTitle'),
  inspectorDesc: document.getElementById('inspectorDesc'),
  inspectorPrice: document.getElementById('inspectorPrice'),
  inspectorFilterBtn: document.getElementById('inspectorFilterBtn'),
  globalSearch: document.getElementById('globalSearch'),
  catalogBody: document.getElementById('catalogBody'),
  catalogCounter: document.getElementById('catalogCounter'),
  catalogEmpty: document.getElementById('catalogEmpty'),
  cartToggle: document.getElementById('cartToggle'),
  cartCount: document.getElementById('cartCount'),
  cartDrawer: document.getElementById('cartDrawer'),
  drawerBackdrop: document.getElementById('drawerBackdrop'),
  cartClose: document.getElementById('cartClose'),
  cartItems: document.getElementById('cartItems'),
  cartTotal: document.getElementById('cartTotal'),
  checkoutBtn: document.getElementById('checkoutBtn'),
  checkoutMsg: document.getElementById('checkoutMsg'),
};

let activeHotspot = 'brakes';

function setHotspot(key) {
  activeHotspot = key;
  const info = HOTSPOT_DATA[key];
  if (!info) return;

  els.hotspots.querySelectorAll('.hotspot').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.part === key);
  });

  els.inspectorCode.textContent = info.code;
  els.inspectorTitle.textContent = info.title;
  els.inspectorDesc.textContent = info.desc;
  els.inspectorPrice.textContent = info.price;
}

function setChassisFilter(chassis) {
  state.chassis = chassis;
  document.querySelectorAll('[data-chassis-filter]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.chassisFilter === chassis);
  });
  renderCatalog();
}

function setCategoryFilter(category) {
  state.category = category;
  document.querySelectorAll('[data-cat-filter]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.catFilter === category);
  });
  renderCatalog();
}

function renderCatalog() {
  const q = state.search.trim().toLowerCase();
  const filtered = PARTS.filter((item) => {
    const matchChassis = state.chassis === 'ALL' || item.chassis.includes(state.chassis);
    const matchCat = state.category === 'ALL' || item.category === state.category;
    const matchSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.oem.toLowerCase().replace(/\s+/g, '').includes(q.replace(/\s+/g, '')) ||
      item.brand.toLowerCase().includes(q);
    return matchChassis && matchCat && matchSearch;
  });

  els.catalogCounter.textContent = `${filtered.length} позиций`;
  els.catalogEmpty.hidden = filtered.length > 0;

  els.catalogBody.innerHTML = filtered
    .map(
      (item) => `
      <tr>
        <td class="mono-code">${item.oem}</td>
        <td>
          <div class="part-cell-name">${item.name}</div>
          <div class="part-cell-brand">${item.brand}</div>
        </td>
        <td>
          <div class="compat-list">
            ${item.chassis.map((c) => `<span class="compat-tag">${c}</span>`).join('')}
          </div>
        </td>
        <td><span class="stock-dot">${item.stock} шт.</span></td>
        <td class="num-col">${formatRub(item.price)}</td>
        <td class="action-col">
          <button class="btn btn-secondary btn-sm add-cart-btn" type="button" data-id="${item.id}">
            В корзину
          </button>
        </td>
      </tr>
    `
    )
    .join('');
}

function addToCart(id) {
  const part = PARTS.find((p) => p.id === id);
  if (!part) return;
  const existing = state.cart.find((c) => c.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...part, qty: 1 });
  }
  els.checkoutMsg.hidden = true;
  renderCart();
}

function updateQty(id, delta) {
  const idx = state.cart.findIndex((c) => c.id === id);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  renderCart();
}

function renderCart() {
  const totalCount = state.cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = state.cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  els.cartCount.textContent = totalCount;
  els.cartCount.hidden = totalCount === 0;
  els.cartTotal.textContent = formatRub(totalPrice);
  els.checkoutBtn.disabled = state.cart.length === 0;

  if (state.cart.length === 0) {
    els.cartItems.innerHTML = `<div class="cart-empty">Корзина пока пуста. Выберите детали на машине или в каталоге.</div>`;
    return;
  }

  els.cartItems.innerHTML = state.cart
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-item-top">
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-oem">OEM ${item.oem}</div>
          </div>
        </div>
        <div class="cart-item-bottom">
          <div class="qty-control">
            <button class="qty-btn" type="button" data-qty="${item.id}" data-delta="-1" aria-label="Уменьшить">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" type="button" data-qty="${item.id}" data-delta="1" aria-label="Увеличить">+</button>
          </div>
          <span class="price">${formatRub(item.price * item.qty)}</span>
        </div>
      </div>
    `
    )
    .join('');
}

function toggleCart(open) {
  els.cartDrawer.hidden = !open;
  els.drawerBackdrop.hidden = !open;
}

/* Subtle 3D Studio Camera Depth on Hero & Part Cards */
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  const heroSection = document.querySelector('.hero');
  heroSection.addEventListener('pointermove', (e) => {
    const rect = heroSection.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    els.heroMedia.style.transform = `rotateY(${nx * 2.2}deg) rotateX(${-ny * 1.4}deg) scale(1.02)`;
  });
  heroSection.addEventListener('pointerleave', () => {
    els.heroMedia.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
  });

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
    });
  });
}

/* Events */
els.hotspots.addEventListener('click', (e) => {
  const btn = e.target.closest('.hotspot');
  if (!btn) return;
  setHotspot(btn.dataset.part);
});

els.inspectorFilterBtn.addEventListener('click', () => {
  setCategoryFilter(activeHotspot);
  document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
});

els.heroChassisPills.addEventListener('click', (e) => {
  const pill = e.target.closest('.chassis-pill');
  if (!pill) return;
  const ch = pill.dataset.chassis;
  els.heroChassisPills.querySelectorAll('.chassis-pill').forEach((p) => {
    p.classList.toggle('is-active', p === pill);
  });
  els.heroChassisLabel.textContent = CHASSIS_INFO[ch];
  setChassisFilter(ch);
});

document.querySelectorAll('[data-chassis-filter]').forEach((btn) => {
  btn.addEventListener('click', () => setChassisFilter(btn.dataset.chassisFilter));
});

document.querySelectorAll('[data-cat-filter]').forEach((btn) => {
  btn.addEventListener('click', () => setCategoryFilter(btn.dataset.catFilter));
});

els.globalSearch.addEventListener('input', (e) => {
  state.search = e.target.value;
  renderCatalog();
  if (state.search.trim().length > 1) {
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
});

document.addEventListener('click', (e) => {
  const addBtn = e.target.closest('.add-cart-btn, .add-featured');
  if (addBtn) {
    addToCart(addBtn.dataset.id);
    const original = addBtn.textContent;
    addBtn.textContent = 'Добавлено';
    setTimeout(() => {
      addBtn.textContent = original;
    }, 900);
  }

  const qtyBtn = e.target.closest('[data-qty]');
  if (qtyBtn) {
    updateQty(qtyBtn.dataset.qty, Number(qtyBtn.dataset.delta));
  }
});

els.cartToggle.addEventListener('click', () => toggleCart(true));
els.cartClose.addEventListener('click', () => toggleCart(false));
els.drawerBackdrop.addEventListener('click', () => toggleCart(false));

els.checkoutBtn.addEventListener('click', () => {
  const orderId = Math.floor(1040 + Math.random() * 8900);
  state.cart = [];
  renderCart();
  els.checkoutMsg.textContent = `Заказ #MW-${orderId} оформлен. Менеджер свяжется для подтверждения OEM-совместимости.`;
  els.checkoutMsg.hidden = false;
});

setHotspot('brakes');
renderCatalog();
renderCart();
