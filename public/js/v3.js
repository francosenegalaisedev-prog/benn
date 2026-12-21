/* benn · site v3 : mouvement et contrôle, sans dépendance (après site.js, qui garde menus, formulaires, parcours,
   configurateur, fiche et mode sombre). Si le visiteur a demandé moins d'animations : textes affichés, pas de défilement
   doux, pas de curseur, pôles empilés.
   v3.1 : défilement natif, sans curseur ; pôles et réalisations en carrousels libres (7). */
(()=>{'use strict';
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(pointer: fine)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
let W=innerWidth,H=innerHeight;

/* ---------- 1. ouverture : une fois par visite ---------- */
try{sessionStorage.setItem('benn-intro','1')}catch(e){}
const INTRO=root.classList.contains('intro');
const endIntro=()=>root.classList.remove('intro');
if(INTRO){setTimeout(endIntro,2950);const ld=$('.ld');if(ld)ld.addEventListener('click',endIntro)}
const T0=INTRO?2050:80;

/* ---------- 2. textes découpés en mots ; mots du manifeste ---------- */
const split=el=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{
  if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/( +)/).forEach(p=>{if(!p)return;
    if(/^ +$/.test(p)){f.appendChild(document.createTextNode(p));return}
    const w=document.createElement('span'),s=document.createElement('span');w.className='sw';s.className='si';s.style.setProperty('--i',i++);s.textContent=p;w.appendChild(s);f.appendChild(w)});c.replaceWith(f)}
  else if(c.nodeType===1&&!c.classList.contains('sr'))walk(c)})};walk(el)};
$$('[data-split]').forEach(split);
const man=$('[data-words]'),mw=[];
if(man){const t=man.textContent;man.textContent='';t.split(/( +)/).forEach(p=>{if(!p)return;if(/^ +$/.test(p)){man.appendChild(document.createTextNode(p));return}
  const s=document.createElement('span');s.className='mw';s.textContent=p;man.appendChild(s);mw.push(s)})}

/* ---------- 3. apparitions ---------- */
const heroEls=$$('.vh .v3-k,.vh [data-split],.vh [data-rise],.vh-art,.vph [data-split],.vph [data-rise]');
setTimeout(()=>heroEls.forEach((el,i)=>{el.style.setProperty('--d',(i*.1).toFixed(2)+'s');el.classList.add('in')}),T0);
$$('.v3 .band .sh,.svc,.val,.demo,.spot,.tile,.rt,.lc,.faq details,.forwho li,.meas li,.vnext-in,.gc-f li,.jstep,.cfg').forEach(el=>{
  if(!el.closest('.vh,.vph')){el.classList.add('rv');const sib=[...el.parentNode.children].indexOf(el);el.style.setProperty('--d',((sib%4)*.07).toFixed(2)+'s')}});
const io='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'}):null;
$$('[data-split],[data-rise],.rv,.vph-pic,.ft-mark').filter(el=>!heroEls.includes(el)).forEach(el=>{if(io)io.observe(el);else el.classList.add('in')});

/* ---------- 4. défilement doux à la molette (ordinateur) ---------- */
let sy=scrollY,ty=scrollY,smooth=false;
const SMOOTH=false;     /* v3.1 (Julien) : défilement natif, la page répond tout de suite */
const maxY=()=>document.documentElement.scrollHeight-H;
if(SMOOTH){
  addEventListener('wheel',e=>{
    if(e.ctrlKey||e.defaultPrevented||root.classList.contains('lock')||root.classList.contains('intro')||root.classList.contains('fp-on'))return;
    if(e.target.closest&&e.target.closest('.cmdk,.fp,dialog,.mm,textarea,select,.strip,.jtabs'))return;
    if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    e.preventDefault();
    const d=e.deltaMode===1?e.deltaY*32:e.deltaMode===2?e.deltaY*H:e.deltaY;
    if(!smooth){sy=scrollY;ty=scrollY}
    ty=clamp(ty+d,0,maxY());smooth=true},{passive:false});
  addEventListener('scroll',()=>{if(!smooth){sy=ty=scrollY}},{passive:true});
  ['keydown','pointerdown','touchstart'].forEach(t=>addEventListener(t,()=>{smooth=false},{passive:true}));
}

/* ---------- 5. pointeur, curseur, boutons aimantés, lumière des cartes ---------- */
let px=-1,py=-1,rx=0,ry=0;
const cur=$('.cur'),cd=$('.cur-d'),cr=$('.cur-r'),ct=$('.cur-t');
const CUR=FINE&&!RM&&cur;
if(CUR)root.classList.add('cur-on');
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;if(CUR&&e.pointerType==='mouse')cur.classList.remove('off')},{passive:true});
document.addEventListener('pointerleave',()=>{if(CUR)cur.classList.add('off')});
if(CUR){
  document.addEventListener('pointerover',e=>{const t=e.target.closest('a,button,label,summary,[data-cursor],input,select,textarea');
    const txt=t&&t.closest('[data-cursor]')?t.closest('[data-cursor]').dataset.cursor:'';
    cur.classList.toggle('hov',!!t&&!txt);cur.classList.toggle('lab',!!txt);ct.textContent=txt;
    cur.classList.toggle('off',!!t&&/^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName))});
}
const mags=FINE&&!RM?$$('.mag'):[];
mags.forEach(m=>{m.addEventListener('pointermove',e=>{const r=m.getBoundingClientRect();
    const x=(e.clientX-r.left-r.width/2)*.28,y=(e.clientY-r.top-r.height/2)*.38;m.style.translate=clamp(x,-14,14).toFixed(1)+'px '+clamp(y,-10,10).toFixed(1)+'px'});
  m.addEventListener('pointerleave',()=>{m.style.translate=''})});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.spot,.svc,.val,.demo,.vp');if(!c)return;
  const r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')},{passive:true});

/* ---------- 6. les cinq pôles, en défilement horizontal épinglé ---------- */
const vps=$('.vps'),track=$('.vps-track'),panels=$$('.vp'),rail=$$('.vps-rail b');
let pinOn=false,dist=0;
const layout=()=>{W=innerWidth;H=innerHeight;
  pinOn=!!(vps&&track&&W>=760&&!RM);
  if(!vps)return;
  if(pinOn){track.style.transform='';dist=Math.max(0,track.scrollWidth-W);vps.style.setProperty('--vpsH',(dist+H*1.15)+'px')}
  else{vps.style.removeProperty('--vpsH');track.style.transform=''}};
layout();addEventListener('resize',layout);addEventListener('load',layout);
if(document.fonts)document.fonts.ready.then(layout);
if(track)track.addEventListener('focusin',e=>{const p=e.target.closest('.vp');if(!p||!pinOn)return;
  const pin=track.parentNode;if(pin.scrollLeft)pin.scrollLeft=0;
  const k=clamp((p.offsetLeft-(W-p.offsetWidth)/2)/(dist||1),0,1),y=vps.offsetTop+k*(vps.offsetHeight-H);
  smooth=false;setTimeout(()=>{scrollTo({top:y,behavior:'instant'});sy=ty=y},0)});

/* ---------- 7. carrousels libres (pôles, réalisations) : glisser, flèches, clavier, pavé tactile ; la page continue de descendre ---------- */
$$('.car').forEach(s=>{let down=false,x0=0,l0=0,v=0,lx=0,moved=false;
  const items=()=>[...s.querySelectorAll('.vp,.tile')];
  const step=()=>{const it=items()[0];if(!it)return s.clientWidth*.8;const g=parseFloat(getComputedStyle(it.parentNode).columnGap)||16;return it.getBoundingClientRect().width+g};
  const nav=$$(`[data-car-for="${s.id}"] .car-b`);
  const rail=s.parentNode.querySelectorAll('.car-rail b');
  const upd=()=>{const max=s.scrollWidth-s.clientWidth-2;nav.forEach(b=>{b.disabled=+b.dataset.car<0?s.scrollLeft<=2:s.scrollLeft>=max});
    if(rail.length){const c=s.getBoundingClientRect();items().forEach((it,i)=>{const r=it.getBoundingClientRect();
      if(rail[i])rail[i].style.setProperty('--f',clamp((Math.min(r.right,c.right)-Math.max(r.left,c.left))/r.width,0,1).toFixed(2))})}};
  const go=d=>s.scrollBy({left:d*step(),behavior:RM?'auto':'smooth'});
  nav.forEach(b=>b.addEventListener('click',()=>go(+b.dataset.car)));
  s.addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);addEventListener('load',upd);upd();
  s.addEventListener('keydown',e=>{if(e.target!==s)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1)}});
  s.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;x0=lx=e.clientX;l0=s.scrollLeft;v=0});
  addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;if(!moved&&Math.abs(dx)>5){moved=true;s.classList.add('drag')}
    if(moved){s.scrollLeft=l0-dx;v=e.clientX-lx;lx=e.clientX}});
  addEventListener('pointerup',()=>{if(!down)return;down=false;if(!moved)return;let vv=RM?0:-v*1.4;
    const glide=()=>{if(Math.abs(vv)<.6){s.classList.remove('drag');return}s.scrollLeft+=vv;vv*=.92;requestAnimationFrame(glide)};glide()});
  s.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
  s.addEventListener('dragstart',e=>e.preventDefault())});

/* ---------- 8. boucle : défilement doux, ouverture, manifeste, pôles, bandeau, images ---------- */
const art=$('.vh-art'),vf=$$('.vh-logo .vf'),gf=$$('.vh-glow .gf'),fh=vf.map(()=>1);
const mqT=$('.mq-t');let mqX=0,mqV=0,lastY=scrollY,lastT=performance.now(),mqHalf=0;
const pics=$$('.vph-pic');
let manOn=-1;
const frame=t=>{
  const dt=Math.min(64,t-lastT);lastT=t;
  if(smooth){sy=lerp(sy,ty,.11);if(Math.abs(ty-sy)<.4){sy=ty;smooth=false}scrollTo(0,sy)}
  const y=scrollY,vel=(y-lastY)/Math.max(dt,1);lastY=y;
  if(CUR&&px>=0){rx=lerp(rx,px,.2);ry=lerp(ry,py,.2);cd.style.transform=`translate3d(${px}px,${py}px,0)`;cr.style.transform=`translate3d(${rx}px,${ry}px,0)`}
  /* ouverture : les fûts du logotype montent avec le défilement et vers le pointeur */
  if(art&&y<H*1.3&&!RM){const sc=clamp(y/H,0,1);art.style.setProperty('--sy',(y*.32).toFixed(1)+'px');
    vf.forEach((p,i)=>{const b=p.getBoundingClientRect(),cx=b.left+b.width/2;
      const near=px<0?0:Math.exp(-Math.pow((px-cx)/(W*.11),2));
      fh[i]=lerp(fh[i],1+near*.28+sc*.7,.08);const s=`scaleY(${fh[i].toFixed(3)})`;p.style.transform=s;if(gf[i])gf[i].style.transform=s})}
  /* manifeste : les mots s'allument */
  if(man&&mw.length){const r=man.getBoundingClientRect();const k=RM?1:clamp((H*.82-r.top)/(r.height+H*.3),0,1);const n=Math.round(k*mw.length);
    if(n!==manOn){mw.forEach((w,i)=>w.classList.toggle('on',i<n));manOn=n}}
  /* pôles : la piste glisse ; le fût du rail se remplit */
  if(pinOn){const top=vps.offsetTop,span=Math.max(1,vps.offsetHeight-H),k=clamp((y-top)/span,0,1);
    track.style.transform=`translate3d(${(-k*dist).toFixed(1)}px,0,0)`;
    const seg=1/panels.length;rail.forEach((b,i)=>b.style.setProperty('--f',clamp((k-i*seg)/seg,0,1).toFixed(3)))}
  /* bandeau des pôles : il défile, plus vite et penché quand on défile */
  if(mqT&&!RM){if(!mqHalf)mqHalf=mqT.scrollWidth/2;mqV=lerp(mqV,vel,.08);
    mqX-=(.045+Math.abs(mqV)*.9)*dt*(mqV<-.02?-1:1);if(mqX<=-mqHalf)mqX+=mqHalf;if(mqX>0)mqX-=mqHalf;
    mqT.style.transform=`translate3d(${mqX.toFixed(1)}px,0,0) skewX(${clamp(-mqV*4,-8,8).toFixed(2)}deg)`}
  /* images des pôles : léger parallaxe */
  if(!RM)pics.forEach(p=>{const r=p.getBoundingClientRect();if(r.bottom<0||r.top>H)return;
    p.style.setProperty('--py',(((r.top+r.height/2)-H/2)/H*-7-6).toFixed(2)+'%')});
  requestAnimationFrame(frame)};
requestAnimationFrame(frame);
addEventListener('resize',()=>{mqHalf=0});

/* ---------- 9. recherche ⌘K : pages, pôles, services, actions ---------- */
const ck=$('#cmdk'),q=$('#cmdk-q'),list=$('#cmdk-l'),BX=window.BX||[];
const kbd=$('#kbd');if(kbd&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent))kbd.textContent='⌘K';
const norm=s=>String(s||'').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let res=[],sel=0,back=null;
const PCOL=n=>n?`style="--pc:var(--p${n})"`:'';
const render=()=>{const v=norm(q.value.trim());
  res=v?BX.filter(b=>norm(b.t+' '+b.g+' '+(b.d||'')).includes(v)).sort((a,b)=>(norm(a.t).startsWith(v)?0:1)-(norm(b.t).startsWith(v)?0:1)).slice(0,40)
       :BX.filter(b=>['Pages','Pôles','Actions'].includes(b.g));
  sel=Math.min(sel,Math.max(0,res.length-1));let g='',h='';
  res.forEach((b,i)=>{if(b.g!==g){g=b.g;h+=`<li class="cmdk-g" role="presentation">${esc(g)}</li>`}
    h+=`<li class="cmdk-o" role="option" id="cx-${i}" data-i="${i}" aria-selected="${i===sel}" ${PCOL(b.p)}>${b.p?'<i class="fut"></i>':''}<span>${esc(b.t)}</span>${b.d?`<small>${esc(b.d)}</small>`:''}</li>`});
  list.innerHTML=h||'<li class="cmdk-0" role="presentation">Aucun résultat. Essayez « QR », « site », « vidéo » ou « devis ».</li>';
  q.setAttribute('aria-activedescendant',res.length?'cx-'+sel:'')};
const pick=i=>{sel=i;$$('.cmdk-o',list).forEach(o=>o.setAttribute('aria-selected',String(+o.dataset.i===sel)));
  const o=$('#cx-'+sel);if(o)o.scrollIntoView({block:'nearest'});q.setAttribute('aria-activedescendant','cx-'+sel)};
const openK=()=>{if(!ck)return;back=document.activeElement;ck.hidden=false;root.classList.add('lock');q.value='';sel=0;render();setTimeout(()=>q.focus(),20)};
const closeK=()=>{if(!ck||ck.hidden)return;ck.hidden=true;root.classList.remove('lock');if(back&&back.focus)back.focus({preventScroll:true})};
const go=b=>{if(!b)return;closeK();if(b.a==='theme'){const t=$('#theme');if(t)t.click();return}
  if(b.x){window.open(b.u,'_blank','noopener');return}location.href=b.u};
if(ck){
  q.addEventListener('input',()=>{sel=0;render()});
  q.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();pick(Math.min(res.length-1,sel+1))}
    else if(e.key==='ArrowUp'){e.preventDefault();pick(Math.max(0,sel-1))}
    else if(e.key==='Enter'){e.preventDefault();go(res[sel])}
    else if(e.key==='Tab'){e.preventDefault()}});
  list.addEventListener('click',e=>{const o=e.target.closest('.cmdk-o');if(o)go(res[+o.dataset.i])});
  list.addEventListener('pointermove',e=>{const o=e.target.closest('.cmdk-o');if(o&&+o.dataset.i!==sel)pick(+o.dataset.i)});
  $$('[data-cmdk-close]',ck).forEach(b=>b.addEventListener('click',closeK));
  const sb=$('#srch');if(sb)sb.addEventListener('click',openK);
  addEventListener('keydown',e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();ck.hidden?openK():closeK();return}
    if(e.key==='Escape'&&!ck.hidden){closeK();return}
    if(e.key==='/'&&ck.hidden&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)&&!document.activeElement.isContentEditable){e.preventDefault();openK()}});
}

/* ---------- 10. mode sombre ou clair : le cercle part du bouton (site.js fait le changement) ---------- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#theme');if(!b||RM||!document.startViewTransition)return;
  const r=b.getBoundingClientRect();root.style.setProperty('--tx',(r.left+r.width/2)+'px');root.style.setProperty('--ty',(r.top+r.height/2)+'px');
  root.classList.add('vt-theme');setTimeout(()=>root.classList.remove('vt-theme'),900)},true);
})();

/* v6.8 : onglets (page Réalisations : Portfolio, Galerie) ; flèches du clavier, Début, Fin */
{
  document.querySelectorAll('[data-onglets]').forEach(list => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const show = (b, focus) => {
      tabs.forEach(x => { const on = x === b, p = document.getElementById(x.getAttribute('aria-controls')); x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; if (p) p.hidden = !on; });
      if (focus) b.focus();
    };
    tabs.forEach((b, i) => {
      b.addEventListener('click', () => show(b));
      b.addEventListener('keydown', e => {
        let j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % tabs.length; else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') j = 0; else if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); show(tabs[j], true); }
      });
    });
  });
}
