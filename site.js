(()=>{
const $=id=>document.getElementById(id);
/* ---------- SITE-WIDE SETTINGS: edit here once, every page updates (nav, email) ---------- */
const email='shellyy [at] mit [dot] edu';
const SITE={
  name:'mouffins',
  email,
  /* contact links, used by the Contact page AND the Contact window on the home page: [label, shown text, link] */
  contacts:[['email.',email,'mailto:shellyy@mit.edu'],['linkedin.','Shelly Y.','https://www.linkedin.com/in/shelly-y/'],['youtube.','@mouffins','https://www.youtube.com/@mouffins'],['instagram.','@mouffins','https://www.instagram.com/mouffins/']],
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
  {cat:'objects',title:'sypher',year:2026,hue:260,href:'works/sypher.html'},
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
/* nav + email are written into every page from SITE above */
{const nv=document.querySelector('nav')||document.body.insertBefore(document.createElement('nav'),document.body.firstChild);
 document.querySelector('footer')?.remove();
 if(nv)nv.innerHTML=`<a href="${BASE}index.html" data-r="home" class="homebtn" aria-label="home"><img src="${BASE}favicon.svg" alt="" width="24" height="24"></a><span>${SITE.nav.map(([id,label,href])=>`<a href="${BASE}${href}" data-r="${id}">${label}</a>`).join('')}</span>`;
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

/* Photos of you: pinned on the right of the home page, shown as a carousel. As you scroll down the centre photo moves on; the ones at the sides are smaller and fainter.
   A missing file is simply skipped. PER = how many px of scrolling it takes to move on by one photo (bigger = slower). */
const PHOTOS=[{src:'img/mouffins/self.webp'},{src:'img/mouffins/self-2.webp'},{src:'img/mouffins/self-3.webp'},{src:'img/mouffins/self-4.webp'}];
if(page==='home'){
  const gal=$('gal'),pin=$('pin'),trk=$('photos'),vp=trk.parentNode,hx=document.querySelector('.hx'),PER=520;
  trk.innerHTML=PHOTOS.map((p,i)=>`<figure class="shot"><img src="${p.src}" alt="${p.alt||'Portrait of mouffins'}" ${i?'loading="lazy" ':''}decoding="async"></figure>`).join('');
  let W=260;
  const cl=(v,a,b)=>Math.min(b,Math.max(a,v));
  const tick=()=>{
    const items=[...trk.children],N=items.length,total=gal.offsetHeight-pin.offsetHeight,top=parseFloat(getComputedStyle(pin).top)||0;
    const p=total>0?cl((top-gal.getBoundingClientRect().top)/total,0,1):0,f=p*Math.max(0,N-1);
    items.forEach((el,i)=>{
      const d=i-f,a=Math.abs(d);
      const s=1-.3*Math.min(a,1)-(a>1?.08*Math.min(a-1,1):0);            /* centre = full size, neighbours smaller */
      const o=a<=1?1-.45*a:Math.max(0,.55-.5*(a-1));                      /* ...and fainter */
      el.style.transform=`translate(-50%,-50%) translateX(${(d*(.85*W+14)).toFixed(1)}px) scale(${s.toFixed(3)})`;
      el.style.opacity=o.toFixed(3);el.style.zIndex=100-Math.round(a*10);
      el.style.filter=a>.05?`blur(${Math.min(a,1.2).toFixed(2)}px)`:'none';  /* only a hint of blur */
    });
  };
  const LINE=.71;   /* where the shared line sits, as a share of screen height: smaller = higher */
  const layout=()=>{
    const N=trk.children.length,narrow=matchMedia('(max-width:800px)').matches;
    const left=document.querySelector('.hbottom'),top=document.querySelector('.htop'),links=left.querySelector('[data-contacts]'),
      mark=links.firstElementChild,sec=hx.querySelector('.xsec');
    left.style.marginTop=links.style.height=hx.style.height='';   /* measure everything at its natural size first */
    const offset=(el,parent)=>el.getBoundingClientRect().top-parent.getBoundingClientRect().top;
    const inHx=offset(sec,hx),inLeft=mark?offset(mark,left):0;
    if(narrow){
      const free=pin.clientHeight-hx.offsetHeight-38;
      W=Math.round(cl(Math.min(vp.clientWidth*.6,free/1.25),110,440));
    }else{
      const aboutEnd=offset(top,top.parentNode)+top.offsetHeight;
      const highest=aboutEnd+12+inLeft;                       /* must clear the about text */
      const lowest=innerHeight-12-(hx.offsetHeight-inHx);      /* experience must still fit on screen */
      const target=Math.min(Math.max(innerHeight*LINE,highest),lowest);
      W=Math.round(cl(Math.min(vp.clientWidth*.55,(target-90-18-inHx)/1.25),120,440));
    }
    vp.style.setProperty('--w',W+'px');
    if(!narrow){
      const line=90+offset(sec,pin),end=innerHeight-24;
      const aboutEnd=offset(top,top.parentNode)+top.offsetHeight;
      left.style.marginTop=Math.max(12,line-aboutEnd-inLeft)+'px';   /* line under "contact." = line under "selected experience." */
      links.style.height=Math.max(0,end-line)+'px';                  /* contact rows stretch to the bottom... */
      hx.style.height=Math.max(hx.offsetHeight,end-90-offset(hx,pin))+'px';   /* ...and so does the experience section */
    }
    gal.style.height=(pin.offsetHeight+Math.max(0,N-1)*PER)+'px';
    tick();
  };
  trk.querySelectorAll('img').forEach(im=>{im.onerror=()=>{im.closest('figure').remove();layout()}});
  let tk=false;
  addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(()=>{tick();tk=false})}},{passive:true});
  addEventListener('resize',layout);addEventListener('load',layout);if(document.fonts)document.fonts.ready.then(layout);
  layout();
}
})();
