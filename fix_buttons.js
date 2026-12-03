window.addEventListener('DOMContentLoaded', function() {
  if (typeof calcIncome === 'function') calcIncome();
  if (typeof renderHomeCourses === 'function') renderHomeCourses();

  document.addEventListener('click', function(e) {
    const btn = e.target.closest('button, a');
    if (!btn) return;
    const txt = (btn.textContent || '').trim();
    if (txt === 'Личный кабинет' || txt === 'Пройти бесплатный урок-тренажер') {
      e.preventDefault();
      if (typeof go === 'function') go('cab');
    } else if (txt === 'Вход для руководителя школы') {
      e.preventDefault();
      if (typeof go === 'function') go('adm');
    } else if (txt === 'Оформить подарочный сертификат') {
      e.preventDefault();
      if (typeof openGift === 'function') openGift();
    } else if (txt === 'Оформить наставничество') {
      e.preventDefault();
      if (typeof openBuy === 'function') openBuy('mentoring');
    } else if (txt === 'Оформить доступ для команды') {
      e.preventDefault();
      if (typeof openBuy === 'function') openBuy('b2b5');
    }
  });
});
