// Frente da Biz 125 de 2025 e 2026: painel lateral (64361 e 64371), bico (64310) e pisca (33400 e 33450), em mm na moto montada.
// As gaiolas saíram do ajuste das dobras marcadas em quatro fotos oficiais junto com o contorno das peças soltas (cinco fotos do painel e quatro do bico, de 96 a 98% iguais).
import {casco} from './casco.mjs';
import {Malha,sub,norma,uni,mix,lim,suave,curva,grade,tubo,torno,placa,caixa,contorno} from './geo.mjs';
const L=s=>s.split(',').map(f=>f.trim().split(' ')),K=(s,f)=>[s.split(' '),f],uv=([x,y])=>[x,1100-y];
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,q.map(Number)]}));
/* A gaiola já vem calculada para a chapa pronta passar nas medidas, então não precisa ser aumentada */
export const fina=(v,faces,vincos=[],cantos={},o={})=>casco({pontos:pts(v),faces:L(faces),vincos,cantos,nivel:4,aba:4,fora:()=>[.1,.1,1],uv,...o});

/* Em volta do pisca a aba do painel entra reta na peça, senão as pontas finas aparecem por cima do bico */
const abaReta=(m,onde,d,h0)=>{const n=m.base.length;for(let k=n;k<m.v.length;k++){const p=m.v[k];if(!onde(p))continue;let b=null;for(const q of m.base){const e=(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2;if(!b||e<b[0])b=[e,q]}const h=typeof h0==='function'?h0(b[1]):h0,s=p[2]<0?-1:1;m.v[k]=[b[1][0]-d[0]*h,b[1][1]-d[1]*h,b[1][2]-d[2]*h*s]}return m};
/* Painel: i borda do protetor, p dobra viva que desce até o pé, c dobra do arco da roda, s borda do pisca, v fundo do vale, g e f emendas de baixo */
const PAINEL=`i0 863.4,902.1,174.9;i1 903.5,855.5,195.7;i2 939.9,819.4,207.5;i3 959.5,790.2,211.1;i4 959.4,760.3,202.1;i5 943.7,730,185.5;i6 907.1,688.1,178;i7 871.6,635,182;i8 847,590.3,176.7;i9 818.6,565.9,130.9;i10 775.4,537.5,84;
  i11 716.7,505.5,69.9;i12 637.9,518,89.7;p0 864.5,902.9,171.9;pa 924.6,854.5,209.8;m2 971.4,811.4,221.9;m3 987.6,772.5,220.2;m4 961.9,733.4,214.2;p1 925.1,696.5,201.8;p2 883,644.9,194.5;p3 850.7,587.2,185.3;p4 851,523,191.4;
  p5 851.6,449.5,195.5;p6 849.7,370.4,191.6;p7 843.7,304.3,184.8;p8 863.7,251.3,159;s0 916.4,899.9,164.2;s1 981.4,834.4,191.5;s2 1043.8,805.6,171.7;s3 1095.1,781.4,133.2;s4 1133.5,768.4,96.3;s5 1169.7,746.6,55.6;e1 1051.2,769.6,194.2;
  e2 1102.3,734.3,161.8;c0 1200.7,712.4,36;c1 1166.3,718.7,91.4;c2 1126.6,717,135.3;c3 1114.1,697.9,153.4;c4 1085.2,674.3,154.2;c5 1040.4,639.8,156.1;c6 991.3,589.6,157.8;c7 952.4,520.3,153.8;c8 933,434.4,145.3;c9 910.8,351.4,136;
  c10 893.6,279.3,129.4;c11 888.1,221.5,125.5;c12 887.4,187.4,122;n1 1065.4,719.8,183.6;n2 1030.2,697.6,179.6;n3 979.9,667.1,179.2;n4 947.6,614.5,170.4;n5 928.9,546,166.2;n6 906.7,473.5,163.9;n7 892.8,397.1,162.2;n8 880.3,322.3,157.5;
  n9 877.9,255.3,147.3;n10 881.6,211.6,141.3;b0 1188.5,702.5,30.5;b1 1160.5,697.2,51.3;b2 1138.3,687.7,80;b3 1111.9,674.4,112.5;b4 1082.5,654.2,136.9;b5 1045.8,625.1,150.7;b6 1005,577.1,154.8;b7 966,498.8,146.3;b8 924,405.6,130.8;
  b9 895.6,314.5,119;b10 886.2,242.2,113.4;b11 883.3,200.4,111.1;b12 884.6,188.6,115.2;tip 886.8,196.5,130.6;g1 687.5,455.2,108;g2 706,416,116.1;g3 704.5,396.3,118;f1 736.2,345.3,112.3;f2 767.7,303.8,121;f3 802.5,247.4,119.1;
  fb 836.6,228.7,131.3;h1 733.9,436.3,105.7;h2 740.7,381.5,123.8;k1 784.9,449.2,121.8;k2 781.9,369.9,130.8;k3 806.8,309.5,135;v3 836.3,561.6,170.9;v4 824.6,503.7,153.4;v5 827.6,406.5,155;v6 826.5,334.4,159.4;v7 824.5,285.4,149.2`;
export const painel=()=>abaReta(abaReta(fina(PAINEL,`i0 i1 pa p0,i1 i2 m2 pa,i2 i3 m3 m2,i3 i4 m4 m3,i4 i5 p1 m4,i5 i6 p1,i6 i7 p2 p1,i7 i8 p3 p2,i8 v3 p3,i8 i9 v4 v3,v3 v4 p4 p3,v4 v5 p5 p4,v5 v6 p6 p5,v6 v7 p7 p6,v7 fb p8 p7,fb p8 tip,i12 i11 h1 g1,g1 h1 h2 g2,g2 h2 f1 g3,i11 i10 k1 h1,h1 k1 k2 h2,h2 k2 f2 f1,i10 i9 v4 k1,k1 v4 v5 k2,k2 v5 v6 k3,k2 k3 f2,k3 v6 v7,k3 v7 f3 f2,f3 v7 fb,p0 pa s1 s0,pa m2 e1 s1,s1 e1 e2 s2,s2 e2 c2 s3,s3 c2 c1 s4,s4 c1 c0 s5,m2 m3 n1 e1,e1 n1 c3 e2,e2 c3 c2,m3 m4 n2 n1,n1 n2 c4 c3,m4 p1 n3 n2,n2 n3 c5 c4,p1 p2 n4 n3,n3 n4 c6 c5,p2 p3 n5 n4,n4 n5 c7 c6,p3 p4 n6 n5,n5 n6 c8 c7,p4 p5 n7 n6,n6 n7 c9 c8,p5 p6 n8 n7,n7 n8 c10 c9,p6 p7 n9 n8,n8 n9 c11 c10,p7 p8 n10 n9,n9 n10 c12 c11,p8 tip n10,c12 n10 tip,c0 c1 b1 b0,c1 c2 b2 b1,c2 c3 b3 b2,c3 c4 b4 b3,c4 c5 b5 b4,c5 c6 b6 b5,c6 c7 b7 b6,c7 c8 b8 b7,c8 c9 b9 b8,c9 c10 b10 b9,c10 c11 b11 b10,c11 c12 b12 b11,c12 tip b12`,
 [K('p0 pa m2 m3 m4 p1 p2 p3 p4 p5 p6 p7 p8 tip',3),K('c0 c1 c2 c3 c4 c5 c6',2.2),K('c6 c7',1.2),K('c7 c8',0.6),K('fb p8',3)],{i0:3,s0:3,s5:3,c0:2,b0:3,tip:4,fb:3,g3:3,i12:3,p8:2,p0:3,s1:1.6},{aba:2,fora:()=>[.4,.1,1]}),p=>p[0]>850&&p[1]>700,uni([.45,.5,.75]),b=>b[0]>1160?.6:4),p=>p[1]<232,[0,-.1,1],.05);

/* Bico: F e R a aba de trás, B a dobra mole, G-N-O os dois rasgos compridos em Y, a borda do pisca, c o meio */
const BICO=`F0 951,921.1,0;F1 946.2,915.6,27.3;F2 928.3,904.1,70.6;F3 903.2,894.7,121.2;F4 878.6,900.4,152.5;F5 868.7,906.4,164.3;F6 862.5,899.5,171;R0 980.9,919.7,0;R1 970.5,914.3,34.7;R2 948.1,904.3,74.7;R3 925.5,899.4,116.7;
  R4 907.9,901.7,155.9;R5 893.8,902.6,183.7;R6 878.6,900.2,169.6;B0 1010,910.9,0;B1 999.5,905.9,42.4;B2 976.4,897.7,79.3;B3 948.3,897.8,115.8;B4 931.9,901.8,151.3;H5 914.5,903.8,177.8;H6 897.5,898.9,164.1;a0 913.1,898.1,160;
  a0b 926.4,899.6,149.7;a1 935.2,893.3,144.6;a2 948.2,886.9,130;a3 976.9,875.1,125.5;a4 1015.3,856.7,118.1;a5 1055,833.9,106;a6 1090,809.9,94;a7 1120.1,789.7,82.6;a8 1145.3,770.6,70.1;a9 1172.9,745.6,56.1;a10 1198.2,714.7,38.6;
  G0 965.9,899.9,106.7;N1 996.5,891.9,82.1;N1c 1028.6,885.8,47.3;N2 1061.4,863.4,35.5;N3 1094.4,837.6,30.6;G4 1130.6,815.8,23;O1 995.6,892.2,86.4;O1c 1029.1,886.2,55.4;O2 1062.9,865,45.6;O3 1097.3,840.2,36.6;m1 954.6,894.6,122.3;
  m2 985,887.2,99.2;m3 1020.1,874.5,76.8;m4 1058.1,857.8,56.6;m5 1097.3,838,43.9;m6 1134.7,804.8,52.1;m7 1156.9,765.6,63.8;m8 1166.4,743.3,63.2;g5 1163.6,779.2,34.4;d6 1186.8,742.5,47.7;d7 1201.8,714.8,37;c1 1038.4,893.5,0;
  c2 1064.8,865.3,0;c3 1101.1,840.2,0;c4 1135.5,813.2,0;c5 1165.3,786.2,0;c6 1195.6,749,0;c7 1213.4,711.7,0`

export const bico=()=>abaReta(abaReta(fina(BICO,`F0 F1 R1 R0,F1 F2 R2 R1,F2 F3 R3 R2,F3 F4 R4 R3,F4 F5 R5 R4,F5 F6 R6 R5,R0 R1 B1 B0,R1 R2 B2 B1,R2 R3 B3 B2,R3 R4 B4 B3,R4 R5 H5 B4,R5 R6 H6 H5,H5 B4 a1 a0b,H6 H5 a0b a0,B4 m1 a2 a1,B4 B3 G0 m1,B3 B2 N1 G0,B2 B1 N1c N1,B1 B0 c1 N1c,c1 c2 N2 N1c,c2 c3 N3 N2,c3 c4 G4 N3,c4 c5 g5 G4,c5 c6 d6 g5,c6 c7 d7 d6,G0 N1 O1,N1 N1c O1c O1,N1c N2 O2 O1c,N2 N3 O3 O2,N3 G4 O3,m1 G0 O1 m2,m1 m2 a3 a2,m2 O1 O1c m3,m2 m3 a4 a3,m3 O1c O2 m4,m3 m4 a5 a4,m4 O2 O3 m5,m4 m5 a6 a5,m5 O3 G4 m6,m5 m6 a7 a6,m6 G4 g5 m7,m6 m7 a8 a7,m7 g5 d6 m8,m7 m8 a9 a8,m8 d6 d7 a10 a9`,
 [K('G0 N1 N1c N2 N3 G4',2.2),K('G0 O1 O1c O2 O3 G4',2.2),K('B4 B3 B2 B1 B0',0.8),K('R5 R4 R3 R2 R1 R0',1)],{F6:2,a0:3,a10:2,G0:1,G4:1,N2:0.6,O2:0.6},{espelha:true,aba:3,fora:()=>[1,.2,.25]}),p=>Math.abs(p[2])>95,uni([-.2,1,.3]),3),p=>p[0]>1090&&Math.abs(p[2])>25&&Math.abs(p[2])<95,uni([.5,.55,.6]),2.5);

/* ---------- Pisca comprido da frente: a borda de cima encosta no bico e a de baixo no painel ----------
   u corre da ponta de trás (0) até a ponta da frente (1); v vai do bico (0) ao painel (1); c afunda na peça. */
const linha=(l,cortes=[])=>{const s=[0];l.slice(1).forEach((p,i)=>s.push(s[i]+norma(sub(p,l[i]))));const f=[0,1,2].map(k=>curva(l.map((p,i)=>[s[i]/s.at(-1),p[k]])));return t=>f.map(g=>g(lim(t)))};
const PONTO=(m,nomes,quais)=>quais.split(' ').map(n=>m.base[nomes.indexOf(n)]);
const nomesDe=s=>s.trim().split(/\s*;\s*/).map(x=>x.split(/[\s,]+/)[0]);
const DENTRO=uni([-.45,-.5,-.75]);
let BEIRAS;
function beiras(){if(BEIRAS)return BEIRAS;
  const A=linha(PONTO(bico(),nomesDe(BICO),'a0 a0b a1 a2 a3 a4 a5 a6 a7 a8 a9')),q=PONTO(painel(),nomesDe(PAINEL),'s0 s1 s2 s3 s4 s5'),b1=linha([q[0],q[0].map((x,k)=>mix(x,q[1][k],.5)),q[1]]),b2=linha(q.slice(1)),U=.2;
  return BEIRAS={A,B:u=>u<U?b1(u/U):b2((u-U)/(1-U))}}
/* ponto do pisca; folga é a distância até as chapas pintadas */
const naFolha=(u,v,c=0,folga=1.6,bojo=3.5)=>{const {A,B}=beiras(),a=A(u),b=B(u),d=sub(b,a),n=norma(d)||1,f=Math.min(.45,folga/n),t=mix(f,1-f,v),k=bojo*Math.sin(Math.PI*v)*Math.min(1,n/45)-c;return [0,1,2].map(i=>a[i]+d[i]*t-DENTRO[i]*k)};
const faixaPreta=u=>.02+.86*suave(.4,.93,u);                       // largura da faixa preta ao lado do bico
const vF=(u,v)=>mix(faixaPreta(u),1,v),MEIO=.6;                    // depois de MEIO fica o triângulo de diamantes
const folhaPisca=(u0,u1,v0,v1,c,nu,nv,o={})=>grade((s,t)=>{const u=mix(u0,u1,s);return naFolha(u,o.dentro===false?mix(v0,v1,t):vF(u,mix(v0,v1,t)),typeof c==='function'?c(u,t):c)},nu,nv);
export const pisca=()=>folhaPisca(.012,.992,0,1,.4,60,10,{dentro:false});
/* aro claro do vidro, fino, na volta toda */
export const aroPisca=()=>{const l=[];for(let i=0;i<=50;i++)l.push(naFolha(mix(.012,.992,i/50),0,.9));for(let i=50;i>=0;i--)l.push(naFolha(mix(.012,.992,i/50),1,.9));return tubo(l,.9,{lados:8,passo:6,fecha:true})};
/* vedação preta entre o vidro e as chapas, e a faixa preta lisa com o degrau */
export const caixaPisca=()=>{const m=new Malha();for(const v of [0,1])m.junta(grade((s,t)=>naFolha(mix(.004,.955,s),v?1+t*.04-.02:.02-t*.04,mix(26,.6+3*suave(.8,.955,s),t),v?1:.6),60,3));
  m.junta(folhaPisca(.004,.95,0,1,24,50,6,{dentro:false}));
  m.junta(grade((s,t)=>{const u=mix(.3,.95,s);return naFolha(u,t*faixaPreta(u),mix(5,9,suave(.55,.62,t)))},50,8));return m};
/* refletor cromado: aletas na ponta de trás, linhas finas em cima e facetas em baixo */
export function refletorPisca(){const m=new Malha(),n=(i,j,k)=>{const x=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return x-Math.floor(x)};
  m.junta(grade((s,t)=>{const u=mix(.03,.2,s);return naFolha(u,vF(u,t),mix(8,15,s)+1.6*Math.abs(Math.sin(t*Math.PI*7)))},12,42));
  m.junta(grade((s,t)=>{const u=mix(.2,MEIO,s);return naFolha(u,vF(u,t*.52),15+1.3*Math.abs(Math.sin(t*Math.PI*11)))},24,66));
  const N=15,L=4;for(let i=0;i<N;i++)for(let j=0;j<L;j++){const q=(a,b)=>{const u=mix(.2,MEIO,(i+a)/N);return naFolha(u,vF(u,.52+.48*(j+b)/L),13.5+3.4*(n(i,j,a*2+b)-.5))};m.junta(grade((s,t)=>{const p=q(0,0),r=q(1,0),w=q(0,1),z=q(1,1);return [0,1,2].map(k=>mix(mix(p[k],r[k],s),mix(w[k],z[k],s),t))},1,1))}
  m.junta(grade((s,t)=>{const u=MEIO+.006;return naFolha(u,vF(u,s),mix(16,3,t))},8,2));
  return m}
/* triângulo da frente: fundo claro com pontas de diamante */
export function diamantesPisca(){const m=folhaPisca(MEIO+.008,.95,0,1,11,24,8);
  for(let j=0;j<7;j++)for(let i=0;i<16;i++){const u=MEIO+.02+.32*(i+(j%2)*.5)/16,v=(j+.5)/7,w=norma(sub(naFolha(u,vF(u,1)),naFolha(u,vF(u,0))));if(w*(1/7)<1.1)continue;const r=Math.min(2.5,w/7*.62);m.junta(torno(naFolha(u,vF(u,v),11),DENTRO.map(x=>-x),[[r,0],[r*.5,1.4],[0,2]],4))}
  return m}
export const lampadaPisca=()=>{const o=naFolha(.215,vF(.215,.42),13.5),m=new Malha();return m.junta(torno(o,DENTRO.map(x=>-x),[[5.2,-3],[5.2,1],[4.4,4],[2.6,6],[0,6.8]],20))};

/* ---------- Capa do farol (53205): L-U-g-N-Pt a volta do farol, K a dobra mole do braço, M a dobra viva que corre da ponta de fora até embaixo do vidro ----------
   A gola que passa por baixo do farol é da mesma peça. Ajustada em duas fotos da peça solta e em três fotos oficiais. */
const CAPA=`T0 898.2,1108.1,0;t1 891.8,1100.1,55.4;t2 874,1080.5,98.3;Ta 859.3,1067.9,127.6;Tb 853.7,1069.1,152;tc1 850.5,1061.9,180.8;Tc 826.3,1057.1,205;C1 943.7,1070.6,0;q1 931.6,1069,47.3;q2 913.3,1066.3,86.8;q3 894.1,1064.5,117;
  L0 988.1,1035.2,0;l1 981.2,1039,39.5;l2 945.9,1049.2,77.7;U 930.7,1047.5,101.6;g1 967.1,1023.2,87;N1 986.6,1005.4,77;N2 989.7,983.4,84.4;N3 998.7,962.4,77.9;Pt 1004.1,939.6,74.7;k1 892.2,1054.6,135.6;k2 935.5,1032.5,114.4;
  j1 898.3,1041.1,154.9;j2 951,1011.5,117.8;Md 827.8,1054.8,206.4;m1 889.9,1033.6,208;m2 919.9,1012.3,183.7;m3 960.9,976.8,138;m4 992.9,949.2,92.3;m5 1006.1,936.6,67.4;Td 836.9,1039,213.1;e1 889.4,1033.4,211.3;e2 930.3,998.2,195.8;
  h1 922.5,985.4,174.9;Eb 891.6,948.9,170.5;b1 954.5,951,126;b2 982.3,942.8,92.1`;
const GOLA=`R0 965,920,0;R1 966,924,30;R2 976,934,54;R3 994.1,940.6,69.7;B0 918,894,0;B1 909,890,30;B2 897,885,54;La 882,882,74;W2 872,906,96;W1 850,930,150;W0 836,945,204;
  Eb 889.6,949.9,170.5;b1 952.5,952,126;b2 980.3,943.8,92.1`;
export const capaFarol=()=>fina(CAPA,`T0 t1 q1 C1,t1 t2 q2 q1,C1 q1 l1 L0,q1 q2 l2 l1,t2 Ta q3 q2,q2 q3 U l2,Ta Tb k1 q3,q3 k1 k2 U,U k2 N1 g1,Tb tc1 j1 k1,k1 j1 j2 k2,k2 j2 N2 N1,tc1 Tc Md m1,tc1 m1 m2 j1,j1 m2 m3 j2,j2 m3 m4 N2,N2 m4 m5 N3,N3 m5 Pt,Md Td e1 m1,m1 e1 e2 h1,m1 h1 m3 m2,h1 e2 Eb b1,h1 b1 m4 m3,m4 b1 b2 m5,m5 b2 Pt`,
 [K('Md m1 m2 m3 m4 m5 Pt',2),K('Tb k1 k2 N1',0.8)],{Tc:3,Td:3,Md:2,Eb:3,Pt:3,U:3,N1:1,N2:1,L0:1.2,Tb:1},{espelha:true,aba:5,fora:()=>[1,.2,.25]});
export const golaFarol=()=>fina(GOLA,'R0 R1 B1 B0,R1 R2 B2 B1,R2 R3 La B2,R3 b2 W2 La,b2 b1 W1 W2,b1 Eb W0 W1',[],{La:3,Eb:3,W0:3},{espelha:true,aba:2,fora:()=>[.6,-1,.1]});

/* ---------- Lateral pintada (83500 e 83600): e borda de cima, c ombro embaixo do banco, a dobra comprida que sai do rabo e desce até a tampa preta, b chanfro de baixo ----------
   Ajustada nas duas fotos oficiais de lado e na de três quartos. */
const LATERAL=`e0 -214.9,786.7,78.1;e1 -106.7,770.2,130.7;e1b -21.2,738.5,145.6;e2 25.2,731.6,159.1;e2b 44.9,732,153.3;e3 101.7,723,149.7;e4 197.5,699,156.2;e5 312.7,662.5,158;e6 391,630.7,142.7;e7 396,626,114.8;e8 441.6,604.5,90.5;
  e9 558.9,558.2,81.7;e10 635.9,518.1,88.1;a1 -35.1,744.7,147.5;a2 36.4,719.8,159.1;a3 91.8,696.3,166.6;a4 151.7,674.1,181.8;a5 205.7,634.1,175.7;a6 289.5,558.1,173.5;a7 377.9,484.1,165.6;c3 77,714.4,156.5;c4 191.1,687.4,163.5;
  c5 303.1,651.9,168;c6 370.7,619.4,161.1;c7 430.3,587.9,158.5;c8 500.9,554.3,161.4;c9 590.3,495.6,141.2;c10 674.2,435.7,118.2;c11 706.4,415.8,115.7;n3 86.3,707.6,159.9;n4 166.9,680,165.7;n5 265.5,640.1,179.2;n6 353.1,591,181.3;
  n7 420.1,543.8,171.4;n8 512.1,512.7,158;n9 600.3,459.4,137.3;m1 -81.8,720.1,113.1;m2 2.7,704.4,147.3;m3 67.9,675.2,164.1;m4 116.6,639.5,163.5;m5 177.4,596.8,166;m6 243.8,549.3,167.6;m7 320.2,484.3,170.1;b1 -91.2,697.4,108.8;
  b2 -47.5,677,129.8;b3 16.9,641.2,153.5;b4 67.1,612.2,168.4;b5 122.4,584.1,179.6;b6 199,537.3,184.4;b7 285.7,482.8,177.5;l0 -161.3,748.8,93.3;l1 -107.8,702.1,111.6;l2 -54,670.6,137.7;l3 8.2,631.5,145.3;l4 53.5,603.6,153;
  l5 105.9,572.8,164.7;l6 179.7,522.4,174.5;l7 268.3,467.4,177.9;f1 440.6,479.7,161.1;f2 511.8,469.3,149.1;f3 614.1,457.1,126.6;f4 681,397.9,121.6;f5 704.8,397.1,119.5;g1 694.3,451.3,109.2;t3 101.7,731,136.7;t4 197.5,707,143.2;
  t5 312.7,670.5,145;t6 393,638.7,129.7`;
export const lateral=()=>fina(LATERAL,`e0 e1 a1 l0,e1 e1b a2 a1,e1b e2 a2,e2 e2b a2,e2b e3 c3 a2,a2 c3 n3,a2 n3 a3,e3 e4 c4 c3,c3 c4 n4 n3,n3 n4 a4 a3,e4 e5 c5 c4,c4 c5 n5 n4,n4 n5 a5 a4,e5 e6 c6 c5,c5 c6 n6 n5,n5 n6 a6 a5,e6 e7 c7 c6,c6 c7 n7 n6,n6 n7 a7 a6,
e7 e8 c8 c7,c7 c8 n8 n7,n7 n8 f2 f1,n7 f1 a7,e8 e9 c9 c8,c8 c9 n9 n8,n8 n9 f3 f2,e9 e10 c10 c9,c9 c10 f4 n9,n9 f4 f3,e10 g1 c10,e2b t3 e3,t3 t4 e4 e3,t4 t5 e5 e4,t5 t6 e6 e5,g1 c11 c10,c11 f5 c10,c10 f5 f4,
l0 a1 m1 l1,m1 b1 l1,a1 a2 m2 m1,m1 m2 b2 b1,b1 b2 l2 l1,a2 a3 m3 m2,m2 m3 b3 b2,b2 b3 l3 l2,a3 a4 m4 m3,m3 m4 b4 b3,b3 b4 l4 l3,a4 a5 m5 m4,m4 m5 b5 b4,b4 b5 l5 l4,a5 a6 m6 m5,m5 m6 b6 b5,b5 b6 l6 l5,a6 a7 m7 m6,m6 m7 b7 b6,b6 b7 l7 l6`,
 [K('a1 a2 a3',1.6),K('a3 a4',2.6),K('a4 a5 a6 a7',4),K('b1 b2 b3 b4 b5 b6 b7',3),K('c5 c6',0.6),K('c6 c7 c8 c9 c10',1.7),K('c10 c11',1),K('e2b e3 e4 e5 e6',1.5)],{t6:3,e6:3,e0:3,l0:1,e1b:0.8,e2b:2,e10:3,f5:3,l7:3,b7:1,a7:1,c11:1},{aba:5,fora:()=>[0,.2,1]});

/* ---------- Farol: vidro limpo encostado na abertura da capa, refletor cromado em facetas, aro de vidro com nervuras e o fundo preto ---------- */
const soma3=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k);
let ABERTURA;
const abertura=()=>ABERTURA||=(()=>{const p=n=>PONTO(capaFarol(),nomesDe(CAPA),n);return Object.fromEntries('L0 l1 l2 U g1 N1 N2 N3'.split(' ').map((n,i)=>[n,p('L0 l1 l2 U g1 N1 N2 N3')[i]]))})();
/* as beiras do vidro entram um pouco para dentro da abertura */
function pontosVidro(folga=2.2){const a=abertura(),o={};for(const n in a){const [x,y,z]=a[n],k=n[0]==='l'||n==='L0'||n==='U'?folga:0,q=n==='L0'?0:n[0]==='l'?0:folga;o[n]=[x-1.5,y-k,z&&z-q]}
  return Object.assign(o,{x2:[1000,931,60],y1:[1013,929,32],y0:[1021,928,0],p0:[1013,1013,0],p1:[1006,1013,40],p2:[974,1020,73],q0:[1028,972,0],q1:[1021,972,42],q2:[1002,978,66],r0:[1029,946,0],r1:[1020,944,38],r2:[1004,950,61]})}
export const lenteFarol=()=>casco({pontos:pontosVidro(),faces:L('L0 l1 p1 p0,l1 l2 p2 p1,l2 U g1 p2,p0 p1 q1 q0,p1 p2 q2 q1,p2 g1 N1 q2,q0 q1 r1 r0,q1 q2 r2 r1,q2 N1 N2 r2,r0 r1 y1 y0,r1 r2 x2 y1,r2 N2 N3 x2'),
  vincos:[],cantos:{U:3,N1:1.2,N2:1,x2:2,y1:.6,L0:1},nivel:4,aba:5,espelha:true,fora:()=>[1,.1,.1],uv});
const lado=(()=>{let c;return ()=>c||=(()=>{const p=pontosVidro(),l=['x2','N3','N2','N1','g1','U'].map(n=>p[n]),y=l.map(q=>q[1]);return {l,y,z:t=>campoY(l,t,2),x:t=>campoY(l,t,0)}})()})();
const campoY=(l,y,k)=>{if(y<=l[0][1])return l[0][k];for(let i=1;i<l.length;i++)if(y<=l[i][1])return mix(l[i-1][k],l[i][k],(y-l[i-1][1])/(l[i][1]-l[i-1][1]));return l.at(-1)[k]};
/* ponto do refletor: t de -1 a 1 na largura, s de 0 a 1 na altura, fundo em mm */
function noRefletor(t,s,fundo=0){const e=lado(),a=Math.abs(t),topo=mix(1034,1044,a**1.6),pe=mix(929,933,a),y=mix(pe,topo,s),W=e.z(y)-5,z=t*W,xb=e.x(y),xm=mix(1012,984,s),beira=mix(xm,xb,a**2),d=Math.max(0,1-a**2.4)*Math.sin(Math.PI*mix(.12,.88,s));return [beira-10-46*d-fundo,y,z]}
export function refletorFarol(){const m=new Malha(),T=[-1,-.8,-.56,-.3,0,.3,.56,.8,1],S=[0,.27,.5,1];
  for(let j=0;j<S.length-1;j++)for(let i=0;i<T.length-1;i++)m.junta(grade((u,v)=>{const P=(a,b)=>noRefletor(mix(T[i],T[i+1],a),mix(S[j],S[j+1],b)),q=[P(0,0),P(1,0),P(0,1),P(1,1)],b=4.5*Math.sin(Math.PI*u)*(.4+.6*Math.sin(Math.PI*v));return [0,1,2].map(k=>mix(mix(q[0][k],q[1][k],u),mix(q[2][k],q[3][k],u),v)-(k?0:b))},8,8));
  return m}
/* paredes do refletor até a beira do vidro, por dentro */
const voltaDe=m=>{const N=m.base.length,c=new Map();for(const t of m.t)if(t.every(i=>i<N))t.forEach((a,i)=>{const b=t[(i+1)%3],k=Math.min(a,b)+'_'+Math.max(a,b);c.set(k,c.has(k)?null:[a,b])});
  const v=new Map([...c.values()].filter(Boolean)),o=[],s=v.keys().next().value;let i=s;do{o.push(m.base[i]);i=v.get(i)}while(i!==s&&i!==undefined);return o};
const voltaVidro=(()=>{let c;return ()=>c||=voltaDe(lenteFarol())})();
const paraDentro=(p,h)=>{const c=[p[0],985,0],d=sub(c,p),n=norma(d);return soma3(p,d,h/n)};
const faixaVolta=(l,f,nv=3,k=1)=>{const m=new Malha();l.forEach((p,i)=>{const q=l[(i+1)%l.length],n=Math.max(2,Math.round(norma(sub(q,p))/k));m.junta(grade((u,v)=>f(p.map((x,j)=>mix(x,q[j],u)),v,i+u),n,nv))});return m};
export const paredeFarol=()=>faixaVolta(voltaVidro(),(p,v)=>{const q=paraDentro(p,3+3*v);return [q[0]-3-30*v,q[1],q[2]]},3,6);
/* aro de vidro com as nervuras finas, só dos lados */
export function aroFarol(){const l=voltaVidro(),m=new Malha();let c=0;l.forEach((a,i)=>{const b=l[(i+1)%l.length],L=norma(sub(b,a)),c0=c;c+=L;if((a[1]+b[1])/2<938||Math.abs(a[2]+b[2])/2<56)return;const n=Math.max(3,Math.round(L/.5));m.junta(grade((u,v)=>{const q=paraDentro(a.map((x,k)=>mix(x,b[k],u)),1+6*v);return [q[0]-1.5-5*v+.7*Math.sin((c0+u*L)*1.9),q[1],q[2]]},n,2))});return m}
/* vedação preta na volta e a caixa atrás */
export const molduraFarol=()=>tubo(voltaVidro().map(([x,y,z])=>[x-1.8,y,z]),1.5,{lados:10,passo:5,fecha:true}).junta(faixaVolta(voltaVidro(),(p,v)=>[p[0]-2-(p[1]<950?38:46)*v,mix(p[1],985,.12*v),p[2]*(1-.12*v)],3,6));
export const costasFarol=()=>grade((u,v)=>noRefletor(u*2-1,v,20),24,16);
export const lampadaFarol=()=>{const o=[946,988,0],d=[1,-.02,0];return torno(o,d,[[15,0],[15,8],[13.5,10],[12,8],[11,2],[0,2]],36).junta(torno(o,d,[[0,2],[6,2],[6,22],[5,27],[2.5,30],[0,30.5]],28))};

/* Braço de baixo da boca dos comandos, só do lado esquerdo, da mesma cor da capa */
export const bracoCapa=()=>fina('a 890,949.6,-168;b 862,947,-187;c 836,945,-204;d 834,975,-208;e 835,1003,-208;f 853,983,-203;g 872,966,-190','a b f g,b c d f,d e f',[],{a:3,c:3,e:3,g:1},{aba:3,fora:()=>[0,.1,-1]});
/* ---------- Guidão: o que aparece dentro da boca da capa e os retrovisores ---------- */
const junta=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
export function comandos(add,s){
  add('abracadeira'+s,'fundido_liso',junta(torno([866,994,194*s],[0,1,0],[[0,0],[10,0],[10.5,2],[10.5,18],[9,20],[9,44],[0,44]],32),placa(contorno([[878,1003],[906,1000],[909,994],[880,990]],3),s>0?178:-198,s>0?198:-178,{ch:2})),34);
  add('eixo_manete'+s,'aco_escuro',junta(torno([892,1003,188*s],[0,1,0],[[0,0],[8,0],[8,4],[9.4,5],[9.4,10],[8,11.5],[0,11.5]],6),torno([892,966,188*s],[0,1,0],[[0,0],[6,0],[6,8],[8,9],[8,12],[0,12]],24)),30);
  /* manete: largo e chato perto do eixo, fino no meio e com a bola na ponta */
  const eixo=[[894,990,176*s],[896,989,200*s],[899,986,240*s],[894,982,290*s],[882,979,325*s],[874,976,344*s]],c=[0,1,2].map(k=>curva(eixo.map((p,i)=>[[0,.13,.36,.64,.86,1][i],p[k]])));
  add('manete'+s,'preto_brilho',junta(grade((u,v)=>{const g=v*2*Math.PI,q=Math.abs,p=x=>Math.sign(x)*Math.pow(Math.abs(x),.6),a=mix(13,5.2,Math.min(1,u*2.1)),b=mix(9.5,6,Math.min(1,u*2.1));return [c[0](u)+a*p(Math.cos(g)),c[1](u)+b*p(Math.sin(g)),c[2](u)]},70,24),torno([876,977,333*s],[-.2,-.08,s],[[4,0],[8,3],[10.4,8],[10.6,12],[8.6,18],[5,21],[0,22]],28)),40);
  add('interruptor'+s,'fundido_liso',placa(contorno([[858,985],[872,985],[871,962],[866,957],[856,961]],1),s>0?188:-204,s>0?204:-188,{ch:1.6}),30);
  add('comandos'+s,'preto',junta(caixa([862,983,170*s],[46,44,20],4),torno([846,1010,176*s],[0,0,1],[[0,-14],[17,-14],[19,-10],[19,10],[17,14],[0,14]],36),torno([872,962,180*s],[1,-.1,0],[[0,0],[8,0],[8,6],[10,7],[10,9],[8,10],[8,13],[10,14],[10,16],[7,18],[0,18]],28)),36);
  if(s>0)add('mangueiras','borracha',junta(tubo([[818,992,196],[816,972,198],[820,952,188],[832,937,160],[836,917,114],[832,902,82],[836,890,50]],5,{lados:14,passo:6}),tubo([[830,990,192],[828,968,197],[830,950,186],[838,939,164],[838,922,116],[835,908,84],[838,895,50]],4.4,{lados:14,passo:6}),tubo([[826,944,174],[833,938,163]],q=>9.6,{lados:18})),40),add('porca_mangueira','aco_escuro',torno([817,974,198],[0,1,0],[[0,0],[7,0],[7,8],[0,8]],6),24);
}
/* Retrovisor: base cônica no furo da capa, haste reta que dobra para fora e a cabeça em trapézio arredondado, mais larga embaixo */
const CABECA=[[63,-6],[61,16],[51,34],[34,45],[8,48],[-16,43],[-38,30],[-54,10],[-62,-14],[-60,-30],[-48,-39],[-20,-41],[20,-41],[46,-37],[59,-23]];
export function retrovisor(add,s){
  const c=[824,1206,338],a=-.46,b=.16,u=[Math.sin(a),0,Math.cos(a)],n0=[-Math.cos(a),0,Math.sin(a)],w=[n0[0]*Math.sin(b),Math.cos(b),n0[2]*Math.sin(b)],n=[n0[0]*Math.cos(b),-Math.sin(b),n0[2]*Math.cos(b)],E=(x,y,h)=>[0,1,2].map(k=>(c[k]+u[k]*x+w[k]*y+n[k]*h)*(k===2?s:1));
  const l=contorno(CABECA,3).map(p=>[p[0],p[1]]),N=l.length,q=v=>l[Math.round(v*N)%N];
  add('haste'+s,'preto_brilho',junta((()=>{const A=[868,1060,192.5*s],B=[865.4,1112,192*s],C=E(-46,-32,-16),d=p=>{const w=sub(p,B),n=norma(w);return [0,1,2].map(k=>B[k]+w[k]/n*16)},a=d(A),c=d(C),l=[A];for(let i=0;i<=8;i++){const t=i/8;l.push([0,1,2].map(k=>(1-t)*(1-t)*a[k]+2*t*(1-t)*B[k]+t*t*c[k]))}l.push(C);const g=l.map((p,i)=>i?norma(sub(p,l[i-1])):0);let T=0;const ac=g.map(x=>T+=x),cv=[0,1,2].map(k=>curva(l.map((p,i)=>[ac[i]/T,p[k]])));return grade((u,v)=>{const q=cv.map(f=>f(u)),D=uni(sub(cv.map(f=>f(Math.min(1,u+.01))),cv.map(f=>f(Math.max(0,u-.01))))),X=uni([D[1],-D[0],0]),Y=[D[1]*X[2]-D[2]*X[1],D[2]*X[0]-D[0]*X[2],D[0]*X[1]-D[1]*X[0]],h=v*2*Math.PI;return q.map((x,k)=>x+4.8*(X[k]*Math.cos(h)+Y[k]*Math.sin(h)))},60,18)})(),torno([869,1030,192.6*s],[-.03,1,0],[[13,0],[13,18],[12.4,21],[11.4,34],[9.6,42],[7.6,44],[4.6,44]],36),torno(E(-47,-33,-10),[0,1,2].map(k=>-n[k]*(k===2?s:1)),[[9,0],[8.4,9],[6,11],[3,11.4],[0,11.4]],24)),36);
  /* casco de trás: borda fina e a barriga puxada para fora, com um vinco mole */
  add('espelho_capa'+s,'preto',junta(grade((k,v)=>{const p=q(v),t=k<.16?0:(k-.16)/.84,e=Math.sin(t*Math.PI/2),f=Math.cos(t*Math.PI/2);return E(p[0]*(t?f*.98+.0:1)+6*e*(1-f),p[1]*(t?f*.98:1)-3*e*(1-f),k<.16?1-k/.16*8:-7-17*Math.pow(e,.8))},22,N),grade((k,v)=>{const p=q(v),r=mix(1,.945,k);return E(p[0]*r,p[1]*r,k>.5?.4:1)},3,N)),50);
  add('espelho'+s,'espelho',grade((k,v)=>{const p=q(v);return E(p[0]*k*.95,p[1]*k*.95,.6)},1,N));
}

/* ---------- Tampa preta embaixo da lateral (83650 e 83750): A dobra comprida até a ponta da frente, V a quina do losango, a perna de trás com o apoio ---------- */
const INFERIOR=`r0 270.3,479.4,172.9;t1 320.2,492.3,166.1;a0 377.9,487.1,161.6;t2 440.6,482.7,157.1;t3 511.8,472.3,145.1;t4 614.1,460.1,122.6;t5 681,400.9,117.6;tip 708.8,395.1,116.5;a1 470,459,167;a2 549,434,161;a3 634,404,142;a4 680,390,127;V 421,409,176;b1 489,424,169;m 345,420,171;cb 277,455,164;r 335,352,161;b3 386,281,146;p1 438,330,159;p2 455,250,139;i0 640,395,130;ia 688,384,116;i1 565,413,145;i2 505,400,144;i3 462,381,140;i4 449,350,138;leg1 262,318,154;leg2 240,345,154;leg3 281,394,158;cauda 238,466,156`;
export const tampaInferior=()=>fina(INFERIOR,`r0 t1 m cb,t1 a0 V m,cb m r,m V p1 r,r p1 p2 b3,a0 a1 b1 V,a1 a2 b1,a0 t2 a1,t2 t3 a2 a1,t3 t4 a3 a2,t4 t5 a4 a3,t5 tip a4,a2 i1 i2 b1,b1 i2 i3 V,V i3 i4 p1,p1 i4 p2,a2 a3 i0 i1,a3 a4 ia i0,a4 tip ia,cb r leg3 cauda,r leg1 leg2 leg3`,
 [K('a0 a1 a2 a3 a4 tip',3),K('a2 b1',1.6),K('b1 V',3),K('V p1 p2',3),K('cb r',2)],{V:2,r0:2,tip:3,p2:3,b3:2,cb:3,r:2,leg1:3,leg2:3,leg3:2,cauda:3,i3:.6},{aba:4,fora:()=>[0,0,1]});

/* pontos prontos da borda do painel, para o protetor de pernas encostar nela */
export const bordaPainel=()=>PONTO(painel(),nomesDe(PAINEL),'i0 i1 i2 i3 i4 i5 i6 i7 i8 i9 i10 i11 i12');
