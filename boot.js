window.go = function(id) {
  document.querySelectorAll('.page').forEach(p => { p.style.display = 'none'; p.classList.remove('active'); });
  var el = document.getElementById('p-' + id);
  if (el) { el.style.display = 'block'; el.classList.add('active'); }
  window.scrollTo(0, 0);
  if (id === 'cab' && typeof renderCab === 'function') renderCab();
  if (id === 'adm' && typeof renderAdm === 'function') renderAdm();
};

window.openBuy = function(cid) {
  var names = { design: 'Инфографика и дизайн 3:4 — 14 900 ₽', analyst: 'Аналитика и ДРР — 24 900 ₽', manager: 'Менеджер Ozon + WB — 29 900 ₽', seller: 'Селлер с нуля — 49 900 ₽', mentoring: 'Персональное наставничество — 79 000 ₽', b2b5: 'Корпоративный доступ B2B — 69 000 ₽' };
  var el = document.getElementById('p-buy');
  if (!el) return;
  el.innerHTML = '<div class="w" style="max-width:520px;padding:40px 20px;"><div class="box"><h2>Оформление доступа</h2><p style="color:#1d4ed8;font-weight:700;">' + (names[cid] || names.manager) + '</p><label>Ваши ФИО:</label><input id="bFio" placeholder="ФИО или компания"><label>Ваш Email:</label><input id="bMail" type="email" placeholder="Email для чека и пароля"><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin:10px 0;"><input type="checkbox" id="chkOf" style="width:auto;"><span>Принимаю <a href="oferta.html" target="_blank">Оферту</a> и <a href="privacy.html" target="_blank">Политику 152-ФЗ</a></span></label><button type="button" onclick="if(!document.getElementById(\'bFio\').value||!document.getElementById(\'chkOf\').checked)return alert(\'Заполните ФИО и примите Оферту\');go(\'cab\');" class="btn b-blue full">Оплатить и открыть кабинет</button></div></div>';
  go('buy');
};

window.openGift = function() {
  var el = document.getElementById('p-buy');
  if (!el) return;
  el.innerHTML = '<div class="w" style="max-width:520px;padding:40px 20px;"><div class="box"><h2>Подарочный сертификат (100% оплата курса)</h2><label>Программа:</label><select><option>Менеджер Ozon + WB — 29 900 ₽</option><option>Инфографика 3:4 — 14 900 ₽</option><option>Аналитика и ДРР — 24 900 ₽</option><option>Селлер с нуля — 49 900 ₽</option></select><label>ФИО получателя:</label><input id="gTo" placeholder="Кому дарите"><label>Ваш Email:</label><input id="gMail" type="email" placeholder="Email для сертификата"><button type="button" onclick="alert(\'Подарочный сертификат сформирован!\');go(\'home\');" class="btn b-gold full">Оформить подарок</button></div></div>';
  go('buy');
};

if (typeof renderHomeCourses === 'function') renderHomeCourses();
if (typeof calcIncome === 'function') calcIncome();
