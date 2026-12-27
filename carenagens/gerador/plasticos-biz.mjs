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
const lateralInteira=()=>peca(`t0 -219,731,82;t1 -120,728,114;t2 -22,727,134;t3 100,717,137;t4 210,686,148;t5 330,646,157;t6 429,615,157;
  s1 -115,708,127;s2 -8,698,157;s3 105,675,178;s4 222,640,197;s5 345,600,207;s6 440,532,181;s7 510,445,146;
  m1 -119,672,113;m2 -17,637,155;m3 98,591,175;m4 211,541,188;m5 321,474,187;m6 419,430,173;
  b0 -181,683,67;b1 -120,645,98;b2 -26,602,121;b3 93,549,141;b4 195,501,152;b5 299,423,144;b6 386,409,160;b7 480,389,141;b8 574,369,114;
  f1 465,588,150;f2 495,554,141;f3 524,505,130;f4 550,452,121`,
 't0 t1 s1,t0 s1 m1 b0,m1 b1 b0,t1 t2 s2 s1,t2 t3 s3 s2,t3 t4 s4 s3,t4 t5 s5 s4,t5 t6 s6 s5,s1 s2 m2 m1,s2 s3 m3 m2,s3 s4 m4 m3,s4 s5 m5 m4,s5 s6 m6 m5,m1 m2 b2 b1,m2 m3 b3 b2,m3 m4 b4 b3,m4 m5 b5 b4,m5 m6 b6 b5,m6 s7 b7 b6,s6 s7 m6,t6 f1 s6,f1 f2 s6,f2 f3 s7 s6,f3 f4 s7,s7 f4 b8 b7',
 [K('s4 s5 s6 s7 b8',1.2),K('m1 m2 m3 m4 m5 m6 s7',.9)],{t0:3,b0:2.5,b5:2.5,b8:3,t6:2},{aba:6});

/* Meia-lua na beirada de cima, por onde a alça entra */
export const lateral=()=>abre(lateralInteira(),p=>p[1]<690?99:Math.hypot(p[0]-26,(p[1]-731)*.95)-23,[0,0,-1],8);

/* ---------- Escudo frontal pintado: capô com o V rebaixado, asas em volta dos piscas, quina do arco e a perna que desce até embaixo ---------- */
/* Medido em quatro fotos da peça original solta mais as três de estúdio. As pernas soltas fecham uns 5 cm; aqui estão abertas como na moto */
const JANELA='w0 923,871,146;w1 968,856,138;w2 1020,833,129;w3 1074,805,120;w4 1125,773,110;w5 1184,707,98;u0 932,824,204;u1 983,809,194;u2 1035,793,184;u3 1088,779,170;u4 1142,752,150';
export const BORDA='i0 932,824,204;i1 957,788,209;i2 980,754,212;i3 993,712,214;i4 985,685,214;i5 950,626,212;i6 895,548,212;i7 815,473,208;i8 768,437,204;i9 795,343,206;i10 840,264,194;i11 880,205,168;i12 908,160,130';
/* Vinco em V no alto da testa: a parte de cima do V fica um degrau abaixo e volta ao nível antes da beirada. V = x da linha para cada z */
export const testaEmV=(m,V,topo,h,larg,voltas=2)=>{const f=curva(V),b=curva(topo),l=Array.from({length:81},(_,i)=>{const z=(i/40-1)*larg*1.15;return [z,f(Math.abs(z))]}),s=(d,A,B)=>{const t=Math.max(0,Math.min(1,(d-A)/(B-A)));return t*t*(3-2*t)};
  const dist=p=>{let e=1e9;for(let i=0;i<80;i++){const [a,c]=l[i],dz=l[i+1][0]-a,dx=l[i+1][1]-c,t=Math.max(0,Math.min(1,((p[2]-a)*dz+(p[0]-c)*dx)/(dz*dz+dx*dx)));e=Math.min(e,Math.hypot(p[2]-a-t*dz,p[0]-c-t*dx))}return p[0]<f(Math.min(Math.abs(p[2]),larg*1.15))?e:-e},dentro=p=>Math.abs(p[2])<larg*1.1&&p[1]>700&&p[0]>850;
  refina(m,p=>{if(!dentro(p))return false;const d=dist(p);return d>-5&&d<11},voltas);
  return m.move(p=>{if(!dentro(p))return p;const z=Math.abs(p[2]),k=h*s(dist(p),0,6)*s(p[0]-b(z),2,42)*(1-s(z,larg*.65,larg));return [p[0]-k*.5,p[1]-k*.86,p[2]]})};
const escudoLiso=()=>peca(`c0 962,880,0;c05 1041,854,0;v3 1110,814,0;d1 1163,768,0;c3 1212,713,0;c4 1243,677,0;g1 966,880,45;g2 947,876,88;v0 979,866,89;v1 1035,852,70;v2 1088,827,42;x1 1148,766,60;x2 1194,714,55;
  ${JANELA};${BORDA.replace('i0 932,824,204;','')};
  q1 1213,695,77;q2 1240,675,28;l0 1246,662,0;l1 1227,663,45;l2 1197,668,88;l3 1153,673,138;l4 1108,675,173;m0 1042,735,206;m1 1101,727,188;
  f0 1234,654,0;f1 1213,655,50;f2 1172,647,90;f3 1103,621,114;f4 1022,556,120;f5 970,480,122;f6 925,390,116;f7 903,290,106;f8 902,176,102;
  a4 1050,655,190;a5 990,565,193;a6 935,482,193;a7 902,385,189;a8 891,290,172;a9 898,206,148`,
 `c0 g1 v1 c05,g1 g2 v0 v1,c05 v1 v2 v3,g2 w0 w1 v0,v0 w1 w2 v1,v1 w2 w3 v2,v2 w3 w4 x1,v3 v2 x1 d1,d1 x1 x2 c3,x1 w4 w5 x2,c3 x2 q2 c4,x2 w5 q1 q2,
  c4 q2 l1 l0,q2 q1 l2 l1,w5 l3 l2 q1,u4 l3 w5,u4 m1 l3,u3 m1 u4,u2 m0 m1 u3,u1 m0 u2,u0 i1 u1,u1 i1 i2 m0,i2 i3 m0,m1 l4 l3,m0 a4 l4 m1,i3 i4 a4 m0,i4 i5 a5 a4,i5 i6 a6 a5,i6 i7 a7 a6,i7 i8 a7,i8 i9 a8 a7,i9 i10 a9 a8,i10 i11 a9,i11 i12 a9,
  l0 l1 f1 f0,l1 l2 f2 f1,l2 l3 f3 f2,l3 l4 f3,l4 a4 f3,a4 a5 f4 f3,a5 a6 f5 f4,a6 a7 f6 f5,a7 a8 f7 f6,a8 a9 f8 f7,a9 i12 f8`,
 [K('v0 v1 v2 v3',3.1),K('w5 q1 q2',5),K('l0 l1 l2 l3',2),K('l3 l4',.8),K('a4 a5 a6 a7 a8 a9',.8)],{w5:1.1,u0:2.5,w0:3,i12:1,f8:1.2,i8:2.2,c0:.5},{...FR,aba:p=>p[1]>702&&Math.abs(p[2])>92&&Math.abs(p[2])<203?1.2:7});
export const escudo=()=>testaEmV(escudoLiso(),[[0,1110],[6,1108.6],[14,1104],[42,1083],[66,1045],[90,980]],[[0,962],[90,947]],3.4,92);

/* Lente do pisca e o fundo dela */
const noFundo=(k,q)=>{const f=pts(JANELA),o={};for(const n in f){const q=/w0|u0|w5/.test(n)?Math.min(k,3):k;o[n]=[f[n][0]-q*.45,f[n][1]-q*.5,f[n][2]-q*.75]};return o};
export function pisca(k=1.2,bojo=5){const o=noFundo(k),md=(a,b,h)=>[0,1,2].map(c=>(o[a][c]+o[b][c])/2+h*[.45,.5,.75][c]);
  const P={...o,d0:md('w0','u0',2),d1:md('w1','u1',bojo),d2:md('w2','u2',bojo),d3:md('w3','u3',bojo),d4:md('w4','u4',bojo*.7)};
  return casco({pontos:P,faces:L('w0 w1 d1 d0,w1 w2 d2 d1,w2 w3 d3 d2,w3 w4 d4 d3,w4 w5 d4,u0 u1 d1 d0,u1 u2 d2 d1,u2 u3 d3 d2,u3 u4 d4 d3,u4 w5 d4'),cantos:{w5:3,u0:2.5,w0:2.5},nivel:4,aba:5,fora:()=>[.45,.5,.75],uv:uvMm})}

/* Fundo do pisca: nervuras em pé, finas, entre a beirada de cima e a de baixo; a parte de trás é escura */
const beira=n=>{const f=pts(JANELA),l=n.split(' ').map(k=>f[k]);return s=>[0,1,2].map(c=>curva(l.map((p,i)=>[i/(l.length-1),p[c]]))(s))};
export function fundoPisca(a,b,fio=1){const T=beira('w0 w1 w2 w3 w4 w5'),B=beira('u0 u1 u2 u3 u4 w5'),n=Math.round((b-a)*(fio?640:40));
  return grade((s,t)=>{const u=mix(a,b,s),p=T(u),q=B(u),g=Math.min(1,Math.min(t,1-t,fio?u*2.4:1)*5)**.5,h=-.8-g*(13+6*Math.sin(Math.PI*t))-(fio?1.7*Math.abs((u*80)%1*2-1)*g:0)-(t>.5&&fio?2:0)*g;return [0,1,2].map(c=>mix(p[c],q[c],t)+h*[.45,.5,.75][c])},n,fio?18:14)}
/* Fundo do farol: bacia espelhada em facetas largas em volta da lâmpada, e gomos finos em pé nas duas pontas que sobem */
const naFarol=(()=>{const yT=curva([[-1,1050],[-.72,1030],[-.4,1013],[0,1007],[.4,1013],[.72,1030],[1,1050]]),yB=curva([[-1,932],[-.9,922],[-.5,909],[0,904],[.5,909],[.9,922],[1,932]]),W=curva([[0,101],[.22,98],[.45,92],[.7,86],[.88,79],[1,70]]),
  xT=curva([[0,1010],[.41,998],[.74,968],[1,939]]),xM=curva([[0,1022],[.5,1005],[1,950]]),xB=curva([[0,1008],[.5,1000],[.9,986],[1,979]]);
  return (s,q)=>{const a=Math.abs(q);return [mix(mix(xT(a),xM(a),Math.min(1,s*2)),xB(a),Math.max(0,s*2-1)),mix(yT(q),yB(q),s),q*W(s)]}})();
const uvFarol=p=>[(p[2]+104)/208,(p[1]-880)/170];
export const fundoFarol=()=>espelho(naFarol,{y:964,raio:[56,72],funda:50,cols:[-1,-.94,-.88,-.82,-.76,-.7,-.42,-.15,.15,.42,.7,.76,.82,.88,.94,1],uv:uvFarol,pe:.97,rec:1.2}).junta(aro(992,964,13));
export const capaLampada=()=>capa(992,964,13);
/* Risca preta entre a bacia do farol e a ponta de cada lado, por dentro do vidro */
export const riscaFarol=()=>{const m=new Malha();for(const q of [.72,-.72])m.junta(tubo(Array.from({length:16},(_,i)=>{const s=i/15,p=naFarol(s*.62,q*(1+.36*s));return [p[0]-1.5,p[1],p[2]]}),1.5,{lados:8,passo:6}));return m};
/* ---------- Protetor de pernas preto: meio saliente e lados fundos que vão até a borda pintada ---------- */
const BORDA_P=BORDA.replace(/ (\d+),(\d+),(\d+)/g,(_,x,y,z)=>` ${x-3},${+y+2},${z-1}`);
/* Medido em quatro fotos da peça original solta. n = beirada da coluna, h t = chifres e topo, b c d e f g = fileiras do miolo com o canal do gancho, r s = degrau da quina em V, p = vinco da aba, a = arco do túnel, u v w = perna */
const PROT=`n0 838,821,0;n1 842,823,25;n2 846,825,35;n3 862,833,47;h1 905,847,52;h2 942,862,33;h3 955,866,62;t1 935,864,90;t2 908,862,124;t3 904,857,158;t4 916,842,182;
  a3 900,828,82;a4 915,826,135;b0 883,765,0;b1 881,765,27;b2 870,764,36;b3 883,764,60;b4 908,766,88;b5 938,772,138;c0 899,712,0;c1 897,712,27;c2 890,711,39;c3 905,711,62;c4 926,712,97;c5 957,714,145;
  d0 884,650,0;d1 885,650,22;d2 887,651,42;d3 903,654,76;d4 922,652,102;d5 941,650,130;e0 832,587,0;e1 832,587,22;e2 834,587,42;e3 862,592,80;e4 894,597,108;f0 779,531,0;f1 779,531,22;f2 781,531,42;f3 810,538,74;f4 846,548,94;g0 738,508,0;g1 738,508,22;g2 741,505,42;g3 768,505,68;
  r0 988,691,184;r1 962,648,156;r2 932,601,131;r3 896,557,111;r4 857,514,94;r5 797,481,82;r6 712,478,73;s1 980,645,161;s2 952,598,139;s3 917,554,120;s4 877,508,104;s5 810,468,93;s6 720,466,84;
  p1 944,610,194;p2 887,538,194;p3 813,474,191;p4 763,438,185;e5 688,504,0;e6 690,502,24;e7 694,493,46;e8 702,458,96;e9 684,432,122;a0 701,508,0;a1 703,506,24;a2 708,498,48;a5 717,460,102;a6 695,433,132;${BORDA_P};
  q1 742,436,150;u1 770,392,190;v1 748,392,158;w1 696,404,112;u2 775,342,188;v2 751,338,157;w2 698,356,120;u3 814,262,178;v3 787,262,151;w3 727,300,132;u4 858,203,154;v4 822,205,142;w4 748,240,133;w5 822,196,134`;
const protetorInteiro=()=>peca(PROT,
 `n0 n1 b1 b0,n1 n2 b2 b1,n2 n3 b3 b2,n3 h1 a3,n3 a3 b4 b3,h1 h2 h3 t1,h1 t1 a3,a3 t1 t2 a4,t2 t3 a4,t3 t4 a4,a3 a4 b5 b4,t4 i0 i1 a4,a4 i1 b5,
  b0 b1 c1 c0,b1 b2 c2 c1,b2 b3 c3 c2,b3 b4 c4 c3,b4 b5 c5 c4,b5 i1 i2 c5,c5 i2 i3 r0,c0 c1 d1 d0,c1 c2 d2 d1,c2 c3 d3 d2,c3 c4 d4 d3,c4 c5 d5 d4,c5 r0 r1 d5,
  d0 d1 e1 e0,d1 d2 e2 e1,d2 d3 e3 e2,d3 d4 e4 e3,d4 d5 r2 e4,d5 r1 r2,e0 e1 f1 f0,e1 e2 f2 f1,e2 e3 f3 f2,e3 e4 f4 f3,e4 r2 r3 f4,f0 f1 g1 g0,f1 f2 g2 g1,f2 f3 g3 g2,f3 f4 r4 g3,f4 r3 r4,g0 g1 a1 a0,g1 g2 a2 a1,g2 g3 r5 a2,g3 r4 r5,a2 r5 r6,
  r0 s1 r1,r1 s1 s2 r2,r2 s2 s3 r3,r3 s3 s4 r4,r4 s4 s5 r5,r5 s5 s6 r6,r0 i3 i4,r0 i4 p1 s1,s1 p1 s2,s2 p1 p2 s3,s3 p2 p3 s4,s4 p3 p4 s5,i4 i5 p1,i5 i6 p2 p1,i6 i7 p3 p2,i7 i8 p4 p3,
  e5 e6 a1 a0,e6 e7 a2 a1,e7 e8 a5 a2,a2 a5 s6 r6,e8 e9 a6 a5,s5 q1 a5 s6,s5 p4 q1,a5 q1 a6,p4 i8 u1,i8 i9 u2 u1,p4 u1 v1 q1,q1 v1 w1 a6,u1 u2 v2 v1,v1 v2 w2 w1,i9 i10 u3 u2,u2 u3 v3 v2,v2 v3 w3 w2,i10 i11 u4 u3,u3 u4 v4 v3,v3 v4 w4 w3,i11 i12 u4,u4 i12 w5 v4,v4 w5 w4`,
 [K('a0 a1 a2 a5 a6',2.5),K('n1 b1 c1',1.2),K('n2 b2 c2',1),K('r0 r1 r2 r3 r4 r5 r6',3.2),K('s1 s2 s3 s4 s5',2.2),K('p1 p2 p3 p4 u1 u2 u3 u4',1.2),K('v1 v2 v3',.6)],{i8:2.2,i12:1.5,i0:1,h2:2,h3:1.6,r6:1.5,s6:1.5,a5:1,w2:1,w4:1.6,w5:1},{espelha:true,aba:5,fora:()=>[-1,.4,.3]});
/* Aba chata que vai para trás por dentro da carenagem interna: a direita é reta embaixo, a esquerda sobe */
const abaProt=e=>{const m=peca('a6 728,436,124;x3 657,456,122;x2 600,476,117;x1 528,498,114;y1 '+(e?'555,381,104;y2 625,377,106;y3 690,402,112;w1 728,398,126':'553,372,106;y2 622,358,110;y3 684,337,113;w1 728,325,130'),'x1 x2 y2 y1,x2 x3 y3 y2,x3 a6 w1 y3',[],{x1:3,y1:3,y3:e?0:.5},{aba:4,fora:()=>[0,.1,1]});
  return e?m.move(p=>[p[0],p[1],-p[2]]):m};
export function protetor(){let m=protetorInteiro();
  /* janela comprida da perna, furo da chave e os dois rasgos do canal */
  const rip=new Malha();
  m=abre(m,p=>{const x=p[0],y=p[1],z=Math.abs(p[2]);if(y>400||y<270||x<730)return 99;const c=168+(340-y)*-.06,w=y>340?17-((y-340)/52)**2*17:17-((340-y)/62)**4*17;return Math.abs(z-c)-w},[.6,0,-.5],9);
  for(const s of [1,-1])rip.junta(tubo([[782,392,164*s],[790,340,166*s],[806,280,164*s]],2.2,{lados:8,passo:10}));m.junta(rip);
  m=abre(m,p=>p[2]<20||p[1]<750?99:Math.hypot(p[1]-803,p[2]-82)-25,[.86,-.3,-.3],9);
  for(const y of [765,749])m=abre(m,p=>Math.abs(p[2])>40||Math.abs(p[1]-y)>12||p[0]>930?99:Math.max(Math.abs(p[1]-y)-1.6,Math.abs(p[2])-23),[1,0,0],5);
  const e=abaProt(1);e.t=e.t.map(t=>[t[0],t[2],t[1]]);e.n=[];return m.junta(abaProt()).junta(e)}
/* Detalhes do protetor: miolo da chave, três rasgos, gancho e parafusos */
export function chaveBiz(){return torno([907,804,82],uni([-.88,.3,.3]),[[27,-8],[27,3],[24,6],[20,6],[19,3],[17,3],[16,6],[5,6],[4,3],[0,3]],44)}
export const ganchoProtetor=()=>new Malha().junta(caixa([895,712,0],[12,30,24],3)).junta(tubo([[890,712,0],[877,706,0],[869,694,0],[871,680,0],[881,676,0]],4.5,{lados:14,passo:3}));
export function parafProtetor(){const m=new Malha();for(const s of [1,-1])for(const [x,y,z,d] of [[918,679,77,[-.85,.35,.35]],[991,708,186,[-.8,.1,.55]],[770,434,184,[-.75,.1,.6]],[789,240,142,[-.6,0,.8]]])m.junta(torno([x,y,z*s],uni([d[0],d[1],d[2]*s]),[[11,-4],[11,1.6],[8.6,2.6],[6,2.6],[5.4,.6],[0,.6]],26));return m}

/* ---------- Carenagem interna: por cima do quadro, do banco até o protetor, com as duas pernas ---------- */
export const interna=()=>peca(`F0 700,507,0;F1 703,505,30;F2 706,498,50;F3 713,473,83;F4 712,462,102;F5 692,431,135;M0 648,514,0;M1 649,513,30;M2 651,508,48;M3 655,484,84;M4 654,474,106;M5 628,456,133;
  N0 609,521,0;N1 609,520,30;N2 606,518,50;N3 600,503,87;N4 577,494,116;N5 554,484,130;P0 601,565,0;P1 600,564,32;P2 594,560,56;P3 576,550,90;P4 554,543,114;P5 503,520,131;
  Q0 620,634,0;Q1 618,634,30;Q2 607,640,54;Q3 576,637,75;Q4 540,632,95;Q5 512,592,126;S 516,634,116;R 472,567,139;T1 489,640,132;T2 446,621,152;T3 450,654,151;T 413,671,164`,
 `F0 F1 M1 M0,F1 F2 M2 M1,F2 F3 M3 M2,F3 F4 M4 M3,F4 F5 M5 M4,M0 M1 N1 N0,M1 M2 N2 N1,M2 M3 N3 N2,M3 M4 N4 N3,M4 M5 N5 N4,N0 N1 P1 P0,N1 N2 P2 P1,N2 N3 P3 P2,N3 N4 P4 P3,N4 N5 P5 P4,
  P0 P1 Q1 Q0,P1 P2 Q2 Q1,P2 P3 Q3 Q2,P3 P4 Q4 Q3,P4 Q5 S Q4,P4 P5 R Q5,Q5 T2 T1 S,Q5 R T2,T1 T2 T T3`,
 [K('F2 M2 N2 P2 Q2',1.4),K('F3 M3 N3',2.6),K('M0 N0 P0',0),K('N1 P1',.3)],{T:2.5,F5:2.5,F0:0},{espelha:true,aba:5,fora:()=>[0,1,.4]});
/* ---------- Capa do farol pintada (gira com o guidão) ---------- */
const LF='l1 936,1043,104;l2 953,1009,103;l3 973,980,94;l4 984,952,86;l5 988,923,76;l6 1013,906,42;l7 1014,895,0;t3 1010,1014,0;s3 1005,1019,42;s4 978,1031,78';
/* Medida em três fotos da peça solta e na moto: cúpula, sulco em volta do farol, braços quase retos e a gola estreita dos dois parafusos */
const capaInteira=()=>peca(`t0 878,1085,0;t1 937,1071,0;t2 986,1041,0;s0 874,1086,52;s1 933,1070,54;s2 976,1044,50;${LF};q0 864,1074,108;q1 903,1062,110;v0 862,1058,133;v1 893,1021,123;v2 919,985,110;v3 951,953,94;
  r0 855,1061,152;r1 856,1049,194;r2 866,1014,221;r3 892,984,220;a1 899,1034,154;a2 909,1008,190;a3 938,987,152;a4 969,955,117;b1 914,966,199;b2 958,953,160;b3 984,940,124;
  u1 884,953,188;u2 882,934,152;u3 890,918,112;j0 966,899,0;j1 962,902,36;j2 936,908,64;j3 916,914,84;c0 950,877,0;c1 934,871,38;c2 895,857,68;n1 884,888,78`,
 `t0 s0 s1 t1,t1 s1 s2 t2,t2 s2 s3 t3,s0 q0 q1 s1,s1 q1 l1 s4 s2,s2 s4 s3,q0 v0 v1 q1,q1 v1 l2 l1,v1 v2 l3 l2,v2 v3 l4 l3,v3 l5 l4,
  v0 r0 a1 v1,r0 r1 a2 a1,r1 r2 r3 a2,v1 a1 a3 v2,a1 a2 a3,a2 r3 b1,a2 b1 b2 a3,v2 a3 a4 v3,a3 b2 b3 a4,v3 a4 b3 l5,
  r3 u1 b1,b1 u1 u2 b2,b2 u2 u3 b3,l5 b3 u3 j3,l5 j3 j2,l5 j2 j1 l6,l6 j1 j0 l7,j0 j1 c1 c0,j1 j2 c2 c1,j2 j3 n1 c2,u3 n1 j3`,
 [K('q0 q1 l1',1.2),K('v0 v1 v2 v3 l5',2.6),K('b1 b2 b3 l5',1.6),K('j0 j1 j2 j3',1.2)],{l1:3,l5:2,c2:1.5,r0:1.5,r1:1,r2:.6,r3:1,b1:.8},{...FR,aba:2.5});
/* Abre um vão na chapa: fica o que tem f > 0, com a beirada virada para dentro */
/* Divide em quatro os triângulos em que perto(ponto) é verdade, sem abrir emenda */
export function refina(m,perto,voltas=1){
  for(let k=0;k<voltas;k++){const E=new Map(),meio=(a,b)=>{const c=a<b?a+'_'+b:b+'_'+a;if(!E.has(c))E.set(c,m.ponto(m.v[a].map((x,i)=>(x+m.v[b][i])/2),m.uv[a].map((x,i)=>(x+m.uv[b][i])/2)));return E.get(c)};
    const G=m.v.map(perto),parte=(a,b)=>G[a]||G[b];
    m.t=m.t.flatMap(t=>{const e=[0,1,2].map(i=>parte(t[i],t[(i+1)%3])),n=e.filter(Boolean).length;if(!n)return [t];const j=n===1?e.indexOf(true):n===2?(e.indexOf(false)+1)%3:0,[a,b,c]=[t[j],t[(j+1)%3],t[(j+2)%3]],p=meio(a,b);
      if(n===1)return [[a,p,c],[p,b,c]];const q=meio(b,c);if(n===2)return [[p,b,q],[a,p,q],[a,q,c]];const r=meio(c,a);return [[a,p,r],[p,b,q],[r,q,c],[p,q,r]]})}
  return m}
export function abre(m,f,vira=[-.45,-.89,0],aba=5){
  refina(m,p=>f(p)<12,2);
  const F=m.v.map(f),C=new Map(),corte=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;if(!C.has(k)){const t=F[a]/(F[a]-F[b]);C.set(k,m.ponto(m.v[a].map((x,i)=>mix(x,m.v[b][i],t)),m.uv[a].map((x,i)=>mix(x,m.uv[b][i],t))))}return C.get(k)},bordas=[],T=[];
  for(const t of m.t){const d=t.map(i=>F[i]>0),n=d.filter(Boolean).length;if(n===3)T.push(t);if(n===3||!n)continue;const k=n===1?d.indexOf(true):d.indexOf(false),a=t[k],b=t[(k+1)%3],c=t[(k+2)%3],p=corte(a,b),q=corte(a,c);if(n===1){T.push([a,p,q]);bordas.push([p,q])}else{T.push([p,b,c],[p,c,q]);bordas.push([q,p])}}
  const fundo=new Map(),desce=i=>{if(!fundo.has(i))fundo.set(i,m.ponto(m.v[i].map((x,c)=>x+vira[c]*aba),m.uv[i]));return fundo.get(i)};
  for(const [a,b] of bordas){const A=desce(a),B=desce(b);T.push([b,a,A],[b,A,B])}
  m.t=T;m.n=[];return m}
/* Capa do farol. Tambor: um furo pequeno de cada lado, só para a haste do espelho. Disco: vão grande do lado direito, em volta do reservatório do freio. A boca da ponta direita dá passagem ao manete */
const VAO=contorno([[148,1031],[168,1037],[194,1034],[204,1028],[207,1020],[200,1012],[190,1008],[166,1007],[151,1015]],3);
export function capaFarol(disco){const furo=s=>p=>p[1]<1012||p[2]*s<0?99:(Math.hypot((p[0]-881)/8,(p[2]-190*s)/15)-1)*8,parafuso=p=>p[1]>900||Math.abs(p[2])<45?99:(Math.hypot((p[1]-881)/9,(p[0]-907)/8)-1)*8;let m=abre(abre(abre(capaInteira(),parafuso,[-.5,0,-.2],4),furo(-1)),p=>p[2]<186?99:(Math.hypot((p[0]-866)/36,(p[1]-985)/19)-1)*19,[-.3,0,-.95],7);
  return disco?abre(m,p=>{if(p[2]<100||p[1]<960)return 99;const q=[p[2],p[1]],d=distancia(q,VAO)[0];return dentro(q,VAO)?-d:d}):abre(m,furo(1))}
/* Lente e refletor do farol */
export const lenteFarol=(k=0)=>peca(LF+';h0 1036,966,0;h1 1022,966,50;h2 978,1004,84',
 't3 s3 h1 h0,s3 s4 h2 h1,s4 l1 l2 h2,l2 l3 h1 h2,l3 l4 l5 h1,l5 l6 h1,h0 h1 l6 l7'.replace('l3 l4 l5 h1','l3 l4 h1,l4 l5 h1'),[],{l1:3},{...FR,aba:3}).move(p=>[p[0]-1.2-k,p[1],p[2]]);

/* Borrachas pretas em volta do farol e dos piscas. A linha é alisada como a beirada das peças, para assentar nela */
export const alisa=(l,fixo,k=4)=>{for(;k--;){const n=l.length,q=[],g=[];l.forEach((p,i)=>{const a=l[(i+n-1)%n],b=l[(i+1)%n],s=fixo[i]>0;q.push(s?p:p.map((v,c)=>.75*v+.125*(a[c]+b[c])),p.map((v,c)=>(v+b[c])/2));g.push(Math.max(0,(fixo[i]||0)-1),0)});l=q;fixo=g}return [...l,l[0]]};
export function bordaFarol(){const l=['l7','l6','l5','l4','l3','l2','l1','s4','s3','t3'].map(k=>pts(LF)[k]),v=l.slice(1,-1).reverse().map(p=>[p[0],p[1],-p[2]]);return tubo(alisa([...l,...v],[0,0,0,0,0,0,3,0,0,0,0,0,3,0,0,0,0,0]),1,{lados:8,passo:5})}
export function bordaPisca(){const f=pts(JANELA);return tubo(alisa(['w0','w1','w2','w3','w4','w5','u4','u3','u2','u1','u0'].map(k=>f[k]),[2.5,0,0,0,0,1.6,0,0,0,0,2.5]),1.6,{lados:8,passo:5})}
/* ---------- Capa de trás do guidão, com o painel ---------- */
const capaTrasInteira=()=>peca(`S0 876,1084,0;S1 872,1083,48;S2 858,1064,118;S3 852,1050,186;S4 850,1034,224;p0 866,1072,0;p1 860,1068,72;p2 838,1050,108;p3 806,1028,66;p4 794,1020,26;p5 793,1019,0;q0 832,1050,0;q1 830,1048,60;
  g2 815,1020,150;g3 792,1008,104;g4 776,1006,46;g5 773,1006,0;E1 802,1012,229;E2 798,975,224;E3 862,952,196;h2 790,965,150;h3 774,962,98;h4 765,962,46;h5 763,962,0;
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
 [K('R0 R1 R2',1.3),K('R2 R3',.6),K('R3 R4 R5',.25)],{K1:1.6,R0:1},{...FR,aba:6,fora:()=>[.3,1,.3]});
/* Para-lama de dentro, preto, atrás da roda */
export const paralamaDentro=()=>grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),g=b*Math.PI/2,u=mix(-.2+.13*Math.max(0,b-.5)**1.5,1.05,s),w=mix(62,76,s),d=mix(38,60,s),v=338-d*(1-Math.cos(g)**.8);return [1261-Math.cos(u)*v,274+Math.sin(u)*v,Math.sign(a)*w*Math.sin(g)**.85]},44,32);

/* ---------- Banco ---------- */
export const bancoBiz=()=>banco({de:-136,ate:636,topo:alt([[-136,806],[-117,823],[-35,812],[84,801],[173,792],[232,774],[307,762],[403,756],[470,761],[515,754],[575,712],[615,676],[636,645]]),baixo:alt([[-136,798],[-33,774],[47,732],[128,711],[239,680],[385,626],[473,597],[524,592],[600,618],[636,630]]),larg:curva([[-136,58],[-110,84],[-33,118],[60,122],[150,130],[260,150],[380,156],[460,150],[520,126],[560,98],[600,68],[636,48]]),P:D,k:.32,frente:.05}).move(p=>[p[0]-suave(430,600,p[0])*16*Math.min(1.6,(p[2]/80)**2),p[1],p[2]]);

/* ---------- Lanterna que abraça a rabeta, alça preta ---------- */
const LT='a0 -276,779,0;a1 -264,781,58;a2 -177,766,84;a3 -92,751,112;a4 -8,731,133;b1 -238,767,76;b2 -221,732,82;b3 -185,685,63;b4 -190,676,0;c0 -264,750,0;c1 -252,746,60';
export const lanterna=(k=0)=>peca(LT,'a0 a1 c1 c0,a1 b1 b2 c1,c0 c1 b3 b4,c1 b2 b3',[K('a1 b1 b2',.6)],{a1:1.5,b2:2.5,b3:1.5},{espelha:true,aba:6,fora:()=>[-1,.1,.2]}).move(p=>[p[0]+k,p[1],p[2]*(1-k*.004)]);
export const lanternaLado=()=>peca('a1 -264,781,58;a2 -177,767,85;a3 -92,752,113;a4 -8,730,134;b1 -238,767,77;b2 -221,731,83;e1 -168,727,101;e2 -96,729,121','a1 a2 e1 b1,b1 e1 b2,a2 a3 e2 e1,a3 a4 e2',[],{a1:2,a4:3,b2:2.5},{aba:5,fora:()=>[-.2,.3,1]});
export const tampaRabeta=()=>peca('r0 -278,781,0;r1 -264,783,56;r2 -177,772,80;r3 -92,756,108;r4 -8,735,128;s0 -140,790,0;s1 -136,786,50;s2 -60,770,96;s3 0,750,112','r0 r1 s1 s0,r1 r2 s1,r2 r3 s2 s1,r3 r4 s3 s2',[],{r1:1.5,r4:2},{espelha:true,aba:5,fora:()=>[0,1,.1]});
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
/* Desenhadas sobre a foto do par de peças originais: as medidas são da foto e giram para a posição na moto. A direita e a esquerda são diferentes */
const naFotoTampa=(t,e)=>t.replace(/(\w+) (\d+),(\d+),(\d+)/g,(_,n,x,y,z)=>{const a=(e?12.4:7.4)*Math.PI/180,u=e?350-x:x-130,v=e?y-238:y-38;return `${n} ${(324.8+.846*(u*Math.cos(a)-v*Math.sin(a))).toFixed(1)},${(431-.846*(u*Math.sin(a)+v*Math.cos(a))).toFixed(1)},${z}`});
const TAMPA_D=`e0 102,50,139;e1 130,38,130;e2 210,36,130;e3 305,47,130;e4 336,60,142;e5 324,82,139;e6 310,120,138;e7 308,146,139;e8 320,176,141;e9 331,209,143;ea 308,209,146;eb 265,200,148;ec 205,196,147;ed 155,125,146;s1 135,48,142;s2 210,46,142;s3 297,55,142;
  i1 154,70,163;i2 212,68,165;i3 280,71,164;i4 274,95,163;i5 280,132,162;i6 298,163,159;i7 290,180,157;i8 226,180,159;i9 192,140,163`,
 TAMPA_E=`e0 388,250,139;e1 350,238,130;e2 270,225,130;e3 155,224,130;ef 75,226,130;e4 69,240,141;e5 100,265,139;e6 140,298,138;e7 163,335,138;e8 164,365,139;e9 155,405,142;ea 148,436,143;eb 215,425,147;ec 250,405,148;ed 345,310,146;s1 345,248,142;s2 270,235,142;s3 155,233,142;
  i1 325,276,162;i2 270,255,164;i3 160,254,160;i4 190,290,163;i5 194,335,163;i6 188,380,161;i7 176,414,156;i8 222,408,159;i9 258,366,162`;
export function capaQuadro(e){
  const m=e?peca(naFotoTampa(TAMPA_E,1),'e0 e1 s1,e1 e2 s2 s1,e2 e3 s3 s2,e3 ef e4 s3,s1 s2 i2 i1,s2 s3 i3 i2,e0 s1 i1 ed,s3 e4 e5 i3,e5 e6 i4 i3,e6 e7 i5 i4,e7 e8 i6 i5,e8 e9 i7 i6,e9 ea eb i7,i7 eb i8,i8 eb ec i9,i9 ec ed i1,i1 i2 i4 i9,i2 i3 i4,i4 i5 i9,i5 i6 i8 i9,i6 i7 i8',
     [K('s1 s2 s3',5),K('i1 i2 i3',7),K('i1 i9 i8',7),K('i3 i4 i5 i6',2.2),K('i7 i8',5)],{e0:4,e1:2,e3:2,ea:2.5,ef:2,e4:2,ec:2,i1:4,s1:3},{aba:5})
   :peca(naFotoTampa(TAMPA_D),'e0 e1 s1,e1 e2 s2 s1,e2 e3 s3 s2,e3 e4 s3,s1 s2 i2 i1,s2 s3 i3 i2,e0 s1 i1 ed,s3 e4 e5 i4 i3,e5 e6 i5 i4,e6 e7 i6 i5,e7 e8 i6,e8 e9 ea i7 i6,i7 ea eb i8,i8 eb ec,i8 ec ed i9,i9 ed i1,i1 i2 i9,i2 i3 i4 i9,i4 i5 i8 i9,i5 i6 i7 i8',
     [K('s1 s2 s3',5),K('i1 i2 i3',7),K('i1 i9 i8',7),K('i3 i4 i5 i6',2.2)],{e0:4,e1:2,e3:2,e4:4,e9:3,ea:3,ec:3,i1:4,s1:3,i9:2},{aba:5});
  const [fx,fy]=naFotoTampa(e?'f 193,398,0':'f 308,186,0',e).slice(2).split(',').map(Number),
   rabo=peca(naFotoTampa(e?'a 418,234,134;b 384,252,142;c 335,308,142;d 430,284,131;e 473,250,124':'a 80,32,134;b 112,48,142;c 150,108,142;d 68,78,131;e 30,40,124',e),'a b c d e',[],{a:1.6,b:3,c:3,d:1.5,e:1.8},{aba:5});
  return abre(m,p=>Math.hypot(p[0]-fx,p[1]-fy)-8,[0,0,-1],7).junta(torno([fx,fy,146],[0,0,1],[[9,-2],[9,1],[6,3],[0,3]],24)).junta(rabo)}
/* Parafusos à vista da carenagem interna e do protetor */
export function parafusosInterna(){const m=new Malha();for(const s of [1,-1])for(const [x,y,z] of [[588,407,115],[801,240,150]])m.junta(torno([x,y,z*s],[.05,.05,s],[[13,-3],[13,1.4],[10,2.4],[7,2.4],[6,.4],[0,.4]],28));return m}
/* Coluna escura entre a capa do guidão e o protetor */
export const coluna=()=>torno([915,770,0],[.05,1,0],[[50,0],[52,40],[56,100],[48,126],[0,126]],44);

/* Refletor de dentro da lanterna: três frisos em pé, uma divisão no meio e fileiras de gomos deitados */
export const refletorLanterna=()=>grade((s,t)=>{const q=mix(-1,1,t),y=mix(776,682,s),w=curva([[0,66],[.25,76],[.45,77],[.8,67],[1,57]])(s),z=q*w,x0=curva([[678,-190],[754,-262],[779,-274]])(y)+18*q*q,friso=[0,.34,-.34].some(c=>Math.abs(q-c)<.028)?4:0,cen=Math.abs(q)<.5?1:.35;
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
