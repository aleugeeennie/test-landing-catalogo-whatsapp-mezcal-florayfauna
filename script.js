/* =========================================================
   Mezcal Flora & Fauna — JS interactions
   Tabs · selección · WhatsApp · reveal · FAQ · cursor
   ========================================================= */
(() => {
  const WHATSAPP_NUMBER = '529515304921';
  const SELECTED_KEY = 'flora-fauna-selected-products';
  const QUOTE_KEY = 'flora-fauna-last-quote';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const productData = {
    entrada: {
      title: 'Primera compra',
      note: 'Opciones directas para entrar al perfil Flora & Fauna sin complicarte.',
      products: [
        {
          id: 'espadin-joven',
          name: 'Espadín Joven',
          price: '$750 MXN',
          badge: 'Entrada versátil',
          copy: 'Mezcal base, directo, honesto y estilo serrano.',
          image: 'assets/bottle-espadin.png',
          tags: ['1 L', '48°', 'Primera compra']
        },
        {
          id: 'mexicanito',
          name: 'Mexicanito',
          price: '$1,300 MXN',
          badge: 'Perfil limpio',
          copy: 'Expresión del microclima chontal para iniciar con guía.',
          image: 'assets/lifestyle-mexicanito.webp',
          tags: ['Silvestre', 'Oaxaca', 'Guiado']
        },
        {
          id: 'kit-degustacion',
          name: 'Kit degustación',
          price: '$800 + envío',
          badge: 'Prueba antes',
          copy: '10 botellas de 60 ml para comparar variedades de la casa.',
          image: 'assets/bottle-tobala.png',
          tags: ['10 muestras', '60 ml', 'Selección']
        }
      ]
    },
    regalo: {
      title: 'Regalo premium',
      note: 'Botellas con mayor presencia para fechas, clientes o celebraciones importantes.',
      products: [
        {
          id: 'tobala',
          name: 'Tobalá',
          price: '$1,300 MXN',
          badge: 'Fino y floral',
          copy: 'Maduración prolongada, perfil fino, floral y estructurado.',
          image: 'assets/bottle-tobala.png',
          tags: ['Silvestre', 'Regalo', '1 L']
        },
        {
          id: 'jabali',
          name: 'Jabalí',
          price: '$2,500 MXN',
          badge: 'High-ticket',
          copy: 'Alta intensidad y gran complejidad para conocedores.',
          image: 'assets/bottle-jabali.png',
          tags: ['Silvestre', 'Complejo', 'Celebración']
        },
        {
          id: 'set-premium',
          name: 'Set Premium 375 ml',
          price: 'Consultar',
          badge: 'Bajo pedido',
          copy: 'Selección premium para regalar y elevar la experiencia.',
          image: 'assets/bottle-bejuco.png',
          tags: ['375 ml', 'Regalo', 'Disponibilidad']
        }
      ]
    },
    silvestres: {
      title: 'Agaves silvestres',
      note: 'Variedades para quienes buscan carácter, complejidad y una experiencia menos comercial.',
      products: [
        {
          id: 'bejuco',
          name: 'Bejuco',
          price: '$1,300 MXN',
          badge: 'Mineral',
          copy: 'Perfil profundo, mineral y persistente de agave de cerro.',
          image: 'assets/bottle-bejuco.png',
          tags: ['Silvestre', 'Agave de cerro', '1 L']
        },
        {
          id: 'tobala',
          name: 'Tobalá',
          price: '$1,300 MXN',
          badge: 'Estructurado',
          copy: 'Perfil fino para regalo, celebración o primera experiencia premium.',
          image: 'assets/bottle-tobala.png',
          tags: ['Floral', 'Fino', 'Silvestre']
        },
        {
          id: 'jabali',
          name: 'Jabalí',
          price: '$2,500 MXN',
          badge: 'Conocedores',
          copy: 'Una variedad de alta intensidad para momentos importantes.',
          image: 'assets/bottle-jabali.png',
          tags: ['Complejo', 'Persistente', 'Premium']
        }
      ]
    },
    kits: {
      title: 'Kits y volumen',
      note: 'Opciones para degustar, compartir o cotizar por presentación según ocasión.',
      products: [
        {
          id: 'kit-degustacion',
          name: 'Kit degustación',
          price: '$800 + $99 envío',
          badge: '10 variedades',
          copy: 'Ideal para comparar perfiles antes de una compra mayor.',
          image: 'assets/bottle-tobala.png',
          tags: ['10 x 60 ml', 'Degustación', 'Guía']
        },
        {
          id: 'paquete-hermanitos',
          name: 'Paquete Hermanitos',
          price: '$1,500 MXN',
          badge: 'Elige 2',
          copy: 'Dos botellas de la línea Espadín para compartir o regalar.',
          image: 'assets/bottle-espadin.png',
          tags: ['2 L', 'Espadín', 'Paquete']
        },
        {
          id: 'garrafa-espadin-48',
          name: 'Garrafa Espadín 48°',
          price: '$500 / litro',
          badge: 'Volumen',
          copy: 'Opción por litro con envío nacional incluido en presentación 4 L.',
          image: 'assets/bottle-espadin.png',
          tags: ['4 L', '48°', 'Envío incluido']
        }
      ]
    }
  };

  const reviews = [
    {
      name: 'María L.', role: 'Compra para regalo', stars: '★★★★★',
      text: 'Necesitaba una botella con historia, no un destilado genérico. La guía ayudó mucho.',
      img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80'
    },
    {
      name: 'Roberto C.', role: 'Conocedor de destilados', stars: '★★★★★',
      text: 'Me interesó poder elegir por agave y confirmar disponibilidad antes de pagar.',
      img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80'
    },
    {
      name: 'Ana P.', role: 'Anfitriona de cenas', stars: '★★★★★',
      text: 'El proceso por WhatsApp hace más fácil elegir algo especial para una reunión.',
      img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80'
    },
    {
      name: 'Héctor M.', role: 'Compra corporativa', stars: '★★★★★',
      text: 'Buscaba una opción con origen para regalo. Me gustó recibir recomendación directa.',
      img: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=160&q=80'
    },
    {
      name: 'Claudia R.', role: 'Exploradora de agaves', stars: '★★★★★',
      text: 'Me sirvió separar primera compra, regalo y agaves silvestres sin perderme.',
      img: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80'
    },
    {
      name: 'Jorge S.', role: 'Comprador para evento', stars: '★★★★★',
      text: 'La selección previa evita mandar mensajes sueltos. Ya llega todo ordenado.',
      img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80'
    }
  ];

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const safeGet = (key, fallback) => {
    try { return JSON.parse(sessionStorage.getItem(key) || JSON.stringify(fallback)); }
    catch { return fallback; }
  };
  const safeSet = (key, value) => {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  };

  let selected = new Map(safeGet(SELECTED_KEY, []).map(item => [item.id, item]));
  let activeCategory = 'entrada';

  /* Cursor */
  const initCursor = () => {
    const dot = $('.cursor-dot');
    const ring = $('.cursor-ring');
    if (!dot || !ring || matchMedia('(hover: none), (pointer: coarse)').matches) return;
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    window.addEventListener('mousemove', (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    }, { passive: true });

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(tick);
    };
    tick();

    document.addEventListener('mouseover', (event) => {
      if (event.target.closest('a, button, .product-card, .value-card, .gallery-card, .step-card, input, select, textarea, label')) {
        document.body.classList.add('cursor-active');
      }
    });
    document.addEventListener('mouseout', (event) => {
      if (event.target.closest('a, button, .product-card, .value-card, .gallery-card, .step-card, input, select, textarea, label')) {
        document.body.classList.remove('cursor-active');
      }
    });
  };

  /* Navbar, progress, mobile */
  const initNav = () => {
    const nav = $('[data-nav]');
    const progress = $('[data-progress-bar]');
    const toggle = $('[data-menu-toggle]');
    const menu = $('[data-mobile-menu]');
    const logo = nav?.querySelector('.brand img');

    const update = () => {
      const y = window.scrollY;
      if (progress) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
      }
      if (nav) {
        nav.classList.toggle('is-scrolled', y > 30);
        if (logo) logo.src = y > 30 ? logo.dataset.logoDark : logo.dataset.logoLight;
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    update();

    if (toggle && menu) {
      toggle.addEventListener('click', () => {
        const open = document.body.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(open));
        menu.setAttribute('aria-hidden', String(!open));
      });
      menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
        document.body.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
        menu.setAttribute('aria-hidden', 'true');
      }));
    }
  };

  /* Hero particles */
  const initHeroCanvas = () => {
    const canvas = $('#heroCanvas');
    if (!canvas || prefersReduced) return;
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let particles = [];

    const resize = () => {
      width = canvas.width = Math.floor(canvas.offsetWidth * devicePixelRatio);
      height = canvas.height = Math.floor(canvas.offsetHeight * devicePixelRatio);
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      const count = Math.min(72, Math.max(30, Math.floor(canvas.offsetWidth / 18)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.offsetWidth,
        y: Math.random() * canvas.offsetHeight,
        r: Math.random() * 2 + .7,
        s: Math.random() * .35 + .12,
        a: Math.random() * .55 + .18
      }));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
      particles.forEach(p => {
        p.y -= p.s;
        p.x += Math.sin((p.y + p.r) * .01) * .18;
        if (p.y < -10) { p.y = canvas.offsetHeight + 10; p.x = Math.random() * canvas.offsetWidth; }
        ctx.beginPath();
        ctx.fillStyle = `rgba(240,131,60,${p.a})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };
    draw();
  };

  /* Reveal */
  const initReveal = () => {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach(item => item.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    items.forEach(item => io.observe(item));
  };

  /* Parallax cards/images */
  const initParallax = () => {
    if (prefersReduced) return;
    const cards = $$('[data-parallax-card]');
    const images = $$('[data-parallax-img]');
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      cards.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        const off = (r.top + r.height / 2 - vh / 2) * -0.035;
        el.style.transform = `translate3d(0, ${off.toFixed(2)}px, 0)`;
      });
      images.forEach(el => {
        const img = el.querySelector('img');
        if (!img) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) return;
        const off = (r.top + r.height / 2 - vh / 2) * -0.055;
        img.style.transform = `translate3d(0, ${off.toFixed(2)}px, 0) scale(1.08)`;
      });
      ticking = false;
    };
    const request = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    update();
  };

  /* Catalog */
  const productMarkup = (product) => {
    const isSelected = selected.has(product.id);
    const tags = product.tags.map(tag => `<span>${tag}</span>`).join('');
    return `
      <article class="product-card reveal ${isSelected ? 'is-selected' : ''}" data-product-card="${product.id}">
        <div class="product-image">
          <img src="${product.image}" alt="${product.name} Flora & Fauna" loading="lazy" />
        </div>
        <div class="product-content">
          <div class="product-meta">
            <span class="product-badge">${product.badge}</span>
            <span class="product-price">${product.price}</span>
          </div>
          <h3>${product.name}</h3>
          <p>${product.copy}</p>
          <div class="product-tags">${tags}</div>
          <button class="product-button" type="button" data-product-toggle="${product.id}">
            ${isSelected ? '✓ Agregado' : 'Agregar a cotización'}
          </button>
        </div>
      </article>
    `;
  };

  const getAllProducts = () => {
    const map = new Map();
    Object.values(productData).forEach(category => {
      category.products.forEach(product => map.set(product.id, product));
    });
    return map;
  };

  const renderCatalog = () => {
    const grid = $('[data-product-grid]');
    const note = $('[data-category-note]');
    const current = productData[activeCategory];
    if (!grid || !current) return;

    grid.innerHTML = current.products.map(productMarkup).join('');
    if (note) note.innerHTML = `<strong>${current.title}</strong><span>${current.note}</span>`;
    initReveal();

    grid.querySelectorAll('[data-product-toggle]').forEach(btn => {
      btn.addEventListener('click', () => toggleProduct(btn.dataset.productToggle));
    });
  };

  const toggleProduct = (productId) => {
    const product = getAllProducts().get(productId);
    if (!product) return;
    if (selected.has(productId)) selected.delete(productId);
    else selected.set(productId, product);
    safeSet(SELECTED_KEY, Array.from(selected.values()));
    updateSelectedUI();
    renderCatalog();
  };

  const initTabs = () => {
    $$('[data-category]').forEach(tab => {
      tab.addEventListener('click', () => {
        activeCategory = tab.dataset.category;
        $$('[data-category]').forEach(item => {
          const active = item.dataset.category === activeCategory;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-selected', String(active));
        });
        renderCatalog();
      });
    });
    renderCatalog();
  };

  const updateSelectedUI = () => {
    const list = $('[data-selected-list]');
    const count = $('[data-selected-count]');
    const dock = $('[data-selection-dock]');
    const dockCount = $('[data-dock-count]');
    const products = Array.from(selected.values());
    const qty = products.length;

    if (count) count.textContent = `${qty} producto${qty === 1 ? '' : 's'} seleccionado${qty === 1 ? '' : 's'}`;
    if (dockCount) dockCount.textContent = qty;
    if (dock) dock.classList.toggle('is-visible', qty > 0);
    if (list) {
      list.innerHTML = qty
        ? products.map(product => `<li>${product.name} · ${product.price}</li>`).join('')
        : '<li>Aún no has seleccionado productos.</li>';
    }

    $$('[data-selected-products-field]').forEach(field => {
      field.value = qty
        ? products.map(product => `${product.name} · ${product.price}`).join('\n')
        : '';
    });
  };

  /* Reviews */
  const initReviews = () => {
    const render = (track) => {
      if (!track) return;
      const cards = [...reviews, ...reviews].map(review => `
        <article class="review-card">
          <img src="${review.img}" alt="Foto referencial de ${review.name}" loading="lazy" />
          <div>
            <div class="review-stars" aria-label="5 estrellas">${review.stars}</div>
            <strong>${review.name}</strong>
            <small>${review.role}</small>
          </div>
          <p>“${review.text}”</p>
        </article>
      `).join('');
      track.innerHTML = cards;
    };
    render($('[data-review-track="left"]'));
    render($('[data-review-track="right"]'));
  };

  /* FAQ */
  const initFAQ = () => {
    $$('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('is-open');
        $$('.faq-item').forEach(other => {
          other.classList.remove('is-open');
          other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        });
        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  };

  /* Form / WhatsApp */
  const initForm = () => {
    const form = $('[data-quote-form]');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());
      const selectedProducts = Array.from(selected.values());
      const productLines = selectedProducts.length
        ? selectedProducts.map(product => `• ${product.name} (${product.price})`).join('\n')
        : '• Quiero recomendación personalizada';

      const message = `Hola, quiero cotizar productos de Mezcal Flora & Fauna.\n\nNombre: ${data.name || ''}\nNegocio / uso: ${data.business || 'No especificado'}\nWhatsApp: ${data.phone || ''}\nCorreo: ${data.email || ''}\nCategoría de interés: ${data.category || ''}\n\nProductos seleccionados:\n${productLines}\n\nMensaje:\n${data.message || 'Sin mensaje adicional'}\n\nGracias.`;

      safeSet(QUOTE_KEY, {
        name: data.name || '',
        category: data.category || '',
        products: selectedProducts.map(product => product.name),
        date: new Date().toISOString()
      });

      const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      setTimeout(() => { window.location.href = 'gracias.html'; }, 850);
    });
  };

  /* Thank you summary */
  const initThankYou = () => {
    const nameEl = $('[data-ty-name]');
    const productsEl = $('[data-ty-products]');
    if (!nameEl && !productsEl) return;
    const quote = safeGet(QUOTE_KEY, {});
    if (nameEl && quote.name) nameEl.textContent = `, ${quote.name.split(' ')[0]}`;
    if (productsEl) {
      const products = quote.products || [];
      productsEl.textContent = products.length ? products.join(', ') : 'Recomendación personalizada por WhatsApp';
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initCursor();
    initNav();
    initHeroCanvas();
    initReveal();
    initParallax();
    initTabs();
    updateSelectedUI();
    initReviews();
    initFAQ();
    initForm();
    initThankYou();
  });
})();
