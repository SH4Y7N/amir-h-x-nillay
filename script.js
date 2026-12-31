(() => {
  'use strict';

  const cfg = window.SITE_CONFIG || {};
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const setText = (sel, text) => {
    const el = $(sel);
    if (el && typeof text === 'string') el.textContent = text;
  };
  const setSrc = (sel, src, alt) => {
    const el = $(sel);
    if (!el || !src) return;
    el.src = src;
    if (alt !== undefined) el.alt = alt;
  };

  /* ==========================================
     ۱. پر کردن محتوا از فایل config.js
     ========================================== */
  function applyConfig() {
    if (!cfg.names) return;

    const { sender, receiver } = cfg.names;
    document.title = `برای ${receiver} | یه شروعِ قشنگ`;
    setText('#brand-text', `برای ${receiver}`);
    setText('#meta-from', `از طرف ${sender}`);
    setText('#portrait-caption-main', `${sender} × ${receiver}`);
    setText('#about-signature', sender);
    setText('#final-signature', sender);
    setText('#footer-note', `ساخته شده با یه دنیا فکرِ قشنگ برای ${receiver}`);

    if (cfg.hero) {
      setText('#hero-badge', cfg.hero.badge);
      setText('#hero-title-main', cfg.hero.title);
      setText('#hero-subtitle', cfg.hero.subtitle);
      setText('#hero-primary-cta', cfg.hero.primaryCta);
      setText('#hero-secondary-cta', cfg.hero.secondaryCta);
      setSrc('#hero-image', cfg.hero.image, cfg.hero.imageAlt);
    }

    if (cfg.intro) {
      setText('#about-label', cfg.intro.label);
      setText('#about-title', cfg.intro.title);
      setText('#about-text', cfg.intro.text);
      setText('#about-quote', cfg.intro.quote
        ? `"${cfg.intro.quote}"`
        : `"${cfg.intro.text.split('.')[0].trim()}."`);
    }

    if (cfg.loveLetter) {
      setText('#letter-label', cfg.loveLetter.label);
      setText('#letter-title', cfg.loveLetter.title);
      setText('#letter-signature', cfg.loveLetter.signature);
      const body = $('#letter-body');
      if (body && Array.isArray(cfg.loveLetter.paragraphs)) {
        body.innerHTML = '';
        cfg.loveLetter.paragraphs.forEach((p) => {
          const el = document.createElement('p');
          el.textContent = p;
          body.appendChild(el);
        });
      }
    }

    if (cfg.compliments && Array.isArray(cfg.compliments.items)) {
      setText('#compliments-label', cfg.compliments.label);
      setText('#compliments-title', cfg.compliments.title);
      const grid = $('#compliments-grid');
      if (grid) {
        grid.innerHTML = '';
        cfg.compliments.items.forEach((item, i) => {
          const card = document.createElement('article');
          card.className = 'compliment-card reveal';
          card.style.transitionDelay = `${i * 0.06}s`;

          const icon = document.createElement('div');
          icon.className = 'compliment-icon';
          icon.textContent = item.icon || '♡';
          icon.setAttribute('aria-hidden', 'true');

          const title = document.createElement('h3');
          title.className = 'compliment-title';
          title.textContent = item.title || '';

          const text = document.createElement('p');
          text.className = 'compliment-text';
          text.textContent = item.text || '';

          card.append(icon, title, text);
          grid.appendChild(card);
        });
      }
    }

    if (cfg.timeline && Array.isArray(cfg.timeline.items)) {
      setText('#timeline-label', cfg.timeline.label);
      setText('#timeline-title', cfg.timeline.title);
      const list = $('#timeline');
      if (list) {
        list.innerHTML = '';
        cfg.timeline.items.forEach((item) => {
          const wrap = document.createElement('div');
          wrap.className = 'timeline-item reveal';

          const dot = document.createElement('span');
          dot.className = 'timeline-dot';
          dot.setAttribute('aria-hidden', 'true');

          const card = document.createElement('div');
          card.className = 'timeline-card';

          const date = document.createElement('span');
          date.className = 'timeline-date';
          date.textContent = item.date || '';

          const title = document.createElement('h3');
          title.className = 'timeline-title';
          title.textContent = item.title || '';

          const text = document.createElement('p');
          text.className = 'timeline-text';
          text.textContent = item.text || '';

          card.append(date, title, text);
          wrap.append(dot, card);
          list.appendChild(wrap);
        });
      }
    }

    if (cfg.gallery && Array.isArray(cfg.gallery.images)) {
      setText('#gallery-label', cfg.gallery.label);
      setText('#gallery-title', cfg.gallery.title);
      setText('#gallery-subtitle', cfg.gallery.subtitle);
      const grid = $('#gallery-grid');
      if (grid) {
        grid.innerHTML = '';
        cfg.gallery.images.forEach((img, i) => {
          const figure = document.createElement('figure');
          figure.className = 'gallery-item reveal';
          figure.style.transitionDelay = `${i * 0.06}s`;

          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'gallery-card';
          button.setAttribute('aria-label', `دیدن تصویر: ${img.caption || ''}`);

          const media = document.createElement('div');
          media.className = 'gallery-media';
          const image = document.createElement('img');
          image.src = img.src;
          image.alt = img.alt || '';
          image.loading = 'lazy';
          media.appendChild(image);

          const caption = document.createElement('figcaption');
          caption.className = 'gallery-caption';
          caption.textContent = img.caption || '';

          button.appendChild(media);
          figure.append(button, caption);
          grid.appendChild(figure);

          button.addEventListener('click', () => openLightbox(img));
        });
      }
    }

    if (cfg.valentine) {
      setText('#valentine-label', cfg.valentine.label);
      setText('#valentine-title', cfg.valentine.title);
      setText('#valentine-question', cfg.valentine.question);
      setText('#yes-btn', cfg.valentine.yesText);
      setText('#no-btn', cfg.valentine.noText);

      const gifEl = $('#valentine-gif');
      const figEl = $('#character-figure');
      const useGif = typeof cfg.valentine.useGifCharacter === 'boolean'
        ? cfg.valentine.useGifCharacter
        : !!(cfg.valentine.gif && cfg.valentine.gif.trim());

      if (useGif && gifEl && cfg.valentine.gif) {
        gifEl.hidden = false;
        gifEl.src = cfg.valentine.gif;
        gifEl.alt = 'کاراکتر بامزه با قلب';
        figEl?.setAttribute('hidden', 'true');
        figEl?.style && (figEl.style.display = 'none');
      } else {
        gifEl && (gifEl.hidden = true);
        if (figEl) figEl.style.display = 'block';
      }
    }

    if (cfg.surprise) {
      setText('#surprise-label', cfg.surprise.label);
      setText('#surprise-title', cfg.surprise.title);
      setText('#gift-hint', cfg.surprise.boxText);
      setText('#surprise-reveal-title', cfg.surprise.revealTitle);
      setText('#surprise-message', cfg.surprise.message);
      setText('#surprise-close', cfg.surprise.closeText);
    }

    if (cfg.footer) {
      setText('#footer-tiny', cfg.footer.tiny || 'Love Me Valentine');
    }

    if (cfg.music && cfg.music.src) {
      const audio = $('#bg-music');
      if (audio) audio.src = cfg.music.src;
      setText('#music-label', cfg.music.buttonLabel || 'پخش موسیقی');
    }
  }

  /* ==========================================
     ۲. قلب‌های شناور پس‌زمینه (سبُک)
     ========================================== */
  function initFloatingHearts() {
    const layer = $('#floating-hearts');
    if (!layer) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const count = window.innerWidth < 768 ? 8 : 14;
    const glyphs = ['♡', '♥', '♡', '✦'];
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < count; i++) {
      const heart = document.createElement('span');
      heart.className = 'floating-heart';
      heart.textContent = glyphs[i % glyphs.length];
      heart.style.right = `${Math.random() * 100}%`;
      heart.style.fontSize = `${14 + Math.random() * 16}px`;
      heart.style.animationDuration = `${12 + Math.random() * 12}s`;
      heart.style.animationDelay = `${-Math.random() * 20}s`;
      heart.style.setProperty('--drift', `${(Math.random() - 0.5) * 120}px`);
      heart.style.setProperty('--rot', `${(Math.random() - 0.5) * 90}deg`);
      fragment.appendChild(heart);
    }
    layer.appendChild(fragment);
  }

  /* ==========================================
     ۳. هدر، منو و اسکرول
     ========================================== */
  function initNavigation() {
    const header = $('#site-header');
    const toggle = $('#menu-toggle');
    const links = $('#nav-links');
    const navAnchors = $$('.nav-link');

    const updateHeader = () => {
      if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    const closeMenu = () => {
      links?.classList.remove('open');
      toggle?.classList.remove('active');
      toggle?.setAttribute('aria-expanded', 'false');
      toggle?.setAttribute('aria-label', 'باز کردن منو');
      document.body.style.overflow = '';
    };

    toggle?.addEventListener('click', () => {
      const isOpen = links.classList.toggle('open');
      toggle.classList.toggle('active', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navAnchors.forEach((a) => a.addEventListener('click', closeMenu));
    $$('.brand').forEach((a) => a.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });

    // هایلایت کردن لینک فعال
    if ('IntersectionObserver' in window) {
      const sections = navAnchors
        .map((a) => document.querySelector(a.getAttribute('href')))
        .filter(Boolean);

      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navAnchors.forEach((a) =>
              a.classList.toggle('active', a.getAttribute('href') === id)
            );
          });
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
      );
      sections.forEach((s) => navObserver.observe(s));
    }
  }

  /* ==========================================
     ۴. انیمیشن ورود به نمایش هنگام اسکرول (Scroll Reveal)
     ========================================== */
  function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in-view'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    items.forEach((el) => observer.observe(el));

    // پشتیبان مطمئن برای اسکرول سریع یا پرش با لینک‌های منو
    let ticking = false;
    const checkVisible = () => {
      ticking = false;
      const vh = window.innerHeight;
      items.forEach((el) => {
        if (el.classList.contains('in-view')) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh - 20 && r.bottom > 0) el.classList.add('in-view');
      });
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(checkVisible);
      }
    }, { passive: true });
    checkVisible();
  }

  /* ==========================================
     ۵. پارالاکس ملایم پرتره
     ========================================== */
  function initParallax() {
    const card = $('#tilt-card');
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let raf = null;
    window.addEventListener(
      'mousemove',
      (e) => {
        if (raf) return;
        raf = requestAnimationFrame(() => {
          const x = (e.clientX / window.innerWidth - 0.5) * 12;
          const y = (e.clientY / window.innerHeight - 0.5) * 12;
          card.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
          raf = null;
        });
      },
      { passive: true }
    );
  }

  /* ==========================================
     ۶. کمک‌کننده: ترکاندن قلب/درخشش
     ========================================== */
  function burstParticles(originEl, glyphs = ['♡', '♥', '✨']) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    Object.assign(layer.style, {
      position: 'fixed',
      inset: '0',
      pointerEvents: 'none',
      zIndex: '800',
      overflow: 'hidden',
    });
    document.body.appendChild(layer);

    for (let i = 0; i < 14; i++) {
      const p = document.createElement('span');
      p.textContent = glyphs[i % glyphs.length];
      const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
      const dist = 70 + Math.random() * 110;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 30;
      Object.assign(p.style, {
        position: 'absolute',
        left: `${cx}px`,
        top: `${cy}px`,
        color: i % 2 ? '#e88396' : '#f2b8c6',
        fontSize: `${14 + Math.random() * 12}px`,
        transform: 'translate(-50%, -50%)',
        transition: 'transform 0.9s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.9s ease',
        opacity: '1',
      });
      layer.appendChild(p);
      requestAnimationFrame(() => {
        p.style.transform = `translate(calc(-50% + ${dx.toFixed(0)}px), calc(-50% + ${dy.toFixed(0)}px)) scale(1.2) rotate(${(Math.random() - 0.5) * 120}deg)`;
        p.style.opacity = '0';
      });
    }
    setTimeout(() => layer.remove(), 1000);
  }

  /* ==========================================
     ۷. سؤال اصلی: بله / خیر بازیگوش
     ========================================== */
  function initValentine() {
    const yesBtn = $('#yes-btn');
    const noBtn = $('#no-btn');
    const gif = $('#valentine-gif');
    const figure = $('#character-figure');
    const reply = $('#valentine-reply');
    const prompt = $('#valentine-prompt');
    const v = cfg.valentine || {};

    let escapeCount = 0;
    const maxEscapes = 6;
    let accepted = false;

    const showReply = (text) => {
      if (!reply) return;
      reply.classList.remove('show');
      reply.textContent = text;
      void reply.offsetWidth;
      reply.classList.add('show');
    };

    const card = $('#valentine-card');
    const buttonsArea = $('#valentine-buttons');

    // دکمه «نه» فقط داخل کارت ولنتاین فرار می‌کند تا به هیچ بخش دیگری آسیب نزند
    const moveNoButton = () => {
      if (accepted || escapeCount >= maxEscapes || !noBtn || !card) return;
      escapeCount++;

      const cardRect = card.getBoundingClientRect();
      const buttonsRect = buttonsArea?.getBoundingClientRect() || cardRect;
      const pad = 12;
      const w = noBtn.offsetWidth;
      const h = noBtn.offsetHeight;

      if (!noBtn.classList.contains('is-escaping')) {
        const r = noBtn.getBoundingClientRect();
        noBtn.style.width = `${r.width}px`;
        noBtn.style.height = `${r.height}px`;
        noBtn.style.left = `${r.left - cardRect.left}px`;
        noBtn.style.top = `${r.top - cardRect.top}px`;
        noBtn.classList.add('is-escaping');
      }

      const minX = pad;
      const maxX = Math.max(minX, cardRect.width - w - pad);
      const minY = Math.max(0, buttonsRect.top - cardRect.top - 70);
      const maxY = Math.max(minY, Math.min(cardRect.height - h - pad, buttonsRect.bottom - cardRect.top + 80));

      const yesRect = yesBtn?.getBoundingClientRect();
      const overlapsYes = (absX, absY) =>
        !!yesRect &&
        absX < yesRect.right + 14 &&
        absX + w > yesRect.left - 14 &&
        absY < yesRect.bottom + 14 &&
        absY + h > yesRect.top - 14;

      let x = minX;
      let y = minY;
      for (let attempt = 0; attempt < 40; attempt++) {
        x = minX + Math.random() * Math.max(0, maxX - minX);
        y = minY + Math.random() * Math.max(0, maxY - minY);
        if (!overlapsYes(cardRect.left + x, cardRect.top + y)) break;
      }

      noBtn.style.left = `${x}px`;
      noBtn.style.top = `${y}px`;

      if (figure) {
        figure.classList.remove('wink');
        void figure.offsetWidth;
        figure.classList.add('wink');
      }
      const lines = v.maybeReplies || [];
      if (lines.length) {
        showReply(lines[(escapeCount - 1) % lines.length]);
      }
      if (escapeCount >= maxEscapes) {
        noBtn.classList.remove('is-escaping');
        noBtn.style.cssText = '';
        noBtn.disabled = true;
        noBtn.style.opacity = '0.55';
      }
    };

    noBtn?.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' || e.pointerType === 'pen') moveNoButton();
    });
    noBtn?.addEventListener('touchstart', (e) => {
      e.preventDefault();
      moveNoButton();
    }, { passive: false });
    noBtn?.addEventListener('click', (e) => {
      if (escapeCount < maxEscapes) {
        e.preventDefault();
        moveNoButton();
      } else {
        showReply('باشه، قهر نمیکنم 😊 ولی من هنوز به لبخندت امیدوارم!');
      }
    });

    yesBtn?.addEventListener('click', () => {
      accepted = true;
      if (noBtn) {
        noBtn.disabled = true;
        noBtn.classList.remove('is-escaping');
        noBtn.style.cssText = '';
        noBtn.style.display = 'none';
      }
      if (prompt) prompt.textContent = 'دوست دارم 💕';
      showReply(v.yesReply || '❤️');
      if (figure) figure.classList.add('celebrate');
      if (gif && v.yesGif && !gif.hidden) {
        gif.classList.remove('pop');
        void gif.offsetWidth;
        gif.src = v.yesGif;
        gif.classList.add('pop');
      }
      yesBtn.classList.add('grow');
      burstParticles(yesBtn);
      setTimeout(() => yesBtn.classList.remove('grow'), 400);
    });

    window.addEventListener('resize', () => {
      if (noBtn?.classList.contains('is-escaping') && card) {
        const c = card.getBoundingClientRect();
        const r = noBtn.getBoundingClientRect();
        noBtn.style.left = `${Math.max(12, Math.min(r.left - c.left, c.width - noBtn.offsetWidth - 12))}px`;
        noBtn.style.top = `${Math.max(0, Math.min(r.top - c.top, c.height - noBtn.offsetHeight - 12))}px`;
      }
    });
  }

  /* ==========================================
     ۸. سورپرایز: جعبه و پاکت نامه
     ========================================== */
  function initSurprise() {
    const box = $('#gift-box');
    const reveal = $('#surprise-reveal');
    const close = $('#surprise-close');
    const hint = $('#gift-hint');

    if (!box || !reveal) return;

    const setOpen = (open) => {
      box.classList.toggle('opened', open);
      box.setAttribute('aria-expanded', String(open));
      reveal.classList.toggle('open', open);
      reveal.setAttribute('aria-hidden', String(!open));
      if (hint) hint.textContent = open ? 'برات بازش کردم ♡' : (cfg.surprise?.boxText || 'روی جعبه کلیک کن');
      if (open) {
        burstParticles(box, ['♡', '✨', '♥']);
      }
    };

    box.addEventListener('click', () => {
      const isOpen = box.classList.contains('opened');
      setOpen(!isOpen);
      if (!isOpen) {
        setTimeout(() => reveal.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 220);
      }
    });

    close?.addEventListener('click', () => {
      setOpen(false);
      box.focus();
    });
  }

  /* ==========================================
     ۹. موسیقی پس‌زمینه (فقط با کلیک کاربر)
     ========================================== */
  function initMusic() {
    const btn = $('#music-btn');
    const audio = $('#bg-music');
    const label = $('#music-label');
    const icon = $('#music-icon');
    if (!btn || !audio || !audio.src) return;

    const playSvg = `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="7" cy="18" r="2"></circle><circle cx="19" cy="16" r="2"></circle></svg>`;
    const pauseSvg = `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"></rect><rect x="14" y="5" width="4" height="14" rx="1"></rect></svg>`;
    icon.innerHTML = `<span class="icon-play">${playSvg}</span><span class="icon-pause">${pauseSvg}</span>`;

    const updateUI = (playing) => {
      btn.classList.toggle('playing', playing);
      btn.setAttribute('aria-pressed', String(playing));
      btn.setAttribute('aria-label', playing ? 'توقف موسیقی' : 'پخش موسیقی');
      if (label) label.textContent = playing
        ? (cfg.music?.playingLabel || 'در حال پخش')
        : (cfg.music?.buttonLabel || 'پخش موسیقی');
    };

    audio.addEventListener('play', () => updateUI(true));
    audio.addEventListener('pause', () => updateUI(false));
    audio.addEventListener('error', () => {
      updateUI(false);
      if (label) label.textContent = 'موسیقی پیدا نشد';
    });

    btn.addEventListener('click', async () => {
      if (audio.paused) {
        try {
          await audio.play();
        } catch (err) {
          updateUI(false);
          if (label) label.textContent = 'پخش ممکن نشد';
        }
      } else {
        audio.pause();
      }
    });
  }

  /* ==========================================
     ۱۰. Lightbox گالری
     ========================================== */
  function openLightbox(img) {
    const lb = $('#lightbox');
    const lbImg = $('#lightbox-img');
    const caption = $('#lightbox-caption');
    if (!lb || !lbImg) return;
    lbImg.src = img.src;
    lbImg.alt = img.alt || '';
    if (caption) caption.textContent = img.caption || '';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    const lb = $('#lightbox');
    if (!lb) return;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function initLightbox() {
    $('#lightbox-close')?.addEventListener('click', closeLightbox);
    $('#lightbox')?.addEventListener('click', (e) => {
      if (e.target.id === 'lightbox') closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLightbox();
    });
  }

  /* ==========================================
     راه‌اندازی
     ========================================== */
  document.addEventListener('DOMContentLoaded', () => {
    applyConfig();
    initFloatingHearts();
    initNavigation();
    initReveal();
    initParallax();
    initValentine();
    initSurprise();
    initMusic();
    initLightbox();
  });
})();
