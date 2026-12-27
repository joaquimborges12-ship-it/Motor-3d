// Para-lama da frente das três Pops: ponta, duas abas por fora das bengalas, pescoço e saia de trás, tudo numa peça só, pintada também por baixo.
// Formas medidas nas fotos da peça solta e da moto. Medidas em mm na moto montada.
import {grade,curva,Malha,mix,suave,soma,uni,cruz,sub} from './geo.mjs';
import {casco} from './casco.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const pts=t=>Object.fromEntries(t.split(';').map(x=>x.trim()).filter(Boolean).map(x=>{const [n,p]=x.split(/\s+/);return [n,p.split(',').map(Number)]}));
const trilho=l=>{const n=l.length-1,c=[0,1,2].map(e=>curva(l.map((p,i)=>[i/n,p[e]])));return s=>c.map(f=>f(s))};
/* c: meio; k: lombo; m: quina de cima do lado; e: beirada. 0 a 3 são da aba (2 é a quina de fora, 3 a raiz junto do corpo); 4 a 8 vão até a ponta */
export const FRENTE={
 p110:pts(`c0 1027,642,0; c1 1064,662,0; c2 1104,683,0; c3 1151,690,0; c4 1200,684,0; c5 1247,668,0; c6 1290,646,0; c7 1330,625,0; c8 1380,608,0;
  k0 1022,644,48; k1 1058,668,53; k2 1102,685,49; k3 1147,688,44; k4 1197,677,43; k5 1248,660,45; k6 1298,640,47; k7 1338,622,45; k8 1362,606,33;
  m0 1005,640,102; m1 1036,645,105; m2 1063,641,99; m3 1112,647,72; m4 1170,642,65; m5 1230,632,59; m6 1284,619,54; m7 1328,611,49; m8 1349,606,41;
  e0 992,610,111; e1 1067,554,121; e2 1094,544,116; e3 1105,566,90; e4 1112,594,69; e5 1167,604,64; e6 1220,610,59; e7 1279,609,52; e8 1327,606,44`),
 p100:pts(`c0 1040,653,0; c1 1080,667,0; c2 1123,675,0; c3 1167,676,0; c4 1212,669,0; c5 1259,656,0; c6 1311,636,0; c7 1355,617,0; c8 1396,597,0;
  k0 1032,652,44; k1 1070,667,46; k2 1114,678,46; k3 1163,676,44; k4 1210,668,45; k5 1257,655,44; k6 1308,634,41; k7 1351,614,36; k8 1377,602,23;
  m0 1012,642,110; m1 1048,645,112; m2 1070,634,105; m3 1130,652,74; m4 1180,645,64; m5 1236,636,56; m6 1294,619,48; m7 1336,606,41; m8 1358,603,34;
  e0 985,612,112; e1 1031,577,118; e2 1081,543,111; e3 1109,563,82; e4 1123,595,70; e5 1180,607,64; e6 1237,608,56; e7 1297,606,47; e8 1343,601,39`)};
const FACES=(()=>{const f=[];for(let i=0;i<8;i++)f.push(['c'+i,'c'+(i+1),'k'+(i+1),'k'+i],['k'+i,'k'+(i+1),'m'+(i+1),'m'+i]);
 f.push(['m0','m1','e1','e0'],['m1','m2','e2','e1'],['m2','m3','e3','e2'],['m3','m4','e4','e3'],['m4','e5','e4'],['m4','m5','e6','e5'],['m5','m6','e7','e6'],['m6','m7','e8','e7'],['m7','m8','e8']);return f})();
const seq=(l,a,b)=>Array.from({length:b-a+1},(_,i)=>l+(a+i));
/* na 100 o vinco nasce na aba e some antes do meio */
export const vincosPop=q=>q==='p110'?VINCOS:[[seq('m',0,2),1.8],[['m2','m3'],1.4],[['m3','m4'],1.1],[seq('m',4,6),.7],[seq('m',6,8),.45],[['m2','e2'],3],[['m3','e3'],2]];
export const VINCOS=[[seq('m',0,2),2.2],[['m2','m3'],1.8],[seq('m',3,8),2.2],[['m2','e2'],3],[['m3','e3'],2.4]],CANTOS={m0:1.4,m2:1.4,m3:1,e0:1.6,e1:1.6,e2:2,e3:1.2,m8:2.4,e8:1};
/* Canto da textura sem desenho */
const LISO=[1395,390];
/* Pele de dentro, com 2 mm de parede: a peça é da mesma cor dos dois lados */
function pele(m,esp=2){const n=m.v.map(()=>[0,0,0]);for(const [a,b,c] of m.t){const q=cruz(sub(m.v[b],m.v[a]),sub(m.v[c],m.v[a]));for(const i of [a,b,c])n[i]=soma(n[i],q)}
 for(let k=0;k<4;k++){const a=n.map(v=>uni(v)),t=a.map(v=>[...v]);for(const f of m.t)for(const i of f)for(const j of f)if(i!==j)t[i]=soma(t[i],a[j],.5);t.forEach((v,i)=>n[i]=v)}
 const d=new Malha();m.v.forEach((p,i)=>d.ponto(soma(p,uni(n[i]),-esp),LISO));d.t=m.t.map(([a,b,c])=>[a,c,b]);return d}
export function ponta(p,{nivel=4,uv,simples,q='p110'}={}){const o={pontos:p,faces:FACES,espelha:true,nivel,fio:.8,fora:()=>[.3,1,0],uv,cantos:CANTOS,vincos:vincosPop(q)};const m=casco({...o,aba:simples?0:2});return simples?m:J(m,pele(casco({...o,aba:0})))}
export const SAIA={
 p110:{tras:[[1062,652],[1010,622],[975,582],[948,538],[931,494],[921,448],[915,400],[914,350],[915,303],[919,270]],frente:[[1084,632],[1029,566],[1004,527],[985,490],[971,452],[961,410],[951,365],[941,325],[931,296],[922,271]],largura:[[0,58],[.2,58],[.4,58],[.6,52],[.75,47],[.87,40],[.95,28],[.985,15],[1,3]],degraus:[.565,.05]},
 p100:{tras:[[1070,662],[1016,632],[968,578],[930,512],[907,430],[901,352],[907,287],[921,262]],frente:[[1092,634],[1055,580],[1019,533],[993,497],[968,438],[946,358],[936,300],[925,264]],largura:[[0,58],[.4,58],[.7,55],[.85,46],[.94,32],[.98,19],[1,4]],degraus:[.58,.05]}};
export function saia({tras,frente,largura,degraus:[g0,g1]},{fino=1}={}){
 const T=trilho(tras.map(p=>[...p,0])),R=trilho(frente.map(p=>[...p,0])),L=curva(largura);
 const P=(s,t,d=0)=>{const a=mix(-1,1,t),g=a*Math.PI/2,k=(1-Math.cos(g))**1.6,q=T(s),r=R(s);return [mix(q[0],r[0],k)-d,mix(q[1],r[1],k),Math.sign(g)*L(s)*Math.abs(Math.sin(g))**.8]};
 const N=(s,t)=>{const e=.004,a=sub(P(Math.min(1,s+e),t),P(Math.max(0,s-e),t)),b=sub(P(s,Math.min(1,t+e)),P(s,Math.max(0,t-e)));let n=uni(cruz(a,b));if(n[2]*(t<.5?-1:1)*1.5-n[0]<0)n=n.map(x=>-x);const w=Math.min(1,Math.max(0,(s-.9)/.08));return uni(soma(n.map(x=>x*(1-w)),[-.8,-.5,0],w))};
 const nu=fino<1?Math.round(64*fino):100,nv=Math.round(50*fino),fora=grade((s,t)=>P(s,1-t),nu,nv);if(fino<1)return fora;
 /* quatro frisos só no meio: cada um sai devagar, tem as pontas fechadas e termina num rasgo que vara a peça */
 const passo=Math.round(g1*nu),i0=Math.round(g0*nu),j0=Math.round(nv*.29),j1=nv-j0,FR=[0,1,2,3].map(i=>i0+i*passo),rasgo=(i,j)=>j>=j0&&j<j1&&FR.some(a=>i>=a+passo*.4&&i<a+passo-.5);
 const fura=m=>{m.t=m.t.filter((_,k)=>{const q=k>>1;return !rasgo(Math.floor(q/nv),q%nv)});return m};
 const m=J(fura(fora),fura(grade((s,t)=>soma(P(s,t),N(s,mix(.01,.99,t)),-2),nu,nv)));
 /* beirada: fecha as duas peles */
 for(const [a,b] of [[0,.01],[1,.99]])m.junta(grade((s,j)=>soma(P(s,a),N(s,b),-2*(a?1-j:j)),nu,1));m.junta(grade((t,j)=>soma(P(1,t),N(1,mix(.01,.99,t)),-2*j),nv,1));
 const H=5.5,canto=v=>Math.min(1,Math.min(v,1-v)*9)**.5,F=(a,u,v,d)=>{const s=(a+(passo-.35)*u)/nu,t=mix(j0/nv,j1/nv,v);return soma(P(s,t),N(s,t),H*suave(0,1,u)*canto(v)+d)};
 for(const a of FR){m.junta(grade((u,v)=>F(a,u,1-v,.35),8,40));m.junta(grade((u,v)=>F(a,u,v,-1.6),8,40));m.junta(grade((v,j)=>F(a,1,v,.35-1.95*j),40,1))
  /* borda de baixo de cada rasgo */
  m.junta(grade((v,j)=>{const s=(a+passo)/nu,t=mix(j0/nv,j1/nv,v);return soma(P(s,t),N(s,t),-2*j)},40,1))}
 m.boca=(t,d)=>d?soma(P(0,t),N(0,mix(.01,.99,t)),d):P(0,t);return m}
/* Altura da casca da frente em cima do ponto (x,z) */
function altura(pt,x,z){let y=-1;for(const [a,b,c] of pt.t){const A=pt.v[a],B=pt.v[b],C=pt.v[c],d=(B[0]-A[0])*(C[2]-A[2])-(C[0]-A[0])*(B[2]-A[2]);if(Math.abs(d)<1e-6)continue;
   const u=((x-A[0])*(C[2]-A[2])-(C[0]-A[0])*(z-A[2]))/d,v=((B[0]-A[0])*(z-A[2])-(x-A[0])*(B[2]-A[2]))/d;if(u>-.001&&v>-.001&&u+v<1.001)y=Math.max(y,A[1]+u*(B[1]-A[1])+v*(C[1]-A[1]))}return y}
export const alturaPop=(q,x,z)=>altura(ponta(FRENTE[q],{q,nivel:3,simples:1}),x,z);
/* Tira de dentro do para-lama o que passaria por ele (o queixo preto encosta por fora): em cima da frente sobe, junto da saia vai para trás dela */
export function porCima(q,m,folga=7){const pt=ponta(FRENTE[q],{q,nivel:3,simples:1}),l=SAIA[q].tras,costas=y=>{for(let i=1;i<l.length;i++)if(y>=l[i][1])return mix(l[i][0],l[i-1][0],(y-l[i][1])/(l[i-1][1]-l[i][1]));return 1e9};
 m.v=m.v.map(([x,y,z])=>{const h=altura(pt,x,z)+folga;if(h>folga&&y<h&&(x>1044||y>h-22))return [x,h,z];
  const k=1-suave(62,92,Math.abs(z)),c=y<l[0][1]?costas(y)-folga:1e9;return x>c?[mix(x,c,k),y,z]:[x,y,z]});return m}
/* Pescoço: sobe da boca da saia até encostar por baixo da frente, sem fresta entre as duas */
function pescoco(sa,pt){const alto=(x,z)=>altura(pt,x,z);
 const m=new Malha();for(const [d,inv] of [[0,0],[-2,1]]){const l=Array.from({length:51},(_,i)=>sa.boca(i/50,d)),t=l.map(p=>{const y=alto(p[0],p[2]);return [p[0],y>p[1]?y-1.2:p[1],p[2]]});
  m.junta(grade((k,t0)=>{const i=Math.round((inv?1-t0:t0)*50);return [l[i][0],mix(l[i][1]-1,t[i][1],k),l[i][2]]},4,50))}
 return m}
/* O desenho do adesivo cai na aba direita: u é x e v é 1100 menos a altura */
export function paralamaPop(q){const l=saia(SAIA[q]);l.junta(pescoco(l,ponta(FRENTE[q],{q,nivel:3,simples:1})));l.uv=l.v.map(()=>LISO);return J(ponta(FRENTE[q],{q,uv:([x,y,z])=>z>20?[x,1100-y]:LISO}),l)}
