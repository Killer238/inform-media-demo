(function () {
  'use strict';

  /* ---------- Mobile Menu ---------- */
  const burger = document.querySelector('.burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    const toggleMenu = (open) => {
      const isOpen = typeof open === 'boolean' ? open : !mobileMenu.classList.contains('is-open');
      mobileMenu.classList.toggle('is-open', isOpen);
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
      burger.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    burger.addEventListener('click', () => toggleMenu());
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleMenu(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        toggleMenu(false);
        burger.focus();
      }
    });
  }

  /* ---------- On-site Visit Planner ---------- */
  const districtButtons = document.querySelectorAll('.district-chip');
  const plannerDistrict = document.getElementById('plannerDistrict');
  const plannerTime = document.getElementById('plannerTime');
  const plannerCta = document.getElementById('plannerCta');
  const messageField = document.getElementById('clientMessage');

  districtButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      districtButtons.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      if (plannerDistrict) plannerDistrict.textContent = btn.dataset.district || '';
      if (plannerTime) plannerTime.textContent = btn.dataset.time || '';
    });
  });

  if (plannerCta) {
    plannerCta.addEventListener('click', () => {
      const active = document.querySelector('.district-chip.is-active');
      const formatSelect = document.getElementById('meetingFormat');
      if (formatSelect) formatSelect.value = 'visit';
      if (messageField && active && !messageField.value.trim()) {
        messageField.value = `Нужен выезд специалиста. Район: ${active.dataset.district}.`;
      }
    });
  }

  /* ---------- Service Pre-selection ---------- */
  const serviceSelect = document.getElementById('clientService');
  document.querySelectorAll('[data-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.getAttribute('data-service');
      if (serviceSelect && value) {
        serviceSelect.value = value;
      }
    });
  });

  /* ---------- Portfolio Filter ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      caseCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  /* ---------- Case Details Modal ---------- */
  const CASES = {
    stroy: {
      niche: 'Строительство и ремонт · Сайты + SEO (демо)',
      title: 'Многостраничный сайт и SEO-вывод для строительной компании',
      task: 'Клиент работал только по сарафанному радио и терял заявки из поиска по Ростову-на-Дону и области.',
      solution: 'Спроектировали быстрый сайт с отдельными посадочными страницами под услуги, внедрили текстовое SEO и региональную привязку.',
      results: [
        '+165% органических заявок за 4 месяца работы',
        '48 коммерческих запросов в ТОП-3 Яндекса по Ростову',
        'Снижение зависимости от платного трафика в 2 раза'
      ]
    },
    clinic: {
      niche: 'Медицина и косметология · Создание и ведение ВК-сообщества (демо)',
      title: 'Упаковка группы ВКонтакте с нуля и стабильный поток записей',
      task: 'Существующее ВК-сообщество не обновлялось и не приводило первичных пациентов.',
      solution: 'Полностью обновили оформление группы VK, настроили меню и рассылку, запустили контент-план и таргетированную рекламу по районам Ростова.',
      results: [
        '+2 400 целевых подписчиков из Ростова-на-Дону',
        '94 подтверждённые записи в месяц из ВКонтакте',
        'Средняя стоимость записи — 420 ₽'
      ]
    },
    ozon: {
      niche: 'Товары для дома · Продвижение маркетплейсов (демо)',
      title: 'Переупаковка карточек и реклама на Ozon и Wildberries',
      task: 'Товары проигрывали конкурентам в выдаче из-за слабых обложек и неполных описаний.',
      solution: 'Провели выездной разбор ассортимента, сделали продающую инфографику, переписали SEO-описания и настроили внутреннее продвижение.',
      results: [
        'Рост ежемесячной выручки в 2,6 раза за 2 месяца',
        'Выход 12 ключевых SKU в первые строки выдачи',
        'Увеличение кликабельности карточек (CTR) с 2,1% до 5,8%'
      ]
    },
    avito: {
      niche: 'Окна и двери · Продвижение на Авито (демо)',
      title: 'Запуск Авито-магазина и системная лидогенерация по области',
      task: 'Разовые объявления быстро тонули в ленте и не давали стабильного объёма обращений.',
      solution: 'Упаковали бизнес-профиль, подготовили уникальные объявления под города области и настроили управление ставками.',
      results: [
        '310 целевых звонков и чатов в месяц',
        'Охват Ростова-на-Дону, Батайска, Аксая и Таганрога',
        'Стабильная стоимость контакта без переплат'
      ]
    },
    auto: {
      niche: 'Автосервис и запчасти · Лендинг + Яндекс Директ (демо)',
      title: 'Быстрый лендинг и контекстная реклама в Яндекс Директ',
      task: 'Высокая цена заявки со старого сайта и нецелевые клики в рекламе.',
      solution: 'Собрали компактный лендинг с записью в один клик, почистили семантику в Яндекс Директ и разделили поиск и РСЯ.',
      results: [
        'Снижение стоимости заявки (CPL) на 38% за 3 недели',
        'Конверсия лендинга выросла с 1,9% до 4,7%',
        'Полная загрузка боксов на неделю вперёд'
      ]
    },
    tv: {
      niche: 'Сеть мебельных салонов · ТВ-экраны и наружка (демо)',
      title: 'Охватная кампания на ТВ-экранах в ТЦ и билбордах',
      task: 'Выход в новый район города и необходимость быстро познакомить жителей с брендом.',
      solution: 'Подобрали 6 торговых центров с ТВ-экранами и 8 щитов наружной рекламы, сделали лаконичный видеоролик и макеты.',
      results: [
        '+42% брендовых запросов в поиске по Ростову',
        'Рост входящего трафика в салон в выходные дни',
        'Единая связка офлайн-охвата с ретаргетингом в сети'
      ]
    }
  };

  const modal = document.getElementById('caseModal');
  const modalNiche = document.getElementById('modalNiche');
  const modalTitle = document.getElementById('modalTitle');
  const modalTask = document.getElementById('modalTask');
  const modalSolution = document.getElementById('modalSolution');
  const modalResults = document.getElementById('modalResults');
  const modalCta = document.getElementById('modalCta');
  let lastFocused = null;

  const openModal = (key) => {
    const data = CASES[key];
    if (!data || !modal) return;
    lastFocused = document.activeElement;
    modalNiche.textContent = data.niche;
    modalTitle.textContent = data.title;
    modalTask.textContent = data.task;
    modalSolution.textContent = data.solution;
    modalResults.innerHTML = data.results.map((item) => `<li>${item}</li>`).join('');
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    const dialog = modal.querySelector('.modal__dialog');
    if (dialog) dialog.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  document.querySelectorAll('[data-case]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.case));
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', closeModal);
  });

  if (modalCta) {
    modalCta.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- Contact Form Validation (Demo) ---------- */
  const form = document.getElementById('contactForm');
  const nameInput = document.getElementById('clientName');
  const phoneInput = document.getElementById('clientPhone');
  const consentInput = document.getElementById('clientConsent');
  const errorName = document.getElementById('errorName');
  const errorPhone = document.getElementById('errorPhone');
  const errorConsent = document.getElementById('errorConsent');
  const formSuccess = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;

      errorName.textContent = '';
      errorPhone.textContent = '';
      errorConsent.textContent = '';

      if (!nameInput.value.trim()) {
        errorName.textContent = 'Укажите ваше имя.';
        firstInvalid = firstInvalid || nameInput;
      }

      const digits = phoneInput.value.replace(/\D/g, '');
      if (digits.length < 7) {
        errorPhone.textContent = 'Укажите корректный телефон или контакт.';
        firstInvalid = firstInvalid || phoneInput;
      }

      if (!consentInput.checked) {
        errorConsent.textContent = 'Подтвердите согласие на обработку демо-заявки.';
        firstInvalid = firstInvalid || consentInput;
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      if (formSuccess) {
        formSuccess.hidden = false;
      }
      form.reset();
    });
  }
})();
