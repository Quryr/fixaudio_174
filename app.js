'use strict';

(() => {
  /* ══ 1. HERO BENCH VIEW SWITCHER ══ */
  const HERO_VIEWS = [
    {
      tag: 'BENCH // DL AUDIO GRYPHON PRO 2.2000',
      spec: '4 ТОРОИДА · 2×2000W',
      mode: 'ВСКРЫТЫЙ МОНОБЛОК',
      src: 'img/vk/dl-inside.jpg',
      alt: 'Вскрытый усилитель DL Audio Gryphon Pro 2.2000 на столе мастера'
    },
    {
      tag: 'BENCH // ПЛАТА БП 04-144-317-7 VER:1.8',
      spec: '3× MOSFET + ТОРОИД',
      mode: 'ПОСЛЕ КЗ ПО ПИТАНИЮ',
      src: 'img/vk/mosfet-burn.jpg',
      alt: 'Сгоревшие силовые MOSFET на плате блока питания усилителя'
    },
    {
      tag: 'BENCH // МАКРО SMD IC13 / D27 / R127',
      spec: 'ДРАЙВЕРНЫЙ КАСКАД',
      mode: 'ПАЙКА SMD ПОД ЛУПОЙ',
      src: 'img/vk/smd-macro.jpg',
      alt: 'Макро синей платы усилителя со сгоревшими SMD-элементами IC13 и D27'
    }
  ];

  const heroImg = document.getElementById('heroBenchImg');
  const heroTag = document.getElementById('heroBenchTag');
  const heroSpec = document.getElementById('heroBenchSpec');
  const heroMode = document.getElementById('heroBenchMode');
  const heroSwitches = document.querySelectorAll('[data-hero-view]');

  heroSwitches.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.heroView);
      const v = HERO_VIEWS[idx];
      if (!v) return;
      heroSwitches.forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      heroImg.classList.add('is-swapping');
      window.setTimeout(() => {
        heroImg.src = v.src;
        heroImg.alt = v.alt;
        heroTag.textContent = v.tag;
        heroSpec.textContent = v.spec;
        heroMode.textContent = v.mode;
        heroImg.classList.remove('is-swapping');
      }, 100);
    });
  });

  /* ══ 2. SIGNATURE FEATURE: LIVE 60FPS CANVAS OSCILLOSCOPE BENCH ══ */
  const SYMPTOMS = [
    {
      id: 'protect',
      modeLabel: 'FAULT: PROTECT_RAIL',
      ch1Text: 'CH1: 0.0 V (DC FAULT)',
      ch2Text: 'CH2: SHUTDOWN',
      freqText: '0 Hz · ЗАЩИТА БП',
      leds: { pwr: 'green', prt: 'amber', clip: null, load: 'green' },
      photo: 'img/vk/mosfet-burn.jpg',
      photoAlt: 'Выгоревшие транзисторы MOSFET на чёрной плате усилителя',
      priceTag: 'РЕМОНТ ОТ 1 500 ₽ · ДИАГНОСТИКА 0 ₽',
      title: 'Пробой ключей БП или выходного каскада',
      cause: 'Причина: короткое замыкание силовых MOSFET преобразователя, прогар дорожек или выгорание выходных транзисторов после перегрузки/просада питания.',
      fix: 'Что делаем: выявляем пробитое плечо, восстанавливаем прогоревшие дорожки медными шинами, ставим оригинальные транзисторы и прогоняем усилитель на стенде.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Горит PROTECT / не включается' }
    },
    {
      id: 'clip',
      modeLabel: 'FAULT: HARD_CLIPPING',
      ch1Text: 'CH1: CLIPPING (+18% THD)',
      ch2Text: 'CH2: OVERLOAD',
      freqText: '60 Hz · КЛИП НА БАСЕ',
      leds: { pwr: 'green', prt: null, clip: 'amber', load: 'green' },
      photo: 'img/vk/heatsink-burn.jpg',
      photoAlt: 'Обугленный выходной транзистор на радиаторе синей платы усилителя',
      priceTag: 'УСИЛИТЕЛЬ ОТ 1 500 ₽ · КАТУШКА ОТ 2 000 ₽',
      title: 'Клиппинг, просадки питания или подгоревшая катушка',
      cause: 'Причина: «уставшие» конденсаторы БП, перегрев выходного транзистора на радиаторе либо протёртая звуковая катушка сабвуфера от клипа.',
      fix: 'Что делаем: проверяем форму волны осциллографом, меняем просевшие ёмкости и ключи, а при хрипе сабвуфера — перематываем или меняем катушку с центровкой.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Клиппинг, хрип, потеря мощности' }
    },
    {
      id: 'noise',
      modeLabel: 'FAULT: HF_NOISE_CRACKLE',
      ch1Text: 'CH1: NOISE +4.2 mV',
      ch2Text: 'CH2: INTERMITTENT',
      freqText: '1 000 Hz · ПОМЕХИ И ФОН',
      leds: { pwr: 'green', prt: null, clip: null, load: 'green' },
      photo: 'img/vk/cold-solder.jpg',
      photoAlt: 'Макро холодной пайки и окисления на обратной стороне синей платы',
      priceTag: 'РЕМОНТ ОТ 1 500 ₽ · СРОК 3–5 ДНЕЙ',
      title: '«Холодная» пайка, микротрещины и влага',
      cause: 'Причина: вибрация в авто рвёт пайку вокруг силовых клемм +12V/REM/GND, а влага под сиденьем вызывает окисление дорожек платы.',
      fix: 'Что делаем: отмываем плату от окислов, пропаиваем силовые полигоны и входные разъёмы, защищаем узлы и тестируем на вибрацию и прогрев.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Фон, треск, наводки, пропадает звук' }
    },
    {
      id: 'dead_ch',
      modeLabel: 'FAULT: CH2_OPEN_DRIVER',
      ch1Text: 'CH1: 14.2 Vrms (OK)',
      ch2Text: 'CH2: 0.0 V (МЁРТВ)',
      freqText: '1 000 Hz · ОДИН КАНАЛ',
      leds: { pwr: 'green', prt: null, clip: null, load: 'green' },
      photo: 'img/vk/smd-macro.jpg',
      photoAlt: 'Выгоревшие SMD элементы IC13 D27 R127 на плате усилителя',
      priceTag: 'УСИЛИТЕЛЬ ОТ 1 500 ₽ · ДИНАМИК ОТ 800 ₽',
      title: 'Выгоревший SMD-драйвер канала или катушка ВЧ/СЧ',
      cause: 'Причина: обрыв SMD-резисторов, диодов и драйверной микросхемы одного плеча (как IC13/D27) либо обрыв катушки динамика / твитера.',
      fix: 'Что делаем: подбираем точные номиналы SMD, восстанавливаем оба канала до равного уровня сигнала или меняем катушку/купол динамика.',
      preset: { device: 'Динамик / твитер', symptom: 'Сгорела или протёрта катушка / молчит канал' }
    },
    {
      id: 'clean',
      modeLabel: 'STATUS: BENCH_PASS_OK',
      ch1Text: 'CH1: 18.4 Vrms (CLEAN)',
      ch2Text: 'CH2: 18.4 Vrms (SYNC)',
      freqText: '1 000 Hz · ЧИСТЫЙ СИНУС',
      leds: { pwr: 'green', prt: null, clip: null, load: 'green' },
      photo: 'img/vk/bench-psu.jpg',
      photoAlt: 'Сабвуфер Hannibal на стенде рядом с лабораторным блоком питания 14.42 В',
      priceTag: 'ФИНАЛЬНАЯ ПРОВЕРКА НА СТЕНДЕ · 14.42 В',
      title: 'Чистая синусоида под эквивалентом нагрузки',
      cause: 'Каждый отремонтированный усилитель проходит длительный прогон на стенде от лабораторного БП с контролем температуры и отсутствия клиппинга.',
      fix: 'Для клиентов из других городов снимаем видео работы вашего усилителя под нагрузкой перед отправкой СДЭКом или Почтой.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Горит PROTECT / не включается' }
    }
  ];

  let activeSymIdx = 0;
  let scopeGain = 0.72;
  let scopeTime = 2.5;
  let scopeFrozen = false;
  let scopePhase = 0;
  let scopeVisible = true;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const canvas = document.getElementById('scopeCanvas');
  const ctx = canvas.getContext('2d');
  const scopeModeLabel = document.getElementById('scopeModeLabel');
  const scopeCh1Readout = document.getElementById('scopeCh1Readout');
  const scopeCh2Readout = document.getElementById('scopeCh2Readout');
  const scopeFreqReadout = document.getElementById('scopeFreqReadout');
  const scopeGainReadout = document.getElementById('scopeGainReadout');
  const scopeGainSlider = document.getElementById('scopeGainSlider');
  const scopeTimeSlider = document.getElementById('scopeTimeSlider');
  const scopeFreezeBtn = document.getElementById('scopeFreezeBtn');

  const ledPwr = document.getElementById('ledPwr');
  const ledPrt = document.getElementById('ledPrt');
  const ledClip = document.getElementById('ledClip');
  const ledLoad = document.getElementById('ledLoad');

  const diagPhoto = document.getElementById('diagPhoto');
  const diagPrice = document.getElementById('diagPrice');
  const diagTitle = document.getElementById('diagTitle');
  const diagCause = document.getElementById('diagCause');
  const diagFix = document.getElementById('diagFix');
  const symBtns = document.querySelectorAll('[data-sym]');
  const applySymptomBtn = document.getElementById('applySymptomBtn');

  function setLed(el, state) {
    el.classList.remove('is-on-green', 'is-on-amber');
    if (state === 'green') el.classList.add('is-on-green');
    if (state === 'amber') el.classList.add('is-on-amber');
  }

  function applySymptom(idx) {
    const s = SYMPTOMS[idx];
    if (!s) return;
    activeSymIdx = idx;

    symBtns.forEach((b, i) => {
      const active = i === idx;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });

    scopeModeLabel.textContent = s.modeLabel;
    scopeCh1Readout.textContent = s.ch1Text;
    scopeCh2Readout.textContent = s.ch2Text;
    scopeFreqReadout.textContent = s.freqText;

    setLed(ledPwr, s.leds.pwr);
    setLed(ledPrt, s.leds.prt);
    setLed(ledClip, s.leds.clip);
    setLed(ledLoad, s.leds.load);

    diagPhoto.src = s.photo;
    diagPhoto.alt = s.photoAlt;
    diagPrice.textContent = s.priceTag;
    diagTitle.textContent = s.title;
    diagCause.textContent = s.cause;
    diagFix.textContent = s.fix;

    drawScopeFrame(true);
  }

  function drawScopeFrame(forceOnce = false) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width));
    const h = Math.max(200, Math.round(rect.height));

    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Background CRT phosphor dark
    ctx.fillStyle = '#060D09';
    ctx.fillRect(0, 0, w, h);

    // Precision 10x6 Graticule Grid
    ctx.strokeStyle = 'rgba(34, 223, 133, 0.11)';
    ctx.lineWidth = 1;
    const cols = 10;
    const rows = 6;
    for (let i = 1; i < cols; i++) {
      const x = Math.round((w / cols) * i) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const y = Math.round((h / rows) * j) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Center Axis Crosshair
    ctx.strokeStyle = 'rgba(34, 223, 133, 0.22)';
    ctx.beginPath();
    ctx.moveTo(0, Math.round(h / 2) + 0.5);
    ctx.lineTo(w, Math.round(h / 2) + 0.5);
    ctx.stroke();

    const mode = SYMPTOMS[activeSymIdx].id;
    const midY = h / 2;
    const amp = (h * 0.34) * scopeGain;
    const freq = (0.015 * scopeTime);

    // Helper to draw trace
    function strokeTrace(color, glow, yFn) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.1;
      ctx.shadowColor = glow;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const y = yFn(x);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (mode === 'protect') {
      // Flatlined DC protection fault with brief voltage spike pulse
      strokeTrace('#F26422', 'rgba(242, 100, 34, 0.7)', (x) => {
        const t = x * 0.03 + scopePhase * 2;
        const pulse = Math.abs(Math.sin(t * 0.25)) > 0.985 ? -amp * 0.65 : 0;
        return midY + 18 + pulse + (Math.sin(x * 0.6) * 0.8);
      });
      strokeTrace('rgba(34, 223, 133, 0.35)', 'transparent', () => midY - 22);
    } else if (mode === 'clip') {
      // Hard-clipped flat-top sine wave
      const clipLimit = h * 0.19;
      strokeTrace('#F26422', 'rgba(242, 100, 34, 0.65)', (x) => {
        const raw = Math.sin(x * freq + scopePhase) * amp * 1.65;
        return midY + Math.max(-clipLimit, Math.min(clipLimit, raw));
      });
      strokeTrace('rgba(34, 223, 133, 0.28)', 'transparent', (x) => {
        return midY + Math.sin(x * freq + scopePhase) * amp * 0.72;
      });
    } else if (mode === 'noise') {
      // Sine wave corrupted with high-frequency crackle & dropout
      strokeTrace('#22DF85', 'rgba(34, 223, 133, 0.65)', (x) => {
        const base = Math.sin(x * freq + scopePhase) * amp * 0.8;
        const hf = Math.sin(x * 0.43 + scopePhase * 9) * 10 * scopeGain
                 + Math.cos(x * 0.89 - scopePhase * 13) * 7 * scopeGain;
        const drop = Math.sin(x * 0.012 + scopePhase * 0.8) > 0.72 ? 0.15 : 1;
        return midY + (base + hf) * drop;
      });
      strokeTrace('rgba(242, 100, 34, 0.55)', 'rgba(242, 100, 34, 0.4)', (x) => {
        const spike = Math.sin(x * 0.67 + scopePhase * 11) * 6;
        return midY + Math.sin(x * freq + scopePhase + 0.5) * amp * 0.45 + spike;
      });
    } else if (mode === 'dead_ch') {
      // CH1 healthy emerald sine, CH2 flatlined dead amber rail
      strokeTrace('#22DF85', 'rgba(34, 223, 133, 0.7)', (x) => {
        return midY + Math.sin(x * freq + scopePhase) * amp;
      });
      strokeTrace('#F26422', 'rgba(242, 100, 34, 0.55)', (x) => {
        return midY + Math.sin(x * 0.35) * 1.1;
      });
    } else {
      // Clean synchronized stereo sine waves
      strokeTrace('#22DF85', 'rgba(34, 223, 133, 0.75)', (x) => {
        return midY + Math.sin(x * freq + scopePhase) * amp;
      });
      strokeTrace('rgba(34, 223, 133, 0.42)', 'rgba(34, 223, 133, 0.25)', (x) => {
        return midY + Math.sin(x * freq + scopePhase + 0.65) * amp * 0.76;
      });
    }

    ctx.restore();

    if (!forceOnce && !scopeFrozen && !reducedMotion) {
      scopePhase += 0.055;
    }
  }

  let rafId = null;
  function loopScope() {
    if (scopeVisible && !scopeFrozen && !reducedMotion) {
      drawScopeFrame(false);
      rafId = window.requestAnimationFrame(loopScope);
    } else {
      rafId = null;
    }
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      scopeVisible = entries[0].isIntersecting;
      if (scopeVisible && !rafId && !scopeFrozen && !reducedMotion) {
        loopScope();
      }
    }, { threshold: 0.05 });
    io.observe(canvas);
  }

  symBtns.forEach((btn) => {
    btn.addEventListener('click', () => applySymptom(Number(btn.dataset.sym)));
  });

  scopeGainSlider.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    scopeGain = pct / 100;
    scopeGainReadout.textContent = `GAIN: ${pct}%`;
    drawScopeFrame(true);
  });

  scopeTimeSlider.addEventListener('input', (e) => {
    scopeTime = Number(e.target.value);
    drawScopeFrame(true);
  });

  scopeFreezeBtn.addEventListener('click', () => {
    scopeFrozen = !scopeFrozen;
    scopeFreezeBtn.classList.toggle('is-frozen', scopeFrozen);
    scopeFreezeBtn.setAttribute('aria-pressed', String(scopeFrozen));
    if (!scopeFrozen && scopeVisible && !rafId && !reducedMotion) {
      loopScope();
    }
  });

  /* ══ 3. DELIVERY MODE SWITCHER (RF vs MAGNITOGORSK) ══ */
  const DELIVERY_MODES = {
    rf: [
      { code: '01', title: 'Пишете модель и симптом', text: 'Скидываете в ВК модель усилителя или сабвуфера и что случилось — предварительно оцениваем целесообразность и согласуем отправку.' },
      { code: '02', title: 'Отправляете СДЭК / Почтой / ТК', text: 'Работаем с любыми почтовыми отправлениями и транспортными компаниями по всей России. Упаковываете по чек-листу ниже.' },
      { code: '03', title: 'Диагностика 0 ₽ и ремонт 3–5 дней', text: 'Вскрываем на верстаке, находим причину, согласуем точную стоимость до пайки и восстанавливаем на оригинальных запчастях.' },
      { code: '04', title: 'Видео стенда и отправка обратно', text: 'Проверяем под эквивалентом нагрузки и осциллографом, отправляем видеоотчёт и высылаем технику обратно удобной ТК.' }
    ],
    mgn: [
      { code: '01', title: 'Звоните за час до приезда', text: 'Согласуем время заранее в ЛС ВК или по номеру +7 (919) 113-59-14 (после 21:00 телефон не отвечает).' },
      { code: '02', title: 'Привозите технику в Магнитогорске', text: 'Принимаем усилители, моноблоки, сабвуферы, динамики и твитеры. Осмотр и первичная оценка сразу при приёме.' },
      { code: '03', title: 'Ремонт на стенде за 3–5 дней', text: 'При согласии на ремонт диагностика 0 ₽. Ремонтируем платы, перематываем катушки и проверяем сигнал осциллографом.' },
      { code: '04', title: 'Забираете готовую технику', text: 'Уведомляем о готовности; бесплатное хранение 14 дней (с 15-го дня — 20 ₽/сутки). Проверка работы при выдаче.' }
    ]
  };

  const deliveryStepsEl = document.getElementById('deliverySteps');
  const delivBtns = document.querySelectorAll('[data-deliv-mode]');

  function renderDelivery(mode) {
    const items = DELIVERY_MODES[mode] || DELIVERY_MODES.rf;
    deliveryStepsEl.innerHTML = items.map((st) => `
      <li class="step-card">
        <span class="step-code">${st.code}</span>
        <h3>${st.title}</h3>
        <p>${st.text}</p>
      </li>
    `).join('');
  }

  delivBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      delivBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderDelivery(btn.dataset.delivMode);
    });
  });

  /* ══ 4. 12 REAL PCB & BENCH WORKS (3 WIDE LANDSCAPE + 9 STANDARD = 5 FULL ROWS) ══ */
  const WORKS = [
    {
      id: '01',
      cat: 'amps',
      catLabel: 'УСИЛИТЕЛИ',
      wide: true,
      title: 'DL Audio Gryphon Pro 2.2000 — вскрытие и ремонт БП',
      tag: '2×2000W',
      node: '4 тороида и силовые ключи',
      price: 'от 1 500 ₽',
      src: 'img/vk/dl-inside.jpg',
      desc: 'Мощный усилитель DL Audio Gryphon Pro 2.2000 на верстаке: проверка преобразователя питания с четырьмя тороидами, силовых шин и выходных транзисторов.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Горит PROTECT / не включается' }
    },
    {
      id: '02',
      cat: 'pcb',
      catLabel: 'ПЛАТЫ И ПАЙКА',
      wide: false,
      title: 'Три взорвавшихся MOSFET БП (VER:1.8)',
      tag: 'PROTECT',
      node: 'Силовые ключи БП + затворы',
      price: 'от 1 500 ₽',
      src: 'img/vk/mosfet-burn.jpg',
      desc: 'Классический выход из строя преобразователя: разорваны три силовых MOSFET и выгорели затворные резисторы рядом с тороидальным трансформатором.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Горит PROTECT / не включается' }
    },
    {
      id: '03',
      cat: 'pcb',
      catLabel: 'ПЛАТЫ И ПАЙКА',
      wide: false,
      title: 'Восстановление прогоревшей платы медными шинами',
      tag: 'ДОРОЖКИ T1',
      node: 'Текстолит под тороидом T1',
      price: 'от 1 500 ₽',
      src: 'img/vk/copper-repair.jpg',
      desc: 'Удалили обугленный текстолит вокруг тороида T1, восстановили выгоревшие силовые дорожки медными перемычками и заменили сгоревшие транзисторы.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Горит PROTECT / не включается' }
    },
    {
      id: '04',
      cat: 'pcb',
      catLabel: 'ПЛАТЫ И ПАЙКА',
      wide: false,
      title: 'Пробитый транзистор на радиаторе синей платы',
      tag: 'КЗ ВЫХОДА',
      node: 'Выходной каскад TO-220',
      price: 'от 1 500 ₽',
      src: 'img/vk/heatsink-burn.jpg',
      desc: 'Обугленный силовой транзистор под прижимной планкой с термопастой. Замена комплементарной пары и обвязки с проверкой тока покоя.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Клиппинг, хрип, потеря мощности' }
    },
    {
      id: '05',
      cat: 'pcb',
      catLabel: 'ПЛАТЫ И ПАЙКА',
      wide: false,
      title: 'Микротрещины «холодной» пайки и окисление',
      tag: 'ФОН / ХРИП',
      node: 'Обратная сторона синей платы',
      price: 'от 1 500 ₽',
      src: 'img/vk/cold-solder.jpg',
      desc: 'Кольцевые трещины припоя вокруг силовых выводов вызывают периодический хрип и отключение. Полная отмывка и пропайка платы.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Фон, треск, наводки, пропадает звук' }
    },
    {
      id: '06',
      cat: 'pcb',
      catLabel: 'ПЛАТЫ И ПАЙКА',
      wide: true,
      title: 'Макро выгорания SMD-драйвера (IC13 / D27 / R127)',
      tag: 'SMD ПАЙКА',
      node: 'Драйверный каскад канала',
      price: 'от 1 500 ₽',
      src: 'img/vk/smd-macro.jpg',
      desc: 'Точечная замена выгоревшей микросхемы IC13, диода D27 и SMD-резисторов в обвязке драйвера канала.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Сгорела или протёрта катушка / молчит канал' }
    },
    {
      id: '07',
      cat: 'amps',
      catLabel: 'УСИЛИТЕЛИ',
      wide: false,
      title: 'Терминалы +12V / REM / GND и индикатор PWR/PRT',
      tag: 'МОНОБЛОК',
      node: 'Силовые клеммы и обдув',
      price: 'от 1 500 ₽',
      src: 'img/vk/pwr-terminals.jpg',
      desc: 'Пропайка силовых полигонов питания моноблока после отслоения контактов и чистка узла охлаждения.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Фон, треск, наводки, пропадает звук' }
    },
    {
      id: '08',
      cat: 'amps',
      catLabel: 'УСИЛИТЕЛИ',
      wide: false,
      title: 'Диагностика и восстановление MAGNUM PA-80W',
      tag: 'MAGNUM',
      node: 'Конденсаторы и питание',
      price: 'от 1 500 ₽',
      src: 'img/vk/magnum-amp.jpg',
      desc: 'Проверка цепей питания, замена уставших конденсаторов и резисторов, чистка контактов и финальный прогон под нагрузкой.',
      preset: { device: 'Автоусилитель / моноблок', symptom: 'Клиппинг, хрип, потеря мощности' }
    },
    {
      id: '09',
      cat: 'amps',
      catLabel: 'УСИЛИТЕЛИ',
      wide: false,
      title: 'Подсидельный активный сабвуфер УРАЛ после влаги',
      tag: 'УРАЛ',
      node: 'Чистка платы от окислов',
      price: 'от 1 500 ₽',
      src: 'img/vk/ural-sub.jpg',
      desc: 'Восстановление компактного активного сабвуфера под сиденье после попадания влаги и дорожной грязи.',
      preset: { device: 'Активный сабвуфер (под сиденье)', symptom: 'Фон, треск, наводки, пропадает звук' }
    },
    {
      id: '10',
      cat: 'subs',
      catLabel: 'САБВУФЕРЫ',
      wide: false,
      title: 'Перемотка протёртой катушки Machete Fight',
      tag: 'MACHETE',
      node: 'Звуковая катушка и зазор',
      price: 'от 2 500 ₽',
      src: 'img/vk/machete-sub.jpg',
      desc: 'Устранение хрипа на басе: разборка, перемотка звуковой катушки с контролем сопротивления каждого слоя и сушка лака.',
      preset: { device: 'Сабвуфер', symptom: 'Сгорела или протёрта катушка / молчит канал' }
    },
    {
      id: '11',
      cat: 'subs',
      catLabel: 'САБВУФЕРЫ',
      wide: false,
      title: 'Сборка Hannibal в струбцинах + стенд 14.42 В',
      tag: 'HANNIBAL',
      node: 'Проклейка подвеса и ЛБП',
      price: 'от 2 000 ₽',
      src: 'img/vk/bench-psu.jpg',
      desc: 'Точная центровка и проклейка диффузора сабвуфера Alphard Hannibal термостойким клеем на стенде рядом с лабораторным БП 14.42 В.',
      preset: { device: 'Сабвуфер', symptom: 'Сгорела или протёрта катушка / молчит канал' }
    },
    {
      id: '12',
      cat: 'subs',
      catLabel: 'САБВУФЕРЫ',
      wide: true,
      title: 'Верстак: Hannibal, Dynamic State, Machete и замеры клещами',
      tag: 'АВТОЗВУК',
      node: 'Комплексный ремонт акустики',
      price: 'от 800 ₽',
      src: 'img/vk/workbench-subs.jpg',
      desc: 'Рабочий стол мастера Евгения: восстановление сабвуферов разных калибров, замеры параметров токовыми клещами и сборка под задачи владельца.',
      preset: { device: 'Сабвуфер', symptom: 'Клиппинг, хрип, потеря мощности' }
    }
  ];

  let visibleWorks = [...WORKS];
  let lbIdx = 0;

  const worksGrid = document.getElementById('worksGrid');
  const filterBtns = document.querySelectorAll('[data-filter]');

  function renderWorks(filter) {
    visibleWorks = filter === 'all' ? WORKS : WORKS.filter((w) => w.cat === filter);
    worksGrid.innerHTML = visibleWorks.map((item, idx) => {
      const wideClass = filter === 'all' && item.wide ? ' is-wide' : '';
      return `
        <button class="work-card${wideClass}" type="button" data-work-idx="${idx}">
          <div class="work-media">
            <img src="${item.src}" alt="${item.title}" loading="lazy">
            <span class="work-idx">#${item.id}</span>
          </div>
          <div class="work-meta">
            <h3 class="work-title">${item.title}</h3>
            <span class="work-tag">${item.tag}</span>
          </div>
        </button>
      `;
    }).join('');

    worksGrid.querySelectorAll('.work-card').forEach((card) => {
      card.addEventListener('click', () => openLightbox(Number(card.dataset.workIdx)));
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderWorks(btn.dataset.filter);
    });
  });

  /* ── Lightbox ── */
  const lightbox = document.getElementById('lightbox');
  const lbCounter = document.getElementById('lbCounter');
  const lbImg = document.getElementById('lbImg');
  const lbCat = document.getElementById('lbCat');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbNode = document.getElementById('lbNode');
  const lbPrice = document.getElementById('lbPrice');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  const lbOrderBtn = document.getElementById('lbOrderBtn');

  function updateLightbox(idx) {
    const total = visibleWorks.length;
    lbIdx = (idx + total) % total;
    const item = visibleWorks[lbIdx];
    if (!item) return;

    lbCounter.textContent = `${String(lbIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCat.textContent = item.catLabel;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
    lbNode.textContent = item.node;
    lbPrice.textContent = item.price;
  }

  function openLightbox(idx) {
    updateLightbox(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  lbPrev.addEventListener('click', () => updateLightbox(lbIdx - 1));
  lbNext.addEventListener('click', () => updateLightbox(lbIdx + 1));
  document.querySelectorAll('[data-lb-close]').forEach((el) => el.addEventListener('click', closeLightbox));

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') updateLightbox(lbIdx - 1);
    if (e.key === 'ArrowRight') updateLightbox(lbIdx + 1);
  });

  /* ══ 5. INTERACTIVE ORDER & SHIPPING BRIEF → VK ══ */
  const orderState = {
    device: 'Автоусилитель / моноблок',
    symptom: 'Горит PROTECT / не включается',
    shipping: 'Доставка СДЭК / Почтой / ТК из другого города',
    model: ''
  };

  const orderModelInput = document.getElementById('orderModelInput');
  const ticketPrice = document.getElementById('ticketPrice');
  const ticketPreview = document.getElementById('ticketPreview');
  const sendVkBtn = document.getElementById('sendVkBtn');
  const copyBtn = document.getElementById('copyBtn');
  const copyBtnText = document.getElementById('copyBtnText');

  function getEstimatedPrice() {
    if (orderState.device === 'Сабвуфер') return 'от 2 000 ₽';
    if (orderState.device === 'Динамик / твитер') return 'от 800 ₽';
    return 'от 1 500 ₽';
  }

  function buildOrderMessage() {
    const lines = [
      'Евгений, добрый день! Нужен ремонт:',
      `• Техника: ${orderState.device}`,
      `• Симптом: ${orderState.symptom}`,
      `• Передача: ${orderState.shipping}`
    ];
    if (orderState.model.trim()) {
      lines.push(`• Модель / город: ${orderState.model.trim()}`);
    }
    lines.push('Подскажите, пожалуйста, по срокам и куда отправлять/подвозить?');
    return lines.join('\n');
  }

  function syncOrderUI() {
    document.querySelectorAll('.chip-grid').forEach((grid) => {
      const key = grid.dataset.group;
      const val = orderState[key];
      grid.querySelectorAll('.chip').forEach((chip) => {
        chip.classList.toggle('is-active', chip.dataset.val === val);
      });
    });
    ticketPrice.textContent = getEstimatedPrice();
    ticketPreview.textContent = buildOrderMessage();
  }

  function jumpWithPreset(preset) {
    if (!preset) return;
    if (preset.device) orderState.device = preset.device;
    if (preset.symptom) orderState.symptom = preset.symptom;
    syncOrderUI();
    document.getElementById('order').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  document.querySelectorAll('.chip-grid').forEach((grid) => {
    const key = grid.dataset.group;
    grid.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        orderState[key] = chip.dataset.val;
        syncOrderUI();
      });
    });
  });

  orderModelInput.addEventListener('input', (e) => {
    orderState.model = e.target.value;
    syncOrderUI();
  });

  async function copyOrderText() {
    const txt = buildOrderMessage();
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
  }

  copyBtn.addEventListener('click', async () => {
    await copyOrderText();
    copyBtnText.textContent = 'Текст скопирован ✓';
    window.setTimeout(() => {
      copyBtnText.textContent = 'Скопировать текст заявки';
    }, 2200);
  });

  sendVkBtn.addEventListener('click', () => {
    copyOrderText();
  });

  applySymptomBtn.addEventListener('click', () => {
    jumpWithPreset(SYMPTOMS[activeSymIdx].preset);
  });

  lbOrderBtn.addEventListener('click', () => {
    const item = visibleWorks[lbIdx];
    closeLightbox();
    if (item && item.preset) jumpWithPreset(item.preset);
  });

  /* ══ 6. MOBILE DRAWER ══ */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function toggleDrawer(open) {
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    burgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burgerBtn.addEventListener('click', () => toggleDrawer(true));
  document.querySelectorAll('[data-close-drawer]').forEach((el) => el.addEventListener('click', () => toggleDrawer(false)));

  /* ══ INIT ══ */
  applySymptom(0);
  renderDelivery('rf');
  renderWorks('all');
  syncOrderUI();
  if (!reducedMotion) {
    loopScope();
  }
})();
