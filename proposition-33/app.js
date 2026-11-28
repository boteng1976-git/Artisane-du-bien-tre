(function(){
  /* apparition douce des grands titres */
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})}

  /* menu mobile */
  var b=document.getElementById('burger'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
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
        return '<div class="qr"><h3>'+esc(q.t)+'</h3><p class="hint">'+esc(v?q.h[v]:q.h[0])+'</p><div class="qb" role="group" aria-label="'+esc(q.t)+', de 1 à 4">'+[1,2,3,4].map(function(k){return '<button type="button" data-i="'+i+'" data-k="'+k+'" aria-pressed="'+(v===k)+'" aria-label="'+k+'">'+k+'</button>'}).join('')+'</div></div>'}).join('');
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
    if(!p||!m||!t||!f.c.checked||!/^\S+@\S+\.\S+$/.test(m)){fo.textContent='Merci de remplir les champs marqués d\'un astérisque, avec une adresse e-mail valide, et d\'accepter l\'utilisation de tes données.';return}
    fo.textContent='Ton application de messagerie s\'ouvre. Envoie le mail pré-rempli. Si rien ne s\'ouvre, écris-moi directement à aurelie.artisanedubienetre@gmail.com.';
    window.location.href='mailto:aurelie.artisanedubienetre@gmail.com?subject='+encodeURIComponent('Message depuis le site, de '+p)+'&body='+encodeURIComponent(t+'\n\n'+p+(n2?' '+n2:'')+'\n'+m+(tel?'\n'+tel:''));
  })}
})();
