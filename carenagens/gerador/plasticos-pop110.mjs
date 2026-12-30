// Carenagens da Pop 110i, em mm. As duas laterais ficam em lateral-pop110.mjs.
import {tubo,torno,placa,caixa,grade,contorno,curva,Malha,mix,soma,lim,allen,suave} from './geo.mjs';
import {casco} from './casco.mjs';
import {vidro,espelho} from './farol.mjs';
import {S} from './foto-pop110.mjs';
import {bocaSeta} from './lateral-pop110.mjs';
import {LENTE} from './rabeta-pop110.mjs';
const TAU=2*Math.PI;
export const LD=[1,-1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const seq=(k,a,b)=>Array.from({length:b-a+1},(_,i)=>k+(a+i));
/* 'nome x,y,z; nome x,y,z' vira a lista de pontos da gaiola */
export const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(t=>{const [n,q]=t.split(/\s+/);return [n,q.split(',').map(Number)]}));
export const faces=s=>s.split(',').map(f=>f.trim().split(' '));
export const trilho=l=>{const n=l.length-1,c=[0,1,2].map(e=>curva(l.map((p,i)=>[i/n,p[e]])));return s=>c.map(f=>f(s))};
export const uvLado=([x,y])=>[x,1100-y];

/* ---------- Visor preto, em cima do farol: dois bicos em cima e dois vincos que descem até a ponta ---------- */
export function visor(){
  const p=pts(`c0 1029,942,0; c1 1058,914,0; c2 1090,880,0; c3 1120,846,0; c4 1143,816,0; m0 1022,943,34; m1 1053,917,38; m2 1086,882,40; m3 1116,848,37; m4 1139,817,30;
    r0 1003,943,67; r1 1034,913,77; r2 1064,881,80; r3 1097,848,72; r4 1127,818,54; e0 982,934,88; e1 983,915,113; e2 992,880,129; e3 1031,852,114; e4 1066,829,105; e5 1100,820,82`);
  const f=[];for(let i=0;i<4;i++)f.push(['c'+i,'c'+(i+1),'m'+(i+1),'m'+i],['m'+i,'m'+(i+1),'r'+(i+1),'r'+i]);f.push(['r0','r1','e1','e0'],['r1','r2','e2','e1'],['r2','r3','e3','e2'],['r3','r4','e5','e4'],['r3','e4','e3']);
  return casco({pontos:p,faces:f,espelha:true,nivel:4,aba:3,fio:.8,fora:()=>[1,.5,0],cantos:{r0:1.6,e0:1.4,e2:1.6,e4:9},vincos:[[['r2','r3','r4'],1.5]],uv:([x,y,z])=>[z,1100-y]});
}
/* ---------- Queixo preto: fecha o vão entre o farol, as laterais e o para-lama, e desce por dentro da borda da lateral até a chave ---------- */
export function queixo(){
  const p=pts(`u0 1152,717,0; u1 1147,720,24; u2 1138,730,48; u3 1126,744,65; v0 1160,707,0; v1 1153,709,28; v2 1141,714,52; v3 1127,729,70; w0 1157,697,0; w1 1149,697,32; w2 1136,694,58; w3 1132,713,67;
    x0 1112,693,0; x1 1110,692,34; x2 1108,687,60; x3 1116,703,75; y0 1080,680,0; y1 1080,681,34; y2 1080,680,62; y3 1086,688,88; z0 1034,659,0; z1 1034,660,34; z2 1034,663,66; z3 1033,662,97; k0 985,641,0; k1 978,641,34; k2 978,643,66; k3 977,633,99`);
  const f=[],l=['u','v','w','x','y','z','k'];for(let i=0;i<6;i++)for(let j=0;j<3;j++)f.push([l[i]+j,l[i]+(j+1),l[i+1]+(j+1),l[i+1]+j]);
  const corpo=casco({pontos:p,faces:f,espelha:true,nivel:3,aba:3,fora:()=>[1,.3,0],cantos:{},vincos:[[seq('v',0,3),1.8],[seq('w',0,3),2.4]]});
  const aba=placa(contorno([[1034,662,1],[978,633],[946,616],[940,606],[950,596],[975,588],[1003,600],[1034,634,1]],4),88,94,{ch:1});
  return J(corpo,aba,aba.espelhada());
}
/* ---------- Farol: lados encostados na borda das laterais, quina na ponta delas e base larga e redonda. Medido em B, L e R já corrigidas e na foto de frente ---------- */
const FAROL={c:[[1118,838],[1137,814],[1151,789],[1161,765],[1166,745],[1166,727],[1158,713]],e:[[1058,850,101],[1085,817,98],[1110,786,89.5],[1127,760,78],[1137,739,66],[1147,726,48],[1156,716,24]]};
/* Tira preta fina entre a beira da lateral e o visor: fecha a fresta que se via de frente */
export function tiraVisor(){
  const a=[[1060,843,104],[1039,861,111.5],[1014,880,122],[998,892,127],[988,898,126]],b=[[1048,846,92],[1022,864,104],[985,886,114],[980,894,112],[975,901,109]],n=t=>{const k=Math.min(3,Math.floor(t*4)),f=t*4-k;return l=>l[k].map((v,e)=>mix(v,l[k+1][e],f))};
  const t=grade((s,q)=>{const f=n(q),A=f(a),B=f(b);return A.map((v,e)=>mix(v,B[e],s))},3,20);return J(t,t.espelhada());
}
export function farol(poe){
  const {c,e}=FAROL,fila=(q,fx,fy)=>c.map((p,i)=>[mix(p[0],e[i][0],fx),mix(p[1],e[i][1],fy),e[i][2]*q]),L={c:c.map(p=>[...p,0]),a:fila(.36,.09,.05),b:fila(.72,.42,.36),e:e.map(p=>[...p])},V=vidro(L,{cantos:{e0:9,e6:0},aba:9}),y=772,x=1102;
  poe('farol_lente','vidro',V.lente(),60);
/* Bacia funda e lisa, partida em facetas arredondadas por colunas e três fileiras, com a lâmpada no fundo (fotos de 2016 e 2019). Fora do oval ficam os cantos claros e, embaixo, a barra riscada */
  const PROF=60,COL=[-1,-.8,-.57,-.35,-.12,.12,.35,.57,.8,1],FIL=[0,.2,.4,.7,1],corte=(l,k)=>l.slice(0,-1).flatMap((a,i)=>Array.from({length:k+1},(_,j)=>[mix(a+(j?0:.0005),l[i+1]-(j===k?.0005:0),j/k),i])),cs=corte(COL,12),ss=corte(FIL,24),W=V.na(.5,1)[2],AL=137;
  const espelho=grade((a,b)=>{const [q,i]=cs[Math.round(b*(cs.length-1))],[s,k]=ss[Math.round(a*(ss.length-1))],p=V.na(s,q),r=Math.hypot((p[1]-y)/53,p[2]/82),t=Math.max(0,1-r*r),beira=lim(Math.min(s,1-s,(1-Math.abs(q))*.7)*24);
    const lc=COL[i+1]-COL[i],lf=FIL[k+1]-FIL[k],u=(q-COL[i])/lc-.5,v=(s-FIL[k])/lf-.5,bojo=lim((1-r)*4)*.36*((.25-u*u)*lc*W+(.25-v*v)*lf*AL*.7);return [p[0]-1.8-beira*(s>.88?1.5:2+PROF*t*t/(t+.16)*1.14-bojo),p[1],p[2]]},ss.length-1,cs.length-1);
  espelho.uv=espelho.v.map(p=>[(p[2]+110)/220,(p[1]-690)/190]);poe('farol_refletor','visor_farol110',espelho,16);
  /* contorno oval do refletor e borracha preta em volta da lente */
  const ov=Array.from({length:97},(_,i)=>{const g=i/96*TAU,yy=y+52*Math.sin(g),zz=80*Math.cos(g);let s=0,m=1e9;for(let k=0;k<=60;k++){const p=V.na(k/60,0);if(Math.abs(p[1]-yy)<m){m=Math.abs(p[1]-yy);s=k/60}}const w=V.na(s,1)[2],p=V.na(s,lim(zz/w,-.97,.97));return [p[0]-3.5,yy,p[2]]});
  poe('farol_borda','prata',tubo(ov,.8,{lados:8,passo:6}),60);
  const bd=[...e.map(p=>p),[1157.5,713.5,0]],volta=[...bd,...bd.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])];
  poe('farol_guarnicao','preto',J(tubo(volta.map(p=>[p[0]-2,p[1]-(p[1]<735?2:0),p[2]*1.008]),1.7,{lados:10,passo:5}),tubo([e[0],[1078,849,72],[1098,845,38],[1106,844,0],[1098,845,-38],[1078,849,-72],[e[0][0],e[0][1],-e[0][2]]].map(p=>[p[0]-4,p[1]-4,p[2]]),1.8,{lados:10,passo:6})),36);
  /* lâmpada de vidro com a base de metal */
  poe('farol_lampada','prata',torno([x-20,y,0],[1,0,0],[[9.6,-4],[11,4],[11.4,14],[10.4,21],[7,25],[0,26.6]],40),40);poe('farol_soquete','inox',torno([x-20,y,0],[1,0,0],[[21,-10],[20.4,0],[18.6,2.2],[16.6,1.2],[15.4,-2],[11,-3],[0,-3]],48),40);
}
/* ---------- Setas: carcaça preta e lente de dois planos com friso. T, M e B são as linhas de cima, do meio (a quina) e de baixo; b é a altura da quina ---------- */
const adensa=(l,k)=>l.flatMap((p,i)=>{const q=l[(i+1)%l.length];return Array.from({length:k},(_,j)=>[0,1,2].map(e=>mix(p[e],q[e],j/k)))});
function seta(poe,id,{T,M,B,b,base,n=13,g=1.09}){
  const lin=l=>{const a=[0];for(let i=1;i<l.length;i++)a.push(a[i-1]+Math.hypot(...l[i].map((x,e)=>x-l[i-1][e])));return t=>{const d=t*a.at(-1);let i=0;while(i<l.length-2&&a[i+1]<d)i++;const k=(d-a[i])/(a[i+1]-a[i]);return [0,1,2].map(e=>mix(l[i][e],l[i+1][e],k))}},[ft,fm,fb]=[T,M,B].map(lin);
  const aro=[...T,M.at(-1),...[...B].reverse(),M[0]],el=adensa(aro,8),N=el.length,c=[0,1,2].map(e=>aro.reduce((a,p)=>a+p[e],0)/aro.length),fora=(p,k)=>p.map((x,e)=>c[e]+(x-c[e])*k);
  const face=(s,t,d=0)=>{const m=fm(t),o=s<.5?ft(t):fb(t),k=Math.abs(1-2*s),h=Math.min(1,(1-(2*t-1)**4)*1.25);return [0,1,2].map(e=>mix(m[e],o[e],k)+b[e]*(h*(1-k**1.5)+.12*(1-k**8)+d))};
  const dois=x=>J(x,x.espelhada()),casca=base&&grade((s,t)=>{const p=el[Math.round(t*N)%N],q=base(p);return [0,1,2].map(e=>mix(q[e],fora(p,g)[e],Math.sin(s*Math.PI/2))-b[e]*.12)},12,N),aba=grade((s,t)=>{const p=el[Math.round(t*N)%N],f=fora(p,mix(g,.98,s));return f.map((x,e)=>x+b[e]*(s===0?-.12:s<.7?.14:-.05))},4,N);
  poe('r_'+id,'preto',dois(base?J(casca,aba):aba),34);poe('r_'+id+'_lente','bulbo',dois(grade((s,t)=>face(s,t),16,24)),40);
  /* frisos da lente */
  poe('r_'+id+'_frisos','lente_ambar',dois(J(...Array.from({length:n},(_,i)=>{const t=(i+.8)/(n+.6);return tubo([0,.12,.25,.38,.5,.62,.75,.88,1].map(s=>face(.04+s*.92,t,-.03)),.8,{lados:6,passo:9})}))),40);
}
const SETA={T:[[1001,739,197],[1019,749,153]],M:[[998,718,212],[1035,720,152]],B:[[1005,693,192],[1020,687,154]]};
export function setas(poe){
  seta(poe,'pisca_f',{...SETA,b:[8,0,5],g:1.16,base:bocaSeta});
  seta(poe,'pisca_t',{...LENTE,b:[-9,0,3],g:1.07});
}
/* ---------- Banco, com o degrau entre piloto e garupa e o gancho preto embaixo do bico; alça de tubo com quinas ---------- */
export function banco(){
  const c=l=>curva(l),topo=c([[-231,786],[-225,799],[-212,808],[-190,817],[-160,823],[-100,827],[0,822],[70,815],[135,808],[190,802],[238,789],[290,772],[345,761],[420,755],[490,756],[532,745],[562,729],[588,708],[606,690],[617,676],[622,664]]),
    baixo=c([[-231,785],[-212,781],[-160,773],[-98,755],[-16,729],[62,701],[124,677],[198,655],[268,634],[337,620],[407,621],[458,628],[511,636],[565,639],[595,642],[612,649],[622,662]]),
    larg=c([[-231,2],[-226,34],[-217,60],[-203,80],[-178,99],[-145,114],[-90,128],[0,139],[100,144],[200,148],[300,149],[395,147],[455,131],[510,113],[555,99],[585,85],[604,66],[616,42],[622,12]]);
  const pf=[[0,0,1],[.3,0,.995],[.56,0,.98],[.74,0,.93],[.88,0,.82],[.97,0,.62],[1,0,.38],[.985,0,.14],[.95,0,.02],[.86,0,-.02]],ac=pf.map((_,i)=>i/(pf.length-1)),fz=curva(pf.map((p,i)=>[ac[i],p[0]])),fy=curva(pf.map((p,i)=>[ac[i],p[2]]));
  return grade((s,t)=>{const x=-231+853*(.5-.5*Math.cos(Math.PI*mix(s,.5-.5*Math.cos(Math.PI*s),.25))),q=2*t-1,a=Math.abs(q),w=larg(x),T=topo(x),b=baixo(x);
    /* no lugar do piloto o ombro é mais redondo, o que marca o degrau */
    const r=suave(180,300,x)*(1-suave(560,660,x));return [x,mix(b,T,fy(a)-r*.05*Math.sin(Math.PI*lim(a*1.7,0,1))),Math.sign(q)*w*fz(a)]},150,72);
}
/* Bandeja preta embaixo do banco: fecha a fresta entre o banco e a rabeta */
export function fundoBanco(){
  const y=curva([[-222,783],[-190,781],[-98,757],[-16,731],[62,703],[124,679],[215,650]]),w=curva([[-222,50],[-200,70],[-170,90],[-98,117],[0,128],[100,131],[215,132]]);
  return grade((s,t)=>{const x=mix(-222,215,s),q=2*t-1,a=Math.abs(q),k=lim(a/.8),z=Math.sign(q)*w(x),sobe=34*lim((x+222)/40);/* a ponta fica escondida debaixo do banco */return a<.8?[x,y(x)-26,z*k*.96]:[x,y(x)-26+sobe*(a-.8)/.2,z*mix(.96,1,(a-.8)/.2)]},40,20);
}
export function ganchoBanco(){
  const l=[[560,646],[596,656,1],[606,648],[603,628],[592,617],[570,615],[562,628]];return J(placa(l,-56,56,{passo:12,ch:4}),...LD.flatMap(s=>[0,1,2,3].map(i=>tubo([[567+i*10,646+i*2,57*s],[565+i*10,632,59*s],[569+i*9,619,57*s]],3,{lados:8,passo:5}))));
}
/* Alça: sai do amortecedor, faz a volta por fora e entra no recorte da tampa lateral de trás */
export const ALCA=[[101,624,137],[84,617,160],[62,622,172],[53,636,176],[66,674,199],[82,708,220],[77,718,223],[62,723,223],[18,741,218],[2,744,215],[-9,743,202],[-20,736,172],[-28,722,138],[-30,713,112],[-30,707,86]];
export const alca=()=>J(...LD.map(s=>J(tubo(ALCA.map(p=>[p[0],p[1],p[2]*s]),8.5,{lados:18,passo:5}),torno([103,617,130*s],[0,0,s],[[0,14],[14,12],[17,0]],24),/* flange por trás do recorte da tampa */torno([-28,709,82*s],[0,0,s],[[0,4],[24,4],[24,0],[0,0]],24))));
