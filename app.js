const CUR_YEAR = new Date().getFullYear();
const TODAY_STR = new Date().toLocaleDateString('ru-RU');
const ADMIN_SHA256 = '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5';

async function sha256Hex(str) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function genSecureCertId() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const arr = new Uint32Array(7);
  crypto.getRandomValues(arr);
  let body = '', sum = 0;
  for (let i = 0; i < 5; i++) { const idx = arr[i] % chars.length; body += chars[idx]; sum += idx; }
  const chk = chars[sum % chars.length] + chars[(sum + arr[5]) % chars.length];
  return `TP-${CUR_YEAR}-${body}-${chk}`;
}

const CLEAN_REG = Array.of(
  { cert: 'TP-2026-8K4M9-W7', fio: 'Верещагина Ксения Руслановна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' },
  { cert: 'TP-2026-3R9V2-N4', fio: 'Савченко Арсений Богданович', course: 'Селлер с нуля: запуск магазина', dt: '29.11.2026' }
);
let DB = JSON.parse(localStorage.getItem('tp_db_v9') || 'null') || { u: null, users: Array.of(), reg: CLEAN_REG };
let sel = { cid: 'manager', name: 'Менеджер маркетплейсов: Ozon + WB', price: 24900 };
const save = () => localStorage.setItem('tp_db_v9', JSON.stringify(DB));

function go(id) {
  const target = document.getElementById('p-' + id);
  if (!target) { location.href = 'index.html#' + id; return; }
  document.querySelectorAll('.page').forEach(el => { el.classList.remove('active'); el.style.display = 'none'; });
  target.classList.add('active');
  target.style.display = 'block';
  window.scrollTo(0, 0);
  if (id === 'cab') renderCab(DB.u && typeof DB.u.lastIdx === 'number' ? DB.u.lastIdx : 0, '', DB.u && typeof DB.u.lastStep === 'number' ? DB.u.lastStep : 0);
  if (id === 'adm') renderAdm();
}

function sendMailEvent(payload) {
  fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) }).catch(() => {});
}

function renderHomeCourses() {
  const box = document.getElementById('homeCourses'), sBox = document.getElementById('homeSellerCard');
  if (!box || !window.COURSES_DB) return;
  const top3 = Array.of('design', 'manager', 'analyst').map(k => window.COURSES_DB[k]).filter(Boolean);
  box.innerHTML = top3.map(c => `<div class="card ${c.popular ? 'hit' : ''}">
    ${c.popular ? '<div class="ribbon">Выбор 74% учеников</div>' : ''}
    <div><span class="c-tag">${c.duration}</span><h3>${c.title}</h3>
      <p style="font-size:13px;color:#475569;margin:8px 0 10px;">${c.desc}</p>
      <ul class="c-ul">${c.skills.map(s => `<li>${s}</li>`).join('')}</ul>
      <details style="margin:8px 0 12px;background:#f8fafc;padding:8px 10px;border-radius:8px;border:1px solid #e2e8f0;font-size:12px;">
        <summary style="cursor:pointer;font-weight:700;color:#1d4ed8;">Посмотреть все модули (${c.lessons.length})</summary>
        <ol style="margin:8px 0 0 16px;color:#334155;line-height:1.5;">${c.lessons.map(l => `<li>${l.t}</li>`).join('')}</ol>
      </details>
    </div>
    <div><div class="price">${c.price.toLocaleString('ru-RU')} ₽ <s>${c.oldPrice.toLocaleString('ru-RU')} ₽</s></div>
      <div class="rass">Рассрочка 0% от ${c.monthly.toLocaleString('ru-RU')} ₽/мес. • Чек + Договор</div>
      <button onclick="openBuy('${c.id}')" class="btn b-blue full">Оформить доступ к курсу</button>
    </div></div>`).join('');
  const sc = window.COURSES_DB.seller;
  if (sBox && sc) {
    sBox.innerHTML = `<div class="card" style="border:2px solid #0f766e;"><div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;">
      <div style="max-width:720px;"><span class="c-tag" style="background:#ccfbf1;color:#0f766e;">${sc.duration} • Флагман для бизнеса</span>
        <h3>${sc.title}</h3><p style="font-size:14px;color:#475569;margin:6px 0 10px;">${sc.desc}</p>
        <details style="background:#f8fafc;padding:8px 12px;border-radius:8px;border:1px solid #e2e8f0;font-size:12px;">
          <summary style="cursor:pointer;font-weight:700;color:#0f766e;">Раскрыть программу всех 12 модулей селлера</summary>
          <ol style="margin:8px 0 0 18px;color:#334155;line-height:1.5;">${sc.lessons.map(l => `<li>${l.t}</li>`).join('')}</ol>
        </details>
      </div>
      <div style="min-width:240px;"><div class="price">${sc.price.toLocaleString('ru-RU')} ₽ <s>${sc.oldPrice.toLocaleString('ru-RU')} ₽</s></div>
        <div class="rass">Рассрочка 0% от ${sc.monthly.toLocaleString('ru-RU')} ₽/мес.</div>
        <button onclick="openBuy('seller')" class="btn b-teal full">Оформить доступ селлера</button>
      </div></div></div>`;
  }
}
function checkCert() {
  const id = document.getElementById('vIn').value.trim().toUpperCase();
  if (!id) return alert('Введите регистрационный номер сертификата.');
  const f = DB.reg.find(r => r.cert === id);
  document.getElementById('vOut').innerHTML = f
    ? `<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Подлинный сертификат РФ!</strong> Выпускник: ${f.fio} • Программа: «${f.course}» • Выдан: ${f.dt}</p>`
    : `<p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Документ № ${id} в официальном реестре РФ не найден.</p>`;
}

function openBuy(cid) {
  if (!document.getElementById('p-buy')) { location.href = 'index.html#buy=' + cid; return; }
  const c = (window.COURSES_DB && window.COURSES_DB[cid]) || { id: 'manager', title: 'Менеджер маркетплейсов: Ozon + WB', price: 24900 };
  sel = { cid: c.id, name: c.title, price: c.price };
  document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:520px;padding:44px 20px;"><div class="box">
    <h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;margin:6px 0;">${sel.name}</p>
    <h3 id="bSum" style="font-size:24px;margin-bottom:16px;">К оплате: ${sel.price.toLocaleString('ru-RU')} ₽ <span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span></h3>
    <label>Ваши ФИО (для договора оферты и сертификата):</label><input id="bFio" placeholder="Введите фамилию, имя и отчество">
    <label>Ваш Email (логин, куда придут чек, договор и пароль):</label><input id="bMail" type="email" placeholder="Введите действующий Email">
    <label>Промокод на скидку 1 000 ₽:</label><input id="bPromo" oninput="applyPromo()" placeholder="Введите промокод при наличии">
    <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin:10px 0 8px;cursor:pointer;">
      <input type="checkbox" id="chkOf" style="width:auto;margin-top:2px;">
      <span>Принимаю условия <a href="oferta.html" target="_blank">Договора публичной оферты</a> (70% ПО, 30% модули)</span>
    </label>
    <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin-bottom:14px;cursor:pointer;">
      <input type="checkbox" id="chkPd" style="width:auto;margin-top:2px;">
      <span>Даю <a href="consent.html" target="_blank">Согласие на обработку ПДн</a> по <a href="privacy.html" target="_blank">Политике 152-ФЗ</a></span>
    </label>
    <button onclick="pay()" class="btn b-blue full">Перейти к оплате и получить доступ</button>
  </div></div>`;
  go('buy');
}

function applyPromo() {
  const c = document.getElementById('bPromo').value.trim();
  const p = c.length >= 4 ? Math.max(1000, sel.price - 1000) : sel.price;
  document.getElementById('bSum').innerHTML = `К оплате: ${p.toLocaleString('ru-RU')} ₽ ${c.length >= 4 ? '<span style="font-size:13px;color:#0f766e;">(скидка 1 000 ₽ применена!)</span>' : '<span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span>'}`;
}

function pay() {
  const fio = document.getElementById('bFio').value.trim(), email = document.getElementById('bMail').value.trim().toLowerCase();
  if (!fio || !email) return alert('Укажите ФИО и Email.');
  if (!document.getElementById('chkOf').checked || !document.getElementById('chkPd').checked) return alert('Примите Оферту и Согласие по 152-ФЗ.');
  const pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
  const userObj = { fio, email, pass, cid: sel.cid, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
  DB.u = userObj; DB.users.unshift(userObj); save();
  sendMailEvent({ action: 'paid_access', fio, email, pass, course: sel.name, price: sel.price, dt: TODAY_STR });
  go('cab');
}

function loginStudent() {
  const mail = document.getElementById('lMail').value.trim().toLowerCase(), pass = document.getElementById('lPass').value.trim();
  const found = DB.users.find(x => x.email === mail && x.pass === pass);
  if (!found) return alert('Неверный Email или пароль. Проверьте письмо от школы «ТОРГПУЛЬС» или откройте демо-урок.');
  DB.u = found; save(); renderCab(found.lastIdx || 0, '', found.lastStep || 0);
}

function enterDemo(cid = 'manager') {
  DB.u = { fio: 'Гость (Демо-доступ)', email: 'demo@torgpuls.ru', pass: '', cid, paid: false, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'DEMO' };
  save(); renderCab(0, '', 0);
}

function certTemplate(u, cTitle) {
  return `<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат сформирован, отправлен на почту и внесен в реестр РФ!</h3>
    <div id="printCert" class="cert-a4" style="position:relative;user-select:none;"><div class="wm-overlay">ОФИЦИАЛЬНЫЙ ДОКУМЕНТ • ${u.cert} • ${u.fio}</div><div class="cert-frame">
      <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ОНЛАЙН-ШКОЛА РФ</span><span>Рег. № <strong>${u.cert}</strong></span></div>
      <div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">О ПРОХОЖДЕНИИ АВТОРСКОГО ПРАКТИКУМА-ТРЕНАЖЕРА</div>
      <p style="font-size:14px;">Настоящим подтверждается, что</p><div class="cert-fio">${u.fio.toUpperCase()}</div>
      <p style="font-size:14px;">успешно завершил(а) полный практический курс и сдал(а) квалификационный экзамен<br>по программе <strong>«${cTitle}»</strong></p>
      <div class="cert-skills">Подтвержденные компетенции: Кабинеты Ozon/WB • Юнит-экономика • SEO/LSI-семантика • Управление ДРР</div>
      <div class="cert-bot">
        <div>Дата выдачи: <strong>${TODAY_STR}</strong><br><span style="color:#1d4ed8;font-weight:700;">Проверка: torgpuls.ru/registry.html?vid=${u.cert}</span></div>
        <div style="text-align:center;"><div class="seal">ТОРГПУЛЬС<br>ОФИЦИАЛЬНО<br>РФ • ${CUR_YEAR}</div><span style="font-size:10px;color:#64748b;">Козина А.С. • ИНН 253913599115</span></div>
        <svg width="64" height="64" viewBox="0 0 36 36" style="border:2px solid #0f172a;padding:2px;background:#fff;"><path d="M2 2h10v10H2zm2 2v6h6V4zm2 2h2v2H6zm18-4h10v10H24zm2 2v6h6V4zm2 2h2v2h-2zM2 24h10v10H2zm2 2v6h6v-6zm2 2h2v2H6zm12-12h4v4h-4zm6 4h4v4h-4zm-6 6h4v8h-4zm8 2h6v6h-6z" fill="#0f172a"/></svg>
      </div>
    </div></div><button onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать сертификат А4</button></div>`;
}
function syncUserRecord() {
  if (!DB.u) return;
  const idx = DB.users.findIndex(x => x.email === DB.u.email);
  if (idx !== -1) DB.users[idx] = DB.u;
  save();
}

function getLessonSteps(L) {
  if (L.steps && L.steps.length) return L.steps;
  return Array.of({ q: L.taskQ, type: L.taskType, ph: L.placeholder, check: L.check, err: L.err });
}

function renderCab(idx = 0, msg = '', stepIdx = 0) {
  if (!DB.u) {
    document.getElementById('p-cab').innerHTML = `<div class="w" style="max-width:460px;padding:60px 20px;"><div class="box">
      <h2>Вход в учебный кабинет</h2><p style="font-size:13px;color:#64748b;margin:6px 0 16px;">Введите Email и пароль из письма от онлайн-школы «ТОРГПУЛЬС»:</p>
      <label>Ваш Email:</label><input id="lMail" type="email" placeholder="Введите ваш Email">
      <label>Пароль доступа:</label><input id="lPass" type="password" placeholder="Введите пароль (TP-XXXXXX)">
      <button onclick="loginStudent()" class="btn b-blue full" style="margin-bottom:14px;">Войти и продолжить обучение</button>
      <div style="border-top:1px solid #e2e8f0;padding-top:12px;">
        <p style="font-size:12px;color:#64748b;margin-bottom:8px;">Хотите оценить методику до оплаты? Откройте 1-й модуль любого курса бесплатно:</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button onclick="enterDemo('manager')" class="btn btn-sm b-teal">Демо: Менеджер</button>
          <button onclick="enterDemo('design')" class="btn btn-sm b-teal">Демо: Дизайн 3:4</button>
          <button onclick="enterDemo('analyst')" class="btn btn-sm b-teal">Демо: Аналитика</button>
          <button onclick="enterDemo('seller')" class="btn btn-sm b-teal">Демо: Селлер</button>
        </div>
      </div>
    </div></div>`;
    return;
  }
  const u = DB.u, c = window.COURSES_DB[u.cid] || window.COURSES_DB.manager;
  if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите полный доступ к программе.'; idx = 0; stepIdx = 0; }
  u.lastIdx = idx; u.lastStep = stepIdx;
  syncUserRecord();
  const isExam = idx === c.lessons.length;
  const nav = c.lessons.map((l, i) => {
    const ok = u.done.includes(i);
    return `<a href="#l${i}" onclick="renderCab(${i},'',0);return false" class="mod-link ${idx===i?'on':(!u.paid&&i>0?'lock':'')}"><span>${l.t}</span><span>${ok?'✅':(u.paid||i===0?'▶':'🔒')}</span></a>`;
  }).join('');
  let body = '';
  if (!isExam) {
    const L = c.lessons[idx], steps = getLessonSteps(L), curSt = steps[stepIdx] || steps[0];
    body = `<h3>${L.t}</h3><div class="wb-screen"><div style="font-size:14px;line-height:1.65;color:#1e293b;">${L.theory}</div></div>
      <div style="background:#eff6ff;padding:8px 12px;border-radius:8px;font-size:12px;font-weight:700;color:#1e3a8a;margin-bottom:8px;">Практикум: Шаг ${stepIdx + 1} из ${steps.length}</div>
      <p style="margin:6px 0 8px;font-size:14px;font-weight:700;">${curSt.q}</p>
      <input id="tAns" type="${curSt.type==='num'?'number':'text'}" placeholder="${curSt.ph}">
      <button onclick="chkLesson(${idx},${stepIdx})" class="btn b-teal">Проверить шаг ${stepIdx + 1} из ${steps.length}</button>`;
  } else {
    const qHtml = window.EXAM_QUESTIONS.map((q, qi) => `<div style="margin-bottom:14px;padding:12px;background:#f8fafc;border-radius:10px;">
      <p style="font-weight:700;font-size:14px;margin-bottom:6px;">${q.q}</p>
      ${q.opts.map((o, oi) => `<label style="display:flex;gap:8px;font-weight:400;font-size:13px;margin:4px 0;cursor:pointer;"><input type="radio" name="eq${qi}" value="${oi}" style="width:auto;">${o}</label>`).join('')}
    </div>`).join('');
    body = `<h3>Итоговая аттестация: «${c.title}»</h3><p style="font-size:13px;color:#64748b;margin-bottom:14px;">Ответьте минимум на 5 из 6 вопросов для выпуска сертификата РФ:</p>${qHtml}<button onclick="submitExam()" class="btn b-gold full">Завершить курс и получить сертификат</button>`;
  }
  const prog = Math.min(100, Math.round((u.done.length / c.lessons.length) * 100));
  const demoBar = !u.paid ? `<div style="background:#eff6ff;padding:12px 16px;border-radius:12px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
    <span style="font-size:13px;color:#1e3a8a;font-weight:700;">Вы в демо-режиме (открыт Модуль 1). Переключить курс:</span>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button onclick="enterDemo('manager')" class="btn btn-sm b-blue">Менеджер</button>
      <button onclick="enterDemo('design')" class="btn btn-sm b-blue">Дизайн</button>
      <button onclick="enterDemo('analyst')" class="btn btn-sm b-blue">Аналитика</button>
      <button onclick="enterDemo('seller')" class="btn btn-sm b-blue">Селлер</button>
    </div>
  </div>` : '';
  document.getElementById('p-cab').innerHTML = `<div class="w" style="padding:30px 20px;">
    <div style="background:#070b14;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><h2>Ученик: ${u.fio}</h2><p style="color:#93c5fd;">Программа: ${c.title} • Пройдено: ${prog}% (сохранено)</p></div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <span style="background:rgba(255,255,255,0.1);padding:9px 12px;border-radius:10px;font-size:12px;">Партнерка 10%: <strong>torgpuls.ru/?ref=${u.ref}</strong></span>
        <button onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button>
      </div>
    </div>${demoBar}
    ${msg ? `<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border:1px solid #bfdbfe;border-radius:10px;margin-bottom:18px;font-weight:600;">${msg}</div>` : ''}${u.cert ? certTemplate(u, c.title) : ''}
    <div class="cab-grid"><div><div class="box"><h3 style="margin-bottom:10px;">Программа модулей</h3>${nav}
      <a href="#ex" onclick="renderCab(${c.lessons.length},'',0);return false" class="mod-link ${isExam?'on':(!u.paid?'lock':'')}"><span>🎓 Итоговый экзамен</span><span>${u.cert?'✅':(u.paid?'▶':'🔒')}</span></a>
    </div><div class="box"><h4>📚 База знаний методиста 24/7</h4><p style="font-size:12px;color:#64748b;margin:4px 0 8px;">Быстрая справка по терминам, SEO, логистике, налогам и ДРР:</p>
      <input id="aiQ" placeholder="Например: LSI, FBO, ДРР или налог..."><button onclick="document.getElementById('aiOut').innerHTML=window.getTutorReply(document.getElementById('aiQ').value)" class="btn btn-sm b-teal full">Найти ответ в базе</button>
      <div id="aiOut" style="font-size:12px;margin-top:10px;color:#1e293b;line-height:1.5;"></div>
    </div></div><div class="box sec-lesson"><div class="wm-overlay">ЗАЩИТА АВТОРСТВА • ${u.email} • ${u.fio}</div><div style="font-size:11px;color:#94a3b8;text-align:right;font-weight:700;">ЛИЦЕНЗИЯ ПО • ${u.email}</div>${body}</div></div></div>`;
}

function chkLesson(idx, stepIdx = 0) {
  const c = window.COURSES_DB[DB.u.cid] || window.COURSES_DB.manager, L = c.lessons[idx], steps = getLessonSteps(L), curSt = steps[stepIdx] || steps[0];
  const val = document.getElementById('tAns').value.trim();
  if (curSt.check(val)) {
    if (stepIdx + 1 < steps.length) {
      renderCab(idx, `✅ Шаг ${stepIdx + 1} выполнен верно! Переходим к шагу ${stepIdx + 2} из ${steps.length}.`, stepIdx + 1);
      return;
    }
    if (!DB.u.done.includes(idx)) DB.u.done.push(idx);
    syncUserRecord();
    renderCab(idx + 1 < c.lessons.length ? idx + 1 : c.lessons.length, '✅ Модуль полностью сдан! Прогресс сохранен, открыт следующий этап.', 0);
  } else renderCab(idx, '❌ Проверка: ' + curSt.err, stepIdx);
}

function submitExam() {
  const c = window.COURSES_DB[DB.u.cid] || window.COURSES_DB.manager;
  if (DB.u.done.length < c.lessons.length) return renderCab(c.lessons.length, '🔒 Сначала выполните практику во всех модулях курса!');
  let score = 0;
  window.EXAM_QUESTIONS.forEach((q, qi) => { const s = document.querySelector(`input[name="eq${qi}"]:checked`); if (s && Number(s.value) === q.ans) score++; });
  if (score < 5) return renderCab(c.lessons.length, `❌ Верных ответов: ${score} из 6. Для получения сертификата нужно минимум 5 из 6.`);
  if (!DB.u.cert) {
    const id = genSecureCertId(); DB.u.cert = id;
    DB.reg.unshift({ cert: id, fio: DB.u.fio, course: c.title, dt: TODAY_STR });
    syncUserRecord();
    sendMailEvent({ action: 'cert_issued', fio: DB.u.fio, email: DB.u.email, course: c.title, cert: id, dt: TODAY_STR });
  }
  renderCab(c.lessons.length, `🎉 Поздравляем! Экзамен сдан (${score} из 6). Сертификат № ${DB.u.cert} отправлен на вашу почту и внесен в реестр РФ.`);
}

let admAuth = false;
function renderAdm(msg = '') {
  if (!admAuth) {
    document.getElementById('p-adm').innerHTML = `<div class="w" style="max-width:420px;padding:60px 20px;"><div class="box">
      <h3>Панель руководителя школы</h3><p style="font-size:13px;color:#64748b;margin:6px 0 14px;">Защищенный крипто-вход (SHA-256) для администратора «ТОРГПУЛЬС».</p>
      <input id="aLoginPwd" type="password" placeholder="Пароль руководителя">
      <button onclick="loginAdm()" class="btn b-gold full">Войти в панель управления</button>
    </div></div>`;
    return;
  }
  const q = (document.getElementById('aSearch')?.value || '').toLowerCase();
  const uList = DB.users.filter(x => !q || x.fio.toLowerCase().includes(q) || x.email.toLowerCase().includes(q)).map((x, i) => `<div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
    <div><strong>${x.fio}</strong> (${x.email})<br>Пароль: <strong style="color:#0f766e;">${x.pass}</strong> • Курс: ${x.cid} • Пройдено: ${x.done.length} мод.</div>
    <div style="display:flex;gap:6px;">
      <button onclick="DB.u=DB.users[${i}];save();go('cab');" class="btn btn-sm b-teal">Открыть кабинет</button>
      Отозвать

).join('') || '<p style="font-size:13px;color:#64748b;">Учеников по запросу не найдено.</p>'; const list = DB.reg.map((r, i) => 
${r.fio} • ${r.course} • ${r.cert} (${r.dt})
Удалить
).join(''); document.getElementById('p-adm').innerHTML = 
Выдача доступа + Договор на Email${msg ? <div style="padding:10px;background:#ecfdf5;color:#065f46;border-radius:8px;font-size:13px;font-weight:600;margin:8px 0;">${msg}</div> : ''}

Менеджер маркетплейсов: Ozon + WB (10 мод.)Инфографика и дизайн карточек 3:4 (6 мод.)Аналитика маркетплейсов и ДРР (8 мод.)Селлер с нуля: запуск магазина (12 мод.)
Полный доступ к обучению + Договор на почтуVIP-доступ + Сертификат сразу на почту
Выдать доступ и отправить документы
🧪 Открыть тест-кабинет руководителя (Анастасия)

База учеников, пароли и прогресс (${DB.users.length})${uList}
Официальный реестр сертификатов РФ (${DB.reg.length})${list}

`;
}
async function loginAdm() {
const lockUntil = Number(localStorage.getItem('tp_adm_lock') || 0);
if (Date.now() < lockUntil) return alert('Вход временно заблокирован на 15 минут в целях безопасности.');
const h = await sha256Hex(document.getElementById('aLoginPwd').value.trim());
if (h === ADMIN_SHA256) {
localStorage.removeItem('tp_adm_fails');
admAuth = true; renderAdm();
} else {
const f = Number(localStorage.getItem('tp_adm_fails') || 0) + 1;
localStorage.setItem('tp_adm_fails', String(f));
if (f >= 3) { localStorage.setItem('tp_adm_lock', String(Date.now() + 900000)); return alert('3 неверные попытки. Вход заблокирован на 15 минут.'); }
alert('Неверный пароль руководителя. Осталось попыток: ' + (3 - f));
}
}
function vip() {
const fio = document.getElementById('aFio').value.trim(), email = document.getElementById('aMail').value.trim().toLowerCase(), cid = document.getElementById('aC').value, mode = document.getElementById('aMode').value;
if (!fio || !email) return alert('Введите ФИО и Email ученика');
const cTitle = window.COURSES_DB[cid].title, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
if (mode === 'study') {
const uObj = { fio, email, pass, cid, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'TP' + CUR_YEAR };
DB.u = uObj; DB.users.unshift(uObj); save();
sendMailEvent({ action: 'paid_access', fio, email, pass, course: cTitle, price: window.COURSES_DB[cid].price, dt: TODAY_STR });
renderAdm(✅ Доступ открыт для ${fio}. Письмо с договором и паролем отправлено на ${email}.<br>Логин: <strong>${email}</strong> • Пароль: <strong>${pass}</strong>);
} else {
const id = genSecureCertId();
const uObj = { fio, email, pass, cid, paid: true, done: Array.of(0, 1, 2, 3, 4, 5), lastIdx: 0, lastStep: 0, cert: id, ref: 'VIP' };
DB.u = uObj; DB.users.unshift(uObj); DB.reg.unshift({ cert: id, fio, course: cTitle, dt: TODAY_STR }); save();
sendMailEvent({ action: 'paid_access', fio, email, pass, course: cTitle, price: window.COURSES_DB[cid].price, dt: TODAY_STR });
sendMailEvent({ action: 'cert_issued', fio, email, course: cTitle, cert: id, dt: TODAY_STR });
renderAdm(✅ VIP-доступ и сертификат № ${id} выданы для ${fio}. Все документы отправлены на ${email} (Пароль: <strong>${pass}</strong>));
}
}
function selfTest() {
const cid = document.getElementById('aC').value;
DB.u = { fio: 'Козина Анастасия Сергеевна (Руководитель)', email: 'support@torgpuls.ru', pass: 'OWNER', cid, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'OWNER' };
save(); go('cab');
}
function handleRoute() {
document.querySelectorAll('.cur-yr').forEach(el => el.textContent = CUR_YEAR);
renderHomeCourses();
const h = location.hash.replace('#', '');
if (h.startsWith('buy=')) { openBuy(h.split('=')[1]); return; }
if (['cab', 'adm'].includes(h)) go(h);
}
window.addEventListener('load', () => {
if (!document.getElementById('cookieBar') && !localStorage.getItem('tp_ck')) {
document.body.insertAdjacentHTML('beforeend', <div id="cookieBar" style="position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:0 auto;background:#0f172a;color:#fff;padding:16px 20px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,0.35);z-index:9999;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;border:1px solid rgba(255,255,255,0.12);font-size:13px;"><span>Мы используем файлы cookie для сохранения вашего прогресса обучения по <a href="privacy.html" style="color:#60a5fa;text-decoration:underline;">152-ФЗ</a>.</span><button onclick="localStorage.setItem('tp_ck','1');document.getElementById('cookieBar').style.display='none'" class="btn btn-sm b-teal">Принять</button></div>);
}
handleRoute();
});
window.addEventListener('hashchange', handleRoute);
