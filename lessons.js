const LESSONS_DATA = {
  1: `<h3>Модуль 1. Архитектура кабинетов Ozon Seller и WB (Алгоритмы ТОПа 2026)</h3>
      <div class="wb-screen">
        <div class="wb-pills"><span class="act">1. Индекс локализации</span><span>2. Габариты и штрафы</span><span>3. Поставки FBO/FBS</span><span>4. Честный знак</span></div>
        <p style="font-size:14px;margin-bottom:10px;"><strong>Как алгоритмы Ozon и Wildberries поднимают карточку в ТОП-10:</strong></p>
        <ul style="padding-left:18px;font-size:14px;color:#334155;line-height:1.65;">
          <li><strong>Скорость доставки (35% веса в ранжировании):</strong> Покупатель заказывает там, куда привезут завтра. Распределение товара по 4 базовым складам (Коледино, Казань, Краснодар, Екатеринбург) снижает стоимость логистики до 40% и поднимает карточку выше конкурентов.</li>
          <li><strong>Точные габариты упаковки:</strong> На WB замер идет по крайним точкам. Ошибка в 2 см в карточке приводит к пересчету логистики за 30 дней и штрафу от 5 000 ₽.</li>
          <li><strong>Документы и маркировка:</strong> Проверка кодов ТН ВЭД до закупки партии. Для одежды, обуви и текстиля обязательна передача кодов «Честный знак» через ЭДО (УПД).</li>
        </ul>
      </div>
      <div style="background:#f1f5f9;padding:12px;border-radius:10px;margin-top:12px;font-size:13px;">
        <strong>Практикум модуля:</strong> Изучите чек-лист отгрузки выше. Когда будете готовы перейти к расчету прибыли и защите от кассовых разрывов — нажмите на <strong>Модуль 2</strong> слева.
      </div>`,
  2: `<h3>Модуль 2. Профессиональная юнит-экономика и защита от кассовых разрывов</h3>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:14px;border-radius:10px;margin:10px 0;font-size:13px;line-height:1.6;">
        <strong>Эталонная формула селлера 2026:</strong><br>
        Чистая прибыль = Цена продажи − Себестоимость с доставкой − Комиссия МП (15–25%) − Логистика с учетом % выкупа − Налог (УСН 6% или НПД) − Рекламный бюджет (ДРР 7–10%).<br>
        <em>Важно:</em> в нише одежды процент выкупа составляет 35–45%, поэтому обратная логистика возвратов (50 ₽ на WB) всегда закладывается в цену заранее.
      </div>
      <p style="margin:10px 0;font-size:14px;"><strong>Тренажер расчета (Автопроверка за 3 сек.):</strong><br>Вы выводите женское худи на WB. Цена продажи — <strong>2 000 ₽</strong>, закупка с фулфилментом — <strong>600 ₽</strong>, комиссия WB — <strong>15% (300 ₽)</strong>, логистика с учетом выкупа — <strong>120 ₽</strong>, налог УСН — <strong>6% (120 ₽)</strong>. Введите чистую прибыль в рублях:</p>
      <input type="number" id="cAns" placeholder="Введите сумму в рублях">
      <button onclick="chkCalc()" class="btn b-blue">Проверить расчет</button>`,
  3: `<h3>Модуль 3. SEO-семантика, LSI-ключи, инфографика 3:4 и выход в ТОП</h3>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;padding:14px;border-radius:10px;margin:10px 0;font-size:13px;line-height:1.6;">
        <strong>Технология вывода карточки в ТОП Ozon и WB:</strong><br>
        1. <strong>Высокочастотные (ВЧ) и LSI-ключи:</strong> В заголовок (до 60 симв.) ставим 2 главных ВЧ-ключа без повторов слов. А в характеристики и описание вшиваем <strong>LSI-слова</strong> (ассоциативные фразы: <em>«плотный футер трехнитка», «подарок подруге», «не скатывается после стирки», «на высокий рост»</em>) — по ним карточка собирает 60% бесплатного трафика из боковых фильтров.<br>
        2. <strong>Инфографика 3:4 (CTR обложки):</strong> На первом слайде максимум 3 крупных тезиса (УТП) и контрастный фон. Если CTR ниже 3,5% — меняем главный слайд до запуска рекламы.
      </div>
      <p style="margin:10px 0;font-size:14px;"><strong>Тренажер SEO + LSI (ИИ-проверка):</strong> Составьте заголовок для карточки женского худи (<strong>25–60 символов</strong>), включив ВЧ-ключи <strong>«худи»</strong> и <strong>«оверсайз»</strong> + любой LSI-уточняющий признак (например, <em>теплое, с начесом, футер</em>):</p>
      <input id="sAns" placeholder="Например: Худи женское оверсайз теплое с начесом">
      <button onclick="chkSeo()" class="btn b-blue">Проверить SEO и LSI-ключи</button>`,

  4: `<h3>Модуль 4. Персональный ИИ-репетитор + Итоговая аттестация</h3>
      <div style="background:#eff6ff;border:1px solid #bfdbfe;padding:14px;border-radius:10px;margin:10px 0;font-size:13px;line-height:1.6;">
        🤖 <strong>Интерактивный ИИ-наставник «ТоргПульс»:</strong> Задайте любой вопрос по выводу в ТОП, LSI-ключам, FBO/FBS, налогам или рекламе — нейросеть разберет вашу ситуацию по стандартам 2026 года:
        <div style="display:flex;gap:8px;margin-top:10px;">
          <input id="aiQ" style="margin:0;background:#fff;" placeholder="Например: Как собрать LSI-ключи или что выгоднее FBO или FBS?">
          <button onclick="askTutor()" class="btn btn-sm b-blue">Спросить ИИ</button>
        </div>
        <div id="aiA" style="margin-top:10px;color:#1e3a8a;font-weight:500;"></div>
      </div>
      <p style="margin:12px 0;font-size:14px;">Когда проработаете вопросы с ИИ-репетитором, нажмите кнопку ниже для сдачи финального зачета и выпуска именного сертификата в реестр РФ:</p>
      <button onclick="exam()" class="btn b-gold full">Сдать итоговый зачет и получить официальный сертификат</button>`
};
