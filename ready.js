(function() {
  var YR = new Date().getFullYear(), DT = new Date().toLocaleDateString('ru-RU'), admOk = false, curCid = 'manager';
  var T = {
    design: { t: 'Инфографика и дизайн карточек 3:4', d: '2 недели • 6 модулей', p: 14900, o: 24900, m: 1242, desc: 'Создание продающих карточек 3:4 в Figma с нуля: красные зоны 160 px, типографика, ретушь и портфолио.', q: 'Какая ширина обложки 3:4 в пикселях (напишите 900)?', a: '900' },
    manager: { t: 'Менеджер маркетплейсов: Ozon + Wildberries', d: '4 недели • 10 модулей', p: 29900, o: 52000, m: 2492, hit: true, desc: 'Ведение кабинетов Ozon и WB с нуля: логистика FBO/FBS, юнит-экономика, SEO/LSI, реклама АРК и выход в ТОП-10.', q: 'Какая модель логистики дает приоритет в поиске (FBO или FBS)?', a: 'fbo' },
    analyst: { t: 'Аналитика маркетплейсов и управление ДРР', d: '3 недели • 8 модулей', p: 24900, o: 42000, m: 2075, desc: 'Финансовая и рекламная аналитика: воронка CTR, удержание ДРР <= 10%, ABC/XYZ-анализ и защита от неликвида.', q: '8 000 показов и 320 кликов. Чему равен CTR в % (введите число)?', a: '4' },
    seller: { t: 'Селлер с нуля: запуск собственного магазина', d: '6 недель • 12 модулей', p: 49900, o: 84000, m: 4158, desc: 'Запуск своего магазина: ИП на УСН, отбор ниши без монополии, Честный знак, ЭДО/УПД и вывод новинки в ТОП-10.', q: 'Какой документ (3 буквы) передается в ЭДО при маркировке?', a: 'упд' },
    mentoring: { t: 'Персональное наставничество до результата (VIP)', p: 79000, o: 115000, m: 6583 },
    b2b5: { t: 'Корпоративный доступ B2B: Команда до 5 чел.', p: 69000, o: 95000, m: 5750 },
    b2b15: { t: 'Корпоративный доступ B2B: Отдел до 15 чел.', p: 149000, o: 210000, m: 12417 }
  };

  var DB = JSON.parse(localStorage.getItem('tp_ready_v1') || 'null') || {
    u: null,
    users: Array.of(),
    reg: Array.of({ cert: 'TP-2026-8K4M9-W7', fio: 'Верещагина Ксения Руслановна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' }),
    gifts: Array.of()
  };
  function save() { localStorage.setItem('tp_ready_v1', JSON.stringify(DB)); }
  function box(id) {
    var e = document.getElementById('p-' + id);
    if (!e) {
      e = document.createElement('div');
      e.id = 'p-' + id;
      e.className = 'page';
      document.body.insertBefore(e, document.querySelector('footer'));
    }
    return e;
  }

  window.go = function(id) {
    document.querySelectorAll('.page').forEach(function(p) { p.style.display = 'none'; p.classList.remove('active'); });
    var e = box(id);
    e.style.display = 'block';
    e.classList.add('active');
    window.scrollTo(0, 0);
    if (id === 'cab') renderCab();
    if (id === 'adm') renderAdm();
  };

  window.calcIncome = function() {
    var c = document.getElementById('calcRes');
    if (!c) return;
    var r = document.getElementById('calcRole').value, l = document.getElementById('calcLoad').value;
    var x = r === 'design' ? T.design : (r === 'analyst' ? T.analyst : (r === 'seller' ? T.seller : T.manager));
    var inc = r === 'design' ? (l === '1' ? '35 000 – 50 000 ₽/мес.' : '70 000 – 110 000 ₽/мес.')
      : r === 'analyst' ? (l === '1' ? '50 000 – 75 000 ₽/мес.' : '100 000 – 160 000 ₽/мес.')
      : r === 'seller' ? (l === '1' ? 'от 120 000 ₽ прибыли' : 'от 250 000 ₽ прибыли')
      : (l === '1' ? '45 000 – 65 000 ₽/мес.' : '90 000 – 140 000 ₽/мес.');
    c.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><span style="font-size:12px;font-weight:700;color:#1d4ed8;">РЕКОМЕНДУЕМАЯ ПРОГРАММА:</span><h3 style="margin:4px 0;">' + x.t + '</h3><p style="margin:0;">Прогноз дохода: <strong style="color:#0f766e;">' + inc + '</strong> • Стоимость: <strong>' + x.p.toLocaleString('ru-RU') + ' ₽</strong></p></div><button type="button" onclick="openBuy(\'' + r + '\')" class="btn b-blue">Начать обучение</button></div>';
  };

  window.checkCert = function() {
    var v = document.getElementById('vIn').value.trim().toUpperCase();
    if (!v) return alert('Введите номер сертификата.');
    var f = DB.reg.find(function(i) { return i.cert === v; });
    document.getElementById('vOut').innerHTML = f
      ? '<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Подлинный сертификат РФ!</strong> Выпускник: ' + f.fio + ' • Курс: «' + f.course + '» (' + f.dt + ')</p>'
      : '<p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Документ № ' + v + ' в реестре РФ не найден.</p>';
  };

  window.openBuy = function(cid) {
    curCid = cid || 'manager';
    var x = curCid === 'design' ? T.design : (curCid === 'analyst' ? T.analyst : (curCid === 'seller' ? T.seller : (curCid === 'mentoring' ? T.mentoring : (curCid === 'b2b5' ? T.b2b5 : (curCid === 'b2b15' ? T.b2b15 : T.manager)))));
    var b2b = curCid.indexOf('b2b') === 0 ? '<label>Масштаб команды:</label><select onchange="openBuy(this.value)"><option value="b2b5"' + (curCid === 'b2b5' ? ' selected' : '') + '>Команда до 5 чел. — 69 000 ₽</option><option value="b2b15"' + (curCid === 'b2b15' ? ' selected' : '') + '>Отдел до 15 чел. — 149 000 ₽</option></select>' : '';
    box('buy').innerHTML = '<div class="w" style="max-width:520px;padding:44px 20px;"><div class="box"><h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;">' + x.t + '</p><h3 style="font-size:24px;margin-bottom:14px;">К оплате: ' + x.p.toLocaleString('ru-RU') + ' ₽ <span style="font-size:13px;color:#0f766e;">(рассрочка 0% • чек 422-ФЗ)</span></h3>' + b2b + '<label>ФИО ученика или компания:</label><input id="bFio" placeholder="Введите ФИО или организацию"><label>Email (для чека, договора и пароля):</label><input id="bMail" type="email" placeholder="Введите действующий Email"><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin:10px 0;"><input type="checkbox" id="chkOf" style="width:auto;"><span>Принимаю <a href="oferta.html" target="_blank">Договор оферты</a> (70% ПО, 30% модули)</span></label><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin-bottom:14px;"><input type="checkbox" id="chkPd" style="width:auto;"><span>Даю <a href="consent.html" target="_blank">Согласие на обработку ПДн</a> по <a href="privacy.html" target="_blank">152-ФЗ</a></span></label><button type="button" onclick="payNow()" class="btn b-blue full">Оплатить и открыть кабинет</button></div></div>';
    go('buy');
  };

  window.payNow = function() {
    var f = document.getElementById('bFio').value.trim(), m = document.getElementById('bMail').value.trim().toLowerCase();
    if (!f || !m) return alert('Укажите ФИО и Email.');
    if (!document.getElementById('chkOf').checked || !document.getElementById('chkPd').checked) return alert('Примите Оферту и Согласие по 152-ФЗ.');
    var x = curCid === 'design' ? T.design : (curCid === 'analyst' ? T.analyst : (curCid === 'seller' ? T.seller : (curCid === 'mentoring' ? T.mentoring : (curCid === 'b2b5' ? T.b2b5 : (curCid === 'b2b15' ? T.b2b15 : T.manager)))));
    var base = (curCid === 'mentoring' || curCid.indexOf('b2b') === 0) ? 'seller' : curCid;
    var p = 'TP-' + Math.floor(100000 + Math.random() * 899999);
    DB.u = { fio: f, email: m, pass: p, cid: base, plan: x.t, paid: true, cert: '' };
    DB.users.unshift(DB.u);
    save();
    go('cab');
  };

  window.openGift = function() {
    box('buy').innerHTML = '<div class="w" style="max-width:520px;padding:44px 20px;"><div class="box"><span class="c-tag">100% оплата курса • Без доплат для получателя</span><h2>Подарочный сертификат А4</h2><label>Курс в подарок:</label><select id="gCourse"><option value="design">Инфографика 3:4 — 14 900 ₽</option><option value="analyst">Аналитика и ДРР — 24 900 ₽</option><option value="manager" selected>Менеджер Ozon + WB — 29 900 ₽</option><option value="seller">Селлер с нуля — 49 900 ₽</option><option value="mentoring">Наставничество VIP — 79 000 ₽</option></select><label>ФИО получателя:</label><input id="gTo" placeholder="Кому дарите обучение"><label>Ваш Email (для чека и бланка):</label><input id="gMail" type="email" placeholder="Ваш Email"><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin:10px 0 14px;"><input type="checkbox" id="gChk" style="width:auto;"><span>Принимаю <a href="oferta.html" target="_blank">Оферту</a> и <a href="privacy.html" target="_blank">Политику 152-ФЗ</a></span></label><button type="button" onclick="buyGiftNow()" class="btn b-gold full">Оформить подарочный сертификат</button></div></div>';
    go('buy');
  };

  window.buyGiftNow = function() {
    var cid = document.getElementById('gCourse').value, toFio = document.getElementById('gTo').value.trim(), mail = document.getElementById('gMail').value.trim().toLowerCase();
    if (!toFio || !mail || !document.getElementById('gChk').checked) return alert('Заполните все поля и примите Оферту.');
    var t = cid === 'design' ? T.design : (cid === 'analyst' ? T.analyst : (cid === 'seller' ? T.seller : (cid === 'mentoring' ? T.mentoring : T.manager)));
    var code = 'GIFT-' + Math.floor(100000 + Math.random() * 899999);
    DB.gifts.unshift({ code: code, cid: cid, toFio: toFio, mail: mail, used: false });
    save();
box('buy').innerHTML = '🎁 Подарочный сертификат оформлен (код: ' + code + ')ТОРГПУЛЬС • ПОДАРОЧНЫЙ СЕРТИФИКАТКод: ' + code + 'СЕРТИФИКАТ' + toFio.toUpperCase() + '100% доступ ко всем модулям программы «' + t.t + '»Активация в Личном кабинете по коду ' + code + 'Оплачено: ' + t.p.toLocaleString('ru-RU') + ' ₽ • ' + DT + 'ТОРГПУЛЬС
ПОДАРОК
РФ • ' + YR + 'Скачать PDF / Распечатать';
};
window.renderCab = function(msg) {
var b = box('cab');
if (!DB.u) {
b.innerHTML = 'Вход в учебный кабинетВаш Email:Пароль:Войти в кабинетБесплатный 1-й модуль любого курса:Демо: МенеджерДемо: ДизайнДемо: АналитикаДемо: Селлер';
return;
}
var u = DB.u, c = u.cid === 'design' ? T.design : (u.cid === 'analyst' ? T.analyst : (u.cid === 'seller' ? T.seller : T.manager));
var certHtml = u.cert ? '🎓 Ваш официальный сертификат РФ: № ' + u.cert + 'ТОРГПУЛЬС • РЕЕСТР РФ№ ' + u.cert + 'СЕРТИФИКАТ' + u.fio.toUpperCase() + 'Успешно завершил(а) программу «' + (u.plan || c.t) + '»Дата: ' + DT + 'ТОРГПУЛЬС
РФ • ' + YR + 'Скачать PDF / Распечатать' : '';
b.innerHTML = 'Ученик: ' + u.fio + 'Программа: ' + (u.plan || c.t) + 'Выйти' + (msg ? '' + msg + '' : '') + certHtml + 'Учебный практикум-тренажер' + c.desc + 'Контрольное задание: ' + c.q + 'Проверить решение 24/7';
};
window.renderAdm = function(msg) {
var b = box('adm');
if (!admOk) {
b.innerHTML = 'Панель руководителя школыЗакрытый вход для администратора «ТОРГПУЛЬС».Войти в панель управления';
return;
}
var list = DB.users.map(function(x) { return '' + x.fio + ' (' + x.email + ') • Пароль: ' + x.pass + ''; }).join('') || 'Учеников пока нет.';
b.innerHTML = 'Выдать доступ ученику' + (msg ? '' + msg + '' : '') + 'Менеджер Ozon + WB (29 900 ₽)Инфографика 3:4 (14 900 ₽)Аналитика и ДРР (24 900 ₽)Селлер с нуля (49 900 ₽)Открыть доступ🧪 Тест-кабинет руководителяБаза учеников (' + DB.users.length + ')' + list + '';
};
var hc = document.getElementById('homeCourses');
if (hc) {
hc.innerHTML = Array.of('design', 'manager', 'analyst', 'seller').map(function(k) {
var c = k === 'design' ? T.design : (k === 'analyst' ? T.analyst : (k === 'seller' ? T.seller : T.manager));
return '' + (c.hit ? 'Выбор 74% учеников' : '') + '' + c.d + '' + c.t + '' + c.desc + '' + c.p.toLocaleString('ru-RU') + ' ₽ ' + c.o.toLocaleString('ru-RU') + ' ₽Рассрочка 0% от ' + c.m.toLocaleString('ru-RU') + ' ₽/мес. • Чек + ДоговорОформить доступ к программе';
}).join('');
}
calcIncome();
if (!document.getElementById('cookieBar') && !localStorage.getItem('tp_ck_ok')) {
document.body.insertAdjacentHTML('beforeend', 'Мы используем файлы cookie для сохранения прогресса обучения по 152-ФЗ.Принять');
}
var h = location.hash.replace('#', '');
if (h === 'gift') openGift();
else if (h.indexOf('buy=') === 0) openBuy(h.split('=')[1]);
else if (h === 'cab' || h === 'adm') go(h);
})();
