let state = JSON.parse(localStorage.getItem('tp_state') || 'null') || {
  user: { fio: 'Гость (Демо-режим)', email: 'demo@torgpuls.ru', course: 'Менеджер маркетплейсов: Ozon + Wildberries', paid: false, prog: 25, cert: '', ref: 'TP2026' },
  registry: [
    { cert: 'TP-2026-1001', fio: 'Смирнова Елена Викторовна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', dt: '28.11.2026' },
    { cert: 'TP-2026-1002', fio: 'Ковалев Дмитрий Андреевич', course: 'Селлер с нуля: запуск магазина на маркетплейсах', dt: '29.11.2026' }
  ]
};
let selectedCourse = { name: 'Менеджер маркетплейсов: Ozon + Wildberries', price: 24900 };

function save() {
  localStorage.setItem('tp_state', JSON.stringify(state));
}

function showPage(id) {
  const pages = ['home', 'buy', 'cab', 'adm', 'oferta', 'privacy'];
  for (let i = 0; i < pages.length; i++) {
    const el = document.getElementById('page-' + pages[i]);
    if (el) el.style.display = (pages[i] === id) ? 'block' : 'none';
  }
  window.scrollTo(0, 0);
  if (id === 'cab') renderCab();
  if (id === 'adm') renderAdm();
}

function openBuy(name, price) {
  selectedCourse = { name: name, price: price };
  document.getElementById('buyCourseName').innerText = name;
  document.getElementById('buyCoursePrice').innerHTML = price.toLocaleString('ru-RU') + ' ₽ <span style="font-size:13px;color:#10b981;">(рассрочка 0%)</span>';
  showPage('buy');
}

function completeBuy() {
  const fio = document.getElementById('buyFio').value.trim();
  const email = document.getElementById('buyEmail').value.trim();
  if (!fio || !email) {
    alert('Пожалуйста, укажите ваши ФИО и Email.');
    return;
  }
  state.user = { fio: fio, email: email, course: selectedCourse.name, paid: true, prog: 25, cert: '', ref: 'TP' + Math.floor(1000 + Math.random() * 9000) };
  save();
  showPage('cab');
  showAlert('cabAlert', '✅ Доступ оплачен (чек 54-ФЗ сформирован) и активирован! Все 4 модуля открыты.');
}

function showAlert(elId, text, isErr) {
  const bg = isErr ? '#fee2e2' : '#dcfce7';
  const col = isErr ? '#991b1b' : '#166534';
  document.getElementById(elId).innerHTML = `<div style="padding:14px;background:${bg};color:${col};border-radius:10px;margin-bottom:18px;font-weight:600;">${text}</div>`;
}

function renderCab() {
  const u = state.user;
  document.getElementById('cabUserName').innerText = 'Ученик: ' + u.fio;
  document.getElementById('cabCourseInfo').innerText = `Курс: ${u.course} • Прогресс: ${u.prog}%`;
  document.getElementById('cabRefCode').innerText = 'torgpuls.ru/?ref=' + u.ref;

  for (let n = 2; n <= 4; n++) {
    document.getElementById('lock' + n).innerText = u.paid ? '▶' : '🔒';
    document.getElementById('modBtn' + n).className = u.paid ? 'mod-link' : 'mod-link lock';
  }

  const cb = document.getElementById('certBlock');
  if (u.cert) {
    cb.style.display = 'block';
    cb.style.border = '2px solid #10b981';
    cb.innerHTML = `<h3 style="color:#059669;">🎓 Ваш официальный сертификат сформирован и внесен в реестр РФ!</h3>
      <div id="printCert" class="cert-a4"><div class="cert-frame">
        <div class="cert-top"><span><strong>ТОРГПУЛЬС</strong> • АКАДЕМИЯ МАРКЕТПЛЕЙСОВ РФ</span><span>Рег. № <strong>${u.cert}</strong></span></div>
        <div class="cert-h1">СЕРТИФИКАТ</div>
        <div class="cert-sub">О ПРОХОЖДЕНИИ АВТОРСКОГО ПРАКТИКУМА-ТРЕНАЖЕРА</div>
        <p style="font-size:14px;">Настоящим подтверждается, что</p>
        <div class="cert-fio">${u.fio.toUpperCase()}</div>
        <p style="font-size:14px;">успешно завершил(а) полный практический курс и сдал(а) итоговую аттестацию<br>по программе <strong>«${u.course}»</strong></p>
        <div class="cert-skills">Освоенные компетенции: SEO-оптимизация карточек • Юнит-экономика FBO/FBS • Инфографика • Внутренняя реклама</div>
        <div class="cert-bot">
          <div>Дата выдачи: <strong>29.11.2026</strong><br><span style="color:#2563eb;font-weight:700;">Проверка: torgpuls.ru/?vid=${u.cert}</span></div>
          <div style="text-align:center;"><div class="seal">ТОРГПУЛЬС<br>ОФИЦИАЛЬНО<br>РФ • 2026</div><span style="font-size:11px;color:#64748b;">Подпись руководителя</span></div>
          <div style="background:#0f172a;color:#fff;padding:10px;border-radius:6px;font-size:10px;font-weight:800;text-align:center;">QR-КОД<br>РЕЕСТРА РФ</div>
        </div>
      </div></div>
      <button onclick="window.print()" class="btn b-blue">Скачать PDF / Распечатать сертификат</button>`;
  } else {
    cb.style.display = 'none';
  }
  openModule(1);
}

function openModule(n) {
  if (n > 1 && !state.user.paid) {
    showAlert('cabAlert', '🔒 Этот модуль закрыт. Оформите доступ на главной или выдайте VIP-доступ себе в разделе «Админка» (пароль: 2026).', true);
    return;
  }
  for (let i = 1; i <= 4; i++) {
    document.getElementById('modBtn' + i).classList.toggle('on', i === n);
  }
  const area = document.getElementById('lessonArea');
  const wm = `<div style="font-size:11px;color:#94a3b8;text-align:right;font-weight:700;">ЗАЩИТА КОНТЕНТА • ${state.user.email}</div>`;
  if (n === 1) {
    area.innerHTML = wm + `<h3>Модуль 1. Устройство кабинетов Ozon Seller и Wildberries (Демо)</h3>
      <p style="color:#64748b;font-size:14px;margin:6px 0 14px;">Интерактивная схема личного кабинета поставщика 2026 года.</p>
      <div class="wb-screen"><div class="wb-pills"><span class="act">Товары и цены</span><span>Поставки FBO/FBS</span><span>Аналитика</span><span>Внутренняя реклама</span></div>
      <p style="font-size:14px;"><strong>Правило тренажера:</strong> Всегда измеряйте габариты упаковки в см перед отгрузкой — ошибка на 2 см увеличивает тариф логистики WB на 35%.</p></div>
      <p style="margin-top:14px;">Переключайтесь между модулями 1–4 в меню слева.</p>`;
  } else if (n === 2) {
    area.innerHTML = wm + `<h3>Модуль 2. Симулятор юнит-экономики (Автопроверка за 3 сек.)</h3>
      <p style="color:#475569;font-size:14px;margin:8px 0 14px;"><strong>Задача:</strong> Цена продажи товара <strong>2 000 ₽</strong>, закупка <strong>600 ₽</strong>, комиссия МП <strong>15% (300 ₽)</strong>, логистика <strong>120 ₽</strong>, налог <strong>6% (120 ₽)</strong>. Введите чистую прибыль с 1 единицы:</p>
      <input type="number" id="calcAns" placeholder="Введите число (подсказка: 860)">
      <button onclick="checkCalc()" class="btn b-blue">Проверить расчет</button>`;
  } else if (n === 3) {
    area.innerHTML = wm + `<h3>Модуль 3. Алгоритмическая проверка SEO-карточки</h3>
      <p style="color:#475569;font-size:14px;margin:8px 0 14px;"><strong>Задача:</strong> Составьте SEO-заголовок для женского худи (длина от 25 до 60 символов, обязательно слова <strong>«худи»</strong> и <strong>«оверсайз»</strong>):</p>
      <input type="text" id="seoAns" placeholder="Например: Худи женское оверсайз теплое с начесом">
      <button onclick="checkSeo()" class="btn b-blue">Проверить SEO-алгоритмом</button>`;
  } else if (n === 4) {
    area.innerHTML = wm + `<h3>Модуль 4. ИИ-наставник 24/7 + Финальная аттестация</h3>
      <div style="background:#eff6ff;padding:16px;border-radius:12px;margin:12px 0;font-size:14px;">🤖 <strong>ИИ-наставник ТоргПульс:</strong> По системе <strong>FBO</strong> вы отгружаете товар на склад маркетплейса (быстрая доставка и выше позиции в поиске). По <strong>FBS</strong> товар хранится у вас и отгружается после заказа.</div>
      <button onclick="passExam()" class="btn b-gold full">Сдать финальный зачет и выпустить официальный сертификат</button>`;
  }
}

function checkCalc() {
  const v = Number(document.getElementById('calcAns').value);
  if (v === 860) {
    state.user.prog = Math.max(state.user.prog, 50);
    save();
    document.getElementById('cabCourseInfo').innerText = `Курс: ${state.user.course} • Прогресс: ${state.user.prog}%`;
    showAlert('cabAlert', '✅ Идеально! 2000 - 600 - 300 - 120 - 120 = 860 ₽ чистой прибыли (маржа 43%). Переходите к Модулю 3!');
  } else {
    showAlert('cabAlert', '❌ Ошибка в расчете. Вычтите все расходы (600 + 300 + 120 + 120) из 2000 ₽.', true);
  }
}

function checkSeo() {
  const t = document.getElementById('seoAns').value.trim();
  const low = t.toLowerCase();
  if (t.length >= 25 && t.length <= 60 && low.includes('худи') && low.includes('оверсайз')) {
    state.user.prog = Math.max(state.user.prog, 75);
    save();
    document.getElementById('cabCourseInfo').innerText = `Курс: ${state.user.course} • Прогресс: ${state.user.prog}%`;
    showAlert('cabAlert', `✅ Алгоритм зачел карточку! Длина ${t.length} симв., ключевые слова на месте. Переходите к Модулю 4!`);
  } else {
    showAlert('cabAlert', `❌ Доработайте заголовок: сейчас ${t.length} симв. (нужно 25–60) и обязательны слова «худи» и «оверсайз».`, true);
  }
}

function passExam() {
  if (!state.user.cert) {
    const cid = 'TP-2026-' + Math.floor(2000 + Math.random() * 7999);
    state.user.cert = cid;
    state.user.prog = 100;
    state.registry.unshift({ cert: cid, fio: state.user.fio, course: state.user.course, dt: '29.11.2026' });
    save();
  }
  renderCab();
  showAlert('cabAlert', `🎉 Поздравляем! Аттестация сдана на 100%, официальный сертификат № ${state.user.cert} выпущен!`);
}

function rateCourse(stars) {
  if (stars === 5) showAlert('cabAlert', '⭐ Спасибо за 5 звезд! Опубликуйте отзыв на Яндекс Картах или Отзовике — закрытый гайд «50 лучших ниш 2026» уже открыт!');
  else showAlert('cabAlert', 'Спасибо за оценку! Мы передали ваше пожелание руководителю платформы.');
}

function verifyCert() {
  const id = document.getElementById('verifyInput').value.trim().toUpperCase();
  const found = state.registry.find(r => r.cert === id);
  const el = document.getElementById('verifyResult');
  if (found) {
    el.innerHTML = `<p style="margin-top:12px;padding:12px;background:rgba(16,185,129,0.2);color:#6ee7b7;border-radius:8px;">✅ <strong>Документ подлинный!</strong> Выпускник: ${found.fio} • Программа: «${found.course}» • Выдан: ${found.dt}</p>`;
  } else {
el.innerHTML = <p style="margin-top:12px;padding:12px;background:rgba(239,68,68,0.2);color:#fca5a5;border-radius:8px;">❌ Сертификат № ${id} в реестре не найден.</p>;
}
}
function renderAdm() {
document.getElementById('admRegistry').innerHTML = state.registry.map(r =>
<div style="padding:12px 0;border-bottom:1px solid #e2e8f0;"><strong>${r.fio}</strong><br><span style="font-size:12px;color:#64748b;">${r.course} • Сертификат: <strong style="color:#2563eb;">${r.cert}</strong> (${r.dt})</span></div>
).join('');
}
function issueVip() {
if (document.getElementById('admPwd').value !== '2026') {
showAlert('admAlert', '❌ Неверный пароль администратора!', true);
return;
}
const fio = document.getElementById('admFio').value.trim();
const email = document.getElementById('admEmail').value.trim();
const course = document.getElementById('admCourse').value;
if (!fio || !email) {
alert('Введите ФИО и Email ученика');
return;
}
const cid = 'TP-2026-' + Math.floor(1005 + Math.random() * 8990);
state.user = { fio: fio, email: email, course: course, paid: true, prog: 100, cert: cid, ref: 'VIP' + Math.floor(100 + Math.random() * 899) };
state.registry.unshift({ cert: cid, fio: fio, course: course, dt: '29.11.2026' });
save();
renderAdm();
showAlert('admAlert', ✅ Готово! Для ${fio} открыт полный VIP-доступ и выписан сертификат № ${cid}. Нажмите «Кабинет / Демо» в шапке, чтобы увидеть его!);
}
showPage('home');
