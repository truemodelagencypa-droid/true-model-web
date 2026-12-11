/* =========================================================
   true. model agency — Interacciones del sitio
   JavaScript vanilla (ES6+), sin dependencias.
   ========================================================= */
(() => {
  'use strict';

  // Número de WhatsApp de la agencia (formato internacional, sin +).
  const WHATSAPP_NUMBER = '50764672336';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsObserver = 'IntersectionObserver' in window;

  // Habilita las animaciones solo cuando JavaScript está activo.
  document.documentElement.classList.remove('no-js');

  /* ---------- 1. Navegación móvil y navbar ---------- */
  const nav = document.querySelector('.nav');
  const navMenu = document.getElementById('nav-menu');
  const navToggle = document.querySelector('.nav-toggle');

  const closeMenu = () => {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('nav-open');
  };

  if (nav && navMenu && navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
      document.body.classList.toggle('nav-open', isOpen);
    });

    navMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 960) closeMenu();
    }, { passive: true });

    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 2. Enlace activo según la sección visible ---------- */
  const navLinks = [...document.querySelectorAll('#nav-menu a[href^="#"]')];
  const sections = [...new Set(navLinks.map((link) => link.getAttribute('href')))]
    .map((href) => document.querySelector(href))
    .filter(Boolean);

  if (supportsObserver && sections.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- 3. Animaciones de aparición al hacer scroll ---------- */
  const revealItems = [...document.querySelectorAll('.reveal')];

  if (reduceMotion || !supportsObserver) {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  } else {
    const revealer = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealItems.forEach((item) => revealer.observe(item));
  }

  /* ---------- 4. Contadores de la barra de métricas ---------- */
  const counters = [...document.querySelectorAll('[data-count]')];

  const runCounter = (element) => {
    const target = Number(element.dataset.count) || 0;
    const prefix = element.dataset.prefix || '';
    const suffix = element.dataset.suffix || '';

    if (reduceMotion) {
      element.textContent = `${prefix}${target}${suffix}`;
      return;
    }

    const duration = 1500;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  };

  if (counters.length) {
    if (!supportsObserver) {
      counters.forEach(runCounter);
    } else {
      const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          observer.unobserve(entry.target);
        });
      }, { threshold: 0.6 });

      counters.forEach((counter) => counterObserver.observe(counter));
    }
  }

  /* ---------- 5. Pestañas de Protocolo (Gala / Sport) ---------- */
  const tablist = document.querySelector('[role="tablist"]');

  if (tablist) {
    const tabs = [...tablist.querySelectorAll('[role="tab"]')];
    const panels = tabs
      .map((tab) => document.getElementById(tab.getAttribute('aria-controls')))
      .filter(Boolean);

    const selectTab = (index) => {
      tabs.forEach((tab, i) => {
        const selected = i === index;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        if (panels[i]) panels[i].hidden = !selected;
      });
    };

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => selectTab(index));
    });

    tablist.addEventListener('keydown', (event) => {
      const current = tabs.indexOf(document.activeElement);
      if (current === -1) return;

      let next = null;
      if (event.key === 'ArrowRight') next = (current + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (current - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next === null) return;

      event.preventDefault();
      selectTab(next);
      tabs[next].focus();
    });
  }

  /* ---------- 6. Botones que preseleccionan un servicio ---------- */
  const serviceInputs = [...document.querySelectorAll('input[name="servicio"]')];

  document.querySelectorAll('[data-service]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = serviceInputs.find((item) => item.value === button.dataset.service);
      if (!input) return;
      input.checked = true;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  });

  /* ---------- 7. Galería / vitrina de fotos ---------- */
  const gallery = document.getElementById('galeria');
  const lightbox = document.getElementById('lightbox');

  if (gallery && lightbox) {
    const items = [...gallery.querySelectorAll('.gal__item')];
    const filters = [...gallery.querySelectorAll('.gal__filter')];
    const lbImage = lightbox.querySelector('#lightbox-img');
    const lbCount = lightbox.querySelector('#lightbox-count');

    let visible = items;
    let current = 0;

    // Pinta la foto que corresponde dentro del visor.
    const paint = (index) => {
      const item = visible[index];
      if (!item) return;
      const button = item.querySelector('.gal__btn');
      const image = item.querySelector('img');
      if (!button || !image) return;

      current = index;
      lbImage.src = button.dataset.full || image.src;
      lbImage.alt = image.alt;
      lbCount.textContent = `${index + 1} / ${visible.length}`;
    };

    const step = (delta) => {
      if (!visible.length) return;
      paint((current + delta + visible.length) % visible.length);
    };

    const openAt = (item) => {
      visible = items.filter((entry) => !entry.hidden);
      const index = visible.indexOf(item);
      paint(index < 0 ? 0 : index);

      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');

      const closeButton = lightbox.querySelector('[data-lb="close"]');
      if (closeButton) closeButton.focus();
    };

    /* Vitrina 3D del celular: la foto del frente a tamaño completo y las
       vecinas detrás, más chicas, giradas y atenuadas. Avanza sola y
       también responde a swipe o toque lateral. */
    const stage = gallery.querySelector('.gal__grid');
    const phone = window.matchMedia('(max-width: 640px)');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    let front = 0;
    let ring = null;
    let swipedAt = 0;

    const visibleItems = () => items.filter((item) => !item.hidden);
    const isRing = () => Boolean(stage && stage.classList.contains('is-coverflow'));

    const paintRing = () => {
      if (!stage) return;
      const list = visibleItems();
      if (!list.length) return;

      const total = list.length;
      front = ((front % total) + total) % total;

      items.forEach((item) => {
        item.removeAttribute('data-pos');
      });

      list.forEach((item, index) => {
        let offset = index - front;
        // El camino más corto, para que el anillo gire siempre hacia el mismo lado.
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;
        item.dataset.pos = String(Math.max(-3, Math.min(3, offset)));
      });
    };

    const stopRing = () => {
      if (ring) window.clearInterval(ring);
      ring = null;
    };

    const startRing = () => {
      stopRing();
      if (!isRing() || calm.matches || document.hidden) return;
      ring = window.setInterval(() => {
        front += 1;
        paintRing();
      }, 4200);
    };

    const syncRing = () => {
      if (!stage) return;
      stage.classList.toggle('is-coverflow', phone.matches);

      if (phone.matches) {
        paintRing();
        startRing();
      } else {
        stopRing();
        items.forEach((item) => item.removeAttribute('data-pos'));
      }
    };

    if (stage) {
      let startX = 0;
      let startY = 0;
      let tracking = false;

      stage.addEventListener('pointerdown', (event) => {
        tracking = true;
        startX = event.clientX;
        startY = event.clientY;
        stopRing();
      }, { passive: true });

      stage.addEventListener('pointerup', (event) => {
        if (!tracking) return;
        tracking = false;

        const dx = event.clientX - startX;
        const dy = event.clientY - startY;

        if (isRing() && Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
          front += dx < 0 ? 1 : -1;
          paintRing();
          swipedAt = Date.now();
        }

        startRing();
      });

      stage.addEventListener('pointercancel', () => {
        tracking = false;
        startRing();
      });
    }

    if ('IntersectionObserver' in window && stage) {
      new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) startRing();
        else stopRing();
      }, { threshold: 0.2 }).observe(stage);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopRing();
      else startRing();
    });

    items.forEach((item) => {
      const button = item.querySelector('.gal__btn');
      if (!button) return;

      button.addEventListener('click', () => {
        // Un swipe no debe abrir el visor por accidente.
        if (isRing() && Date.now() - swipedAt < 400) return;

        // En el carrusel, tocar una foto lateral la trae al frente.
        if (isRing() && item.dataset.pos && item.dataset.pos !== '0') {
          front = visibleItems().indexOf(item);
          paintRing();
          startRing();
          return;
        }

        stopRing();
        openAt(item);
      });
    });

    filters.forEach((filter) => {
      filter.addEventListener('click', () => {
        const value = filter.dataset.filter;

        filters.forEach((other) => {
          const active = other === filter;
          other.classList.toggle('is-active', active);
          other.setAttribute('aria-pressed', String(active));
        });

        items.forEach((item) => {
          item.hidden = !(value === 'todo' || item.dataset.cat === value);
        });

        front = 0;
        if (isRing()) {
          paintRing();
          startRing();
        }
      });
    });

    lightbox.addEventListener('click', (event) => {
      const action = event.target.closest('[data-lb]');

      if (action) {
        if (action.dataset.lb === 'prev') step(-1);
        if (action.dataset.lb === 'next') step(1);
        if (action.dataset.lb === 'close') lightbox.close();
        return;
      }

      // Clic sobre el fondo del diálogo = cerrar.
      if (event.target === lightbox) lightbox.close();
    });

    lightbox.addEventListener('keydown', (event) => {
      if (lightbox.classList.contains('is-single')) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
    });

    lightbox.addEventListener('close', startRing);
    phone.addEventListener('change', syncRing);
    syncRing();
  }

  /* ---------- 7b. Ampliar una foto suelta (cocos grabados) ---------- */
  // Reutiliza el visor de la galería: una sola imagen, sin flechas ni contador.
  const zoomButtons = [...document.querySelectorAll('[data-zoom]')];
  const zoomImage = lightbox ? lightbox.querySelector('#lightbox-img') : null;

  if (lightbox && zoomImage && zoomButtons.length) {
    const openZoom = (button) => {
      const image = button.querySelector('img');
      zoomImage.src = button.dataset.zoom || (image ? image.src : '');
      zoomImage.alt = button.dataset.zoomAlt || (image ? image.alt : '');
      lightbox.classList.add('is-single');

      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');
    };

    zoomButtons.forEach((button) => {
      button.addEventListener('click', () => openZoom(button));
    });

    // Al cerrar vuelve al modo galería para no dejar las flechas escondidas.
    lightbox.addEventListener('close', () => lightbox.classList.remove('is-single'));
  }

  /* ---------- 8. Formulario de pre-reserva → WhatsApp ---------- */
  const form = document.getElementById('booking-form');
  if (!form) return;

  const statusBox = document.getElementById('form-status');
  const dateInput = form.querySelector('#fecha');

  const toISODate = (date) => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  const todayISO = toISODate(new Date());
  if (dateInput) dateInput.min = todayISO;

  const formatDate = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('es-PA', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    });
  };

  const holderOf = (field) => field.closest('.field') || field.closest('fieldset');

  const showError = (field, message) => {
    const holder = holderOf(field);
    const error = holder ? holder.querySelector('.field-error') : null;
    if (error) {
      error.textContent = message;
      error.hidden = false;
    }
    field.setAttribute('aria-invalid', 'true');
  };

  const clearError = (field) => {
    const holder = holderOf(field);
    const error = holder ? holder.querySelector('.field-error') : null;
    if (error) {
      error.hidden = true;
      error.textContent = '';
    }
    field.removeAttribute('aria-invalid');
  };

  const clearAllErrors = () => {
    form.querySelectorAll('.field-error').forEach((error) => {
      error.hidden = true;
      error.textContent = '';
    });
    form.querySelectorAll('[aria-invalid="true"]').forEach((field) => {
      field.removeAttribute('aria-invalid');
    });
    if (statusBox) statusBox.hidden = true;
  };

  form.addEventListener('change', (event) => {
    const field = event.target;
    if (field.getAttribute && field.getAttribute('aria-invalid') === 'true') clearError(field);

    if (field.name === 'servicio') {
      const groupError = form.querySelector('[data-error-for="servicio"]');
      const anyChecked = form.querySelectorAll('input[name="servicio"]:checked').length > 0;
      if (groupError && anyChecked) {
        groupError.hidden = true;
        groupError.textContent = '';
      }
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearAllErrors();

    const services = [...form.querySelectorAll('input[name="servicio"]:checked')]
      .map((input) => input.value);
    const nombre = form.elements.nombre.value.trim();
    const fecha = form.elements.fecha.value;
    const zona = form.elements.zona.value;
    const detalles = form.elements.detalles.value.trim();

    let firstInvalid = null;

    if (!services.length) {
      const groupError = form.querySelector('[data-error-for="servicio"]');
      const firstCheckbox = form.querySelector('input[name="servicio"]');
      if (groupError) {
        groupError.textContent = 'Selecciona al menos un servicio de interés.';
        groupError.hidden = false;
      }
      if (firstCheckbox) firstCheckbox.setAttribute('aria-invalid', 'true');
      firstInvalid = firstCheckbox;
    }

    if (!fecha) {
      showError(form.elements.fecha, 'Indica la fecha de tu evento.');
      firstInvalid = firstInvalid || form.elements.fecha;
    } else if (fecha < todayISO) {
      showError(form.elements.fecha, 'La fecha debe ser hoy o una fecha futura.');
      firstInvalid = firstInvalid || form.elements.fecha;
    }

    if (!zona) {
      showError(form.elements.zona, 'Selecciona la zona donde será el evento.');
      firstInvalid = firstInvalid || form.elements.zona;
    }

    if (nombre.length < 2) {
      showError(form.elements.nombre, 'Escribe tu nombre o el de tu empresa.');
      firstInvalid = firstInvalid || form.elements.nombre;
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    // Mensaje profesional con emojis y saltos de línea para WhatsApp.
    const lines = [
      'Hola true. model agency 👋',
      '',
      'Quisiera cotizar un evento. Estos son los detalles:',
      '',
      `✨ *Servicios:* ${services.join(', ')}`,
      `📅 *Fecha:* ${formatDate(fecha)}`,
      `📍 *Zona:* ${zona}`,
      `👤 *Cliente / Empresa:* ${nombre}`
    ];
    if (detalles) lines.push(`📝 *Detalles:* ${detalles}`);
    lines.push('', 'Quedo atento(a) a su propuesta. ¡Gracias!');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    const popup = window.open(url, '_blank');

    if (popup) popup.opener = null;
    else window.location.href = url;

    if (statusBox) {
      statusBox.hidden = false;
      statusBox.textContent = 'Abrimos WhatsApp con tu solicitud lista ✅. Solo presiona “Enviar” en el chat y te responderemos con disponibilidad y tarifas.';
    }
  });

  /* ---------- 9. Año dinámico del footer ---------- */
  document.querySelectorAll('[data-year]').forEach((element) => {
    element.textContent = new Date().getFullYear();
  });
})();
