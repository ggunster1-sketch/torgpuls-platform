(function() {
  var params = new URLSearchParams(location.search);
  var isGift = params.get('gift') === '1';
  var cid = params.get('course') || 'manager';
  var T = {
    design: { t: 'Инфографика и дизайн карточек 3:4', p: 14900 },
    analyst: { t: 'Аналитика маркетплейсов и управление ДРР', p: 24900 },
    manager: { t: 'Менеджер маркетплейсов: Ozon + Wildberries', p: 29900 },
    seller: { t: 'Селлер с нуля: запуск собственного магазина', p: 49900 },
    mentoring: { t: 'Персональное наставничество до результата (VIP)', p: 79000 },
    b2b5: { t: 'Корпоративный доступ B2B: Команда до 5 чел.', p: 69000 },
    b2b15: { t: 'Корпоративный доступ B2B: Отдел до 15 чел.', p: 149000 }
  };
  var box = document.getElementById('checkoutBox');
  var DB = JSON.parse(localStorage.getItem('tp_school_db') || 'null') || { u: null, users: Array.of(), reg: Array.of(), gifts: Array.of() };
  function save() { localStorage.setItem('tp_school_db', JSON.stringify(DB)); }

  function renderOrder(selectedCid) {
    cid = selectedCid || cid;
    var cur = T[cid] || T.manager;
    var b2bSelect = cid.indexOf('b2b') === 0
      ? '<label>Масштаб корпоративного пакета:</label><select id="b2bSwitch"><option value="b2b5"' + (cid === 'b2b5' ? ' selected' : '') + '>Команда до 5 сотрудников — 69 000 ₽</option><option value="b2b15"' + (cid === 'b2b15' ? ' selected' : '') + '>Отдел / Агентство до 15 сотрудников — 149 000 ₽</option></select>'
      : '';
    box.innerHTML = '<h2>Оформление доступа к обучению</h2><p style="color:#1d4ed8;font-weight:700;">' + cur.t + '</p><h3 style="font-size:24px;margin-bottom:14px;">К оплате: ' + cur.p.toLocaleString('ru-RU') + ' ₽</h3>' + b2bSelect + '<label>ФИО ученика или наименование компании / ИП:</label><input id="bFio" placeholder="Введите ФИО или организацию"><label>Email (логин для входа в кабинет):</label><input id="bMail" type="email" placeholder="Введите действующий Email"><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin:10px 0;"><input type="checkbox" id="chkOf" style="width:auto;"><span>Принимаю <a href="oferta.html" target="_blank">Договор оферты</a> (70% ПО, 30% модули)</span></label><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin-bottom:14px;"><input type="checkbox" id="chkPd" style="width:auto;"><span>Даю <a href="consent.html" target="_blank">Согласие на обработку ПДн</a> по <a href="privacy.html" target="_blank">152-ФЗ</a></span></label><button type="button" id="btnPay" class="btn b-blue full">Оплатить и открыть кабинет</button>';

    if (document.getElementById('b2bSwitch')) {
      document.getElementById('b2bSwitch').onchange = function() { renderOrder(this.value); };
    }
    document.getElementById('btnPay').onclick = function() {
      var f = document.getElementById('bFio').value.trim(), m = document.getElementById('bMail').value.trim().toLowerCase();
      if (!f || !m || !document.getElementById('chkOf').checked || !document.getElementById('chkPd').checked) return alert('Заполните все поля и примите Оферту с Политикой 152-ФЗ.');
      var base = (cid === 'mentoring' || cid.indexOf('b2b') === 0) ? 'seller' : cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
      DB.u = { fio: f, email: m, pass: pass, cid: base, plan: cur.t, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '' };
      DB.users.unshift(DB.u); save();
      location.href = 'cabinet.html';
    };
  }

  if (isGift) {
    box.innerHTML = '<span class="c-tag">100% оплата курса • Без доплат для получателя</span><h2>Оформление подарочного сертификата А4</h2><label>Курс в подарок:</label><select id="gC"><option value="design">Инфографика 3:4 — 14 900 ₽</option><option value="analyst">Аналитика и ДРР — 24 900 ₽</option><option value="manager" selected>Менеджер Ozon + WB — 29 900 ₽</option><option value="seller">Селлер с нуля — 49 900 ₽</option><option value="mentoring">Наставничество VIP — 79 000 ₽</option></select><label>ФИО получателя подарка:</label><input id="gTo" placeholder="Кому дарите обучение"><label>Ваш Email (для чека и бланка):</label><input id="gMail" type="email" placeholder="Ваш Email"><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin:10px 0 14px;"><input type="checkbox" id="gChk" style="width:auto;"><span>Принимаю <a href="oferta.html" target="_blank">Оферту</a> и <a href="privacy.html" target="_blank">Политику 152-ФЗ</a></span></label><button type="button" id="btnGift" class="btn b-gold full">Оформить подарочный сертификат</button>';
    document.getElementById('btnGift').onclick = function() {
      var c = document.getElementById('gC').value, to = document.getElementById('gTo').value.trim(), m = document.getElementById('gMail').value.trim().toLowerCase();
      if (!to || !m || !document.getElementById('gChk').checked) return alert('Заполните все поля и примите Оферту.');
      var item = T[c] || T.manager, code = 'GIFT-' + Math.floor(100000 + Math.random() * 899999);
      DB.gifts.unshift({ code: code, cid: c, toFio: to, mail: m, used: false }); save();
      box.innerHTML = '<h2 style="color:#b45309;">🎁 Подарочный сертификат оформлен!</h2><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • ПОДАРОК</span><span>Код: <strong>' + code + '</strong></span></div><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">' + to.toUpperCase() + '</div><p>100% доступ к программе <strong>«' + item.t + '»</strong></p><div class="cert-skills">Активация в Личном кабинете по коду ' + code + '</div></div></div><button type="button" onclick="window.print()" class="btn b-gold full">Скачать PDF / Распечатать</button>';
    };
  } else {
    renderOrder(cid);
  }
})();
