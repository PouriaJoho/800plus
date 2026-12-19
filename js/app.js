/**
 * 800+ — vocabulary family reader (RTL, Persian UI).
 * Vanilla JS, no build step. Data comes from the global VOCAB_DATA (js/data.js).
 */
(function () {
  'use strict';

  // ===== Config =====
  const STORAGE_KEYS = { theme: '800plus:theme', bookmark: '800plus:bookmark' };
  const FLIP_DURATION_MS = 700;
  const SWIPE_MIN_PX = 60;
  const MAX_SEARCH_RESULTS = 12;
  const MAX_DOTS = 60; // hide the dots navigation above this many families
  const STRINGS = {
    wordsSuffix: 'واژه',
    noResults: 'نتیجه‌ای یافت نشد',
    bookmarkIdle: '🔖 ذخیره به‌عنوان آخرین مطالعه',
    bookmarkActive: '✓ آخرین واژه مطالعه‌شده',
    bookmarkSaved: 'این خانواده به‌عنوان آخرین مطالعه ذخیره شد',
    bookmarkRemoved: 'علامت آخرین مطالعه برداشته شد',
    familyLabel: 'خانواده',
    themeDark: '☀️',
    themeLight: '🌙',
    themeColor: { light: '#f7f5f0', dark: '#0f172a' },
  };

  // ===== State =====
  const total = VOCAB_DATA.length;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let currentIndex = 0;
  let bookmarkIndex = null; // family the user marked as "last studied"
  let theme = 'light';
  let isFlipping = false;
  let hasRendered = false;
  let searchTimeout = null;
  let toastTimeout = null;
  let installPrompt = null;
  let activeFlip = null; // { overlays, timer } while a page flip is playing

  // ===== Elements =====
  const $ = (id) => document.getElementById(id);
  const el = {
    stage: $('pageStage'),
    card: $('familyCard'),
    currentIndex: $('currentIndex'),
    totalCount: $('totalCount'),
    progressFill: $('progressFill'),
    prevBtn: $('prevBtn'),
    nextBtn: $('nextBtn'),
    footerPrev: $('footerPrev'),
    footerNext: $('footerNext'),
    topBtn: $('topBtn'),
    themeBtn: $('themeBtn'),
    themeIcon: $('themeIcon'),
    resumeBtn: $('resumeBtn'),
    aboutBtn: $('aboutBtn'),
    aboutSheet: $('aboutSheet'),
    aboutClose: $('aboutClose'),
    installBtn: $('installBtn'),
    infographicBox: $('infographicBox'),
    infographicImg: $('infographicImg'),
    lightbox: $('lightbox'),
    lightboxImg: $('lightboxImg'),
    searchInput: $('searchInput'),
    searchResults: $('searchResults'),
    dotsNav: $('dotsNav'),
    jumpSlider: $('jumpSlider'),
    toast: $('toast'),
  };

  // ===== Helpers =====
  const toPersianNum = (n) => String(n).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d]);

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function highlightText(text, query) {
    const safe = escapeHtml(text);
    if (!query) return safe;
    const pattern = escapeHtml(query).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safe.replace(new RegExp(`(${pattern})`, 'gi'), '<span class="highlight">$1</span>');
  }

  // localStorage can throw (private mode, blocked storage): never let that break the app.
  const storage = {
    get(key) {
      try { return localStorage.getItem(key); } catch (_) { return null; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); } catch (_) { /* ignore */ }
    },
    remove(key) {
      try { localStorage.removeItem(key); } catch (_) { /* ignore */ }
    },
  };

  function showToast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.toast.classList.remove('show'), 2200);
  }

  // ===== Theme =====
  function applyTheme(next) {
    theme = next;
    document.documentElement.setAttribute('data-theme', next);
    el.themeIcon.textContent = next === 'dark' ? STRINGS.themeDark : STRINGS.themeLight;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', STRINGS.themeColor[next]);
    storage.set(STORAGE_KEYS.theme, next);
  }

  // ===== Rendering =====
  function buildFamilyHtml(index, query) {
    const family = VOCAB_DATA[index];

    const members = family.members
      .map((m) => `<span class="member-chip">${escapeHtml(m)}</span>`)
      .join('');

    const words = family.words
      .map((w, i) => `
        <div class="word-item">
          <div class="word-number">${toPersianNum(i + 1)}</div>
          <div class="word-body">
            <div class="word-head">
              <span class="word-term">${highlightText(w.term, query)}</span>
              <span class="word-meaning">${highlightText(w.meaning, query)}</span>
            </div>
            <div class="word-example">
              <div class="example-en">${escapeHtml(w.example)}</div>
              <div class="example-fa">${escapeHtml(w.translation)}</div>
            </div>
          </div>
        </div>`)
      .join('');

    return `
      <div class="family-header">
        <h2 class="family-name">${escapeHtml(family.family)}</h2>
        <span class="family-badge">${toPersianNum(family.words.length)} ${STRINGS.wordsSuffix}</span>
        <button class="bookmark-btn" type="button" data-action="bookmark"></button>
      </div>
      <div class="family-members">${members}</div>
      <div class="word-list">${words}</div>`;
  }

  /** Writes the family into the card and refreshes counters, buttons and colours. */
  function paintFamily(index, query) {
    const family = VOCAB_DATA[index];
    el.card.style.borderRightColor = `var(--c${family.color})`;
    el.card.style.setProperty('--family-color', `var(--c${family.color})`);
    el.card.style.setProperty('--family-soft', `var(--c${family.color}-soft)`);
    el.card.innerHTML = buildFamilyHtml(index, query);

    el.currentIndex.textContent = toPersianNum(index + 1);
    el.totalCount.textContent = toPersianNum(total);
    el.progressFill.style.width = `${((index + 1) / total) * 100}%`;

    const atStart = index === 0;
    const atEnd = index === total - 1;
    el.prevBtn.disabled = el.footerPrev.disabled = atStart;
    el.nextBtn.disabled = el.footerNext.disabled = atEnd;

    el.jumpSlider.max = String(total);
    el.jumpSlider.value = String(index + 1);

    renderDots();
    updateBookmarkUi();
  }

  function renderDots() {
    if (total > MAX_DOTS) {
      el.dotsNav.innerHTML = '';
      return;
    }
    el.dotsNav.innerHTML = VOCAB_DATA.map((_, i) =>
      `<button class="dot ${i === currentIndex ? 'active' : ''}" data-index="${i}" title="${STRINGS.familyLabel} ${toPersianNum(i + 1)}"></button>`
    ).join('');
  }

  // ===== Page-flip animation =====
  /** Static copy of the card, positioned on top of it inside the stage. */
  function cloneCard(extraClass) {
    const page = el.card.cloneNode(true);
    page.removeAttribute('id');
    page.setAttribute('aria-hidden', 'true');
    page.classList.add('page-overlay', extraClass);
    page.style.animation = '';
    page.style.height = `${el.card.offsetHeight}px`;
    return page;
  }

  /**
   * Right-to-left book: the spine is on the right edge.
   *  - next: the old page peels away from the left and turns over the spine.
   *  - prev: the previous page turns back over the spine onto the current one.
   */
  function playFlip(direction, oldPage) {
    isFlipping = true;
    const overlays = [];

    if (direction === 'next') {
      oldPage.classList.add('flip-next');
      overlays.push(oldPage);
    } else {
      oldPage.classList.add('under');
      const incoming = cloneCard('flip-prev');
      overlays.push(oldPage, incoming);
    }

    overlays.forEach((o) => el.stage.appendChild(o));

    activeFlip = { overlays, timer: setTimeout(endFlip, FLIP_DURATION_MS + 60) };
  }

  /** Removes the flip overlays and unlocks navigation. */
  function endFlip() {
    if (!activeFlip) return;
    clearTimeout(activeFlip.timer);
    activeFlip.overlays.forEach((o) => o.remove());
    activeFlip = null;
    isFlipping = false;
  }

  /**
   * Navigates to a family.
   * @param {number} index
   * @param {{animate?: boolean, highlight?: string|null}} [options]
   */
  function goTo(index, options = {}) {
    const { animate = true, highlight = null } = options;
    if (index < 0 || index >= total) return;
    // Instant jumps (slider, search) interrupt a running flip; animated moves wait for it.
    if (isFlipping) {
      if (animate) return;
      endFlip();
    }

    const direction = index > currentIndex ? 'next' : 'prev';
    const shouldFlip = animate && hasRendered && !reducedMotion && index !== currentIndex;

    window.scrollTo({ top: 0, behavior: 'instant' });

    const oldPage = shouldFlip ? cloneCard('flip-old') : null;

    currentIndex = index;
    paintFamily(index, highlight);
    hasRendered = true;

    // Restart the entrance animation only when we are not flipping.
    el.card.style.animation = 'none';
    if (shouldFlip) {
      playFlip(direction, oldPage);
    } else {
      void el.card.offsetWidth;
      el.card.style.animation = '';
    }
  }

  const goPrev = () => goTo(currentIndex - 1);
  const goNext = () => goTo(currentIndex + 1);

  // ===== Bookmark ("last studied") =====
  function setBookmark(index) {
    if (index === null) {
      bookmarkIndex = null;
      storage.remove(STORAGE_KEYS.bookmark);
      showToast(STRINGS.bookmarkRemoved);
    } else {
      bookmarkIndex = index;
      storage.set(STORAGE_KEYS.bookmark, String(index));
      showToast(STRINGS.bookmarkSaved);
    }
    updateBookmarkUi();
  }

  function updateBookmarkUi() {
    el.resumeBtn.disabled = bookmarkIndex === null;
    const btn = el.card.querySelector('.bookmark-btn');
    if (!btn) return;
    const active = bookmarkIndex === currentIndex;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.textContent = active ? STRINGS.bookmarkActive : STRINGS.bookmarkIdle;
  }

  el.card.addEventListener('click', (e) => {
    if (!e.target.closest('[data-action="bookmark"]')) return;
    setBookmark(bookmarkIndex === currentIndex ? null : currentIndex);
  });

  el.resumeBtn.addEventListener('click', () => {
    if (bookmarkIndex !== null) goTo(bookmarkIndex);
  });

  // ===== Navigation controls =====
  el.prevBtn.addEventListener('click', goPrev);
  el.footerPrev.addEventListener('click', goPrev);
  el.nextBtn.addEventListener('click', goNext);
  el.footerNext.addEventListener('click', goNext);
  el.topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  el.dotsNav.addEventListener('click', (e) => {
    const dot = e.target.closest('.dot');
    if (dot) goTo(parseInt(dot.dataset.index, 10));
  });

  // Quick jump: dragging the slider switches families instantly (no page flip).
  el.jumpSlider.addEventListener('input', () => {
    goTo(parseInt(el.jumpSlider.value, 10) - 1, { animate: false });
  });

  el.themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  // ===== Overlays: about sheet + infographic lightbox =====
  const isAboutOpen = () => el.aboutSheet.classList.contains('open');
  const isLightboxOpen = () => el.lightbox.classList.contains('open');

  function openAbout() {
    el.aboutSheet.classList.add('open');
    el.aboutSheet.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    el.aboutClose.focus();
  }

  function closeAbout() {
    el.aboutSheet.classList.remove('open');
    el.aboutSheet.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    el.aboutBtn.focus();
  }

  el.aboutBtn.addEventListener('click', openAbout);
  el.aboutClose.addEventListener('click', closeAbout);
  el.aboutSheet.addEventListener('click', (e) => {
    if (e.target === el.aboutSheet) closeAbout();
  });

  // Show the infographic only if the image file exists.
  el.infographicImg.addEventListener('load', () => { el.infographicBox.hidden = false; });
  if (el.infographicImg.complete && el.infographicImg.naturalWidth > 0) el.infographicBox.hidden = false;

  el.infographicImg.addEventListener('click', () => {
    el.lightboxImg.src = el.infographicImg.currentSrc || el.infographicImg.src;
    el.lightbox.classList.add('open');
  });
  el.lightbox.addEventListener('click', () => el.lightbox.classList.remove('open'));

  // ===== Keyboard =====
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (isLightboxOpen()) el.lightbox.classList.remove('open');
      else if (isAboutOpen()) closeAbout();
      else el.searchResults.classList.remove('show');
      return;
    }
    if (isAboutOpen() || isLightboxOpen()) return;
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    // RTL: the right arrow goes back, the left arrow goes forward.
    if (e.key === 'ArrowRight') goPrev();
    if (e.key === 'ArrowLeft') goNext();
  });

  // ===== Search =====
  function performSearch(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      el.searchResults.classList.remove('show');
      el.searchResults.innerHTML = '';
      return;
    }

    const results = [];
    VOCAB_DATA.forEach((fam, famIndex) => {
      const familyMatch = fam.family.toLowerCase().includes(q);
      fam.words.forEach((w) => {
        if (familyMatch || w.term.toLowerCase().includes(q) || w.meaning.includes(query.trim())) {
          results.push({ famIndex, family: fam.family, term: w.term, meaning: w.meaning });
        }
      });
    });

    el.searchResults.innerHTML = results.length
      ? results.slice(0, MAX_SEARCH_RESULTS).map((r) => `
          <div class="search-result-item" data-family="${r.famIndex}" data-term="${escapeHtml(r.term)}">
            <div class="sr-family">${escapeHtml(r.family)}</div>
            <div class="sr-word">${escapeHtml(r.term)} — ${escapeHtml(r.meaning)}</div>
          </div>`).join('')
      : `<div class="search-result-item">${STRINGS.noResults}</div>`;
    el.searchResults.classList.add('show');
  }

  el.searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => performSearch(e.target.value), 150);
  });

  el.searchResults.addEventListener('click', (e) => {
    const item = e.target.closest('.search-result-item');
    if (!item || !item.dataset.family) return;
    const term = item.dataset.term;
    el.searchInput.value = term;
    el.searchResults.classList.remove('show');
    goTo(parseInt(item.dataset.family, 10), { highlight: term });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box')) el.searchResults.classList.remove('show');
  });

  // ===== Touch swipe (mobile) =====
  let touchStart = null;

  document.addEventListener('touchstart', (e) => {
    const onControl = e.target.closest && e.target.closest('.jump-bar, .search-box');
    if (e.touches.length !== 1 || isAboutOpen() || isLightboxOpen() || onControl) { touchStart = null; return; }
    const t = e.changedTouches[0];
    touchStart = { x: t.screenX, y: t.screenY };
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    if (!touchStart) return;
    const t = e.changedTouches[0];
    const dx = touchStart.x - t.screenX;
    const dy = touchStart.y - t.screenY;
    touchStart = null;
    // Only clearly horizontal swipes count, so normal scrolling never flips pages.
    if (Math.abs(dx) < SWIPE_MIN_PX || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    // RTL: swipe left = next, swipe right = previous.
    if (dx > 0) goNext(); else goPrev();
  }, { passive: true });

  // ===== PWA: install prompt + service worker =====
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installPrompt = e;
    el.installBtn.hidden = false;
  });

  el.installBtn.addEventListener('click', async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    el.installBtn.hidden = true;
  });

  window.addEventListener('appinstalled', () => { el.installBtn.hidden = true; });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch((err) => console.warn('SW registration failed:', err));
    });
  }

  // ===== Init =====
  function init() {
    applyTheme(storage.get(STORAGE_KEYS.theme) === 'dark' ? 'dark' : 'light');

    const saved = parseInt(storage.get(STORAGE_KEYS.bookmark), 10);
    if (Number.isInteger(saved) && saved >= 0 && saved < total) bookmarkIndex = saved;

    // Open where the user left their bookmark, otherwise at the first family.
    goTo(bookmarkIndex !== null ? bookmarkIndex : 0, { animate: false });
  }

  init();
})();
