/* ================================================================
   Panda Pang · 技术笔记  —  全站交互脚本
   ================================================================ */
(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- 主题切换（单一 render 统一刷新状态） ---------- */
  var THEME_KEY = 'pp-theme';

  function readStoredTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }

  function renderTheme(theme) {
    var isDark = theme === 'dark';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    root.setAttribute('data-theme-ready', '1');
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      btn.setAttribute('title', isDark ? '切换到亮色模式' : '切换到暗色模式');
      var sun = btn.querySelector('[data-icon-sun]');
      var moon = btn.querySelector('[data-icon-moon]');
      if (sun && moon) { sun.hidden = !isDark; moon.hidden = isDark; }
    });
  }

  var stored = readStoredTheme();
  renderTheme(stored === 'dark' ? 'dark' : 'light');

  document.addEventListener('click', function (e) {
    var toggle = e.target.closest('[data-theme-toggle]');
    if (toggle) {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(THEME_KEY, next); } catch (err) { /* ignore */ }
      renderTheme(next);
      return;
    }

    var navBtn = e.target.closest('[data-nav-toggle]');
    if (navBtn) {
      var menu = document.getElementById('primary-menu');
      if (menu) {
        var open = menu.classList.toggle('open');
        navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      }
      return;
    }

    if (!e.target.closest('.nav-links')) {
      var openMenu = document.getElementById('primary-menu');
      if (openMenu && openMenu.classList.contains('open')) {
        openMenu.classList.remove('open');
        var b = document.querySelector('[data-nav-toggle]');
        if (b) { b.setAttribute('aria-expanded', 'false'); }
      }
    }
  });

  /* ---------- 回到顶部 ---------- */
  var toTop = document.querySelector('[data-to-top]');
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', function () {
      toTop.classList.toggle('show', window.scrollY > 420);
    }, { passive: true });
  }

  /* ---------- 博客标签筛选 ---------- */
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
  if (filterBtns.length) {
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-post-tags]'));
    var empty = document.querySelector('[data-filter-empty]');

    function applyFilter(key) {
      filterBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-filter') === key ? 'true' : 'false');
      });
      var shown = 0;
      cards.forEach(function (card) {
        var tags = (card.getAttribute('data-post-tags') || '').split('|');
        var match = key === 'all' || tags.indexOf(key) !== -1;
        card.hidden = !match;
        if (match) { shown += 1; }
      });
      if (empty) { empty.style.display = shown === 0 ? 'block' : 'none'; }
    }

    filterBtns.forEach(function (b) {
      b.addEventListener('click', function () { applyFilter(b.getAttribute('data-filter')); });
    });
    applyFilter('all');
  }

  /* ---------- 文章阅读进度 + 目录高亮 ---------- */
  var progress = document.querySelector('[data-progress]');
  if (progress) {
    var update = function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      progress.style.width = pct + '%';
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('[data-toc] a[href^="#"]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var targets = tocLinks.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); }).filter(Boolean);
    if (targets.length) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            tocLinks.forEach(function (a) {
              a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id);
            });
          }
        });
      }, { rootMargin: '-88px 0px -70% 0px', threshold: 0 });
      targets.forEach(function (t) { obs.observe(t); });
    }
  }

  /* ---------- 页脚年份 ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
