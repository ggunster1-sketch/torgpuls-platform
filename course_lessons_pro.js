(function() {
  window.getTutorReply = function(q) {
    const t = (q || '').toLowerCase().trim();
    if (!t) return 'Введите термин или тему (например: FBO, LSI, ДРР, выкуп, налог, УПД, Честный знак).';
    if (t.includes('lsi') || t.includes('ключ') || t.includes('seo')) return '📚 <strong>Методист «ТОРГПУЛЬС» (SEO и LSI):</strong> В заголовок (25–60 симв.) ставим 2 главных ВЧ-ключа без повторов слов. А фразы «плотный футер», «подарок подруге», «на высокий рост» вшиваем в характеристики и описание.';
    if (t.includes('fbo') || t.includes('склад') || t.includes('локализац')) return '📦 <strong>Методист «ТОРГПУЛЬС» (Логистика):</strong> Отгружайте товар по FBO минимум на 3–4 региональных склада (Центр, Поволжье, Юг, Урал) — это поднимет индекс локализации и даст скидку до 40% на логистику.';
    if (t.includes('юнит') || t.includes('прибыл') || t.includes('выкуп') || t.includes('налог')) return '💰 <strong>Методист «ТОРГПУЛЬС» (Финансы):</strong> Учитывайте % выкупа (в одежде ~40%, обратная логистика 50 ₽). Налог УСН 6% платится со всей суммы продаж покупателям (до вычета комиссий МП).';
    if (t.includes('реклам') || t.includes('дрр') || t.includes('арк')) return '🚀 <strong>Методист «ТОРГПУЛЬС» (Реклама АРК):</strong> Запускайте авторекламу только после 100% заполнения характеристик и первых 3–5 отзывов. Ежедневно чистите нерелевантные кластеры и держите ДРР в рамках 7–10%.';
    return '📚 <strong>Методист школы «ТОРГПУЛЬС»:</strong> Выберите тему: <em>SEO и LSI</em>, <em>юнит-экономика и налоги</em>, <em>склады FBO</em>, <em>реклама АРК и ДРР</em> или <em>Честный знак / УПД</em>.';
  };

  if (window.COURSES_DB && window.COURSES_DB.design) {
    window.COURSES_DB.design.lessons[0].steps = Array.of(
      { q: 'Шаг 1 (Геометрия 3:4): Ширина макета 900 px, отступы по бокам по 60 px. Чему равна ширина безопасной рабочей зоны в пикселях?', type: 'num', ph: 'Введите число в px', check: v => Number(v) === 780, err: 'Вычтите оба боковых отступа (60 + 60 = 120 px) из 900 px.' },
      { q: 'Шаг 2 (Ограничения интерфейса): Сколько пикселей в нижней части слайда 900×1200 px перекрывают плашки цены, рейтинга и доставки WB/Ozon?', type: 'num', ph: 'Введите высоту нижней красной зоны в px', check: v => Number(v) === 160, err: 'Нижняя красная зона интерфейса составляет 160 px — не ставьте туда текст.' }
    );
    window.COURSES_DB.design.lessons[3].t = 'Модуль 4. Студийная ретушь, светотень и создание интерьерных сцен в Figma';
    window.COURSES_DB.design.lessons[3].theory = `<strong>Как дизайнер создает дорогой визуал без аренды фотостудии:</strong><br>
      Снимите товар при ровном дневном свете, аккуратно отделите от фона и поместите в студийную сцену с проработкой светотени и цветовых рефлексов.<br>
      <svg viewBox="0 0 420 120" style="width:100%;max-width:460px;height:auto;margin:10px 0;border-radius:10px;border:1px solid #cbd5e1;background:#fff;">
        <rect x="10" y="10" width="190" height="100" rx="8" fill="#fef2f2" stroke="#fca5a5"/><text x="20" y="30" fill="#b91c1c" font-size="11" font-weight="bold">❌ Слабый макет (CTR 1,6%)</text><text x="20" y="50" fill="#7f1d1d" font-size="10">• Товар без контактной тени</text><text x="20" y="68" fill="#7f1d1d" font-size="10">• Разное направление света</text><text x="20" y="86" fill="#7f1d1d" font-size="10">• Мелкий шрифт 24 pt</text>
        <rect x="220" y="10" width="190" height="100" rx="8" fill="#ecfdf5" stroke="#6ee7b7"/><text x="230" y="30" fill="#065f46" font-size="11" font-weight="bold">✅ Лидер ТОП-10 (CTR 5,6%)</text><text x="230" y="50" fill="#064e3b" font-size="10">• Мягкая тень под товаром</text><text x="230" y="68" fill="#064e3b" font-size="10">• Цветовой рефлекс от фона</text><text x="230" y="86" fill="#064e3b" font-size="10">• Заголовок 56 pt + 2 УТП</text>
      </svg>`;
  }

  if (window.COURSES_DB && window.COURSES_DB.manager) {
    window.COURSES_DB.manager.lessons[0].theory += `<svg viewBox="0 0 440 105" style="width:100%;max-width:480px;height:auto;margin:10px 0;border-radius:10px;background:#0f172a;">
      <text x="14" y="22" fill="#93c5fd" font-size="11" font-weight="bold">СРАВНЕНИЕ СХЕМ ЛОГИСТИКИ OZON И WILDBERRIES</text>
      <rect x="14" y="32" width="130" height="60" rx="6" fill="#1e3a8a"/><text x="22" y="50" fill="#fff" font-size="10" font-weight="bold">FBO (Склад МП)</text><text x="22" y="66" fill="#bfdbfe" font-size="9">Доставка 1–2 дня</text><text x="22" y="80" fill="#34d399" font-size="9">+30% к выдаче в ТОП</text>
      <rect x="155" y="32" width="130" height="60" rx="6" fill="#1e293b"/><text x="163" y="50" fill="#fff" font-size="10" font-weight="bold">FBS (Свой склад)</text><text x="163" y="66" fill="#cbd5e1" font-size="9">Отгрузка за 24–48 ч</text><text x="163" y="80" fill="#fbbf24" font-size="9">Для теста новинок</text>
      <rect x="296" y="32" width="130" height="60" rx="6" fill="#1e293b"/><text x="304" y="50" fill="#fff" font-size="10" font-weight="bold">DBS (Своя доставка)</text><text x="304" y="66" fill="#cbd5e1" font-size="9">МП только витрина</text><text x="304" y="80" fill="#94a3b8" font-size="9">Крупногабарит</text>
    </svg>`;
    window.COURSES_DB.manager.lessons[0].steps = Array.of(
      { q: 'Шаг 1 (Выбор модели): Селлер завозит 500 ходовых товаров и хочет максимальный приоритет в поиске за счет быстрой доставки 1–2 дня. Какую модель (FBO, FBS или DBS) выбираем?', type: 'text', ph: 'Введите 3 латинские буквы', check: v => v.trim().toUpperCase() === 'FBO', err: 'Для доставки со склада маркетплейса и приоритета в выдаче выбираем FBO.' },
      { q: 'Шаг 2 (Безопасность кабинета): Можно ли менеджеру заходить в кабинет по главному номеру телефона владельца или нужно выдать отдельный доступ сотрудника (напишите: «доступ сотрудника»)?', type: 'text', ph: 'Напишите правильный способ входа', check: v => v.toLowerCase().includes('сотрудник') || v.toLowerCase().includes('отдельн') || v.toLowerCase().includes('роль'), err: 'Никогда не берите главный номер селлера — работайте только через отдельный доступ сотрудника.' }
    );
  }
  if (window.COURSES_DB && window.COURSES_DB.manager) {
    window.COURSES_DB.manager.lessons[2].theory += `<svg viewBox="0 0 440 90" style="width:100%;max-width:480px;height:auto;margin:10px 0;border-radius:10px;background:#fff;border:1px solid #cbd5e1;">
      <text x="12" y="20" fill="#0f172a" font-size="11" font-weight="bold">СТРУКТУРА ЦЕНЫ ТОВАРА 2 500 ₽ (ЮНИТ-ЭКОНОМИКА)</text>
      <rect x="12" y="30" width="116" height="24" fill="#475569"/><text x="20" y="45" fill="#fff" font-size="9" font-weight="bold">Закупка 700 ₽</text>
      <rect x="128" y="30" width="84" height="24" fill="#2563eb"/><text x="134" y="45" fill="#fff" font-size="9" font-weight="bold">МП 500 ₽</text>
      <rect x="212" y="30" width="84" height="24" fill="#d97706"/><text x="216" y="45" fill="#fff" font-size="9" font-weight="bold">Лог+Нал+ДРР</text>
      <rect x="296" y="30" width="132" height="24" fill="#0f766e"/><text x="306" y="45" fill="#fff" font-size="9" font-weight="bold">Прибыль 800 ₽ (32%)</text>
      <text x="12" y="74" fill="#475569" font-size="10">Формула: Прибыль = Цена − Закупка − Комиссия − Логистика с % выкупа − Налог − ДРР</text>
    </svg>`;
    window.COURSES_DB.manager.lessons[2].steps = Array.of(
      { q: 'Шаг 1 (Расчет маржи): Цена продажи 2 500 ₽, закупка 700 ₽, комиссия 500 ₽, логистика 150 ₽, налог 150 ₽, реклама 200 ₽. Чему равна чистая прибыль с 1 продажи в рублях?', type: 'num', ph: 'Введите прибыль в рублях', check: v => Number(v) === 800, err: 'Вычтите сумму всех расходов (1 700 ₽) из цены продажи 2 500 ₽.' },
      { q: 'Шаг 2 (Рентабельность): Сколько процентов от розничной цены 2 500 ₽ составляет чистая прибыль 800 ₽ (800 / 2500 × 100)?', type: 'num', ph: 'Введите процент маржинальности', check: v => Number(v) === 32, err: 'Разделите прибыль 800 ₽ на цену продажи 2 500 ₽ и умножьте на 100.' }
    );
  }

  if (window.COURSES_DB && window.COURSES_DB.seller) {
    window.COURSES_DB.seller.lessons[4].theory += `<svg viewBox="0 0 440 85" style="width:100%;max-width:480px;height:auto;margin:10px 0;border-radius:10px;background:#0f172a;">
      <text x="14" y="20" fill="#fbbf24" font-size="10" font-weight="bold">ЦЕПОЧКА МАРКИРОВКИ «ЧЕСТНЫЙ ЗНАК» БЕЗ ШТРАФОВ</text>
      <rect x="14" y="30" width="95" height="40" rx="6" fill="#1e293b"/><text x="20" y="54" fill="#fff" font-size="9">1. Коды DataMatrix</text>
      <text x="113" y="54" fill="#38bdf8" font-size="12">→</text>
      <rect x="128" y="30" width="95" height="40" rx="6" fill="#1e293b"/><text x="134" y="54" fill="#fff" font-size="9">2. Этикетки на товар</text>
      <text x="227" y="54" fill="#38bdf8" font-size="12">→</text>
      <rect x="242" y="30" width="90" height="40" rx="6" fill="#0f766e"/><text x="248" y="54" fill="#fff" font-size="9" font-weight="bold">3. УПД в ЭДО</text>
      <text x="336" y="54" fill="#38bdf8" font-size="12">→</text>
      <rect x="350" y="30" width="76" height="40" rx="6" fill="#2563eb"/><text x="356" y="54" fill="#fff" font-size="9">4. Склад FBO</text>
    </svg>`;
  }

  if (window.COURSES_DB && window.COURSES_DB.analyst) {
    window.COURSES_DB.analyst.lessons[0].steps = Array.of(
      { q: 'Шаг 1 (Расчет CTR): Карточка получила 8 000 показов и 320 кликов. Чему равен CTR обложки в процентах?', type: 'num', ph: 'Введите CTR в %', check: v => Number(v) === 4, err: 'Разделите 320 кликов на 8 000 показов и умножьте на 100.' },
      { q: 'Шаг 2 (Расчет CR в корзину): Из 320 кликнувших человек товар в корзину добавили 64 покупателя. Чему равна конверсия из клика в корзину (CR) в процентах?', type: 'num', ph: 'Введите CR в %', check: v => Number(v) === 20, err: 'Разделите 64 добавления в корзину на 320 кликов и умножьте на 100.' }
    );
  }
})();
