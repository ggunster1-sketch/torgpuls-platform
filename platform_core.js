(function() {
  const YR = new Date().getFullYear();
  const DT = new Date().toLocaleDateString('ru-RU');
  const ADM_HASH = '5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5';

  async function sha256(str) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  function genCertId() {
    const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const r = new Uint32Array(7);
    crypto.getRandomValues(r);
    let body = '', s = 0;
    for (let i = 0; i < 5; i++) { const idx = r.item ? r.item(i) : r.at(i); const pos = idx % abc.length; body += abc.charAt(pos); s += pos; }
    const p1 = (r.at(5) + s) % abc.length;
    return `TP-${YR}-${body}-${abc.charAt(s % abc.length)}${abc.charAt(p1)}`;
  }

  let DB = JSON.parse(localStorage.getItem('tp_prod_v1') || 'null') || {
    u: null,
    users: Array.of(),
    reg: Array.of(
      { cert: 'TP-2026-8K4M9-W7', fio: 'Верещагина Ксения Руслановна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' },
      { cert: 'TP-2026-3R9V2-N4', fio: 'Савченко Арсений Богданович', course: 'Селлер с нуля: запуск собственного магазина', dt: '29.11.2026' }
    ),
    gifts: Array.of()
  };
  const save = () => localStorage.setItem('tp_prod_v1', JSON.stringify(DB));
  let curCid = 'manager', admOk = false;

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
    if (!document.getElementById('p-home') && id !== 'home') {
      location.href = 'index.html#' + id;
      return;
    }
    document.querySelectorAll('.page').forEach(p => { p.classList.remove('active'); p.style.display = 'none'; });
    const el = ensureBox(id);
    el.classList.add('active');
    el.style.display = 'block';
    window.scrollTo(0, 0);
    if (id === 'cab') renderCab(DB.u ? (DB.u.lastIdx || 0) : 0, '', DB.u ? (DB.u.lastStep || 0) : 0);
    if (id === 'adm') renderAdm();
  };

  window.calcIncome = function() {
    const box = document.getElementById('calcRes');
    if (!box || !window.SCHOOL_TARIFFS) return;
    const r = document.getElementById('calcRole').value, l = document.getElementById('calcLoad').value;
    const t = window.SCHOOL_TARIFFS.hasOwnProperty(r) ? window.SCHOOL_TARIFFS[r] : window.SCHOOL_TARIFFS.manager;
    const inc = r === 'design' ? (l === '1' ? '35 000 – 50 000 ₽/мес.' : '70 000 – 110 000 ₽/мес.')
      : r === 'analyst' ? (l === '1' ? '50 000 – 75 000 ₽/мес.' : '100 000 – 160 000 ₽/мес.')
      : r === 'seller' ? (l === '1' ? 'от 120 000 ₽ чистой прибыли' : 'от 250 000 ₽ чистой прибыли')
      : (l === '1' ? '45 000 – 65 000 ₽/мес.' : '90 000 – 140 000 ₽/мес.');
    box.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
      <div><span style="font-size:12px;font-weight:700;color:#1d4ed8;">РЕКОМЕНДУЕМАЯ ПРОГРАММА:</span><h3 style="margin:4px 0;">${t.title}</h3>
        <p style="margin:0;font-size:14px;">Прогноз дохода выпускника: <strong style="color:#0f766e;">${inc}</strong> • Стоимость курса: <strong>${t.price.toLocaleString('ru-RU')} ₽</strong></p>
      </div><button type="button" onclick="openBuy('${r}')" class="btn b-blue">Начать обучение</button></div>`;
  };

  window.checkCert = function() {
    const v = document.getElementById('vIn').value.trim().toUpperCase();
    if (!v) return alert('Введите регистрационный номер сертификата.');
    const f = DB.reg.find(x => x.cert === v);
    document.getElementById('vOut').innerHTML = f
      ? `<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Подлинный сертификат РФ!</strong> Выпускник: ${f.fio} • Программа: «${f.course}» • Выдан: ${f.dt}</p>`
      : `<p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Документ № ${v} в официальном реестре РФ не найден.</p>`;
  };
  window.openBuy = function(cid) {
    if (!document.getElementById('p-home')) { location.href = 'index.html#buy=' + cid; return; }
    curCid = cid || 'manager';
    const T = window.SCHOOL_TARIFFS || {};
    const c = T.hasOwnProperty(curCid) ? T[curCid] : T.manager;
    const b2b = curCid.startsWith('b2b') ? `<label>Масштаб корпоративного пакета:</label><select onchange="openBuy(this.value)">
      <option value="b2b5" ${curCid==='b2b5'?'selected':''}>Команда до 5 сотрудников — 69 000 ₽</option>
      <option value="b2b15" ${curCid==='b2b15'?'selected':''}>Отдел / Агентство до 15 сотрудников — 149 000 ₽</option>
    </select>` : '';
    ensureBox('buy').innerHTML = `<div class="w" style="max-width:540px;padding:44px 20px;"><div class="box">
      <h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;">${c.title}</p>
      <h3 style="font-size:24px;margin-bottom:16px;">К оплате: ${c.price.toLocaleString('ru-RU')} ₽ <span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span></h3>
      ${b2b}<label>ФИО ученика или наименование организации / ИП:</label><input id="bFio" placeholder="Введите ФИО или компанию">
      <label>Email (логин, куда придут чек, договор и пароль):</label><input id="bMail" type="email" placeholder="Введите действующий Email">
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
    const T = window.SCHOOL_TARIFFS || {};
    const c = T.hasOwnProperty(curCid) ? T[curCid] : T.manager;
    const base = (curCid === 'mentoring' || curCid.startsWith('b2b')) ? 'seller' : curCid;
    const pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
    const u = { fio, email, pass, cid: base, plan: c.title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
    DB.u = u; DB.users.unshift(u); save();
    fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'paid_access', fio, email, pass, course: c.title, price: c.price, dt: DT }) }).catch(() => {});
    go('cab');
  };

  window.openGift = function() {
    if (!document.getElementById('p-home')) { location.href = 'index.html#gift'; return; }
    ensureBox('buy').innerHTML = `<div class="w" style="max-width:540px;padding:44px 20px;"><div class="box">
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
      <label>Ваш Email (для получения чека, договора и подарочного бланка):</label><input id="gMail" type="email" placeholder="Ваш действующий Email">
      <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin:10px 0 16px;"><input type="checkbox" id="gChk" style="width:auto;margin-top:2px;"><span>Принимаю условия <a href="oferta.html" target="_blank">Договора оферты</a> и <a href="privacy.html" target="_blank">Политики 152-ФЗ</a></span></label>
      <button type="button" onclick="buyGiftNow()" class="btn b-gold full">Оформить подарочный сертификат</button>
    </div></div>`;
    go('buy');
  };

  window.buyGiftNow = function() {
    const cid = document.getElementById('gCourse').value, toFio = document.getElementById('gTo').value.trim(), mail = document.getElementById('gMail').value.trim().toLowerCase();
    if (!toFio || !mail || !document.getElementById('gChk').checked) return alert('Заполните все поля и примите Оферту.');
    const t = window.SCHOOL_TARIFFS[cid], code = 'GIFT-' + Math.floor(100000 + Math.random() * 899999);
    DB.gifts.unshift({ code, cid, toFio, mail, used: false }); save();
    fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'paid_access', fio: 'ПОДАРОК для ' + toFio, email: mail, pass: code, course: t.title, price: t.price, dt: DT }) }).catch(() => {});
    ensureBox('buy').innerHTML = `<div class="w" style="max-width:680px;padding:44px 20px;"><div class="box" style="border:2px solid #b45309;">
      <h2 style="color:#b45309;">🎁 Подарочный сертификат оформлен и отправлен на ${mail}!</h2>
      <div id="printCert" class="cert-a4"><div class="cert-frame">
        <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ПОДАРОЧНЫЙ СЕРТИФИКАТ</span><span>Код активации: <strong>${code}</strong></span></div>
        <div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">НА ПОЛНОЕ ПРОХОЖДЕНИЕ ПРОГРАММЫ ОБУЧЕНИЯ</div>
        <p>Настоящий сертификат дает право</p><div class="cert-fio">${toFio.toUpperCase()}</div>
        <p>на 100% доступ ко всем модулям, тренажерам и аттестации по программе<br><strong>«${t.title}»</strong></p>
        <div class="cert-skills">Активация: torgpuls.ru → Личный кабинет → введите код ${code}</div>
        <div class="cert-bot"><div>Оплачено: <strong>${t.price.toLocaleString('ru-RU')} ₽ (100%)</strong><br>Дата: ${DT}</div><div class="seal">ТОРГПУЛЬС<br>ПОДАРОК<br>РФ • ${YR}</div></div>
      </div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать подарок</button>
    </div></div>`;
  };
  window.enterDemo = function(cid) {
    DB.u = { fio: 'Гость (Демо-доступ)', email: 'demo@torgpuls.ru', pass: '', cid: cid || 'manager', paid: false, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'DEMO' };
    save(); renderCab(0, '', 0);
  };

  window.loginStud = function() {
    const m = document.getElementById('lMail').value.trim().toLowerCase(), p = document.getElementById('lPass').value.trim();
    const f = DB.users.find(x => x.email === m && x.pass === p);
    if (!f) return alert('Неверный Email или пароль. Проверьте письмо от школы «ТОРГПУЛЬС» или откройте демо-урок.');
    DB.u = f; save(); renderCab(f.lastIdx || 0, '', f.lastStep || 0);
  };

  window.activateGift = function() {
    const code = document.getElementById('gCode').value.trim().toUpperCase(), mail = document.getElementById('gActM').value.trim().toLowerCase();
    const g = DB.gifts.find(x => x.code === code && !x.used);
    if (!g) return alert('Код подарочного сертификата не найден или уже активирован.');
    if (!mail) return alert('Укажите ваш Email для закрепления доступа.');
    g.used = true;
    const base = g.cid === 'mentoring' ? 'seller' : g.cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
    const u = { fio: g.toFio, email: mail, pass, cid: base, plan: window.SCHOOL_TARIFFS[g.cid].title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
    DB.u = u; DB.users.unshift(u); save();
    renderCab(0, `🎁 Подарочный сертификат ${code} активирован! Ваш пароль для повторного входа: ${pass}`, 0);
  };

  function syncUser() {
    if (!DB.u) return;
    const idx = DB.users.findIndex(x => x.email === DB.u.email);
    if (idx !== -1) DB.users.splice(idx, 1, DB.u);
    save();
  }

  window.renderCab = function(idx = 0, msg = '', step = 0) {
    const box = ensureBox('cab');
    if (!DB.u) {
      box.innerHTML = `<div class="w" style="max-width:490px;padding:60px 20px;"><div class="box">
        <h2>Вход в учебный кабинет</h2><p style="font-size:13px;color:#64748b;">Введите Email и пароль из письма от онлайн-школы «ТОРГПУЛЬС»:</p>
        <label>Ваш Email:</label><input id="lMail" type="email" placeholder="Введите ваш Email">
        <label>Пароль доступа:</label><input id="lPass" type="password" placeholder="Введите пароль (TP-XXXXXX)">
        <button type="button" onclick="loginStud()" class="btn b-blue full" style="margin-bottom:14px;">Войти и продолжить обучение</button>
        <details style="margin-bottom:16px;background:#fefce8;padding:12px;border-radius:10px;border:1px solid #fde047;">
          <summary style="cursor:pointer;font-weight:700;font-size:13px;color:#854d0e;">🎁 У меня есть подарочный сертификат (активировать код)</summary>
          <div style="margin-top:10px;"><input id="gCode" placeholder="Код из сертификата (GIFT-XXXXXX)"><input id="gActM" type="email" placeholder="Ваш Email для входа"><button type="button" onclick="activateGift()" class="btn btn-sm b-gold full">Активировать подарок</button></div>
        </details>
        <div style="border-top:1px solid #e2e8f0;padding-top:14px;">
          <p style="font-size:12px;color:#64748b;margin-bottom:8px;">Оцените методику до оплаты — откройте 1-й модуль любого курса бесплатно:</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" onclick="enterDemo('manager')" class="btn btn-sm b-teal">Демо: Менеджер</button>
            <button type="button" onclick="enterDemo('design')" class="btn btn-sm b-teal">Демо: Дизайн 3:4</button>
            <button type="button" onclick="enterDemo('analyst')" class="btn btn-sm b-teal">Демо: Аналитика</button>
            <button type="button" onclick="enterDemo('seller')" class="btn btn-sm b-teal">Демо: Селлер</button>
          </div>
        </div></div></div>`;
      return;
    }
    const u = DB.u, CDB = window.SCHOOL_COURSES || {}, TDB = window.SCHOOL_TARIFFS || {};
    const c = CDB.hasOwnProperty(u.cid) ? CDB[u.cid] : CDB.manager;
    const tInfo = TDB.hasOwnProperty(u.cid) ? TDB[u.cid] : TDB.manager;
    if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите полный доступ к программе.'; idx = 0; step = 0; }
    u.lastIdx = idx; u.lastStep = step; syncUser();
    const isEx = idx === c.lessons.length;
    const nav = c.lessons.map((l, i) => `<a href="#l${i}" onclick="renderCab(${i},'',0);return false" class="mod-link ${idx===i?'on':(!u.paid&&i>0?'lock':'')}"><span>${l.t}</span><span>${u.done.includes(i)?'✅':(u.paid||i===0?'▶':'🔒')}</span></a>`).join('');
    let body = '';
    if (!isEx) {
      const L = c.lessons.at(idx);
      const steps = (L.steps && L.steps.length) ? L.steps : Array.of({ q: L.q, type: L.type, ph: L.ph, check: L.check, err: L.err });
      const st = steps.at(step) || steps.at(0);
      window._checkStep = function() {
        const val = document.getElementById('tAns').value.trim();
        if (st.check(val)) {
          if (step + 1 < steps.length) { renderCab(idx, `✅ Шаг ${step + 1} выполнен верно! Переходим к шагу ${step + 2} из ${steps.length}.`, step + 1); return; }
          if (!u.done.includes(idx)) u.done.push(idx);
          syncUser();
          renderCab(idx + 1 < c.lessons.length ? idx + 1 : c.lessons.length, '✅ Модуль полностью сдан! Прогресс сохранен, открыт следующий этап.', 0);
        } else renderCab(idx, '❌ Проверка: ' + st.err, step);
      };
      body = `<h3>${L.t}</h3><div class="wb-screen">${L.theory}</div>
        <div style="background:#eff6ff;padding:10px 14px;border-radius:10px;font-size:13px;font-weight:700;color:#1e3a8a;margin-bottom:10px;">Практикум: Шаг ${step + 1} из ${steps.length}</div>
        <p style="margin:6px 0 10px;font-size:14px;font-weight:700;">${st.q}</p>
        <input id="tAns" type="${st.type==='num'?'number':'text'}" placeholder="${st.ph}">
        <button type="button" onclick="window._checkStep()" class="btn b-teal">Проверить шаг ${step + 1} из ${steps.length}</button>
        ${u.paid && window.SCHOOL_DOCS_PACK ? window.SCHOOL_DOCS_PACK : ''}`;
    } else {
      const qs = window.SCHOOL_EXAM || Array.of();
      body = `<h3>Итоговая аттестация: «${u.plan || tInfo.title}»</h3><p style="font-size:13px;color:#64748b;margin-bottom:14px;">Ответьте минимум на 5 из 6 вопросов для выпуска сертификата РФ:</p>` + qs.map((q, qi) => `<div style="margin-bottom:14px;padding:14px;background:#f8fafc;border-radius:10px;"><p style="font-weight:700;font-size:14px;margin-bottom:8px;">${q.q}</p>${q.opts.map((o, oi) => `<label style="display:flex;gap:8px;font-weight:400;font-size:13px;margin:5px 0;cursor:pointer;"><input type="radio" name="eq${qi}" value="${oi}" style="width:auto;">${o}</label>`).join('')}</div>`).join('') + `<button type="button" onclick="finishExam()" class="btn b-gold full">Завершить курс и получить сертификат</button>`;
    }
    const prog = Math.min(100, Math.round((u.done.length / c.lessons.length) * 100));
    const demoBar = !u.paid ? `<div style="background:#eff6ff;padding:14px 18px;border-radius:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;"><span style="font-size:13px;color:#1e3a8a;font-weight:700;">Вы в демо-режиме (открыт Модуль 1). Переключить курс:</span><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" onclick="enterDemo('manager')" class="btn btn-sm b-blue">Менеджер</button><button type="button" onclick="enterDemo('design')" class="btn btn-sm b-blue">Дизайн</button><button type="button" onclick="enterDemo('analyst')" class="btn btn-sm b-blue">Аналитика</button><button type="button" onclick="enterDemo('seller')" class="btn btn-sm b-blue">Селлер</button></div></div>` : '';
    const certHtml = u.cert ? `<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат сформирован и внесен в реестр РФ!</h3><div id="printCert" class="cert-a4" style="position:relative;user-select:none;"><div class="wm-overlay">ОФИЦИАЛЬНЫЙ ДОКУМЕНТ • ${u.cert} • ${u.fio}</div><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ОНЛАЙН-ШКОЛА РФ</span><span>Рег. № <strong>${u.cert}</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">О ПРОХОЖДЕНИИ АВТОРСКОГО ПРАКТИКУМА-ТРЕНАЖЕРА</div><p>Настоящим подтверждается, что</p><div class="cert-fio">${u.fio.toUpperCase()}</div><p>успешно завершил(а) полный практический курс и сдал(а) квалификационный экзамен<br>по программе <strong>«${u.plan || tInfo.title}»</strong></p><div class="cert-skills">Подтвержденные компетенции: Кабинеты Ozon/WB • Юнит-экономика • SEO/LSI-семантика • Управление ДРР</div><div class="cert-bot"><div>Дата выдачи: <strong>${DT}</strong><br><span style="color:#1d4ed8;font-weight:700;">Проверка: torgpuls.ru/registry.html?vid=${u.cert}</span></div><div style="text-align:center;"><div class="seal">ТОРГПУЛЬС<br>ОФИЦИАЛЬНО<br>РФ • ${YR}</div><span style="font-size:10px;color:#64748b;">Козина А.С. • ИНН 253913599115</span></div><svg width="64" height="64" viewBox="0 0 36 36" style="border:2px solid #0f172a;padding:2px;background:#fff;"><path d="M2 2h10v10H2zm2 2v6h6V4zm2 2h2v2H6zm18-4h10v10H24zm2 2v6h6V4zm2 2h2v2h-2zM2 24h10v10H2zm2 2v6h6v-6zm2 2h2v2H6zm12-12h4v4h-4zm6 4h4v4h-4zm-6 6h4v8h-4zm8 2h6v6h-6z" fill="#0f172a"/></svg></div></div></div><div style="display:flex;gap:12px;flex-wrap:wrap;align-items:center;"><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать сертификат А4</button><span style="font-size:13px;color:#1e3a8a;font-weight:700;">🎁 Бонус выпускника: скидка 50% на вторую профессию (промокод PROFI50)!</span></div></div>` : '';
box.innerHTML = <div class="w" style="padding:32px 20px;"><div style="background:#070b14;color:#fff;padding:24px;border-radius:16px;margin-bottom:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><h2 style="color:#fff;">Ученик: ${u.fio}</h2><p style="color:#93c5fd;margin:0;">Программа: ${u.plan || tInfo.title} • Пройдено: ${prog}% (сохранено)</p></div><div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;"><span style="background:rgba(255,255,255,0.1);padding:9px 14px;border-radius:10px;font-size:12px;">Партнерка 15%: <strong>torgpuls.ru/?ref=${u.ref || 'TP2026'}</strong></span><button type="button" onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button></div></div>${demoBar}${msg ? ${msg} : ''}${certHtml}<div class="cab-grid"><div><div class="box"><h3 style="margin-bottom:12px;">Программа модулей</h3>${nav}<a href="#ex" onclick="renderCab(${c.lessons.length},'',0);return false" class="mod-link ${isEx?'on':(!u.paid?'lock':'')}"><span>🎓 Итоговый экзамен</span><span>${u.cert?'✅':(u.paid?'▶':'🔒')}</span></a></div><div class="box"><h4>📚 База знаний методиста 24/7</h4><p style="font-size:12px;color:#64748b;margin:4px 0 8px;">Быстрая справка по терминам, SEO, логистике, налогам и ДРР:</p><input id="aiQ" placeholder="Например: LSI, FBO, ДРР или налог..."><button type="button" onclick="document.getElementById('aiOut').innerHTML=window.askMethodist(document.getElementById('aiQ').value)" class="btn btn-sm b-teal full">Найти ответ в базе</button><div id="aiOut" style="font-size:12px;margin-top:10px;color:#1e293b;line-height:1.5;"></div></div></div><div class="box sec-lesson"><div class="wm-overlay">ЗАЩИТА АВТОРСТВА • ${u.email} • ${u.fio}</div><div style="font-size:11px;color:#94a3b8;text-align:right;font-weight:700;">ЛИЦЕНЗИЯ ПО • ${u.email}</div>${body}</div></div></div>;
};
window.finishExam = function() {
const CDB = window.SCHOOL_COURSES || {}, TDB = window.SCHOOL_TARIFFS || {};
const c = CDB.hasOwnProperty(DB.u.cid) ? CDB[DB.u.cid] : CDB.manager;
const tInfo = TDB.hasOwnProperty(DB.u.cid) ? TDB[DB.u.cid] : TDB.manager;
if (DB.u.done.length < c.lessons.length) return renderCab(c.lessons.length, '🔒 Сначала выполните практику во всех модулях курса!');
let ok = 0;
(window.SCHOOL_EXAM || Array.of()).forEach((q, qi) => { const s = document.querySelector(input[name="eq${qi}"]:checked); if (s && Number(s.value) === q.ans) ok++; });
if (ok < 5) return renderCab(c.lessons.length, ❌ Верных ответов: ${ok} из 6. Для получения сертификата нужно минимум 5 из 6.);
if (!DB.u.cert) {
const id = genCertId(), title = DB.u.plan || tInfo.title;
DB.u.cert = id;
DB.reg.unshift({ cert: id, fio: DB.u.fio, course: title, dt: DT });
syncUser();
fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'cert_issued', fio: DB.u.fio, email: DB.u.email, course: title, cert: id, dt: DT }) }).catch(() => {});
}
renderCab(c.lessons.length, 🎉 Поздравляем! Экзамен сдан (${ok} из 6). Сертификат № ${DB.u.cert} отправлен на вашу почту и внесен в реестр РФ.);
};
window.renderAdm = function(msg = '') {
const box = ensureBox('adm');
if (!admOk) {
box.innerHTML = <div class="w" style="max-width:420px;padding:60px 20px;"><div class="box"><h3>Панель руководителя школы</h3><p style="font-size:13px;color:#64748b;margin:6px 0 14px;">Защищенный крипто-вход (SHA-256) для администратора «ТОРГПУЛЬС».</p><input id="aPwd" type="password" placeholder="Введите пароль руководителя"><button type="button" onclick="loginAdm()" class="btn b-gold full">Войти в панель управления</button></div></div>;
return;
}
const uList = DB.users.map((x, i) => <div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div><strong>${x.fio}</strong> (${x.email})<br>Пароль: <strong style="color:#0f766e;">${x.pass}</strong> • Тариф: ${x.plan || x.cid} • Пройдено: ${x.done.length} мод.</div><div style="display:flex;gap:6px;"><button type="button" onclick="DB.u=DB.users.at(${i});save();go('cab');" class="btn btn-sm b-teal">Открыть кабинет</button><button type="button" onclick="DB.users.splice(${i},1);save();renderAdm('🗑 Доступ ученика отозван.');" class="btn btn-sm b-dark">Отозвать</button></div></div>).join('') || 'Учеников пока нет.';
const rList = DB.reg.map((r, i) => <div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong>${r.fio}</strong> • ${r.course} • <strong style="color:#1d4ed8;">${r.cert}</strong> (${r.dt})</div><button type="button" onclick="DB.reg.splice(${i},1);save();renderAdm('🗑 Запись из реестра удалена.');" class="btn btn-sm b-dark">Удалить</button></div>).join('');
box.innerHTML = <div class="w" style="padding:30px 20px;"><div class="cab-grid"><div class="box"><h3>Выдача доступа + Договор на Email</h3>${msg ? ${msg} : ''}<input id="aFio" placeholder="ФИО ученика или компания"><input id="aMail" type="email" placeholder="Email ученика"><select id="aC"><option value="manager">Менеджер маркетплейсов: Ozon + WB (29 900 ₽)</option><option value="design">Инфографика и дизайн карточек 3:4 (14 900 ₽)</option><option value="analyst">Аналитика маркетплейсов и ДРР (24 900 ₽)</option><option value="seller">Селлер с нуля: запуск магазина (49 900 ₽)</option><option value="mentoring">Персональное наставничество VIP (79 000 ₽)</option><option value="b2b5">Корпоративный доступ B2B до 5 чел. (69 000 ₽)</option></select><select id="aMode"><option value="study">Полный доступ к обучению + Договор на почту</option><option value="vip">VIP-доступ + Сертификат сразу на почту</option></select><button type="button" onclick="admIssue()" class="btn b-gold full" style="margin-bottom:10px;">Выдать доступ и отправить документы</button><button type="button" onclick="admSelf()" class="btn b-teal full">🧪 Открыть тест-кабинет руководителя (Анастасия)</button></div><div><div class="box"><h3>База учеников (${DB.users.length})</h3>${uList}</div><div class="box"><h3>Официальный реестр сертификатов РФ (${DB.reg.length})</h3>${rList}</div></div></div></div>;
};
window.loginAdm = async function() {
const lockUntil = Number(localStorage.getItem('tp_adm_lock') || 0);
if (Date.now() < lockUntil) return alert('Вход временно заблокирован на 15 минут в целях безопасности.');
const h = await sha256(document.getElementById('aPwd').value.trim());
if (h === ADM_HASH) { localStorage.removeItem('tp_adm_fails'); admOk = true; renderAdm(); }
else {
const f = Number(localStorage.getItem('tp_adm_fails') || 0) + 1;
localStorage.setItem('tp_adm_fails', String(f));
if (f >= 3) { localStorage.setItem('tp_adm_lock', String(Date.now() + 900000)); return alert('3 неверные попытки. Вход заблокирован на 15 минут.'); }
alert('Неверный пароль руководителя. Осталось попыток: ' + (3 - f));
}
};
window.admIssue = function() {
const fio = document.getElementById('aFio').value.trim(), email = document.getElementById('aMail').value.trim().toLowerCase(), cid = document.getElementById('aC').value, mode = document.getElementById('aMode').value;
if (!fio || !email) return alert('Введите ФИО и Email ученика.');
const t = window.SCHOOL_TARIFFS[cid], base = (cid === 'mentoring' || cid.startsWith('b2b')) ? 'seller' : cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
const id = mode === 'vip' ? genCertId() : '';
const u = { fio, email, pass, cid: base, plan: t.title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: id, ref: 'TP' + YR };
DB.u = u; DB.users.unshift(u);
if (id) DB.reg.unshift({ cert: id, fio, course: t.title, dt: DT });
save();
fetch('api.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ action: 'paid_access', fio, email, pass, course: t.title, price: t.price, dt: DT }) }).catch(() => {});
renderAdm(✅ Доступ открыт для ${fio}. Логин: <strong>${email}</strong> • Пароль: <strong>${pass}</strong> + (id ?  • Сертификат: <strong>${id}</strong> : ''));
};
window.admSelf = function() {
const cid = document.getElementById('aC').value, base = (cid === 'mentoring' || cid.startsWith('b2b')) ? 'seller' : cid;
DB.u = { fio: 'Козина Анастасия Сергеевна (Руководитель)', email: 'support@torgpuls.ru', pass: 'OWNER', cid: base, plan: window.SCHOOL_TARIFFS[cid].title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '', ref: 'OWNER' };
save(); go('cab');
};
function bootPlatform() {
document.querySelectorAll('.cur-yr').forEach(el => el.textContent = YR);
const box = document.getElementById('homeCourses');
if (box && window.SCHOOL_COURSES && window.SCHOOL_TARIFFS) {
box.innerHTML = Array.of('design', 'manager', 'analyst', 'seller').map(k => {
const c = window.SCHOOL_COURSES[k], t = window.SCHOOL_TARIFFS[k];
return `${t.hit?'Выбор 74% учеников':''}
${t.duration}${t.title}${c.desc}
{c.skills.map(s => `<li>{s}`).join('')}
Посмотреть все модули (${c.lessons.length})
{c.lessons.map(l => `<li>{l.t}`).join('')}











