// Carenagens da Pop 100, 2007 a 2012 (primeiro corpo), em mm. O visor, o farol, o para-lama e a traseira são os mesmos da Pop 100 de 2013 (plasticos-pop100.mjs).
// As linhas saíram da foto de rua de 2007 com a malha de medida por cima, das duas fotos de estúdio e da peça solta.
import {placa,contorno,tubo,parafuso,torno} from './geo.mjs';
import {casco} from './casco.mjs';
import {J,pts,faces,uvLado} from './plasticos-pop110.mjs';
/* F beira do visor e do farol, g beira de cima do bico, T e o ombro que sai do painel e termina em aresta, s fundo do degrau que separa o bico, m crista larga em cima da seta;
   R quina que desce atrás do bico; c vinco vivo do pescoço, v canto do rebaixo, h fundo do sulco, p e n faixa até o meio da moto;
   w e e parede de fora, d beira de baixo; k, t e j lingueta que entra embaixo do banco. */
export function lateral(){
  const p=pts(`
   F0 1022,906,106; F1 1058,880,93; F2 1092,850,83; F3 1111,818,78; F4 1125,789,74; F5 1136,760,70; F6 1139,738,67; X 1135,715,62;
   g0 1012,869,121; g1 1058,838,120; g2 1093,808,115; g3 1119,779,104; g4 1131,751,90;
   T 949,838,114; o2 985,782,137; o3 1038,797,134; o4 1085,774,119; o5 1117,747,94;
   s2 992,732,108; s3 1045,726,98; s4 1088,724,87; s5 1112,722,78;
   m1 942,735,132; m2 990,714,143; m3 1045,703,135; m4 1085,702,114; m5 1108,709,92;
   R1 912,812,88; R0 912,728,102;
   c1 916,714,127; c2 870,692,122; c3 819,664,118; c4 762,632,113; c5 704,599,107; c6 652,585,103; c7 593,589,99; c8 530,598,97;
   v1 902,704,106; v2 859,680,104; v3 809,655,99; v4 753,626,95; v5 698,605,90; v6 649,601,86; v7 591,606,88;
   h1 890,712,72; h2 853,688,67; h3 814,665,63; h4 752,639,60; h5 704,624,58; h6 647,629,56;
   p1 882,818,50; p2 852,780,48; p3 823,727,48; p4 753,677,49; p5 706,645,46; p6 645,642,42;
   n1 882,820,.6; n2 851,782,.6; n3 821,729,.6; n4 752,679,.6; n5 706,647,.6; n6 645,644,.6;
   w1 905,660,134; w2 985,674,139; w3 1042,682,126; w4 1083,694,101; wa 850,628,130; wb 793,594,129; wc 734,559,125; wd 680,539,116; we 630,549,108;
   e1 905,602,129; e2 985,641,128; ea 835,555,124; eb 765,514,117; ec 702,494,112; ed 651,507,110;
   d1 922,574,107; d2 992,617,105; d3 1069,655,93; d4 1104,698,78; da 842,530,107; db 755,486,105; dc 697,469,103; dd 655,480,101; de 622,508,99; df 606,542,95;
   k2 511,608,92; k3 470,590,91; t3 470,583,94; j1 537,566,94; j2 468,576,91`);
  const f=faces(`F0 F1 g1 g0,F1 F2 g2 g1,F2 F3 g3 g2,F3 F4 g3,F4 F5 g4 g3,F5 F6 g4,F6 X g4,g0 g1 o2 T,g1 g2 o3 o2,g2 g3 o4 o3,g3 g4 o5 o4,g4 X o5,F0 g0 T,T o2 m1,
   m1 o2 s2,o2 o3 s3 s2,o3 o4 s4 s3,o4 o5 s5 s4,o5 X s5,m1 s2 m2,s2 s3 m3 m2,s3 s4 m4 m3,s4 s5 m5 m4,s5 X m5,R1 T m1 R0,
   m1 m2 w2 w1,c1 m1 w1,m2 m3 w3 w2,m3 m4 w4 w3,m4 m5 w4,m5 X d4 w4,c2 c1 w1 wa,c3 c2 wa wb,c4 c3 wb wc,c5 c4 wc wd,c6 c5 wd we,c7 c6 we df,
   w1 w2 e2 e1,w2 w3 d3 e2,w3 w4 d4 d3,wa w1 e1 ea,wb wa ea eb,wc wb eb ec,wd wc ec ed,we wd ed,
   e2 d3 d2,e1 e2 d2 d1,ea e1 d1 da,eb ea da db,ec eb db dc,ed ec dc dd,we ed dd de,we de df,
   c8 c7 df j1,t3 c8 j1 j2,k2 v7 c7 c8,k3 k2 c8 t3,
   R0 m1 c1 v1,v2 v1 c1 c2,v3 v2 c2 c3,v4 v3 c3 c4,v5 v4 c4 c5,v6 v5 c5 c6,v7 v6 c6 c7,
   R1 R0 v1 h1,h2 h1 v1 v2,h3 h2 v2 v3,h4 h3 v3 v4,h5 h4 v4 v5,h6 h5 v5 v6,h6 v6 v7,
   p1 R1 h1,p2 p1 h1 h2,p3 p2 h2 h3,p4 p3 h3 h4,p5 p4 h4 h5,p6 p5 h5 h6,n2 n1 p1 p2,n3 n2 p2 p3,n4 n3 p3 p4,n5 n4 p4 p5,n6 n5 p5 p6`);
  const cantos={};for(const k of ['F0','X','T','R1','n1','p1','j2','k3'])cantos[k]=9;Object.assign(cantos,{n6:2,p6:2,h6:1.4,df:1.2,de:1.4,dd:1,m1:1.5,d4:1});
  return casco({pontos:p,faces:f,nivel:4,aba:4,fio:.8,fora:()=>[.05,.15,1],uv:uvLado,cantos,vincos:[
    [['g0','g1','g2','g3','g4'],1],[['m1','o2','o3','o4','o5'],3.2],[['m1','s2','s3','s4','s5'],2.4],[['m1','m2','m3','m4','m5'],2.8],[['T','m1'],3.3],[['R1','R0','v1'],2],
    [['m1','c1','c2','c3','c4','c5','c6','c7','c8','t3'],3.4],[['v1','v2','v3','v4','v5','v6','v7'],1.6],[['p1','p2','p3','p4','p5','p6'],2],[['ea','e1','e2'],.6],[['wd','wc','wb'],2.6]]});
}
/* Furo do parafuso na parede do rebaixo do pescoço: disco escuro rente à chapa */
export function furoPescoco(m,x=866,y=726){
  let z=-1,n;for(const t of m.t){const [a,b,c]=t.map(i=>m.v[i]),d=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);if(Math.abs(d)<1e-9)continue;
    const p=((x-a[0])*(c[1]-a[1])-(c[0]-a[0])*(y-a[1]))/d,q=((b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]))/d;if(p<0||q<0||p+q>1)continue;const h=a[2]+p*(b[2]-a[2])+q*(c[2]-a[2]);if(h<=z)continue;z=h;
    const u=b.map((v,e)=>v-a[e]),w=c.map((v,e)=>v-a[e]);n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)*(n[2]<0?-1:1);n=n.map(v=>v/l)}
  if(z<0)throw Error('furo fora da lateral');const f=torno([x,y,z],n,[[10.5,-1],[10.5,.5],[9.4,.9],[8.6,.5],[0,.4]],32);return J(f,f.espelhada());
}
/* ---------- Embaixo do banco: a tampa preta triangular entre os dois tubos do quadro ---------- */
export function tampaBanco(){
  const m=placa(contorno([[186,610,1],[435,558],[584,524,1],[566,500],[507,466],[462,443],[428,440],[402,452],[330,508],[250,570]],6),70,82,{passo:10,ch:6});
  /* vinco comprido: abaixo dele a tampa entra um pouco */
  m.move(([x,y,z])=>{const l=533-(x-284)*.112,k=Math.max(0,Math.min(1,(l-y)/26));return [x,y,z-(z>74?7*k*k*(3-2*k):0)]});
  return J(m,m.espelhada());
}
/* O tubo inclinado do quadro da 110 desce mais à frente; na Pop 100 ele sai do amortecedor e chega perto da pedaleira */
export function inclinaTubo(m){
  /* separa os tubos: vértices ligados por triângulo (ou no mesmo ponto) são do mesmo tubo */
  const pai=m.v.map((_,i)=>i),raiz=i=>{while(pai[i]!==i)i=pai[i]=pai[pai[i]];return i},une=(a,b)=>{pai[raiz(a)]=raiz(b)},visto=new Map();
  m.v.forEach((p,i)=>{const k=p.map(e=>Math.round(e*50)).join();visto.has(k)?une(i,visto.get(k)):visto.set(k,i)});for(const [a,b,c] of m.t){une(a,b);une(b,c)}
  const A=[185,650],B=[497,424],a=[104,652],b=[478,365],L=Math.hypot(B[0]-A[0],B[1]-A[1]),d=[(B[0]-A[0])/L,(B[1]-A[1])/L],grupos=new Map();
  const em=([x,y])=>[((x-A[0])*d[0]+(y-A[1])*d[1])/L,(x-A[0])*-d[1]+(y-A[1])*d[0]];
  m.v.forEach((p,i)=>{const r=raiz(i);grupos.has(r)||grupos.set(r,[]);grupos.get(r).push(i)});let n=0;
  for(const g of grupos.values()){if(!g.every(i=>{const [t,f]=em(m.v[i]);return t>-.15&&t<1.15&&Math.abs(f)<30}))continue;n+=g.length;
    for(const i of g){const [t,f]=em(m.v[i]);m.v[i]=[a[0]+(b[0]-a[0])*t-f*d[1],a[1]+(b[1]-a[1])*t+f*d[0],m.v[i][2]]}}
  if(!n)throw Error('tubo inclinado do quadro não encontrado');return m;
}
export function tubosQuadro(){
  const l=tubo([[70,656,96],[240,617,96],[430,572,95],[560,540,92],[604,524,84],[640,506,70]],11.5,{lados:20,passo:12});
  return J(l,l.espelhada());
}
export const etiquetaQuadro=()=>{const m=tubo([[442,569.5,95],[504,554.5,94.4]],12.1,{lados:20,passo:12});return m};
/* 2007 e 2008: capa da corrente simples, sem o para-barro */
export const capaCorrente=()=>J(placa([[-122,322,1],[-70,346],[50,370],[180,384],[310,382],[430,372],[456,362],[458,326],[430,318],[300,330],[180,330],[60,322],[-40,316],[-100,300]],-104,-74,{passo:9,ch:7}),parafuso([300,352,-104],[0,0,-1],7,5),parafuso([-40,330,-104],[0,0,-1],7,5));
