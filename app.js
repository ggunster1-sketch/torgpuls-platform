var certDB = [
    { id: 'TP-2026-1001', fio: 'Смирнова Елена Викторовна', course: 'Менеджер маркетплейсов: Ozon + Wildberries', date: '25.11.2026', note: 'Подтвержден в реестре' },
    { id: 'TP-2026-1002', fio: 'Ковалев Дмитрий Андреевич', course: 'Селлер с нуля: запуск магазина на маркетплейсах', date: '26.11.2026', note: 'Подтвержден в реестре' },
    { id: 'TP-2026-1003', fio: 'Морозова Анна Сергеевна', course: 'Инфографика и дизайн карточек', date: '27.11.2026', note: 'Подтвержден в реестре' }
];

var reviewsList = [
    { name: 'Елена Смирнова', certId: 'TP-2026-1001', source: 'Яндекс Карты ★★★★★', text: 'Никакой воды! За 3 недели прошла тренажеры по юнит-экономике и SEO карточек. Сразу после получения сертификата взяла первый магазин на ведение.' },
    { name: 'Дмитрий Ковалев', certId: 'TP-2026-1002', source: 'Отзовик ★★★★★', text: 'Понравилось, что не нужно смотреть часовые видео — открываешь схему кабинета, считаешь цифры в тренажере, и система сразу проверяет ошибки.' },
    { name: 'Анна Морозова', certId: 'TP-2026-1003', source: 'Telegram-канал отзывов', text: 'Оформляла в рассрочку за 825 руб/мес на курс по инфографике. Окупила обучение с первых двух заказов карточек для WB!' }
];

var student = {
    name: 'Гость (Ознакомительный режим)',
    email: 'demo@torgpuls.ru',
    paid: false,
    course: 'Менеджер маркетплейсов: Ozon + Wildberries',
    done: [],
    certId: null
};

var modules = [
    {
        id: 1,
        title: 'Модуль 1. Устройство кабинетов (Демо)',
        free: true,
        content: '<h3>Урок 1. Интерактивная схема кабинета Ozon / WB</h3>' +
            '<p style="color:#64748b; font-size:0.9rem; margin:6px 0 14px;">Ознакомительный экран. В полной версии открыты все схемы разделов, таблицы и ИИ-наставник.</p>' +
            '<div class="wb-screen"><div class="wb-tabs"><span class="wb-tab on">Товары и цены</span><span class="wb-tab">Поставки FBO/FBS</span><span class="wb-tab">Аналитика</span><span class="wb-tab">Реклама</span></div>' +
            '<p style="font-size:0.9rem;"><strong>Совет тренажера:</strong> Всегда проверяйте габариты упаковки в см перед отправкой на склад — ошибка на 2 см увеличивает стоимость логистики WB на 35%.</p></div>' +
            '<p style="margin:14px 0 8px;"><strong>Мини-тест:</strong> Что нужно проверить в первую очередь, чтобы не переплачивать за логистику?</p>' +
            '<div style="display:flex; gap:10px; flex-wrap:wrap;">' +
            '<button class="btn btn-outline btn-sm" onclick="testQ(false)">Цвет фона на обложке</button>' +
            '<button class="btn btn-outline btn-sm" onclick="testQ(true)">Точные габариты упаковки в см</button></div>' +
            '<div id="qOut" style="margin-top:10px; font-weight:600;"></div>'
    },
    {
        id: 2,
        title: 'Модуль 2. Симулятор юнит-экономики',
        free: false,
        content: '<h3>Урок 2. Практический расчет прибыли товара</h3>' +
            '<p style="color:#64748b; font-size:0.92rem; margin:6px 0 14px;">Задача: Цена продажи <strong>2 000 ₽</strong>, закупка <strong>600 ₽</strong>, комиссия МП <strong>15% (300 ₽)</strong>, логистика <strong>120 ₽</strong>, налог <strong>6% (120 ₽)</strong>.</p>' +
            '<div class="sim-panel"><label style="display:block; margin-bottom:8px; font-weight:600;">Введите чистую прибыль с 1 продажи (в рублях):</label>' +
            '<input type="number" id="inUnit" class="form-input" placeholder="Введите число (подсказка: 860)">' +
            '<button class="btn btn-primary btn-sm" onclick="testUnit()">Проверить расчет за 3 сек.</button>' +
            '<div id="unitOut" style="margin-top:10px; font-weight:600;"></div></div>'
    },
    {
        id: 3,
        title: 'Модуль 3. Автопроверка SEO-карточки',
        free: false,
        content: '<h3>Урок 3. Тренажер SEO-заголовка</h3>' +
            '<p style="color:#64748b; font-size:0.92rem; margin:6px 0 14px;">Составьте заголовок для женского худи (длина от 25 до 60 символов, обязательно слова <strong>«худи»</strong> и <strong>«оверсайз»</strong>).</p>' +
            '<div class="sim-panel"><input type="text" id="inSeo" class="form-input" placeholder="Например: Худи женское оверсайз теплое с начесом">' +
            '<button class="btn btn-primary btn-sm" onclick="testSeo()">Проверить SEO-алгоритмом</button>' +
            '<div id="seoOut" style="margin-top:10px; font-weight:600;"></div></div>'
    },
    {
        id: 4,
        title: 'Модуль 4. ИИ-наставник 24/7 + Экзамен',
        free: false,
        content: '<h3>Урок 4. Консультация с ИИ-наставником</h3>' +
            '<p style="color:#64748b; font-size:0.92rem; margin:6px 0 14px;">Задайте вопрос по работе на маркетплейсах — нейросеть ответит круглосуточно.</p>' +
            '<div class="sim-panel"><input type="text" id="inAi" class="form-input" value="В чем разница между FBO и FBS?">' +
            '<button class="btn btn-primary btn-sm" onclick="testAi()">Спросить ИИ-наставника</button>' +
            '<div id="aiOut" style="margin-top:12px; font-size:0.92rem; color:#1e293b;"></div></div>'
    }
];

var currentModIdx = 0;

function goScreen(name) {
    document.getElementById('screen-landing').style.display = name === 'landing' ? 'block' : 'none';
    document.getElementById('screen-cabinet').style.display = name === 'cabinet' ? 'block' : 'none';
    document.getElementById('screen-admin').style.display = name === 'admin' ? 'block' : 'none';
    window.scrollTo(0, 0);
    if (name === 'cabinet') drawCabinet();
    if (name === 'admin') drawAdmin();
}

function jumpTo(id) {
    goScreen('landing');
    setTimeout(function() {
        var el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
}

function drawReviews() {
    var box = document.getElementById('reviewsContainer');
    if (!box) return;
    var html = '';
    for (var i = 0; i < reviewsList.length; i++) {
        var r = reviewsList[i];
        html += '<div class="rev-card"><div><div class="rev-head">' +
            '<span class="rev-cert-link" onclick="verifyFromReview(\'' + r.certId + '\')">Сертификат № ' + r.certId + ' ✓</span>' +
            '<span class="rev-badge">' + r.source + '</span></div>' +
            '<p style="font-size:0.94rem; color:#334155; margin-bottom:12px;">«' + r.text + '»</p></div>' +
            '<strong>' + r.name + '</strong></div>';
    }
    box.innerHTML = html;
}

function verifyFromReview(id) {
    document.getElementById('verifyCodeInput').value = id;
    jumpTo('verify');
    runVerify();
}

function runVerify() {
    var code = document.getElementById('verifyCodeInput').value.trim().toUpperCase();
    var out = document.getElementById('verifyOutput');
    var found = null;
    for (var i = 0; i < certDB.length; i++) {
        if (certDB[i].id === code) found = certDB[i];
    }
    out.style.display = 'block';
    if (found) {
        out.style.background = 'rgba(16, 185, 129, 0.18)';
        out.style.color = '#6ee7b7';
        out.innerHTML = '✅ <strong>Документ подлинный!</strong> Выпускник: ' + found.fio + ' • Программа: «' + found.course + '» • Дата: ' + found.date;
    } else {
        out.style.background = 'rgba(239, 68, 68, 0.18)';
        out.style.color = '#fca5a5';
        out.innerHTML = '❌ Сертификат с номером <strong>' + code + '</strong> в базе «ТоргПульс» не найден.';
    }
}

function openBuyModal(course, price) {
    student.course = course;
    document.getElementById('buyTitle').innerText = course;
    document.getElementById('buyPrice').innerText = price.toLocaleString('ru-RU') + ' ₽';
    document.getElementById('buyModal').style.display = 'flex';
}

function closeWin(id) {
    document.getElementById(id).style.display = 'none';
}

function completeBuy(e) {
    e.preventDefault();
    student.name = document.getElementById('buyerName').value;
    student.email = document.getElementById('buyerEmail').value;
    student.paid = true;
    closeWin('buyModal');
    alert('Оплата прошла успешно! Чек 54-ФЗ направлен на ' + student.email + '. Согласие с Офертой и Политикой 152-ФЗ зафиксировано.');
    goScreen('cabinet');
}

function setCabTab(tab) {
    document.getElementById('tab-lessons').style.display = tab === 'lessons' ? 'grid' : 'none';
    document.getElementById('tab-ref').style.display = tab === 'ref' ? 'block' : 'none';
}

function drawCabinet() {
    document.getElementById('cabTitle').innerText = 'Ученик: ' + student.name;
    document.getElementById('cabSub').innerText = student.paid ? ('Активный курс: ' + student.course) : 'Модуль 1 открыт для ознакомления • Модули 2–4 закрыты до оплаты';
    document.getElementById('wmText').innerText = 'ТОРГПУЛЬС • ' + student.email;

    var menu = document.getElementById('lessonMenu');
    var html = '';
    for (var i = 0; i < modules.length; i++) {
        var m = modules[i];
        var unlocked = m.free || student.paid;
        var isDone = student.done.indexOf(m.id) !== -1;
        var cls = (i === currentModIdx ? 'active ' : '') + (!unlocked ? 'locked' : '');
        var icon = !unlocked ? '🔒' : (isDone ? '✅' : '▶');
        html += '<li class="' + cls + '" onclick="pickModule(' + i + ')"><span>' + m.title + '</span><span>' + icon + '</span></li>';
    }
    menu.innerHTML = html;

    var mod = modules[currentModIdx];
    var doneNow = student.done.indexOf(mod.id) !== -1;
    document.getElementById('lessonBody').innerHTML = mod.content +
        '<div style="margin-top:24px; padding-top:16px; border-top:1px solid #e2e8f0;">' +
        '<button class="btn btn-primary" onclick="markModDone(' + mod.id + ')">' + (doneNow ? 'Модуль освоен ✓' : 'Подтвердить освоение модуля ✓') + '</button></div>';

    var pct = Math.round((student.done.length / modules.length) * 100);
    document.getElementById('progPct').innerText = pct + '%';
    document.getElementById('progBar').style.width = pct + '%';

    var certBtn = document.getElementById('btnOpenCert');
var certHint = document.getElementById('certHint');
if (pct === 100 || student.certId) {
certBtn.disabled = false;
certHint.innerText = 'Поздравляем! Официальный сертификат сформирован.';
if (!student.certId) {
student.certId = 'TP-2026-' + Math.floor(2000 + Math.random() * 7000);
certDB.unshift({
id: student.certId,
fio: student.name,
course: student.course,
date: new Date().toLocaleDateString('ru-RU'),
note: 'Сдан итоговый практикум (100%)'
});
}
}
}
function pickModule(idx) {
var mod = modules[idx];
if (!mod.free && !student.paid) {
alert('Этот модуль закрыт. Чтобы открыть тренажеры юнит-экономики, SEO и получить сертификат — оформите доступ на главной странице или выдайте VIP-доступ себе в разделе «Админка»!');
return;
}
currentModIdx = idx;
drawCabinet();
}
function markModDone(id) {
if (student.done.indexOf(id) === -1) {
student.done.push(id);
}
drawCabinet();
}
function testQ(ok) {
var el = document.getElementById('qOut');
el.style.color = ok ? '#10b981' : '#ef4444';
el.innerText = ok ? '✅ Верно! Точные габариты упаковки экономят до 35% на логистике.' : '❌ Ошибка. Правильный ответ: точные габариты упаковки в см.';
}
function testUnit() {
var v = Number(document.getElementById('inUnit').value);
var el = document.getElementById('unitOut');
if (v === 860) {
el.style.color = '#10b981';
el.innerText = '✅ Отлично! 2000 - 600 - 300 - 120 - 120 = 860 ₽ чистой прибыли (маржинальность 43%).';
} else {
el.style.color = '#ef4444';
el.innerText = '❌ Неверно. Вычтите из 2000 ₽ закупку (600), комиссию (300), логистику (120) и налог (120).';
}
}
function testSeo() {
var s = document.getElementById('inSeo').value.trim();
var low = s.toLowerCase();
var el = document.getElementById('seoOut');
if (s.length >= 25 && s.length <= 60 && low.indexOf('худи') !== -1 && low.indexOf('оверсайз') !== -1) {
el.style.color = '#10b981';
el.innerText = '✅ Зачтено! Длина ' + s.length + ' символов, ключевые слова на месте.';
} else {
el.style.color = '#ef4444';
el.innerText = '❌ Доработайте: сейчас ' + s.length + ' симв. (нужно 25–60) и проверьте наличие слов «худи» и «оверсайз».';
}
}
function testAi() {
document.getElementById('aiOut').innerHTML = '🤖 ИИ-наставник ТоргПульс: По системе FBO вы отгружаете партию товара на склад маркетплейса, и площадка сама доставляет заказы покупателям за 1–2 дня (выше позиции в поиске). По FBS товар хранится у вас, и вы везете его в пункт приема только после заказа.';
}
function copyRef() {
var inp = document.getElementById('refInput');
inp.select();
alert('Партнерская ссылка скопирована: ' + inp.value + '\nДруг получит скидку 1 000 ₽, а вы — 10% бонусами!');
}
function issueVipAccess(e) {
e.preventDefault();
var fio = document.getElementById('vipName').value;
var mail = document.getElementById('vipMail').value;
var tariff = document.getElementById('vipTariff').value;
var newCode = 'TP-2026-' + Math.floor(1004 + Math.random() * 8900);
certDB.unshift({
id: newCode,
fio: fio,
course: tariff,
date: new Date().toLocaleDateString('ru-RU'),
note: 'VIP-доступ администратора (' + mail + ')'
});
student = { name: fio, email: mail, paid: true, course: tariff, done: [], certId: newCode };
drawAdmin();
alert('Готово! Для ' + fio + ' открыт полный доступ ко всем модулям и выписан сертификат № ' + newCode + '. Нажмите «Открыть» рядом с фамилией, чтобы увидеть документ!');
}
function drawAdmin() {
var box = document.getElementById('adminRegistryBox');
if (!box) return;
var html = '';
for (var i = 0; i < certDB.length; i++) {
var c = certDB[i];
html += '' + c.fio + ' • ' + c.id + '
' +
'' + c.course + ' (' + c.note + ')' +
'Открыть';
}
box.innerHTML = html;
}
function openCertById(id) {
var found = null;
for (var i = 0; i < certDB.length; i++) {
if (certDB[i].id === id) found = certDB[i];
}
if (!found) return;
document.getElementById('certNumText').innerText = found.id;
document.getElementById('certFioText').innerText = found.fio.toUpperCase();
document.getElementById('certCourseText').innerText = '«' + found.course + '»';
document.getElementById('certDateText').innerText = found.date;
document.getElementById('certWin').style.display = 'flex';
}
function showMyCert() {
openCertById(student.certId || 'TP-2026-1001');
}
function openDoc(type) {
var t = document.getElementById('docTitle');
var b = document.getElementById('docBody');
if (type === 'oferta') {
t.innerText = 'Договор публичной оферты «ТОРГПУЛЬС»';
b.innerHTML = '1. Предмет договора: Исполнитель предоставляет Заказчику неисключительную лицензию на цифровую платформу-тренажер «ТоргПульс» (70% стоимости) и оказывает услуги поэтапного доступа к модулям (30% стоимости).' +
'2. Порядок возврата (ст. 429.4, 782, 1235 ГК РФ): Доступ к цифровому продукту считается переданным с момента активации кабинета. Услуги по модулям считаются оказанными поэтапно по мере их открытия.';
} else {
t.innerText = 'Политика конфиденциальности (152-ФЗ)';
b.innerHTML = 'Оператор персональных данных (ИП / Самозанятый [Ваши ФИО], ИНН [Ваш ИНН]) обрабатывает ФИО, email и IP-адрес строго для предоставления доступа к платформе «ТоргПульс», формирования сертификата и чека по 54-ФЗ.';
}
document.getElementById('docModal').style.display = 'flex';
}
function openRateModal() {
document.getElementById('rateResult').innerHTML = '';
document.getElementById('rateModal').style.display = 'flex';
}
function handleRate(stars) {
var res = document.getElementById('rateResult');
if (stars === 5) {
res.innerHTML = 'Спасибо за 5 звезд! Оставьте отзыв на Яндекс Картах или Отзовике и заберите закрытый гайд:' +
'Яндекс Карты' +
'Отзовик';
} else {
res.innerHTML = 'Напишите, что улучшить (сообщение уйдет лично руководителю):' +
'' +
'Отправить';
}
}
document.addEventListener('DOMContentLoaded', function() {
drawReviews();
});
