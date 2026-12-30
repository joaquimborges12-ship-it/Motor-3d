'use strict';
/* Os nomes das peças do circuito em volta do 3D. No computador, dois lados com uma linha fina; no celular, o número da peça na lista. */
window.criaNomesEletrica=({caixa,palco,cena,aoTocar})=>{
const svg=caixa.querySelector('svg'),NS='http://www.w3.org/2000/svg',BORDA=20,FOLGA=10;let L=[];
function poe(lista){if(lista.length&&lista.length===L.length&&lista.every((n,i)=>n.id===L[i].id))return atualiza();for(const n of L){n.b.remove();n.l.remove()}
  L=lista.map(({id,nome},i)=>{const b=document.createElement('button'),l=svg.appendChild(document.createElementNS(NS,'line')),t=document.createElement('span'),q=document.createElement('i');b.type='button';b.tabIndex=-1;t.textContent=nome;q.textContent=i+1;b.append(t,q);b.onclick=()=>aoTocar(id);caixa.append(b);return {id,b,l,p:{},lado:0}});atualiza()}
/* Destaca as peças de um passo. Sem nenhuma delas entre os nomes, ficam todos iguais */
function destaca(ids=[]){const tem=L.some(n=>ids.includes(n.id));for(const n of L)for(const e of [n.b,n.l]){const eu=ids.includes(n.id);e.classList.toggle('forte',eu);e.classList.toggle('fraco',tem&&!eu)}}
/* Alturas mais perto das desejadas, sem um nome encostar no outro */
function espalha(l,de,ate){l.sort((a,b)=>a.p.y-b.p.y);let y=de;for(const n of l){n.vy=Math.max(y,n.p.y-n.h/2);y=n.vy+n.h+FOLGA}
  let fim=ate;for(const n of [...l].reverse()){if(n.vy+n.h>fim)n.vy=fim-n.h;fim=n.vy-FOLGA}}
/* Celular: o número vai para o lugar livre mais perto, sem tapar outra peça nem fio aceso e sem cruzar linhas. O lugar de antes vale um pouco mais, para ele não pular enquanto a moto gira */
const LUGARES=[[0,-16]];for(const r of [30,44,60,78,98])for(let a=0;a<16;a++)LUGARES.push([Math.cos(a*Math.PI/8)*r,Math.sin(a*Math.PI/8)*r]);
function noCelular(l,W,H){const fios=[];for(const f of cena.fios.values()){if(f.estado==='apagado')continue;for(let i=0;i<f.linha.length;i+=8)fios.push(cena.naTela(f.linha[i],{}))}
  for(const n of l){n.perto=l.filter(o=>o!==n&&Math.hypot(o.p.x-n.p.x,o.p.y-n.p.y)<40).length;n.k??=0;n.q=null}
  for(const n of l)n.op=LUGARES.map(([dx,dy],k)=>{const x=n.p.x+dx,y=n.p.y+dy;if(x<15||x>W-15||y<68||y>H-15)return null;let c=Math.hypot(dx,dy)*.5-(k===n.k?8:0);
    for(const o of l)if(o!==n)c+=Math.max(0,24-Math.hypot(o.p.x-x,o.p.y-y))*2;let t=0;for(const f of fios)if(Math.abs(f.x-x)<13&&Math.abs(f.y-y)<13)t++;return {x,y,k,c:c+Math.min(t,8)*3}}).filter(Boolean);
  const custo=(n,q)=>{let c=q.c;for(const o of l){if(o===n||!o.q)continue;c+=Math.max(0,30-Math.hypot(o.q.x-q.x,o.q.y-q.y))*12;if(cruza(q,n.p,o.q,o.p))c+=45;if(raspa(q,n.p,o.q))c+=45;if(raspa(o.q,o.p,q))c+=45}return c};
  l=l.filter(n=>n.op.length||(n.b.hidden=true,n.l.style.display='none',false)).sort((a,b)=>b.perto-a.perto);
  for(let volta=0;volta<4;volta++)for(const n of l){let m=1e9;for(const q of n.op){if(q.c>=m)continue;const c=custo(n,q);if(c<m){m=c;n.q=q}}}
  for(const {b,l:risco,p,q} of l){b.style.transform=`translate(${q.x-12}px,${q.y-12}px)`;linha(risco,q.x,q.y,p.x,p.y)}for(const n of l)n.k=n.q.k}
/* A linha de p até a passa por cima do número o? */
const raspa=(p,a,o)=>{const dx=a.x-p.x,dy=a.y-p.y,t=Math.max(0,Math.min(1,((o.x-p.x)*dx+(o.y-p.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p.x+dx*t-o.x,p.y+dy*t-o.y)<14};
function atualiza(){const W=palco.clientWidth,H=palco.clientHeight,celular=W<620;caixa.classList.toggle('estreito',celular);if(!L.length)return;const vivos=[];
  for(const n of L){const m=cena.meio(n.id);if(m)cena.naTela(m,n.p);const ok=!!m&&n.p.z<1&&n.p.x>0&&n.p.x<W&&n.p.y>0&&n.p.y<H;n.b.hidden=!ok;n.l.style.display=ok?'':'none';if(ok)vivos.push(n)}
  if(celular){noCelular(vivos,W,H);return}
  for(const n of vivos){n.h=n.b.offsetHeight;n.w=n.b.offsetWidth;const c=n.p.x-W/2;n.lado=c<0?-1:1}
  /* lado cheio demais: os mais perto do meio passam para o outro */
  for(const s of [-1,1]){const q=vivos.filter(n=>n.lado===s).sort((a,b)=>Math.abs(a.p.x-W/2)-Math.abs(b.p.x-W/2));for(let k=q.length*2-vivos.length;k>2&&q.length&&Math.abs(q[0].p.x-W/2)<W*.2;k-=2)q.shift().lado=-s}
  for(const s of [-1,1])espalha(vivos.filter(n=>n.lado===s),72,H-76);
  /* duas linhas que se cruzam trocam de lugar: a troca sempre encurta a soma das duas, então isso acaba, sem nenhum cruzamento */
  const ponta=n=>({x:n.lado<0?BORDA+n.w+6:W-BORDA-n.w-6,y:n.vy+n.h/2});
  for(let volta=0,mexeu=true;mexeu&&volta<40;volta++){mexeu=false;for(let i=0;i<vivos.length;i++)for(let j=i+1;j<vivos.length;j++){const a=vivos[i],b=vivos[j];if(cruza(ponta(a),a.p,ponta(b),b.p)){[a.lado,b.lado,a.vy,b.vy]=[b.lado,a.lado,b.vy,a.vy];mexeu=true}}}
  for(const n of vivos){const q=ponta(n);n.b.style.transform=`translate(${n.lado<0?BORDA:W-BORDA-n.w}px,${n.vy}px)`;linha(n.l,q.x,q.y,n.p.x,n.p.y)}}
const giro=(a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x),cruza=(a,b,c,d)=>giro(a,b,c)*giro(a,b,d)<0&&giro(c,d,a)*giro(c,d,b)<0;
const linha=(l,x1,y1,x2,y2)=>{for(const [k,v] of Object.entries({x1,y1,x2,y2}))l.setAttribute(k,v.toFixed(1))};
return {poe,atualiza,destaca}};
