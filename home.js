document.getElementById('p-home').innerHTML = `
  <section class="hero"><div class="w hero-grid">
    <div>
      <span class="pill">Работает в РФ 24/7 без VPN • Стандарты 2026 года</span>
      <h1>Освойте профессии на <span>Ozon и Wildberries</span> на интерактивных тренажерах</h1>
      <p class="hero-p">Никаких скучных 50-часовых видеолекций. Живые схемы кабинетов, калькулятор юнит-экономики, SEO и официальный сертификат с печатью.</p>
      <div style="display:flex;gap:12px;flex-wrap:wrap;"><a href="#courses" class="btn b-blue">Выбрать программу</a><button onclick="go('cab')" class="btn b-glass">Открыть демо-кабинет</button></div>
      <div class="metrics"><div><strong>2–4 нед.</strong><span>до выхода на заказы</span></div><div><strong>3 сек.</strong><span>автопроверка 24/7</span></div><div><strong>от 825 ₽</strong><span>в месяц в рассрочку</span></div></div>
    </div>
    <div class="glass"><h3>Что получает выпускник:</h3><ul><li>Навык работы в кабинетах Ozon Seller и WB Партнеры</li><li>Калькулятор юнит-экономики и шаблоны Figma</li><li>6 готовых карточек в портфолио для заказчиков</li><li>Официальный сертификат с печатью и QR-кодом</li></ul></div>
  </div></section>
  <section id="compare" class="sec"><div class="w">
    <div class="sec-h"><h2>Чем «ТоргПульс» сильнее 95% онлайн-школ</h2></div>
    <div class="tbl-box"><table><thead><tr><th>Критерий</th><th>Обычные курсы</th><th class="win">Платформа «ТОРГПУЛЬС»</th></tr></thead>
    <tbody><tr><td><strong>Стоимость</strong></td><td>От 60 000 до 120 000 ₽</td><td class="win"><strong>От 9 900 ₽</strong> + рассрочка 0%</td></tr>
    <tr><td><strong>Формат</strong></td><td>Устаревающие видеозаписи</td><td class="win"><strong>Интерактивный тренажер 2026</strong></td></tr>
    <tr><td><strong>Проверка</strong></td><td>Ожидание ответа 2–4 дня</td><td class="win"><strong>Автопроверка за 3 сек.</strong> + ИИ 24/7</td></tr></tbody></table></div>
  </div></section>
  <section id="courses" class="sec bg-w"><div class="w">
    <div class="sec-h"><h2>Программы обучения с рассрочкой</h2><p>Официальная оплата с чеком по 54-ФЗ.</p></div>
    <div class="grid3">
      <div class="card"><div><span class="c-tag">2 недели</span><h3>Инфографика и дизайн карточек</h3><ul class="c-ul"><li>Слайды в Figma и нейросетях</li><li>6 готовых работ в портфолио</li><li>Именной сертификат с QR-кодом</li></ul></div><div><div class="price">9 900 ₽ <s>16 000 ₽</s></div><div class="rass">от 825 ₽/мес.</div><button onclick="openBuy('Инфографика и дизайн карточек',9900)" class="btn b-blue full">Оформить доступ</button></div></div>
      <div class="card hit"><div class="ribbon">Выбор 78% учеников</div><div><span class="c-tag">4 недели</span><h3>Менеджер маркетплейсов: Ozon + Wildberries</h3><ul class="c-ul"><li>Тренажер кабинетов Ozon и WB</li><li>Юнит-экономика и SEO-автопроверка</li><li>ИИ-наставник 24/7 + Сертификат</li></ul></div><div><div class="price">24 900 ₽ <s>45 000 ₽</s></div><div class="rass">от 2 075 ₽/мес.</div><button onclick="openBuy('Менеджер маркетплейсов: Ozon + Wildberries',24900)" class="btn b-blue full">Оформить доступ</button></div></div>
      <div class="card"><div><span class="c-tag">6 недель</span><h3>Селлер с нуля: запуск магазина</h3><ul class="c-ul"><li>Выбор прибыльной ниши по цифрам</li><li>Поставщики РФ/Китай и Честный знак</li><li>Масштабирование + Сертификат</li></ul></div><div><div class="price">39 900 ₽ <s>69 000 ₽</s></div><div class="rass">от 3 325 ₽/мес.</div><button onclick="openBuy('Селлер с нуля: запуск магазина',39900)" class="btn b-blue full">Оформить доступ</button></div></div>
    </div>
  </div></section>
  <section id="verify" class="sec dark-sec"><div class="w v-grid">
    <div><h2>Реестр проверки сертификатов РФ</h2><p style="color:#94a3b8;margin:10px 0 18px;">Введите номер документа (например: <strong>TP-2026-1001</strong>).</p>
    <div style="display:flex;gap:10px;max-width:460px;"><input id="vIn" value="TP-2026-1001" style="margin:0;background:rgba(255,255,255,0.1);color:#fff;"><button onclick="checkCert()" class="btn b-blue">Проверить</button></div><div id="vOut"></div></div>
    <div class="cert-mini"><div class="cert-mini-in"><p style="font-size:11px;font-weight:800;color:#2563eb;">ТОРГПУЛЬС • РЕЕСТР РФ</p><h3 style="font-size:22px;letter-spacing:2px;margin:6px 0;">СЕРТИФИКАТ</h3><p style="font-size:13px;color:#475569;">Официальный документ с печатью, подписью и QR-кодом</p></div></div>
  </div></section>
  <section class="sec"><div class="w"><div class="sec-h"><h2>Отзывы выпускников с сертификатами</h2></div><div class="grid3">
    <div class="card"><div><p style="font-size:12px;color:#2563eb;font-weight:700;margin-bottom:8px;">Сертификат № TP-2026-1001 ✓ • Яндекс Карты ★★★★★</p><p style="font-size:14px;color:#334155;margin-bottom:14px;">«Никакой воды! За 3 недели прошла тренажеры юнит-экономики и SEO. Сразу после сертификата взяла первый магазин на ведение.»</p></div><strong>Смирнова Елена Викторовна</strong></div>
    <div class="card"><div><p style="font-size:12px;color:#2563eb;font-weight:700;margin-bottom:8px;">Сертификат № TP-2026-1002 ✓ • Отзовик ★★★★★</p><p style="font-size:14px;color:#334155;margin-bottom:14px;">«Удобно, что не нужно смотреть скучные видео — открываешь схему кабинета, считаешь цифры, система сама проверяет.»</p></div><strong>Ковалев Дмитрий Андреевич</strong></div>
    <div class="card"><div><p style="font-size:12px;color:#2563eb;font-weight:700;margin-bottom:8px;">Рассрочка 825 ₽/мес. ✓ • Telegram ★★★★★</p><p style="font-size:14px;color:#334155;margin-bottom:14px;">«Оформляла в рассрочку. Окупила обучение с первых двух заказов инфографики для Wildberries!»</p></div><strong>Волкова Алина Игоревна</strong></div>
  </div></div></section>`;
