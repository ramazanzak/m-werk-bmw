(function () {
  const CATEGORIES = [
    { id: 'all', name: 'Все узлы' },
    { id: 'brakes', name: 'Тормоза' },
    { id: 'wheels', name: 'Диски и подвеска' },
    { id: 'engine', name: 'Турбо и ДВС' },
    { id: 'exhaust', name: 'Выхлоп и карбон' },
  ];

  const CHASSIS = [
    { id: 'ALL', name: 'Все кузова' },
    { id: 'G82', name: 'G82 M4' },
    { id: 'G30', name: 'G30 5 Series' },
    { id: 'F30', name: 'F30 3 Series' },
    { id: 'G05', name: 'G05 X5' },
  ];

  const PRODUCTS = [
    {
      id: 'brk-1',
      cat: 'brakes',
      oem: '34 11 8 092 114',
      name: 'Тормозной комплект M Carbon Ceramic',
      note: 'Диски 400×38 мм + 6-поршневые суппорты Satin Bronze',
      fits: ['G82', 'G30'],
      price: 246000,
      status: 'in',
      img: 'assets/part-brakes.jpg',
    },
    {
      id: 'whl-1',
      cat: 'wheels',
      oem: '36 11 8 093 838',
      name: 'Кованый диск M Double-Spoke 826M',
      note: '20×10.5J ET20 · Satin Gunmetal, облегчённая ковка',
      fits: ['G82'],
      price: 118400,
      status: 'in',
      img: 'assets/part-wheel.jpg',
    },
    {
      id: 'eng-1',
      cat: 'engine',
      oem: '11 65 8 091 472',
      name: 'Турбокомпрессор M TwinPower S58',
      note: 'Twin-Scroll турбина BMW AG в сборе с актуатором',
      fits: ['G82'],
      price: 189900,
      status: 'in',
      img: 'assets/part-turbo.jpg',
    },
    {
      id: 'exh-1',
      cat: 'exhaust',
      oem: '18 30 8 092 310',
      name: 'Титановый выхлоп M Performance',
      note: 'Задняя банка из титана с насадками из сухого карбона',
      fits: ['G82'],
      price: 294000,
      status: 'order',
      img: 'assets/part-exhaust.jpg',
    },
    {
      id: 'whl-2',
      cat: 'wheels',
      oem: '31 31 6 879 211',
      name: 'Комплект койловеров M Adaptive EDC',
      note: 'Регулируемые стойки с бронзовыми опорами пружин',
      fits: ['G82', 'G30', 'F30'],
      price: 134000,
      status: 'in',
      img: 'assets/part-suspension.jpg',
    },
    {
      id: 'brk-2',
      cat: 'brakes',
      oem: '34 11 6 889 585',
      name: 'Колодки M Sport (передняя ось)',
      note: 'Спортивный состав с пониженным образованием пыли',
      fits: ['G30', 'F30', 'G05'],
      price: 19400,
      status: 'in',
      img: 'assets/part-brakes.jpg',
    },
    {
      id: 'brk-3',
      cat: 'brakes',
      oem: '34 21 8 091 600',
      name: 'Перфорированный диск 380×28 мм',
      note: 'Задняя ось, усиленная вентиляция для трека и трассы',
      fits: ['G82', 'F30'],
      price: 42800,
      status: 'in',
      img: 'assets/part-brakes.jpg',
    },
    {
      id: 'eng-2',
      cat: 'engine',
      oem: '12 12 0 047 555',
      name: 'Свечи зажигания S58 / B58 (6 шт.)',
      note: 'Иридиевый комплект NGK Laser Iridium OEM',
      fits: ['G82', 'G30', 'F30'],
      price: 18500,
      status: 'in',
      img: 'assets/part-turbo.jpg',
    },
    {
      id: 'whl-3',
      cat: 'wheels',
      oem: '37 10 6 892 404',
      name: 'Пневмостойка задней оси G05',
      note: 'Оригинал BMW Genuine для адаптивной пневмоподвески',
      fits: ['G05'],
      price: 68500,
      status: 'order',
      img: 'assets/part-suspension.jpg',
    },
    {
      id: 'exh-2',
      cat: 'exhaust',
      oem: '51 19 2 455 832',
      name: 'Карбоновый сплиттер M Performance',
      note: 'Сухой карбон 2×2 с защитным УФ-лаком',
      fits: ['G82', 'G30'],
      price: 86500,
      status: 'in',
      img: 'assets/part-exhaust.jpg',
    },
  ];

  const state = {
    cat: 'all',
    chassis: 'ALL',
    q: '',
    shown: 8,
    cart: [],
    galItem: null,
  };

  const formatRub = (n) => `${new Intl.NumberFormat('ru-RU').format(n)} ₽`;

  const els = {
    cats: document.getElementById('cats'),
    chassisTabs: document.getElementById('chassisTabs'),
    grid: document.getElementById('grid'),
    q: document.getElementById('q'),
    cartToggle: document.getElementById('cartToggle'),
    cartCount: document.getElementById('cartCount'),
    cartDrawer: document.getElementById('cartDrawer'),
    drawerBackdrop: document.getElementById('drawerBackdrop'),
    cartClose: document.getElementById('cartClose'),
    cartItems: document.getElementById('cartItems'),
    cartTotal: document.getElementById('cartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    checkoutMsg: document.getElementById('checkoutMsg'),
    gal: document.getElementById('gal'),
    galName: document.getElementById('galName'),
    galImg: document.getElementById('galImg'),
    galFits: document.getElementById('galFits'),
    galPrice: document.getElementById('galPrice'),
    galAddBtn: document.getElementById('galAddBtn'),
    galX: document.getElementById('galX'),
    vinForm: document.getElementById('vinForm'),
    thumbs: document.getElementById('thumbs'),
    vinOk: document.getElementById('vinOk'),
  };

  function renderTabs() {
    els.cats.innerHTML = CATEGORIES.map(
      (c) => `<button class="cat${c.id === state.cat ? ' on' : ''}" type="button" data-c="${c.id}">${c.name}</button>`
    ).join('');
    els.chassisTabs.innerHTML = CHASSIS.map(
      (ch) => `<button class="cat${ch.id === state.chassis ? ' on' : ''}" type="button" data-ch="${ch.id}">${ch.name}</button>`
    ).join('');
  }

  function renderGrid() {
    const ql = state.q.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.chassis !== 'ALL' && !p.fits.includes(state.chassis)) return false;
      if (!ql) return true;
      return (
        p.name.toLowerCase().includes(ql) ||
        p.note.toLowerCase().includes(ql) ||
        p.oem.replace(/\s+/g, '').includes(ql.replace(/\s+/g, '')) ||
        p.fits.join(' ').toLowerCase().includes(ql)
      );
    });

    if (!list.length) {
      els.grid.innerHTML = `
        <div class="empty frame">
          <b>По запросу ничего не найдено</b>
          <p>Попробуйте сбросить фильтры или отправьте запрос с VIN ниже.</p>
          <button class="btn btn-gold" type="button" id="resetCatalogBtn">Сбросить фильтры</button>
        </div>`;
      return;
    }

    const more = list.length - state.shown;
    els.grid.innerHTML =
      list
        .slice(0, state.shown)
        .map(
          (p) => `
          <article class="card frame">
            <div class="ph" data-open="${p.id}">
              <img loading="lazy" src="${p.img}" alt="${p.name}" />
              <span class="badge ${p.status}">${p.status === 'in' ? 'В наличии' : 'Под заказ'}</span>
              <span class="zoom-hint">3D</span>
            </div>
            <div class="bd">
              <div class="oem">OEM ${p.oem}</div>
              <h3>${p.name}</h3>
              <div class="note">${p.note}</div>
              <div class="fits">${p.fits.join(' · ')}</div>
              <div class="price">${formatRub(p.price)}</div>
              <button class="buy" type="button" data-add="${p.id}">В корзину</button>
            </div>
          </article>
        `
        )
        .join('') +
      (more > 0 ? `<button class="btn btn-gold more" type="button" id="moreBtn">Показать ещё · ${more}</button>` : '');
  }

  function addToCart(id, btnEl) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    const ex = state.cart.find((c) => c.id === id);
    if (ex) ex.qty += 1;
    else state.cart.push({ ...p, qty: 1 });
    els.checkoutMsg.hidden = true;
    renderCart();
    if (btnEl) {
      const old = btnEl.textContent;
      btnEl.textContent = '✓ Добавлено';
      btnEl.classList.add('added');
      setTimeout(() => {
        btnEl.textContent = old;
        btnEl.classList.remove('added');
      }, 900);
    }
  }

  function renderCart() {
    const count = state.cart.reduce((a, i) => a + i.qty, 0);
    const total = state.cart.reduce((a, i) => a + i.price * i.qty, 0);
    els.cartCount.textContent = count;
    els.cartCount.hidden = count === 0;
    els.cartTotal.textContent = formatRub(total);
    els.checkoutBtn.disabled = state.cart.length === 0;

    if (state.cart.length === 0) {
      els.cartItems.innerHTML = '<div class="cart-empty">Корзина пока пуста. Выберите деталь в каталоге.</div>';
      return;
    }

    els.cartItems.innerHTML = state.cart
      .map(
        (item) => `
        <div class="cart-item frame">
          <div>
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-oem">OEM ${item.oem}</div>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button class="qty-btn" type="button" data-qty="${item.id}" data-d="-1">−</button>
              <span class="qty-val">${item.qty}</span>
              <button class="qty-btn" type="button" data-qty="${item.id}" data-d="1">+</button>
            </div>
            <span class="mono gold">${formatRub(item.price * item.qty)}</span>
          </div>
        </div>`
      )
      .join('');
  }

  function openGal(id) {
    const p = PRODUCTS.find((x) => x.id === id);
    if (!p) return;
    state.galItem = p;
    els.galName.textContent = p.name;
    els.galImg.src = p.img;
    els.galImg.alt = p.name;
    els.galFits.textContent = `OEM ${p.oem} · ${p.fits.join(' / ')}`;
    els.galPrice.textContent = formatRub(p.price);
    els.gal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeGal() {
    els.gal.hidden = true;
    document.body.style.overflow = '';
  }

  function toggleCart(open) {
    els.cartDrawer.hidden = !open;
    els.drawerBackdrop.hidden = !open;
  }

  /* Events */
  els.cats.addEventListener('click', (e) => {
    const b = e.target.closest('.cat');
    if (!b) return;
    state.cat = b.dataset.c;
    state.shown = 8;
    renderTabs();
    renderGrid();
  });

  els.chassisTabs.addEventListener('click', (e) => {
    const b = e.target.closest('.cat');
    if (!b) return;
    state.chassis = b.dataset.ch;
    state.shown = 8;
    renderTabs();
    renderGrid();
  });

  els.q.addEventListener('input', (e) => {
    state.q = e.target.value;
    state.shown = 8;
    renderGrid();
  });

  els.grid.addEventListener('click', (e) => {
    if (e.target.closest('#moreBtn')) {
      state.shown += 8;
      renderGrid();
      return;
    }
    if (e.target.closest('#resetCatalogBtn')) {
      state.cat = 'all';
      state.chassis = 'ALL';
      state.q = '';
      els.q.value = '';
      renderTabs();
      renderGrid();
      return;
    }
    const addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      addToCart(addBtn.dataset.add, addBtn);
      return;
    }
    const ph = e.target.closest('[data-open]');
    if (ph) openGal(ph.dataset.open);
  });

  els.galX.addEventListener('click', closeGal);
  els.gal.addEventListener('click', (e) => {
    if (e.target === els.gal) closeGal();
  });
  els.galAddBtn.addEventListener('click', () => {
    if (state.galItem) addToCart(state.galItem.id, els.galAddBtn);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.gal.hidden) closeGal();
  });

  els.cartToggle.addEventListener('click', () => toggleCart(true));
  els.cartClose.addEventListener('click', () => toggleCart(false));
  els.drawerBackdrop.addEventListener('click', () => toggleCart(false));

  els.cartItems.addEventListener('click', (e) => {
    const qBtn = e.target.closest('[data-qty]');
    if (!qBtn) return;
    const idx = state.cart.findIndex((c) => c.id === qBtn.dataset.qty);
    if (idx === -1) return;
    state.cart[idx].qty += Number(qBtn.dataset.d);
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    renderCart();
  });

  els.checkoutBtn.addEventListener('click', () => {
    const id = Math.floor(1040 + Math.random() * 8900);
    state.cart = [];
    renderCart();
    els.checkoutMsg.textContent = `Заказ #MW-${id} сформирован (демо-режим).`;
    els.checkoutMsg.hidden = false;
  });

  /* VIN form & local photo preview */
  els.vinForm.photo.addEventListener('change', () => {
    Array.from(els.vinForm.photo.files)
      .slice(0, 5 - els.thumbs.children.length)
      .forEach((file) => {
        const img = document.createElement('img');
        img.src = URL.createObjectURL(file);
        img.alt = file.name;
        els.thumbs.appendChild(img);
      });
    els.vinForm.photo.value = '';
  });

  els.vinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const model = els.vinForm.model.value.trim() || 'BMW';
    const vin = els.vinForm.vin.value.trim().toUpperCase();
    els.vinOk.textContent = `Заявка по ${model}${vin ? ` (VIN ${vin})` : ''} сохранена (демо-режим).`;
    els.vinOk.hidden = false;
  });

  /* Sliding glass header pill & scroll spy */
  const seg = document.getElementById('seg');
  const ind = document.getElementById('ind');
  const links = seg.querySelectorAll('a');
  const hdr = document.querySelector('header');
  const rev = document.getElementById('reveal');

  function spy() {
    const y = hdr.offsetHeight + 60;
    let cur = null;
    links.forEach((a) => {
      const el = document.getElementById(a.dataset.s);
      if (el && el.getBoundingClientRect().top <= y) cur = a;
    });
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = links[links.length - 1];
    links.forEach((a) => a.classList.toggle('on', a === cur));
    if (cur) {
      ind.style.left = `${cur.offsetLeft}px`;
      ind.style.width = `${cur.offsetWidth}px`;
      ind.style.opacity = 1;
    } else {
      ind.style.opacity = 0;
    }
  }
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', spy);
  spy();

  /* Cinema scroll progress, spotlight reveal & floating hardware parallax */
  const root = document.documentElement;
  const fl = document.getElementById('floaters');
  const kinds = ['bmwbadge', 'p-rotor', 'p-nut', 'p-gear', 'bmwbadge', 'p-rotor', 'p-nut', 'p-gear'];
  const items = kinds.map((k, i) => {
    const d = document.createElement('div');
    d.className = 'fl';
    const size = 40 + ((i * 37) % 78);
    const depth = 0.16 + ((i * 53) % 70) / 100;
    d.style.width = d.style.height = `${size}px`;
    d.style.left = `${(i * 41 + 8) % 90}%`;
    d.style.opacity = (0.08 + depth * 0.18).toFixed(2);
    const vb = k === 'bmwbadge' ? '0 0 200 200' : '0 0 100 100';
    const blurPx = depth < 0.4 ? 3 : depth < 0.6 ? 1.2 : 0;
    d.innerHTML = `<svg viewBox="${vb}" style="--d:${9 + (i % 6) * 1.7}s;--r:${((i * 47) % 60) - 30}deg;filter:blur(${blurPx}px) drop-shadow(0 10px 18px rgba(0,0,0,0.8))"><use href="#${k}"/></svg>`;
    fl.appendChild(d);
    return { el: d, depth, base: ((i * 29 + 11) % 100) / 100 };
  });

  let ticking = false;
  function cine() {
    ticking = false;
    const vh = innerHeight || 800;
    const y = scrollY;
    root.style.setProperty('--hp', Math.min(1, Math.max(0, y / vh)).toFixed(3));
    const r = rev.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= vh) {
      rev.classList.remove('is-shown');
    } else if (r.top < vh * 0.88 && r.bottom > vh * 0.12) {
      rev.classList.add('is-shown');
    }
    hdr.classList.toggle('solid', y > vh * 0.55);
    fl.style.opacity = r.bottom < vh * 1.1 ? 1 : 0;
    const H = vh + 240;
    items.forEach((it) => {
      const pos = (((it.base * H - y * it.depth * 0.3) % H) + H) % H - 120;
      it.el.style.transform = `translate3d(0,${pos.toFixed(1)}px,0)`;
    });
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          rev.classList.toggle('is-shown', e.isIntersecting);
        });
      },
      { threshold: 0.08 }
    ).observe(rev);
  }
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(cine);
      }
    },
    { passive: true }
  );
  addEventListener('resize', cine);
  cine();

  renderTabs();
  renderGrid();
  renderCart();
})();
