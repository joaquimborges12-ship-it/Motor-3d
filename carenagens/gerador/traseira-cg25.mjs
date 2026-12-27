// Traseira refeita da CG 160 Titan e Fan de 2025 e 2026: tampa pintada, carcaça preta da rabeta, tampa perto do banco, alça e lanterna. Medidas em mm na moto montada.
// Os pontos da tampa vêm de gaiolas-cg25.mjs, medidos ao mesmo tempo em seis fotos da moto. Os outros usam a foto de lado (naFoto U) com a largura tirada das mesmas fotos.
import {casco} from './casco.mjs';
import {naFoto} from './fotocg.mjs';
import {caixa,cil,curva,grade,Malha,mix,tubo,uni} from './geo.mjs';
import {gaiola,pontos} from './monta-gaiola.mjs';
import {linhas,pisca,seq,uvLado} from './plasticos-titan160.mjs';
import * as G from './gaiolas-cg25.mjs';
const U=(a,b,z)=>naFoto('U',a,b,z),R=pontos(G.RABETA.pontos),longe=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z],TAU=2*Math.PI;
const noU=o=>Object.fromEntries(Object.entries(o).map(([k,p])=>[k,U(...p)]));

/* ---------- Tampa pintada: ponta fina atrás, ombro largo na frente, o bico de baixo que abraça a carcaça e a quina que desce até a mola ---------- */
export const rabeta=()=>gaiola(G.RABETA,{nivel:4,aba:5,fora:()=>[0,.15,1],uv:uvLado});
/* Preto entre a tampa pintada e o banco: prateleira de cima e o triângulo da frente */
/* Fundo do bolso: fecha por dentro o vão entre a carcaça preta e a boca da tampa pintada */
export function fundoBolso(){
  const o=['g2','g3','g4','p1','sp','b1','bl'].map((k,i)=>longe(R[k],i===2?6:3,i>3?4:0,-5)),i=[U(640,745,98),U(690,785,110),U(770,822,112),U(820,858,112),U(790,890,84),U(850,905,84),U(905,925,92)],c=o.map((p,k)=>[0,1,2].map(j=>mix(p[j],i[k][j],.5)+(j===0?7:0)));
  return casco({...linhas({o,c,i}),cantos:{o0:9,i0:9,o6:9,i6:9},nivel:3,aba:0,fio:0,fora:()=>[-.6,0,.8]});
}
export function pontaBanco(){
  const l=['t0','e1','e2','e3','kt','h1','fp'].map(k=>R[k]),z=[60,84,96,104,108,108,104];
  const m=casco({...linhas({a:l.map((p,i)=>longe(p,0,i===4?-3:-1.2,i===4?-4:i?-1:-4)),b:l.map((p,i)=>[p[0]+4,p[1]-9,z[i]])}),cantos:{a0:9,b0:9,a6:9,b6:9},nivel:3,aba:0,fio:0,fora:()=>[0,1,0]});
  const a=longe(R.kt2,2,-3,-6),b=longe(R.h2,3,0,-7),c=longe(R.fp,-2,-2,-5),d=longe(R.fl2,1,3,-6),e=longe(R.k12,3,2,-7),f=[(b[0]+c[0]+d[0])/3+4,(b[1]+c[1]+d[1])/3,(b[2]+c[2]+d[2])/3-5];
  m.junta(casco({pontos:{a,b,c,d,e,f},faces:[['a','b','e'],['b','c','f'],['c','d','f'],['d','e','b','f']],vincos:[[['b','f'],2]],cantos:{a:9,c:4,d:9},nivel:3,aba:5,fora:()=>[0,0,1]}));
  return m;
}
/* Carcaça preta: por cima da lanterna, com o vinco que desce em curva até a ponta de baixo, dentro da tampa pintada */
export function rabetaCentral(){
  const P={c0:U(503,668,0),c1:U(600,682,0),c2:U(690,705,0),a0:U(503,668.4,57),a1:U(600,683,68),a2:U(690,706,74),s0:U(508,686,74),s1:U(552,695,83),s2:U(640,722,112),s3:U(715,752,134),
    v0:U(528,722,84),v1:U(585,722,102),v2:U(640,745,119),v3:U(672,776,128),v4:U(740,806,132),v5:U(800,833,135),v6:U(838,850,146),
    w0:U(546,765,64),w1:U(606,803,66),w2:U(680,832,80),w3:U(758,862,95),w4:U(803,880,107),w5:U(846,884,138),x3:U(780,790,140),x4:U(812,815,146)};
  return casco({pontos:P,faces:[['c0','c1','a1','a0'],['c1','c2','a2','a1'],['a0','a1','s1','s0'],['a1','a2','s2','s1'],['a2','s3','s2'],['s0','s1','v1','v0'],['s1','s2','v2','v1'],['s2','s3','v3','v2'],['s3','x3','v4','v3'],['x3','x4','v5','v4'],['x4','v6','v5'],['v0','v1','w1','w0'],['v1','v2','v3','w1'],['v3','v4','w2','w1'],['v4','v5','w3','w2'],['v5','v6','w5','w4'],['v5','w4','w3']],
    vincos:[[seq('a',0,2),2.2],[['v1','v2','v3','v4','v5'],1.9],[['s0','s1'],.6]],cantos:{a0:3,s0:2,v0:2,w0:3,c2:9,w5:4},nivel:4,espelha:true,meio:.6,aba:7,fora:p=>[0,p[1]-815,p[2]]});
}
/* ---------- Alça: barra chata que abre da ponta de trás até o canto e desce encostando na tampa pintada ---------- */
export function alca(){
  /* em cada corte: beira de fora e beira de dentro na foto de lado, largura de fora e de dentro */
  const L=[[570.5,648,589,665,102,92],[617,649,633,674,128,110],[704,665,692,689,177,154],[754,681,727,701,204,176],[790,710,748,725,190,162],[824,738,765,746,167,140],[822,764,781,757,166,138]],c={o:[],q:[],i:[],j:[]};
  for(const [a,b,e,f,zo,zi] of L){c.o.push(U(a,b,zo));c.q.push(U(e,f,zo-2));c.i.push(U(a,b,zi));c.j.push(U(e,f,zi))}
  const g=linhas(c),n=L.length,F=[];for(const [x,y] of ['oq','qj','ji','io'])for(let k=1;k<n;k++)F.push([x+(k-1),x+k,y+k,y+(k-1)]);F.push(['o0','q0','j0','i0'],[`o${n-1}`,`i${n-1}`,`j${n-1}`,`q${n-1}`]);
  const m=casco({pontos:g.pontos,faces:F,vincos:[...['o','q','i','j'].map(k=>[seq(k,0,n-1),2.6]),[['o0','q0','j0','i0','o0'],2],[['o3','q3','j3','i3','o3'],1.4]],cantos:{o3:1.6,q3:1.6,i3:1.6,j3:1.6},nivel:3,aba:0,fio:0,fora:p=>[0,p[1]-850,p[2]-150]});
  /* pé de trás, que segue por baixo da barra até a rabeta */
  m.junta(tubo([[690,682,146],[720,700,134],[752,736,126],[764,749,120]].map(p=>U(...p)),6.5,{lados:14}));
  return m;
}
/* ---------- Lanterna larga e baixa, em seis cantos: [distância do meio, posição de cima (0) para baixo (1)] ---------- */
const LANT=[[0,0],[57,0],[72,.5],[59,.93],[46,1],[0,1]],eixo=(t,z,f=0)=>{const a=U(509,694,0),b=U(543,760,0);return [mix(a[0],b[0],t)+z*z*.0022+f,mix(a[1],b[1],t)+f*.3,z]};
export function lanterna(add){
  const pol=[];for(let i=0;i<5;i++)for(let k=0;k<12;k++)pol.push([mix(LANT[i][0],LANT[i+1][0],k/12),mix(LANT[i][1],LANT[i+1][1],k/12)]);pol.push(LANT[5]);const volta=[...pol,...pol.slice(1,-1).reverse().map(([z,t])=>[-z,t])],n=volta.length;
  const disco=(k,f)=>grade((s,q)=>{const [z,t]=volta[Math.round(q*n)%n],Z=z*s*k,T=mix(.5,t,s*k);return eixo(T,Z,f(s,Z,T))},26,n);
  add('lanterna_lente','lente_vermelha',disco(1,s=>-8*(1-s**5)),40);
  /* fundo com quatro LEDs de lado a lado, em duas fileiras, cada um na sua concha */
  add('lanterna_fundo','fundo_vermelho',disco(.97,(s,z,t)=>{const c=((z+58)/29)%1-.5;return 9+(s>.97?-6:0)-6*c*c*4*(1-s**6)-(Math.abs(t-.5)<.03?5:0)}),30);
  const led=new Malha();for(const z of [-43.5,-14.5,14.5,43.5])for(const t of [.3,.7])led.junta(caixa(eixo(t,z,5),[3,8,20],1.2));add('lanterna_led','lanterna_acesa',led,30);
  const e=LANT.map(([z,t])=>eixo(t,z)),d=LANT.map(([z,t])=>eixo(mix(.5,t,.95),z*.97,12)),m=[[0,-.2],[58,-.2],[82,.46],[66,1.06],[50,1.2],[0,1.2]].map(([z,t])=>eixo(t,z,3));
  add('moldura_lanterna','fosco',casco({...linhas({d,e,m}),vincos:[[seq('e',0,5),3],[seq('m',0,5),2]],cantos:{e1:2,e2:2,e4:2,m1:2,m2:2,m4:2},nivel:3,espelha:true,aba:10,fora:()=>[-1,.1,0]}),30);
}
/* Piscas de trás: anel de borracha encostado no braço da placa, haste e a lente em gota */
export function piscasTras(add){
  const [x,y]=U(517,863,66),c=[x+2,y-6,128];
  for(const s of [1,-1]){const p=pisca(c,s,-1,1),b=cil([x+1,y,s*52],[x+1,y,s*80],25,36);b.junta(cil([x+1,y,s*80],[x+2,y,s*85],25,36,20.5));b.junta(cil([x+2,y,s*84],[x+2,y,s*104],18,32,16.5));b.junta(cil([x+2,y,s*103],[x+4,y-6,s*131],15.5,32));b.junta(p.cor);
    add(`pisca_tras${s}`,'preto',b,44);add(`pisca_fundo_tras${s}`,'refletor_pisca',p.fundo,12);add(`pisca_lente_tras${s}`,'vidro',p.len,60);add(`pisca_lamp_tras${s}`,'bulbo',p.lamp)}
}
/* Suporte da placa, sem placa como nas fotos: cabeça larga com as orelhas e os furos, e a haste em V que afina até embaixo, com nervura no meio. o = canto de cima, D = para baixo, K = para trás */
export function suportePlaca(add){
  const o=U(508,892,0),D=[-.45,-.893],K=[-.893,.45],e=(x,y,z)=>[o[0]+D[0]*y+K[0]*z,o[1]+D[1]*y+K[1]*z,x];
  const L=[[0,56,8],[14,72,10],[44,69,10],[54,52,9],[80,45,8],[170,21,6],[226,9,5]],c=[],m=[],a=[],b=[];
  for(const [y,x,h] of L){c.push(e(0,y,h+5));m.push(e(x*.32,y,h));a.push(e(x,y,h-3));b.push(e(x*.97,y,h-32+y*.09))}
  add('suporte_placa_cabide','preto',casco({...linhas({c,m,a,b}),vincos:[[seq('c',0,6),1.6],[seq('m',0,6),1.6],[seq('a',0,6),2.6]],cantos:{a1:2,a2:2,a3:2,a6:3},nivel:3,espelha:true,aba:4,fora:()=>[K[0],K[1],0]}),30);
  const f=new Malha();for(const s of [1,-1])for(const [x,y] of [[50,30],[29,66]])f.junta(cil(e(s*x,y,4),e(s*x,y,9.6),3.4,20));add('suporte_placa_furos','furo',f,30);
}
