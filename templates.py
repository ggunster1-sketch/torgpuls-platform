import datetime

def head(title="ТОРГПУЛЬС"):
    return f"""<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>{title}</title><link rel="stylesheet" href="/static/style.css"></head><body>
    <header class="top"><div class="w top-in">
      <a href="/" class="logo">ТОРГ<span>ПУЛЬС</span></a>
      <nav class="nav"><a href="/#compare">Почему мы</a><a href="/#courses">Программы</a><a href="/#verify">Проверка сертификата</a><a href="/oferta">Документы</a></nav>
      <div class="nav-btns"><a href="/cab" class="btn btn-sm b-glass">Кабинет / Демо</a><a href="/adm" class="btn btn-sm b-gold">Админка</a></div>
    </div></header>"""

def foot():
    return """<footer class="foot"><div class="w foot-grid">
      <div><strong style="color:#fff;font-size:18px;">ТОРГПУЛЬС</strong><p style="margin-top:8px;">Закрытая образовательная платформа-тренажер по Ozon и Wildberries. Работает в РФ 24/7 без VPN.</p></div>
      <div><h4>Юридическая защита (Законы РФ)</h4><p style="margin-bottom:6px;"><a href="/oferta">• Договор публичной оферты (ст. 429.4, 782, 1235 ГК РФ)</a></p><p><a href="/privacy">• Политика конфиденциальности (152-ФЗ)</a></p></div>
      <div><h4>Реквизиты и поддержка</h4><p>ИП / Самозанятый: [Ваши ФИО]<br>ИНН: [Ваш ИНН]<br>Почта: support@torgpuls.ru • Telegram: @torgpuls_help</p></div>
    </div></footer></body></html>"""

def render_home(vid, vmsg, certs):
    quotes = [
        "Никакой воды! За 3 недели прошла тренажеры юнит-экономики и SEO. Сразу после сертификата взяла первый магазин на ведение.",
        "Удобно, что не нужно смотреть скучные видео — открываешь схему кабинета, считаешь цифры, система сама проверяет.",
        "Оформляла в рассрочку за 825 руб/мес. Окупила обучение с первых двух заказов инфографики для WB!"
    ]
    revs = ""
    for i, c in enumerate(certs):
        revs += f'<div class="card"><div><p style="font-size:12px;color:#2563eb;font-weight:700;margin-bottom:8px;">Сертификат № {c[2]} ✓ • Яндекс Карты ★★★★★</p><p style="font-size:14px;color:#334155;margin-bottom:14px;">«{quotes[i % 3]}»</p></div><strong>{c[0]}</strong></div>'

    return f"""{head("ТОРГПУЛЬС — Платформа-тренажер Ozon и Wildberries 2026")}
    <section class="hero"><div class="w hero-grid">
      <div>
        <span class="pill">Работает в РФ 24/7 без VPN • Стандарты 2026 года</span>
        <h1>Освойте профессии на <span>Ozon и Wildberries</span> на интерактивных тренажерах</h1>
        <p class="hero-p">Никаких скучных 50-часовых видеолекций. Вы практикуетесь на живых схемах кабинетов, считаете юнит-экономику, собираете SEO-карточки и получаете официальный сертификат с печатью и QR-кодом.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;"><a href="#courses" class="btn b-blue">Выбрать программу обучения</a><a href="/cab" class="btn b-glass">Открыть демо-кабинет</a></div>
        <div class="metrics"><div><strong>2–4 нед.</strong><span>до выхода на заказы</span></div><div><strong>3 сек.</strong><span>автопроверка 24/7</span></div><div><strong>от 825 ₽</strong><span>в месяц в рассрочку</span></div></div>
      </div>
      <div class="glass">
        <h3>Что получает выпускник «ТоргПульс»:</h3>
        <ul>
          <li>Твердый навык работы в кабинетах Ozon Seller и WB Партнеры</li>
          <li>Встроенные калькуляторы юнит-экономики и шаблоны Figma</li>
          <li>Готовое портфолио из 6 продающих карточек для заказчиков</li>
          <li>Официальный именной сертификат с печатью, подписью и QR-кодом</li>
          <li>Партнерская программа (10% бонусами за каждого друга)</li>
        </ul>
      </div>
    </div></section>

    <section id="compare" class="sec"><div class="w">
      <div class="sec-h"><h2>Чем «ТоргПульс» сильнее 95% онлайн-школ</h2><p>Мы убрали штат навязчивых продавцов и длинные видео с «водой», вложив технологии в автоматические тренажеры.</p></div>
      <div class="tbl-box"><table>
        <thead><tr><th>Критерий обучения</th><th>Обычные курсы конкурентов</th><th class="win">Платформа «ТОРГПУЛЬС»</th></tr></thead>
        <tbody>
          <tr><td><strong>Стоимость</strong></td><td>От 60 000 до 120 000 ₽</td><td class="win"><strong>От 9 900 ₽</strong> + банковская рассрочка без переплат</td></tr>
          <tr><td><strong>Формат уроков</strong></td><td>Часовые видеозаписи, которые устаревают за полгода</td><td class="win"><strong>Интерактивный тренажер 2026</strong> со схемами кабинетов Ozon и WB</td></tr>
          <tr><td><strong>Проверка работ</strong></td><td>Ожидание ответа куратора по 2–4 дня</td><td class="win"><strong>Мгновенная автопроверка за 3 сек.</strong> + ИИ-наставник 24/7</td></tr>
        </tbody>
      </table></div>
    </div></section>

    <section id="courses" class="sec bg-w"><div class="w">
      <div class="sec-h"><h2>Программы обучения с рассрочкой для каждого</h2><p>Официальная оплата с чеком по 54-ФЗ. Доступ открывается автоматически.</p></div>
      <div class="grid3">
        <div class="card">
          <div><span class="c-tag">Быстрый старт • 2 недели</span><h3>Инфографика и дизайн карточек (WB / Ozon)</h3><p style="font-size:14px;color:#64748b;">Создание кликабельных слайдов в бесплатной Figma и нейросетях без опыта.</p>
          <ul class="c-ul"><li>Анализ конкурентов и смысловые воронки</li><li>Генерация студийных фото товара в ИИ</li><li>6 готовых карточек в портфолио</li><li>Именной сертификат с QR-кодом</li></ul></div>
          <div><div class="price">9 900 ₽ <s>16 000 ₽</s></div><div class="rass">или в рассрочку от 825 ₽/мес.</div><a href="/buy?c=Инфографика+и+дизайн+карточек&p=9900" class="btn b-blue full">Оформить доступ</a></div>
        </div>
        <div class="card hit">
          <div class="ribbon">Выбор 78% учеников</div>
          <div><span class="c-tag">Профессия под ключ • 4 недели</span><h3>Менеджер маркетплейсов: Ozon + Wildberries</h3><p style="font-size:14px;color:#64748b;">Полное ведение кабинетов поставщиков: SEO, юнит-экономика, поставки и реклама.</p>
          <ul class="c-ul"><li>Тренажер кабинетов Ozon Seller и WB</li><li>Калькулятор юнит-экономики и FBO/FBS</li><li>Глубокое SEO и автопроверка карточек</li><li>ИИ-наставник 24/7 + Официальный сертификат</li></ul></div>
          <div><div class="price">24 900 ₽ <s>45 000 ₽</s></div><div class="rass">или в рассрочку от 2 075 ₽/мес.</div><a href="/buy?c=Менеджер+маркетплейсов:+Ozon+%2B+Wildberries&p=24900" class="btn b-blue full">Оформить доступ</a></div>
        </div>
        <div class="card">
          <div><span class="c-tag">Свой товарный бизнес • 6 недель</span><h3>Селлер с нуля: запуск магазина на маркетплейсах</h3><p style="font-size:14px;color:#64748b;">Пошаговый вывод своего товара в ТОП без заморозки денег и ошибок в документах.</p>
          <ul class="c-ul"><li>Выбор прибыльной ниши по цифрам</li><li>Поиск поставщиков в РФ и Китае</li><li>Маркировка «Честный знак» и налоги</li><li>Стратегия масштабирования + Сертификат</li></ul></div>
          <div><div class="price">39 900 ₽ <s>69 000 ₽</s></div><div class="rass">или в рассрочку от 3 325 ₽/мес.</div><a href="/buy?c=Селлер+с+нуля:+запуск+магазина&p=39900" class="btn b-blue full">Оформить доступ</a></div>
        </div>
      </div>
    </div></section>

    <section id="verify" class="sec dark-sec"><div class="w v-grid">
      <div>
        <h2>Реестр проверки подлинности сертификатов</h2>
        <p style="color:#94a3b8;margin:10px 0 18px;">Каждый документ подписан электронной печатью «ТоргПульс» и защищен QR-кодом. Введите номер сертификата (например: <strong>TP-2026-1001</strong>).</p>
        <form method="get" action="/#verify" style="display:flex;gap:10px;max-width:480px;">
          <input type="text" name="vid" value="{vid or 'TP-2026-1001'}" style="margin:0;background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.25);">
          <button class="btn b-blue">Проверить</button>
        </form>{vmsg}
      </div>
      <div class="cert-mini"><div class="cert-mini-in">
        <p style="font-size:11px;font-weight:800;color:#2563eb;">ТОРГПУЛЬС • РЕЕСТР РФ</p>
        <h3 style="font-size:22px;letter-spacing:2px;margin:6px 0;">СЕРТИФИКАТ</h3>
        <p style="font-size:13px;color:#475569;">Официальный документ с печатью, подписью руководителя и QR-кодом</p>
        <span style="display:inline-block;margin-top:10px;padding:4px 12px;border:1.5px solid #10b981;color:#059669;font-size:11px;font-weight:800;border-radius:6px;">ПРОВЕРЕНО • ПОДЛИННЫЙ ДОКУМЕНТ</span>
      </div></div>
    </div></section>

    <section class="sec"><div class="w">
      <div class="sec-h"><h2>Отзывы выпускников с подтвержденными сертификатами</h2><p>Реальные оценки на Яндекс Картах, Отзовике и в Telegram.</p></div>
      <div class="grid3">{revs}</div>
    </div></section>{foot()}"""

def render_buy(c, p):
    return f"""{head("Оформление доступа — ТОРГПУЛЬС")}
    <div class="w" style="max-width:500px;padding:50px 20px;"><div class="box">
      <h2>Оформление доступа</h2><p style="color:#2563eb;font-weight:700;margin:6px 0;">{c}</p>
      <h3 style="font-size:24px;margin-bottom:16px;">К оплате: {p:,} ₽ <span style="font-size:13px;color:#10b981;">(рассрочка 0%)</span></h3>
      <form method="post" action="/buy">
        <input type="hidden" name="c" value="{c}"><input type="hidden" name="p" value="{p}">
        <label>Ваши ФИО (для договора и именного сертификата):</label><input type="text" name="fio" placeholder="Иванова Анна Сергеевна" required>
        <label>Ваш Email (логин для входа в кабинет):</label><input type="email" name="email" placeholder="anna@mail.ru" required>
        <label>Промокод друга на скидку 1 000 ₽ (если есть):</label><input type="text" name="promo" placeholder="Например: ELENA10">
Оплачивая доступ, вы принимаете условия Публичной оферты (70% лицензия на ПО, 30% поэтапные модули) и Политики 152-ФЗ.
Оплатить и открыть личный кабинет

{foot()}"""
def render_cab(u, m, msg):
fio, mail, course, paid, prog, cert, ref, bonus = u
lessons = {
1: '''Модуль 1. Устройство кабинетов Ozon Seller и Wildberries (Демо)
Интерактивная схема личного кабинета поставщика 2026 года.
Товары и ценыПоставки FBO/FBSАналитикаВнутренняя реклама
Правило тренажера: Всегда измеряйте габариты упаковки в см перед отгрузкой — ошибка на 2 см увеличивает тариф логистики WB на 35%.
Переключайтесь между модулями 1–4 в меню слева.
''',
2: f'''Модуль 2. Симулятор юнит-экономики (Автопроверка за 3 сек.)
Задача: Цена продажи товара 2 000 ₽, закупка 600 ₽, комиссия МП 15% (300 ₽), логистика 120 ₽, налог 6% (120 ₽). Введите чистую прибыль с 1 единицы:
Проверить расчет''',
3: f'''Модуль 3. Алгоритмическая проверка SEO-карточки
Задача: Составьте SEO-заголовок для женского худи (длина от 25 до 60 символов, обязательно слова «худи» и «оверсайз»):
Проверить SEO-алгоритмом''',
4: f'''Модуль 4. ИИ-наставник 24/7 + Финальная аттестация
🤖 ИИ-наставник ТоргПульс: По системе FBO вы отгружаете товар на склад маркетплейса (быстрая доставка и выше позиции в поиске). По FBS товар хранится у вас и отгружается после заказа.
Сдать финальный зачет и выпустить официальный сертификат'''
}
cert_box = ""
if cert:
cert_box = f'''
🎓 Ваш официальный сертификат сформирован и внесен в реестр РФ!

ТОРГПУЛЬС • АКАДЕМИЯ МАРКЕТПЛЕЙСОВ РФРег. № {cert}
СЕРТИФИКАТ
О ПРОХОЖДЕНИИ АВТОРСКОГО ПРАКТИКУМА-ТРЕНАЖЕРА
Настоящим подтверждается, что
{fio.upper()}
успешно завершил(а) полный практический курс и сдал(а) итоговую аттестацию
по программе «{course}»
Освоенные компетенции: SEO-оптимизация карточек • Юнит-экономика FBO/FBS • Инфографика • Внутренняя реклама

Дата выдачи: {datetime.datetime.now().strftime("%d.%m.%Y")}
Проверка: torgpuls.ru/?vid={cert}
ТОРГПУЛЬС
ОФИЦИАЛЬНО
РФ • 2026Подпись руководителя
QR-КОД
РЕЕСТРА РФ


Скачать PDF / Распечатать сертификат
'''
return f"""{head("Личный кабинет — ТОРГПУЛЬС")}


Ученик: {fio}Курс: {course} • Прогресс: {prog}%
Партнерка (10% бонусами): torgpuls.ru/?ref={ref} • Баланс: {bonus} ₽

{f'{msg}' if msg else ''}
{cert_box}



Модули обучения
1. Кабинеты Ozon / WB✅
2. Юнит-экономика{'▶' if paid else '🔒'}
3. SEO-тренажер{'▶' if paid else '🔒'}
4. ИИ-наставник + Зачет{'▶' if paid else '🔒'}


Оцените платформу:
Подарим закрытый гайд «50 лучших ниш 2026» за отзыв!
★★★★★ (5)
1–4 ★




ЗАЩИТА КОНТЕНТА • {mail}
{lessons.get(m, lessons[1])}


{foot()}"""
def render_adm(rows, ok, pwd_err=""):
items = "".join([f"{r[0]} ({r[1]})
{r[2]} • Сертификат: {r[3] or 'В процессе'} • {r[4]}Открыть" for r in rows])
return f"""{head("Админ-панель — ТОРГПУЛЬС")}

Закрытая панель управления «ТОРГПУЛЬС»Выдача VIP-доступов близким, мгновенные сертификаты и юридические логи
{f'{pwd_err}' if pwd_err else ''}
{f'{ok}' if ok else ''}


Выдать VIP-доступ + Сертификат
Для сестры, родственников или первых 3 участников фокус-группы.
Пароль администратора (по умолчанию: 2026):
ФИО ученика:
Email ученика:
Программа:
Менеджер маркетплейсов: Ozon + WildberriesИнфографика и дизайн карточекСеллер с нуля: запуск магазина
Открыть доступ и выписать сертификат


Реестр учеников, сертификатов и логов (SQLite){items}

{foot()}"""
def render_doc(kind):
if kind == "oferta":
title = "Договор публичной оферты «ТОРГПУЛЬС»"
text = """1. Предмет договора (ГК РФ ст. 429.4, 782, 1235): Исполнитель предоставляет Заказчику неисключительную лицензию на использование ПО-тренажера «ТоргПульс» (70% стоимости тарифа) и оказывает услуги поэтапного открытия модулей (30% стоимости тарифа).
2. Порядок оказания услуг: Лицензия на ПО считается предоставленной с момента активации личного кабинета. Услуги по модулям считаются оказанными поэтапно по мере открытия каждого модуля.
3. Интеллектуальная собственность: Схемы, калькуляторы и база знаний защищены авторским правом. Копирование и складчина запрещены (штраф 100 000 ₽ по ст. 1301 ГК РФ).
"""
else:
title = "Политика конфиденциальности (152-ФЗ)"
text = """1. Оператор данных: ИП / Самозанятый [Ваши ФИО], ИНН [Ваш ИНН]. Серверы и базы данных размещены на территории Российской Федерации.
2. Цели обработки: ФИО, email и IP-адрес используются исключительно для исполнения договора, выпуска именного сертификата в реестре РФ и отправки чека 54-ФЗ.
"""
return f"""{head(title)}{title}{text}{foot()}"""
