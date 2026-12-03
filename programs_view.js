(function() {
  var pg = document.getElementById('pGrid');
  var vg = document.getElementById('vipGrid');
  var C = window.SCHOOL_COURSES || {};
  var T = window.SCHOOL_TARIFFS || {};

  if (pg && C.design && T.design) {
    Array.of('design', 'manager', 'analyst', 'seller').forEach(function(k) {
      var c = C[k], t = T[k];
      var card = document.createElement('div');
      card.className = 'card' + (t.hit ? ' hit' : '');
      var mods = c.lessons.map(function(l) { return '<li>' + l.t + '</li>'; }).join('');
      card.innerHTML = '<div><span class="c-tag">' + t.duration + '</span><h3>' + t.title + '</h3><p style="font-size:14px;color:#475569;">' + c.desc + '</p><details style="margin:12px 0;background:#f8fafc;padding:10px;border-radius:10px;"><summary style="cursor:pointer;font-weight:700;color:#1d4ed8;">Посмотреть все модули (' + c.lessons.length + ')</summary><ol style="margin:8px 0 0 18px;font-size:13px;">' + mods + '</ol></details></div><div><div class="price">' + t.price.toLocaleString('ru-RU') + ' ₽ <s>' + t.old.toLocaleString('ru-RU') + ' ₽</s></div><div class="rass">Рассрочка 0% от ' + t.m.toLocaleString('ru-RU') + ' ₽/мес.</div><a href="checkout.html?course=' + k + '" class="btn b-blue full">Оформить доступ</a></div>';
      pg.appendChild(card);
    });
  }

  if (vg) {
    vg.innerHTML = '<div class="card" style="border:2px solid #b45309;"><div><span class="c-tag" style="background:#fef3c7;color:#92400e;">VIP</span><h3>Персональное наставничество</h3><p style="font-size:14px;color:#475569;">Все 36 модулей + 4 личных разбора + аудит рекламы перед запуском.</p></div><div><div class="price">79 000 ₽ <s>115 000 ₽</s></div><a href="checkout.html?course=mentoring" class="btn b-gold full">Оформить наставничество</a></div></div>'
      + '<div class="card" style="border:2px solid #0f766e;"><div><span class="c-tag" style="background:#ccfbf1;color:#0f766e;">B2B</span><h3>Корпоративный доступ</h3><p style="font-size:14px;color:#475569;">Команда до 5 чел. (69 000 ₽) или отдел до 15 чел. (149 000 ₽).</p></div><div><div class="price">от 69 000 ₽</div><a href="checkout.html?course=b2b5" class="btn b-teal full">Оформить доступ B2B</a></div></div>'
      + '<div class="card"><div><span class="c-tag">Подарок</span><h3>Подарочный сертификат А4</h3><p style="font-size:14px;color:#475569;">Оформляется на 100% стоимости любого курса без доплат.</p></div><div><div class="price">от 14 900 ₽</div><a href="checkout.html?gift=1" class="btn b-blue full">Оформить подарок</a></div></div>';
  }
})();
