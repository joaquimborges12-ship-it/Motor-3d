// Carenagem do farol da Bros 160 de 2015 a 2021, moldura preta e farol. Medidas: foto lateral oficial (u,v em px) e fotos das peças soltas vistas de frente (z em mm).
import {casco} from './casco.mjs';
import {Malha,torno,cil,mix,curva,grade} from './geo.mjs';
export function bico160(p3){
  const v={U0:[719,161,0],U1:[713,157.5,45],U2:[704,152,88],U3:[695.5,147,98],U4:[684.5,141,105],U5:[675,136,106],T:[671.5,139.5,127],
    M0:[731.5,172.5,0],M1:[723,169,46],M2:[713,164.2,90],L0:[742,188,0],L1:[730,182.5,45],L2:[719.5,177.4,88],
    K4:[684,149.5,129],K3:[700,161,121],K2:[716,176,114],B4:[669.5,148,131],B3:[674,160,135],S:[684,162,136],O1:[680,173,139.5],O2:[695,179.5,141],O3:[709,187,139],O4:[718,198,130],O5:[727,214,114],O6:[732.5,231,97],
    E4:[725,187,101],E5:[733,200,93],E6:[740,215,85],E7:[743.5,232,76],E8:[743,243,72],C3:[713,182.5,129],C4:[722.5,193,116],C5:[730.5,206,101],C6:[736.8,221,90],C7:[739.5,237,81],
    R2:[686,188,132],R3:[697,207,122],R4:[710,219,109],N:[717,228,111],H:[699,232,103],H2:[704,240.5,97],G1:[718,244.5,92],T0:[736,249,76]};
  const pontos=Object.fromEntries(Object.entries(v).map(([k,[a,b,z]])=>[k,p3(a,b,z)]));
  return casco({pontos,espelha:true,meio:1.6,nivel:4,aba:3,fora:p=>[1,.2,Math.sign(p[2])*.6],
    faces:['U0 U1 M1 M0','M0 M1 L1 L0','U1 U2 M2 M1','M1 M2 L2 L1','M2 K3 K2 L2','U2 U3 K3 M2','U3 U4 K4 K3','U4 U5 T K4','T B4 S K4','B4 B3 S','B3 O1 O2 S','K4 S O2 K3','K3 O2 O3 K2','O1 R2 O2','O2 R2 R3 O3','O3 R3 R4 O4','O4 R4 N O5','R4 H H2 N','N H2 G1 O6','O5 N O6','O6 G1 T0 C7','K2 C3 E4','K2 O3 C3','C3 O3 O4 C4','C3 C4 E4','C4 O4 O5 C5','C5 O5 O6 C6','C6 O6 C7','E4 C4 C5 E5','E5 C5 C6 E6','E6 C6 C7 E7','E7 C7 T0 E8'].map(s=>s.split(' ')),
    vincos:[[['T','K4','K3','K2'],2.4],[['O1','O2','O3'],3],[['O3','O4'],2],[['O4','O5'],1.2],[['K2','C3','C4','C5','C6','C7'],1.8]],
    cantos:{U0:2,U2:1,U5:3,T:1.5,L0:3,K2:1.6,O1:2.5,H:2,R4:1.2,H2:1,T0:1,E8:1}});
}
const L=s=>s.split(',').map(f=>f.trim().split(' '));
/* Para-brisa preto: placa do meio e duas abas, com a base escondida embaixo do bico */
export function tela160(p3){
  const v={A0:[687,120.8,0],A1:[684,121.8,50],A2:[680.5,126,79],A3:[677.5,133,98],M0:[704.5,137.5,0],M1:[698.5,139,60],M2:[688.5,140.5,91],B0:[717.5,163.5,0],B1:[711.5,160,46],B2:[703,154.5,86],B3:[694.5,149.5,96],B4:[684,143.5,103],B5:[675,138.5,104.5]};
  return casco({pontos:Object.fromEntries(Object.entries(v).map(([k,[a,b,z]])=>[k,p3(a,b,z)])),espelha:true,meio:.7,nivel:4,aba:5,fora:()=>[1,.4,0],
    faces:L('A0 A1 M1 M0,M0 M1 B1 B0,A1 A2 M2 M1,M1 M2 B3 B2,M1 B2 B1,A2 A3 B4 M2,A3 B5 B4,M2 B4 B3'),vincos:[[['A1','M1','B2'],2.6],[['A2','M2','B4'],1]],cantos:{A3:1.6,B5:2,B0:2,A1:1.4,A0:1}});
}
/* Lente, com o mesmo contorno da janela do bico descontado o friso preto */
const lente={t0:[741.2,190.5,0],t1:[730.5,186.3,42],t2:[721.5,181.8,80],t3:[718,180.5,104],e5:[733,202,87],e6:[740,216.5,79],e7:[744.3,233,71],e8:[745.5,244,62],b0:[750.5,248,0],b1:[749,247,34]};
export function lente160(p3){
  const v={...lente,m0:[752.3,212,0],m1:[748,210.5,46],m2:[736.5,206,76],l0:[755.4,230,0],l1:[752.8,229.5,40],l2:[746.3,228,64]};
  return casco({pontos:Object.fromEntries(Object.entries(v).map(([k,[a,b,z]])=>[k,p3(a,b,z)])),espelha:true,nivel:3,aba:2,fio:.4,fora:()=>[1,0,0],
    faces:L('t0 t1 m1 m0,t1 t2 m2 m1,t2 t3 e5 m2,m0 m1 l1 l0,m1 m2 l2 l1,m2 e5 e6 l2,l0 l1 b1 b0,l1 l2 e8 b1,l2 e6 e7 e8'),cantos:{t0:2,t3:2.5,e8:1.2},meio:0});
}
/* Friso preto em volta da lente e queixo embaixo dela */
export function friso160(p3){
  const fora={a0:[740.5,187.2,0],a1:[729,182.6,45],a2:[718.5,177.6,88],a3:[712.6,177,112],a4:[721,188,99.5],a5:[729,201,91.5],a6:[736,216,83.5],a7:[739.5,232.5,74.5],a8:[740,244,70]};
  const dentro={c0:[740,191.2,0],c1:[729.3,187,42],c2:[720,182.6,79],c3:[716.8,181.8,101],c4:[724.5,189.5,95],c5:[731.8,202.5,86],c6:[738.6,217,78],c7:[743,233,70],c8:[744.5,245,61.5]};
  const q={d0:[750.3,248.6,0],d1:[748.8,247.8,34],f0:[750.4,252.5,0],f1:[748.3,251,36],f2:[743,248,66],g0:[741,264,0],g1:[738,259.5,36],g2:[733,252,66]};
  const pts=o=>Object.fromEntries(Object.entries(o).map(([k,[a,b,z]])=>[k,p3(a,b,z)]));
  const anel=casco({pontos:pts({...fora,...dentro}),espelha:true,nivel:3,aba:4,fio:.5,fora:()=>[1,.2,0],faces:L('a0 a1 c1 c0,a1 a2 c2 c1,a2 a3 c3 c2,a3 a4 c4 c3,a4 a5 c5 c4,a5 a6 c6 c5,a6 a7 c7 c6,a7 a8 c8 c7'),cantos:{a0:2,c0:2,a3:2.5,c3:2.5}});
  const queixo=casco({pontos:pts({...q,a8:fora.a8,c8:dentro.c8}),espelha:true,meio:1,nivel:3,aba:3,fio:.5,fora:()=>[1,-.2,0],faces:L('d0 d1 f1 f0,d1 c8 f2 f1,c8 a8 f2,f0 f1 g1 g0,f1 f2 g2 g1'),vincos:[[['f0','f1','f2'],1.5]],cantos:{a8:1,g2:1}});
  return [anel,queixo];
}
/* Refletor: bacia espelhada em gomos verticais, como o farol de verdade, com a capa redonda na frente da lâmpada */
export const refletor160=p3=>refletor(p3,{lu:[[0,718],[.33,733],[.6,740],[.82,744.3],[1,745.5]],lz:[[0,104],[.33,87],[.6,79],[.82,71],[1,62]],meio:[740,750],topo:[190.5,180.5],pe:[248,244],fundo:713,lampada:[716,212]});
/* lu, lz: posição e meia largura da beirada, de cima (0) a baixo (1); meio: idem no centro; topo e pe: altura no centro e na beirada */
export function refletor(p3,o){
  const m=new Malha(),lu=curva(o.lu),lz=curva(o.lz),c=p3(...o.lampada,0),rec=o.rec??3;
  const pt=(a,t)=>{const b=Math.abs(a),topo=mix(...o.topo,b),pe=mix(...o.pe,b*b),funda=Math.max(0,1-b**2.4)**.7*Math.max(0,4*t*(1-t))**.55;
    return p3(mix(mix(mix(...o.meio,t),lu(t),b*b)-rec,o.fundo,funda*.96),mix(topo,pe,t),a*lz(t))};
  const N=14,cortes=[0,.3,.62,1];
  for(let i=0;i<N;i++)for(let k=0;k<3;k++){const a0=mix(-1,1,i/N),a1=mix(-1,1,(i+1)/N),t0=cortes[k],t1=cortes[k+1],q=[pt(a0,t0),pt(a1,t0),pt(a1,t1),pt(a0,t1)],borda=k!==1||i===0||i===N-1;
    m.junta(grade((s,t)=>{const r=pt(mix(a0,a1,s),mix(t0,t1,t)),f=[0,1,2].map(e=>mix(mix(q[0][e],q[1][e],s),mix(q[3][e],q[2][e],s),t));return [mix(r[0],f[0],.55)+5*Math.sin(Math.PI*s)*Math.sin(Math.PI*t)*(k===2?1.5:1)*(i%2?1:-.35),borda?r[1]:f[1],borda?r[2]:f[2]]},7,7))}
  m.junta(torno([c[0]+34,c[1],0],[1,0,0],[[0,9],[6,8.4],[11,6.4],[14,3],[14.6,0],[13.6,0],[13,3]],32));
  for(const z of [1,-1])m.junta(cil([c[0]-4,c[1],14*z],[c[0]+35,c[1],14*z],1.3,8));
  return m;
}

/* Para-lama dianteiro: canal no meio, duas cristas que terminam em orelhas soltas atrás, abas largas na frente e a saia estreita de trás */
const F160=[ // meio, fundo do canal, crista, lateral, borda de baixo
    [[715,266,0],[711,266,38],[703,246,58],[706,268,68],[707,291,66]],
    [[731,264,0],[729,263,36],[726,249.3,55],[727,266,75],[727,284,77]],
    [[750,260.5,0],[750,260,33],[750,252,50],[750,265,79],[750,279,81]],
    [[775,257.4,0],[775,257.8,28],[775,256,45],[776,268,85],[775,277.7,90]],
    [[800,261,0],[800,261.6,23],[800,262.4,41],[800,273,91],[800,281,101]],
    [[830,270.5,0],[830,271,21],[830,272.8,39],[830,281,89],[830,288.5,101]],
    [[860,284.5,0],[860,285,19],[860,287,35],[860,293,83],[860,299.5,96]],
    [[887,299.5,0],[887,300,15],[886,302,28],[885,305.5,64],[886,310.5,86]],
    [[913.5,318.5,0],[912,318.2,11],[909.5,317.8,22],[902,316.5,47]]];
export const T160=[ // saia de trás: meio, dobra, borda
    [[703,268,0],[702,269.5,30],[700,288,46]],[[691,274,0],[690.5,276,33],[694,297,49]],[[674,290,0],[674,291.5,38],[680,304.5,55]],[[657,311,0],[657.5,312.5,40],[667,319.5,58]],[[645,335.5,0],[645.5,336.5,40],[654,340.5,57]],[[634,367,0],[635,367.5,37],[641,370,51]]];
export const paralama160=p3=>paralama(F160.map(l=>l.map(q=>p3(...q))),T160.map(l=>l.map(q=>p3(...q))));
/* F: fileiras da frente (meio, canal, crista, lateral, borda), da orelha até a ponta; T: saia de trás (meio, dobra, borda). Tudo já em mm */
export function paralama(F,T){
  const pontos={},faces=[],v1=[],v2=[],v3=[];
  F.forEach((l,i)=>l.forEach((q,j)=>pontos['f'+i+j]=q));T.forEach((l,i)=>l.forEach((q,j)=>pontos['t'+i+j]=q));
  for(let i=0;i<7;i++)for(let j=0;j<4;j++)faces.push(['f'+i+j,'f'+(i+1)+j,'f'+(i+1)+(j+1),'f'+i+(j+1)]);
  for(let j=0;j<3;j++)faces.push(['f7'+j,'f8'+j,'f8'+(j+1),'f7'+(j+1)]);faces.push(['f73','f83','f74']);
  faces.push(['t00','f00','f01','t01']);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)faces.push(['t'+(i+1)+j,'t'+i+j,'t'+i+(j+1),'t'+(i+1)+(j+1)]);
  for(let i=0;i<5;i++){v1.push('f'+i+2);v2.push('f'+i+1)}for(let i=2;i<8;i++)v3.push('f'+i+3);
  return casco({pontos,faces,espelha:true,nivel:3,aba:5,fio:.7,fora:()=>[.35,1,0],vincos:[[v1,1.8],[v2,.8],[v3,1.3],[['t01','t11','t21','t31','t41','t51'],1.2]],cantos:{f02:1.5,f04:2,f83:1,f74:1,t52:1.2}});
}
