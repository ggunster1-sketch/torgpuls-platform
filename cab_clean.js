(function() {
  var YR = new Date().getFullYear(), DT = new Date().toLocaleDateString('ru-RU');
  var DB = JSON.parse(localStorage.getItem('tp_school_db') || 'null') || { u: null, users: Array.of(), reg: Array.of() };
  function save() { localStorage.setItem('tp_school_db', JSON.stringify(DB)); }
  var app = document.getElementById('cabApp');

  var C = {
    manager: {
      title: 'Менеджер маркетплейсов: Ozon + Wildberries',
      lessons: Array.of(
        { t: '1. Логистика FBO и FBS: выход в ТОП', info: 'FBO — поставка на склад площадки (+30% к выдаче за быструю доставку). FBS — отгрузка со своего склада.', q: 'Какая модель даёт приоритет в поиске (FBO или FBS)?', ans: 'fbo' },
        { t: '2. Юнит-экономика и налог УСН 6%', info: 'Чистая прибыль = Цена − Себестоимость − Комиссия − Логистика − Налог 6% − Реклама.', q: 'Цена 1500 ₽, расходы 1000 ₽. Чему равна чистая прибыль?', ans: '500' },
        { t: '3. SEO-оптимизация и реклама АРК (ДРР <= 10%)', info: 'ДРР = Расход на рекламу / Выручка × 100%. Целевой показатель — до 10%.', q: 'Реклама 2000 ₽, выручка 25000 ₽. Чему равен ДРР в %?', ans: '8' }
      )
    },
    design: {
      title: 'Инфографика и дизайн карточек 3:4',
      lessons: Array.of(
        { t: '1. Стандарты 900×1200 px и красные зоны 160 px', info: 'Макет создаётся в формате 3:4 (900×1200 px). Нижние 160 px закрываются плашками цены.', q: 'Сколько пикселей снизу закрывают системные плашки?', ans: '160' },
        { t: '2. Фотоворонка 1–7 слайдов и типографика', info: '1 слайд — главный оффер; 2–3 — выгоды; 4–5 — размеры; 6–7 — гарантия.', q: 'Сколько слайдов входит в полную фотоворонку?', ans: '7' }
      )
    },
    analyst: {
      title: 'Аналитика маркетплейсов и управление ДРР',
      lessons: Array.of(
        { t: '1. Воронка продаж и расчёт CTR', info: 'CTR = Клики / Показы × 100%. При CTR ниже 3% меняем главное фото.', q: '8000 показов и 320 кликов. Чему равен CTR в %?', ans: '4' },
        { t: '2. Матрица ABC/XYZ и защита от неликвида', info: 'Группа A приносит 80% выручки — её остатки контролируются ежедневно.', q: 'Какая группа (A, B или C) приносит 80% выручки?', ans: 'a' }
      )
    },
    seller: {
      title: 'Селлер с нуля: запуск собственного магазина',
      lessons: Array.of(
        { t: '1. ИП на УСН 6% и маркировка «Честный знак»', info: 'Для запуска магазина регистрируется ИП на УСН 6%. На маркированный товар передаётся УПД через ЭДО.', q: 'Какой документ (3 буквы) передаётся в ЭДО?', ans: 'упд' },
        { t: '2. Отбор ниши и первая поставка FBO', info: 'Выбираем нишу с маржинальностью от 25% и запускаем первую поставку на FBO.', q: 'Какая минимальная маржинальность (%) нужна для запуска?', ans: '25' }
      )
    }
  };

  function getCourse(k) { return Reflect.get(C, k) || C.manager; }

  function render(idx, msg) {
    idx = idx || 0;
    if (!DB.u) {
      app.innerHTML = '<div style="max-width:480px;margin:0 auto;" class="box"><h2>Вход в учебный кабинет</h2><label>Email:</label><input id="lM" type="email" placeholder="Ваш Email"><label>Пароль:</label><input id="lP" type="password" placeholder="Пароль (TP-XXXXXX)"><button type="button" id="bIn" class="btn b-blue full" style="margin-bottom:14px;">Войти в кабинет</button><p style="font-size:12px;color:#64748b;margin-bottom:8px;">Бесплатный 1-й модуль любого курса:</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" data-c="manager" class="btn btn-sm b-teal">Демо: Менеджер</button><button type="button" data-c="design" class="btn btn-sm b-teal">Демо: Дизайн</button><button type="button" data-c="analyst" class="btn btn-sm b-teal">Демо: Аналитика</button><button type="button" data-c="seller" class="btn btn-sm b-teal">Демо: Селлер</button></div></div>';
      document.getElementById('bIn').onclick = function() {
        var m = document.getElementById('lM').value.trim().toLowerCase(), p = document.getElementById('lP').value.trim();
        var f = DB.users.find(function(x) { return x.email === m && x.pass === p; });
        if (!f) return alert('Неверный Email или пароль.');
        DB.u = f; save(); render(0, '');
      };
      app.querySelectorAll('button[data-c]').forEach(function(b) {
        b.onclick = function() {
          DB.u = { fio: 'Гость (Демо)', email: 'demo@torgpuls.ru', cid: b.getAttribute('data-c'), paid: false, done: Array.of(), cert: '' };
          save(); render(0, '');
        };
      });
      return;
    }

    var u = DB.u;
    if (!u.done) u.done = Array.of();
    var cur = getCourse(u.cid);
    if (idx > 0 && !u.paid) { msg = '🔒 Модуль закрыт в демо-режиме. Оформите полный доступ.'; idx = 0; }
    var L = cur.lessons.at(idx) || cur.lessons.at(0);

    var menu = cur.lessons.map(function(item, i) {
      return '<a href="#m' + i + '" data-m="' + i + '" class="mod-link' + (idx === i ? ' on' : '') + '"><span>' + item.t + '</span><span>' + (u.done.includes(i) ? '✅' : (u.paid || i === 0 ? '▶' : '🔒')) + '</span></a>';
    }).join('');

    var certHtml = u.cert ? '<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат РФ: № ' + u.cert + '</h3><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • РЕЕСТР РФ</span><span>№ <strong>' + u.cert + '</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">' + u.fio.toUpperCase() + '</div><p>Успешно завершил(а) программу <strong>«' + (u.plan || cur.title) + '»</strong></p><div class="cert-bot"><div>Дата: <strong>' + DT + '</strong></div><div class="seal">ТОРГПУЛЬС<br>РФ • ' + YR + '</div></div></div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать</button></div>' : '';

    app.innerHTML = '<div style="background:#0f172a;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><h2 style="color:#fff;">Ученик: ' + u.fio + '</h2><p style="color:#93c5fd;margin:0;">Программа: ' + (u.plan || cur.title) + '</p></div><button type="button" id="bOut" class="btn btn-sm b-dark">Выйти</button></div>' + (msg ? '<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border-radius:10px;margin-bottom:16px;font-weight:600;">' + msg + '</div>' : '') + certHtml + '<div class="cab-grid"><div class="box"><h3>Модули курса</h3>' + menu + '</div><div class="box"><h3>' + L.t + '</h3><div class="wb-screen"><p>' + L.info + '</p></div><p style="font-weight:700;margin-bottom:8px;">Задание: ' + L.q + '</p><input id="tAns" placeholder="Введите ваш ответ"><button type="button" id="bChk" class="btn b-teal">Проверить решение 24/7</button></div></div>';

    document.getElementById('bOut').onclick = function() { DB.u = null; save(); render(0, ''); };
    app.querySelectorAll('a[data-m]').forEach(function(a) {
      a.onclick = function(e) { e.preventDefault(); render(Number(a.getAttribute('data-m')), ''); };
    });
    document.getElementById('bChk').onclick = function() {
      var v = document.getElementById('tAns').value.trim().toLowerCase();
      if (!v.includes(L.ans)) return render(idx, '❌ Проверьте ответ и попробуйте ещё раз.');
      if (!u.done.includes(idx)) u.done.push(idx);
      if (u.paid && u.done.length >= cur.lessons.length && !u.cert) {
        u.cert = 'TP-' + YR + '-' + Math.floor(10000 + Math.random() * 89999) + '-RF';
        DB.reg.unshift({ cert: u.cert, fio: u.fio, course: u.plan || cur.title, dt: DT });
      }
      save();
      var next = idx + 1 < cur.lessons.length ? idx + 1 : idx;
      render(next, u.cert ? '🎉 Поздравляем! Все модули пройдены, выпущен сертификат № ' + u.cert : '✅ Модуль сдан! Открыт следующий модуль.');
    };
  }

  render(0, '');
})();
