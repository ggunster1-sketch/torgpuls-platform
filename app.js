  const CUR_YEAR = new Date().getFullYear();
  const TODAY_STR = new Date().toLocaleDateString('ru-RU');
  
  function genSecureCertId() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const arr = new Uint32Array(7);
    crypto.getRandomValues(arr);
    let body = '', sum = 0;
    for (let i = 0; i < 5; i++) { const idx = arr[i] % chars.length; body += chars[idx]; sum += idx; }
    const chk = chars[sum % chars.length] + chars[(sum + arr[5]) % chars.length];
    return `TP-${CUR_YEAR}-${body}-${chk}`;
  }
  
  const CLEAN_REG = [
    { cert: 'TP-2026-8K4M9-W7', fio: 'Верещагина Ксения Руслановна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' },
    { cert: 'TP-2026-3R9V2-N4', fio: 'Савченко Арсений Богданович', course: 'Селлер с нуля: запуск магазина', dt: '29.11.2026' }
  ];
  let DB = JSON.parse(localStorage.getItem('tp_db_v5') || 'null') || {
    u: null,
    users: [],
    reg: CLEAN_REG
  };
  let sel = { cid: 'manager', name: 'Менеджер маркетплейсов: Ozon + Wildberries', price: 24900 };
  const save = () => localStorage.setItem('tp_db_v5', JSON.stringify(DB));
  
  function go(id) {
    document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
    const t = document.getElementById('p-' + id);
    if (t) t.classList.add('active');
    window.scrollTo(0, 0);
    if (id === 'cab') renderCab();
    if (id === 'adm') renderAdm();
  }
  
  function sendAccessMail(fio, email, pass, cTitle, certId) {
    fetch('api.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'send_access', fio, email, pass, course: cTitle, cert: certId })
    }).catch(() => {});
  }
  function checkCert() {
    const id = document.getElementById('vIn').value.trim().toUpperCase();
    const f = DB.reg.find(r => r.cert === id);
    document.getElementById('vOut').innerHTML = f
      ? `<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Подлинный сертификат РФ!</strong> Выпускник: ${f.fio} • Программа: «${f.course}» • Выдан: ${f.dt}</p>`
      : `<p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Документ № ${id} в официальном реестре РФ не найден.</p>`;
  }
  
  function openBuy(cid) {
    const c = COURSES_DB[cid] || COURSES_DB.manager;
    sel = { cid: c.id, name: c.title, price: c.price };
    document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:520px;padding:44px 20px;"><div class="box">
      <h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;margin:6px 0;">${sel.name}</p>
      <h3 id="bSum" style="font-size:24px;margin-bottom:16px;">К оплате: ${sel.price.toLocaleString('ru-RU')} ₽ <span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span></h3>
      <label>Ваши ФИО (для договора и именного сертификата):</label><input id="bFio" placeholder="Введите фамилию, имя и отчество">
      <label>Ваш Email (логин для входа в кабинет):</label><input id="bMail" type="email" placeholder="Введите ваш действующий Email">
      <label>Промокод на скидку 1 000 ₽:</label><input id="bPromo" oninput="applyPromo()" placeholder="Введите промокод при наличии">
      <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin:10px 0 8px;cursor:pointer;">
        <input type="checkbox" id="chkOf" style="width:auto;margin-top:2px;">
        <span>Принимаю условия <a href="oferta.html" target="_blank">Договора публичной оферты</a> (70% ПО, 30% модули)</span>
      </label>
      <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin-bottom:14px;cursor:pointer;">
        <input type="checkbox" id="chkPd" style="width:auto;margin-top:2px;">
        <span>Даю <a href="consent.html" target="_blank">Согласие на обработку ПДн</a> по <a href="privacy.html" target="_blank">Политике 152-ФЗ</a></span>
      </label>
      <button onclick="pay()" class="btn b-blue full">Перейти к оплате и открыть кабинет</button>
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
    const userObj = { fio, email, pass, cid: sel.cid, paid: true, done: Array.of(), cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
    DB.u = userObj; DB.users.unshift(userObj);
    save(); sendAccessMail(fio, email, pass, sel.name, ''); go('cab');
  }
  
  function loginStudent() {
    const mail = document.getElementById('lMail').value.trim().toLowerCase(), pass = document.getElementById('lPass').value.trim();
    const found = DB.users.find(x => x.email === mail && x.pass === pass);
    if (!found) return alert('Неверный Email или пароль. Проверьте письмо от ТОРГПУЛЬС или воспользуйтесь Демо-входом.');
    DB.u = found; save(); renderCab(0);
  }
  
  function enterDemo() {
    DB.u = { fio: 'Гость (Демо-режим)', email: 'demo@torgpuls.ru', pass: '', cid: 'manager', paid: false, done: Array.of(), cert: '', ref: 'DEMO' };
    save(); renderCab(0);
  }
  
  function certTemplate(u, cTitle) {
    return `<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат сформирован и внесен в реестр РФ!</h3>
      <div id="printCert" class="cert-a4" style="position:relative;user-select:none;"><div class="wm-overlay">ОФИЦИАЛЬНЫЙ ДОКУМЕНТ • ${u.cert} • ${u.fio}</div><div class="cert-frame">
        <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ОБРАЗОВАТЕЛЬНАЯ ПЛАТФОРМА РФ</span><span>Рег. № <strong>${u.cert}</strong></span></div>
        <div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">О ПРОХОЖДЕНИИ АВТОРСКОГО ПРАКТИКУМА-ТРЕНАЖЕРА</div>
        <p style="font-size:14px;">Настоящим подтверждается, что</p><div class="cert-fio">${u.fio.toUpperCase()}</div>
        <p style="font-size:14px;">успешно завершил(а) полный практический курс и сдал(а) квалификационный экзамен<br>по программе <strong>«${cTitle}»</strong></p>
        <div class="cert-skills">Подтвержденные навыки: Кабинеты Ozon/WB • Юнит-экономика • SEO/LSI-семантика • Вывод в ТОП</div>
        <div class="cert-bot">
          <div>Дата выдачи: <strong>${TODAY_STR}</strong><br><span style="color:#1d4ed8;font-weight:700;">Проверка: torgpuls.ru/registry.html?vid=${u.cert}</span></div>
          <div style="text-align:center;"><div class="seal">ТОРГПУЛЬС<br>ОФИЦИАЛЬНО<br>РФ • ${CUR_YEAR}</div><span style="font-size:10px;color:#64748b;">Козина А.С. • ИНН 253913599115</span></div>
          <svg width="64" height="64" viewBox="0 0 36 36" style="border:2px solid #0f172a;padding:2px;background:#fff;"><path d="M2 2h10v10H2zm2 2v6h6V4zm2 2h2v2H6zm18-4h10v10H24zm2 2v6h6V4zm2 2h2v2h-2zM2 24h10v10H2zm2 2v6h6v-6zm2 2h2v2H6zm12-12h4v4h-4zm6 4h4v4h-4zm-6 6h4v8h-4zm8 2h6v6h-6z" fill="#0f172a"/></svg>
        </div>
      </div></div><button onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать сертификат А4</button></div>`;
  }
  function renderCab(idx = 0, msg = '') {
    if (!DB.u) {
      document.getElementById('p-cab').innerHTML = `<div class="w" style="max-width:440px;padding:60px 20px;"><div class="box">
        <h2>Вход в личный кабинет</h2><p style="font-size:13px;color:#64748b;margin:6px 0 16px;">Введите Email и пароль из письма от платформы «ТОРГПУЛЬС»:</p>
        <label>Ваш Email:</label><input id="lMail" type="email" placeholder="Введите ваш Email">
        <label>Пароль доступа:</label><input id="lPass" type="password" placeholder="Введите пароль (TP-XXXXXX)">
        <button onclick="loginStudent()" class="btn b-blue full" style="margin-bottom:10px;">Войти в личный кабинет</button>
        <button onclick="enterDemo()" class="btn b-teal full">Открыть бесплатный демо-урок</button>
      </div></div>`;
      return;
    }
    const u = DB.u, c = COURSES_DB[u.cid] || COURSES_DB.manager;
    if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите доступ к программе.'; idx = 0; }
    const isExam = idx === c.lessons.length;
    const nav = c.lessons.map((l, i) => {
      const ok = u.done.includes(i);
      return `<a href="#l${i}" onclick="renderCab(${i});return false" class="mod-link ${idx===i?'on':(!u.paid&&i>0?'lock':'')}"><span>${l.t}</span><span>${ok?'✅':(u.paid||i===0?'▶':'🔒')}</span></a>`;
    }).join('');
    let body = '';
    if (!isExam) {
      const L = c.lessons[idx];
      body = `<h3>${L.t}</h3><div class="wb-screen"><p style="font-size:14px;line-height:1.65;color:#1e293b;">${L.theory}</p></div>
        <p style="margin:12px 0 8px;font-size:14px;font-weight:700;">${L.taskQ}</p>
        <input id="tAns" type="${L.taskType==='num'?'number':'text'}" placeholder="${L.placeholder}">
        <button onclick="chkLesson(${idx})" class="btn b-teal">Проверить решение с ИИ</button>`;
    } else {
      const qHtml = EXAM_QUESTIONS.map((q, qi) => `<div style="margin-bottom:14px;padding:12px;background:#f8fafc;border-radius:10px;">
        <p style="font-weight:700;font-size:14px;margin-bottom:6px;">${q.q}</p>
        ${q.opts.map((o, oi) => `<label style="display:flex;gap:8px;font-weight:400;font-size:13px;margin:4px 0;cursor:pointer;"><input type="radio" name="eq${qi}" value="${oi}" style="width:auto;">${o}</label>`).join('')}
      </div>`).join('');
      body = `<h3>Квалификационный экзамен: «${c.title}»</h3><p style="font-size:13px;color:#64748b;margin-bottom:14px;">Ответьте минимум на 3 из 4 вопросов без подсказок для получения сертификата РФ:</p>${qHtml}<button onclick="submitExam()" class="btn b-gold full">Сдать квалификационный экзамен</button>`;
    }
    const prog = Math.min(100, Math.round((u.done.length / c.lessons.length) * 100));
    document.getElementById('p-cab').innerHTML = `<div class="w" style="padding:30px 20px;">
      <div style="background:#070b14;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div><h2>Ученик: ${u.fio}</h2><p style="color:#93c5fd;">Программа: ${c.title} • Прогресс: ${prog}%</p></div>
        <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
          <span style="background:rgba(255,255,255,0.1);padding:9px 12px;border-radius:10px;font-size:12px;">Партнерка 10%: <strong>torgpuls.ru/?ref=${u.ref}</strong></span>
          <button onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button>
        </div>
      </div>
      ${msg ? `<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border:1px solid #bfdbfe;border-radius:10px;margin-bottom:18px;font-weight:600;">${msg}</div>` : ''}${u.cert ? certTemplate(u, c.title) : ''}
      <div class="cab-grid"><div><div class="box"><h3 style="margin-bottom:10px;">Учебный план</h3>${nav}
        <a href="#ex" onclick="renderCab(${c.lessons.length});return false" class="mod-link ${isExam?'on':(!u.paid?'lock':'')}"><span>🎓 Квалификационный экзамен</span><span>${u.cert?'✅':(u.paid?'▶':'🔒')}</span></a>
      </div><div class="box"><h4>🤖 ИИ-репетитор 24/7</h4><p style="font-size:12px;color:#64748b;margin:4px 0 8px;">Задайте вопрос по теме урока, SEO, LSI или налогам:</p>
        <input id="aiQ" placeholder="Введите ваш вопрос наставнику..."><button onclick="document.getElementById('aiOut').innerHTML=getTutorReply(document.getElementById('aiQ').value)" class="btn btn-sm b-teal full">Получить разбор ИИ</button>
        <div id="aiOut" style="font-size:12px;margin-top:10px;color:#1e293b;line-height:1.5;"></div>
      </div></div><div class="box sec-lesson"><div class="wm-overlay">ЗАЩИТА АВТОРСТВА • ${u.email} • ${u.fio}</div><div style="font-size:11px;color:#94a3b8;text-align:right;font-weight:700;">ЛИЦЕНЗИЯ ПО • ${u.email}</div>${body}</div></div></div>`;
  }
  function chkLesson(idx) {
    const c = COURSES_DB[DB.u.cid] || COURSES_DB.manager, L = c.lessons[idx], val = document.getElementById('tAns').value.trim();
    if (L.check(val)) {
      if (!DB.u.done.includes(idx)) DB.u.done.push(idx);
      save();
      renderCab(idx + 1 < c.lessons.length ? idx + 1 : c.lessons.length, '✅ ИИ-проверяющий: Решение верно! Открыт следующий модуль.');
    } else renderCab(idx, '❌ ИИ-проверяющий: ' + L.err);
  }
  
  function submitExam() {
    const c = COURSES_DB[DB.u.cid] || COURSES_DB.manager;
    if (DB.u.done.length < c.lessons.length) return renderCab(c.lessons.length, '🔒 Сначала выполните практику во всех уроках!');
    let score = 0;
    EXAM_QUESTIONS.forEach((q, qi) => { const s = document.querySelector(`input[name="eq${qi}"]:checked`); if (s && Number(s.value) === q.ans) score++; });
    if (score < 3) return renderCab(c.lessons.length, `❌ Верных ответов: ${score} из 4. Для аттестации нужно минимум 3 из 4.`);
    if (!DB.u.cert) { const id = genSecureCertId(); DB.u.cert = id; DB.reg.unshift({ cert: id, fio: DB.u.fio, course: c.title, dt: TODAY_STR }); save(); }
    renderCab(c.lessons.length, `🎉 Аттестация пройдена (${score} из 4)! Официальный сертификат внесен в реестр РФ.`);
  }
  function chkLesson(idx) {
  const c = COURSES_DB[DB.u.cid] || COURSES_DB.manager, L = c.lessons[idx], val = document.getElementById('tAns').value.trim();
  if (L.check(val)) {
    if (!DB.u.done.includes(idx)) DB.u.done.push(idx);
    save();
    renderCab(idx + 1 < c.lessons.length ? idx + 1 : c.lessons.length, '✅ ИИ-проверяющий: Решение верно! Открыт следующий модуль.');
  } else renderCab(idx, '❌ ИИ-проверяющий: ' + L.err);
}

function submitExam() {
  const c = COURSES_DB[DB.u.cid] || COURSES_DB.manager;
  if (DB.u.done.length < c.lessons.length) return renderCab(c.lessons.length, '🔒 Сначала выполните практику во всех уроках!');
  let score = 0;
  EXAM_QUESTIONS.forEach((q, qi) => { const s = document.querySelector(`input[name="eq${qi}"]:checked`); if (s && Number(s.value) === q.ans) score++; });
  if (score < 3) return renderCab(c.lessons.length, `❌ Верных ответов: ${score} из 4. Для аттестации нужно минимум 3 из 4.`);
  if (!DB.u.cert) { const id = genSecureCertId(); DB.u.cert = id; DB.reg.unshift({ cert: id, fio: DB.u.fio, course: c.title, dt: TODAY_STR }); save(); }
  renderCab(c.lessons.length, `🎉 Аттестация пройдена (${score} из 4)! Официальный сертификат внесен в реестр РФ.`);
}
  let admAuth = false, admFails = 0;
  function renderAdm(msg = '') {
    if (!admAuth) {
      document.getElementById('p-adm').innerHTML = `<div class="w" style="max-width:420px;padding:60px 20px;"><div class="box">
        <h3>Закрытая панель управления</h3><p style="font-size:13px;color:#64748b;margin:6px 0 14px;">Защищенный вход для руководителя платформы.</p>
        <input id="aLoginPwd" type="password" placeholder="Пароль администратора">
        <button onclick="loginAdm()" class="btn b-gold full">Авторизоваться</button>
      </div></div>`;
      return;
    }
    const uList = DB.users.map((x, i) => `<div style="padding:8px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <div><strong>${x.fio}</strong> (${x.email})<br>Пароль: <strong style="color:#0f766e;">${x.pass}</strong> • Курс: ${x.cid}</div>
      <button onclick="DB.users.splice(${i},1);save();renderAdm('🗑 Доступ отозван.');" class="btn btn-sm b-dark">Отозвать</button>
    </div>`).join('') || '<p style="font-size:13px;color:#64748b;">Выданных аккаунтов пока нет.</p>';
    const list = DB.reg.map((r, i) => `<div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <div><strong>${r.fio}</strong> • ${r.course} • <strong style="color:#1d4ed8;">${r.cert}</strong></div>
      <button onclick="DB.reg.splice(${i},1);save();renderAdm('🗑 Запись удалена.');" class="btn btn-sm b-dark">Удалить</button>
    </div>`).join('');
    document.getElementById('p-adm').innerHTML = `<div class="w" style="padding:30px 20px;"><div class="cab-grid">
      <div class="box"><h3>Выдача доступа + отправка на Email</h3>${msg ? `<div style="padding:10px;background:#ecfdf5;color:#065f46;border-radius:8px;font-size:13px;font-weight:600;margin:8px 0;">${msg}</div>` : ''}
        <input id="aFio" placeholder="ФИО ученика"><input id="aMail" type="email" placeholder="Email ученика">
        <select id="aC"><option value="manager">Менеджер маркетплейсов: Ozon + Wildberries</option><option value="design">Инфографика и дизайн карточек</option><option value="seller">Селлер с нуля: запуск магазина</option></select>
        <select id="aMode"><option value="study">Полный доступ к обучению (с экзаменом)</option><option value="vip">VIP-доступ + крипто-сертификат сразу</option></select>
        <button onclick="vip()" class="btn b-gold full" style="margin-bottom:10px;">Выдать доступ и отправить письмо</button>
        <button onclick="selfTest()" class="btn b-teal full">🧪 Открыть тест-доступ себе (Анастасия)</button>
      </div><div><div class="box"><h3>Активные ученики и пароли</h3>${uList}</div><div class="box"><h3>Реестр сертификатов РФ</h3>${list}</div></div>
    </div></div>`;
  }
  
  function loginAdm() {
    if (admFails >= 3) return alert('Вход временно заблокирован.');
    if (document.getElementById('aLoginPwd').value === '2026') { admAuth = true; renderAdm(); }
    else { admFails++; alert('Неверный пароль. Осталось попыток: ' + (3 - admFails)); }
  }
  
  function vip() {
    const fio = document.getElementById('aFio').value.trim(), email = document.getElementById('aMail').value.trim().toLowerCase(), cid = document.getElementById('aC').value, mode = document.getElementById('aMode').value;
    if (!fio || !email) return alert('Введите ФИО и Email ученика');
    const cTitle = COURSES_DB[cid].title, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
    if (mode === 'study') {
      const uObj = { fio, email, pass, cid, paid: true, done: Array.of(), cert: '', ref: 'TP' + CUR_YEAR };
      DB.u = uObj; DB.users.unshift(uObj); save(); sendAccessMail(fio, email, pass, cTitle, '');
      renderAdm(`✅ Доступ открыт для ${fio}. Письмо отправлено на ${email}.<br>Логин: <strong>${email}</strong> • Пароль: <strong>${pass}</strong>`);
    } else {
      const id = genSecureCertId();
      const uObj = { fio, email, pass, cid, paid: true, done: Array.of(0, 1, 2, 3), cert: id, ref: 'VIP' };
      DB.u = uObj; DB.users.unshift(uObj); DB.reg.unshift({ cert: id, fio, course: cTitle, dt: TODAY_STR });
      save(); sendAccessMail(fio, email, pass, cTitle, id);
      renderAdm(`✅ VIP-доступ и сертификат № ${id} выданы для ${fio}.<br>Письмо отправлено на ${email} (Пароль: <strong>${pass}</strong>)`);
    }
  }
  
  function selfTest() {
    const cid = document.getElementById('aC').value;
    DB.u = { fio: 'Козина Анастасия Сергеевна (Тест)', email: 'support@torgpuls.ru', pass: 'ADMIN2026', cid, paid: true, done: Array.of(), cert: '', ref: 'OWNER' };
    save(); go('cab');
  }
  
  function handleRoute() {
    const h = location.hash.replace('#', '');
    if (['cab', 'adm'].includes(h)) go(h);
  }
  window.addEventListener('load', () => {
    if (!document.getElementById('cookieBar') && !localStorage.getItem('tp_ck')) {
      document.body.insertAdjacentHTML('beforeend', `<div id="cookieBar" style="position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:0 auto;background:#0f172a;color:#fff;padding:16px 20px;border-radius:14px;box-shadow:0 12px 30px rgba(0,0,0,0.35);z-index:9999;display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;border:1px solid rgba(255,255,255,0.12);font-size:13px;"><span>Мы используем файлы cookie для работы тренажера и сохранения прогресса по <a href="privacy.html" style="color:#60a5fa;text-decoration:underline;">152-ФЗ</a>.</span><button onclick="localStorage.setItem('tp_ck','1');document.getElementById('cookieBar').style.display='none'" class="btn btn-sm b-teal">Принять</button></div>`);
    }
    handleRoute();
  });
  window.addEventListener('hashchange', handleRoute);
    
