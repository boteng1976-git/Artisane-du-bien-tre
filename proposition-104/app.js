(function(){
  /* apparition douce des grands titres */
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}

  /* menu mobile */
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    n.addEventListener('click',function(e){if(e.target.closest('a')&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus()}})}

  /* quiz d'orientation */
  var qrows=document.getElementById('qrows'),qres=document.getElementById('qres');
  if(qrows&&qres&&window.DATA){
    var DATA=window.DATA,QZ=DATA.QZ,state=[0,0,0,0];
    var BK={'#reconnexion':'https://calendar.app.google/ktmoR72SQwgZzDju8','#reiki':'https://my.weezevent.com/seance-reiki-usui','#kobido':'https://my.weezevent.com/massage-kobido-1','#decouverte':'https://calendar.app.google/ktmoR72SQwgZzDju8'};
    var PG={'#reconnexion':'reconnexion.html','#reiki':'reiki-usui.html','#kobido':'massage-kobido.html','#decouverte':'seance-decouverte.html'};
    function esc(x){return String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
    function draw(){
      qrows.innerHTML=QZ.map(function(q,i){var v=state[i];
        return '<div class="qr"><h2>'+esc(q.t)+'</h2><p class="hint">'+esc(v?q.h[v]:q.h[0])+'</p><div class="qb" role="group" aria-label="'+esc(q.t)+', de 1 à 4">'+[1,2,3,4].map(function(k){return '<button type="button" data-i="'+i+'" data-k="'+k+'" aria-pressed="'+(v===k)+'" aria-label="'+k+'">'+k+'</button>'}).join('')+'</div></div>'}).join('');
      var done=state.every(function(x){return x>0}),score=state.reduce(function(a,b){return a+b},0);
      if(!done){qres.className='qres todo';qres.innerHTML='<p>Note les 4 points pour voir le soin conseillé.</p>';return}
      var r=score<=8?DATA.res[0]:score<=10?DATA.res[1]:score<=13?DATA.res[2]:DATA.res[3];
      qres.className='qres';
      qres.innerHTML='<p class="sc">Ton score : '+score+' sur 16</p><h3>'+esc(r.name)+'</h3><p class="why">'+esc(r.why)+'</p><div class="acts"><a class="btn" href="'+(BK[r.href]||r.href)+'" target="_blank" rel="noopener noreferrer">Réserver</a><a class="btn out" href="'+(PG[r.href]||'index.html#services')+'">En savoir plus</a><button type="button" class="btn out" id="qreset">Refaire le quiz</button></div>';
      document.getElementById('qreset').addEventListener('click',function(){state=[0,0,0,0];draw()});
      requestAnimationFrame(function(){var rc=qres.getBoundingClientRect(),top=(document.querySelector('.hd')?document.querySelector('.hd').offsetHeight:70)+8,bot=window.innerHeight-24;
        if(rc.top<top||rc.bottom>bot){qres.scrollIntoView({behavior:'smooth',block:'center'})}});
    }
    qrows.addEventListener('click',function(e){var bt=e.target.closest('button[data-k]');if(!bt)return;state[+bt.dataset.i]=+bt.dataset.k;draw();var nb=qrows.querySelector('button[data-i="'+bt.dataset.i+'"][data-k="'+bt.dataset.k+'"]');if(nb)nb.focus({preventScroll:true})});
    draw();
  }

  /* formulaire de contact (ouvre la messagerie, sans serveur) */
  var f=document.getElementById('f'),fo=document.getElementById('fo');
  if(f&&fo){f.addEventListener('submit',function(e){
    e.preventDefault();
    var p=f.p.value.trim(),n2=f.n.value.trim(),m=f.m.value.trim(),t=f.t.value.trim(),tel=f.tel.value.trim();
    var bad=[];[['p',!p],['m',!m||!/^\S+@\S+\.\S+$/.test(m)],['t',!t],['c',!f.c.checked]].forEach(function(x){var el=f[x[0]];el.setAttribute('aria-invalid',x[1]?'true':'false');if(x[1])bad.push(el)});
    if(bad.length){bad[0].focus();fo.textContent='Merci de remplir les champs marqués d\'un astérisque, avec une adresse e-mail valide, et d\'accepter l\'utilisation de tes données.';return}
    ['p','m','t','c'].forEach(function(k){f[k].removeAttribute('aria-invalid')});
    fo.textContent='Ton application de messagerie s\'ouvre. Envoie le mail pré-rempli. Si rien ne s\'ouvre, écris-moi directement à aurelie.artisanedubienetre@gmail.com.';
    window.location.href='mailto:aurelie.artisanedubienetre@gmail.com?subject='+encodeURIComponent('Message depuis le site, de '+p)+'&body='+encodeURIComponent(t+'\n\n'+p+(n2?' '+n2:'')+'\n'+m+(tel?'\n'+tel:''));
  })}

  /* section courante dans le menu */
  var links=[].slice.call(document.querySelectorAll('.nav a[href*="index.html#"]'));
  if(links.length&&document.getElementById('approche')&&'IntersectionObserver' in window){
    var map={};links.forEach(function(a){map[a.getAttribute('href').split('#')[1]]=a});
    var so=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(a){a.removeAttribute('aria-current')});var a=map[x.target.id];if(a)a.setAttribute('aria-current','true')}})},{rootMargin:'-40% 0px -55% 0px'});
    Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)so.observe(el)});
  }
})();
/* barre de réservation mobile : visible après l'accueil, masquée près du formulaire de contact */
(function(){var m=document.querySelector('.mbar');if(!m)return;
  function upd(){var y=window.pageYOffset||document.documentElement.scrollTop;var c=document.getElementById('contact');var inC=false;if(c){var r=c.getBoundingClientRect();inC=r.top<window.innerHeight*0.6}
    var n=document.getElementById('nav');var open=n&&n.classList.contains('open');
    m.classList.toggle('on',y>360&&!inC&&!open)}
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);document.addEventListener('click',function(){setTimeout(upd,0)});upd()})();


/* mobile : blocs à faire glisser horizontalement, avec repères (points) */
(function(){
  var mq=window.matchMedia('(max-width:700px)');
  var defs=[['.sgrid.four','Services'],['.quotes','Avis'],['.wrapw .way','Étapes de l’accompagnement']];
  var built=[];
  function build(){
    defs.forEach(function(d){document.querySelectorAll(d[0]).forEach(function(c){
      if(c.dataset.cz)return;c.dataset.cz='1';
      var items=Array.prototype.slice.call(c.children);if(items.length<2)return;
      var dots=document.createElement('div');dots.className='cdots';dots.setAttribute('aria-hidden','true');
      items.forEach(function(){dots.appendChild(document.createElement('i'))});
      c.insertAdjacentElement('afterend',dots);
      function upd(){var l=c.scrollLeft,best=0,bd=1e9;items.forEach(function(it,i){var dd=Math.abs(it.offsetLeft-c.offsetLeft-l-parseFloat(getComputedStyle(c).paddingLeft||0));if(dd<bd){bd=dd;best=i}});
        if(c.scrollLeft+c.clientWidth>=c.scrollWidth-4)best=items.length-1;
        Array.prototype.forEach.call(dots.children,function(n,i){n.classList.toggle('on',i===best)})}
      c.addEventListener('scroll',upd,{passive:true});upd();
      built.push({c:c,label:d[1]});
    })});
    sync();
  }
  function sync(){built.forEach(function(b){if(mq.matches){b.c.setAttribute('tabindex','0');b.c.setAttribute('role','region');b.c.setAttribute('aria-label',b.label+' : faire défiler horizontalement')}else{b.c.removeAttribute('tabindex');b.c.removeAttribute('role');b.c.removeAttribute('aria-label')}})}
  build();
  if(mq.addEventListener)mq.addEventListener('change',sync);else if(mq.addListener)mq.addListener(sync);
})();

/* encarts de presse : flèches précédent / suivant (boucle), compteur */
(function(){
  var box=document.querySelector('.prs');if(!box)return;
  var tr=box.querySelector('.ptrack'),sl=tr.children,n=sl.length,cur=document.getElementById('pcur');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function idx(){return Math.max(0,Math.min(n-1,Math.round(tr.scrollLeft/tr.clientWidth)))}
  function go(i){tr.scrollTo({left:i*tr.clientWidth,behavior:reduce?'auto':'smooth'})}
  function upd(){if(cur)cur.textContent=idx()+1}
  box.querySelector('.prev').addEventListener('click',function(){var i=idx();go(i===0?n-1:i-1)});
  box.querySelector('.next').addEventListener('click',function(){var i=idx();go(i===n-1?0:i+1)});
  tr.addEventListener('scroll',function(){window.requestAnimationFrame(upd)},{passive:true});
  tr.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();box.querySelector('.next').click()}else if(e.key==='ArrowLeft'){e.preventDefault();box.querySelector('.prev').click()}});
  window.addEventListener('resize',function(){tr.scrollLeft=idx()*tr.clientWidth});
})();
