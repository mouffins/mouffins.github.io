(()=>{
const $=id=>document.getElementById(id);
/* ---------- SITE-WIDE SETTINGS: edit here once, every page updates (nav, footer, email) ---------- */
const email='shellyy [at] mit [dot] edu';
const SITE={
  name:'mouffins',
  email,
  /* contact links, used by the Contact page AND the Contact window on the home page: [label, shown text, link] */
  contacts:[['email.',email,'mailto:shellyy@mit.edu'],['linkedin.','Shelly Y.','https://www.linkedin.com/in/shelly-y/'],['youtube.','@mouffins','https://www.youtube.com/@mouffins']],
  nav:[['works','works.','works.html'],['blog','blog.','blog.html'],['contact','contact.','contact.html']]  /* [id, label, file]. order = order in the top bar. The label is also the page's browser-tab title and big heading */
};
/* ---------- DATA (add videos / objects / graphic design here later) ---------- */
const CATEGORIES=[
  {id:'all',label:'all'},
  {id:'objects',label:'objects'},
  {id:'videos',label:'videos'}
];
/* href: where the item links — a page on this site ('objects/pocket-moon.html') or any URL (YouTube, Vimeo…). Use '#' for no link yet. */
const ITEMS=[
  {cat:'objects',title:'nature\'s curl',year:2026,hue:260,href:'works/natures-curl.html'},
  {cat:'objects',title:'afterimage',year:2026,hue:260,href:'works/afterimage.html'},
  {cat:'objects',title:'pocket-pod sofa',year:2026,hue:5,href:'works/pocket-pod-sofa.html'},
  {cat:'objects',title:'re:form',year:2026,hue:120,href:'works/re-form.html'}
];
/* Project images: drop a file called hero (hero.png, .jpg or .webp) into img/<project>/ , where <project> is the page's file name
   (works/afterimage.html -> img/afterimage/hero.png). Nothing to list here: it becomes the card in Works / Recent / More works
   and the first image on the project page. Projects without a hero keep the coloured placeholder. */
const slugOf=it=>it.slug||(it.href||'').split('/').pop().replace(/\.html$/,'');
const EXTS=['png','jpg','webp','jpeg'],HEROEXT={};
const heroBase=it=>{const h=it.href||'';return /^https?:|^#?$/.test(h)||!slugOf(it)?'':`img/${slugOf(it)}/hero`};
const LABEL=Object.fromEntries(CATEGORIES.map(c=>[c.id,c.label]));


/* Blog index: add a line per post. url is relative to the site root. */
const POSTS=[
];
POSTS.sort((a,b)=>b.date.localeCompare(a.date));
/* Item fields: cat, title, year, hue (placeholder colour) — optional: img, srcset, video (Vimeo/YouTube embed URL) */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
function thumb(h,seed){
  const bg=`hsl(${h} 55% 62%)`,fg=`hsl(${(h+160)%360} 60% 18%)`,ac=`hsl(${(h+40)%360} 80% 80%)`;
  const r=k=>((Math.sin(seed*97+k*13.1)+1)/2);
  let d=`M${20+r(1)*20},${30+r(2)*40}`;
  for(let i=0;i<9;i++)d+=` Q${r(i+3)*300},${r(i+9)*400} ${r(i+15)*300},${r(i+21)*400}`;
  return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice"><rect width="300" height="400" fill="${bg}"/><circle cx="${80+r(5)*140}" cy="${100+r(6)*120}" r="${50+r(7)*50}" fill="${ac}"/><path d="${d}" fill="none" stroke="${fg}" stroke-width="3" stroke-linecap="round"/></svg>`;
}
const BASE=document.body.dataset.base||'';
const heroTag=it=>{const b=BASE+heroBase(it),x=EXTS.indexOf(HEROEXT[b]),h=x<0?0:x;return `<img src="${b}.${EXTS[h]}" data-b="${b}" data-h="${h}" data-k="${ITEMS.indexOf(it)}" alt="${it.title}" loading="lazy" decoding="async">`};
/* tries hero.png, .jpg, .webp, .jpeg in turn; falls back to the placeholder if none exists */
function heroHandlers(el){if(el._hf)return;el._hf=1;
  el.addEventListener('load',e=>{const im=e.target;if(im.dataset&&im.dataset.b)HEROEXT[im.dataset.b]=EXTS[+im.dataset.h]},true);
  el.addEventListener('error',e=>{const im=e.target;if(!im.dataset||!im.dataset.b)return;const n=+im.dataset.h+1;
    if(n<EXTS.length){im.dataset.h=n;im.src=im.dataset.b+'.'+EXTS[n]}else{const k=+im.dataset.k;im.outerHTML=thumb(ITEMS[k].hue,k+1)}},true)}
function fillGrid(el,list){
  heroHandlers(el);el.innerHTML='';
  list.forEach((it,i)=>{
    const a=document.createElement('article');a.className='card';a.style.transitionDelay=(i%3)*80+'ms';
    const media=it.img?`<img src="${/^https?:/.test(it.img)?'':BASE}${it.img}" ${it.srcset?`srcset="${it.srcset}" sizes="(min-width:700px) 33vw,100vw"`:''} alt="${it.title}" width="1920" height="1080" loading="lazy" decoding="async">`:heroBase(it)?heroTag(it):thumb(it.hue,ITEMS.indexOf(it)+1);
    const ext=/^https?:/.test(it.href||'');
    const inner=`<div class="thumb">${media}${it.cat==='videos'?'<span class="play">▶</span>':''}</div><div class="meta"><span>${it.title}${ext?' ↗':''}</span><span>${LABEL[it.cat]} · ${it.year}</span></div>`;
    a.innerHTML=it.href&&it.href!=='#'?`<a href="${ext?'':BASE}${it.href}"${ext?' target="_blank" rel="noopener"':''}>${inner}</a>`:inner;
    el.appendChild(a);io.observe(a);
  });
  if(!list.length)el.innerHTML='<p class="empty">Coming soon.</p>';
}
const page=document.body.dataset.page;
/* nav + footer + email are written into every page from SITE above */
{const nv=document.querySelector('nav')||document.body.insertBefore(document.createElement('nav'),document.body.firstChild),ft=document.querySelector('footer')||document.body.appendChild(document.createElement('footer'));
 if(nv)nv.innerHTML=`<a href="${BASE}index.html" data-r="home">${SITE.name}.</a><span>${SITE.nav.map(([id,label,href])=>`<a href="${BASE}${href}" data-r="${id}">${label}</a>`).join('')}</span>`;
 if(ft)ft.innerHTML=`<span>© ${new Date().getFullYear()} ${SITE.name}</span><span>${SITE.email}</span>`;
 const cur=SITE.nav.find(n=>n[0]===page);
 if(cur){document.title=cur[1];const h=document.querySelector('.bar h2'),v=document.querySelector('h1.vh');if(h)h.textContent=cur[1];if(v)v.textContent=cur[1]}
 document.querySelectorAll('[data-contacts]').forEach(el=>{const c=el.dataset.contacts?` class="${el.dataset.contacts}"`:'';el.innerHTML=SITE.contacts.map(([l,t,h])=>`<a${c} href="${h}"${/^https?:/.test(h)?' target="_blank" rel="noopener"':''}>${l}<span>${t}</span></a>`).join('')});}
document.querySelectorAll('nav a[data-r]').forEach(a=>a.setAttribute('aria-current',a.dataset.r===(page==='work'?'works':page==='post'?'blog':page)));
/* Work pages: "More works" fills itself from ITEMS — same type first (objects→objects, videos→videos), starting after this work. */
if(page==='work'){
  const here=location.pathname.split('/').pop().replace(/\.html$/,''),cur=ITEMS.find(it=>slugOf(it)===here);
  let rest=ITEMS.filter(it=>it!==cur);
  if(cur){const i=ITEMS.indexOf(cur);rest=[...ITEMS.slice(i+1),...ITEMS.slice(0,i)];rest=[...rest.filter(it=>it.cat===cur.cat),...rest.filter(it=>it.cat!==cur.cat)]}
  fillGrid($('more'),rest.slice(0,3));
  /* hero: first image on the page, replaces the placeholder squares */
  const wi=document.querySelector('.wimgs');
  if(cur&&wi&&heroBase(cur)){
    let n=0;const base=BASE+heroBase(cur);
    const tryHero=()=>{const im=new Image();
      im.onload=()=>{[...wi.querySelectorAll('.dmedia')].filter(f=>f.querySelector('svg')&&!f.querySelector('img')).forEach(f=>f.remove());
        const fig=document.createElement('figure');fig.className='dmedia nat';im.alt=cur.title;im.decoding='async';fig.appendChild(im);wi.insertBefore(fig,wi.firstChild)};
      im.onerror=()=>{if(++n<EXTS.length)tryHero()};
      im.src=`${base}.${EXTS[n]}`};
    tryHero();
  }
  const wt=document.querySelector('.wtext');
  if(wt){const t=wt.querySelector('.dtitle'),fitTitle=()=>{if(!t)return;t.style.fontSize='';t.style.overflowWrap='normal';let fs=parseFloat(getComputedStyle(t).fontSize);for(let i=0;i<6&&t.scrollWidth>t.clientWidth+1;i++){fs*=t.clientWidth/t.scrollWidth*.98;if(fs<26){fs=26;t.style.fontSize=fs+'px';t.style.overflowWrap='anywhere';break}t.style.fontSize=fs+'px'}};
  const fit=()=>{fitTitle();wt.classList.remove('tall');wt.classList.toggle('tall',wt.offsetHeight>innerHeight-120)};fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts)document.fonts.ready.then(fit)}
}
/* Blog posts: previous / next are worked out from POSTS (newest first), nothing to link by hand. */
if(page==='post'){
  const here=location.pathname.split('/').pop(),i=POSTS.findIndex(p=>p.url.split('/').pop()===here);
  const link=(p,label)=>p?`<a href="${BASE}${p.url}">${label}</a>`:'<span></span>';
  $('pn').innerHTML=i<0?'':link(POSTS[i-1],`← ${POSTS[i-1]?POSTS[i-1].title:''}`)+link(POSTS[i+1],`${POSTS[i+1]?POSTS[i+1].title:''} →`);
}
if(page==='home')fillGrid($('grid'),ITEMS.slice(0,4));
if(page==='works'){
  let active='all';
  const draw=()=>{
    $('tabs').innerHTML='';
    CATEGORIES.forEach(c=>{
      const n=c.id==='all'?ITEMS.length:ITEMS.filter(i=>i.cat===c.id).length,b=document.createElement('button');
      b.className='tab';b.role='tab';b.disabled=!n;b.setAttribute('aria-selected',c.id===active);
      b.innerHTML=`${c.label}<small>${n||'soon'}</small>`;b.onclick=()=>{active=c.id;draw()};$('tabs').appendChild(b);
    });
    fillGrid($('grid'),ITEMS.filter(i=>active==='all'||i.cat===active));
  };draw();
}
if(page==='blog')$('posts').innerHTML=POSTS.map(p=>`<a href="${p.url}">${p.title}<span>${p.date}</span></a>`).join('');
if(page==='blog')$('posts').addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>{location.href=a.href},250)});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
if(page==='blog'||page==='contact')document.querySelectorAll('.rows a').forEach((a,i)=>{a.classList.add('fx');a.style.transitionDelay=i*90+'ms';io.observe(a)});

/* Photos of you: add { src:'img/me-1.webp', alt:'...' } entries (portrait, ~900px wide). Without src a placeholder shows. */
const PHOTOS=[{src:'img/mouffins/self.webp'},{src:'img/mouffins/self-2.webp'},{src:'img/mouffins/self-3.webp'},{src:'img/mouffins/self-4.webp'}];
if(page==='home'){
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const ph=$('photos');
  ph.innerHTML=PHOTOS.map((p,i)=>`<div class="photo">${p.src?`<img src="${p.src}" alt="${p.alt||'Portrait of mouffins'}" ${i?'loading="lazy" ':''}decoding="async">`:thumb(p.hue,i+40)+`<span>photo ${i+1} — replace me</span>`}</div>`).join('');
  const photos=[...ph.children],wins=[...document.querySelectorAll('.win')],sec=$('intro'),ST=52;
  let cur=-1;
  const layout=a=>{
    const H=wins[0].offsetHeight,ST=parseFloat(getComputedStyle(wins[0].parentNode).getPropertyValue('--hh'))||52;cur=a;
    wins.forEach((w,i)=>{
      const d=i-a;let y,z;
      if(d<0){y=i*ST;z=i+1}else if(d===0){y=a*ST;z=10}else{y=a*ST+H+(d-1)*ST;z=5-d}
      w.style.transform=`translateY(${y}px)`;w.style.zIndex=z;w.classList.toggle('on',d===0);
    });
  };
  wins.forEach((w,i)=>w.querySelector('.wbar').onclick=()=>{
    const total=sec.offsetHeight-innerHeight;
    scrollTo({top:sec.getBoundingClientRect().top+scrollY+total*(i+.5)/3,behavior:'smooth'});
  });
  let IP=null,tg=0,lp=false;
  const tick=()=>{
    const r=sec.getBoundingClientRect();tg=clamp(-r.top/(r.height-innerHeight),0,1);
    if(IP===null)IP=tg;IP+=(tg-IP)*.18;if(Math.abs(tg-IP)<.0004)IP=tg;
    const p=IP,a=Math.min(2,Math.floor(p*3));if(a!==cur)layout(a);
    const f=p*(photos.length-1);
    photos.forEach((el,i)=>{
      const l=clamp(f-i,0,1),depth=clamp(i-f,0,3);
      el.style.zIndex=photos.length-i;el.style.opacity=l>=1?0:1;
      el.style.transform=`translate(${l*130}%,${depth*14}px) rotate(${l*12}deg) scale(${1-depth*.045})`;
    });
  };
  const kick=()=>{if(lp)return;lp=true;const s=()=>{tick();if(IP!==tg)requestAnimationFrame(s);else lp=false};requestAnimationFrame(s)};
  addEventListener('scroll',kick,{passive:true});
  addEventListener('resize',()=>{layout(cur<0?0:cur);IP=null;tick()});
  layout(0);tick();
}
})();
