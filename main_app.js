(function() {
  const YR = new Date().getFullYear();
  const DT = new Date().toLocaleDateString('ru-RU');

  const COURSES = {
    design: {
      id: 'design', title: 'Инфографика и дизайн карточек 3:4', duration: '2 недели • 6 модулей',
      price: 14900, old: 24900, m: 1242,
      desc: 'Создание продающих обложек и фотоворонок в Figma без знания дизайна на старте.',
      skills: Array.of('Стандарты Ozon/WB и красные зоны 160 px', 'Типографика 60/30/10 и студийная ретушь', 'Портфолио из 6 работ для Kwork и Авито'),
      mods: Array.of('Модуль 1. Стандарты Ozon/WB 3:4 и красные зоны', 'Модуль 2. Смысловая воронка 1–7 слайдов', 'Модуль 3. Типографика и контраст текста', 'Модуль 4. Студийная ретушь и светотень', 'Модуль 5. Инфографика для одежды и косметики', 'Модуль 6. Портфолио и поиск заказов'),
      q: 'Какой размер обложки (в пикселях) является стандартом 3:4 для Ozon и Wildberries (напишите: 900x1200)?',
      ans: '900'
    },
    manager: {
      id: 'manager', title: 'Менеджер маркетплейсов: Ozon + Wildberries', duration: '4 недели • 10 модулей',
      price: 29900, old: 52000, m: 2492, hit: true,
      desc: 'Освоение профессии с нуля: от заведения карточки до вывода в ТОП-10 и ведения кабинетов.',
      skills: Array.of('Логистика FBO/FBS и индекс локализации', 'Юнит-экономика с учетом % выкупа', 'SEO/LSI-семантика, реклама АРК и ЭДО/УПД'),
      mods: Array.of('Модуль 1. Архитектура кабинетов и FBO/FBS', 'Модуль 2. Поставки по региональным складам', 'Модуль 3. Юнит-экономика и % выкупа', 'Модуль 4. SEO и LSI-семантика карточки', 'Модуль 5. Ценообразование и акции МП', 'Модуль 6. Автореклама АРК и контроль ДРР', 'Модуль 7. Работа с отзывами и рейтингом', 'Модуль 8. Документооборот ЭДО и УПД', 'Модуль 9. Аналитика падения продаж', 'Модуль 10. Трудоустройство и ведение клиентов'),
      q: 'Какая модель логистики (FBO или FBS) дает максимальный приоритет в поиске за счет доставки со склада МП?',
      ans: 'fbo'
    },
    analyst: {
      id: 'analyst', title: 'Аналитика маркетплейсов и управление ДРР', duration: '3 недели • 8 модулей',
      price: 24900, old: 42000, m: 2075,
      desc: 'Глубокая финансовая и рекламная аналитика для роста чистой прибыли магазина.',
      skills: Array.of('Воронка конверсий CTR → Корзина → Выкуп', 'Управление ставками АРК и ДРР 7–10%', 'ABC/XYZ-анализ и защита от неликвида'),
      mods: Array.of('Модуль 1. Воронка продаж карточки', 'Модуль 2. Диагностика узких мест без слива бюджета', 'Модуль 3. Реальная прибыль с учетом возвратов', 'Модуль 4. CPM, CPC и удержание ДРР <= 10%', 'Модуль 5. Матрица ABC/XYZ-анализа', 'Модуль 6. Оборачиваемость и защита от хранения', 'Модуль 7. Анализ конкурентов и упущенной выручки', 'Модуль 8. Еженедельный P&L отчет собственнику'),
      q: 'Карточка получила 8 000 показов и 320 кликов. Чему равен CTR обложки в процентах (введите число)?',
      ans: '4'
    },
    seller: {
      id: 'seller', title: 'Селлер с нуля: запуск собственного магазина', duration: '6 недель • 12 модулей',
      price: 49900, old: 84000, m: 4158,
      desc: 'Пошаговый запуск товарного бизнеса: отбор ниши без монополии, закупка, Честный знак и вывод в ТОП.',
      skills: Array.of('Отбор ниши по цифрам и марже от 30%', 'Декларации, отказные письма и Честный знак', 'Вывод новинки в ТОП-10 за 14 дней'),
      mods: Array.of('Модуль 1. Регистрация ИП и выбор режима налога', 'Модуль 2. Отбор ниши без монополии', 'Модуль 3. Расчет бюджета и партии', 'Модуль 4. Закупка в РФ, Киргизии и 1688', 'Модуль 5. Сертификация и Честный знак', 'Модуль 6. Фулфилмент и упаковка', 'Модуль 7. Создание продающей карточки', 'Модуль 8. Поставка на региональные склады', 'Модуль 9. Продвижение новинки в ТОП-10', 'Модуль 10. Финансовый учет и реинвестирование', 'Модуль 11. Масштабирование линейки', 'Модуль 12. Найм менеджера по KPI'),
      q: 'Какой документ (3 буквы) передается через ЭДО при отгрузке маркированного товара «Честный знак»?',
      ans: 'упд'
    },
    mentoring: { id: 'mentoring', title: 'Персональное наставничество до результата (VIP)', price: 79000, old: 115000, m: 6583 },
    b2b5: { id: 'b2b5', title: 'Корпоративный доступ B2B: Команда до 5 сотрудников', price: 69000, old: 95000, m: 5750 },
    b2b15: { id: 'b2b15', title: 'Корпоративный доступ B2B: Отдел до 15 сотрудников', price: 149000, old: 210000, m: 12417 }
  };

  let DB = JSON.parse(localStorage.getItem('tp_main_v2') || 'null') || {
    u: null,
    users: Array.of(),
    reg: Array.of({ cert: 'TP-2026-8K4M9-W7', fio: 'Верещагина Ксения Руслановна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' }),
    gifts: Array.of()
  };
  const save = () => localStorage.setItem('tp_main_v2', JSON.stringify(DB));
  let curCid = 'manager', admAuth = false;

  function ensureBox(id) {
    let el = document.getElementById('p-' + id);
    if (!el) {
      el = document.createElement('div');
      el.id = 'p-' + id;
      el.className = 'page';
      const foot = document.querySelector('footer');
      if (foot) foot.parentNode.insertBefore(el, foot);
      else document.body.appendChild(el);
    }
    return el;
  }

  window.go = function(id) {
    document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.style.display = 'none'; });
    const el = ensureBox(id);
    el.classList.add('active');
    el.style.display = 'block';
    window.scrollTo(0, 0);
    if (id === 'cab') renderCab(DB.u ? (DB.u.lastIdx || 0) : 0);
    if (id === 'adm') renderAdm();
  };

  window.calcIncome = function() {
    const box = document.getElementById('calcRes');
    if (!box) return;
    const r = document.getElementById('calcRole').value, l = Number(document.getElementById('calcLoad').value);
    const inc = { design: l===1?'35 000 – 50 000 ₽/мес.':'70 000 – 110 000 ₽/мес.', manager: l===1?'45 000 – 65 000 ₽/мес.':'90 000 – 140 000 ₽/мес.', analyst: l===1?'50 000 – 75 000 ₽/мес.':'100 000 – 160 000 ₽/мес.', seller: l===1?'от 120 000 ₽ прибыли':'от 250 000 ₽ прибыли' };
    const t = COURSES[r];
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
    curCid = cid || 'manager';
    const c = COURSES[curCid] || COURSES.manager;
    const b2b = curCid.startsWith('b2b') ? `<label>Масштаб команды:</label><select onchange="openBuy(this.value)"><option value="b2b5" ${curCid==='b2b5'?'selected':''}>Команда до 5 сотрудников — 69 000 ₽</option><option value="b2b15" ${curCid==='b2b15'?'selected':''}>Отдел / Агентство до 15 сотрудников — 149 000 ₽</option></select>` : '';
    ensureBox('buy').innerHTML = `<div class="w" style="max-width:540px;padding:44px 20px;"><div class="box">
      <h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;">${c.title}</p>
      <h3 style="font-size:24px;margin-bottom:16px;">К оплате: ${c.price.toLocaleString('ru-RU')} ₽ <span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span></h3>
      ${b2b}<label>ФИО ученика или название компании:</label><input id="bFio" placeholder="Введите ФИО или организацию">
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
    const c = COURSES[curCid] || COURSES.manager, base = (curCid === 'mentoring' || curCid.startsWith('b2b')) ? 'seller' : curCid;
    const pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
    const u = { fio, email, pass, cid: base, plan: c.title, paid: true, done: Array.of(), lastIdx: 0, cert: '' };
    DB.u = u; DB.users.unshift(u); save();
    fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'paid_access', fio, email, pass, course: c.title, price: c.price, dt: DT }) }).catch(() => {});
    go('cab');
  };

  window.openGift = function() {
    ensureBox('buy').innerHTML = `<div class="w" style="max-width:540px;padding:44px 20px;"><div class="box">
      <span class="c-tag">Полная стоимость курса • Без доплат для получателя</span>
      <h2>Оформление подарочного сертификата А4</h2>
      <label>Выберите программу обучения в подарок:</label>
      <select id="gCourse"><option value="design">Инфографика 3:4 — 14 900 ₽</option><option value="analyst">Аналитика и ДРР — 24 900 ₽</option><option value="manager" selected>Менеджер Ozon + WB — 29 900 ₽</option><option value="seller">Селлер с нуля — 49 900 ₽</option><option value="mentoring">Персональное наставничество — 79 000 ₽</option></select>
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
    const t = COURSES[cid], code = 'GIFT-' + Math.floor(100000 + Math.random() * 899999);
    DB.gifts.unshift({ code, cid, toFio, mail, used: false }); save();
    ensureBox('buy').innerHTML = `<div class="w" style="max-width:680px;padding:44px 20px;"><div class="box" style="border:2px solid #b45309;">
      <h2 style="color:#b45309;">🎁 Подарочный сертификат оформлен (код: ${code})</h2>
      <div id="printCert" class="cert-a4"><div class="cert-frame">
        <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ПОДАРОЧНЫЙ СЕРТИФИКАТ</span><span>Код: <strong>${code}</strong></span></div>
        <div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">НА ПОЛНОЕ ПРОХОЖДЕНИЕ ПРОГРАММЫ ОБУЧЕНИЯ</div>
        <p>Настоящий сертификат дает право</p><div class="cert-fio">${toFio.toUpperCase()}</div>
        <p>на 100% доступ ко всем модулям и аттестации по программе <strong>«${t.title}»</strong></p>
        <div class="cert-skills">Активация в Личном кабинете по коду ${code}</div>
        <div class="cert-bot"><div>Оплачено: <strong>${t.price.toLocaleString('ru-RU')} ₽ (100%)</strong><br>Дата: ${DT}</div><div class="seal">ТОРГПУЛЬС<br>ПОДАРОК<br>РФ • ${YR}</div></div>
      </div></div><button type="button" onclick="window.print()" class="btn b-gold">Распечатать / Скачать PDF</button>
    </div></div>`;
  };

  window.enterDemo = function(cid) {
    DB.u = { fio: 'Гость (Демо-доступ)', email: 'demo@torgpuls.ru', pass: '', cid: cid || 'manager', paid: false, done: Array.of(), lastIdx: 0, cert: '' };
    save(); renderCab(0);
  };

  window.renderCab = function(idx = 0, msg = '') {
    const box = ensureBox('cab');
    if (!DB.u) {
      box.innerHTML = `<div class="w" style="max-width:480px;padding:60px 20px;"><div class="box">
        <h2>Вход в учебный кабинет</h2><p style="font-size:13px;color:#64748b;">Введите Email и пароль из письма от школы «ТОРГПУЛЬС»:</p>
        <label>Email:</label><input id="lMail" type="email" placeholder="Ваш Email">
        <label>Пароль:</label><input id="lPass" type="password" placeholder="Пароль (TP-XXXXXX)">
        <button type="button" onclick="const f=DB.users.find(x=>x.email===document.getElementById('lMail').value.trim().toLowerCase()&&x.pass===document.getElementById('lPass').value.trim());if(!f)return alert('Неверный логин или пароль');DB.u=f;save();renderCab(f.lastIdx||0);" class="btn b-blue full" style="margin-bottom:14px;">Войти в кабинет</button>
        <p style="font-size:12px;color:#64748b;margin-bottom:8px;">Бесплатный 1-й модуль любого курса до оплаты:</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button type="button" onclick="enterDemo('manager')" class="btn btn-sm b-teal">Демо: Менеджер</button>
          <button type="button" onclick="enterDemo('design')" class="btn btn-sm b-teal">Демо: Дизайн</button>
          <button type="button" onclick="enterDemo('analyst')" class="btn btn-sm b-teal">Демо: Аналитика</button>
          <button type="button" onclick="enterDemo('seller')" class="btn btn-sm b-teal">Демо: Селлер</button>
        </div></div></div>`;
      return;
    }
    const u = DB.u, c = COURSES[u.cid] || COURSES.manager;
    if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите полный доступ.'; idx = 0; }
    u.lastIdx = idx; save();
    const nav = c.mods.map((m, i) => `<a href="#m${i}" onclick="renderCab(${i});return false" class="mod-link ${idx===i?'on':(!u.paid&&i>0?'lock':'')}"><span>${m}</span><span>${u.done.includes(i)?'✅':(u.paid||i===0?'▶':'🔒')}</span></a>`).join('');
    const certHtml = u.cert ? `<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат РФ: № ${u.cert}</h3><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • РЕЕСТР РФ</span><span>№ <strong>${u.cert}</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">${u.fio.toUpperCase()}</div><p>Успешно завершил(а) программу <strong>«${u.plan || c.title}»</strong></p><div class="cert-bot"><div>Дата: ${DT}</div><div class="seal">ТОРГПУЛЬС<br>РФ • ${YR}</div></div></div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать</button></div>` : '';
    box.innerHTML = `<div class="w" style="padding:30px 20px;"><div style="background:#070b14;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <div><h2 style="color:#fff;">Ученик: ${u.fio}</h2><p style="color:#93c5fd;margin:0;">Программа: ${u.plan || c.title}</p></div>
      <button type="button" onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button></div>
      ${msg ? `<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border-radius:10px;margin-bottom:16px;font-weight:600;">${msg}</div>` : ''}${certHtml}
      <div class="cab-grid"><div><div class="box"><h3>Программа модулей</h3>${nav}</div></div>
      <div class="box"><h3>${c.mods[idx]}</h3><div class="wb-screen"><p>${c.desc}</p><p><strong>Ключевые навыки:</strong> ${c.skills.join(' • ')}</p></div>
        <p style="font-weight:700;margin-bottom:8px;">Практическое задание: ${c.q}</p>
Проверить решение 24/7
`;
};
window.renderAdm = function(msg = '') {
const box = ensureBox('adm');
if (!admAuth) {
box.innerHTML = <div class="w" style="max-width:420px;padding:60px 20px;"><div class="box"> <h3>Панель руководителя школы</h3><p style="font-size:13px;color:#64748b;">Введите пароль администратора «ТОРГПУЛЬС»:</p> <input id="aPwd" type="password" placeholder="Пароль (123456)"> <button type="button" onclick="if(document.getElementById('aPwd').value==='123456'){admAuth=true;renderAdm();}else{alert('Неверный пароль');}" class="btn b-gold full">Войти в админку</button> </div></div>;
return;
}
const uHtml = DB.users.map((x, i) => <div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;"><div><strong>${x.fio}</strong> (${x.email}) • Пароль: <strong>${x.pass}</strong></div><button type="button" onclick="DB.u=DB.users[${i}];save();go('cab');" class="btn btn-sm b-teal">Кабинет</button></div>).join('') || 'Пока нет учеников.';
box.innerHTML = <div class="w" style="padding:30px 20px;"><div class="cab-grid"> <div class="box"><h3>Выдача доступа ученику</h3>${msg ? ${msg} : ''} <input id="aFio" placeholder="ФИО ученика"><input id="aMail" type="email" placeholder="Email ученика"> <select id="aC"><option value="manager">Менеджер маркетплейсов (29 900 ₽)</option><option value="design">Инфографика 3:4 (14 900 ₽)</option><option value="analyst">Аналитика и ДРР (24 900 ₽)</option><option value="seller">Селлер с нуля (49 900 ₽)</option></select> <button type="button" onclick="const fio=document.getElementById('aFio').value.trim(),email=document.getElementById('aMail').value.trim(),cid=document.getElementById('aC').value;if(!fio||!email)return alert('Заполните поля');const pass='TP-'+Math.floor(100000+Math.random()*899999);DB.users.unshift({fio,email,pass,cid,plan:COURSES[cid].title,paid:true,done:Array.of(),lastIdx:0,cert:''});save();renderAdm('✅ Доступ открыт! Логин: '+email+' • Пароль: '+pass);" class="btn b-gold full" style="margin-bottom:10px;">Открыть доступ ученику</button> <button type="button" onclick="DB.u={fio:'Козина Анастасия Сергеевна (Руководитель)',email:'support@torgpuls.ru',pass:'OWNER',cid:document.getElementById('aC').value,paid:true,done:Array.of(),lastIdx:0,cert:''};save();go('cab');" class="btn b-teal full">🧪 Тест-кабинет руководителя</button> </div><div class="box"><h3>База учеников (${DB.users.length})</h3>${uHtml}</div></div></div>;
};
function boot() {
const box = document.getElementById('homeCourses');
if (box) {
box.innerHTML = Array.of('design', 'manager', 'analyst', 'seller').map(k => {
const c = COURSES[k];
return `${c.hit?'Выбор 74% учеников':''}
${c.duration}${c.title}${c.desc}
{c.skills.map(s => `<li>{s}`).join('')}
Посмотреть все модули (${c.mods.length})
{c.mods.map(m => `<li>{m}`).join('')}
${c.price.toLocaleString('ru-RU')} ₽ ${c.old.toLocaleString('ru-RU')} ₽
Рассрочка 0% от ${c.m.toLocaleString('ru-RU')} ₽/мес. • Чек + Договор
Оформить доступ к программе`;
}).join('');
}
calcIncome();
const h = location.hash.replace('#', '');
if (h === 'gift') openGift();
else if (h.startsWith('buy=')) openBuy(h.split('=')[1]);
else if (h === 'cab' || h === 'adm') go(h);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
})();
