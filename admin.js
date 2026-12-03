(function() {
  var YR = new Date().getFullYear(), DT = new Date().toLocaleDateString('ru-RU');
  var ADM_HASH = '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92';
  var DB = JSON.parse(localStorage.getItem('tp_school_db') || 'null') || { u: null, users: Array.of(), reg: Array.of(), gifts: Array.of() };
  function save() { localStorage.setItem('tp_school_db', JSON.stringify(DB)); }
  var root = document.getElementById('admRoot');
  var admOk = false;

  async function sha256(str) {
    var buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return Array.from(new Uint8Array(buf)).map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');
  }

  window.renderAdm = function(msg) {
    msg = msg || '';
    if (!admOk) {
      root.innerHTML = '<div style="max-width:420px;margin:0 auto;" class="box"><h3>Панель руководителя школы</h3><p style="font-size:13px;color:#64748b;">Защищенный вход (SHA-256) для администратора «ТОРГПУЛЬС».</p><input id="aPwd" type="password" placeholder="Введите пароль руководителя"><button type="button" id="btnAdmIn" class="btn b-gold full">Войти в панель управления</button></div>';
      document.getElementById('btnAdmIn').onclick = async function() {
        var lock = Number(localStorage.getItem('tp_adm_lock') || 0);
        if (Date.now() < lock) return alert('Вход временно заблокирован на 15 минут.');
        var h = await sha256(document.getElementById('aPwd').value.trim());
        if (h === ADM_HASH) { localStorage.removeItem('tp_adm_fails'); admOk = true; renderAdm(); }
        else {
          var f = Number(localStorage.getItem('tp_adm_fails') || 0) + 1;
          localStorage.setItem('tp_adm_fails', String(f));
          if (f >= 3) { localStorage.setItem('tp_adm_lock', String(Date.now() + 900000)); return alert('3 неверные попытки. Блокировка на 15 минут.'); }
          alert('Неверный пароль. Осталось попыток: ' + (3 - f));
        }
      };
      return;
    }
    var uList = DB.users.map(function(x, i) {
      return '<div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;"><div><strong>' + x.fio + '</strong> (' + x.email + ')<br>Пароль: <strong style="color:#0f766e;">' + x.pass + '</strong> • Курс: ' + (x.plan || x.cid) + '</div><div style="display:flex;gap:6px;"><button type="button" onclick="openUserCab(' + i + ')" class="btn btn-sm b-teal">Кабинет</button><button type="button" onclick="delUser(' + i + ')" class="btn btn-sm b-dark">Отозвать</button></div></div>';
    }).join('') || '<p style="font-size:13px;color:#64748b;">Учеников пока нет.</p>';

    var rList = DB.reg.map(function(r, i) {
      return '<div style="padding:10px 0;border-bottom:1px solid #e2e8f0;font-size:13px;display:flex;justify-content:space-between;align-items:center;gap:8px;"><div><strong>' + r.fio + '</strong> • ' + r.course + ' • <strong style="color:#1d4ed8;">' + r.cert + '</strong> (' + r.dt + ')</div><button type="button" onclick="delCert(' + i + ')" class="btn btn-sm b-dark">Удалить</button></div>';
    }).join('') || '<p style="font-size:13px;color:#64748b;">Сертификатов пока нет.</p>';

    root.innerHTML = '<div class="cab-grid"><div class="box"><h3>Выдача доступа ученику</h3>' + (msg ? '<div style="padding:10px;background:#ecfdf5;color:#065f46;border-radius:8px;font-size:13px;font-weight:600;margin:8px 0;">' + msg + '</div>' : '') + '<input id="aFio" placeholder="ФИО ученика или компания"><input id="aMail" type="email" placeholder="Email ученика"><select id="aC"><option value="manager">Менеджер Ozon + WB (29 900 ₽)</option><option value="design">Инфографика 3:4 (14 900 ₽)</option><option value="analyst">Аналитика и ДРР (24 900 ₽)</option><option value="seller">Селлер с нуля (49 900 ₽)</option><option value="mentoring">Наставничество VIP (79 000 ₽)</option><option value="b2b5">Корпоративный B2B до 5 чел. (69 000 ₽)</option></select><select id="aMode"><option value="study">Полный доступ к обучению</option><option value="vip">VIP-доступ + Сертификат сразу</option></select><button type="button" id="btnIssue" class="btn b-gold full" style="margin-bottom:10px;">Выдать доступ</button><button type="button" id="btnSelf" class="btn b-teal full">🧪 Открыть тест-кабинет руководителя</button></div><div><div class="box"><h3>База учеников (' + DB.users.length + ')</h3>' + uList + '</div><div class="box"><h3>Официальный реестр сертификатов РФ (' + DB.reg.length + ')</h3>' + rList + '</div></div></div>';

    document.getElementById('btnIssue').onclick = function() {
      var fio = document.getElementById('aFio').value.trim(), email = document.getElementById('aMail').value.trim().toLowerCase(), cid = document.getElementById('aC').value, mode = document.getElementById('aMode').value;
      if (!fio || !email) return alert('Введите ФИО и Email ученика.');
      var T = window.SCHOOL_TARIFFS || {};
      var t = T.hasOwnProperty(cid) ? T[cid] : { title: cid, price: 29900 };
      var base = (cid === 'mentoring' || cid.indexOf('b2b') === 0) ? 'seller' : cid, pass = 'TP-' + Math.floor(100000 + Math.random() * 899999);
      var id = mode === 'vip' ? ('TP-' + YR + '-' + Math.floor(10000 + Math.random() * 89999) + '-RF') : '';
      var u = { fio: fio, email: email, pass: pass, cid: base, plan: t.title, paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: id };
      DB.u = u; DB.users.unshift(u);
      if (id) DB.reg.unshift({ cert: id, fio: fio, course: t.title, dt: DT });
      save();
      renderAdm('✅ Доступ открыт для ' + fio + '. Логин: ' + email + ' • Пароль: ' + pass + (id ? ' • Сертификат: ' + id : ''));
    };

    document.getElementById('btnSelf').onclick = function() {
      var cid = document.getElementById('aC').value, base = (cid === 'mentoring' || cid.indexOf('b2b') === 0) ? 'seller' : cid;
      DB.u = { fio: 'Козина Анастасия Сергеевна (Руководитель)', email: 'support@torgpuls.ru', pass: 'OWNER', cid: base, plan: (window.SCHOOL_TARIFFS && window.SCHOOL_TARIFFS[cid]) ? window.SCHOOL_TARIFFS[cid].title : 'Руководитель', paid: true, done: Array.of(), lastIdx: 0, lastStep: 0, cert: '' };
      save();
      location.href = 'cabinet.html';
    };
  };

  window.openUserCab = function(i) { DB.u = DB.users.at(i); save(); location.href = 'cabinet.html'; };
  window.delUser = function(i) { DB.users.splice(i, 1); save(); renderAdm('🗑 Доступ ученика отозван.'); };
  window.delCert = function(i) { DB.reg.splice(i, 1); save(); renderAdm('🗑 Запись из реестра удалена.'); };

  renderAdm();
})();
