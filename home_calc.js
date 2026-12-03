window.calcIncome = function() {
  var c = document.getElementById('calcRes');
  if (!c) return;
  var r = document.getElementById('calcRole').value;
  var l = document.getElementById('calcLoad').value;
  var map = {
    design: { t: 'Инфографика и дизайн карточек 3:4', p: '14 900 ₽', i: l === '1' ? '35 000 – 50 000 ₽/мес.' : '70 000 – 110 000 ₽/мес.' },
    manager: { t: 'Менеджер маркетплейсов: Ozon + WB', p: '29 900 ₽', i: l === '1' ? '45 000 – 65 000 ₽/мес.' : '90 000 – 140 000 ₽/мес.' },
    analyst: { t: 'Аналитика маркетплейсов и управление ДРР', p: '24 900 ₽', i: l === '1' ? '50 000 – 75 000 ₽/мес.' : '100 000 – 160 000 ₽/мес.' },
    seller: { t: 'Селлер с нуля: запуск собственного магазина', p: '49 900 ₽', i: l === '1' ? 'от 120 000 ₽ прибыли' : 'от 250 000 ₽ прибыли' }
  };
  var d = Reflect.get(map, r) || map.manager;
  c.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><span style="font-size:12px;font-weight:700;color:#1d4ed8;">РЕКОМЕНДУЕМАЯ ПРОГРАММА:</span><h3 style="margin:4px 0;">' + d.t + '</h3><p style="margin:0;">Прогноз дохода: <strong style="color:#0f766e;">' + d.i + '</strong> • Стоимость: <strong>' + d.p + '</strong></p></div><a href="checkout.html?course=' + r + '" class="btn b-blue">Начать обучение</a></div>';
};

window.addEventListener('DOMContentLoaded', function() {
  calcIncome();
  var cards = document.querySelectorAll('#courses .card');
  if (cards.length > 4) {
    cards.item(2).remove();
    cards.item(3).remove();
  }
  if (!localStorage.getItem('tp_ck_ok')) {
    var bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;bottom:16px;left:16px;right:16px;max-width:680px;margin:0 auto;background:#0f172a;color:#fff;padding:14px 20px;border-radius:14px;z-index:9999;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;font-size:13px;';
    bar.innerHTML = '<span>Мы используем cookie по <a href="privacy.html" style="color:#60a5fa;text-decoration:underline;">152-ФЗ</a>.</span><button type="button" onclick="localStorage.setItem(\'tp_ck_ok\',\'1\');this.parentNode.remove();" class="btn btn-sm b-teal">Принять</button>';
    document.body.appendChild(bar);
  }
});
