<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Учебный кабинет — ТОРГПУЛЬС</title>
  <link rel="stylesheet" href="style.css?v=4">
</head>
<body>
  <header class="top">
    <div class="w top-in">
      <a href="index.html" class="logo">ТОРГ<span>ПУЛЬС</span></a>
      <nav class="nav">
        <a href="index.html">Главная</a>
        <a href="programs.html">Программы и тарифы</a>
        <a href="registry.html">Реестр сертификатов</a>
      </nav>
    </div>
  </header>
  <main class="sec">
    <div id="cabRoot" class="w"></div>
  </main>
  <footer class="foot"><div class="w foot-grid">
    <div><strong style="color:#fff;">ТОРГПУЛЬС</strong><p>Онлайн-школа профессий для маркетплейсов.</p></div>
    <div><p><a href="oferta.html">Публичная оферта</a> • <a href="privacy.html">Политика 152-ФЗ</a></p></div>
    <div><p>Поддержка: support@torgpuls.ru</p></div>
  </div></footer>
  <script>
  (function() {
    var YR = new Date().getFullYear(), DT = new Date().toLocaleDateString('ru-RU');
    var DB = JSON.parse(localStorage.getItem('tp_school_db') || 'null') || { u: null, users: Array.of(), reg: Array.of(), gifts: Array.of() };
    function save() { localStorage.setItem('tp_school_db', JSON.stringify(DB)); }
    var root = document.getElementById('cabRoot');
    var DATA = {
      design: { t: 'Инфографика и дизайн карточек 3:4', m1: 'Модуль 1. Стандарты Ozon/WB 3:4 и красные зоны 160 px', info: 'Формат обложки — 900×1200 px. Нижние 160 px закрываются системными плашками цены и доставки — размещать там текст нельзя.', q: 'Сколько пикселей снизу закрывают системные плашки WB и Ozon?', ans: '160' },
      manager: { t: 'Менеджер маркетплейсов: Ozon + Wildberries', m1: 'Модуль 1. Архитектура кабинетов и схемы FBO / FBS', info: 'FBO — хранение и быстрая доставка со склада маркетплейса (+30% к выдаче). FBS — отгрузка со своего склада за 24–48 часов.', q: 'Какая модель доставки дает максимальный приоритет в поиске (FBO или FBS)?', ans: 'fbo' },
      analyst: { t: 'Аналитика маркетплейсов и управление ДРР', m1: 'Модуль 1. Воронка продаж: Показы → CTR → Корзина → Выкуп', info: 'CTR = Клики / Показы × 100%. Если CTR высокий, а добавлений в корзину мало — проблема внутри карточки (цена, отзывы, слайды).', q: '8 000 показов и 320 кликов. Чему равен CTR обложки в %?', ans: '4' },
      seller: { t: 'Селлер с нуля: запуск собственного магазина', m1: 'Модуль 1. Регистрация ИП, налог УСН и маркировка «Честный знак»', info: 'Для перепродажи товаров регистрируется ИП на УСН 6%. На одежду и обувь обязательна маркировка «Честный знак» с передачей УПД в ЭДО.', q: 'Какой документ (3 буквы) передается через ЭДО при маркировке?', ans: 'упд' }
    };
    function getCourse(k) { return k === 'design' ? DATA.design : (k === 'analyst' ? DATA.analyst : (k === 'seller' ? DATA.seller : DATA.manager)); }
    window.enterDemo = function(cid) {
      DB.u = { fio: 'Гость (Демо-доступ)', email: 'demo@torgpuls.ru', pass: '', cid: cid || 'manager', paid: false, cert: '' };
      save(); renderCab();
    };
    window.renderCab = function(msg) {
      if (!DB.u) {
        root.innerHTML = '<div style="max-width:480px;margin:0 auto;" class="box"><h2>Вход в учебный кабинет</h2><p style="font-size:13px;color:#64748b;">Введите Email и пароль из письма от школы «ТОРГПУЛЬС»:</p><label>Email:</label><input id="lMail" type="email" placeholder="Ваш Email"><label>Пароль:</label><input id="lPass" type="password" placeholder="Пароль (TP-XXXXXX)"><button type="button" id="btnLog" class="btn b-blue full" style="margin-bottom:14px;">Войти в кабинет</button><p style="font-size:12px;color:#64748b;margin-bottom:8px;">Бесплатный 1-й модуль любого курса до оплаты:</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" onclick="enterDemo(\'manager\')" class="btn btn-sm b-teal">Демо: Менеджер</button><button type="button" onclick="enterDemo(\'design\')" class="btn btn-sm b-teal">Демо: Дизайн</button><button type="button" onclick="enterDemo(\'analyst\')" class="btn btn-sm b-teal">Демо: Аналитика</button><button type="button" onclick="enterDemo(\'seller\')" class="btn btn-sm b-teal">Демо: Селлер</button></div></div>';
        document.getElementById('btnLog').onclick = function() {
          var m = document.getElementById('lMail').value.trim().toLowerCase(), p = document.getElementById('lPass').value.trim();
          var f = DB.users.find(function(x) { return x.email === m && x.pass === p; });
          if (!f) return alert('Неверный Email или пароль. Откройте бесплатный демо-урок или проверьте письмо.');
          DB.u = f; save(); renderCab();
        };
        return;
      }
      var u = DB.u, c = getCourse(u.cid);
      var certHtml = u.cert ? '<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Ваш официальный сертификат РФ: № ' + u.cert + '</h3><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • РЕЕСТР РФ</span><span>№ <strong>' + u.cert + '</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">' + u.fio.toUpperCase() + '</div><p>Успешно завершил(а) программу <strong>«' + (u.plan || c.t) + '»</strong></p><div class="cert-bot"><div>Дата: <strong>' + DT + '</strong></div><div class="seal">ТОРГПУЛЬС<br>РФ • ' + YR + '</div></div></div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF / Распечатать</button></div>' : '';
      root.innerHTML = '<div style="background:#070b14;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><h2 style="color:#fff;">Ученик: ' + u.fio + '</h2><p style="color:#93c5fd;margin:0;">Программа: ' + (u.plan || c.t) + '</p></div><button type="button" onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button></div>' + (msg ? '<div style="padding:14px;background:#eff6ff;color:#1e3a8a;border-radius:10px;margin-bottom:16px;font-weight:600;">' + msg + '</div>' : '') + certHtml + '<div class="box"><h3>' + c.m1 + '</h3><div class="wb-screen"><p>' + c.info + '</p></div><p style="font-weight:700;margin-bottom:8px;">Практическое задание: ' + c.q + '</p><input id="tAns" placeholder="Введите ваш ответ"><button type="button" id="btnTask" class="btn b-teal">Проверить решение 24/7</button></div>';
      document.getElementById('btnTask').onclick = function() {
        var v = document.getElementById('tAns').value.trim().toLowerCase();
        if (!v.includes(c.ans)) return renderCab('❌ Проверьте расчет или термин и попробуйте снова.');
        if (!u.paid) return renderCab('✅ Задание выполнено верно! Полный доступ ко всем модулям и экзамену откроется после оплаты курса.');
        if (!u.cert) {
          u.cert = 'TP-' + YR + '-' + Math.floor(10000 + Math.random() * 89999) + '-RF';
          DB.reg.unshift({ cert: u.cert, fio: u.fio, course: u.plan || c.t, dt: DT });
          save();
        }
        renderCab('🎉 Поздравляем! Аттестация пройдена, сертификат № ' + u.cert + ' внесен в реестр РФ.');
      };
    };
    renderCab();
  })();
  </script>
</body>
</html>
