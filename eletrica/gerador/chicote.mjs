// Traça cada fio do chicote sozinho: um mapa de caminhos (nós e trechos) e, em cada trecho, uma vaga para cada fio, lado a lado.
import {soma,sub,uni,cruz,dot,norma,mix,suave} from '../../carenagens/gerador/geo.mjs';
const PASSO=3.1,R3=Math.sqrt(3)/2;
/* Vagas em colmeia, do meio para fora */
const VAGAS=[];for(let i=-7;i<=7;i++)for(let j=-7;j<=7;j++)VAGAS.push([PASSO*(i+j/2),PASSO*j*R3]);VAGAS.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b)||a[0]-b[0]);
const lisa=(pts,passo=5)=>{const o=[],n=pts.length;for(let i=0;i<n-1;i++){const a=pts[i-1]||soma(pts[i],sub(pts[i],pts[i+1])),b=pts[i],c=pts[i+1],d=pts[i+2]||soma(c,sub(c,b)),k=Math.max(1,Math.round(norma(sub(c,b))/passo));
  const D=(p,q)=>Math.sqrt(norma(sub(p,q)))||1e-3,t1=D(a,b),t2=t1+D(b,c),t3=t2+D(c,d);
  for(let j=0;j<k;j++){const t=mix(t1,t2,j/k),L=(p,q,x,y)=>p.map((v,e)=>((y-t)*v+(t-x)*q[e])/(y-x));const A=L(a,b,0,t1),B=L(b,c,t1,t2),C=L(c,d,t2,t3);o.push(L(L(A,B,0,t2),L(B,C,t1,t3),t1,t2))}}o.push(pts[n-1]);return o};
const REF=uni([.3,.35,.88]),RUMO=[.8,.55,.15];
const base=d=>{if(dot(d,RUMO)<0)d=d.map(x=>-x);let u=soma(REF,d,-dot(REF,d));u=uni(u);return [u,cruz(d,u)]};
export class Chicote{
  constructor(){this.nos={};this.trechos=[];this.pinos={};this.cons={}}
  no(id,p){this.nos[id]=p;return this}
  /* liga: 'a',[pontos no meio],'b' */
  liga(a,b,meio=[]){for(const n of [a,b])if(!this.nos[n])throw new Error('nó '+n);this.trechos.push({a,b,meio,fios:[]});return this}
  /* Põe um nó no meio de um trecho que já existe; t de 0 a 1 */
  corta(a,b,id,t){const i=this.trechos.findIndex(x=>x.a===a&&x.b===b);if(i<0)throw new Error(`trecho ${a} ${b}`);const x=this.trechos[i],l=lisa([this.nos[a],...x.meio,this.nos[b]]),k=Math.max(1,Math.min(l.length-2,Math.round(t*(l.length-1))));this.nos[id]=l[k];
    const parte=(p,q)=>l.slice(p,q).filter((_,j)=>j%4===2);this.trechos.splice(i,1,{a,b:id,meio:parte(1,k-1),fios:[]},{a:id,b,meio:parte(k+2,l.length-1),fios:[]});return this}
  /* Vários nós num trecho só: [[id,t],...] com t crescente */
  semeia(a,b,l){let de=a,t0=0;for(const [id,t] of l){this.corta(de,b,id,(t-t0)/(1-t0));de=id;t0=t}return this}
  caminho(a,b){const D={[a]:0},V={},fila=new Set([a]);while(fila.size){let u=null;for(const n of fila)if(u===null||D[n]<D[u])u=n;fila.delete(u);if(u===b)break;
      for(const x of this.trechos){const w=x.a===u?x.b:x.b===u?x.a:null;if(!w)continue;let c=0,p=this.nos[u];for(const q of [...(x.a===u?x.meio:[...x.meio].reverse()),this.nos[w]]){c+=norma(sub(q,p));p=q}c=D[u]+c*(x.peso||1);if(!(w in D)||c<D[w]){D[w]=c;V[w]=[u,x];fila.add(w)}}}
    if(!(b in D))return {custo:1e9,passos:[]};const o=[];let n=b;while(n!==a){const [u,x]=V[n];o.unshift({x,ida:x.a===u});n=u}return {custo:D[b],passos:o}}
  /* fios: do dados.json. pino(ponta,fio) devolve {p, no, via:[pontos do pino até perto do nó]}; con(id) devolve {h, c, pino(fio)} */
  traca(fios,pino,con,raio){
    const plano=fios.map(f=>{const A=pino(f.de,f),B=pino(f.para,f);let op=[{custo:0,at:A.no,seg:[]}];
      for(const k of f.passa||[]){const c=con(k,f);op=op.flatMap(o=>[[c.h,c.c,1],[c.c,c.h,-1]].map(([e,s,d])=>{const q=this.caminho(o.at,e);return {custo:o.custo+q.custo,at:s,seg:[...o.seg,...q.passos,{con:c,dir:d}]}}))}
      const l=op.map(o=>{const q=this.caminho(o.at,B.no);return {custo:o.custo+q.custo,seg:[...o.seg,...q.passos]}}).sort((a,b)=>a.custo-b.custo)[0];if(l.custo>=1e9)throw new Error('sem caminho: '+f.id);
      for(const s of l.seg)if(s.x)s.x.fios.push(f.id);return {f,A,B,seg:l.seg}});
    /* vaga preferida de cada fio, a mesma em toda a moto quando dá */
    const pref={};for(const {f,seg} of [...plano].sort((a,b)=>b.seg.length-a.seg.length)){const usadas=new Set();for(const s of seg)if(s.x)for(const o of s.x.fios)if(o in pref)usadas.add(pref[o]);let k=0;while(usadas.has(k))k++;pref[f.id]=k}
    for(const x of this.trechos){x.vaga={};const livres=VAGAS.slice(0,x.fios.length).map((v,i)=>i);const m=[0,1].map(e=>livres.reduce((s,i)=>s+VAGAS[i][e],0)/(livres.length||1));
      for(const id of [...x.fios].sort((a,b)=>pref[a]-pref[b])){const q=VAGAS[pref[id]];let b=0;livres.forEach((i,j)=>{const d=k=>Math.hypot(VAGAS[k][0]-q[0],VAGAS[k][1]-q[1]);if(d(i)<d(livres[b]))b=j});const v=VAGAS[livres.splice(b,1)[0]];x.vaga[id]=[v[0]-m[0],v[1]-m[1]]}
      const l=x.linha=lisa([this.nos[x.a],...x.meio,this.nos[x.b]]);x.eixos=l.map((p,i)=>base(uni(sub(l[Math.min(i+1,l.length-1)],l[Math.max(i-1,0)]))))}
    const denso=[];
    for(const {f,A,B,seg} of plano){const pts=[],duro=[];const poe=(p,d=0)=>{pts.push(p);duro.push(d)};
      poe(A.p,1);for(const v of A.via||[])poe(v);
      for(const s of seg){if(s.con){const [a,b]=s.con.pino(f.id),l=s.dir>0?[a,b]:[b,a];for(let k=0;k<=4;k++)poe(l[0].map((v,e)=>mix(v,l[1][e],k/4)),1);continue}
        const n=s.x.linha.length,v=s.x.vaga[f.id];for(let i=2;i<n-2;i++){const k=s.ida?i:n-1-i,[u,w]=s.x.eixos[k];poe(soma(soma(s.x.linha[k],u,v[0]),w,v[1]))}}
      for(const v of [...(B.via||[])].reverse())poe(v);poe(B.p,1);
      denso.push({id:f.id,raio:raio(f),...amacia(pts,duro)})}
    afasta(denso);this.plano=plano;return this.fim=Object.fromEntries(denso.map(w=>[w.id,{raio:w.raio,pontos:poda(w.p)}]));
  }
  capas(folga=1.2,min=4,max=1e9){return this.trechos.filter(x=>x.fios.length>=min&&x.fios.length<=max).map(x=>({fios:x.fios,raio:+(Math.max(...x.fios.map(f=>Math.hypot(...x.vaga[f])))+1.1+folga).toFixed(1),pontos:poda(x.linha.map(p=>[...p]))}))}
  /* Capas pelo caminho que os fios fazem de verdade: em cada ponto, o meio dos fios do trecho. Onde eles se separam (perto dos nós), a capa acaba */
  justas(folga,min=4,max=1e9){const o=[],perto=(p,l)=>{let m=1e9,q=l[0];for(let i=1;i<l.length;i++){const d=sub(l[i],l[i-1]),t=Math.max(0,Math.min(1,dot(sub(p,l[i-1]),d)/(dot(d,d)||1))),k=soma(l[i-1],d,t),n=norma(sub(p,k));if(n<m){m=n;q=k}}return q};
    for(const x of this.trechos){if(x.fios.length<min||x.fios.length>max)continue;const W=x.fios.map(f=>this.fim[f]),nom=Math.max(...x.fios.map(f=>Math.hypot(...x.vaga[f])))+1.1+folga,lim=nom*1.12+1.2,pts=[];
      const l=lisa(x.linha,2.5).filter((_,i)=>i%2===0);for(const p0 of l){let c=p0,q;for(let k=0;k<6;k++){q=W.map(w=>perto(c,w.pontos));/* num ramo grosso, os poucos fios que já estão saindo não puxam a capa */const m=q.map(a=>norma(sub(a,c))),ord=[...m].sort((a,b)=>a-b)[Math.ceil(q.length*(min>3?.7:1))-1],s=q.filter((_,i)=>m[i]<=ord+1e-6);c=[0,1,2].map(e=>s.reduce((t,a)=>t+a[e],0)/s.length)}
        const a=pts[pts.length-1];if(a&&norma(sub(a.c,c))<2.2)continue;pts.push({c,r:q.map((a,i)=>norma(sub(a,c))+W[i].raio).sort((a,b)=>a-b)[Math.ceil(q.length*(min>3?.7:1))-1]+.8})}
      /* o pedaço seguido mais comprido em que os fios cabem na capa */
      let bom=[],a=[];for(const p of [...pts,null]){if(p&&p.r<=lim)a.push(p);else{if(a.length>bom.length)bom=a;a=[]}}if(bom.length<(min>3?2:3))continue;
      let c=bom.map(p=>p.c);for(let r=0;r<4;r++)c=c.map((p,i)=>!i||i===c.length-1?p:p.map((v,e)=>.5*v+.25*(c[i-1][e]+c[i+1][e])));
      const raio=Math.max(min>3?nom:0,...bom.map(p=>p.r));o.push({fios:x.fios.filter((_,j)=>c.filter(p=>norma(sub(perto(p,W[j].pontos),p))<=raio).length>=c.length*.85),raio:+raio.toFixed(1),pontos:poda(c)})}
    return o}
  /* Capas que entram uma na outra nos nós, para o chicote não parecer cortado */
  emendadas(folga){return this.justas(folga).map(c=>{const l=c.pontos,n=l.length,k=c.raio*.6,a=soma(l[0],uni(sub(l[0],l[1])),k),b=soma(l[n-1],uni(sub(l[n-1],l[n-2])),k),f=p=>p.map(v=>+v.toFixed(1));return {fios:c.fios,raio:c.raio,pontos:[f(a),...l,f(b)]}})}
  /* Luvas pretas: onde não há capa grossa. Ramal de 2 ou 3 fios ganha uma só; o resto do fio ganha a dele, até `nu` mm dos conectores e das pontas */
  luvas(fios,cons,folga,nu=1){const uma=this.justas(1,2,3),todas=[...this.emendadas(folga),...uma],o=[...uma],nada=[];
    for(const c of cons)for(const n in c.n){const f=c.pino_(n,-nu-2),g=c.meio(n);nada.push([f,soma(g,sub(g,f))])}
    const longe=(p,l)=>{let m=1e9;for(let i=1;i<l.length;i++){const d=sub(l[i],l[i-1]),k=dot(sub(p,l[i-1]),d)/(dot(d,d)||1),t=Math.max(0,Math.min(1,k));/* depois da boca da capa o fio já está de fora */if((i===1&&k<0)||(i===l.length-1&&k>1))continue;m=Math.min(m,norma(sub(p,soma(l[i-1],d,t))))}return m};
    for(const [id,f] of Object.entries(fios)){/* em linha reta entre os pontos do fio, para a luva fazer as mesmas curvas que ele */const q=f.pontos.flatMap((p,i)=>{if(!i)return [p];const a=f.pontos[i-1],k=Math.max(1,Math.round(norma(sub(p,a))/3));return Array.from({length:k},(_,j)=>a.map((v,e)=>mix(v,p[e],(j+1)/k)))}),n=q.length;let r=[];const fecha=()=>{if(r.length>2)o.push({fios:[id],raio:+(f.raio*1.05+.8).toFixed(2),pontos:poda(r,.02)});r=[]};
      q.forEach((p,i)=>{if(todas.some(c=>longe(p,c.pontos)+f.raio<c.raio*.9)||nada.some(l=>longe(p,l)<2)){if(r.length)r.push(p);fecha();r=[p]}else r.push(p)});fecha()}
    return o}
}
/* Reparte em passos iguais e alisa, sem mexer nas pontas nem nos trechos duros (dentro dos conectores) */
function amacia(pts,duro){let p=[],d=[];for(let i=0;i<pts.length;i++){if(i){const L=norma(sub(pts[i],pts[i-1])),k=Math.floor(L/5);for(let j=1;j<k;j++){p.push(pts[i-1].map((v,e)=>mix(v,pts[i][e],j/k)));d.push(duro[i]&&duro[i-1]?1:0)}if(L<.3&&!duro[i]&&i<pts.length-1)continue}p.push(pts[i]);d.push(duro[i])}
  for(let r=0;r<14;r++)p=p.map((q,i)=>d[i]||!i||i===p.length-1?q:q.map((v,e)=>.5*v+.25*(p[i-1][e]+p[i+1][e])));return {p,d}}
/* Fios vizinhos se empurram até ninguém ocupar o lugar do outro. Pontas e trechos dentro dos conectores não saem do lugar */
function afasta(W,voltas=70){const C=6;for(const w of W){const n=w.p.length,L=[0];for(let i=1;i<n;i++)L.push(L[i-1]+norma(sub(w.p[i],w.p[i-1])));w.solto=w.p.map((_,i)=>w.d[i]||!i||i===n-1?0:Math.min(1,Math.min(L[i],L[n-1]-L[i])/14))}
  for(let r=0;r<voltas;r++){const g=new Map();W.forEach((w,a)=>w.p.forEach((p,i)=>{const k=p.map(v=>Math.floor(v/C)).join();if(!g.has(k))g.set(k,[]);g.get(k).push([a,i])}));
    W.forEach((w,a)=>{w.e=w.p.map((p,i)=>{if(!w.solto[i])return [0,0,0];const c=p.map(v=>Math.floor(v/C)),t=uni(sub(w.p[i+1],w.p[i-1])),o=[0,0,0];const perto=new Map();
      for(let x=-1;x<2;x++)for(let y=-1;y<2;y++)for(let z=-1;z<2;z++)for(const [b,j] of g.get([c[0]+x,c[1]+y,c[2]+z].join())||[])if(b!==a){let d=sub(p,W[b].p[j]);d=soma(d,t,-dot(d,t));const m=norma(d);if(!perto.has(b)||m<perto.get(b)[0])perto.set(b,[m,d])}
      for(const [b,[m,d]] of perto){const q=w.raio+W[b].raio+.35;if(m<q){const n=m>.05?d.map(v=>v/m):uni(cruz(t,a<b?[.3,.9,.2]:[-.3,-.9,-.2]));for(let e=0;e<3;e++)o[e]+=n[e]*(q-m)*.4}}return o})});
    for(const w of W){const q=w.p;w.p=q.map((p,i)=>{const k=w.solto[i];if(!k)return p;const s=.12;return p.map((v,e)=>v+k*w.e[i][e]+s*k*((q[i-1][e]+q[i+1][e])/2-v))})}}}
/* Tira pontos que não fazem falta (0,25 mm) */
function poda(p,tol=.25){const fica=new Set([0,p.length-1]),vai=(a,b)=>{let m=0,k=-1;const ab=sub(p[b],p[a]),L=dot(ab,ab)||1;for(let i=a+1;i<b;i++){const t=Math.max(0,Math.min(1,dot(sub(p[i],p[a]),ab)/L)),q=norma(sub(p[i],soma(p[a],ab,t)));if(q>m){m=q;k=i}}if(m>tol){fica.add(k);vai(a,k);vai(k,b)}};vai(0,p.length-1);return [...fica].sort((a,b)=>a-b).map(i=>p[i].map(v=>+v.toFixed(1)))}
