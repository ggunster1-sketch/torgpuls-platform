(function() {
  var YR = new Date().getFullYear(), DT = new Date().toLocaleDateString('ru-RU');
  var DB = JSON.parse(localStorage.getItem('tp_school_db') || 'null') || { u: null, users: Array.of(), reg: Array.of(), gifts: Array.of() };
  function save() { localStorage.setItem('tp_school_db', JSON.stringify(DB)); }
  var root = document.getElementById('cabRoot');

  window.enterDemo = function(cid) {
    DB.u = { fio: 'Гость (Демо-доступ)', email: 'demo@torgpuls.ru', pass: '', cid: cid || 'manager', paid: false, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '' };
    save(); renderCab(0, '', 0);
  };

  window.renderCab = function(idx, msg, step) {
    idx = idx || 0; msg = msg || ''; step = step || 0;
    if (!DB.u) {
      root.innerHTML = '<div style="max-width:480px;margin:0 auto;" class="box"><h2>Вход в учебный кабинет</h2><p style="font-size:13px;color:#64748b;">Введите Email и пароль из письма от школы «ТОРГПУЛЬС»:</p><label>Email:</label><input id="lMail" type="email" placeholder="Ваш Email"><label>Пароль:</label><input id="lPass" type="password" placeholder="Пароль (TP-XXXXXX)"><button type="button" id="btnLog" class="btn b-blue full" style="margin-bottom:14px;">Войти в кабинет</button><details style="margin-bottom:14px;background:#fefce8;padding:12px;border-radius:10px;border:1px solid #fde047;"><summary style="cursor:pointer;font-weight:700;font-size:13px;color:#854d0e;">🎁 Активировать подарочный сертификат</summary><div style="margin-top:8px;"><input id="gCode" placeholder="Код (GIFT-XXXXXX)"><input id="gActM" type="email" placeholder="Ваш Email"><button type="button" id="btnActGift" class="btn btn-sm b-gold full">Активировать подарок</button></div></details><p style="font-size:12px;color:#64748b;margin-bottom:8px;">Бесплатный 1-й модуль любого курса до оплаты:</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" onclick="enterDemo(\'manager\')" class="btn btn-sm b-teal">Демо: Менеджер</button><button type="button" onclick="enterDemo(\'design\')" class="btn btn-sm b-teal">Демо: Дизайн</button><button type="button" onclick="enterDemo(\'analyst\')" class="btn btn-sm b-teal">Демо: Аналитика</button><button type="button" onclick="enterDemo(\'seller\')" class="btn btn-sm b-teal">Демо: Селлер</button></div></div>';
      document.getElementById('btnLog').onclick = function() {
        var m = document.getElementById('lMail').value.trim().toLowerCase(), p = document.getElementById('lPass').value.trim();
        var f = DB.users.find(function(x) { return x.email === m && x.pass === p; });
        if (!f) return alert('Неверный Email или пароль. Откройте бесплатный демо-урок или проверьте письмо.');
        DB.u = f; save(); renderCab(f.lastIdx || 0, '', f.lastStep || 0);
      };
      document.getElementById('btnActGift').onclick = function() {
        var code = document.getElementById('gCode').value.trim().toUpperCase(), mail = document.getElementById('gActM').value.trim().toLowerCase();
        var g = DB.gifts.find(function(x) { return x.code === code && !x.used; });
        if (!g || !mail) return alert('Код не найден или не указан Email.');
        g.used = true;
        var base = g.cid === 'mentoring' ? 'seller' : g.cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
        var u = { fio: g.toFio, email: mail, pass: pass, cid: base, plan: window.SCHOOL_TARIFFS[g.cid].title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '' };
        DB.u = u; DB.users.unshift(u); save();
        renderCab(0, '🎁 Подарок активирован! Ваш пароль для повторного входа: ' + pass, 0);
      };
      return;
    }
    var u = DB.u, CDB = window.SCHOOL_COURSES || {}, TDB = window.SCHOOL_TARIFFS || {};
    var c = CDB.hasOwnProperty(u.cid) ? CDB[u.cid] : CDB.manager;
    var tInfo = TDB.hasOwnProperty(u.cid) ? TDB[u.cid] : TDB.manager;
    if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите полный доступ к программе.'; idx = 0; step = 0; }
    u.lastIdx = idx; u.lastStep = step;
    var uIdx = DB.users.findIndex(function(x) { return x.email === u.email; });
    if (uIdx !== -1) DB.users.splice(uIdx, 1, u);
    save();

    var isEx = idx === c.lessons.length;
    var nav = c.lessons.map(function(l, i) {
      return '<a href="#m' + i + '" onclick="renderCab(' + i + ',\'\',0);return false;" class="mod-link ' + (idx === i ? 'on' : (!u.paid && i > 0 ? 'lock' : '')) + '"><span>' + l.t + '</span><span>' + (u.done.includes(i) ? '✅' : (u.paid || i === 0 ? '▶' : '🔒')) + '</span></a>';
    }).join('');

    var body = '';
    if (!isEx) {
      var L = c.lessons.at(idx);
      var steps = (L.steps && L.steps.length) ? L.steps : Array.of({ q: L.q, type: L.type, ph: L.ph, check: L.check, err: L.err });
      var st = steps.at(step) || steps.at(0);
      window._chkStep = function() {
        var val = document.getElementById('tAns').value.trim();
        if (st.check(val)) {
          if (step + 1 < steps.length) { renderCab(idx, '✅ Шаг ' + (step + 1) + ' выполнен верно! Переходим к следующему шагу.', step + 1); return; }
          if (!u.done.includes(idx)) u.done.push(idx);
          save();
          renderCab(idx + 1 < c.lessons.length ? idx + 1 : c.lessons.length, '✅ Модуль полностью сдан! Прогресс сохранен.', 0);
        } else renderCab(idx, '❌ Проверка: ' + st.err, step);
      };
      body = '<h3>' + L.t + '</h3><div class="wb-screen">' + L.theory + '</div><div style="background:#eff6ff;padding:10px 14px;border-radius:10px;font-size:13px;font-weight:700;color:#1e3a8a;margin-bottom:10px;">Практикум: Шаг ' + (step + 1) + ' из ' + steps.length + '</div><p style="font-weight:700;margin-bottom:8px;">' + st.q + '</p><input id="tAns" type="' + (st.type === 'num' ? 'number' : 'text') + '" placeholder="' + st.ph + '"><button type="button" onclick="window._chkStep()" class="btn b-teal">Проверить решение 24/7</button>' + (u.paid && window.SCHOOL_DOCS_PACK ? window.SCHOOL_DOCS_PACK : '');
    } else {
      var qs = window.SCHOOL_EXAM || Array.of();
      body = '<h3>Итоговая аттестация: «' + (u.plan || tInfo.title) + '»</h3><p style="font-size:13px;color:#64748b;margin-bottom:14px;">Ответьте минимум на 5 из 6 вопросов для выпуска сертификата РФ:</p>' + qs.map(function(q, qi) {
        return '<div style="margin-bottom:14px;padding:14px;background:#f8fafc;border-radius:10px;"><p style="font-weight:700;margin-bottom:8px;">' + q.q + '</p>' + q.opts.map(function(o, oi) {
          return '<label style="display:flex;gap:8px;font-weight:400;font-size:13px;margin:5px 0;cursor:pointer;"><input type="radio" name="eq' + qi + '" value="' + oi + '" style="width:auto;">' + o + '</label>';
        }).join('') + '</div>';
      }).join('') + '<button type="button" onclick="finishExam()" class="btn b-gold full">Завершить курс и получить сертификат</button>';
    }

    var prog = Math.min(100, Math.round((u.done.length / c.lessons.length) * 100));
    var demoBar = !u.paid ? '<div style="background:#eff6ff;padding:14px 18px;border-radius:12px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;"><span style="font-size:13px;color:#1e3a8a;font-weight:700;">Вы в демо-режиме (открыт Модуль 1). Переключить курс:</span><div style="display:flex;gap:8px;flex-wrap:wrap;"><button type="button" onclick="enterDemo(\'manager\')" class="btn btn-sm b-blue">Менеджер</button><button type="button" onclick="enterDemo(\'design\')" class="btn btn-sm b-blue">Дизайн</button><button type="button" onclick="enterDemo(\'analyst\')" class="btn btn-sm b-blue">Аналитика</button><button type="button" onclick="enterDemo(\'seller\')" class="btn btn-sm b-blue">Селлер</button></div></div>' : '';
    var certHtml = u.cert ? '<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат РФ: № ' + u.cert + '</h3><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ОНЛАЙН-ШКОЛА РФ</span><span>Рег. № <strong>' + u.cert + '</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">' + u.fio.toUpperCase() + '</div><p>Успешно завершил(а) программу <strong>«' + (u.plan || tInfo.title) + '»</strong></p><div class="cert-bot"><div>Дата: <strong>' + DT + '</strong></div><div class="seal">ТОРГПУЛЬС<br>ОФИЦИАЛЬНО<br>РФ • ' + YR + '</div></div></div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать сертификат А4</button></div>' : '';

    root.innerHTML = '<div style="background:#070b14;color:#fff;padding:24px;border-radius:16px;margin-bottom:22px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><h2 style="color:#fff;">Ученик: ' + u.fio + '</h2><p style="color:#93c5fd;margin:0;">Программа: ' + (u.plan || tInfo.title) + ' • Пройдено: ' + prog + '%</p></div><button type="button" onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button></div>' + demoBar + (msg ? '<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border-radius:10px;margin-bottom:18px;font-weight:600;">' + msg + '</div>' : '') + certHtml + '<div class="cab-grid"><div><div class="box"><h3 style="margin-bottom:12px;">Программа модулей</h3>' + nav + '<a href="#ex" onclick="renderCab(' + c.lessons.length + ',\'\',0);return false;" class="mod-link ' + (isEx ? 'on' : (!u.paid ? 'lock' : '')) + '"><span>🎓 Итоговый экзамен</span><span>' + (u.cert ? '✅' : (u.paid ? '▶' : '🔒')) + '</span></a></div><div class="box"><h4>📚 База знаний методиста 24/7</h4><input id="aiQ" placeholder="Например: LSI, FBO, ДРР..."><button type="button" onclick="document.getElementById(\'aiOut\').innerHTML=window.askMethodist(document.getElementById(\'aiQ\').value)" class="btn btn-sm b-teal full">Найти ответ в базе</button><div id="aiOut" style="font-size:12px;margin-top:10px;color:#1e293b;"></div></div></div><div class="box sec-lesson"><div class="wm-overlay">ЗАЩИТА АВТОРСТВА • ' + u.email + '</div>' + body + '</div></div>';
  };

  window.finishExam = function() {
    var CDB = window.SCHOOL_COURSES || {}, TDB = window.SCHOOL_TARIFFS || {};
    var c = CDB.hasOwnProperty(DB.u.cid) ? CDB[DB.u.cid] : CDB.manager;
    var tInfo = TDB.hasOwnProperty(DB.u.cid) ? TDB[DB.u.cid] : TDB.manager;
    if (DB.u.done.length < c.lessons.length) return renderCab(c.lessons.length, '🔒 Сначала выполните практику во всех модулях курса!');
    var ok = 0;
    (window.SCHOOL_EXAM || Array.of()).forEach(function(q, qi) { var s = document.querySelector('input[name="eq' + qi + '"]:checked'); if (s && Number(s.value) === q.ans) ok++; });
    if (ok < 5) return renderCab(c.lessons.length, '❌ Верных ответов: ' + ok + ' из 6. Нужно минимум 5 из 6.');
    if (!DB.u.cert) {
      var id = 'TP-' + YR + '-' + Math.floor(10000 + Math.random() * 89999) + '-RF';
      DB.u.cert = id;
      DB.reg.unshift({ cert: id, fio: DB.u.fio, course: DB.u.plan || tInfo.title, dt: DT });
      save();
    }
    renderCab(c.lessons.length, '🎉 Поздравляем! Экзамен сдан (' + ok + ' из 6). Сертификат № ' + DB.u.cert + ' внесен в реестр РФ.');
  };

  renderCab(DB.u ? (DB.u.lastIdx || 0) : 0, '', DB.u ? (DB.u.lastStep || 0) : 0);
})();
