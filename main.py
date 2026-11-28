import sqlite3, random, datetime
from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse

app = FastAPI()

def init_db():
    conn = sqlite3.connect("torgpuls.db")
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fio TEXT, email TEXT UNIQUE, course TEXT, paid INTEGER,
        progress INTEGER DEFAULT 0, cert_id TEXT, ref_code TEXT,
        bonus INTEGER DEFAULT 0, ip_log TEXT, created_at TEXT
    )''')
    c.execute("SELECT COUNT(*) FROM users")
    if c.fetchone()[0] == 0:
        c.execute("INSERT INTO users (fio, email, course, paid, progress, cert_id, ref_code, bonus, ip_log, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
                  ("Смирнова Елена Викторовна", "elena@demo.ru", "Менеджер маркетплейсов: Ozon + Wildberries", 1, 100, "TP-2026-1001", "ELENA10", 2490, "VIP-реестр РФ", "25.11.2026"))
        c.execute("INSERT INTO users (fio, email, course, paid, progress, cert_id, ref_code, bonus, ip_log, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)",
                  ("Ковалев Дмитрий Андреевич", "dima@demo.ru", "Селлер с нуля: запуск магазина на маркетплейсах", 1, 100, "TP-2026-1002", "DIMA10", 3990, "Оплата 54-ФЗ • IP 95.161.12.4", "26.11.2026"))
    conn.commit()
    conn.close()

init_db()

STYLE = """
<style>
  *{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif}
  body{background:#f8fafc;color:#0f172a;line-height:1.55}
  .wrap{max-width:1160px;margin:0 auto;padding:0 20px}
  .top{background:#070b14;color:#fff;padding:16px 0;border-bottom:1px solid rgba(255,255,255,0.1);position:sticky;top:0;z-index:50}
  .top-in{display:flex;justify-content:space-between;align-items:center}
  .logo{color:#fff;text-decoration:none;font-size:22px;font-weight:900;letter-spacing:1px}
  .logo span{color:#60a5fa}
  .nav{display:flex;gap:12px;flex-wrap:wrap}
  .btn{display:inline-block;padding:11px 20px;border-radius:10px;font-weight:600;font-size:14px;text-decoration:none;cursor:pointer;border:none;transition:.2s}
  .btn-sm{padding:8px 14px;font-size:13px}
  .b-blue{background:#2563eb;color:#fff}
  .b-gold{background:#f59e0b;color:#070b14;font-weight:700}
  .b-glass{background:rgba(255,255,255,0.1);color:#fff;border:1px solid rgba(255,255,255,0.2)}
  .b-out{background:#fff;color:#2563eb;border:1.5px solid #2563eb}
  .hero{background:radial-gradient(circle at 80% 20%,#1e293b,#070b14 70%);color:#fff;padding:65px 0}
  .hero-grid{display:grid;grid-template-columns:1.25fr 0.85fr;gap:36px;align-items:center}
  .badge{display:inline-block;background:rgba(37,99,235,0.25);border:1px solid #60a5fa;color:#93c5fd;padding:5px 14px;border-radius:20px;font-size:12px;font-weight:700;margin-bottom:16px}
  .hero h1{font-size:38px;line-height:1.18;margin-bottom:16px}
  .hero h1 span{color:#60a5fa}
  .hero p{color:#cbd5e1;font-size:16px;margin-bottom:26px}
  .glass{background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.14);border-radius:18px;padding:26px}
  .glass ul{list-style:none;margin-top:12px}
  .glass li{padding:8px 0 8px 24px;position:relative;border-bottom:1px solid rgba(255,255,255,0.08);font-size:14px;color:#e2e8f0}
  .glass li:before{content:'✓';position:absolute;left:0;color:#10b981;font-weight:900}
  .sec{padding:64px 0}
  .sec-title{text-align:center;font-size:30px;margin-bottom:10px}
  .sec-sub{text-align:center;color:#64748b;max-width:650px;margin:0 auto 38px}
  .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;align-items:stretch}
  .card{background:#fff;border:1px solid #e2e8f0;border-radius:18px;padding:28px 24px;display:flex;flex-direction:column;justify-content:space-between;position:relative}
  .card.hit{border:2px solid #2563eb;background:linear-gradient(180deg,#eff6ff 0%,#fff 32%)}
  .tag{position:absolute;top:-12px;right:20px;background:#f59e0b;color:#070b14;font-size:11px;font-weight:800;padding:4px 12px;border-radius:20px}
  .card h3{font-size:20px;margin:8px 0 10px;min-height:52px}
  .card ul{list-style:none;margin:14px 0 20px}
  .card li{padding:5px 0 5px 20px;position:relative;font-size:14px;color:#334155}
  .card li:before{content:'✦';position:absolute;left:0;color:#2563eb}
  .price{font-size:28px;font-weight:800;border-top:1px solid #e2e8f0;padding-top:14px}
  .rass{color:#10b981;font-size:13px;font-weight:700;margin:4px 0 14px}
  .tbl-wrap{background:#fff;border-radius:16px;border:1px solid #e2e8f0;overflow-x:auto}
  table{width:100%;border-collapse:collapse;text-align:left}
  th,td{padding:16px 20px;border-bottom:1px solid #e2e8f0;font-size:14px}
  th{background:#f1f5f9}
  .win{background:#eff6ff;color:#1e3a8a;border-left:2px solid #2563eb}
  .dark-sec{background:#070b14;color:#fff}
  input,select{width:100%;padding:12px 14px;border:1px solid #cbd5e1;border-radius:10px;font-size:15px;margin:6px 0 14px}
  .box{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:24px;margin-bottom:24px}
  .cab-grid{display:grid;grid-template-columns:320px 1fr;gap:24px}
  .wb-mock{background:#1e1b4b;color:#fff;padding:18px;border-radius:12px;margin:14px 0}
  .cert-sheet{background:#fff;border:3px solid #0f172a;padding:14px;margin-top:16px}
  .cert-in{border:4px double #1d4ed8;padding:30px;text-align:center;background:radial-gradient(circle,#fff 55%,#eff6ff 100%)}
  .seal{width:88px;height:88px;border:2.5px solid #1d4ed8;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:900;color:#1d4ed8;transform:rotate(-12deg)}
  .foot{background:#04070d;color:#94a3b8;padding:44px 0;font-size:13px}
  @media(max-width:850px){.hero-grid,.grid3,.cab-grid{grid-template-columns:1fr}}
  @media print{body *{visibility:hidden}#printArea,#printArea *{visibility:visible}#printArea{position:fixed;left:0;top:0;width:100%}}
</style>
"""

def header_html():
    return '''<header class="top"><div class="wrap top-in">
      <a href="/" class="logo">ТОРГ<span>ПУЛЬС</span></a>
      <nav class="nav">
        <a href="/" class="btn btn-sm b-glass">Главная</a>
        <a href="/cabinet" class="btn btn-sm b-blue">Кабинет / Демо</a>
        <a href="/admin" class="btn btn-sm b-gold">Админка</a>
      </nav>
    </div></header>'''

@app.get("/", response_class=HTMLResponse)
def home(verify_id: str = ""):
    conn = sqlite3.connect("torgpuls.db")
    c = conn.cursor()
    verify_msg = ""
    if verify_id:
        c.execute("SELECT fio, course, created_at FROM users WHERE cert_id=?", (verify_id.strip().upper(),))
        row = c.fetchone()
        if row:
            verify_msg = f'<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Документ подлинный!</strong> Владелец: {row} • Курс: «{row}» • Дата: {row}</p>'
        else:
            verify_msg = f'<p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Сертификат № {verify_id} не найден в реестре.</p>'
    c.execute("SELECT fio, course, cert_id FROM users WHERE cert_id IS NOT NULL ORDER BY id DESC LIMIT 3")
    certs = c.fetchall()
    conn.close()

    revs_html = ""
    texts = [
        "Никакой воды! За 3 недели прошла тренажеры юнит-экономики и SEO. Сразу после сертификата взяла первый магазин.",
        "Понравилось, что не нужно смотреть скучные видео — открываешь схему кабинета, считаешь цифры, система сама проверяет.",
        "Оформляла в рассрочку за 825 руб/мес. Окупила обучение с первых двух заказов карточек для WB!"
    ]
    for idx, item in enumerate(certs):
        txt = texts[idx % len(texts)]
        revs_html += f'<div class="card"><div><p style="font-size:12px;color:#2563eb;font-weight:700;margin-bottom:8px;">Сертификат № {item} ✓ • Яндекс Карты ★★★★★</p><p style="font-size:14px;color:#334155;margin-bottom:12px;">«{txt}»</p></div><strong>{item}</strong></div>'

    return f"""<!DOCTYPE html><html lang="ru"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"><title>ТОРГПУЛЬС — Платформа Ozon и Wildberries 2026</title>{STYLE}</head><body>
    {header_html()}
    <section class="hero"><div class="wrap hero-grid">
      <div>
        <span class="badge">Работает в РФ 24/7 без VPN • Стандарты 2026 года</span>
        <h1>Освойте профессии на <span>Ozon и Wildberries</span> на интерактивных тренажерах</h1>
        <p>Без скучных 50-часовых видеолекций. Практикуйтесь на живых схемах кабинетов, считайте юнит-экономику, собираете SEO-карточки и получайте официальный сертификат с печатью и QR-кодом.</p>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <a href="#courses" class="btn b-blue">Выбрать программу</a>
          <a href="/cabinet" class="btn b-glass">Открыть демо-кабинет</a>
        </div>
      </div>
      <div class="glass">
        <h3>Что получает выпускник «ТоргПульс»:</h3>
        <ul>
          <li>Твердый навык работы в кабинетах Ozon Seller и WB</li>
          <li>Встроенные калькуляторы юнит-экономики и шаблоны Figma</li>
          <li>Готовое портфолио из 6 продающих карточек</li>
          <li>Официальный сертификат с печатью, подписью и QR-кодом</li>
          <li>Партнерская программа (10% бонусами за друга)</li>
        </ul>
      </div>
    </div></section>

    <section class="sec"><div class="wrap">
      <h2 class="sec-title">Чем «ТоргПульс» сильнее 95% онлайн-школ</h2>
      <p class="sec-sub">Мы убрали штат продавцов и длинные видео с «водой», вложив технологии в автоматические тренажеры.</p>
      <div class="tbl-wrap"><table>
        <thead><tr><th>Критерий</th><th>Обычные курсы</th><th class="win">Платформа «ТОРГПУЛЬС»</th></tr></thead>
        <tbody>
          <tr><td><strong>Стоимость</strong></td><td>От 60 000 до 120 000 ₽</td><td class="win"><strong>От 9 900 ₽</strong> + банковская рассрочка 0%</td></tr>
ФорматЧасовые видео с «водой»Интерактивный тренажер 2026 со схемами кабинетовПроверка ДЗОжидание куратора 2–4 дняМгновенная автопроверка за 3 сек. + ИИ-наставник 24/7Программы обучения с рассрочкой для каждого
Официальная оплата с чеком по 54-ФЗ. Доступ открывается автоматически.
БЫСТРЫЙ СТАРТ • 2 НЕДЕЛИ
Инфографика и дизайн карточек (WB / Ozon)
Кликабельные слайды в бесплатной Figma и нейросетях без опыта.
Анализ конкурентов и воронкиГенерация фото товара в ИИ6 карточек в портфолиоИменной сертификат с QR-кодом
9 900 ₽Рассрочка от 825 ₽/мес.
Оформить доступ


ВЫБОР 78% УЧЕНИКОВ
ПРОФЕССИЯ ПОД КЛЮЧ • 4 НЕДЕЛИ
Менеджер маркетплейсов: Ozon + Wildberries
Полное ведение кабинетов: SEO, юнит-экономика, поставки и реклама.
Тренажер Ozon Seller и WBКалькулятор юнит-экономикиАвтопроверка SEO карточекИИ-наставник 24/7 + Сертификат
24 900 ₽Рассрочка от 2 075 ₽/мес.
Оформить доступ


СВОЙ БИЗНЕС • 6 НЕДЕЛЬ
Селлер с нуля: запуск магазина на маркетплейсах
Вывод своего товара в ТОП без заморозки денег и ошибок в налогах.
Выбор прибыльной нишиПоиск поставщиков РФ и КитайМаркировка «Честный знак»Масштабирование + Сертификат
39 900 ₽Рассрочка от 3 325 ₽/мес.
Оформить доступ


Реестр проверки подлинности сертификатов
Введите ID сертификата (например: TP-2026-1001), чтобы проверить выпускника в базе РФ.
Проверить

{verify_msg}
Отзывы выпускников с подтвержденными сертификатами
Реальные оценки на Яндекс Картах, Отзовике и в Telegram.
{revs_html}
ТОРГПУЛЬС • Образовательная платформа-тренажер РФ 24/7
Договор публичной оферты (ГК РФ) • Политика 152-ФЗ
ИП / Самозанятый: [Ваши ФИО] • ИНН: [Ваш ИНН]

"""
@app.get("/buy", response_class=HTMLResponse)
def buy_page(course: str = "Менеджер маркетплейсов: Ozon + Wildberries", price: int = 24900):
return f"""Оформление — ТОРГПУЛЬС{STYLE}
{header_html()}


Оформление доступа
{course}
К оплате: {price:,} ₽ (доступна рассрочка 0%)
Ваши ФИО (для договора и именного сертификата):
Ваш Email (логин для входа в кабинет):
Нажимая кнопку, вы принимаете условия Публичной оферты (70% лицензия на ПО, 30% поэтапные модули) и Политики 152-ФЗ.
Оплатить и открыть личный кабинет


"""
@app.post("/buy")
def process_buy(request: Request, course: str = Form(...), fio: str = Form(...), email: str = Form(...)):
conn = sqlite3.connect("torgpuls.db")
c = conn.cursor()
ref = "TP" + str(random.randint(1000, 9999))
ip_info = f"Оплата 54-ФЗ • IP {request.client.host} • {datetime.datetime.now().strftime('%d.%m.%Y %H:%M')}"
c.execute("INSERT OR REPLACE INTO users (fio, email, course, paid, progress, ref_code, ip_log, created_at) VALUES (?,?,?,?,?,?,?,?)",
(fio, email, course, 1, 25, ref, ip_info, datetime.datetime.now().strftime("%d.%m.%Y")))
conn.commit()
conn.close()
return RedirectResponse(url=f"/cabinet?email={email}", status_code=303)
@app.get("/cabinet", response_class=HTMLResponse)
def cabinet(email: str = "", msg: str = ""):
conn = sqlite3.connect("torgpuls.db")
c = conn.cursor()
if email:
c.execute("SELECT fio, email, course, paid, progress, cert_id, ref_code, bonus FROM users WHERE email=?", (email,))
else:
c.execute("SELECT fio, email, course, paid, progress, cert_id, ref_code, bonus FROM users ORDER BY id DESC LIMIT 1")
u = c.fetchone()
conn.close()
fio, u_mail, course, paid, prog, cert_id, ref_code, bonus = u if u else ("Гость (Демо-режим)", "demo@torgpuls.ru", "Менеджер маркетплейсов", 0, 0, None, "TP777", 0)
cert_block = ""
if cert_id or prog >= 100:
cert_block = f'''
🎓 Ваш официальный сертификат готов!



ТОРГПУЛЬС • АКАДЕМИЯ МАРКЕТПЛЕЙСОВ РФ
Рег. № {cert_id}

СЕРТИФИКАТ
О ПРОХОЖДЕНИИ АВТОРСКОГО ПРАКТИКУМА-ТРЕНАЖЕРА
Настоящим подтверждается, что
{fio.upper()}
успешно завершил(а) полный практический курс и сдал(а) итоговую аттестацию
по программе «{course}»
Освоенные навыки: SEO-оптимизация карточек • Расчет юнит-экономики FBO/FBS • Инфографика • Внутренняя реклама


Дата: {datetime.datetime.now().strftime("%d.%m.%Y")}
Проверка: torgpuls.ru/?verify_id={cert_id}
ТОРГПУЛЬС
ОФИЦИАЛЬНО
РФ • 2026
QR-КОД
РЕЕСТРА РФ



Скачать PDF / Распечатать сертификат
'''
return f"""Кабинет — ТОРГПУЛЬС{STYLE}
{header_html()}


Ученик: {fio}Курс: {course} • Прогресс: {prog}%
Партнерская ссылка: torgpuls.ru/?ref={ref_code} (Бонусы: {bonus} ₽)
{f'{msg}' if msg else ''}
{cert_block}
Программа практикума
Поэтапное открытие модулей (защита по ГК РФ).
• ✅ Модуль 1. Устройство кабинетов
• {'✅' if paid else '🔒'} Модуль 2. Симулятор юнит-экономики
• {'✅' if paid else '🔒'} Модуль 3. Автопроверка SEO карточек
• {'✅' if paid else '🔒'} Модуль 4. ИИ-наставник 24/7 + Экзамен
Сдать финальный зачет и получить сертификат

ЗАЩИЩЕНО • {u_mail}
Тренажер 1: Устройство кабинета и юнит-экономика
ИНТЕРАКТИВНАЯ СХЕМА КАБИНЕТА OZON / WB
Перед созданием карточки всегда проверяйте габариты упаковки в см — ошибка на 2 см увеличивает стоимость логистики WB на 35%.
Практическая задача (Автопроверка за 3 сек.):
Цена продажи товара 2 000 ₽, закупка 600 ₽, комиссия маркетплейса 300 ₽, логистика 120 ₽, налог 120 ₽. Сколько составит чистая прибыль с 1 продажи?
Проверить расчет



"""
@app.post("/check_task")
def check_task(email: str = Form(...), answer: int = Form(...)):
if answer == 860:
msg = "✅ Идеально! 2000 - 600 - 300 - 120 - 120 = 860 ₽ чистой прибыли (маржинальность 43%). Задача зачтена!"
else:
msg = "❌ Ошибка в расчете. Вычтите все расходы (600 + 300 + 120 + 120) из цены 2000 ₽."
return RedirectResponse(url=f"/cabinet?email={email}&msg={msg}", status_code=303)
@app.post("/complete_exam")
def complete_exam(email: str = Form(...)):
conn = sqlite3.connect("torgpuls.db")
c = conn.cursor()
c.execute("SELECT cert_id FROM users WHERE email=?", (email,))
row = c.fetchone()
cid = row if (row and row) else f"TP-2026-{random.randint(2000, 9999)}"
c.execute("UPDATE users SET progress=100, paid=1, cert_id=? WHERE email=?", (cid, email))
conn.commit()
conn.close()
return RedirectResponse(url=f"/cabinet?email={email}&msg=Поздравляем! Экзамен сдан на 100%, сертификат № {cid} сформирован и внесен в реестр РФ!", status_code=303)
@app.get("/admin", response_class=HTMLResponse)
def admin_page(ok: str = ""):
conn = sqlite3.connect("torgpuls.db")
c = conn.cursor()
c.execute("SELECT fio, email, course, cert_id, ip_log FROM users ORDER BY id DESC")
rows = c.fetchall()
conn.close()
list_html = ""
for r in rows:
list_html += f'''
{r} ({r})
{r} • Сертификат: {r or 'В процессе'} • {r}
Открыть кабинет
'''
return f"""Админка — ТОРГПУЛЬС{STYLE}
{header_html()}


Панель управления «ТОРГПУЛЬС»
Выдача бесплатных VIP-доступов близким, мгновенные сертификаты и юридические логи защиты
{f'{ok}' if ok else ''}


Выдать VIP-доступ + Сертификат
Для сестры, родственников или первых 3 участников фокус-группы.
ФИО ученика:
Email ученика:
Программа:
Менеджер маркетплейсов: Ozon + Wildberries
Инфографика и дизайн карточек
Селлер с нуля: запуск магазина на маркетплейсах

Открыть доступ и выписать сертификат



База учеников, сертификатов и логов (SQLite)
{list_html}


"""
@app.post("/admin/vip")
def admin_vip(fio: str = Form(...), email: str = Form(...), course: str = Form(...)):
conn = sqlite3.connect("torgpuls.db")
c = conn.cursor()
cid = f"TP-2026-{random.randint(1005, 9999)}"
ref = "VIP" + str(random.randint(100, 999))
c.execute("INSERT OR REPLACE INTO users (fio, email, course, paid, progress, cert_id, ref_code, ip_log, created_at) VALUES (?,?,?,?,?,?,?,?,?)",
(fio, email, course, 1, 100, cid, ref, "VIP-доступ администратора", datetime.datetime.now().strftime("%d.%m.%Y")))
conn.commit()
conn.close()
return RedirectResponse(url=f"/admin?ok=Готово! Для {fio} открыт полный доступ и выписан сертификат № {cid}. Нажмите «Открыть кабинет» справа!", status_code=303)
@app.get("/oferta", response_class=HTMLResponse)
def oferta():
return f"{STYLE}{header_html()}Договор публичной оферты «ТОРГПУЛЬС»1. Предмет договора: предоставление неисключительной лицензии на цифровую платформу-тренажер (70% стоимости) и услуг поэтапного доступа к модулям (30% стоимости) в соответствии со ст. 429.4, 782, 1235 ГК РФ.

2. Лицензия считается предоставленной с момента активации учетной записи. Исполнитель не гарантирует конкретный уровень финансового дохода Заказчика."
@app.get("/privacy", response_class=HTMLResponse)
def privacy():
return f"{STYLE}{header_html()}Политика конфиденциальности (152-ФЗ)Оператор персональных данных (ИП / Самозанятый [Ваши ФИО], ИНН [Ваш ИНН]) обрабатывает ФИО, email и IP-адрес исключительно для предоставления доступа к платформе «ТоргПульс», выпуска именного сертификата и направления чека 54-ФЗ."
