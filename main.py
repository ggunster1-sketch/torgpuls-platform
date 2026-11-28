import sqlite3, random, datetime
from fastapi import FastAPI, Request, Form
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from templates import render_home, render_buy, render_cab, render_adm, render_doc

app = FastAPI()
app.mount("/static", StaticFiles(directory="."), name="static")

ADMIN_PASSWORD = "2026"

def db():
    conn = sqlite3.connect("torgpuls.db")
    conn.execute("""CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY, fio TEXT, email TEXT UNIQUE, course TEXT,
        paid INT, prog INT, cert TEXT, ref TEXT, bonus INT, ip TEXT, dt TEXT
    )""")
    if conn.execute("SELECT COUNT(*) FROM users WHERE cert='TP-2026-1001'").fetchone()[0] == 0:
        conn.execute("INSERT OR IGNORE INTO users (fio,email,course,paid,prog,cert,ref,bonus,ip,dt) VALUES ('Смирнова Елена Викторовна','elena@demo.ru','Менеджер маркетплейсов: Ozon + Wildberries',1,100,'TP-2026-1001','ELENA10',2490,'VIP-реестр РФ','28.11.2026')")
        conn.execute("INSERT OR IGNORE INTO users (fio,email,course,paid,prog,cert,ref,bonus,ip,dt) VALUES ('Ковалев Дмитрий Андреевич','dima@demo.ru','Селлер с нуля: запуск магазина на маркетплейсах',1,100,'TP-2026-1002','DIMA10',3990,'Оплата 54-ФЗ • IP 95.161.12.4','29.11.2026')")
    conn.commit()
    return conn

db().close()

@app.get("/", response_class=HTMLResponse)
def index(vid: str = ""):
    conn = db()
    vmsg = ""
    if vid:
        r = conn.execute("SELECT fio,course,dt FROM users WHERE cert=?", (vid.strip().upper(),)).fetchone()
        if r:
            vmsg = f"<p style='margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;'>✅ <strong>Документ подлинный!</strong> Выпускник: {r[0]} • Программа: «{r[1]}» • Выдан: {r[2]}</p>"
        else:
            vmsg = f"<p style='margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;'>❌ Сертификат № {vid} в реестре не найден.</p>"
    certs = conn.execute("SELECT fio,course,cert FROM users WHERE cert IS NOT NULL ORDER BY id DESC LIMIT 3").fetchall()
    conn.close()
    return render_home(vid, vmsg, certs)

@app.get("/buy", response_class=HTMLResponse)
def buy_get(c: str = "Менеджер маркетплейсов: Ozon + Wildberries", p: int = 24900):
    return render_buy(c, p)

@app.post("/buy")
def buy_post(request: Request, c: str = Form(...), p: int = Form(...), fio: str = Form(...), email: str = Form(...), promo: str = Form("")):
    conn = db()
    promo_code = promo.strip().upper()
    if promo_code:
        inviter = conn.execute("SELECT email, bonus FROM users WHERE ref=?", (promo_code,)).fetchone()
        if inviter:
            conn.execute("UPDATE users SET bonus=? WHERE email=?", (inviter[1] + int(p * 0.1), inviter[0]))
    ref_code = "TP" + str(random.randint(1000, 9999))
    ip_log = f"Оплата 54-ФЗ • IP {request.client.host} • {datetime.datetime.now().strftime('%d.%m.%Y %H:%M')}"
    conn.execute("INSERT OR REPLACE INTO users (fio,email,course,paid,prog,ref,bonus,ip,dt) VALUES (?,?,?,1,25,?,0,?,?)",
                 (fio, email, c, ref_code, ip_log, datetime.datetime.now().strftime("%d.%m.%Y")))
    conn.commit()
    conn.close()
    return RedirectResponse(f"/cab?email={email}&m=1&msg=Доступ оплачен и активирован! Начинайте с Модуля 1.", status_code=303)

@app.get("/cab", response_class=HTMLResponse)
def cab(email: str = "", m: int = 1, msg: str = ""):
    conn = db()
    if email:
        u = conn.execute("SELECT fio,email,course,paid,prog,cert,ref,bonus FROM users WHERE email=?", (email,)).fetchone()
    else:
        u = conn.execute("SELECT fio,email,course,paid,prog,cert,ref,bonus FROM users ORDER BY id DESC LIMIT 1").fetchone()
    conn.close()
    if not u:
        u = ("Гость (Демо-режим)", "demo@torgpuls.ru", "Менеджер маркетплейсов: Ozon + Wildberries", 0, 0, None, "TP777", 0)
    if m > 1 and not u[3]:
        msg = "🔒 Этот модуль закрыт до оплаты или выдачи VIP-доступа в Админке."
        m = 1
    return render_cab(u, m, msg)

@app.post("/calc")
def calc(email: str = Form(...), ans: int = Form(...)):
    if ans == 860:
        conn = db()
        conn.execute("UPDATE users SET prog=MAX(prog, 50) WHERE email=?", (email,))
        conn.commit()
        conn.close()
        msg = "✅ Идеально! 2000 - 600 - 300 - 120 - 120 = 860 ₽ чистой прибыли (маржинальность 43%). Переходите к Модулю 3!"
    else:
        msg = "❌ Ошибка в расчете. Вычтите все расходы (600 + 300 + 120 + 120) из 2000 ₽."
    return RedirectResponse(f"/cab?email={email}&m=2&msg={msg}", status_code=303)

@app.post("/seo")
def seo(email: str = Form(...), title: str = Form(...)):
    low = title.lower()
    if 25 <= len(title.strip()) <= 60 and "худи" in low and "оверсайз" in low:
        conn = db()
        conn.execute("UPDATE users SET prog=MAX(prog, 75) WHERE email=?", (email,))
        conn.commit()
        conn.close()
        msg = f"✅ Алгоритм зачел карточку! Длина {len(title.strip())} симв., ключевые слова на месте. Переходите к Модулю 4!"
    else:
        msg = f"❌ Доработайте заголовок: сейчас {len(title.strip())} симв. (нужно 25–60) и обязательны слова «худи» и «оверсайз»."
    return RedirectResponse(f"/cab?email={email}&m=3&msg={msg}", status_code=303)

@app.post("/exam")
def exam(email: str = Form(...)):
    conn = db()
    row = conn.execute("SELECT cert FROM users WHERE email=?", (email,)).fetchone()
    cid = row[0] if (row and row[0]) else f"TP-2026-{random.randint(2000, 9999)}"
    conn.execute("UPDATE users SET prog=100, paid=1, cert=? WHERE email=?", (cid, email))
    conn.commit()
    conn.close()
    return RedirectResponse(f"/cab?email={email}&m=4&msg=Поздравляем! Итоговый зачет сдан на 100%, сертификат № {cid} сформирован!", status_code=303)

@app.get("/adm", response_class=HTMLResponse)
def adm(ok: str = "", err: str = ""):
    conn = db()
    rows = conn.execute("SELECT fio,email,course,cert,ip FROM users ORDER BY id DESC").fetchall()
    conn.close()
    return render_adm(rows, ok, err)

@app.post("/adm")
def adm_post(pwd: str = Form(...), fio: str = Form(...), email: str = Form(...), c: str = Form(...)):
    if pwd != ADMIN_PASSWORD:
        return RedirectResponse("/adm?err=Неверный пароль администратора!", status_code=303)
    conn = db()
    cid = f"TP-2026-{random.randint(1005, 9999)}"
    ref = "VIP" + str(random.randint(100, 999))
    conn.execute("INSERT OR REPLACE INTO users (fio,email,course,paid,prog,cert,ref,bonus,ip,dt) VALUES (?,?,?,1,100,?,?,0,'VIP-доступ администратора',?)",
                 (fio, email, c, cid, ref, datetime.datetime.now().strftime("%d.%m.%Y")))
    conn.commit()
    conn.close()
    return RedirectResponse(f"/adm?ok=Готово! Для {fio} открыт полный доступ и выписан сертификат № {cid}.", status_code=303)

@app.get("/oferta", response_class=HTMLResponse)
def oferta():
    return render_doc("oferta")

@app.get("/privacy", response_class=HTMLResponse)
def privacy():
    return render_doc("privacy")
