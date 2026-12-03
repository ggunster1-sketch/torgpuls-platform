(function() {
  const YR = new Date().getFullYear();
  const DT = new Date().toLocaleDateString('ru-RU');
  const TARIFFS = {
    design: { id: 'design', title: 'Инфографика и дизайн карточек 3:4', price: 14900, old: 24900, m: 1242 },
    analyst: { id: 'analyst', title: 'Аналитика маркетплейсов и управление ДРР', price: 24900, old: 42000, m: 2075 },
    manager: { id: 'manager', title: 'Менеджер маркетплейсов: Ozon + Wildberries', price: 29900, old: 52000, m: 2492 },
    seller: { id: 'seller', title: 'Селлер с нуля: запуск собственного магазина', price: 49900, old: 84000, m: 4158 },
    mentoring: { id: 'mentoring', title: 'Персональное наставничество до результата', price: 79000, old: 115000, m: 6583 },
    b2b5: { id: 'b2b5', title: 'Корпоративный доступ B2B: Команда до 5 чел.', price: 69000, old: 95000, m: 5750 },
    b2b15: { id: 'b2b15', title: 'Корпоративный доступ B2B: Отдел до 15 чел.', price: 149000, old: 210000, m: 12417 }
  };

  let DB = JSON.parse(localStorage.getItem('tp_core_v1') || 'null') || {
    u: null,
    users: Array.of(),
    reg: Array.of({ cert: 'TP-2026-8K4M9-W7', fio: 'Верещагина Ксения Руслановна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' }),
    gifts: Array.of()
  };
  const save = () => localStorage.setItem('tp_core_v1', JSON.stringify(DB));
  let curTariff = TARIFFS.manager;
  let admOpen = false;

  window.go = function(id) {
    const el = document.getElementById('p-' + id);
    if (!el) { location.href = 'index.html#' + id; return; }
    document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.style.setProperty('display', 'none', 'important'); });
    el.classList.add('active');
    el.style.setProperty('display', 'block', 'important');
    window.scrollTo(0, 0);
    if (id === 'cab') renderCab(DB.u ? (DB.u.lastIdx || 0) : 0);
    if (id === 'adm') renderAdm();
  };

  window.calcIncome = function() {
    const box = document.getElementById('calcRes');
    if (!box) return;
    const r = document.getElementById('calcRole').value, l = Number(document.getElementById('calcLoad').value);
    const inc = {
      design: l === 1 ? '35 000 – 50 000 ₽/мес.' : '70 000 – 110 000 ₽/мес.',
      manager: l === 1 ? '45 000 – 65 000 ₽/мес.' : '90 000 – 140 000 ₽/мес.',
      analyst: l === 1 ? '50 000 – 75 000 ₽/мес.' : '100 000 – 160 000 ₽/мес.',
      seller: l === 1 ? 'от 120 000 ₽ чистой прибыли' : 'от 250 000 ₽ чистой прибыли'
    };
    const t = TARIFFS[r];
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
      <div><span style="font-size:12px;font-weight:700;color:#1d4ed8;">РЕКОМЕНДУЕМАЯ ПРОГРАММА:</span><h3 style="margin:4px 0;">${t.title}</h3>
        <p style="margin:0;font-size:14px;">Прогноз дохода: <strong style="color:#0f766e;">${inc[r]}</strong> • Стоимость: <strong>${t.price.toLocaleString('ru-RU')} ₽</strong></p>
      </div><button type="button" onclick="openBuy('${r}')" class="btn b-blue">Начать обучение</button></div>`;
  };

  window.checkCert = function() {
    const v = document.getElementById('vIn').value.trim().toUpperCase();
    if (!v) return alert('Введите регистрационный номер сертификата.');
    const f = DB.reg.find(x => x.cert === v);
    document.getElementById('vOut').innerHTML = f
      ? `<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Подлинный сертификат РФ!</strong> Выпускник: ${f.fio} • Курс: «${f.course}» • Выдан: ${f.dt}</p>`
      : `<p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Документ № ${v} в реестре РФ не найден.</p>`;
  };
  window.openBuy = function(cid) {
    if (!document.getElementById('p-buy')) { location.href = 'index.html#buy=' + cid; return; }
    curTariff = TARIFFS[cid] || TARIFFS.manager;
    const b2bSel = cid.startsWith('b2b') ? `<label>Масштаб команды:</label><select onchange="openBuy(this.value)">
      <option value="b2b5" ${cid==='b2b5'?'selected':''}>Команда до 5 сотрудников — 69 000 ₽</option>
      <option value="b2b15" ${cid==='b2b15'?'selected':''}>Отдел / Агентство до 15 сотрудников — 149 000 ₽</option>
    </select>` : '';
    document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:540px;padding:44px 20px;"><div class="box">
      <h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;">${curTariff.title}</p>
      <h3 style="font-size:24px;margin-bottom:16px;">К оплате: ${curTariff.price.toLocaleString('ru-RU')} ₽ <span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span></h3>
      ${b2bSel}
      <label>ФИО ученика или название компании:</label><input id="bFio" placeholder="Введите ФИО или организацию">
      <label>Email (куда придут чек, договор и пароль):</label><input id="bMail" type="email" placeholder="Введите действующий Email">
      <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin:10px 0;"><input type="checkbox" id="chkOf" style="width:auto;margin-top:2px;"><span>Принимаю условия <a href="oferta.html" target="_blank">Договора публичной оферты</a> (70% ПО, 30% модули)</span></label>
      <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin-bottom:16px;"><input type="checkbox" id="chkPd" style="width:auto;margin-top:2px;"><span>Даю <a href="consent.html" target="_blank">Согласие на обработку ПДн</a> по <a href="privacy.html" target="_blank">Политике 152-ФЗ</a></span></label>
      <button type="button" onclick="payNow()" class="btn b-blue full">Перейти к оплате и открыть кабинет</button>
    </div></div>`;
    go('buy');
  };

  window.payNow = function() {
    const fio = document.getElementById('bFio').value.trim(), email = document.getElementById('bMail').value.trim().toLowerCase();
    if (!fio || !email) return alert('Укажите ФИО и Email.');
    if (!document.getElementById('chkOf').checked || !document.getElementById('chkPd').checked) return alert('Примите Оферту и Согласие по 152-ФЗ.');
    const baseCid = (curTariff.id === 'mentoring' || curTariff.id.startsWith('b2b')) ? 'seller' : curTariff.id;
    const pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
    const uObj = { fio, email, pass, cid: baseCid, plan: curTariff.title, paid: true, done: Array.of(), lastIdx: 0, cert: '' };
    DB.u = uObj; DB.users.unshift(uObj); save();
    fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'paid_access', fio, email, pass, course: curTariff.title, price: curTariff.price, dt: DT }) }).catch(() => {});
    go('cab');
  };

  window.openGift = function() {
    if (!document.getElementById('p-buy')) { location.href = 'index.html#gift'; return; }
    document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:540px;padding:44px 20px;"><div class="box">
      <span class="c-tag">Полная стоимость курса • Без доплат для получателя</span>
      <h2>Оформление подарочного сертификата А4</h2>
      <label>Выберите программу обучения в подарок:</label>
      <select id="gCourse">
        <option value="design">Инфографика и дизайн карточек 3:4 — 14 900 ₽</option>
        <option value="analyst">Аналитика маркетплейсов и управление ДРР — 24 900 ₽</option>
        <option value="manager" selected>Менеджер маркетплейсов: Ozon + Wildberries — 29 900 ₽</option>
        <option value="seller">Селлер с нуля: запуск собственного магазина — 49 900 ₽</option>
        <option value="mentoring">Персональное наставничество до результата — 79 000 ₽</option>
      </select>
      <label>ФИО получателя подарка:</label><input id="gTo" placeholder="Кому дарите обучение">
      <label>Ваш Email (для получения чека, договора и сертификата):</label><input id="gMail" type="email" placeholder="Ваш действующий Email">
      <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin:10px 0 16px;"><input type="checkbox" id="gChk" style="width:auto;margin-top:2px;"><span>Принимаю условия <a href="oferta.html" target="_blank">Договора оферты</a> и <a href="privacy.html" target="_blank">Политики 152-ФЗ</a></span></label>
      <button type="button" onclick="buyGiftNow()" class="btn b-gold full">Оформить подарочный сертификат</button>
    </div></div>`;
    go('buy');
  };

  window.buyGiftNow = function() {
    const cid = document.getElementById('gCourse').value, toFio = document.getElementById('gTo').value.trim(), mail = document.getElementById('gMail').value.trim().toLowerCase();
    if (!toFio || !mail || !document.getElementById('gChk').checked) return alert('Заполните все поля и примите Оферту.');
    const t = TARIFFS[cid], code = 'GIFT-' + Math.floor(100000 + Math.random() * 899999);
    DB.gifts.unshift({ code, cid, toFio, mail, used: false }); save();
    document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:680px;padding:44px 20px;"><div class="box" style="border:2px solid #b45309;">
      <h2 style="color:#b45309;">🎁 Подарочный сертификат оформлен (код: ${code})</h2>
      <div id="printCert" class="cert-a4"><div class="cert-frame">
        <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ПОДАРОЧНЫЙ СЕРТИФИКАТ</span><span>Код: <strong>${code}</strong></span></div>
        <div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">НА ПОЛНОЕ ПРОХОЖДЕНИЕ ПРОГРАММЫ ОБУЧЕНИЯ</div>
        <p>Настоящий сертификат дает право</p><div class="cert-fio">${toFio.toUpperCase()}</div>
        <p>на 100% доступ ко всем модулям, тренажерам и экзамену по программе<br><strong>«${t.title}»</strong></p>
        <div class="cert-skills">Активация в Личном кабинете на torgpuls.ru по коду ${code}</div>
        <div class="cert-bot"><div>Оплачено: <strong>${t.price.toLocaleString('ru-RU')} ₽ (100%)</strong><br>Дата: ${DT}</div><div class="seal">ТОРГПУЛЬС<br>ПОДАРОК<br>РФ • ${YR}</div></div>
      </div></div><button type="button" onclick="window.print()" class="btn b-gold">Распечатать / Скачать PDF</button>
    </div></div>`;
  };
  window.enterDemo = function(cid = 'manager') {
    DB.u = { fio: 'Гость (Демо-доступ)', email: 'demo@torgpuls.ru', pass: '', cid, paid: false, done: Array.of(), lastIdx: 0, cert: '' };
    save(); renderCab(0);
  };

  window.loginStud = function() {
    const m = document.getElementById('lMail').value.trim().toLowerCase(), p = document.getElementById('lPass').value.trim();
    const f = DB.users.find(x => x.email === m && x.pass === p);
    if (!f) return alert('Неверный Email или пароль. Проверьте письмо или откройте демо-урок.');
    DB.u = f; save(); renderCab(f.lastIdx || 0);
  };

  window.activateGift = function() {
    const code = document.getElementById('gCode').value.trim().toUpperCase(), mail = document.getElementById('gActM').value.trim().toLowerCase();
    const g = DB.gifts.find(x => x.code === code && !x.used);
    if (!g || !mail) return alert('Код сертификата не найден или не указан Email.');
    g.used = true;
    const baseCid = g.cid === 'mentoring' ? 'seller' : g.cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
    const uObj = { fio: g.toFio, email: mail, pass, cid: baseCid, plan: TARIFFS[g.cid].title, paid: true, done: Array.of(), lastIdx: 0, cert: '' };
    DB.u = uObj; DB.users.unshift(uObj); save();
    renderCab(0, `🎁 Подарок активирован! Ваш пароль для входа: ${pass}`);
  };

  window.renderCab = function(idx = 0, msg = '', step = 0) {
    const box = document.getElementById('p-cab');
    if (!DB.u) {
      box.innerHTML = `<div class="w" style="max-width:480px;padding:60px 20px;"><div class="box">
        <h2>Вход в учебный кабинет</h2><p style="font-size:13px;color:#64748b;">Введите Email и пароль из письма от школы «ТОРГПУЛЬС»:</p>
        <label>Email:</label><input id="lMail" type="email" placeholder="Ваш Email">
        <label>Пароль:</label><input id="lPass" type="password" placeholder="Пароль (TP-XXXXXX)">
        <button type="button" onclick="loginStud()" class="btn b-blue full" style="margin-bottom:14px;">Войти в кабинет</button>
        <details style="margin-bottom:14px;background:#fefce8;padding:10px;border-radius:8px;border:1px solid #fde047;">
          <summary style="cursor:pointer;font-weight:700;font-size:13px;color:#854d0e;">🎁 Активировать подарочный сертификат</summary>
          <div style="margin-top:8px;"><input id="gCode" placeholder="Код (GIFT-XXXXXX)"><input id="gActM" type="email" placeholder="Ваш Email"><button type="button" onclick="activateGift()" class="btn btn-sm b-gold full">Активировать</button></div>
        </details>
        <p style="font-size:12px;color:#64748b;margin-bottom:8px;">Бесплатный 1-й модуль любого курса до оплаты:</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button type="button" onclick="enterDemo('manager')" class="btn btn-sm b-teal">Демо: Менеджер</button>
          <button type="button" onclick="enterDemo('design')" class="btn btn-sm b-teal">Демо: Дизайн</button>
          <button type="button" onclick="enterDemo('analyst')" class="btn btn-sm b-teal">Демо: Аналитика</button>
          <button type="button" onclick="enterDemo('seller')" class="btn btn-sm b-teal">Демо: Селлер</button>
        </div></div></div>`;
      return;
    }
    const u = DB.u, c = (window.COURSES_DB && window.COURSES_DB[u.cid]) || { title: 'Менеджер маркетплейсов', lessons: Array.of() };
    if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите полный доступ.'; idx = 0; step = 0; }
    u.lastIdx = idx; save();
    const isEx = idx === c.lessons.length;
    const nav = c.lessons.map((l, i) => `<a href="#l${i}" onclick="renderCab(${i},'',0);return false" class="mod-link ${idx===i?'on':(!u.paid&&i>0?'lock':'')}"><span>${l.t}</span><span>${u.done.includes(i)?'✅':(u.paid||i===0?'▶':'🔒')}</span></a>`).join('');
    let body = '';
    if (!isEx && c.lessons[idx]) {
      const L = c.lessons[idx], steps = (L.steps && L.steps.length) ? L.steps : Array.of({ q: L.taskQ, type: L.taskType, ph: L.placeholder, check: L.check, err: L.err });
      const st = steps[step] || steps[0];
      window._curCheck = function() {
        const val = document.getElementById('tAns').value.trim();
        if (st.check(val)) {
          if (step + 1 < steps.length) { renderCab(idx, `✅ Шаг ${step + 1} сдан! Переходим к шагу ${step + 2}.`, step + 1); return; }
          if (!u.done.includes(idx)) u.done.push(idx);
          save();
          renderCab(idx + 1 < c.lessons.length ? idx + 1 : c.lessons.length, '✅ Модуль полностью сдан! Открыт следующий этап.', 0);
        } else renderCab(idx, '❌ ' + st.err, step);
      };
      body = `<h3>${L.t}</h3><div class="wb-screen">${L.theory}</div>
        <div style="background:#eff6ff;padding:8px 12px;border-radius:8px;font-size:12px;font-weight:700;color:#1e3a8a;margin-bottom:8px;">Практикум: Шаг ${step + 1} из ${steps.length}</div>
        <p style="font-weight:700;margin-bottom:8px;">${st.q}</p>
        <input id="tAns" type="${st.type==='num'?'number':'text'}" placeholder="${st.ph}">
        <button type="button" onclick="window._curCheck()" class="btn b-teal">Проверить решение</button>
        ${u.paid && window.GRADUATE_PACK ? window.GRADUATE_PACK : ''}`;
    } else {
      const qs = window.EXAM_QUESTIONS || Array.of();
      body = `<h3>Итоговая аттестация: «${u.plan || c.title}»</h3>` + qs.map((q, qi) => `<div style="margin-bottom:12px;padding:12px;background:#f8fafc;border-radius:10px;"><p style="font-weight:700;margin-bottom:6px;">${q.q}</p>${q.opts.map((o, oi) => `<label style="display:flex;gap:8px;font-weight:400;font-size:13px;margin:4px 0;"><input type="radio" name="eq${qi}" value="${oi}" style="width:auto;">${o}</label>`).join('')}</div>`).join('') + `<button type="button" onclick="finishExam()" class="btn b-gold full">Завершить курс и получить сертификат</button>`;
    }
    const certHtml = u.cert ? `<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат РФ: № ${u.cert}</h3><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • РЕЕСТР РФ</span><span>№ <strong>${u.cert}</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">${u.fio.toUpperCase()}</div><p>Успешно завершил(а) программу <strong>«${u.plan || c.title}»</strong></p><div class="cert-bot"><div>Дата: ${DT}</div><div class="seal">ТОРГПУЛЬС<br>РФ • ${YR}</div></div></div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать</button></div>` : '';
    box.innerHTML = `<div class="w" style="padding:30px 20px;"><div style="background:#070b14;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><h2 style="color:#fff;">Ученик: ${u.fio}</h2><p style="color:#93c5fd;margin:0;">Программа: ${u.plan || c.title}</p></div>
      <button type="button" onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button></div>
      ${msg ? `<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border-radius:10px;margin-bottom:16px;font-weight:600;">${msg}</div>` : ''}${certHtml}
      <div class="cab-grid"><div><div class="box"><h3>Модули</h3>${nav}<a href="#ex" onclick="renderCab(${c.lessons.length},'',0);return false" class="mod-link"><span>🎓 Итоговый экзамен</span><span>▶</span></a></div></div>
      <div class="box">${body}</div></div></div>`;
  };

  window.finishExam = function() {
    const c = window.COURSES_DB[DB.u.cid], qs = window.EXAM_QUESTIONS || Array.of();
    if (DB.u.done.length < c.lessons.length) return renderCab(c.lessons.length, '🔒 Сначала пройдите все модули курса!');
    let ok = 0; qs.forEach((q, qi) => { const s = document.querySelector(`input[name="eq${qi}"]:checked`); if (s && Number(s.value) === q.ans) ok++; });
    if (ok < 5) return renderCab(c.lessons.length, `❌ Верно ${ok} из 6. Нужно минимум 5 из 6.`);
    if (!DB.u.cert) {
      DB.u.cert = `TP-${YR}-${Math.floor(10000 + Math.random() * 89999)}-RF`;
      DB.reg.unshift({ cert: DB.u.cert, fio: DB.u.fio, course: DB.u.plan || c.title, dt: DT });
      save();
    }
    renderCab(c.lessons.length, `🎉 Экзамен сдан! Сертификат № ${DB.u.cert} внесен в реестр РФ.`);
  };

  window.renderAdm = function(msg = '') {
    const box = document.getElementById('p-adm');
    if (!admOpen) {
      box.innerHTML = `<div class="w" style="max-width:420px;padding:60px 20px;"><div class="box">
        <h3>Панель руководителя школы</h3><p style="font-size:13px;color:#64748b;">Введите пароль администратора «ТОРГПУЛЬС»:</p>
        <input id="aPwd" type="password" placeholder="Пароль руководителя">
        <button type="button" onclick="if(document.getElementById('aPwd').value==='123456'){admOpen=true;renderAdm();}else{alert('Неверный пароль');}" class="btn b-gold full">Войти в админку</button>
      </div></div>`;
      return;
    }
    const uHtml = DB.users.map((x, i) => `<div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;"><div><strong>${x.fio}</strong> (${x.email}) • Пароль: <strong>${x.pass}</strong></div><button type="button" onclick="DB.u=DB.users[${i}];save();go('cab');" class="btn btn-sm b-teal">Кабинет</button></div>`).join('') || '<p style="font-size:13px;color:#64748b;">Пока нет учеников.</p>';
    box.innerHTML = `<div class="w" style="padding:30px 20px;"><div class="cab-grid">
      <div class="box"><h3>Выдача доступа ученику</h3>${msg ? `<p style="color:#0f766e;font-weight:700;">${msg}</p>` : ''}
        <input id="aFio" placeholder="ФИО ученика"><input id="aMail" type="email" placeholder="Email ученика">
Менеджер маркетплейсов (29 900 ₽)Инфографика 3:4 (14 900 ₽)Аналитика и ДРР (24 900 ₽)Селлер с нуля (49 900 ₽)
Открыть доступ ученику
🧪 Тест-кабинет руководителя
База учеников (${DB.users.length})${uHtml}`;
};
window.admGive = function() {
const fio = document.getElementById('aFio').value.trim(), email = document.getElementById('aMail').value.trim().toLowerCase(), cid = document.getElementById('aC').value;
if (!fio || !email) return alert('Введите ФИО и Email.');
const pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
DB.users.unshift({ fio, email, pass, cid, plan: TARIFFS[cid].title, paid: true, done: Array.of(), lastIdx: 0, cert: '' }); save();
renderAdm(✅ Доступ открыт! Логин: ${email} • Пароль: ${pass});
};
function initHome() {
const box = document.getElementById('homeCourses');
if (box && window.COURSES_DB) {
box.innerHTML = Array.of('design', 'manager', 'analyst', 'seller').map(k => {
const c = window.COURSES_DB[k], t = TARIFFS[k];
return `${k==='manager'?'Выбор 74% учеников':''}
${c.duration}${t.title}${c.desc}
{c.skills.map(s => `<li>{s}`).join('')}
Посмотреть все модули (${c.lessons.length})
{c.lessons.map(l => `<li>{l.t}`).join('')}
${t.price.toLocaleString('ru-RU')} ₽ ${t.old.toLocaleString('ru-RU')} ₽
Рассрочка 0% от ${t.m.toLocaleString('ru-RU')} ₽/мес. • Чек + Договор
Оформить доступ к программе`;
}).join('');
}
calcIncome();
const h = location.hash.replace('#', '');
if (h === 'gift') openGift();
else if (h.startsWith('buy=')) openBuy(h.split('=')[1]);
else if (h === 'cab' || h === 'adm') go(h);
}
window.addEventListener('DOMContentLoaded', initHome);
window.addEventListener('hashchange', initHome);
})();

---

### Подключаем `core_engine.js` в самом конце `index.html` (1 замена)
1. Откройте [редактирование index.html](https://github.com/ggunster1-sketch/torgpuls-platform/edit/main/index.html).
2. Прокрутите в **самый низ файла** и замените последние 4 строки перед `</body>` на:

```html
  <script src="course_lessons_pro.js?v=4"></script>
  <script src="core_engine.js?v=1"></script>
</body>
</html>
