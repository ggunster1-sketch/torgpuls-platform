const DB = JSON.parse(localStorage.getItem('tp_db') || 'null') || {
  u: { fio: 'Гость (Демо)', email: 'demo@torgpuls.ru', course: 'Менеджер маркетплейсов: Ozon + Wildberries', paid: false, prog: 25, cert: '', ref: 'TP2026' },
  reg: [
    { cert: 'TP-2026-1001', fio: 'Смирнова Елена Викторовна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' },
    { cert: 'TP-2026-1002', fio: 'Ковалев Дмитрий Андреевич', course: 'Селлер с нуля: запуск магазина', dt: '29.11.2026' }
  ]
};
let sel = { name: 'Менеджер маркетплейсов: Ozon + Wildberries', price: 24900 };
const save = () => localStorage.setItem('tp_db', JSON.stringify(DB));

function go(id) {
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const t = document.getElementById('p-' + id);
  if (t) t.classList.add('active');
  window.scrollTo(0, 0);
  if (id === 'cab') renderCab();
  if (id === 'adm') renderAdm();
  if (id === 'oferta' || id === 'privacy') renderDoc(id);
}

function checkCert() {
  const id = document.getElementById('vIn').value.trim().toUpperCase();
  const f = DB.reg.find(r => r.cert === id);
  document.getElementById('vOut').innerHTML = f
    ? `<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Подлинный документ!</strong> Выпускник: ${f.fio} • Курс: «${f.course}» • Выдан: ${f.dt}</p>`
    : `<p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Сертификат № ${id} в реестре не найден.</p>`;
}

function openBuy(name, price) {
  sel = { name, price };
  document.getElementById('p-buy').innerHTML = `<div class="w" style="max-width:500px;padding:44px 20px;"><div class="box">
    <h2>Оформление доступа</h2><p style="color:#2563eb;font-weight:700;margin:6px 0;">${sel.name}</p>
    <h3 id="bSum" style="font-size:24px;margin-bottom:16px;">К оплате: ${sel.price.toLocaleString('ru-RU')} ₽ <span style="font-size:13px;color:#10b981;">(рассрочка 0%)</span></h3>
    <label>Ваши ФИО (для договора и именного сертификата):</label><input id="bFio" placeholder="Иванова Анна Сергеевна">
    <label>Ваш Email (логин для входа в кабинет):</label><input id="bMail" type="email" placeholder="anna@mail.ru">
    <label>Промокод друга на скидку 1 000 ₽:</label><input id="bPromo" oninput="applyPromo()" placeholder="Например: ELENA10">
    <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin:10px 0 8px;cursor:pointer;">
      <input type="checkbox" id="chkOf" style="width:auto;margin-top:2px;">
      <span>Я принимаю условия <a href="oferta.html" target="_blank">Договора публичной оферты</a> (70% лицензия на ПО, 30% учебные модули)</span>
    </label>
    <label style="display:flex;gap:8px;align-items:flex-start;font-weight:400;font-size:12px;margin-bottom:14px;cursor:pointer;">
      <input type="checkbox" id="chkPd" style="width:auto;margin-top:2px;">
      <span>Даю <a href="consent.html" target="_blank">Согласие на обработку персональных данных</a> в соответствии с <a href="privacy.html" target="_blank">Политикой 152-ФЗ</a></span>
    </label>
    <button onclick="pay()" class="btn b-blue full">Оплатить и открыть личный кабинет</button>
  </div></div>`;
  go('buy');
}

function applyPromo() {
  const code = document.getElementById('bPromo').value.trim();
  const finalPrice = code.length >= 4 ? Math.max(1000, sel.price - 1000) : sel.price;
  document.getElementById('bSum').innerHTML = `К оплате: ${finalPrice.toLocaleString('ru-RU')} ₽ ${code.length >= 4 ? '<span style="font-size:13px;color:#10b981;">(скидка 1 000 ₽ применена!)</span>' : '<span style="font-size:13px;color:#10b981;">(рассрочка 0%)</span>'}`;
}

function pay() {
  const fio = document.getElementById('bFio').value.trim(), email = document.getElementById('bMail').value.trim();
  if (!fio || !email) return alert('Пожалуйста, укажите ФИО и Email.');
  if (!document.getElementById('chkOf').checked || !document.getElementById('chkPd').checked) {
    return alert('Пожалуйста, отметьте обе галочки согласия с Офертой и 152-ФЗ.');
  }
  DB.u = { fio, email, course: sel.name, paid: true, prog: 25, cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
  save(); go('cab');
}
function certTemplate(u) {
  return `<div class="box" style="border:2px solid #10b981;"><h3 style="color:#059669;">🎓 Ваш официальный сертификат сформирован и внесен в реестр РФ!</h3>
    <div id="printCert" class="cert-a4"><div class="cert-frame">
      <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • АКАДЕМИЯ МАРКЕТПЛЕЙСОВ РФ</span><span>Рег. № <strong>${u.cert}</strong></span></div>
      <div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-sub">О ПРОХОЖДЕНИИ АВТОРСКОГО ПРАКТИКУМА-ТРЕНАЖЕРА</div>
      <p style="font-size:14px;">Настоящим подтверждается, что</p><div class="cert-fio">${u.fio.toUpperCase()}</div>
      <p style="font-size:14px;">успешно завершил(а) полный практический курс и сдал(а) итоговую аттестацию<br>по программе <strong>«${u.course}»</strong></p>
      <div class="cert-skills">Освоенные компетенции: SEO-оптимизация карточек • Юнит-экономика FBO/FBS • Инфографика • Внутренняя реклама</div>
      <div class="cert-bot">
        <div>Дата выдачи: <strong>29.11.2026</strong><br><span style="color:#2563eb;font-weight:700;">Проверка: torgpuls.ru/?vid=${u.cert}</span></div>
        <div style="text-align:center;"><div class="seal">ТОРГПУЛЬС<br>ОФИЦИАЛЬНО<br>РФ • 2026</div><span style="font-size:11px;color:#64748b;">Подпись руководителя</span></div>
        <svg width="64" height="64" viewBox="0 0 36 36" style="border:2px solid #0f172a;padding:2px;background:#fff;"><path d="M2 2h10v10H2zm2 2v6h6V4zm2 2h2v2H6zm18-4h10v10H24zm2 2v6h6V4zm2 2h2v2h-2zM2 24h10v10H2zm2 2v6h6v-6zm2 2h2v2H6zm12-12h4v4h-4zm6 4h4v4h-4zm-6 6h4v8h-4zm8 2h6v6h-6z" fill="#0f172a"/></svg>
      </div>
    </div></div><button onclick="window.print()" class="btn b-blue">Скачать PDF / Распечатать сертификат</button></div>`;
}

function renderCab(m = 1, msg = '') {
  const u = DB.u;
  if (m > 1 && !u.paid) { msg = '🔒 Модуль закрыт. Оформите доступ на главной странице.'; m = 1; }
  const lessons = {
    1: `<h3>Модуль 1. Устройство кабинетов Ozon Seller и Wildberries</h3><div class="wb-screen"><div class="wb-pills"><span class="act">Товары и цены</span><span>Поставки FBO/FBS</span><span>Аналитика</span><span>Реклама</span></div><p style="font-size:14px;"><strong>Правило тренажера:</strong> Всегда измеряйте габариты упаковки в см перед отгрузкой — ошибка на 2 см увеличивает логистику WB на 35%.</p></div>`,
    2: `<h3>Модуль 2. Симулятор юнит-экономики (Автопроверка 3 сек.)</h3><p style="margin:8px 0;"><strong>Задача:</strong> Цена продажи <strong>2 000 ₽</strong>, закупка <strong>600 ₽</strong>, комиссия МП <strong>15% (300 ₽)</strong>, логистика <strong>120 ₽</strong>, налог <strong>6% (120 ₽)</strong>. Введите чистую прибыль:</p><input type="number" id="cAns" placeholder="Введите 860"><button onclick="chkCalc()" class="btn b-blue">Проверить расчет</button>`,
    3: `<h3>Модуль 3. Алгоритмическая проверка SEO-карточки</h3><p style="margin:8px 0;"><strong>Задача:</strong> Составьте заголовок для худи (25–60 симв., слова <strong>«худи»</strong> и <strong>«оверсайз»</strong>):</p><input id="sAns" placeholder="Худи женское оверсайз теплое с начесом"><button onclick="chkSeo()" class="btn b-blue">Проверить SEO</button>`,
    4: `<h3>Модуль 4. ИИ-наставник 24/7 + Финальный зачет</h3><div style="background:#eff6ff;padding:14px;border-radius:10px;margin:12px 0;font-size:14px;">🤖 <strong>ИИ-наставник:</strong> По FBO товар хранится на складе маркетплейса (быстрая доставка и выше в поиске). По FBS товар хранится у вас.</div><button onclick="exam()" class="btn b-gold full">Сдать финальный зачет и получить официальный сертификат</button>`
  };
  document.getElementById('p-cab').innerHTML = `<div class="w" style="padding:30px 20px;">
    <div style="background:#070b14;color:#fff;padding:22px;border-radius:16px;margin-bottom:20px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
      <div><h2>Ученик: ${u.fio}</h2><p style="color:#93c5fd;">Курс: ${u.course} • Прогресс: ${u.prog}%</p></div>
      <div style="background:rgba(255,255,255,0.1);padding:10px 14px;border-radius:10px;font-size:13px;">Партнерка 10%: <strong>torgpuls.ru/?ref=${u.ref}</strong></div>
    </div>
    ${msg ? `<div style="padding:14px;background:#dcfce7;color:#166534;border-radius:10px;margin-bottom:18px;font-weight:600;">${msg}</div>` : ''}${u.cert ? certTemplate(u) : ''}
    <div class="cab-grid"><div><div class="box"><h3 style="margin-bottom:10px;">Модули обучения</h3>
      <a href="#m1" onclick="renderCab(1);return false" class="mod-link ${m===1?'on':''}"><span>1. Кабинеты Ozon / WB</span><span>✅</span></a>
      <a href="#m2" onclick="renderCab(2);return false" class="mod-link ${m===2?'on':(!u.paid?'lock':'')}"><span>2. Юнит-экономика</span><span>${u.paid?'▶':'🔒'}</span></a>
      <a href="#m3" onclick="renderCab(3);return false" class="mod-link ${m===3?'on':(!u.paid?'lock':'')}"><span>3. SEO-тренажер</span><span>${u.paid?'▶':'🔒'}</span></a>
      <a href="#m4" onclick="renderCab(4);return false" class="mod-link ${m===4?'on':(!u.paid?'lock':'')}"><span>4. ИИ + Экзамен</span><span>${u.paid?'▶':'🔒'}</span></a>
    </div><div class="box"><h4>Оцените платформу:</h4><p style="font-size:12px;color:#64748b;margin:4px 0 8px;">Подарим гайд «50 лучших ниш 2026» за отзыв!</p>
      <button onclick="renderCab(${m},'⭐ Спасибо за 5 звезд! Закрытый гайд уже открыт.')" class="btn btn-sm b-gold">★★★★★ (5)</button>
      <button onclick="renderCab(${m},'Спасибо! Передали ваше пожелание руководителю.')" class="btn btn-sm b-out">1–4 ★</button>
    </div></div><div class="box" style="user-select:none;"><div style="font-size:11px;color:#94a3b8;text-align:right;font-weight:700;">ЗАЩИТА КОНТЕНТА • ${u.email}</div>${lessons[m]}</div></div></div>`;
}
function chkCalc() {
  if (Number(document.getElementById('cAns').value) === 860) { DB.u.prog = Math.max(DB.u.prog, 50); save(); renderCab(2, '✅ Верно! 2000 - 600 - 300 - 120 - 120 = 860 ₽ чистой прибыли.'); }
  else renderCab(2, '❌ Ошибка: вычтите 600 + 300 + 120 + 120 из 2000 ₽.');
}

function chkSeo() {
  const t = document.getElementById('sAns').value.trim(), l = t.toLowerCase();
  if (t.length >= 25 && t.length <= 60 && l.includes('худи') && l.includes('оверсайз')) { DB.u.prog = Math.max(DB.u.prog, 75); save(); renderCab(3, '✅ Алгоритм зачел SEO-заголовок!'); }
  else renderCab(3, '❌ Нужно 25–60 символов и слова «худи» и «оверсайз».');
}

function exam() {
  if (!DB.u.cert) { const id = 'TP-2026-' + Math.floor(2000 + Math.random() * 7999); DB.u.cert = id; DB.u.prog = 100; DB.reg.unshift({ cert: id, fio: DB.u.fio, course: DB.u.course, dt: '29.11.2026' }); save(); }
  renderCab(4, '🎉 Поздравляем! Официальный сертификат выпущен!');
}

let admAuth = false;
function renderAdm(msg = '') {
  if (!admAuth) {
    document.getElementById('p-adm').innerHTML = `<div class="w" style="max-width:420px;padding:60px 20px;"><div class="box">
      <h3>Закрытый раздел управления</h3><p style="font-size:13px;color:#64748b;margin:6px 0 14px;">Доступ только для владельца платформы «ТОРГПУЛЬС».</p>
      <input id="aLoginPwd" type="password" placeholder="Введите пароль администратора">
      <button onclick="if(document.getElementById('aLoginPwd').value==='2026'){admAuth=true;renderAdm();}else alert('Неверный пароль');" class="btn b-gold full">Войти в панель</button>
    </div></div>`;
    return;
  }
  const list = DB.reg.map(r => `<div style="padding:10px 0;border-bottom:1px solid #e2e8f0;"><strong>${r.fio}</strong> • ${r.course} • <strong style="color:#2563eb;">${r.cert}</strong></div>`).join('');
  document.getElementById('p-adm').innerHTML = `<div class="w" style="padding:30px 20px;"><div class="cab-grid">
    <div class="box"><h3>Выдать VIP-доступ + Сертификат</h3>${msg ? `<p style="color:#10b981;font-weight:700;margin:8px 0;">${msg}</p>` : ''}
      <input id="aFio" placeholder="ФИО ученика (например, для сестры)"><input id="aMail" placeholder="Email ученика">
      <select id="aC"><option>Менеджер маркетплейсов: Ozon + Wildberries</option><option>Инфографика и дизайн карточек</option><option>Селлер с нуля: запуск магазина</option></select>
      <button onclick="vip()" class="btn b-gold full">Выдать доступ и сертификат</button>
    </div><div class="box"><h3>Реестр сертификатов РФ</h3>${list}</div>
  </div></div>`;
}

function vip() {
  const fio = document.getElementById('aFio').value.trim(), email = document.getElementById('aMail').value.trim(), course = document.getElementById('aC').value;
  if (!fio || !email) return alert('Введите ФИО и Email');
  const id = 'TP-2026-' + Math.floor(1005 + Math.random() * 8990);
  DB.u = { fio, email, course, paid: true, prog: 100, cert: id, ref: 'VIP10' };
  DB.reg.unshift({ cert: id, fio, course, dt: '29.11.2026' }); save();
  renderAdm(`✅ Готово! Выписан сертификат № ${id}. Нажмите «Кабинет / Демо» в шапке.`);
}

function renderDoc(k) {
  const t = k === 'oferta' ? 'Договор публичной оферты «ТОРГПУЛЬС»' : 'Политика конфиденциальности (152-ФЗ)';
  const p = k === 'oferta'
    ? `<p><strong>1. Предмет договора (ст. 429.4, 782, 1235 ГК РФ):</strong> Исполнитель предоставляет Заказчику неисключительную лицензию на ПО-тренажер «ТоргПульс» (70% стоимости тарифа) и услуги поэтапного открытия учебных модулей (30% стоимости тарифа).</p><p style="margin-top:12px;"><strong>2. Порядок оказания услуг и возвратов:</strong> Лицензия на ПО считается переданной с момента активации кабинета (70%). Услуги по модулям (30%) считаются оказанными поэтапно по мере открытия каждого модуля.</p><p style="margin-top:12px;"><strong>3. Защита авторских прав:</strong> Копирование материалов и передача доступа третьим лицам запрещены (штраф 100 000 ₽ по ст. 1301 ГК РФ).</p>`
    : `<p><strong>1. Оператор персональных данных:</strong> ИП / Самозанятый [Ваши ФИО], ИНН [Ваш ИНН]. Серверы и базы данных размещены на территории Российской Федерации.</p><p style="margin-top:12px;"><strong>2. Цели и защита:</strong> ФИО, email и IP-адрес используются исключительно для исполнения договора, выпуска именного сертификата в реестре РФ и отправки чека 54-ФЗ.</p>`;
  document.getElementById('p-' + k).innerHTML = `<div class="w" style="padding:40px 20px;"><div class="box"><h2>${t}</h2><div style="margin-top:14px;">${p}</div></div></div>`;
}

window.addEventListener('load', () => {
  const h = location.hash.replace('#', '');
  if (['cab', 'adm', 'oferta', 'privacy'].includes(h)) go(h);
});
