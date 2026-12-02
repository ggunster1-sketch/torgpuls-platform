(function() {
  window.getTutorReply = function(q) {
    const t = (q || '').toLowerCase().trim();
    if (!t) return 'Введите вопрос по Ozon, Wildberries, SEO/LSI, юнит-экономике, рекламе АРК, налогам или маркировке «Честный знак».';
    if (t.includes('lsi') || t.includes('ключ') || t.includes('seo')) return '📚 <strong>Методист «ТОРГПУЛЬС» (SEO и LSI):</strong> В заголовок (25–60 симв.) ставим 2 главных ВЧ-ключа без повторов слов. А фразы «плотный футер», «подарок подруге», «на высокий рост» вшиваем в характеристики и описание.';
    if (t.includes('fbo') || t.includes('склад') || t.includes('локализац')) return '📦 <strong>Методист «ТОРГПУЛЬС» (Логистика):</strong> Отгружайте товар по FBO минимум на 3–4 региональных склада (Центр, Поволжье, Юг, Урал) — это поднимет индекс локализации и даст скидку до 40% на логистику.';
    if (t.includes('юнит') || t.includes('прибыл') || t.includes('выкуп') || t.includes('налог')) return '💰 <strong>Методист «ТОРГПУЛЬС» (Финансы):</strong> Учитывайте % выкупа (в одежде ~40%, обратная логистика 50 ₽). Налог УСН 6% платится со всей суммы продаж покупателям (до вычета комиссий МП).';
    if (t.includes('реклам') || t.includes('дрр') || t.includes('арк')) return '🚀 <strong>Методист «ТОРГПУЛЬС» (Реклама АРК):</strong> Запускайте авторекламу только после 100% заполнения характеристик и первых 3–5 отзывов. Ежедневно чистите нерелевантные кластеры и держите ДРР в рамках 7–10%.';
    return '📚 <strong>База знаний «ТОРГПУЛЬС»:</strong> Уточните запрос по теме: <em>SEO и LSI</em>, <em>юнит-экономика и налоги</em>, <em>индекс локализации FBO</em>, <em>реклама АРК и ДРР</em> или <em>Честный знак / УПД</em>.';
  };

  if (window.COURSES_DB && window.COURSES_DB.design && window.COURSES_DB.design.lessons[3]) {
    window.COURSES_DB.design.lessons[3].t = 'Модуль 4. Студийная ретушь, светотень и создание интерьерных сцен в Figma';
    window.COURSES_DB.design.lessons[3].theory = `<strong>Как дизайнер создает дорогой визуал без аренды фотостудии:</strong><br>
      Снимите товар при ровном дневном свете, аккуратно отделите от фона и поместите в студийную интерьерную сцену с проработкой светотени и цветовых рефлексов.<br><br>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0;">
        <div style="background:#fef2f2;border:1px solid #fecaca;padding:10px;border-radius:8px;font-size:12px;">❌ <strong>Ошибка новичка (CTR 1,6%):</strong><br>Товар висит в воздухе без контактной тени, свет падает с разных сторон, мелкий нечитаемый шрифт.</div>
        <div style="background:#ecfdf5;border:1px solid #a7f3d0;padding:10px;border-radius:8px;font-size:12px;">✅ <strong>Стандарт «ТОРГПУЛЬС» (CTR 5,4%):</strong><br>Мягкая тень под объектом, единое направление бликов, крупный заголовок 56 pt и 2 главных УТП.</div>
      </div>`;
    window.COURSES_DB.design.lessons[3].taskQ = 'Практикум: Какие 2 обязательных приема ретуши делают товар на студийном фоне естественным и объемным (подсказка: связано с положением на поверхности и освещением)?';
  }

  if (window.COURSES_DB && window.COURSES_DB.manager) {
    window.COURSES_DB.manager.lessons[1].theory += `<div style="margin-top:12px;padding:12px;background:#0f172a;color:#fff;border-radius:10px;font-size:12px;">
      <strong>🗺 Схема распределения партии FBO (Индекс локализации > 85%):</strong><br>
      40% Центральный округ (Коледино/Хоругвино) • 25% Поволжье (Казань) • 20% Юг (Краснодар) • 15% Урал (Екатеринбург) → <strong>Экономия на логистике до 40%</strong>
    </div>`;
    window.COURSES_DB.manager.lessons[2].theory += `<div style="margin-top:12px;padding:12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;font-size:12px;">
      <strong>📊 Из чего складывается розничная цена товара 2 500 ₽:</strong><br>
      <div style="display:flex;height:18px;border-radius:6px;overflow:hidden;margin:6px 0;font-size:10px;color:#fff;font-weight:700;text-align:center;">
        <div style="width:28%;background:#475569;">Закупка 28%</div>
        <div style="width:20%;background:#1d4ed8;">Комиссия 20%</div>
        <div style="width:12%;background:#0284c7;">Логистика+Налог</div>
        <div style="width:8%;background:#d97706;">ДРР 8%</div>
        <div style="width:32%;background:#0f766e;">Чистая прибыль 32%</div>
      </div>
    </div>`;
  }
})();
