/* benn · site v2 : menu, diaporama, « par où commencer », parcours par secteur, réalisations, fiche dans un téléphone,
   formulaires (le message est préparé pour WhatsApp ou l'e-mail : rien n'est envoyé à un serveur).
   v2 : en-tête qui se range, indicateur glissant des onglets, compteurs, fût du diaporama qui se remplit. */
(()=>{'use strict';
const D=window.BD||{};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store=s=>({get(k){try{return s.getItem(k)}catch(e){return null}},set(k,v){try{s.setItem(k,v)}catch(e){}},del(k){try{s.removeItem(k)}catch(e){}}});
let ses,loc;try{ses=store(sessionStorage);loc=store(localStorage)}catch(e){const m={};ses=loc={get:k=>m[k]||null,set:(k,v)=>{m[k]=v},del:k=>{delete m[k]}}}
const HELLO='Bonjour benn, je vous écris depuis votre site.';
const wa=(t,n)=>'https://wa.me/'+(n||D.wa)+'?text='+encodeURIComponent(t);
const mailto=(s,t)=>'mailto:'+(D.email||'')+'?subject='+encodeURIComponent('[benn] '+s)+'&body='+encodeURIComponent(t);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* le secteur choisi suit le visiteur : parcours, « Pour qui », demande de devis */
const SECT={gc:'Grands comptes',inst:'Institutions et ONG',com:'Restaurants et commerces',immo:'Promoteurs et agences immobilières',hotel:'Hôtellerie',event:'Événementiel et salons'};
const JOB_SECT={resto:'com',commerce:'com',hotel:'hotel',promoteur:'immo',agence:'immo',services:'gc',institution:'inst'};
const sect={get:()=>loc.get('benn-secteur'),set:v=>loc.set('benn-secteur',v)};

/* ---------- en-tête, menu ---------- */
const hd=$('#hd');
/* v2.1 (Julien) : l'en-tête reste toujours affiché, qu'on monte ou qu'on descende ; un filet apparaît dès qu'on a défilé */
const onScroll=()=>{if(hd)hd.classList.toggle('solid',scrollY>8)};
addEventListener('scroll',onScroll,{passive:true});

/* ---------- v2.1 : mode sombre (choix gardé sur l'appareil) ---------- */
const root=document.documentElement,tb=$('#theme'),tmeta=$('meta[name="theme-color"]');
const setTheme=(t,save)=>{root.dataset.theme=t;if(tb)tb.setAttribute('aria-pressed',String(t==='dark'));
  if(tmeta)tmeta.content=t==='dark'?'#141414':'#F4EEE4';if(save)loc.set('benn-theme',t)};
setTheme(root.dataset.theme==='dark'?'dark':'light');
if(tb)tb.addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';
  if(document.startViewTransition&&!RM)document.startViewTransition(()=>setTheme(t,true));else setTheme(t,true)});

/* ---------- v2.1 : bouton flottant « Contact » : WhatsApp, appel, devis ---------- */
const fab=$('#fab'),fabm=$('#fab-m'),fabw=$('#fabw');
const setFab=o=>{if(!fab)return;fab.setAttribute('aria-expanded',String(o));fabm.hidden=!o;fabw.classList.toggle('open',o)};
if(fab){fab.addEventListener('click',e=>{e.stopPropagation();setFab(fabm.hidden)});
  document.addEventListener('click',e=>{if(!fabm.hidden&&!fabw.contains(e.target))setFab(false)});
  addEventListener('keydown',e=>{if(e.key==='Escape'&&!fabm.hidden){setFab(false);fab.focus()}});
  $$('a',fabm).forEach(a=>a.addEventListener('click',()=>setFab(false)))}
const ddb=$('.dd-b'),ddp=$('#dd-poles');
const setDD=o=>{if(!ddb)return;ddb.setAttribute('aria-expanded',String(o));ddp.hidden=!o};
if(ddb){ddb.addEventListener('click',e=>{e.stopPropagation();setDD(ddp.hidden)});
  document.addEventListener('click',e=>{if(!ddp.hidden&&!ddp.contains(e.target))setDD(false)})}
const bg=$('#burger'),mm=$('#mm');
const setMM=o=>{if(!bg)return;bg.setAttribute('aria-expanded',String(o));bg.textContent=o?'Fermer':'Menu';mm.hidden=!o;document.body.style.overflow=o?'hidden':''};
if(bg){bg.addEventListener('click',()=>setMM(mm.hidden));$$('a',mm).forEach(a=>a.addEventListener('click',()=>setMM(false)));
  addEventListener('resize',()=>{if(innerWidth>=1040&&!mm.hidden)setMM(false)})}
addEventListener('keydown',e=>{if(e.key!=='Escape')return;setDD(false);if(mm&&!mm.hidden){setMM(false);bg.focus()}});
onScroll();

/* ---------- accueil : diaporama (au doigt, au clavier, pause) ---------- */
const hs=$('#hshow');
if(hs){
  const sl=$$('.hsl',hs),dots=$$('.hs-dot'),pb=$('.hs-pause'),ctl=$('.hs-ctl');let i=0,t=null,st=null,paused=RM;
  /* v2 : le fût du point actif se remplit en 5,5 s ; arrêté ou en pause, il reste plein */
  const fill=()=>{if(!ctl)return;ctl.classList.remove('run');if(t){void ctl.offsetWidth;ctl.classList.add('run')}};
  const mark=()=>{sl.forEach((s,k)=>s.setAttribute('aria-hidden',String(k!==i)));
    dots.forEach((d,k)=>{d.classList.toggle('is-on',k===i);if(k===i)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current')});fill()};
  /* défilement natif : on fait glisser la bande ; du dernier au premier, le retour est immédiat */
  const go=n=>{const wrap=n<0||n>=sl.length;i=(n+sl.length)%sl.length;hs.scrollTo({left:i*hs.clientWidth,behavior:RM||wrap?'auto':'smooth'});mark()};
  hs.addEventListener('scroll',()=>{clearTimeout(st);st=setTimeout(()=>{const k=Math.round(hs.scrollLeft/hs.clientWidth);if(k!==i){i=k;mark()}},90)},{passive:true});
  const stop=()=>{clearInterval(t);t=null;fill()};
  const play=()=>{clearInterval(t);t=null;if(!paused&&!document.hidden)t=setInterval(()=>go(i+1),5500);fill()};
  dots.forEach((d,k)=>d.addEventListener('click',()=>{go(k);play()}));
  const sync=()=>{if(pb)pb.setAttribute('aria-pressed',String(paused))};
  if(pb)pb.addEventListener('click',()=>{paused=!paused;sync();play()});
  hs.addEventListener('mouseenter',stop);hs.addEventListener('mouseleave',play);
  hs.addEventListener('touchstart',stop,{passive:true});hs.addEventListener('touchend',play,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else play()});
  addEventListener('resize',()=>hs.scrollTo({left:i*hs.clientWidth,behavior:'auto'}));
  hs.tabIndex=0;
  hs.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(i+1);play()}else if(e.key==='ArrowLeft'){e.preventDefault();go(i-1);play()}});
  mark();sync();play();
}

/* ---------- liens WhatsApp ---------- */
$$('[data-wa]').forEach(a=>{a.href=wa(a.dataset.wa||HELLO)});
$$('[data-tarifs]').forEach(a=>{a.href=wa(D.tarifs)});

/* ---------- copier ---------- */
async function copyText(t,btn){
  let ok=false;
  try{await navigator.clipboard.writeText(t);ok=true}catch(e){
    try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();ok=document.execCommand('copy');ta.remove()}catch(_){}}
  if(btn){const o=btn.textContent;btn.textContent=ok?'Copié':'Sélectionnez le texte à la main';setTimeout(()=>{btn.textContent=o},1800)}
}
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>copyText($('#'+b.dataset.copy).textContent,b)));

/* ---------- par où commencer (accueil) ---------- */
const so=$('#sol-out');
if(so){
  const tiles=$$('[data-goal],[data-job]');
  const render=(label,recs,typ,btn)=>{
    tiles.forEach(t=>t.classList.toggle('is-on',t===btn));
    let h='<p class="sol-for">'+esc(label)+'</p><h3 class="h3" tabindex="-1">Nos recommandations</h3><div class="recs">'+
      recs.map(r=>'<div class="rec" data-p="'+esc(D.num[r[0]])+'"><small>'+esc(D.pn[r[0]])+'</small><b>'+esc(r[1])+'</b><span>'+esc(r[2])+'</span></div>').join('')+'</div>';
    if(typ==='institution')h+='<p class="note">Le <a href="grands-comptes.html">programme grands comptes</a> vous concerne : un interlocuteur dédié, de la stratégie à la pose.</p>';
    h+='<p class="note">Les cartes de visite digitales de vos équipes ? C’est <a href="'+esc(D.logcard)+'" target="_blank" rel="noopener">LogCard</a>, notre marque sœur.</p>';
    h+='<div class="row"><a class="btn" id="sol-devis" href="contact.html#devis">Un devis pour ces solutions</a><a class="btn btn-2" id="sol-wa" href="#" target="_blank" rel="noopener">Écrire sur WhatsApp</a></div>';
    so.innerHTML=h;so.hidden=false;
    const txt='Solutions repérées sur votre site : '+recs.map(r=>r[1]).join(', ')+'.';
    $('#sol-wa').href=wa('Bonjour benn. '+txt);
    $('#sol-devis').addEventListener('click',()=>ses.set('benn-projet',txt+' '));
    so.querySelector('h3').focus({preventScroll:true});
    const r=so.getBoundingClientRect();if(r.top>innerHeight*.72||r.top<0)so.scrollIntoView({block:'start',behavior:RM?'auto':'smooth'})};
  $$('[data-goal]').forEach(b=>b.addEventListener('click',()=>render('Votre objectif : '+b.textContent.trim(),D.prio[b.dataset.goal],'',b)));
  $$('[data-job]').forEach(b=>b.addEventListener('click',()=>{const k=b.dataset.job,s=D.sect[k];if(JOB_SECT[k])sect.set(JOB_SECT[k]);let recs=D.prio[D.mprio[k]].slice();
    if(s)recs=[s].concat(recs.filter(r=>r[1]!==s[1]&&r[0]!==s[0]));
    render('Votre métier : '+D.mname[k],recs.slice(0,3),b.dataset.type,b)}));
}

/* ---------- fenêtre : photo, vidéo, démonstration ---------- */
const lb=$('#lb');
if(lb){
  const m=$('#lb-m'),close=()=>{if(typeof lb.close==='function')lb.close();else lb.removeAttribute('open')};
  $$('[data-close]',lb).forEach(b=>b.addEventListener('click',close));
  lb.addEventListener('click',e=>{if(e.target===lb)close()});
  lb.addEventListener('close',()=>{m.innerHTML=''});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-lb]');if(!b)return;
    const k=b.dataset.lb,src=b.dataset.src,t=b.dataset.title||'';
    $('#lb-t').textContent=t;$('#lb-x').textContent=b.dataset.text||'';
    m.innerHTML=k==='video'?'<video controls controlslist="nodownload noplaybackrate" disablepictureinpicture disableremoteplayback playsinline preload="metadata" poster="'+esc(b.dataset.poster||'')+'"><source src="'+esc(src)+'" type="video/mp4">Votre navigateur ne lit pas cette vidéo.</video>'
      :'<img src="'+esc(src)+'" alt="'+esc(t)+'" draggable="false">';
    $('#lb-devis').onclick=()=>ses.set('benn-projet','Un projet dans l’esprit de « '+t.replace(' · projet fictif','')+' » : ');
    if(typeof lb.showModal==='function')lb.showModal();else lb.setAttribute('open','')});
}

/* ---------- réalisations : tri ---------- */
const rg=$('#rgrid');
if(rg)$$('[data-rf]').forEach(b=>b.addEventListener('click',()=>{const f=b.dataset.rf;
  $$('[data-rf]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
  $$('.rt',rg).forEach(t=>{t.hidden=!(f==='all'||t.dataset.cat===f)})}));

/* ---------- formulaires ---------- */
/* v5 : le bouton e-mail existe seulement si une adresse est réglée ; D.form (facultatif) reçoit aussi la demande */
const T0=Date.now(),SENT={};
function post(k,subj,msg){
  if(!D.form||SENT[k]===msg)return;SENT[k]=msg;
  const s=$('#'+k+'-sent');
  fetch(D.form,{method:'POST',body:new URLSearchParams({formulaire:k,sujet:subj,message:msg,page:location.pathname,t:String(Date.now()-T0)})})
    .then(r=>{if(r.ok&&s){s.textContent='C’est noté : votre demande nous est parvenue. Pour une réponse plus rapide, envoyez-la aussi sur WhatsApp.';s.hidden=false}})
    .catch(()=>{SENT[k]=''})}
function showOut(k,msg,subj,num){
  $('#'+k+'-msg').textContent=msg;
  const a=$('#'+k+'-wa');a.href=wa(msg,num);
  const m=$('#'+k+'-email');if(m){m.href=mailto(subj,msg);m.onclick=async e=>{e.preventDefault();if(m.dataset.busy)return;m.dataset.busy='1';const t=m.textContent;m.textContent='Envoi en cours…';const replyTo=m.closest('form')?.elements?.mail?.value?.trim()||'';try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({subject:'[benn] '+subj,message:msg,replyTo})});const j=await r.json();if(r.ok&&j.ok){m.textContent='E-mail envoyé ✓';setTimeout(()=>{$('#'+k+'-out').hidden=true;m.closest('form')?.reset();delete m.dataset.busy;m.textContent=t},1500);return}}catch(_){}delete m.dataset.busy;m.textContent=t;location.href=m.href}}
  post(k,subj,msg);
  const o=$('#'+k+'-out');o.hidden=false;o.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'});a.focus({preventScroll:true})}
const val=(f,n)=>(f.elements[n]&&f.elements[n].value||'').trim();
const fd=$('#f-devis');
if(fd){
  const svc=fd.elements.service,pro=fd.elements.projet;
  const setSvc=v=>{if([...svc.options].some(o=>o.value===v)){svc.value=v;return true}return false};
  const fromHash=()=>{const h=decodeURIComponent(location.hash.slice(1));
    if(h.startsWith('pole-'))setSvc(D.poleAll[h.slice(5)]||'');
    else if(h.startsWith('svc-')&&D.svc[h.slice(4)])setSvc(D.svc[h.slice(4)])};
  fromHash();addEventListener('hashchange',fromHash);
  const p=ses.get('benn-projet');if(p&&!pro.value){pro.value=p;ses.del('benn-projet')}
  $$('[data-need]').forEach(b=>b.addEventListener('click',()=>{setSvc(D.poleAll[b.dataset.need]);$$('[data-need]').forEach(x=>x.classList.toggle('is-on',x===b));svc.focus()}));
  fd.addEventListener('submit',e=>{e.preventDefault();if(!fd.reportValidity())return;
    const sk=sect.get();
    const msg=['Bonjour benn, je souhaite un devis.','Nom : '+val(fd,'nom'),'Prénom : '+val(fd,'prenom'),'Entreprise : '+val(fd,'entreprise'),sk&&SECT[sk]?'Secteur : '+SECT[sk]:'',
      'Téléphone ou WhatsApp : '+val(fd,'tel'),'E-mail : '+val(fd,'mail'),
      val(fd,'service')?'Service souhaité : '+val(fd,'service'):'',val(fd,'projet')?'Besoin : '+val(fd,'projet'):''].filter(Boolean).join('\n');
    showOut('d',msg,'Demande de devis'+(val(fd,'service')?' · '+val(fd,'service'):''))});
}
const fg=$('#f-gc');
if(fg)fg.addEventListener('submit',e=>{e.preventDefault();if(!fg.reportValidity())return;
  const poles=$$('input[name=poles]:checked',fg).map(x=>x.value);
  const msg=['Bonjour, je souhaite rejoindre le programme grands comptes benn.','Je suis : '+fg.elements.vous.value,'Nom : '+val(fg,'nom'),'Prénom : '+val(fg,'prenom'),
    val(fg,'fonction')?'Fonction : '+val(fg,'fonction'):'','Organisation : '+val(fg,'organisation'),'Téléphone ou WhatsApp : '+val(fg,'tel'),'E-mail : '+val(fg,'mail'),
    'Nombre de sites : '+val(fg,'sites'),val(fg,'villes')?'Villes ou régions : '+val(fg,'villes'):'',poles.length?'Pôles concernés : '+poles.join(', '):'',
    'Échéance : '+val(fg,'echeance'),'Projet : '+val(fg,'projet')].filter(Boolean).join('\n');
  showOut('g',msg,'Programme grands comptes · '+val(fg,'organisation'),D.waGC)});
const fj=$('#f-join');
if(fj)fj.addEventListener('submit',e=>{e.preventDefault();if(!fj.reportValidity())return;
  const msg=['Bonjour benn, je souhaite rejoindre l’équipe.','Nom : '+val(fj,'nom'),'Métier : '+val(fj,'metier'),val(fj,'ville')?'Ville : '+val(fj,'ville'):'',
    val(fj,'message')?'Expérience : '+val(fj,'message'):'','Téléphone ou WhatsApp : '+val(fj,'tel')].filter(Boolean).join('\n');
  showOut('j',msg,'Candidature benn · '+val(fj,'metier'))});

/* ---------- la fiche LogCard de benn, dans un téléphone, à côté ---------- */
const fp=$('#fp');
if(fp){
  const ifr=$('#fp-if');let last=null;
  const go=sec=>{const want=ifr.dataset.src+(sec?'#'+sec:'');
    if(!ifr.getAttribute('src')){ifr.src=want;return}
    try{const w=ifr.contentWindow;if(sec&&w&&typeof w.ficheOpen==='function'){w.ficheOpen(sec);return}}catch(e){}
    if(sec)ifr.src=want};
  const open=(sec,trigger)=>{last=trigger||document.activeElement;fp.hidden=false;document.documentElement.classList.add('fp-on');
    requestAnimationFrame(()=>requestAnimationFrame(()=>fp.classList.add('in')));go(sec);
    setTimeout(()=>{const x=$('.x[data-fp-close]',fp);if(x)x.focus({preventScroll:true})},80)};
  const close=()=>{fp.classList.remove('in');document.documentElement.classList.remove('fp-on');setTimeout(()=>{fp.hidden=true},RM?0:240);
    if(last&&last.focus)try{last.focus({preventScroll:true})}catch(e){}};
  document.addEventListener('click',e=>{
    const t=e.target.closest('[data-fp-open]');
    if(t){if(t.tagName.toLowerCase()==='a'&&(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1))return;e.preventDefault();open(t.getAttribute('data-fp-open')||'',t);return}
    if(e.target.closest('[data-fp-close]')){close();return}
    const g=e.target.closest('[data-fp-go]');if(g)go(g.dataset.fpGo)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!fp.hidden)close()});
}

/* ---------- « Le phygital, concrètement » : un parcours par secteur (onglets) ---------- */
const jt=$$('[data-jt]');
if(jt.length){
  /* v2 : l'indicateur (pilule encre) glisse sous l'onglet choisi */
  const ind=$('.jt-ind');
  const place=()=>{const b=jt.find(x=>x.classList.contains('is-on'));if(!ind||!b)return;
    ind.style.setProperty('--x',b.offsetLeft+'px');ind.style.setProperty('--y',b.offsetTop+'px');
    ind.style.setProperty('--w',b.offsetWidth+'px');ind.style.setProperty('--h',b.offsetHeight+'px');ind.classList.add('ok')};
  const pick=b=>{jt.forEach(x=>{const on=x===b;x.classList.toggle('is-on',on);x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;
    const p=document.getElementById('jp-'+x.dataset.jt);if(p)p.hidden=!on});place()};
  const mine=jt.find(b=>b.dataset.jt===sect.get());if(mine)pick(mine);else place();
  addEventListener('resize',place);if(document.fonts)document.fonts.ready.then(place);
  jt.forEach((b,i)=>{b.addEventListener('click',()=>{pick(b);sect.set(b.dataset.jt);const r=b.parentNode;if(r.scrollWidth>r.clientWidth)r.scrollTo({left:b.offsetLeft-r.offsetLeft-16,behavior:RM?'auto':'smooth'})});
    b.addEventListener('keydown',e=>{const n=jt.length;let k=-1;
      if(e.key==='ArrowRight')k=(i+1)%n;else if(e.key==='ArrowLeft')k=(i-1+n)%n;else if(e.key==='Home')k=0;else if(e.key==='End')k=n-1;
      if(k>=0){e.preventDefault();pick(jt[k]);jt[k].focus()}})});
}

/* ---------- « Pour qui » : le secteur du visiteur est repéré ---------- */
const you=sect.get();
if(you)$$('.forwho li[data-sect="'+you+'"]').forEach(li=>{const b=$('b',li);if(b)b.insertAdjacentHTML('beforeend','<span class="you">Votre secteur</span>')});

/* ---------- v2 : compteurs des chiffres clés (la valeur finale est déjà écrite dans la page) ---------- */
const cnt=$$('[data-to]');
if(cnt.length&&!RM&&'IntersectionObserver' in window){
  const fmt=(v,d,s)=>v.toFixed(d).replace('.',',')+s.replace(' ',' ');
  const run=el=>{const to=+el.dataset.to,fr=+el.dataset.from,d=+el.dataset.dec,s=el.dataset.suf||'',t0=performance.now(),T=1300;
    const fin=el.textContent;
    const step=n=>{const p=Math.min(1,(n-t0)/T),e=1-Math.pow(1-p,3);el.textContent=fmt(fr+(to-fr)*e,d,s);if(p<1)requestAnimationFrame(step);else el.textContent=fin};
    requestAnimationFrame(step)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);run(e.target)}}),{threshold:.6});
  cnt.forEach(el=>io.observe(el));
}

/* ---------- v2.1 : l'enseigne connectée, avec le logo du visiteur ----------
   Le logo est lu sur l'appareil (FileReader) : rien n'est envoyé. Le QR code est calculé dans la page (qr.js) et reste réel. */
const cfg=$('#cfg');
if(cfg){
  const sign=$('#cfg-sign'),img=$('#cfg-img'),nm=$('#cfg-name'),sub=$('#cfg-sub'),qr=$('#cfg-qr'),scan=$('#cfg-scan'),go=$('#cfg-go');
  const file=$('#cfg-file'),reset=$('#cfg-reset'),inName=$('#cfg-in-name'),inWa=$('#cfg-in-wa'),inUrl=$('#cfg-in-url'),fWa=$('#cfg-f-wa'),fUrl=$('#cfg-f-url');
  const sws=$$('.cfg-c',cfg),FICHE=cfg.dataset.fiche;
  const SUP={enseigne:'une enseigne',chevalet:'un chevalet de table',bache:'une bâche',vitrine:'une vitrophanie'};
  const st={logo:'',name:'',sup:'enseigne',bg:'#141414',fg:'#F4EEE4',col:'Encre',qr:'fiche'};
  const lum=h=>{const n=parseInt(h.slice(1),16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000};
  const target=()=>{
    if(st.qr==='wa'){const d=(inWa.value||'').replace(/\D/g,'');return d.length>=8?'https://wa.me/'+d:''}
    if(st.qr==='url'){let u=(inUrl.value||'').trim();if(!u)return'';if(!/^https?:\/\//i.test(u))u='https://'+u;
      try{const x=new URL(u);return x.hostname.includes('.')?x.href:''}catch(e){return''}}
    return FICHE};
  let lastT='';
  const draw=(pop)=>{
    sign.style.setProperty('--bg',st.bg);sign.style.setProperty('--fg',st.fg);cfg.dataset.support=st.sup;
    if(!st.logo)img.src=lum(st.bg)<140?'img/benn-logotype-fond-sombre.svg':'img/benn-logotype.svg';
    const own=!!(st.logo||st.name);
    img.hidden=!st.logo&&!!st.name;cfg.classList.toggle('txt-logo',!st.logo&&!!st.name);
    nm.textContent=st.name;nm.hidden=!st.name;reset.hidden=!st.logo;
    sub.textContent=st.qr==='wa'?'Scannez : écrivez-nous sur WhatsApp':st.qr==='url'?'Scannez : notre site':'Scannez : notre fiche';
    const t=target();
    if(t&&t!==lastT&&window.YQRsvg){qr.innerHTML=window.YQRsvg(t,'#141414');lastT=t}
    qr.classList.toggle('off',!t);
    if(t){qr.href=t}else qr.removeAttribute('href');
    if(st.qr==='fiche')qr.setAttribute('data-fp-open','');else qr.removeAttribute('data-fp-open');
    scan.textContent=st.qr==='fiche'?(own?'Ici, le QR code ouvre notre fiche en exemple ; chez vous, il ouvrira la vôtre.':'Touchez ou scannez le QR code.')
      :!t?(st.qr==='wa'?'Saisissez votre numéro WhatsApp, avec l’indicatif.':'Saisissez l’adresse de la page à ouvrir.')
      :'Touchez ou scannez le QR code.';
    const pick=$('input[name="cfg-sup"]:checked',cfg),lab=pick?pick.nextElementSibling.textContent.toLowerCase():'enseigne';
    const dest=st.qr==='wa'?'notre WhatsApp':st.qr==='url'?'notre site':'notre fiche';
    go.href=wa('Bonjour benn, je souhaite '+SUP[st.sup]+' connecté'+(st.sup==='chevalet'?'':'e')+(st.name?' pour '+st.name:'')+', couleur '+st.col.toLowerCase()+
      ', avec mon logo. Le QR code ouvrira '+dest+'.');
    if(pop&&!RM){sign.classList.remove('pop');void sign.offsetWidth;sign.classList.add('pop')}};
  file.addEventListener('change',()=>{const f=file.files&&file.files[0];if(!f)return;
    if(!/^image\//.test(f.type)||f.size>6e6){scan.textContent='Choisissez une image (PNG, JPG, WebP ou SVG) de moins de 6 Mo.';return}
    const r=new FileReader();r.onload=()=>{st.logo=String(r.result);img.src=st.logo;draw(true)};r.readAsDataURL(f)});
  reset.addEventListener('click',()=>{st.logo='';file.value='';draw(true);file.focus()});
  inName.addEventListener('input',()=>{st.name=inName.value.trim().slice(0,26);draw()});
  $$('input[name="cfg-sup"]',cfg).forEach(r=>r.addEventListener('change',()=>{st.sup=r.value;draw(true)}));
  $$('input[name="cfg-qr"]',cfg).forEach(r=>r.addEventListener('change',()=>{st.qr=r.value;fWa.hidden=st.qr!=='wa';fUrl.hidden=st.qr!=='url';
    draw(true);const f=st.qr==='wa'?inWa:st.qr==='url'?inUrl:null;if(f)f.focus()}));
  [inWa,inUrl].forEach(i=>i.addEventListener('input',()=>draw()));
  sws.forEach(b=>b.addEventListener('click',()=>{sws.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    st.bg=b.dataset.bg;st.fg=b.dataset.fg;st.col=b.getAttribute('aria-label');draw(true)}));
  $('#cfg-form').addEventListener('submit',e=>e.preventDefault());
  draw();
}
/* protection clic droit, glisser-déposer et raccourcis d'inspection/enregistrement */
const blockMedia=e=>{if(e.target.closest&&e.target.closest('img,video,picture,canvas,[data-lb],.tile,.rt,#lb-m'))e.preventDefault()};
document.addEventListener('contextmenu',blockMedia);
document.addEventListener('dragstart',blockMedia);
document.addEventListener('keydown',e=>{const k=(e.key||'').toLowerCase(),mod=e.ctrlKey||e.metaKey;if(e.key==='F12'||(mod&&(k==='s'||k==='u'))||(mod&&(e.shiftKey||e.altKey)&&(k==='i'||k==='j'||k==='c')))e.preventDefault()});
})();
