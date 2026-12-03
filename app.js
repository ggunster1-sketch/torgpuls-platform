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
let DB = JSON.parse(localStorage.getItem('tp_db_v10') || 'null') || { u: null, users: Array.of(), reg: CLEAN_REG, gifts: Array.of() };
let sel = { cid: 'manager', name: 'Менеджер маркетплейсов: Ozon + WB', price: 29900 };
const save = () => localStorage.setItem('tp_db_v10', JSON.stringify(DB));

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

function calcIncome() {
  const box = document.getElementById('calcRes');
  if (!box) return;
  const r = document.getElementById('calcRole').value, l = Number(document.getElementById('calcLoad').value);
  const map = {
    design: { title: 'Инфографика и дизайн карточек 3:4', inc: l === 1 ? '35 000 – 50 000 ₽/мес.' : '70 000 – 110 000 ₽/мес.', price: '14 900 ₽ (от 1 242 ₽/мес.)' },
    manager: { title: 'Менеджер маркетплейсов: Ozon + Wildberries', inc: l === 1 ? '45 000 – 65 000 ₽/мес.' : '90 000 – 140 000 ₽/мес.', price: '29 900 ₽ (от 2 492 ₽/мес.)' },
    analyst: { title: 'Аналитика маркетплейсов и управление ДРР', inc: l === 1 ? '50 000 – 75 000 ₽/мес.' : '100 000 – 160 000 ₽/мес.', price: '24 900 ₽ (от 2 075 ₽/мес.)' },
    seller: { title: 'Селлер с нуля: запуск собственного магазина', inc: l === 1 ? 'от 120 000 ₽ чистой прибыли' : 'от 250 000 ₽ чистой прибыли', price: '49 900 ₽ (от 4 158 ₽/мес.)' }
  };
  const d = map[r];
  box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
    <div><span style="font-size:12px;font-weight:700;color:#1d4ed8;">РЕКОМЕНДУЕМАЯ ПРОГРАММА:</span><h3 style="margin:4px 0;">${d.title}</h3>
      <p style="margin:0;font-size:14px;">Прогноз дохода выпускника: <strong style="color:#0f766e;">${d.inc}</strong> • Стоимость курса: <strong>${d.price}</strong></p>
    </div><button onclick="openBuy('${r}')" class="btn b-blue">Начать обучение</button></div>`;
}

function renderHomeCourses() {
  const box = document.getElementById('homeCourses');
  if (!box || !window.COURSES_DB) return;
  const list = Array.of('design', 'manager', 'analyst', 'seller').map(k => window.COURSES_DB[k]).filter(Boolean);
  box.innerHTML = list.map(c => `<div class="card ${c.id==='manager' ? 'hit' : ''}">
    ${c.id==='manager' ? '<div class="ribbon">Выбор 74% учеников</div>' : ''}
    <div><span class="c-tag">${c.duration}</span><h3>${c.title}</h3>
      <p style="font-size:14px;color:#475569;margin:8px 0 12px;">${c.desc}</p>
      <ul class="c-ul">${c.skills.map(s => `<li>${s}</li>`).join('')}</ul>
      <details style="margin:10px 0 14px;background:#f8fafc;padding:10px 12px;border-radius:10px;border:1px solid #e2e8f0;font-size:13px;">
        <summary style="cursor:pointer;font-weight:700;color:#1d4ed8;">Посмотреть все модули (${c.lessons.length})</summary>
        <ol style="margin:10px 0 0 18px;color:#334155;line-height:1.6;">${c.lessons.map(l => `<li>${l.t}</li>`).join('')}</ol>
      </details>
    </div>
    <div><div class="price">${c.price.toLocaleString('ru-RU')} ₽ <s>${c.oldPrice.toLocaleString('ru-RU')} ₽</s></div>
      <div class="rass">Рассрочка 0% от ${c.monthly.toLocaleString('ru-RU')} ₽/мес. • Чек + Договор</div>
      <button onclick="openBuy('${c.id}')" class="btn b-blue full">Оформить доступ к программе</button>
    </div></div>`).join('');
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
  const tMap = window.TARIFFS_PRO || {};
  const c = tMap[cid] || tMap.manager || { id: 'manager', title: 'Менеджер маркетплейсов: Ozon + WB', price: 29900 };
  sel = { cid: c.id, name: c.title, price: c.price };
  const b2bSwitch = cid.startsWith('b2b') ? `<label>Выберите масштаб корпоративного пакета:</label>
    <select onchange="openBuy(this.value)">
      <option value="b2b5" ${cid==='b2b5'?'selected':''}>Команда до 5 сотрудников — 69 000 ₽</option>
      <option value="b2b15" ${cid==='b2b15'?'selected':''}>Отдел / Агентство до 15 сотрудников — 149 000 ₽</option>
    </select>` : '';
  document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:540px;padding:44px 20px;"><div class="box">
    <h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;margin:6px 0;">${sel.name}</p>
    <h3 id="bSum" style="font-size:24px;margin-bottom:16px;">К оплате: ${sel.price.toLocaleString('ru-RU')} ₽ <span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span></h3>
    ${b2bSwitch}
    <label>ФИО ученика или наименование компании / ИП:</label><input id="bFio" placeholder="Введите ФИО или название организации">
    <label>Email (логин, куда придут чек, договор и пароль):</label><input id="bMail" type="email" placeholder="Введите действующий Email">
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

function openGift() {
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
    <label>ФИО получателя подарка (впишем в бланк сертификата):</label><input id="gTo" placeholder="Кому дарите обучение">
    <label>Ваш Email (куда придут чек, договор и подарочный бланк с кодом):</label><input id="gMail" type="email" placeholder="Ваш действующий Email">
    <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin:10px 0 8px;cursor:pointer;">
      <input type="checkbox" id="gChkOf" style="width:auto;margin-top:2px;">
      <span>Принимаю условия <a href="oferta.html" target="_blank">Договора публичной оферты</a> и <a href="privacy.html" target="_blank">Политики 152-ФЗ</a></span>
    </label>
    <button onclick="buyGift()" class="btn b-gold full">Оплатить и получить подарочный сертификат</button>
  </div></div>`;
  go('buy');
}

function buyGift() {
  const cid = document.getElementById('gCourse').value, toFio = document.getElementById('gTo').value.trim(), mail = document.getElementById('gMail').value.trim().toLowerCase();
  if (!toFio || !mail) return alert('Укажите ФИО получателя подарка и ваш Email.');
  if (!document.getElementById('gChkOf').checked) return alert('Примите условия Оферты и Политики 152-ФЗ.');
  const t = window.TARIFFS_PRO[cid], code = 'GIFT-' + Math.floor(100000 + Math.random() * 899999);
  DB.gifts.unshift({ code, cid, toFio, mail, used: false }); save();
  sendMailEvent({ action: 'paid_access', fio: `ПОДАРОК для ${toFio}`, email: mail, pass: code, course: t.title, price: t.price, dt: TODAY_STR });
  document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:680px;padding:44px 20px;"><div class="box" style="border:2px solid #b45309;">
    <h2 style="color:#b45309;">🎁 Подарочный сертификат сформирован и отправлен на ${mail}!</h2>
    <div id="printCert" class="cert-a4"><div class="cert-frame">
      <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ПОДАРОЧНЫЙ СЕРТИФИКАТ</span><span>Код активации: <strong>${code}</strong></span></div>
      <div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">НА ПОЛНОЕ ПРОХОЖДЕНИЕ ПРОГРАММЫ ОБУЧЕНИЯ</div>
      <p>Настоящий сертификат дает право</p><div class="cert-fio">${toFio.toUpperCase()}</div>
      <p>на бесплатный 100% доступ ко всем модулям, тренажерам и аттестации по курсу<br><strong>«${t.title}»</strong></p>
      <div class="cert-skills">Активация: зайдите на torgpuls.ru → Личный кабинет → введите код ${code}</div>
      <div class="cert-bot"><div>Оплачено: <strong>${t.price.toLocaleString('ru-RU')} ₽ (100%)</strong><br>Дата: ${TODAY_STR}</div><div class="seal">ТОРГПУЛЬС<br>ПОДАРОК<br>РФ • ${CUR_YEAR}</div></div>
    </div></div><button onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать подарок</button>
  </div></div>`;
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
  const baseCid = (sel.cid === 'mentoring' || sel.cid.startsWith('b2b')) ? 'seller' : sel.cid;
  const pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
  const userObj = { fio, email, pass, cid: baseCid, plan: sel.name, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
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

function activateGiftCode() {
  const code = document.getElementById('gCodeIn').value.trim().toUpperCase(), mail = document.getElementById('gActMail').value.trim().toLowerCase();
  const g = DB.gifts.find(x => x.code === code && !x.used);
  if (!g) return alert('Код подарочного сертификата не найден или уже активирован.');
  if (!mail) return alert('Укажите ваш Email для закрепления доступа и получения документов.');
  g.used = true;
  const baseCid = g.cid === 'mentoring' ? 'seller' : g.cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
  const userObj = { fio: g.toFio, email: mail, pass, cid: baseCid, plan: window.TARIFFS_PRO[g.cid].title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
  DB.u = userObj; DB.users.unshift(userObj); save();
  renderCab(0, `🎁 Подарочный сертификат ${code} успешно активирован! Ваш пароль для повторного входа: ${pass}`, 0);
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
    </div></div><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;"><button onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать сертификат А4</button><span style="font-size:13px;color:#1e3a8a;font-weight:700;">🎁 Бонус выпускника: промокод PROFI50 дает скидку 50% на вторую профессию!</span></div></div>`;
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
    document.getElementById('p-cab').innerHTML = `<div class="w" style="max-width:500px;padding:60px 20px;"><div class="box">
      <h2>Вход в учебный кабинет</h2><p style="font-size:13px;color:#64748b;">Введите Email и пароль из письма от онлайн-школы «ТОРГПУЛЬС»:</p>
      <label>Ваш Email:</label><input id="lMail" type="email" placeholder="Введите ваш Email">
      <label>Пароль доступа:</label><input id="lPass" type="password" placeholder="Введите пароль (TP-XXXXXX)">
      <button onclick="loginStudent()" class="btn b-blue full" style="margin-bottom:16px;">Войти и продолжить обучение</button>
      <details style="margin-bottom:16px;background:#fefce8;padding:12px;border-radius:10px;border:1px solid #fde047;">
        <summary style="cursor:pointer;font-weight:700;font-size:13px;color:#854d0e;">🎁 У меня есть подарочный сертификат (активировать код)</summary>
        <div style="margin-top:10px;"><input id="gCodeIn" placeholder="Код из сертификата (GIFT-XXXXXX)"><input id="gActMail" type="email" placeholder="Ваш Email для входа"><button onclick="activateGiftCode()" class="btn btn-sm b-gold full">Активировать подарок</button></div>
      </details>
      <div style="border-top:1px solid #e2e8f0;padding-top:14px;">
        <p style="font-size:12px;color:#64748b;margin-bottom:8px;">Оцените методику до оплаты — откройте 1-й модуль любого курса бесплатно:</p>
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
    body = `<h3>${L.t}</h3><div class="wb-screen"><div style="font-size:14px;color:#1e293b;">${L.theory}</div></div>
      <div style="background:#eff6ff;padding:10px 14px;border-radius:10px;font-size:13px;font-weight:700;color:#1e3a8a;margin-bottom:10px;">Практикум: Шаг ${stepIdx + 1} из ${steps.length}</div>
      <p style="margin:6px 0 10px;font-size:14px;font-weight:700;">${curSt.q}</p>
      <input id="tAns" type="${curSt.type==='num'?'number':'text'}" placeholder="${curSt.ph}">
      <button onclick="chkLesson(${idx},${stepIdx})" class="btn b-teal">Проверить шаг ${stepIdx + 1} из ${steps.length}</button>
      ${u.paid && window.GRADUATE_PACK ? window.GRADUATE_PACK : ''}`;
  } else {
    const qHtml = window.EXAM_QUESTIONS.map((q, qi) => `<div style="margin-bottom:14px;padding:14px;background:#f8fafc;border-radius:10px;">
      <p style="font-weight:700;font-size:14px;margin-bottom:8px;">${q.q}</p>
      ${q.opts.map((o, oi) => `<label style="display:flex;gap:8px;font-weight:400;font-size:13px;margin:5px 0;cursor:pointer;"><input type="radio" name="eq${qi}" value="${oi}" style="width:auto;">${o}</label>`).join('')}
    </div>`).join('');
    body = `<h3>Итоговая аттестация: «${u.plan || c.title}»</h3><p style="font-size:13px;color:#64748b;margin-bottom:14px;">Ответьте минимум на 5 из 6 вопросов для выпуска сертификата РФ:</p>${qHtml}<button onclick="submitExam()" class="btn b-gold full">Завершить курс и получить сертификат</button>`;
  }
  const prog = Math.min(100, Math.round((u.done.length / c.lessons.length) * 100));
  const demoBar = !u.paid ? `<div style="background:#eff6ff;padding:14px 18px;border-radius:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
    <span style="font-size:13px;color:#1e3a8a;font-weight:700;">Вы в демо-режиме (открыт Модуль 1). Переключить курс:</span>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button onclick="enterDemo('manager')" class="btn btn-sm b-blue">Менеджер</button>
      <button onclick="enterDemo('design')" class="btn btn-sm b-blue">Дизайн</button>
      <button onclick="enterDemo('analyst')" class="btn btn-sm b-blue">Аналитика</button>
      <button onclick="enterDemo('seller')" class="btn btn-sm b-blue">Селлер</button>
    </div>
  </div>` : '';
  document.getElementById('p-cab').innerHTML = `<div class="w" style="padding:32px 20px;">
    <div style="background:#070b14;color:#fff;padding:24px;border-radius:16px;margin-bottom:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><h2 style="color:#fff;">Ученик: ${u.fio}</h2><p style="color:#93c5fd;margin:0;">Программа: ${u.plan || c.title} • Пройдено: ${prog}% (сохранено)</p></div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
        <span style="background:rgba(255,255,255,0.1);padding:9px 14px;border-radius:10px;font-size:12px;">Партнерка 15%: <strong>torgpuls.ru/?ref=${u.ref}</strong></span>
        <button onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button>
      </div>
    </div>${demoBar}
${msg ? <div style="padding:14px;background:#eff6ff;color:#1e3a8a;border:1px solid #bfdbfe;border-radius:10px;margin-bottom:18px;font-weight:600;">${msg}</div> : ''}${u.cert ? certTemplate(u, u.plan || c.title) : ''}
Программа модулей${nav}
🎓 Итоговый экзамен${u.cert?'✅':(u.paid?'▶':'🔒')}
📚 База знаний методиста 24/7Быстрая справка по терминам, SEO, логистике, налогам и ДРР:
Найти ответ в базе

ЗАЩИТА АВТОРСТВА • ${u.email} • ${u.fio}ЛИЦЕНЗИЯ ПО • ${u.email}${body}`;
}
function chkLesson(idx, stepIdx = 0) {
const c = window.COURSES_DB[DB.u.cid] || window.COURSES_DB.manager, L = c.lessons[idx], steps = getLessonSteps(L), curSt = steps[stepIdx] || steps[0];
const val = document.getElementById('tAns').value.trim();
if (curSt.check(val)) {
if (stepIdx + 1 < steps.length) {
renderCab(idx, ✅ Шаг ${stepIdx + 1} выполнен верно! Переходим к шагу ${stepIdx + 2} из ${steps.length}., stepIdx + 1);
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
window.EXAM_QUESTIONS.forEach((q, qi) => { const s = document.querySelector(input[name="eq${qi}"]:checked); if (s && Number(s.value) === q.ans) score++; });
if (score < 5) return renderCab(c.lessons.length, ❌ Верных ответов: ${score} из 6. Для получения сертификата нужно минимум 5 из 6.);
if (!DB.u.cert) {
const id = genSecureCertId(), title = DB.u.plan || c.title; DB.u.cert = id;
DB.reg.unshift({ cert: id, fio: DB.u.fio, course: title, dt: TODAY_STR });
syncUserRecord();
sendMailEvent({ action: 'cert_issued', fio: DB.u.fio, email: DB.u.email, course: title, cert: id, dt: TODAY_STR });
}
renderCab(c.lessons.length, 🎉 Поздравляем! Экзамен сдан (${score} из 6). Сертификат № ${DB.u.cert} отправлен на вашу почту и внесен в реестр РФ.);
}
let admAuth = false;
function renderAdm(msg = '') {
if (!admAuth) {
document.getElementById('p-adm').innerHTML = <div class="w" style="max-width:420px;padding:60px 20px;"><div class="box"> <h3>Панель руководителя школы</h3><p style="font-size:13px;color:#64748b;margin:6px 0 14px;">Защищенный крипто-вход (SHA-256) для администратора «ТОРГПУЛЬС».</p> <input id="aLoginPwd" type="password" placeholder="Пароль руководителя"> <button onclick="loginAdm()" class="btn b-gold full">Войти в панель управления</button> </div></div>;
return;
}
const q = (document.getElementById('aSearch')?.value || '').toLowerCase();
const uList = DB.users.filter(x => !q || x.fio.toLowerCase().includes(q) || x.email.toLowerCase().includes(q)).map((x, i) => <div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"> <div><strong>${x.fio}</strong> (${x.email})<br>Пароль: <strong style="color:#0f766e;">${x.pass}</strong> • Тариф: ${x.plan || x.cid} • Пройдено: ${x.done.length} мод.</div> <div style="display:flex;gap:6px;"> <button onclick="DB.u=DB.users[${i}];save();go('cab');" class="btn btn-sm b-teal">Открыть кабинет</button> <button onclick="DB.users.splice(${i},1);save();renderAdm('🗑 Доступ ученика отозван.');" class="btn btn-sm b-dark">Отозвать</button> </div> </div>).join('') || 'Учеников по запросу не найдено.';
const list = DB.reg.map((r, i) => <div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;"> <div><strong>${r.fio}</strong> • ${r.course} • <strong style="color:#1d4ed8;">${r.cert}</strong> (${r.dt})</div> <button onclick="DB.reg.splice(${i},1);save();renderAdm('🗑 Запись из реестра удалена.');" class="btn btn-sm b-dark">Удалить</button> </div>).join('');
document.getElementById('p-adm').innerHTML = <div class="w" style="padding:30px 20px;"><div class="cab-grid"> <div class="box"><h3>Выдача доступа + Договор на Email</h3>${msg ? ${msg} : ''} <input id="aFio" placeholder="ФИО ученика или компания"><input id="aMail" type="email" placeholder="Email ученика"> <select id="aC"><option value="manager">Менеджер маркетплейсов: Ozon + WB (29 900 ₽)</option><option value="design">Инфографика и дизайн карточек 3:4 (14 900 ₽)</option><option value="analyst">Аналитика маркетплейсов и ДРР (24 900 ₽)</option><option value="seller">Селлер с нуля: запуск магазина (49 900 ₽)</option><option value="mentoring">Персональное наставничество VIP (79 000 ₽)</option><option value="b2b5">Корпоративный доступ B2B до 5 чел. (69 000 ₽)</option></select> <select id="aMode"><option value="study">Полный доступ к обучению + Договор на почту</option><option value="vip">VIP-доступ + Сертификат сразу на почту</option></select> <button onclick="vip()" class="btn b-gold full" style="margin-bottom:10px;">Выдать доступ и отправить документы</button> <button onclick="selfTest()" class="btn b-teal full">🧪 Открыть тест-кабинет руководителя (Анастасия)</button> </div><div> <div class="box"><h3>База учеников, пароли и прогресс (${DB.users.length})</h3><input id="aSearch" oninput="renderAdm()" value="${q}" placeholder="Поиск ученика по ФИО или Email...">${uList}</div> <div class="box"><h3>Официальный реестр сертификатов РФ (${DB.reg.length})</h3>${list}</div> </div> </div></div>;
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
const t = window.TARIFFS_PRO[cid], baseCid = (cid === 'mentoring' || cid.startsWith('b2b')) ? 'seller' : cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
if (mode === 'study') {
const uObj = { fio, email, pass, cid: baseCid, plan: t.title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'TP' + CUR_YEAR };
DB.u = uObj; DB.users.unshift(uObj); save();
sendMailEvent({ action: 'paid_access', fio, email, pass, course: t.title, price: t.price, dt: TODAY_STR });
renderAdm(✅ Доступ открыт для ${fio}. Письмо с договором и паролем отправлено на ${email}.<br>Логин: <strong>${email}</strong> • Пароль: <strong>${pass}</strong>);
} else {
const id = genSecureCertId();
const uObj = { fio, email, pass, cid: baseCid, plan: t.title, paid: true, done: Array.of(0, 1, 2, 3, 4, 5), lastIdx: 0, lastStep: 0, cert: id, ref: 'VIP' };
DB.u = uObj; DB.users.unshift(uObj); DB.reg.unshift({ cert: id, fio, course: t.title, dt: TODAY_STR }); save();
sendMailEvent({ action: 'paid_access', fio, email, pass, course: t.title, price: t.price, dt: TODAY_STR });
sendMailEvent({ action: 'cert_issued', fio, email, course: t.title, cert: id, dt: TODAY_STR });
renderAdm(✅ VIP-доступ и сертификат № ${id} выданы для ${fio}. Все документы отправлены на ${email} (Пароль: <strong>${pass}</strong>));
}
}
function selfTest() {
const cid = document.getElementById('aC').value, baseCid = (cid === 'mentoring' || cid.startsWith('b2b')) ? 'seller' : cid;
DB.u = { fio: 'Козина Анастасия Сергеевна (Руководитель)', email: 'support@torgpuls.ru', pass: 'OWNER', cid: baseCid, plan: window.TARIFFS_PRO[cid].title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'OWNER' };
save(); go('cab');
}
function handleRoute() {
document.querySelectorAll('.cur-yr').forEach(el => el.textContent = CUR_YEAR);
calcIncome();
renderHomeCourses();
const h = location.hash.replace('#', '');
if (h === 'gift') { openGift(); return; }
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
