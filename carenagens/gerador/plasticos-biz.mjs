// Plásticos da Biz 125 de 2011 a 2017, em gaiolas de poucos pontos. Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita.
// Medido cruzando as três fotos oficiais de estúdio (lado, 3/4 da frente e 3/4 de trás). O que gira com o guidão está na posição reta.
import {casco} from './casco.mjs';
import {Malha,tubo,allen,caixa,curva,grade,placa,torno,mix,suave,uni,contorno,dentro,distancia} from './geo.mjs';
import {banco,calha,tronco} from './base.mjs';
import {espelho,capa,aro} from './farol.mjs';
/* Adesivos em mm: u = x, v = 1100 - y */
export const uvMm=([x,y])=>[x,1100-y];
export const D=(u,v,z=0)=>[u,-v,z],alt=l=>curva(l.map(([x,y])=>[x,-y]));
export const L=s=>s.split(',').map(f=>f.trim().split(' ')),K=(s,f)=>[s.split(' '),f];
export const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,q.map(Number)]}));
export const peca=(v,faces,vincos=[],cantos={},o={})=>casco({pontos:pts(v),faces:L(faces),vincos,cantos,nivel:4,aba:4,fora:()=>[.1,.1,1],uv:uvMm,...o});
export const FR={espelha:true,fora:()=>[1,.2,.25]};

/* ---------- Lateral pintada: ombro redondo embaixo do banco, linha viva que desce até a ponta da frente ---------- */
const lateralInteira=()=>peca(`t0 -221,738,66;t1 -120,732,102;t2 -22,727,134;t3 100,717,137;t4 210,686,148;t5 330,646,157;t6 429,615,157;
  s1 -115,712,120;s2 -8,698,157;s3 105,675,178;s4 222,640,197;s5 345,600,207;s6 440,532,181;s7 510,445,146;
  m1 -118,680,116;m2 -15,650,158;m3 100,610,178;m4 215,565,192;m5 330,508,190;m6 425,450,173;
  b0 -181,683,68;b1 -120,645,98;b2 -26,602,121;b3 93,549,141;b4 195,501,152;b5 299,423,144;b6 386,409,160;b7 480,389,141;b8 574,369,114;
  f1 465,588,150;f2 495,554,141;f3 524,505,130;f4 550,452,121`,
 't0 t1 s1,t0 s1 m1 b0,m1 b1 b0,t1 t2 s2 s1,t2 t3 s3 s2,t3 t4 s4 s3,t4 t5 s5 s4,t5 t6 s6 s5,s1 s2 m2 m1,s2 s3 m3 m2,s3 s4 m4 m3,s4 s5 m5 m4,s5 s6 m6 m5,m1 m2 b2 b1,m2 m3 b3 b2,m3 m4 b4 b3,m4 m5 b5 b4,m5 m6 b6 b5,m6 s7 b7 b6,s6 s7 m6,t6 f1 s6,f1 f2 s6,f2 f3 s7 s6,f3 f4 s7,s7 f4 b8 b7',
 [K('s4 s5 s6 s7 b8',1.2)],{t0:3,b0:2.5,b5:2.5,b8:3,t6:2},{aba:6});

/* Meia-lua na beirada de cima, por onde a alça entra */
export const lateral=()=>abre(lateralInteira(),p=>p[1]<690?99:Math.hypot(p[0]-26,(p[1]-731)*.95)-23,[0,0,-1],8);

/* ---------- Escudo frontal pintado: capô com o V rebaixado, asas em volta dos piscas, quina do arco e a perna que desce até embaixo ---------- */
const JANELA='w0 922,862,150;w1 969,863,132;w2 1020,840,124;w3 1071,809,114;w4 1122,771,108;w5 1169,718,98;u0 938,823,198;u1 993,802,168;u2 1044,779,148;u3 1096,756,126;u4 1136,732,110';
export const BORDA='i0 938,823,198;i1 966,789,200;i2 990,752,204;i3 1001,722,202;i4 991,691,197;i5 954,640,199;i6 899,571,201;i7 818,479,206;i8 771,447,208;i9 796,345,204;i10 829,265,190;i11 870,208,165;i12 914,158,128';
export const escudo=()=>peca(`c0 958,874,0;c05 1035,856,0;v3 1109,804,0;c2 1183,731,0;c3 1213,686,0;c4 1217,664,0;e0 954,878,70;v0 1014,860,114;v1 1046,843,82;v2 1079,822,46;x2 1175,730,58;x3 1206,686,52;b1 1213,665,40;
  ${JANELA};${BORDA.replace('i0 938,823,198;','')};
  a1 1167,689,106;a2 1119,685,158;a3 1074,666,184;a4 1030,628,201;a5 968,552,212;a6 911,474,218;a7 880,380,213;a8 888,290,193;a9 901,215,158;
  b2 1155,661,112;b3 1094,625,147;b4 1050,581,160;b5 1008,523,165;b6 980,473,162;b7 954,418,152;b8 929,337,142;b9 917,244,136`,
 `c0 e0 v1 c05,c05 v1 v2 v3,e0 w0 w1 v0,e0 v0 v1,v0 w1 w2,v0 w2 w3 v1,v1 w3 w4 v2,v2 w4 w5 x2,v2 x2 c2 v3,c2 x2 x3 c3,c3 x3 b1 c4,x2 w5 a1 x3,x3 a1 b2 b1,
  u0 u1 i1,i1 u1 u2 i2,i2 u2 a3 i3,u2 u3 a2 a3,u3 u4 a2,u4 w5 a1 a2,i3 a3 i4,i4 a3 a4 i5,i5 a4 a5 i6,i6 a5 a6 i7,i7 a6 a7 i8,i8 a7 a8 i9,i9 a8 a9 i10,i10 a9 i11,i11 a9 i12,
  a1 a2 b3 b2,a2 a3 b3,a3 a4 b4 b3,a4 a5 b5 b4,a5 a6 b6 b5,a6 a7 b7 b6,a7 a8 b8 b7,a8 a9 b9 b8,a9 i12 b9`,
 [K('v0 v1 v2 v3',2.4),K('x3 a1 a2 a3',1.6),K('a3 a4 a5 a6 a7 a8 a9',2.6)],{w5:1.6,u0:2.5,w0:2.5,i12:3,i8:1.5,e0:1},{...FR,aba:7});

/* Lente do pisca e o fundo dela */
const noFundo=(k,q)=>{const f=pts(JANELA),o={};for(const n in f){const q=/w0|u0|w5/.test(n)?Math.min(k,3):k;o[n]=[f[n][0]-q*.45,f[n][1]-q*.5,f[n][2]-q*.75]};return o};
export function pisca(k=1.2,bojo=5){const o=noFundo(k),md=(a,b,h)=>[0,1,2].map(c=>(o[a][c]+o[b][c])/2+h*[.45,.5,.75][c]);
  const P={...o,d0:md('w0','u0',2),d1:md('w1','u1',bojo),d2:md('w2','u2',bojo),d3:md('w3','u3',bojo),d4:md('w4','u4',bojo*.7)};
  return casco({pontos:P,faces:L('w0 w1 d1 d0,w1 w2 d2 d1,w2 w3 d3 d2,w3 w4 d4 d3,w4 w5 d4,u0 u1 d1 d0,u1 u2 d2 d1,u2 u3 d3 d2,u3 u4 d4 d3,u4 w5 d4'),cantos:{w5:3,u0:2.5,w0:2.5},nivel:4,aba:5,fora:()=>[.45,.5,.75],uv:uvMm})}

/* Fundo do pisca: nervuras em pé, finas, entre a beirada de cima e a de baixo; a parte de trás é escura */
const beira=n=>{const f=pts(JANELA),l=n.split(' ').map(k=>f[k]);return s=>[0,1,2].map(c=>curva(l.map((p,i)=>[i/(l.length-1),p[c]]))(s))};
export function fundoPisca(a,b,fio=1){const T=beira('w0 w1 w2 w3 w4 w5'),B=beira('u0 u1 u2 u3 u4 w5'),n=Math.round((b-a)*(fio?640:40));
  return grade((s,t)=>{const u=mix(a,b,s),p=T(u),q=B(u),g=Math.min(1,Math.min(t,1-t,fio?u*2.4:1)*5)**.5,h=-3-g*(11+6*Math.sin(Math.PI*t))-(fio?1.7*Math.abs((u*80)%1*2-1)*g:0)-(t>.5&&fio?2:0)*g;return [0,1,2].map(c=>mix(p[c],q[c],t)+h*[.45,.5,.75][c])},n,fio?18:14)}
/* Fundo do farol: bacia espelhada em facetas largas em volta da lâmpada, e gomos finos em pé nas duas pontas que sobem */
const naFarol=(()=>{const yT=curva([[-1,1050],[-.72,1030],[-.4,1013],[0,1007],[.4,1013],[.72,1030],[1,1050]]),yB=curva([[-1,934],[-.9,922],[-.5,908],[0,904],[.5,908],[.9,922],[1,934]]),W=curva([[0,121],[.22,103],[.45,92],[.7,86],[.88,80],[1,70]]),
  xT=curva([[0,1013],[.41,998],[.74,957],[1,911]]),xM=curva([[0,1022],[.5,1005],[1,950]]),xB=curva([[0,1022],[.5,1013],[.9,1000],[1,994]]);
  return (s,q)=>{const a=Math.abs(q);return [mix(mix(xT(a),xM(a),Math.min(1,s*2)),xB(a),Math.max(0,s*2-1)),mix(yT(q),yB(q),s),q*W(s)]}})();
const uvFarol=p=>[(p[2]+104)/208,(p[1]-880)/170];
export const fundoFarol=()=>espelho(naFarol,{y:964,raio:[56,72],funda:50,cols:[-1,-.94,-.88,-.82,-.76,-.7,-.42,-.15,.15,.42,.7,.76,.82,.88,.94,1],uv:uvFarol,pe:.97,rec:1.2}).junta(aro(992,964,13));
export const capaLampada=()=>capa(992,964,13);
/* Risca preta entre a bacia do farol e a ponta de cada lado, por dentro do vidro */
export const riscaFarol=()=>{const m=new Malha();for(const q of [.72,-.72])m.junta(tubo(Array.from({length:16},(_,i)=>{const s=i/15,p=naFarol(s*.62,q*(1+.36*s));return [p[0]-1.5,p[1],p[2]]}),1.5,{lados:8,passo:6}));return m};
/* ---------- Protetor de pernas preto: meio saliente e lados fundos que vão até a borda pintada ---------- */
const BORDA_P=BORDA.replace(/ (\d+),(\d+),(\d+)/g,(_,x,y,z)=>` ${x-4},${+y+2},${z-1}`);
export const protetor=()=>peca(`c0 846,820,0;c1 884,752,0;c2 893,688,0;c3 868,622,0;c4 814,556,0;c5 762,512,0;c6 722,500,0;
  d0 866,834,76;d1 893,752,70;d2 916,690,74;d3 874,626,78;d4 811,562,78;d5 756,512,72;d6 720,488,62;
  e0 898,852,126;k0 921,866,166;e1 934,756,142;e2 976,690,182;e3 937,613,167;e4 886,546,148;e5 816,480,130;e55 750,464,106;e6 702,427,111;
  ${BORDA_P};f0 738,430,166;f1 752,335,164;f2 782,252,156;f3 828,206,146;g1 710,328,124;g2 740,247,121;g3 792,205,128;g4 880,166,126`,
 `c0 d0 d1 c1,c1 d1 d2 c2,c2 d2 d3 c3,c3 d3 d4 c4,c4 d4 d5 c5,c5 d5 d6 c6,d0 e0 e1 d1,d1 e1 e2 d2,d2 e2 e3 d3,d3 e3 e4 d4,d4 e4 e5 d5,d5 e5 e55 d6,d6 e55 e6,
  e0 k0 i0 e1,e1 i0 i1 i2,e1 i2 i3 e2,e2 i3 i4,e2 i4 i5 e3,e3 i5 i6 e4,e4 i6 i7 e5,e5 i7 i8 f0,e5 f0 e55,e55 f0 e6,e6 f0 f1 g1,f0 i8 i9 f1,g1 f1 f2 g2,f1 i9 i10 f2,g2 f2 f3 g3,f2 i10 i11 f3,g3 f3 g4,f3 i11 i12 g4`,
 [K('e2 e3 e4 e5 e55',3),K('d2 d3 d4 d5',.5),K('f0 f1',.8)],{i8:1.5,i12:3,i0:.8,k0:1.2,g1:1,e6:2,e2:1},{espelha:true,aba:5,fora:()=>[-1,.4,.3]});
/* Detalhes do protetor: miolo da chave, três rasgos, gancho e parafusos */
export function chaveBiz(){return torno([888,810,104],uni([-.86,.34,.36]),[[27,-8],[27,3],[24,6],[20,6],[19,3],[17,3],[16,6],[5,6],[4,3],[0,3]],44)}
export function rasgosProtetor(){const m=new Malha();for(const [x,y] of [[882,762],[887,751],[891,740]])m.junta(caixa([x+1.5,y,0],[8,3.4,46],1));return m}
export const ganchoProtetor=()=>new Malha().junta(caixa([890,712,0],[12,34,26],3)).junta(tubo([[886,712,0],[872,706,0],[864,694,0],[866,680,0],[876,676,0]],4.5,{lados:14,passo:3}));
export function parafProtetor(){const m=new Malha();for(const s of [1,-1])for(const [x,y,z,d] of [[919,672,80,[-.8,.35,.45]],[986,709,188,[-.7,.2,.65]]])m.junta(torno([x,y,z*s],uni([d[0],d[1],d[2]*s]),[[11,-4],[11,1.6],[8.6,2.6],[6,2.6],[5.4,.6],[0,.6]],26));return m}

/* ---------- Carenagem interna: por cima do quadro, do banco até o protetor, com as duas pernas ---------- */
export const interna=()=>peca(`A0 616,626,0;A1 612,624,44;A2 572,612,98;A3 518,590,146;B0 606,576,0;B1 602,574,50;B2 566,556,108;B3 502,540,138;C0 622,528,0;C1 618,526,62;C2 590,502,110;C3 545,455,121;
  D0 662,508,0;D1 660,506,66;D2 656,474,106;D3 648,402,115;E0 726,500,0;E1 724,494,62;E2 720,462,92;E3 716,424,108;F1 574,362,112;F2 655,341,116;F3 726,322,117`,
 'A0 A1 B1 B0,A1 A2 B2 B1,A2 A3 B3 B2,B0 B1 C1 C0,B1 B2 C2 C1,B2 B3 C3 C2,C0 C1 D1 D0,C1 C2 D2 D1,C2 C3 D3 D2,D0 D1 E1 E0,D1 D2 E2 E1,D2 D3 E3 E2,C3 F1 F2 D3,D3 F2 F3 E3',
 [K('B1 C1 D1 E1',2),K('B0 B1',.6),K('C0 C1',1.2)],{A3:2,F1:2.5,F3:2.5},{espelha:true,aba:5,fora:()=>[0,1,.4]});

/* ---------- Capa do farol pintada (gira com o guidão) ---------- */
const LF='l1 912,1050,121;l2 955,1006,99;l3 984,968,87;l4 997,944,82;l5 1002,923,67;l6 1015,911,37;l7 1024,906,0;t3 1015,1007,0;s3 1000,1013,50;s4 959,1032,90';
const capaInteira=()=>peca(`t0 878,1085,0;t1 937,1071,0;t2 984,1040,0;s0 874,1086,52;s1 933,1069,54;s2 971,1040,50;${LF};q0 862,1071,112;q1 893,1063,113;v0 854,1056,122;v1 889,1052,122;r0 846,1046,186;r1 838,1031,232;
  o1 888,1003,228;o2 921,985,208;o3 922,966,198;o4 905,958,182;o5 866,952,182;k1 918,1012,176;k2 950,984,150;k3 986,948,106;
  g0 902,930,142;g1 958,922,110;g2 868,926,148;c5 980,896,56;c6 1004,899,28;c0 1009,898,0;c1 967,895,0;c2 928,876,0;n1 926,872,72;n2 896,862,96`,
 `t0 s0 s1 t1,t1 s1 s2 t2,t2 s2 s3 t3,s0 q0 q1 s1,s1 q1 l1 s4 s2,s2 s4 s3,q0 v0 v1 q1,q1 v1 l1,v0 r0 k1 v1,v1 k1 l1,l1 k1 k2 l2,r0 r1 o1 k1,o1 o2 k2 k1,l2 k2 k3 l3,l3 k3 l4,k2 o2 o3,k2 o3 g1 k3,o3 o4 g0 g1,o4 o5 g2 g0,k3 g1 c5 l5,l4 k3 l5,l5 c5 c6 l6,l6 c6 c0 l7,c6 c5 c1 c0,g1 g0 n1 c5,c5 n1 c2 c1,g0 g2 n2 n1`,
 [K('q0 q1 l1',2.6),K('v0 v1 l1',2.6),K('k1 k2 k3 l5',1),K('c5 c6 c0',.5)],{l1:3,r1:2.5,o1:1,n2:1.5,k3:.6},{...FR,aba:2.5});
/* Abre um vão na chapa: fica o que tem f > 0, com a beirada virada para dentro */
export function abre(m,f,vira=[-.45,-.89,0],aba=5){
  for(let k=0;k<2;k++){const E=new Map(),meio=(a,b)=>{const c=a<b?a+'_'+b:b+'_'+a;if(!E.has(c))E.set(c,m.ponto(m.v[a].map((x,i)=>(x+m.v[b][i])/2),m.uv[a].map((x,i)=>(x+m.uv[b][i])/2)));return E.get(c)};
    const G=m.v.map(f),parte=(a,b)=>Math.min(G[a],G[b])<12;
    m.t=m.t.flatMap(t=>{const e=[0,1,2].map(i=>parte(t[i],t[(i+1)%3])),n=e.filter(Boolean).length;if(!n)return [t];const j=n===1?e.indexOf(true):n===2?(e.indexOf(false)+1)%3:0,[a,b,c]=[t[j],t[(j+1)%3],t[(j+2)%3]],p=meio(a,b);
      if(n===1)return [[a,p,c],[p,b,c]];const q=meio(b,c);if(n===2)return [[p,b,q],[a,p,q],[a,q,c]];const r=meio(c,a);return [[a,p,r],[p,b,q],[r,q,c],[p,q,r]]})}
  const F=m.v.map(f),C=new Map(),corte=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(!C.has(k)){const t=F[a]/(F[a]-F[b]);C.set(k,m.ponto(m.v[a].map((x,i)=>mix(x,m.v[b][i],t)),m.uv[a].map((x,i)=>mix(x,m.uv[b][i],t))))}return C.get(k)},bordas=[],T=[];
  for(const t of m.t){const d=t.map(i=>F[i]>0),n=d.filter(Boolean).length;if(n===3)T.push(t);if(n===3||!n)continue;const k=n===1?d.indexOf(true):d.indexOf(false),a=t[k],b=t[(k+1)%3],c=t[(k+2)%3],p=corte(a,b),q=corte(a,c);if(n===1){T.push([a,p,q]);bordas.push([p,q])}else{T.push([p,b,c],[p,c,q]);bordas.push([q,p])}}
  const fundo=new Map(),desce=i=>{if(!fundo.has(i))fundo.set(i,m.ponto(m.v[i].map((x,c)=>x+vira[c]*aba),m.uv[i]));return fundo.get(i)};
  for(const [a,b] of bordas){const A=desce(a),B=desce(b);T.push([b,a,A],[b,A,B])}
  m.t=T;m.n=[];return m}
/* Capa do farol. Tambor: um furo pequeno de cada lado, só para a haste do espelho. Disco: vão grande do lado direito, em volta do reservatório do freio. A boca da ponta direita dá passagem ao manete */
const VAO=contorno([[148,1031],[168,1037],[194,1034],[204,1028],[207,1020],[200,1012],[190,1008],[166,1007],[151,1015]],3);
export function capaFarol(disco){const furo=s=>p=>p[1]<1012||p[2]*s<0?99:Math.hypot(p[0]-881,p[2]-190*s)-10;let m=abre(abre(capaInteira(),furo(-1)),p=>p[2]<186?99:(Math.hypot((p[0]-866)/36,(p[1]-985)/19)-1)*19,[-.3,0,-.95],7);
  return disco?abre(m,p=>{if(p[2]<100||p[1]<960)return 99;const q=[p[2],p[1]],d=distancia(q,VAO)[0];return dentro(q,VAO)?-d:d}):abre(m,furo(1))}
/* Lente e refletor do farol */
export const lenteFarol=(k=0)=>peca(LF+';h0 1036,966,0;h1 1022,966,50;h2 978,1004,84',
 't3 s3 h1 h0,s3 s4 h2 h1,s4 l1 l2 h2,l2 l3 h1 h2,l3 l4 l5 h1,l5 l6 h1,h0 h1 l6 l7'.replace('l3 l4 l5 h1','l3 l4 h1,l4 l5 h1'),[],{l1:3},{...FR,aba:7}).move(p=>[p[0]-1.2-k,p[1],p[2]]);

/* Borrachas pretas em volta do farol e dos piscas. A linha é alisada como a beirada das peças, para assentar nela */
export const alisa=(l,fixo,k=4)=>{for(;k--;){const n=l.length,q=[],g=[];l.forEach((p,i)=>{const a=l[(i+n-1)%n],b=l[(i+1)%n],s=fixo[i]>0;q.push(s?p:p.map((v,c)=>.75*v+.125*(a[c]+b[c])),p.map((v,c)=>(v+b[c])/2));g.push(Math.max(0,(fixo[i]||0)-1),0)});l=q;fixo=g}return [...l,l[0]]};
export function bordaFarol(){const l=['l7','l6','l5','l4','l3','l2','l1','s4','s3','t3'].map(k=>pts(LF)[k]),v=l.slice(1,-1).reverse().map(p=>[p[0],p[1],-p[2]]);return tubo(alisa([...l,...v],[0,0,0,0,0,0,3,0,0,0,0,0,3,0,0,0,0,0]),1,{lados:8,passo:5})}
export function bordaPisca(){const f=pts(JANELA);return tubo(alisa(['w0','w1','w2','w3','w4','w5','u4','u3','u2','u1','u0'].map(k=>f[k]),[2.5,0,0,0,0,1.6,0,0,0,0,2.5]),1.6,{lados:8,passo:5})}
/* ---------- Capa de trás do guidão, com o painel ---------- */
const capaTrasInteira=()=>peca(`S0 876,1084,0;S1 872,1083,48;S2 858,1065,116;S3 844,1045,186;S4 836,1030,230;p0 866,1072,0;p1 860,1068,72;p2 838,1050,108;p3 806,1028,66;p4 794,1020,26;p5 793,1019,0;q0 832,1050,0;q1 830,1048,60;
  g2 815,1020,150;g3 792,1008,104;g4 776,1006,46;g5 773,1006,0;E1 800,1012,230;E2 797,975,224;E3 862,952,196;h2 790,965,150;h3 774,962,98;h4 765,962,46;h5 763,962,0;
  m1 872,897,118;m2 800,900,78;m4 790,902,40;m5 789,902,0;b2 893,852,80;b3 846,828,48;b4 843,821,28;b5 843,820,0`,
 'p0 p1 q1 q0,p1 p2 q1,p2 p3 q1,p3 p4 q1,p4 p5 q0 q1,S0 S1 p1 p0,S1 S2 p2 p1,S2 S3 g2 p2,S3 S4 E1 g2,p2 g2 g3,p2 g3 p3,p3 g3 g4 p4,p4 g4 g5 p5,g2 E1 E2 h2,g2 h2 h3 g3,g3 h3 h4 g4,g4 h4 h5 g5,E2 E3 m1 h2,h3 h2 m1 m2,h3 m2 m4 h4,h4 m4 m5 h5,m1 b2 b3 m2,m2 b3 b4 m4,m4 b4 b5 m5',
 [K('g2 g3 g4 g5',.7),K('p2 g2 E1',1.6),K('m1 m2',.4)],{S4:2,p1:1,p2:1.5,p3:1},{espelha:true,aba:7,fora:()=>[-1,.3,.2]});
/* Janela do painel: medida na foto de quem pilota. t = mm descendo pela rampa do painel, z = mm para o lado; o fundo é uma rampa um pouco abaulada */
const RT=[864,1064],RD=[-.699,-.715],RN=[-.715,.699],naRampa=p=>[p[2],(p[0]-RT[0])*RD[0]+(p[1]-RT[1])*RD[1]],barriga=t=>11*Math.sin(Math.PI*Math.max(0,Math.min(1,t/126))**1.3),daRampa=(z,t,h=0)=>{const k=h+barriga(t);return [RT[0]+RD[0]*t+RN[0]*k,RT[1]+RD[1]*t+RN[1]*k,z]};
export const dobra2=l=>[...l,...[...l].reverse().filter(p=>p[0]>.01).map(p=>[-p[0],...p.slice(1)])];
const JP=contorno(dobra2([[0,0],[28,.6],[56,4],[84,13],[103,23],[107,31],[101,43],[85,63],[64,83],[52,92],[42,108],[31,124],[25,125,1],[19,108],[14,93,1],[0,92]]),3);
const RASA=contorno(dobra2([[0,-9],[28,-8.4],[60,-5],[92,6],[114,19],[118,31],[110,48],[91,70],[70,92],[58,101],[50,118],[34,134],[14,137],[0,137]]),3);
/* A capa abre numa beirada larga que desce até o vidro; a lingueta do meio sobe na altura da beirada de baixo */
export function capaTras(){const m=capaTrasInteira(),perto=(z,t)=>{let d=1e9,h=0;for(const v of m.v){const q=naRampa(v),e=(q[0]-z)**2+(q[1]-t)**2;if(e<d){d=e;h=(v[0]-RT[0])*RN[0]+(v[1]-RT[1])*RN[1]}}return h};
  const f=p=>{const q=naRampa(p),h=(p[0]-RT[0])*RN[0]+(p[1]-RT[1])*RN[1];if(h<-26||q[1]>150)return 99;const d=distancia(q,RASA)[0];return dentro(q,RASA)?-d:d};
  const n=180,cen=[0,56],anel=(l,g)=>{let m=null;for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length],dx=Math.cos(g),dy=Math.sin(g),ex=b[0]-a[0],ey=b[1]-a[1],D=dx*ey-dy*ex;if(Math.abs(D)<1e-9)continue;const ax=a[0]-cen[0],ay=a[1]-cen[1],s=(ax*ey-ay*ex)/D,u=(ax*dy-ay*dx)/D;if(s>0&&u>=-1e-6&&u<=1+1e-6&&(!m||s>m))m=s}return [cen[0]+m*Math.cos(g),cen[1]+m*Math.sin(g)]};
  const alt=Array.from({length:n+1},(_,i)=>{const p=anel(RASA,i/n*2*Math.PI);return perto(...p)}),lisa=i=>{let s=0;for(let k=-4;k<=4;k++)s+=alt[(i+k+n)%n];return s/9};
  const o=abre(m,f,[-RN[0],-RN[1],0],1.5);
  /* contorno de baixo sem a lingueta, para a beirada descer lisa */
  const J2=contorno(dobra2([[0,0],[28,.6],[56,4],[84,13],[103,23],[107,31],[101,43],[85,63],[64,83],[52,92],[42,108],[31,124],[25,126],[0,127]]),3);
  o.junta(grade((s,t)=>{const i=Math.round(t*n)%n,g=i/n*2*Math.PI,a=anel(RASA,g),b=anel(J2,g),q=Math.min(1,s*1.02),k=1-(1-q)**1.6,z=mix(a[0],b[0],q),u=mix(a[1],b[1],q),h1=barriga(u);return daRampa(z,u,mix(lisa(i)-.6,h1,k)-h1)},14,n));
  /* lingueta */
  o.junta(grade((s,t)=>{const q=mix(-1,1,t),u=mix(92,133,s),w=mix(14,25,s),e=Math.min(1,Math.min(1-Math.abs(q),s*1.4)*6)**.6;return daRampa(q*w,u,-1+e*mix(7,8,s))},20,24));
  return o}
/* Mostrador e vidro por cima dele */
const tampaRampa=(l,h)=>{const m=new Malha(),n=l.length,c=[0,50];return m.junta(grade((s,t)=>{const p=l[Math.round(t*n)%n],z=mix(c[0],p[0],s),u=mix(c[1],p[1],s);return daRampa(z,u,h)},16,n))};
export const fundoPainel=()=>{const m=tampaRampa(contorno(dobra2([[0,-3],[60,2],[108,20],[111,31],[88,66],[66,88],[46,112],[32,129],[0,130]]),4),0);m.uv=m.v.map(p=>{const q=naRampa(p);return [(q[0]+112)/224,1-(q[1]+4)/136]});return m};
/* Friso claro do vidro, bem na beirada da janela */
export const bordaPainel=()=>tubo([...JP,JP[0]].map(p=>daRampa(p[0]*.985,p[1],1.2)),1.1,{lados:6,passo:4});
export const seloPainel=()=>new Malha().junta(caixa([0,0,0],[1.6,17,17],.6)).move(p=>{const q=daRampa(p[2],114+p[1]*1,8.2+p[0]);return q});

/* ---------- Para-lama dianteiro pintado (gira) ---------- */
/* Pontos ajustados pelo contorno das fotos da peça solta. A = meio, S = topo, R = vinco que nasce na orelha e corre até a ponta, K e L = beirada de baixo */
export const paralamaD=()=>peca(`A0 1088,628,0;A1 1150,648,0;A2 1200,653,0;A3 1257,641,0;A4 1313,621,0;A5 1391,580,0;A6 1428,553,0;A7 1456,526,0;S0 1037,626,62;S1 1124,643,62;S2 1188,650,47;S3 1251,638,33;S4 1312,618,28;S5 1390,577,25;S6 1425,551,20;N1 1448,527,23;
  R0 1044,600,105;R1 1104,606,101;R2 1172,618,77;R3 1244,619,55;R4 1311,603,53;R5 1384,566,50;R6 1418,545,37;N2 1431,530,40;K0 1057,543,112;K1 1106,480,117;K2 1150,499,110;K3 1130,546,110;L1 1175,538,95;L2 1204,550,81;L3 1272,560,74;L4 1353,554,66;L5 1400,540,52`,
 'A0 S0 S1 A1,A1 S1 S2 A2,A2 S2 S3 A3,A3 S3 S4 A4,A4 S4 S5 A5,A5 S5 S6 A6,A6 S6 N1 A7,S0 R0 R1 S1,S1 R1 R2 S2,S2 R2 R3 S3,S3 R3 R4 S4,S4 R4 R5 S5,S5 R5 R6 S6,S6 R6 N2 N1,R0 K0 K3 R1,K0 K1 K2 K3,R1 K3 L1 R2,K3 K2 L1,R2 L1 L2 R3,R3 L2 L3 R4,R4 L3 L4 R5,R5 L4 L5 R6,R6 L5 N2',
 [K('R0 R1 R2 R3 R4 R5',1.6),K('R5 R6',.8)],{K1:1.6,R0:1},{...FR,aba:6,fora:()=>[.3,1,.3]});
/* Para-lama de dentro, preto, atrás da roda */
export const paralamaDentro=()=>grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),g=b*Math.PI/2,u=mix(-.2+.13*Math.max(0,b-.5)**1.5,1.05,s),w=mix(62,76,s),d=mix(38,60,s),v=338-d*(1-Math.cos(g)**.8);return [1261-Math.cos(u)*v,274+Math.sin(u)*v,Math.sign(a)*w*Math.sin(g)**.85]},44,32);

/* ---------- Banco ---------- */
export const bancoBiz=()=>banco({de:-136,ate:636,topo:alt([[-136,806],[-117,823],[-35,812],[84,801],[173,792],[232,774],[307,762],[403,756],[470,761],[515,754],[575,712],[615,676],[636,645]]),baixo:alt([[-136,798],[-33,774],[47,732],[128,711],[239,680],[385,626],[473,597],[524,592],[600,618],[636,630]]),larg:curva([[-136,58],[-110,84],[-33,118],[60,122],[150,130],[260,150],[380,156],[460,150],[520,126],[560,98],[600,68],[636,48]]),P:D,k:.32,frente:.05}).move(p=>[p[0]-suave(430,600,p[0])*16*Math.min(1.6,(p[2]/80)**2),p[1],p[2]]);

/* ---------- Lanterna que abraça a rabeta, alça preta ---------- */
const LT='a0 -276,779,0;a1 -267,781,36;a2 -177,766,68;a3 -92,751,106;a4 -8,731,133;b1 -240,766,54;b2 -224,738,67;b3 -185,685,62;b4 -190,678,0;c0 -264,754,0;c1 -254,750,40';
export const lanterna=(k=0)=>peca(LT,'a0 a1 c1 c0,a1 b1 b2 c1,c0 c1 b3 b4,c1 b2 b3',[K('a1 b1 b2',.6)],{a1:1.5,b2:2.5,b3:1.5},{espelha:true,aba:6,fora:()=>[-1,.1,.2]}).move(p=>[p[0]+k,p[1],p[2]*(1-k*.004)]);
export const lanternaLado=()=>peca('a1 -267,781,36;a2 -177,767,68;a3 -92,752,107;a4 -8,730,134;b1 -240,766,54;b2 -223,739,67;e1 -172,736,86;e2 -98,733,111','a1 a2 e1 b1,b1 e1 b2,a2 a3 e2 e1,a3 a4 e2',[],{a1:2,a4:3,b2:2.5},{aba:5,fora:()=>[-.2,.3,1]});
export const tampaRabeta=()=>peca('r0 -278,781,0;r1 -268,783,34;r2 -177,772,64;r3 -92,756,102;r4 -8,735,128;s0 -140,790,0;s1 -136,786,50;s2 -60,770,96;s3 0,750,112','r0 r1 s1 s0,r1 r2 s1,r2 r3 s2 s1,r3 r4 s3 s2',[],{r1:1.5,r4:2},{espelha:true,aba:5,fora:()=>[0,1,.1]});
export function alca(){const m=new Malha(),l=[[24,722,112],[30,716,136],[31,714,153],[15,725,163],[-14,756,168],[-50,774,160],[-96,781,126],[-104,784,96],[-60,786,70]];
  for(const s of [1,-1])m.junta(tubo(l.map(p=>[p[0],p[1],p[2]*s]),q=>mix(7,8.4,suave(.3,.6,q)),{lados:16,passo:6}));return m}

/* ---------- Para-lama traseiro com o suporte da placa ---------- */
export function paralamaT(){
  /* w: o ressalto do meio, largo embaixo da lanterna e que afina até sumir perto da ponta */
  return peca(`a0 -164,684,0;aw -163,684,48;a1 -156,684,62;b0 -170,611,0;bw -169,611,56;b1 -158,611,84;c0 -243,520,0;cw -241,520,32;c1 -230,520,69;d0 -290,440,0;dw -287,440,11;d1 -282,440,54;e0 -341,340,0;e1 -338,341,27;e2 -330,354,40;f1 -314,360,43;g1 -250,470,72;h1 -140,560,92;i1 -126,639,90;j1 -90,640,96;k1 -51,560,94`,
   'a0 aw bw b0,aw a1 b1 bw,b0 bw cw c0,bw b1 c1 cw,c0 cw dw d0,cw c1 d1 dw,d0 dw e1 e0,dw d1 e2 e1,e2 d1 f1,d1 c1 g1 f1,c1 b1 h1 g1,b1 a1 i1 h1,i1 j1 k1 h1',
   [K('a1 b1 c1 d1 e2',2.4),K('aw bw cw dw',2)],{e1:2.5,e2:2.5,k1:1.5},{espelha:true,aba:6,fora:()=>[-1,.2,.2]})}
/* Chapa escura embaixo do banco: fecha o vão entre a lateral, a lanterna e o banco */
export const fundoRabeta=()=>peca('t0 -225,742,58;t1 -120,736,94;t2 -22,730,126;t3 100,718,130;t4 210,688,140;t5 330,648,148;t6 429,617,148;u0 -225,765,30;u1 -120,780,62;u2 -22,780,96;u3 100,765,106;u4 210,740,118;u5 330,710,126;u6 429,690,126','t0 t1 u1 u0,t1 t2 u2 u1,t2 t3 u3 u2,t3 t4 u4 u3,t4 t5 u5 u4,t5 t6 u6 u5',[],{},{aba:2});
export const placaMoto=()=>tronco([-184,617,0],[-283,479,0],92,92,1.2,1.2);

/* ---------- Capa preta do quadro, atrás do motor, embaixo da lateral ---------- */
export const capaQuadro=()=>peca(`b4 190,507,145;b5 299,429,141;b6 386,413,150;b7 480,393,133;j 524,378,130;k1 225,468,118;a1 312,394,150;c1 352,284,152;c2 382,250,142;c3 420,234,132;e 466,216,124;f 480,244,124;g 459,300,138;h 458,334,142;i 484,362,136;n1 372,398,158;n2 396,300,158;n3 424,262,146`,
 'b4 b5 a1 k1,b5 b6 n1 a1,a1 n1 n2 c1,c1 n2 c2,n2 n3 c3 c2,n3 f e c3,n2 g n3,g f n3,n1 h g n2,b6 b7 h n1,b7 j i h',[K('a1 c1 c2',1),K('n1 n2 n3',1.3),K('h g f',.6)],{j:1.5,e:1.5,b4:2,k1:2},{aba:5});
/* Parafusos à vista da carenagem interna e do protetor */
export function parafusosInterna(){const m=new Malha();for(const s of [1,-1])for(const [x,y,z] of [[588,407,115],[801,240,150]])m.junta(torno([x,y,z*s],[.05,.05,s],[[13,-3],[13,1.4],[10,2.4],[7,2.4],[6,.4],[0,.4]],28));return m}
/* Coluna escura entre a capa do guidão e o protetor */
export const coluna=()=>torno([915,770,0],[.05,1,0],[[50,0],[52,40],[56,100],[48,126],[0,126]],44);

/* Refletor de dentro da lanterna: três frisos em pé, uma divisão no meio e fileiras de gomos deitados */
export const refletorLanterna=()=>grade((s,t)=>{const q=mix(-1,1,t),y=mix(776,682,s),w=curva([[0,50],[.25,58],[.45,59],[.8,56],[1,52]])(s),z=q*w,x0=curva([[678,-190],[754,-262],[779,-274]])(y)+18*q*q,friso=[0,.34,-.34].some(c=>Math.abs(q-c)<.028)?4:0,cen=Math.abs(q)<.5?1:.35;
  return [x0+9+cen*2.4*Math.abs((s*13)%1*2-1)+1.6*Math.abs((t*22)%1*2-1)-friso,y,z]},104,176);
/* Refletor vermelho chato, encaixado no suporte logo embaixo da lanterna */
export const refletorTras=()=>placa([[-39,672,1],[39,672,1],[37,645,1],[-37,645,1]],0,5,{ch:1}).move(p=>[-164.5-p[2]-(684-p[1])*.09,p[1],p[0]]);
/* Fecho preto entre o protetor de pernas e o capô: de cima não se vê o fundo dos piscas */
export const fechoFrente=()=>{const A=[[846,815,0],[866,829,76],[898,847,126],[921,861,162],[932,824,192]],B=[[966,866,0],[962,868,70],[940,862,128],[934,856,158],[936,822,192]],c=(l,k)=>curva(l.map((p,i)=>[i/4,p[k]])),a=[0,1,2].map(k=>c(A,k)),b=[0,1,2].map(k=>c(B,k));
  return grade((s,t)=>{const q=mix(-1,1,t),w=Math.abs(q);return [0,1,2].map(k=>mix(a[k](w),b[k](w),s)*(k===2&&q<0?-1:1))},6,60)};

/* Caixa de teclas quase rente à capa: acompanha a chapa no ponto [y,z] de cada lado. m = malha da capa de trás */
export function teclas(m,[Y,Z],plano){const X0=(y,z)=>{let l=[];for(const v of m.v){if(Math.abs(v[2]-z)>14||Math.abs(v[1]-y)>14)continue;l.push([(v[1]-y)**2+(v[2]-z)**2+.4,v])}l.sort((a,b)=>a[0]-b[0]);l=l.slice(0,6);let s=0,w=0;for(const [d,v] of l){s+=v[0]/d;w+=1/d}return s/w},moldura=new Malha(),tecla=new Malha();
  /* `plano`: em capa curva a caixinha fica reta, encostada no ponto do meio */
  const reto=new Map(),X=!plano?X0:(y,z)=>{const s=Math.sign(z);if(!reto.has(s))reto.set(s,[(X0(Y+12,s*Z)+X0(Y-12,s*Z)+X0(Y,s*(Z+10))+X0(Y,s*(Z-10)))/4-1,(X0(Y+12,s*Z)-X0(Y-12,s*Z))/24,(X0(Y,s*(Z+10))-X0(Y,s*(Z-10)))/20]);const [a,b,c]=reto.get(s);return a+b*(y-Y)+c*(Math.abs(z)-Z)};
  const caixinha=(o,s,c,[h,l],alto)=>{const n=10,k=grade((a,b)=>{const u=mix(-1,1,a),v=mix(-1,1,b),e=Math.min(1,Math.min(1-Math.abs(u),1-Math.abs(v))*7)**.5,y=Y+c+u*h/2,z=s*(Z+v*l/2);return [X(y,z)+3-(alto+3)*e,y,z]},16,16);if(s<0)k.t=k.t.map(t=>[t[0],t[2],t[1]]);o.junta(k)};
  for(const s of [1,-1]){caixinha(moldura,s,0,[36,31],1.4);caixinha(tecla,s,8,[14,23],3.2);caixinha(tecla,s,-8,[14,23],2.6)}return {moldura,tecla}}
