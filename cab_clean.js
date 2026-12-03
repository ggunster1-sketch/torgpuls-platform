(function() {
  var YR = new Date().getFullYear(), DT = new Date().toLocaleDateString('ru-RU');
  var DB = JSON.parse(localStorage.getItem('tp_school_db') || 'null') || { u: null, users: Array.of(), reg: Array.of() };
  function save() { localStorage.setItem('tp_school_db', JSON.stringify(DB)); }
  var app = document.getElementById('cabApp');
  var q = new URLSearchParams(location.search);

  if (q.get('out') === '1') { DB.u = null; save(); }
  if (q.get('demo')) {
    DB.u = { fio: 'Гость (Демо-режим)', email: 'demo@torgpuls.ru', cid: q.get('demo'), paid: false, done: Array.of(), cert: '' };
    save();
  }

  if (!DB.u) {
    app.innerHTML = '<div style="max-width:480px;margin:0 auto;" class="box"><h2>Вход в учебный кабинет</h2><label>Email:</label><input id="lM" type="email" placeholder="Ваш Email"><label>Пароль:</label><input id="lP" type="password" placeholder="Пароль (TP-XXXXXX)"><button type="button" id="bIn" class="btn b-blue full" style="margin-bottom:14px;">Войти в кабинет</button><p style="font-size:12px;color:#64748b;margin-bottom:8px;">Бесплатный 1-й модуль любого курса:</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><a href="cabinet.html?demo=manager" class="btn btn-sm b-teal">Демо: Менеджер (10 мод.)</a><a href="cabinet.html?demo=design" class="btn btn-sm b-teal">Демо: Дизайн (6 мод.)</a><a href="cabinet.html?demo=analyst" class="btn btn-sm b-teal">Демо: Аналитика (8 мод.)</a><a href="cabinet.html?demo=seller" class="btn btn-sm b-teal">Демо: Селлер (12 мод.)</a></div></div>';
    document.getElementById('bIn').onclick = function() {
      var m = document.getElementById('lM').value.trim().toLowerCase(), p = document.getElementById('lP').value.trim();
      var f = DB.users.find(function(x) { return x.email === m && x.pass === p; });
      if (!f) return alert('Неверный Email или пароль.');
      DB.u = f; save(); location.href = 'cabinet.html';
    };
    return;
  }

  var u = DB.u;
  if (!u.done) u.done = Array.of();
  var CDB = window.SCHOOL_COURSES || {};
  var TDB = window.SCHOOL_TARIFFS || {};
  var cur = Reflect.get(CDB, u.cid) || CDB.manager;
  var tInfo = Reflect.get(TDB, u.cid) || TDB.manager;

  if (!cur || !cur.lessons) {
    app.innerHTML = '<div class="box"><h3>Ошибка загрузки базы уроков</h3><p>Проверьте наличие файла school_courses.js в корне сайта.</p></div>';
    return;
  }

  var idx = Number(q.get('m') || 0);
  var step = Number(q.get('s') || 0);
  var msg = '';
  if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите полный доступ к программе.'; idx = 0; step = 0; }

  var isEx = idx >= cur.lessons.length;
  var menu = cur.lessons.map(function(item, i) {
    return '<a href="cabinet.html?m=' + i + '" class="mod-link' + (idx === i ? ' on' : (!u.paid && i > 0 ? ' lock' : '')) + '"><span>' + item.t + '</span><span>' + (u.done.includes(i) ? '✅' : (u.paid || i === 0 ? '▶' : '🔒')) + '</span></a>';
  }).join('');

  var body = '';
  if (!isEx) {
    var L = cur.lessons.at(idx) || cur.lessons.at(0);
    var steps = (L.steps && L.steps.length) ? L.steps : Array.of({ q: L.q, type: L.type, ph: L.ph, check: L.check, err: L.err });
    var st = steps.at(step) || steps.at(0);
    body = '<h3>' + L.t + '</h3><div class="wb-screen">' + L.theory + '</div><div style="background:#eff6ff;padding:10px 14px;border-radius:10px;font-size:13px;font-weight:700;color:#1e3a8a;margin-bottom:10px;">Практикум: Шаг ' + (step + 1) + ' из ' + steps.length + '</div><p style="font-weight:700;margin-bottom:8px;">' + st.q + '</p><input id="tAns" placeholder="' + (st.ph || 'Введите ответ') + '"><button type="button" id="bChk" class="btn b-teal">Проверить решение 24/7</button><p id="resTxt" style="margin-top:10px;font-weight:700;"></p>' + (u.paid && window.SCHOOL_DOCS_PACK ? window.SCHOOL_DOCS_PACK : '');
  } else {
    var qs = window.SCHOOL_EXAM || Array.of();
    body = '<h3>Итоговая аттестация: «' + (u.plan || tInfo.title) + '»</h3><p style="font-size:13px;color:#64748b;margin-bottom:14px;">Ответьте минимум на 5 из 6 вопросов для выпуска сертификата РФ:</p>' + qs.map(function(item, qi) {
      return '<div style="margin-bottom:14px;padding:14px;background:#f8fafc;border-radius:10px;"><p style="font-weight:700;margin-bottom:8px;">' + item.q + '</p>' + item.opts.map(function(o, oi) {
        return '<label style="display:flex;gap:8px;font-weight:400;font-size:13px;margin:5px 0;cursor:pointer;"><input type="radio" name="eq' + qi + '" value="' + oi + '" style="width:auto;">' + o + '</label>';
      }).join('') + '</div>';
    }).join('') + '<button type="button" id="bExam" class="btn b-gold full">Завершить курс и получить сертификат</button><p id="exTxt" style="margin-top:10px;font-weight:700;"></p>';
  }

  var prog = Math.min(100, Math.round((u.done.length / cur.lessons.length) * 100));
  var certHtml = u.cert ? '<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат РФ: № ' + u.cert + '</h3><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • РЕЕСТР РФ</span><span>№ <strong>' + u.cert + '</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">' + u.fio.toUpperCase() + '</div><p>Успешно завершил(а) программу <strong>«' + (u.plan || tInfo.title) + '»</strong></p><div class="cert-bot"><div>Дата: <strong>' + DT + '</strong></div><div class="seal">ТОРГПУЛЬС<br>РФ • ' + YR + '</div></div></div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать</button></div>' : '';

  app.innerHTML = '<div style="background:#0f172a;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><h2 style="color:#fff;">Ученик: ' + u.fio + '</h2><p style="color:#93c5fd;margin:0;">Программа: ' + (u.plan || tInfo.title) + ' • Прогресс: ' + prog + '% (' + u.done.length + ' из ' + cur.lessons.length + ')</p></div><a href="cabinet.html?out=1" class="btn btn-sm b-dark">Выйти</a></div>' + (msg ? '<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border-radius:10px;margin-bottom:16px;font-weight:600;">' + msg + '</div>' : '') + certHtml + '<div class="cab-grid"><div><div class="box"><h3>Программа (' + cur.lessons.length + ' модулей)</h3>' + menu + '<a href="cabinet.html?m=' + cur.lessons.length + '" class="mod-link' + (isEx ? ' on' : (!u.paid ? ' lock' : '')) + '"><span>🎓 Итоговый экзамен</span><span>' + (u.cert ? '✅' : (u.paid ? '▶' : '🔒')) + '</span></a></div><div class="box"><h4>📚 База знаний методиста 24/7</h4><input id="aiQ" placeholder="Например: LSI, FBO, ДРР..."><button type="button" id="bAi" class="btn btn-sm b-teal full">Найти ответ в базе</button><div id="aiOut" style="font-size:12px;margin-top:10px;color:#1e293b;"></div></div></div><div class="box sec-lesson"><div class="wm-overlay">ЗАЩИТА АВТОРСТВА • ' + u.email + '</div>' + body + '</div></div>';

  if (document.getElementById('bAi')) {
    document.getElementById('bAi').onclick = function() {
      var val = document.getElementById('aiQ').value;
      document.getElementById('aiOut').innerHTML = window.askMethodist ? window.askMethodist(val) : 'База подключена.';
    };
  }

  if (document.getElementById('bChk')) {
    document.getElementById('bChk').onclick = function() {
      var L = cur.lessons.at(idx);
      var steps = (L.steps && L.steps.length) ? L.steps : Array.of({ q: L.q, type: L.type, ph: L.ph, check: L.check, err: L.err });
      var st = steps.at(step) || steps.at(0);
      var val = document.getElementById('tAns').value.trim();
      var rt = document.getElementById('resTxt');
      if (!st.check(val)) { rt.style.color = '#dc2626'; rt.textContent = '❌ Проверка: ' + st.err; return; }
      if (step + 1 < steps.length) { location.href = 'cabinet.html?m=' + idx + '&s=' + (step + 1); return; }
      if (!u.done.includes(idx)) u.done.push(idx);
      save();
      if (u.paid && idx + 1 < cur.lessons.length) { location.href = 'cabinet.html?m=' + (idx + 1); return; }
      if (u.paid) { location.href = 'cabinet.html?m=' + cur.lessons.length; return; }
      rt.style.color = '#0f766e';
      rt.textContent = '✅ Модуль выполнен верно! Полный доступ ко всем ' + cur.lessons.length + ' модулям откроется после оплаты курса.';
    };
  }

  if (document.getElementById('bExam')) {
    document.getElementById('bExam').onclick = function() {
      var et = document.getElementById('exTxt');
      if (u.done.length < cur.lessons.length) { et.style.color = '#dc2626'; et.textContent = '🔒 Сначала пройдите все ' + cur.lessons.length + ' модулей программы!'; return; }
      var ok = 0;
      (window.SCHOOL_EXAM || Array.of()).forEach(function(item, qi) {
        var s = document.querySelector('input[name="eq' + qi + '"]:checked');
        if (s && Number(s.value) === item.ans) ok++;
      });
      if (ok < 5) { et.style.color = '#dc2626'; et.textContent = '❌ Верных ответов: ' + ok + ' из 6. Нужно минимум 5 из 6.'; return; }
      if (!u.cert) {
        u.cert = 'TP-' + YR + '-' + Math.floor(10000 + Math.random() * 89999) + '-RF';
        DB.reg.unshift({ cert: u.cert, fio: u.fio, course: u.plan || tInfo.title, dt: DT });
        save();
      }
      location.href = 'cabinet.html?m=' + cur.lessons.length;
    };
  }
})();
