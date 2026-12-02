/* 모퉁이 로스터스 — interactions
   Progressive enhancement: every section works without JS. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- Header */
  var header = document.getElementById('siteHeader');
  var toTop = document.getElementById('toTop');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (toTop) toTop.classList.toggle('is-visible', y > 640);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  /* ------------------------------------------------------------ Mobile nav */
  var navToggle = document.getElementById('navToggle');
  var mobileNav = document.getElementById('mobileNav');

  function closeNav() {
    if (!navToggle || !mobileNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.querySelector('.sr-only').textContent = '메뉴 열기';
    mobileNav.hidden = true;
    header.classList.remove('nav-open');
  }

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', function () {
      var open = navToggle.getAttribute('aria-expanded') === 'true';
      if (open) {
        closeNav();
      } else {
        navToggle.setAttribute('aria-expanded', 'true');
        navToggle.querySelector('.sr-only').textContent = '메뉴 닫기';
        mobileNav.hidden = false;
        header.classList.add('nav-open');
      }
    });

    mobileNav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 880 && navToggle.getAttribute('aria-expanded') === 'true') closeNav();
    });
  }

  /* ------------------------------------------------------- Store open state */
  var OPEN_MIN = 9 * 60;    // 09:00
  var CLOSE_MIN = 21 * 60;  // 21:00
  var CLOSED_DAYS = ['mon'];
  var DAY_KO = { sun: '일요일', mon: '월요일', tue: '화요일', wed: '수요일', thu: '목요일', fri: '금요일', sat: '토요일' };

  function seoulNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Seoul',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date());
      var map = {};
      parts.forEach(function (p) { if (p.type !== 'literal') map[p.type] = p.value; });
      return {
        day: String(map.weekday || '').toLowerCase().slice(0, 3),
        minutes: parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10)
      };
    } catch (err) {
      var d = new Date();
      return { day: ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'][d.getDay()], minutes: d.getHours() * 60 + d.getMinutes() };
    }
  }

  function nextOpenText(day) {
    // Monday is closed: from Sunday evening the next opening is Tuesday.
    if (day === 'sun') return '모레(화요일) 09:00에 문을 열어요';
    if (day === 'mon') return '내일(화요일) 09:00에 문을 열어요';
    return '내일 09:00에 문을 열어요';
  }

  var statusEl = document.getElementById('storeStatus');

  function updateStoreStatus() {
    if (!statusEl) return;
    var labelEl = statusEl.querySelector('[data-status-label]');
    var detailEl = statusEl.querySelector('[data-status-detail]');
    var now = seoulNow();
    var state, label, detail;

    if (CLOSED_DAYS.indexOf(now.day) !== -1) {
      state = 'closed'; label = '오늘 휴무'; detail = '내일(화요일) 09:00에 문을 열어요';
    } else if (now.minutes < OPEN_MIN) {
      state = 'closed'; label = '오픈 전'; detail = '오늘 09:00에 문을 열어요';
    } else if (now.minutes >= CLOSE_MIN) {
      state = 'closed'; label = '영업 종료'; detail = nextOpenText(now.day);
    } else {
      state = 'open'; label = '영업 중';
      detail = (CLOSE_MIN - now.minutes <= 60) ? '곧 마감 · 21:00까지' : '오늘 21:00까지';
    }

    statusEl.dataset.state = state;
    if (labelEl) labelEl.textContent = label;
    if (detailEl) detailEl.textContent = detail;

    // Highlight today's hours row and add a note under the timetable.
    var rows = document.querySelectorAll('.hours__row[data-days]');
    Array.prototype.forEach.call(rows, function (row) {
      row.classList.toggle('is-today', row.getAttribute('data-days').split(',').indexOf(now.day) !== -1);
    });

    var todayNote = document.getElementById('todayNote');
    if (todayNote) {
      var isClosed = CLOSED_DAYS.indexOf(now.day) !== -1;
      todayNote.textContent = '오늘은 ' + (DAY_KO[now.day] || '') + ' · ' + (isClosed ? '정기 휴무입니다.' : '09:00–21:00 영업합니다.');
    }
  }

  updateStoreStatus();
  setInterval(updateStoreStatus, 60 * 1000);

  /* ------------------------------------------------------------------ Tabs */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));

  function activateTab(tab) {
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.setAttribute('aria-selected', selected ? 'true' : 'false');
      t.tabIndex = selected ? 0 : -1;
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) {
        panel.hidden = !selected;
        if (selected) {
          Array.prototype.forEach.call(panel.querySelectorAll('.reveal'), function (el) {
            el.classList.add('is-in');
          });
        }
      }
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { activateTab(tab); });
    tab.addEventListener('keydown', function (e) {
      var next = null;
      if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
      else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
      else if (e.key === 'Home') next = tabs[0];
      else if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) {
        e.preventDefault();
        next.focus();
        activateTab(next);
      }
    });
  });

  /* ---------------------------------------------------------------- Toast */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 3600);
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-sample]'), function (el) {
    el.addEventListener('click', function (e) {
      if (el.tagName === 'A') e.preventDefault();
      showToast(el.getAttribute('data-sample') || '샘플 페이지입니다.');
    });
  });

  /* --------------------------------------------------------- Scroll reveal */
  if (!prefersReduced && 'IntersectionObserver' in window) {
    root.classList.add('reveal-on');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      if (!el.closest('[role="tabpanel"][hidden]')) observer.observe(el);
    });
  }

  /* ------------------------------------------------------- Active nav link */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav__link[href^="#"]'));
  var sections = navLinks.map(function (link) { return document.querySelector(link.getAttribute('href')); }).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          var on = link.getAttribute('href') === '#' + entry.target.id;
          if (on) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { navObserver.observe(s); });
  }

  /* ------------------------------------------------------------------ Year */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
