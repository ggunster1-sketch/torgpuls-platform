(function(){
  var YR=new Date().getFullYear(), DT=new Date().toLocaleDateString('ru-RU'), admOk=false, curCid='manager';
  var T={
    design:{t:'Инфографика и дизайн карточек 3:4',p:14900,o:24900,m:1242,d:'2 нед • 6 мод.',s:'Стандарты 3:4, красные зоны 160 px, ретушь в Figma',q:'Стандарт ширины обложки 3:4 в пикселях?',a:'900'},
    manager:{t:'Менеджер маркетплейсов: Ozon + WB',p:29900,o:52000,m:2492,d:'4 нед • 10 мод.',s:'Логистика FBO/FBS, юнит-экономика, SEO/LSI, реклама АРК',q:'Какая модель доставки дает приоритет в поиске (FBO или FBS)?',a:'fbo'},
    analyst:{t:'Аналитика маркетплейсов и ДРР',p:24900,o:42000,m:2075,d:'3 нед • 8 мод.',s:'Воронка CTR, удержание ДРР <= 10%, ABC/XYZ-анализ',q:'8000 показов и 320 кликов. Чему равен CTR в %?',a:'4'},
    seller:{t:'Селлер с нуля: запуск магазина',p:49900,o:84000,m:4158,d:'6 нед • 12 мод.',s:'Отбор ниши, Честный знак, УПД в ЭДО, вывод в ТОП-10',q:'Какой документ (3 буквы) передается в ЭДО при маркировке?',a:'упд'},
    mentoring:{t:'Персональное наставничество VIP',p:79000,o:115000,m:6583},
    b2b5:{t:'Корпоративный доступ B2B (до 5 чел.)',p:69000,o:95000,m:5750}
  };
  var DB=JSON.parse(localStorage.getItem('tp_eng2')||'null')||{u:null,users:Array.of(),reg:Array.of({cert:'TP-2026-8K4M9-W7',fio:'Верещагина Ксения Руслановна',course:'Менеджер Ozon + WB',dt:'28.11.2026'})};
  function save(){localStorage.setItem('tp_eng2',JSON.stringify(DB));}
  function box(id){var e=document.getElementById('p-'+id);if(!e){e=document.createElement('div');e.id='p-'+id;e.className='page';document.body.insertBefore(e,document.querySelector('footer'));}return e;}

  window.go=function(id){
    document.querySelectorAll('.page').forEach(function(p){p.style.display='none';});
    var e=box(id);e.style.display='block';window.scrollTo(0,0);
    if(id==='cab')renderCab();
    if(id==='adm')renderAdm();
  };

  window.calcIncome=function(){
    var c=document.getElementById('calcRes');if(!c)return;
    var r=document.getElementById('calcRole').value,l=document.getElementById('calcLoad').value,x=T.hasOwnProperty(r)?T[r]:T.manager;
    var inc={design:l=='1'?'35 000 – 50 000 ₽':'70 000 – 110 000 ₽',manager:l=='1'?'45 000 – 65 000 ₽':'90 000 – 140 000 ₽',analyst:l=='1'?'50 000 – 75 000 ₽':'100 000 – 160 000 ₽',seller:l=='1'?'от 120 000 ₽':'от 250 000 ₽'};
    var incVal=r==='design'?inc.design:(r==='analyst'?inc.analyst:(r==='seller'?inc.seller:inc.manager));
    c.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;"><div><strong>Рекомендуемый курс: '+x.t+'</strong><br>Прогноз дохода: <strong style="color:#0f766e;">'+incVal+'/мес.</strong> • Стоимость: <strong>'+x.p.toLocaleString('ru-RU')+' ₽</strong></div><button type="button" onclick="openBuy(\''+r+'\')" class="btn b-blue">Начать обучение</button></div>';
  };

  window.checkCert=function(){
    var v=document.getElementById('vIn').value.trim().toUpperCase();if(!v)return alert('Введите номер сертификата');
    var f=DB.reg.find(function(i){return i.cert===v;});
    document.getElementById('vOut').innerHTML=f?'<p style="margin-top:10px;color:#6ee7b7;">✅ Подлинный сертификат РФ! Выпускник: '+f.fio+' ('+f.course+')</p>':'<p style="margin-top:10px;color:#fca5a5;">❌ Номер '+v+' в реестре не найден.</p>';
  };

  window.openBuy=function(cid){
    curCid=cid||'manager';var x=curCid==='design'?T.design:(curCid==='analyst'?T.analyst:(curCid==='seller'?T.seller:(curCid==='mentoring'?T.mentoring:(curCid==='b2b5'?T.b2b5:T.manager))));
    box('buy').innerHTML='<div class="w" style="max-width:500px;padding:40px 20px;"><div class="box"><h2>Оформление доступа</h2><p style="color:#1d4ed8;font-weight:700;">'+x.t+'</p><h3>К оплате: '+x.p.toLocaleString('ru-RU')+' ₽</h3><label>ФИО или компания:</label><input id="bFio" placeholder="ФИО"><label>Email (логин):</label><input id="bMail" type="email" placeholder="Email"><label style="display:flex;gap:8px;font-weight:400;font-size:12px;margin:10px 0;"><input type="checkbox" id="chkOf" style="width:auto;"><span>Принимаю <a href="oferta.html" target="_blank">Оферту</a> и <a href="privacy.html" target="_blank">Политику 152-ФЗ</a></span></label><button type="button" onclick="payNow()" class="btn b-blue full">Оплатить и открыть кабинет</button></div></div>';
    go('buy');
  };

  window.payNow=function(){
    var f=document.getElementById('bFio').value.trim(),m=document.getElementById('bMail').value.trim().toLowerCase();
    if(!f||!m||!document.getElementById('chkOf').checked)return alert('Заполните поля и примите Оферту');
    var c=(curCid==='mentoring'||curCid==='b2b5')?'seller':curCid,p='TP-'+Math.floor(100000+Math.random()*899999);
    var x=curCid==='design'?T.design:(curCid==='analyst'?T.analyst:(curCid==='seller'?T.seller:(curCid==='mentoring'?T.mentoring:(curCid==='b2b5'?T.b2b5:T.manager))));
    DB.u={fio:f,email:m,pass:p,cid:c,plan:x.t,paid:true,done:0,cert:''};DB.users.unshift(DB.u);save();go('cab');
  };

  window.openGift=function(){
    box('buy').innerHTML='<div class="w" style="max-width:500px;padding:40px 20px;"><div class="box"><h2>Подарочный сертификат А4 (100% оплата курса)</h2><label>Курс:</label><select><option>Менеджер Ozon + WB — 29 900 ₽</option><option>Инфографика 3:4 — 14 900 ₽</option><option>Аналитика и ДРР — 24 900 ₽</option><option>Селлер с нуля — 49 900 ₽</option></select><label>ФИО получателя:</label><input id="gTo" placeholder="Кому дарите"><label>Ваш Email:</label><input id="gMail" type="email" placeholder="Email для сертификата"><button type="button" onclick="alert(\'Подарочный сертификат оформлен и отправлен на почту!\');go(\'home\');" class="btn b-gold full">Оформить подарок</button></div></div>';
    go('buy');
  };

  window.renderCab=function(msg){
    var b=box('cab');
    if(!DB.u){
      b.innerHTML='<div class="w" style="max-width:460px;padding:50px 20px;"><div class="box"><h2>Вход в учебный кабинет</h2><label>Email:</label><input id="lM" type="email" placeholder="Email"><label>Пароль:</label><input id="lP" type="password" placeholder="Пароль"><button type="button" onclick="var f=DB.users.find(function(x){return x.email===document.getElementById(\'lM\').value.trim().toLowerCase()&&x.pass===document.getElementById(\'lP\').value.trim();});if(!f)return alert(\'Неверный логин/пароль\');DB.u=f;save();renderCab();" class="btn b-blue full" style="margin-bottom:12px;">Войти</button><p style="font-size:12px;color:#64748b;margin-bottom:8px;">Бесплатный пробный доступ (Модуль 1):</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><button type="button" onclick="DB.u={fio:\'Гость (Демо)\',email:\'demo\',cid:\'manager\',paid:false,done:0,cert:\'\'};save();renderCab();" class="btn btn-sm b-teal">Демо: Менеджер</button><button type="button" onclick="DB.u={fio:\'Гость (Демо)\',email:\'demo\',cid:\'design\',paid:false,done:0,cert:\'\'};save();renderCab();" class="btn btn-sm b-teal">Демо: Дизайн</button><button type="button" onclick="DB.u={fio:\'Гость (Демо)\',email:\'demo\',cid:\'analyst\',paid:false,done:0,cert:\'\'};save();renderCab();" class="btn btn-sm b-teal">Демо: Аналитика</button><button type="button" onclick="DB.u={fio:\'Гость (Демо)\',email:\'demo\',cid:\'seller\',paid:false,done:0,cert:\'\'};save();renderCab();" class="btn btn-sm b-teal">Демо: Селлер</button></div></div></div>';
      return;
    }
    var u=DB.u,c=u.cid==='design'?T.design:(u.cid==='analyst'?T.analyst:(u.cid==='seller'?T.seller:T.manager));
    var certHtml=u.cert?'<div class="box" style="border:2px solid #0f766e;"><h3 style="color:#0f766e;">🎓 Сертификат РФ: № '+u.cert+'</h3><div id="printCert" class="cert-a4"><div class="cert-frame"><div class="cert-h1">СЕРТИФИКАТ</div><div class="cert-fio">'+u.fio.toUpperCase()+'</div><p>Программа: <strong>'+(u.plan||c.t)+'</strong> • Дата: '+DT+'</p></div></div><button type="button" onclick="window.print()" class="btn b-gold">Скачать PDF</button></div>':'';
    b.innerHTML='<div class="w" style="padding:30px 20px;"><div style="background:#0f172a;color:#fff;padding:20px;border-radius:14px;margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;"><div><h2 style="color:#fff;">Ученик: '+u.fio+'</h2><p style="color:#93c5fd;margin:0;">Курс: '+(u.plan||c.t)+'</p></div><button type="button" onclick="DB.u=null;save();renderCab();" class="btn btn-sm b-dark">Выйти</button></div>'+(msg?'<div style="padding:12px;background:#eff6ff;color:#1e3a8a;border-radius:8px;margin-bottom:14px;font-weight:700;">'+msg+'</div>':'')+certHtml+'<div class="box"><h3>Практикум по программе</h3><div class="wb-screen"><p><strong>Программа:</strong> '+c.s+'</p></div><p style="font-weight:700;">Задание: '+c.q+'</p><input id="tAns" placeholder="Ваш ответ"><button type="button" onclick="var v=document.getElementById(\'tAns\').value.trim().toLowerCase();if(!v.includes(\''+c.a+'\'))return renderCab(\'❌ Проверьте ответ и попробуйте снова\');if(!DB.u.paid)return renderCab(\'✅ Верно! Полный доступ и экзамен откроются после оплаты курса.\');DB.u.cert=\'TP-\'+YR+\'-\'+Math.floor(10000+Math.random()*89999)+\'-RF\';DB.reg.unshift({cert:DB.u.cert,fio:DB.u.fio,course:DB.u.plan||c.t,dt:DT});save();renderCab(\'🎉 Поздравляем! Аттестация пройдена, сертификат № \'+DB.u.cert+\' выпущен!\');" class="btn b-teal">Проверить решение</button></div></div>';
  };

  window.renderAdm=function(msg){
    var b=box('adm');
    if(!admOk){
      b.innerHTML='<div class="w" style="max-width:400px;padding:50px 20px;"><div class="box"><h3>Панель руководителя школы</h3><input id="aPwd" type="password" placeholder="Пароль (123456)"><button type="button" onclick="if(document.getElementById(\'aPwd\').value===\'123456\'){admOk=true;renderAdm();}else{alert(\'Неверный пароль\');}" class="btn b-gold full">Войти в админку</button></div></div>';
      return;
    }
  var list=DB.users.map(function(x){return ''+x.fio+' ('+x.email+') • Пароль: '+x.pass+'';}).join('')||'Учеников пока нет.';
b.innerHTML='Выдать доступ ученику'+(msg?''+msg+'':'')+'Менеджер Ozon + WBИнфографика 3:4Аналитика и ДРРСеллер с нуляОткрыть доступ🧪 Тест-кабинет руководителяУченики ('+DB.users.length+')'+list+'';
};
var hc=document.getElementById('homeCourses');
if(hc){
hc.innerHTML=Array.of(T.design,T.manager,T.analyst,T.seller).map(function(c,idx){
var k=idx===0?'design':(idx===1?'manager':(idx===2?'analyst':'seller'));
return ''+c.d+''+c.t+''+c.s+''+c.p.toLocaleString('ru-RU')+' ₽ '+c.o.toLocaleString('ru-RU')+' ₽Рассрочка 0% от '+c.m.toLocaleString('ru-RU')+' ₽/мес.Оформить доступ';
}).join('');
}
calcIncome();
var h=location.hash.replace('#','');
if(h==='gift')openGift();else if(h.indexOf('buy=')===0)openBuy(h.split('=')[1]);else if(h==='cab'||h==='adm')go(h);
})();
