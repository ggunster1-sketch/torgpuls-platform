(function() {
  window.TARIFFS_PRO = {
    design: { id: 'design', title: 'Инфографика и дизайн карточек 3:4', price: 14900, oldPrice: 24900, monthly: 1242 },
    analyst: { id: 'analyst', title: 'Аналитика маркетплейсов и управление ДРР', price: 24900, oldPrice: 42000, monthly: 2075 },
    manager: { id: 'manager', title: 'Менеджер маркетплейсов: Ozon + Wildberries', price: 29900, oldPrice: 52000, monthly: 2492 },
    seller: { id: 'seller', title: 'Селлер с нуля: запуск собственного магазина', price: 49900, oldPrice: 84000, monthly: 4158 },
    mentoring: { id: 'mentoring', title: 'Персональное наставничество до результата (все 36 модулей)', price: 79000, oldPrice: 115000, monthly: 6583 },
    b2b5: { id: 'b2b5', title: 'Корпоративный доступ B2B: Команда до 5 сотрудников', price: 69000, oldPrice: 95000, monthly: 5750 },
    b2b15: { id: 'b2b15', title: 'Корпоративный доступ B2B: Отдел / Агентство до 15 сотрудников', price: 149000, oldPrice: 210000, monthly: 12417 }
  };

  window.EXAM_QUESTIONS = Array.of(
    { q: '1. Какой формат и разрешение являются стандартом для карточек товаров на Ozon и Wildberries?', opts: Array.of('1:1 (1000×1000 px)', '3:4 (900×1200 px)', '16:9 (1920×1080 px)'), ans: 1 },
    { q: '2. Что означает модель логистики FBO на маркетплейсах?', opts: Array.of('Хранение и доставка со склада маркетплейса', 'Доставка силами собственной курьерской службы', 'Отгрузка под заказ со склада поставщика'), ans: 0 },
    { q: '3. Как рассчитывается доля рекламных расходов (ДРР)?', opts: Array.of('Расход на рекламу / Общая выручка × 100%', 'Выручка / Количество кликов', 'Цена закупки / Розничная цена'), ans: 0 },
    { q: '4. Какой документ передается через ЭДО при отгрузке маркированного товара «Честный знак»?', opts: Array.of('УПД (Универсальный передаточный документ)', 'Товарный чек без НДС', 'Акт сверки взаиморасчетов'), ans: 0 },
    { q: '5. Какое правило действует для SEO-заголовка карточки на Wildberries и Ozon?', opts: Array.of('Максимум капса и повторов главного ключа', '25–60 символов без повторов слов и спама', 'Только артикул производителя без ключевых слов'), ans: 1 },
    { q: '6. Какой показатель при расчете юнит-экономики в категории «Одежда» сильнее всего влияет на итоговую логистику?', opts: Array.of('Цвет упаковки', 'Процент выкупа (из-за платной обратной логистики)', 'Количество фотографий в описании'), ans: 1 }
  );

  window.GRADUATE_PACK = `<div style="margin-top:18px;padding:18px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;">
    <h4 style="color:#1e3a8a;margin-bottom:8px;">📁 Стартовый пакет документов выпускника «ТОРГПУЛЬС»</h4>
    <p style="font-size:12px;color:#475569;margin-bottom:10px;">Скопируйте готовые шаблоны для безопасной работы с заказчиками на hh.ru, Авито и Kwork:</p>
    <textarea id="gradDocsTpl" readonly style="width:100%;height:110px;font-size:12px;background:#fff;">1. ДОГОВОР УСЛУГ МЕНЕДЖЕРА/ДИЗАЙНЕРА: предоплата 50% до старта, фиксация KPI (ДРР <= 10%, срок сдачи ТЗ 48 ч).
2. СОПРОВОДИТЕЛЬНОЕ ПИСЬМО НА HH.RU / KWORK: «Здравствуйте! Провел(а) аудит вашей карточки: 1) в заголовке повтор слов (теряется охват); 2) нижние 160 px обложки перекрыты плашкой скидки. Готов(а) поднять CTR и вывести карточку в ТОП. Сертификат № в реестре torgpuls.ru».
3. ЧЕК-ЛИСТ ОТГРУЗКИ FBO: двойной баркод (на товар + на пакет), этикетка ТермоТОП 58x40, знак ЕАС, УПД в ЭДО.</textarea>
    <button type="button" onclick="navigator.clipboard.writeText(document.getElementById('gradDocsTpl').value);alert('Стартовый пакет документов скопирован в буфер обмена!')" class="btn btn-sm b-dark">Скопировать пакет шаблонов</button>
  </div>`;

  window.getTutorReply = function(q) {
    const t = (q || '').toLowerCase().trim();
    if (!t) return 'Введите термин или вопрос (например: FBO, LSI, ДРР, выкуп, налог, УПД, Честный знак).';
    if (t.includes('lsi') || t.includes('ключ') || t.includes('seo')) return '📚 <strong>Методист «ТОРГПУЛЬС» (SEO и LSI):</strong> В заголовок (25–60 симв.) ставим 2 главных ВЧ-ключа без повторов слов. А фразы «плотный футер», «подарок подруге», «на высокий рост» вшиваем в характеристики и описание.';
    if (t.includes('fbo') || t.includes('склад') || t.includes('локализац')) return '📦 <strong>Методист «ТОРГПУЛЬС» (Логистика):</strong> Отгружайте товар по FBO минимум на 3–4 региональных склада (Центр, Поволжье, Юг, Урал) — это поднимет индекс локализации и даст скидку до 40% на логистику.';
    if (t.includes('юнит') || t.includes('прибыл') || t.includes('выкуп') || t.includes('налог')) return '💰 <strong>Методист «ТОРГПУЛЬС» (Финансы):</strong> Учитывайте % выкупа (в одежде ~40%, обратная логистика 50 ₽). Налог УСН 6% платится со всей суммы продаж покупателям (до вычета комиссий МП).';
    if (t.includes('реклам') || t.includes('дрр') || t.includes('арк')) return '🚀 <strong>Методист «ТОРГПУЛЬС» (Реклама АРК):</strong> Запускайте авторекламу только после 100% заполнения характеристик и первых 3–5 отзывов. Ежедневно чистите нерелевантные кластеры и держите ДРР в рамках 7–10%.';
    return '📚 <strong>Методист школы «ТОРГПУЛЬС»:</strong> Выберите тему: <em>SEO и LSI</em>, <em>юнит-экономика и налоги</em>, <em>склады FBO</em>, <em>реклама АРК и ДРР</em> или <em>Честный знак / УПД</em>.';
  };
  if (window.COURSES_DB && window.COURSES_DB.design) {
    Object.assign(window.COURSES_DB.design, window.TARIFFS_PRO.design);
    window.COURSES_DB.design.lessons[0].steps = Array.of(
      { q: 'Шаг 1 из 3 (Геометрия 3:4): Ширина макета 900 px, отступы по бокам по 60 px. Чему равна ширина безопасной рабочей зоны в пикселях?', type: 'num', ph: 'Введите число в px', check: v => Number(v) === 780, err: 'Вычтите оба боковых отступа (60 + 60 = 120 px) из 900 px.' },
      { q: 'Шаг 2 из 3 (Запретные зоны интерфейса): Сколько пикселей в нижней части слайда 900×1200 px перекрывают системные плашки цены и скидки WB/Ozon?', type: 'num', ph: 'Введите высоту нижней красной зоны в px', check: v => Number(v) === 160, err: 'Нижняя красная зона интерфейса составляет 160 px — не размещайте там текст.' },
      { q: 'Шаг 3 из 3 (Визуальная иерархия): Какой минимальный размер шрифта (в pt) должен иметь главный заголовок на обложке, чтобы он читался со смартфона в ленте поиска?', type: 'num', ph: 'Введите размер шрифта в pt', check: v => Number(v) >= 48, err: 'Главный заголовок должен быть крупным — от 48 до 64 pt.' }
    );
    window.COURSES_DB.design.lessons[3].t = 'Модуль 4. Студийная ретушь, светотень и создание интерьерных сцен в Figma';
    window.COURSES_DB.design.lessons[3].theory = `<strong>Как дизайнер создает дорогой визуал без аренды фотостудии:</strong><br>
      Снимите товар при ровном дневном свете, отделите от фона и поместите в спокойную интерьерную сцену с проработкой контактной тени и световых бликов.<br>
      <svg viewBox="0 0 680 150" style="width:100%;height:auto;margin:14px 0;border-radius:12px;border:1px solid #cbd5e1;background:#fff;">
        <rect x="16" y="14" width="314" height="122" rx="10" fill="#f8fafc" stroke="#94a3b8"/><text x="32" y="38" fill="#475569" font-size="13" font-weight="bold">ОШИБКА НОВИЧКА (CTR 1,6%)</text><text x="32" y="62" fill="#334155" font-size="12">• Товар висит в воздухе без контактной тени</text><text x="32" y="84" fill="#334155" font-size="12">• Разное направление света на товаре и фоне</text><text x="32" y="106" fill="#334155" font-size="12">• Мелкий шрифт 24 pt и 6 кричащих плашек</text>
        <rect x="350" y="14" width="314" height="122" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/><text x="366" y="38" fill="#1e3a8a" font-size="13" font-weight="bold">СТАНДАРТ «ТОРГПУЛЬС» (CTR 5,6%)</text><text x="366" y="62" fill="#0f172a" font-size="12">• Мягкая контактная тень под объектом</text><text x="366" y="84" fill="#0f172a" font-size="12">• Единое направление света и рефлексов</text><text x="366" y="106" fill="#0f766e" font-size="12" font-weight="bold">• Заголовок 56 pt + максимум 2–3 главных УТП</text>
      </svg>`;
  }

  if (window.COURSES_DB && window.COURSES_DB.manager) {
    Object.assign(window.COURSES_DB.manager, window.TARIFFS_PRO.manager);
    window.COURSES_DB.manager.lessons[0].theory += `<svg viewBox="0 0 680 135" style="width:100%;height:auto;margin:14px 0;border-radius:12px;background:#0f172a;">
      <text x="20" y="28" fill="#93c5fd" font-size="13" font-weight="bold">СРАВНЕНИЕ СХЕМ ЛОГИСТИКИ OZON И WILDBERRIES</text>
      <rect x="20" y="42" width="200" height="76" rx="8" fill="#1e3a8a"/><text x="32" y="65" fill="#fff" font-size="13" font-weight="bold">FBO (Склад МП)</text><text x="32" y="85" fill="#bfdbfe" font-size="11">Быстрая доставка 1–2 дня</text><text x="32" y="103" fill="#34d399" font-size="11" font-weight="bold">+30% к ранжированию в ТОП</text>
      <rect x="240" y="42" width="200" height="76" rx="8" fill="#1e293b"/><text x="252" y="65" fill="#fff" font-size="13" font-weight="bold">FBS (Свой склад)</text><text x="252" y="85" fill="#cbd5e1" font-size="11">Отгрузка за 24–48 часов</text><text x="252" y="103" fill="#93c5fd" font-size="11">Оптимально для теста ниши</text>
      <rect x="460" y="42" width="200" height="76" rx="8" fill="#1e293b"/><text x="472" y="65" fill="#fff" font-size="13" font-weight="bold">DBS (Своя доставка)</text><text x="472" y="85" fill="#cbd5e1" font-size="11">МП работает как витрина</text><text x="472" y="103" fill="#94a3b8" font-size="11">Для крупногабарита (КГТ)</text>
    </svg>`;
    window.COURSES_DB.manager.lessons[0].steps = Array.of(
      { q: 'Шаг 1 из 3 (Выбор модели): Селлер завозит 500 ходовых товаров и хочет максимальный приоритет в поиске за счет быстрой доставки 1–2 дня. Какую модель (FBO, FBS или DBS) выбираем?', type: 'text', ph: 'Введите 3 латинские буквы', check: v => v.trim().toUpperCase() === 'FBO', err: 'Для доставки со склада маркетплейса и приоритета в выдаче выбираем FBO.' },
      { q: 'Шаг 2 из 3 (Безопасность кабинета): Можно ли менеджеру заходить в кабинет по главному номеру телефона владельца или нужно выдать отдельный доступ сотрудника?', type: 'text', ph: 'Напишите: «доступ сотрудника»', check: v => v.toLowerCase().includes('сотрудник') || v.toLowerCase().includes('отдельн') || v.toLowerCase().includes('роль'), err: 'Никогда не берите главный номер селлера — работайте только через отдельный доступ сотрудника.' },
      { q: 'Шаг 3 из 3 (Тест новинки): Какую модель отгрузки (FBO или FBS) выгоднее выбрать для первой тестовой партии из 15 штук дорогой мебели, чтобы не платить за хранение на складе МП?', type: 'text', ph: 'Введите 3 латинские буквы', check: v => v.trim().toUpperCase() === 'FBS', err: 'Для теста малых партий и крупногабарита со своего склада используется FBS.' }
    );
    window.COURSES_DB.manager.lessons[1].theory += `<svg viewBox="0 0 680 120" style="width:100%;height:auto;margin:14px 0;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;">
      <text x="20" y="26" fill="#0f172a" font-size="13" font-weight="bold">СХЕМА РАСПРЕДЕЛЕНИЯ ПО 4 СКЛАДАМ FBO (ИНДЕКС ЛОКАЛИЗАЦИИ > 85%)</text>
      <rect x="20" y="40" width="150" height="62" rx="8" fill="#1e3a8a"/><text x="30" y="64" fill="#fff" font-size="12" font-weight="bold">40% Центр</text><text x="30" y="84" fill="#bfdbfe" font-size="11">Коледино / Электросталь</text>
      <rect x="184" y="40" width="150" height="62" rx="8" fill="#2563eb"/><text x="194" y="64" fill="#fff" font-size="12" font-weight="bold">25% Поволжье</text><text x="194" y="84" fill="#dbeafe" font-size="11">Казань / Самара</text>
      <rect x="348" y="40" width="150" height="62" rx="8" fill="#0f766e"/><text x="358" y="64" fill="#fff" font-size="12" font-weight="bold">20% Юг РФ</text><text x="358" y="84" fill="#ccfbf1" font-size="11">Краснодар / Невинномысск</text>
      <rect x="512" y="40" width="148" height="62" rx="8" fill="#334155"/><text x="522" y="64" fill="#fff" font-size="12" font-weight="bold">15% Урал</text><text x="522" y="84" fill="#e2e8f0" font-size="11">Екатеринбург</text>
    </svg>`;
    window.COURSES_DB.manager.lessons[2].theory += `<svg viewBox="0 0 680 115" style="width:100%;height:auto;margin:14px 0;border-radius:12px;background:#fff;border:1px solid #cbd5e1;">
      <text x="20" y="26" fill="#0f172a" font-size="13" font-weight="bold">СТРУКТУРА РОЗНИЧНОЙ ЦЕНЫ ТОВАРА 2 500 ₽ (ЮНИТ-ЭКОНОМИКА)</text>
      <rect x="20" y="40" width="180" height="32" fill="#475569"/><text x="32" y="60" fill="#fff" font-size="11" font-weight="bold">Закупка 700 ₽ (28%)</text>
      <rect x="200" y="40" width="130" height="32" fill="#2563eb"/><text x="210" y="60" fill="#fff" font-size="11" font-weight="bold">Комиссия 500 ₽</text>
      <rect x="330" y="40" width="130" height="32" fill="#64748b"/><text x="340" y="60" fill="#fff" font-size="11" font-weight="bold">Лог+Нал+ДРР 500 ₽</text>
      <rect x="460" y="40" width="200" height="32" fill="#0f766e"/><text x="476" y="60" fill="#fff" font-size="11" font-weight="bold">Чистая прибыль 800 ₽ (32%)</text>
      <text x="20" y="96" fill="#475569" font-size="11">Формула: Прибыль = Цена − Закупка − Комиссия − Логистика с учетом % выкупа − Налог − ДРР</text>
    </svg>`;
  }

  if (window.COURSES_DB && window.COURSES_DB.seller) {
    Object.assign(window.COURSES_DB.seller, window.TARIFFS_PRO.seller);
    window.COURSES_DB.seller.lessons[4].theory += `<svg viewBox="0 0 680 115" style="width:100%;height:auto;margin:14px 0;border-radius:12px;background:#0f172a;">
      <text x="20" y="26" fill="#93c5fd" font-size="13" font-weight="bold">ЦЕПОЧКА МАРКИРОВКИ «ЧЕСТНЫЙ ЗНАК» БЕЗ ШТРАФОВ</text>
      <rect x="20" y="40" width="145" height="54" rx="8" fill="#1e293b"/><text x="30" y="64" fill="#fff" font-size="11" font-weight="bold">1. Коды DataMatrix</text><text x="30" y="82" fill="#94a3b8" font-size="10">Заказ в Честном знаке</text>
      <rect x="185" y="40" width="145" height="54" rx="8" fill="#1e293b"/><text x="195" y="64" fill="#fff" font-size="11" font-weight="bold">2. Этикетки ЕАС</text><text x="195" y="82" fill="#94a3b8" font-size="10">Нанесение на товар</text>
      <rect x="350" y="40" width="145" height="54" rx="8" fill="#0f766e"/><text x="360" y="64" fill="#fff" font-size="11" font-weight="bold">3. УПД в ЭДО</text><text x="360" y="82" fill="#ccfbf1" font-size="10">Передача кодов МП</text>
      <rect x="515" y="40" width="145" height="54" rx="8" fill="#1e3a8a"/><text x="525" y="64" fill="#fff" font-size="11" font-weight="bold">4. Приемка FBO</text><text x="525" y="82" fill="#bfdbfe" font-size="10">Легальная продажа</text>
    </svg>`;
  }

  if (window.COURSES_DB && window.COURSES_DB.analyst) {
    Object.assign(window.COURSES_DB.analyst, window.TARIFFS_PRO.analyst);
    window.COURSES_DB.analyst.lessons[0].steps = Array.of(
      { q: 'Шаг 1 из 3 (Расчет CTR): Карточка получила 8 000 показов и 320 кликов. Чему равен CTR обложки в процентах?', type: 'num', ph: 'Введите CTR в %', check: v => Number(v) === 4, err: 'Разделите 320 кликов на 8 000 показов и умножьте на 100.' },
{ q: 'Шаг 2 из 3 (Расчет CR в корзину): Из 320 кликнувших человек товар в корзину добавили 64 покупателя. Чему равна конверсия из клика в корзину (CR) в процентах?', type: 'num', ph: 'Введите CR в %', check: v => Number(v) === 20, err: 'Разделите 64 добавления в корзину на 320 кликов и умножьте на 100.' },
{ q: 'Шаг 3 из 3 (Диагностика): Если у карточки высокий CTR (5,5%), но низкая конверсия в корзину (4%), где находится проблема: в главном фото или внутри карточки (отзывы/слайды/доставка)?', type: 'text', ph: 'Напишите: «внутри карточки»', check: v => v.toLowerCase().includes('внутр') || v.toLowerCase().includes('отзыв') || v.toLowerCase().includes('слайд'), err: 'При высоком CTR обложка работает отлично, проблема находится внутри карточки.' }
);
}
})();
