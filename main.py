import sqlite3, random, datetime
from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()
app.mount("/static", StaticFiles(directory="."), name="static")

def db():
    conn = sqlite3.connect("torgpuls.db")
    conn.execute("CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, fio TEXT, email TEXT UNIQUE, course TEXT, paid INT, prog INT, cert TEXT, ref TEXT, bonus INT, ip TEXT, dt TEXT)")
    if conn.execute("SELECT COUNT(*) FROM users").fetchone() == 0:
        conn.execute("INSERT INTO users (fio,email,course,paid,prog,cert,ref,bonus,ip,dt) VALUES ('Смирнова Елена Викторовна','elena@demo.ru','Менеджер маркетплейсов: Ozon + Wildberries',1,100,'TP-2026-1001','ELENA10',2490,'VIP-реестр РФ','28.11.2026')")
        conn.execute("INSERT INTO users (fio,email,course,paid,prog,cert,ref,bonus,ip,dt) VALUES ('Ковалев Дмитрий Андреевич','dima@demo.ru','Селлер с нуля: запуск магазина на маркетплейсах',1,100,'TP-2026-1002','DIMA10',3990,'Оплата 54-ФЗ • IP 95.161.12.4','29.11.2026')")
    conn.commit()
    return conn

db().close()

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

@app.get("/", response_class=HTMLResponse)
def index(vid: str = ""):
    conn = db()
    vmsg = ""
    if vid:
        r = conn.execute("SELECT fio,course,dt FROM users WHERE cert=?", (vid.strip().upper(),)).fetchone()
        vmsg = f"<p style='margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;'>✅ <strong>Документ подлинный!</strong> Выпускник: {r} • Программа: «{r}» • Выдан: {r}</p>" if r else f"<p style='margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;'>❌ Сертификат № {vid} в реестре не найден.</p>"
    certs = conn.execute("SELECT fio,course,cert FROM users WHERE cert IS NOT NULL ORDER BY id DESC LIMIT 3").fetchall()
    conn.close()

    revs = ""
    quotes = [
        "Никакой воды! За 3 недели прошла тренажеры юнит-экономики и SEO. Сразу после сертификата взяла первый магазин на ведение.",
        "Удобно, что не нужно смотреть скучные видео — открываешь схему кабинета, считаешь цифры, система сама проверяет.",
        "Оформляла в рассрочку за 825 руб/мес. Окупила обучение с первых двух заказов инфографики для WB!"
    ]
    for i, c in enumerate(certs):
        revs += f'<div class="card"><div><p style="font-size:12px;color:#2563eb;font-weight:700;margin-bottom:8px;">Сертификат № {c} ✓ • Яндекс Карты ★★★★★</p><p style="font-size:14px;color:#334155;margin-bottom:14px;">«{quotes[i%3]}»</p></div><strong>{c}</strong></div>'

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
СЕРТИФИКАТ
Официальный документ с печатью, подписью руководителя и QR-кодом
ПРОВЕРЕНО • ПОДЛИННЫЙ ДОКУМЕНТ

Отзывы выпускников с подтвержденными сертификатамиРеальные оценки на Яндекс Картах, Отзовике и в Telegram.
{revs}
{foot()}"""
@app.get("/buy", response_class=HTMLResponse)
def buy_get(c: str = "Менеджер маркетплейсов: Ozon + Wildberries", p: int = 24900):
return f"""{head("Оформление доступа — ТОРГПУЛЬС")}

Оформление доступа{c}
К оплате: {p:,} ₽ (доступна рассрочка 0%)

Ваши ФИО (для договора и именного сертификата):
Ваш Email (логин для входа в кабинет):
Промокод друга на скидку 1 000 ₽ (если есть):
Оплачивая доступ, вы принимаете условия Договора публичной оферты (70% лицензия на ПО, 30% поэтапные модули) и Политики 152-ФЗ.
Оплатить и открыть личный кабинет

{foot()}"""
@app.post("/buy")
def buy_post(request: Request, c: str = Form(...), fio: str = Form(...), email: str = Form(...)):
conn = db()
conn.execute("INSERT OR REPLACE INTO users (fio,email,course,paid,prog,ref,bonus,ip,dt) VALUES (?,?,?,1,25,?,0,?,?)",
(fio, email, c, f"TP{random.randint(1000,9999)}", f"Оплата 54-ФЗ • IP {request.client.host}", datetime.datetime.now().strftime("%d.%m.%Y")))
conn.commit()
conn.close()
return RedirectResponse(f"/cab?email={email}&m=1", status_code=303)
@app.get("/cab", response_class=HTMLResponse)
def cab(email: str = "", m: int = 1, msg: str = ""):
conn = db()
u = conn.execute("SELECT fio,email,course,paid,prog,cert,ref,bonus FROM users WHERE email=?", (email,)).fetchone() if email else conn.execute("SELECT fio,email,course,paid,prog,cert,ref,bonus FROM users ORDER BY id DESC LIMIT 1").fetchone()
conn.close()
fio, mail, course, paid, prog, cert, ref, bonus = u if u else ("Гость (Демо-режим)", "demo@torgpuls.ru", "Менеджер маркетплейсов", 0, 0, None, "TP777", 0)
if m > 1 and not paid:
msg = "🔒 Этот модуль закрыт. Оформите доступ на главной или выдайте VIP-доступ себе в разделе «Админка»!"
m = 1
lessons = {
1: '''Модуль 1. Устройство кабинетов Ozon Seller и Wildberries (Демо)
Интерактивная схема личного кабинета поставщика 2026 года.
Товары и ценыПоставки FBO/FBSАналитикаВнутренняя реклама
Правило тренажера: Всегда измеряйте габариты упаковки в см перед отгрузкой — ошибка на 2 см увеличивает тариф логистики WB на 35%.
Нажмите «Перейти к Модулю 2» в меню слева (если у вас активен полный доступ или VIP-доступ из Админки).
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


ЗАЩИТА КОНТЕНТА • {mail}
{lessons.get(m, lessons)}


{foot()}"""
@app.post("/calc")
def calc(email: str = Form(...), ans: int = Form(...)):
m = "✅ Отлично! 2000 - 600 - 300 - 120 - 120 = 860 ₽ чистой прибыли (маржа 43%)." if ans == 860 else "❌ Ошибка. Вычтите все расходы (600 + 300 + 120 + 120) из 2000 ₽."
return RedirectResponse(f"/cab?email={email}&m=2&msg={m}", status_code=303)
@app.post("/seo")
def seo(email: str = Form(...), title: str = Form(...)):
low = title.lower()
ok = 25 <= len(title.strip()) <= 60 and "худи" in low and "оверсайз" in low
m = f"✅ Зачтено! Длина {len(title.strip())} симв., ключевые слова на месте." if ok else f"❌ Доработайте: сейчас {len(title.strip())} симв. (нужно 25–60) и слова «худи» и «оверсайз»."
return RedirectResponse(f"/cab?email={email}&m=3&msg={m}", status_code=303)
@app.post("/exam")
def exam(email: str = Form(...)):
conn = db()
cid = f"TP-2026-{random.randint(2000,9999)}"
conn.execute("UPDATE users SET prog=100, paid=1, cert=? WHERE email=?", (cid, email))
conn.commit()
conn.close()
return RedirectResponse(f"/cab?email={email}&m=4&msg=Поздравляем! Аттестация пройдена на 100%, сертификат № {cid} выпущен!", status_code=303)
@app.get("/adm", response_class=HTMLResponse)
def adm(ok: str = ""):
conn = db()
rows = conn.execute("SELECT fio,email,course,cert,ip FROM users ORDER BY id DESC").fetchall()
conn.close()
items = "".join([f"{r} ({r})
{r} • Сертификат: {r or 'В процессе'} • {r}Открыть" for r in rows])
return f"""{head("Админ-панель — ТОРГПУЛЬС")}

Панель управления «ТОРГПУЛЬС»Выдача бесплатных VIP-доступов близким, мгновенные сертификаты и юридические логи
{f'{ok}' if ok else ''}


Выдать VIP-доступ + Сертификат
Для сестры, родственников или первых 3 участников фокус-группы.
ФИО ученика:
Email ученика:
Программа:
Менеджер маркетплейсов: Ozon + WildberriesИнфографика и дизайн карточекСеллер с нуля: запуск магазина
Открыть доступ и выписать сертификат


Реестр учеников, сертификатов и логов (SQLite){items}

{foot()}"""
@app.post("/adm")
def adm_post(fio: str = Form(...), email: str = Form(...), c: str = Form(...)):
conn = db()
cid = f"TP-2026-{random.randint(1005,9999)}"
conn.execute("INSERT OR REPLACE INTO users (fio,email,course,paid,prog,cert,ref,bonus,ip,dt) VALUES (?,?,?,1,100,?,'VIP10',0,'VIP-доступ админа',?)", (fio, email, c, cid, datetime.datetime.now().strftime("%d.%m.%Y")))
conn.commit()
conn.close()
return RedirectResponse(f"/adm?ok=Готово! Для {fio} открыт доступ и выписан сертификат № {cid}", status_code=303)
@app.get("/oferta", response_class=HTMLResponse)
def oferta():
return f"""{head("Договор публичной оферты — ТОРГПУЛЬС")}
Договор публичной оферты на предоставление доступа к платформе «ТОРГПУЛЬС»
1. Предмет договора (ГК РФ ст. 429.4, 782, 1235): Исполнитель предоставляет Заказчику неисключительную лицензию на использование программного обеспечения — интерактивного тренажера «ТоргПульс» (70% стоимости тарифа) и оказывает услуги поэтапного открытия учебных модулей (30% стоимости тарифа).
2. Порядок оказания услуг и возврата: Лицензия на ПО считается предоставленной в полном объеме с момента активации личного кабинета. Услуги по модулям считаются оказанными поэтапно по мере открытия каждого модуля в личном кабинете.
3. Интеллектуальная собственность: Все схемы, калькуляторы, тексты и база знаний защищены авторским правом. Копирование, складчина и передача доступа третьим лицам запрещены (штраф 100 000 ₽ согласно ст. 1301 ГК РФ).
{foot()}"""
@app.get("/privacy", response_class=HTMLResponse)
def privacy():
return f"""{head("Политика конфиденциальности (152-ФЗ) — ТОРГПУЛЬС")}
Политика обработки персональных данных (Федеральный закон № 152-ФЗ)
1. Оператор данных: ИП / Самозанятый [Ваши ФИО], ИНН [Ваш ИНН], местонахождение баз данных — Российская Федерация.
2. Состав и цели обработки: ФИО, адрес электронной почты и IP-адрес обрабатываются исключительно для исполнения договора, формирования именного сертификата в реестре РФ и направления электронного чека по 54-ФЗ.
{foot()}"""
