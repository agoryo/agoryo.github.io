/* A praça: o templo da marca feito de pontos, com o nome da loja no letreiro.
   Ao rolar, os pontos saem da fachada e viram o contorno do celular. */
function Praca(cv,op){
 const cx=cv.getContext('2d'),calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const L=600,A=500,off=document.createElement('canvas');off.width=L;off.height=A;const o=off.getContext('2d',{willReadFrequently:true});
 let W=0,H=0,dpr=1,cel=false,D=[],N=0,S=0,passo=4,t=0,vis=true,mx=-9999,my=-9999,rx=0,ry=0,quadro=0,antes=0,nome='SUA LOJA',ini=0;
 const pix=()=>o.getImageData(0,0,L,A).data;
 function fachada(){ /* frontão, letreiro vazio, 4 colunas e degraus */
  o.clearRect(0,0,L,A);o.fillStyle='#fff';o.strokeStyle='#fff';
  o.lineWidth=13;o.lineJoin='miter';o.beginPath();o.moveTo(300,20);o.lineTo(566,142);o.lineTo(34,142);o.closePath();o.stroke();
  o.beginPath();o.arc(300,98,19,0,7);o.fill();
  o.fillRect(24,154,552,7);o.fillRect(24,262,552,9);
  for(const x of [62,194,330,462]){o.fillRect(x-10,274,96,13);o.fillRect(x-10,428,96,12);for(let i=0;i<5;i++)o.fillRect(x+i*16.5,290,9,136)}
  o.fillRect(24,446,552,14);o.fillRect(2,468,596,16);
  const d=pix(),r=[];for(let y=0;y<A;y+=2)for(let x=0;x<L;x+=2)if(d[(y*L+x)*4+3]>120)r.push(x,y);return r}
 function letreiro(n){ /* pontos em grade, como painel de luz */
  o.clearRect(0,0,L,A);o.fillStyle='#fff';o.textAlign='center';o.textBaseline='middle';
  const f=k=>{o.font='700 '+k+'px FG, sans-serif'},mede=(s,k)=>{f(k);return o.measureText(s).width};
  let ls=[n],k=92;while(k>20&&mede(n,k)>520)k-=2;
  const ps=n.split(' ');if(k<56&&ps.length>1){let m=null;for(let i=1;i<ps.length;i++){const a=ps.slice(0,i).join(' '),b=ps.slice(i).join(' ');let q=50;while(q>16&&Math.max(mede(a,q),mede(b,q))>520)q-=2;if(!m||q>m.q)m={q,ls:[a,b]}}if(m&&m.q>k*.8){ls=m.ls;k=m.q}}
  f(k);ls.forEach((s,i)=>o.fillText(s,300,212+(i-(ls.length-1)/2)*k*.98));
  const d=pix();let r;for(passo=2.4;passo<9;passo+=.2){r=[];for(let y=156;y<262;y+=passo)for(let x=20;x<580;x+=passo)if(d[((y|0)*L+(x|0))*4+3]>130)r.push(x,y);if(r.length/2<=S)break}return r}
 function alvoNome(){const r=letreiro(nome),n=r.length/2;for(let i=0;i<S;i++){const p=D[i];if(!n){p.a=0;continue}
   const j=i<n?i:(Math.random()*n|0);p.fx=r[j*2]-300;p.fy=r[j*2+1]-240;p.a=i<n?1:0}}
 function cria(){S=cel?1100:1900;N=S+(cel?2600:5200);D=[];const f=fachada(),n=f.length/2;
  for(let i=0;i<N;i++){const j=Math.random()*n|0;D.push({fx:f[j*2]-300+Math.random()*2,fy:f[j*2+1]-240+Math.random()*2,z:i<S?16:(Math.random()-.5)*46,a:1,x:W*(cel?.5:.72)+(Math.random()-.5)*W*.9,y:H+Math.random()*H*.5,k:.055+Math.random()*.075,r:Math.random(),u:Math.random(),w:Math.pow(Math.random(),2.4)})}alvoNome()}
 function borda(c,u,w){ /* ponto em volta do celular, de cantos redondos; embaixo não espalha, porque ali tem texto */
  const e=w*(W<1200?40:74),l=c.w+e*2,a=c.h+e,x=c.x-e,y=c.y-e,q=36+e;let d=u*2*(l+a),X,Y;
  if(d<l){X=x+d;Y=y}else if((d-=l)<a){X=x+l;Y=y+d}else if((d-=a)<l){X=x+l-d;Y=y+a}else{X=x;Y=y+a-(d-l)}
  const mx2=X<x+q?x+q:X>x+l-q?x+l-q:X,my2=Y<y+q?y+q:Y>y+a-36?y+a-36:Y,r=Y>y+a-36?36:q;
  if(mx2!==X&&my2!==Y){const h=Math.hypot(X-mx2,Y-my2);X=mx2+(X-mx2)/h*r;Y=my2+(Y-my2)/h*r}
  return[X,Y<74?74+w*8:Y]}
 const suave=v=>{v=v<0?0:v>1?1:v;return v*v*(3-2*v)};
 function desenha(ag){
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,H);
  const e=op.caixa(W,H,cel),c=op.celular&&op.celular(),q=ag-ini,dt=Math.min(60,Math.max(.5,(ag-antes)/16.7));antes=ag; /* passo pelo relógio: em aparelho lento a forma fecha no mesmo tempo */
  rx+=((my<0?0:(my/H-.5)*-.16)-rx)*.06;ry+=((mx<0?Math.sin(ag/3600)*.1:(mx/W-.5)*.42)-ry)*.06;
  const sy=Math.sin(ry),cy=Math.cos(ry),sx=Math.sin(rx),es=e.w/600;
  for(let i=0;i<N;i++){const p=D[i],X=p.fx*cy+p.z*sy,Z=p.z*cy-p.fx*sy,Y=p.fy+Z*sx,f=700/(700+Z*.8);
   let ax=e.x+X*es*f,ay=e.y+Y*es*f,al=i<S?1:.5+.45*p.r,m=0;
   if(c&&t>0){m=suave((t-.08-p.r*.34)/.5);if(m>0){const b=borda(c,p.u,p.w),g=Math.sin(m*3.1416);ax+=(b[0]-ax)*m+g*(p.r-.5)*150;ay+=(b[1]-ay)*m-g*90*p.u;al=al*(1-m)+m*(.75-p.w*.7)*(i%3?0:1)}}
   if(!cel&&mx>0&&m<.5){const dx=p.x-mx,dy=p.y-my,q2=dx*dx+dy*dy;if(q2<6400){const v=(1-Math.sqrt(q2)/80)*34/(Math.sqrt(q2)+1);ax+=dx*v;ay+=dy*v}}
   const k=calmo?1:1-Math.pow(1-p.k*(q<1500?.8:1.3),dt);p.x+=(ax-p.x)*k;p.y+=(ay-p.y)*k;
   al*=p.a;if(al<.02)continue;const s=i<S?Math.max(1.5,passo*es*.86):cel?1.25:1.5;
   cx.globalAlpha=al;cx.fillStyle=i<S&&m<.5?'#fff':'#c6f432';cx.fillRect(p.x-s/2,p.y-s/2,s,s)}
  cx.globalAlpha=1}
 function laco(ag){quadro=0;if(!vis)return;desenha(ag);if(!calmo)quadro=requestAnimationFrame(laco)}
 function toca(){if(!quadro)quadro=requestAnimationFrame(laco)}
 function mede(){const r=cv.getBoundingClientRect(),c2=op.ehCel();if(!r.width||(Math.abs(r.width-W)<1&&Math.abs(r.height-H)<90&&c2===cel&&D.length))return;W=r.width;H=r.height;cel=c2;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;cria();ini=performance.now();toca()}
 new ResizeObserver(mede).observe(cv);
 new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)toca()}).observe(cv);
 op.area.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
 op.area.addEventListener('pointerleave',()=>{mx=my=-9999});
 document.fonts.load('700 60px FG').then(()=>{mede();alvoNome();toca()});
 return{nome(n){nome=(n||'Sua Loja').toUpperCase();if(D.length)alvoNome();toca()},anda(v){t=v;if(calmo)toca()}}}
