/* ---------- HERO: letters > scribbles > lose shape > rise/fade, wire fence, birds fly off in a V ---------- */
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),rnd=(a,b)=>a+Math.random()*(b-a),sm=t=>t*t*(3-2*t),$=id=>document.getElementById(id);
const NS='http://www.w3.org/2000/svg';
const h1=$('title'),svg=$('scribbles'),tw=$('tw'),fence=$('fence'),stick=$('stick'),sub=$('sub'),hint=$('hint'),hero=$('hero');
let WORD='',letters=[],fs=100,shapes=[],paths=[],paths2=[],F=null;

function setWord(w,t){
  WORD=w;h1.innerHTML='';h1.setAttribute('aria-label',w);sub.textContent=t;
  w.split('').forEach(c=>{const s=document.createElement('span');s.className='l';s.textContent=c;h1.appendChild(s)});
  letters=[...h1.children];
  h1.style.fontSize='clamp(3rem,14vw,15rem)'; /* same size on every page */
  build();
}
function build(){
  const cs=getComputedStyle(h1);fs=parseFloat(cs.fontSize);
  const ws=letters.map(l=>l.getBoundingClientRect().width);
  letters.forEach((l,i)=>l.style.width=ws[i]+'px');
  const sw=stick.clientWidth,sh=stick.clientHeight,nL=letters.length;
  const wr=tw.getBoundingClientRect(),sr=stick.getBoundingClientRect(),bx=wr.left-sr.left,by=wr.top-sr.top;
  svg.setAttribute('viewBox',`0 0 ${sw} ${sh}`);svg.innerHTML='<defs></defs>';const defs=svg.firstChild;paths=[];paths2=[];shapes=[];
  const cv=document.createElement('canvas'),ctx=cv.getContext('2d',{willReadFrequently:true});
  const ls=-.02*fs,padX=Math.ceil(fs*.2),padY=Math.ceil(fs*.15),gap=Math.max(4.5,fs*.034);
  const M0=Math.ceil(sh/clamp(sh/40,12,30));
  letters.forEach((l,i)=>{
    const w=l.offsetWidth,h=l.offsetHeight,ox=bx+l.offsetLeft-padX,oy=by+l.offsetTop-padY;
    const W=Math.ceil(w+padX*2),H=Math.ceil(h+padY*2);cv.width=W;cv.height=H;
    ctx.font=`900 ${fs}px ${cs.fontFamily}`;ctx.fillStyle='#fff';
    const m=ctx.measureText(WORD[i]),asc=m.fontBoundingBoxAscent||fs*.9,desc=m.fontBoundingBoxDescent||fs*.2;
    ctx.fillText(WORD[i],padX+(w-(m.width+ls))/2,padY+(h-(asc+desc))/2+asc);
    const url=cv.toDataURL();
    const data=ctx.getImageData(0,0,W,H).data;
    const inside=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&data[((y|0)*W+(x|0))*4+3]>128;
    const pieces=[],piecesB=[];
    /* layer 0: hatching clipped to the letter. layer 1: extra, denser crossing strokes that spill past the outline (dil = how far) */
    const PASS=[[-35,gap,0,0],[52,gap*1.9,0,0]];
    PASS.forEach(([ang,g,dil,layer])=>{
      const ins=dil?(x,y)=>inside(x,y)||inside(x+dil,y)||inside(x-dil,y)||inside(x,y+dil)||inside(x,y-dil)||inside(x+dil*.7,y+dil*.7)||inside(x-dil*.7,y-dil*.7):inside,tgt=layer?piecesB:pieces;
      const a=ang*Math.PI/180,dx=Math.cos(a),dy=Math.sin(a),nx=-dy,ny=dx,R=Math.hypot(W,H)/2;
      let dir=1,cur=null;
      for(let s=-R;s<=R;s+=g){
        const runs=[];let run=null;
        for(let u=-R;u<=R;u+=2){
          const x=W/2+nx*s+dx*u,y=H/2+ny*s+dy*u;
          if(ins(x,y)){if(!run)run=[u,u];run[1]=u}else if(run){runs.push(run);run=null}
        }
        if(run)runs.push(run);
        if(dir<0)runs.reverse();
        runs.forEach(r=>{
          const [u0,u1]=dir>0?r:[r[1],r[0]],n=Math.max(2,Math.ceil(Math.abs(u1-u0)/(layer?9:7))),pts=[];
          for(let k=0;k<=n;k++){
            const u=u0+(u1-u0)*k/n;
            pts.push({x:W/2+nx*s+dx*u+ox,y:H/2+ny*s+dy*u+oy,r:[rnd(-1,1),rnd(-1,1)],j:[0,1,2].map(()=>[rnd(-1.6,1.6),rnd(-1.6,1.6)])});
          }
          const last=cur&&cur[cur.length-1];
          if(last&&Math.hypot(last.x-pts[0].x,last.y-pts[0].y)<g*3)cur.push(...pts);else{cur=pts;tgt.push(cur)}
        });
        dir=-dir;
      }
    });
    /* This letter's own column of the page (columns never overlap), filled by a messy zig-zag */
    const first=i===0,last=i===nL-1;
    const x0=first?-40:bx+l.offsetLeft,x1=last?sw+40:bx+l.offsetLeft+w;
    /* Spread evenly: the column is cut into squarish tiles; the letter's strokes pour into the tiles nearest the title first, outward in both directions */
    const flat=pieces.concat(piecesB).flat(),N=flat.length,cw=x1-x0,K=Math.max(1,Math.round(sh/Math.max(cw,sh/6))),th=sh/K,cyT=by+l.offsetTop+h/2;
    const order=[...Array(K)].map((_,j)=>j).sort((p1,p2)=>Math.abs((p1+.5)*th-cyT)-Math.abs((p2+.5)*th-cyT));
    let maxRow=0;
    const info=order.map((j,t)=>{
      const a=Math.floor(N*t/K),b=Math.floor(N*(t+1)/K),nt=Math.max(1,b-a),d=Math.sqrt(cw*th/nt),mm=Math.max(3,Math.ceil(cw/d)),rowH=th/Math.ceil(nt/mm);
      maxRow=Math.max(maxRow,rowH);return{j,a,b,mm,rowH};
    });
    const swFull=Math.min(160,Math.max(3,maxRow*1.35)),hw=swFull*.35,hl=first?0:hw,hr=last?0:hw;
    info.forEach(({j,a,b,mm,rowH})=>{
      for(let k=a;k<b;k++){
        const q=flat[k],kk=k-a,row=Math.floor(kk/mm),jj=kk%mm;let f=jj/(mm-1);if(row%2)f=1-f;
        q.tx=x0+hl+f*(cw-hl-hr)+rnd(-6,6);
        q.ty=clamp(j*th+(row+.5)*rowH+(jj%2?.5:-.5)*rowH*1.6+rnd(-.5,.5)*rowH,j?j*th-rowH*.3:0,j<K-1?(j+1)*th+rowH*.3:sh);
      }
    });
    shapes.push({A:pieces,B:piecesB,x0,x1,hl,hr,first,last,pad:padX,swFull});
    const p=document.createElementNS(NS,'path');
    p.dataset.w=Math.max(2,gap*.5);p.dataset.c=gap*1.5;   /* c = stroke width that fully covers the glyph */
    /* the hatching is clipped to the glyph's own shape, so the letter itself turns into lines */
    defs.insertAdjacentHTML('beforeend',`<mask id="gm${i}" maskUnits="userSpaceOnUse" x="0" y="0" width="${sw}" height="${sh}"><image href="${url}" x="${ox}" y="${oy}" width="${W}" height="${H}"/></mask>`);
    p.setAttribute('mask',`url(#gm${i})`);p.dataset.m='1';
    svg.appendChild(p);paths.push(p);
    const p2=document.createElementNS(NS,'path');p2.dataset.w=Math.max(2,gap*.45);svg.appendChild(p2);paths2.push(p2);
  });
  SP=raw();update();
}

function update(){
  if(!shapes.length)return;
  const p=SP,n=letters.length;
  /* smooth wiggle: blend between 3 jitter fields as you scroll */
  const sc=scrollY/160,v0=Math.floor(sc)%3,v1=(v0+1)%3,tt=sm(sc-Math.floor(sc));
  const e=sm(clamp((p-.37)/.3));                                  /* spreading across the page */
  const bgT=sm(clamp((p-.39)/.26)),g=Math.round(13+242*bgT);stick.style.background=`rgb(${g},${g},${g})`;
  letters.forEach((l,i)=>{
    const draw=sm(clamp((p-(.01+i*.1/n))/.2));                     /* solid letter -> hatching lines */
    l.style.opacity=draw>.001?0:1;l.style.filter='none';
    const wl=sm(clamp((p-(.21+i*.1/n))/.3));                       /* the same lines start to wiggle, more and more */
    const sh=shapes[i],path=paths[i];
    const wb=path.dataset.c*(1-draw)+path.dataset.w*draw;
    path.style.strokeWidth=(wb*(1-e)+sh.swFull*e).toFixed(1);
    const wantMask=wl<.001&&e<.001;
    if(wantMask!==(path.dataset.m==='1')){path.dataset.m=wantMask?'1':'0';wantMask?path.setAttribute('mask',`url(#gm${i})`):path.removeAttribute('mask')}
    path.style.opacity=draw>0?1:0;
    const ns=fs*.3*Math.sin(Math.PI*e),pd=sh.pad*(1-e);
    const lo=sh.first?-1e4:sh.x0+sh.hl*e-pd,hi=sh.last?1e4:sh.x1-sh.hr*e+pd;
    const k=1+fs*.07*wl/1.6,nn=ns+fs*.02*wl*(1-e);
    let d='';
    sh.A.forEach(pc=>pc.forEach((q,kk)=>{
      const a=q.j[v0],b=q.j[v1],jx=(a[0]*(1-tt)+b[0]*tt)*k,jy=(a[1]*(1-tt)+b[1]*tt)*k;
      const x=clamp(q.x+(q.tx-q.x)*e+jx+q.r[0]*nn,lo,hi),y=q.y+(q.ty-q.y)*e+jy+q.r[1]*nn;
      d+=(kk?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);
    }));
    path.setAttribute('d',d);
  });
  sub.style.opacity=1-clamp(p/.12);hint.style.opacity=1-clamp(p/.06);
}
/* damped progress: the animation eases toward the scroll position, so it feels heavier */
let SP=0;const raw=()=>clamp(scrollY/Math.max(1,hero.offsetHeight-innerHeight));
let looping=false;
function kick(){if(looping)return;looping=true;const step=()=>{const t=raw();SP+=(t-SP)*.1;if(Math.abs(t-SP)<.0004)SP=t;update();if(SP!==t)requestAnimationFrame(step);else looping=false};requestAnimationFrame(step)}
addEventListener('scroll',kick,{passive:true});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{letters.forEach(l=>l.style.width='');build()},150)});


/* ---- start ---- */
const B=document.body.dataset;
if(matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.documentElement.classList.add('html-static');h1.textContent=B.word;sub.textContent=B.sub;
}else{
  let started=false;
  const start=()=>{if(!started){started=true;setWord(B.word,B.sub)}};
  const fontP=document.fonts?document.fonts.load('900 100px "Anybody"').catch(()=>{}):Promise.resolve();
  Promise.race([fontP,new Promise(r=>setTimeout(r,1200))]).then(start);
  if(document.fonts)document.fonts.ready.then(()=>{started?(letters.forEach(l=>l.style.width=''),build()):start()});
}
