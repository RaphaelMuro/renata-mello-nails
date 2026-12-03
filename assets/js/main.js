(function(){
  'use strict';
  var PHONE = '5537988383193';
  function wa(msg){ return 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg); }
  document.querySelectorAll('.js-wa').forEach(function(a){
    a.href = wa(a.dataset.msg || 'Olá, Renata!');
    a.target = '_blank'; a.rel = 'noopener';
  });
  requestAnimationFrame(function(){ document.documentElement.classList.add('ready'); document.body.classList.add('ready'); });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('on'); io.unobserve(e.target); } });
  },{rootMargin:'0px 0px -8% 0px',threshold:.08}) : null;
  document.querySelectorAll('.reveal').forEach(function(el){ io ? io.observe(el) : el.classList.add('on'); });
  var nav = document.getElementById('nav'), fl = document.getElementById('waFloat'), bar = document.getElementById('actionbar');
  function onScroll(){
    var y = window.scrollY;
    nav.classList.toggle('scrolled', y > 20);
    var past = y > window.innerHeight * .7;
    fl.classList.toggle('show', past);
    bar.classList.toggle('show', past);
  }
  window.addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var mb = document.getElementById('menuBtn'), dr = document.getElementById('drawer');
  function setMenu(open){
    mb.setAttribute('aria-expanded', open); mb.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    dr.classList.toggle('open', open); dr.setAttribute('aria-hidden', !open);
    document.body.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  mb.addEventListener('click', function(){ setMenu(mb.getAttribute('aria-expanded') !== 'true'); });
  dr.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ setMenu(false); }); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') { setMenu(false); closeLb(); } });
  var sched = {0:null,1:[450,1320],2:[450,1320],3:[450,1320],4:[450,1320],5:[450,1320],6:[420,780]};
  var now = new Date(new Date().toLocaleString('en-US',{timeZone:'America/Sao_Paulo'}));
  var d = now.getDay(), m = now.getHours()*60 + now.getMinutes();
  var row = document.querySelector('#hours tr[data-d="'+d+'"]'); if(row) row.classList.add('today');
  var st = document.getElementById('status'), stTxt = st.querySelector('span');
  var names = ['domingo','segunda','terça','quarta','quinta','sexta','sábado'];
  function fmt(x){ var h = Math.floor(x/60), mm = x%60; return h + 'h' + (mm ? String(mm).padStart(2,'0') : ''); }
  var t = sched[d];
  if(t && m >= t[0] && m < t[1]){ st.classList.add('open'); stTxt.textContent = 'Aberto agora · fecha às ' + fmt(t[1]); }
  else {
    st.classList.add('closed');
    if(t && m < t[0]) stTxt.textContent = 'Fechado · abre hoje às ' + fmt(t[0]);
    else { var n = (d+1)%7; while(!sched[n]) n = (n+1)%7; stTxt.textContent = 'Fechado · abre ' + (n === (d+1)%7 ? 'amanhã' : names[n]) + ' às ' + fmt(sched[n][0]); }
  }
  document.getElementById('yr').textContent = now.getFullYear();
  var imgs = Array.prototype.slice.call(document.querySelectorAll('#gal img')), lb = document.getElementById('lb'), lbImg = document.getElementById('lbImg'), idx = 0, lastFocus;
  function show(i){ idx = (i + imgs.length) % imgs.length; var s = imgs[idx]; lbImg.src = s.src.replace('w=700','w=1600'); lbImg.alt = s.alt; }
  function openLb(i){ lastFocus = document.activeElement; show(i); lb.classList.add('open'); document.body.style.overflow='hidden'; document.getElementById('lbClose').focus(); }
  function closeLb(){ if(!lb.classList.contains('open')) return; lb.classList.remove('open'); document.body.style.overflow=''; if(lastFocus) lastFocus.focus(); }
  imgs.forEach(function(im,i){ im.parentNode.addEventListener('click', function(){ openLb(i); }); });
  document.getElementById('lbClose').onclick = closeLb;
  document.getElementById('lbPrev').onclick = function(){ show(idx-1); };
  document.getElementById('lbNext').onclick = function(){ show(idx+1); };
  lb.addEventListener('click', function(e){ if(e.target === lb) closeLb(); });
  document.addEventListener('keydown', function(e){ if(!lb.classList.contains('open')) return; if(e.key==='ArrowLeft') show(idx-1); if(e.key==='ArrowRight') show(idx+1); });
  document.getElementById('bookForm').addEventListener('submit', function(e){
    e.preventDefault();
    var nome = document.getElementById('fNome').value.trim().slice(0, 60);
    var serv = Array.prototype.map.call(document.querySelectorAll('.chips input:checked'), function(c){ return c.value; });
    var ok = true;
    document.getElementById('eNome').textContent = nome ? '' : 'Digite seu nome.';
    document.getElementById('eServ').textContent = serv.length ? '' : 'Escolha pelo menos um serviço.';
    if(!nome){ ok = false; document.getElementById('fNome').focus(); }
    else if(!serv.length){ ok = false; document.getElementById('s1').focus(); }
    if(!ok) return;
    var msg = 'Olá, Renata! Meu nome é ' + nome + '.\nGostaria de agendar: ' + serv.join(', ') +
      '.\nDia: ' + document.getElementById('fDia').value + ' · Período: ' + document.getElementById('fPer').value + '.';
    var obs = document.getElementById('fObs').value.trim().slice(0, 400); if(obs) msg += '\nObs.: ' + obs;
    window.open(wa(msg), '_blank', 'noopener');
  });
  var mapBtn = document.getElementById('mapBtn');
  if(mapBtn) mapBtn.addEventListener('click', function(){
    var box = mapBtn.closest('.map');
    var f = document.createElement('iframe');
    f.title = 'Mapa: Renata Mello Nails, R. Olinda, 298, Bom Pastor, Divinópolis';
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = 'https://maps.google.com/maps?q=Renata%20Mello%20Nails%2C%20R.%20Olinda%2C%20298%20-%20Bom%20Pastor%2C%20Divin%C3%B3polis%20-%20MG&z=16&output=embed';
    box.appendChild(f);
    box.classList.add('loaded');
    f.focus();
  });
})();
