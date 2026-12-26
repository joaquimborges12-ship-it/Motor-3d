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
function atualiza(){const W=palco.clientWidth,H=palco.clientHeight,celular=W<620;caixa.classList.toggle('estreito',celular);if(!L.length)return;const vivos=[];
  for(const n of L){const m=cena.meio(n.id);if(m)cena.naTela(m,n.p);const ok=!!m&&n.p.z<1&&n.p.x>0&&n.p.x<W&&n.p.y>0&&n.p.y<H;n.b.hidden=!ok;n.l.style.display=ok?'':'none';if(ok)vivos.push(n)}
  if(celular){const postos=[];for(const n of vivos){let x,y,k=0;do{const r=k?16+k*1.6:0,g=k*2.4;x=Math.max(14,Math.min(W-14,n.p.x+Math.cos(g)*r));y=Math.max(68,Math.min(H-14,n.p.y-16+Math.sin(g)*r))}while(postos.some(q=>Math.hypot(q[0]-x,q[1]-y)<29)&&++k<90);postos.push([x,y]);
      n.b.style.transform=`translate(${x-12}px,${y-12}px)`;linha(n.l,x,y,n.p.x,n.p.y)}return}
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
