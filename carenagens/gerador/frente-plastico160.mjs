// Carenagem do farol da Bros 160 de 2015 a 2021, moldura preta e farol. Medidas: foto lateral oficial (u,v em px) e fotos das peças soltas vistas de frente (z em mm).
import {casco} from './casco.mjs';
import {vidro,espelho,capa,aro} from './farol.mjs';
import {allen,Malha,torno,tubo,cil,mix,curva,grade} from './geo.mjs';
/* As larguras saem da foto de frente do farol completo (câmera achada pelos pontos do meio): na frente a peça é larga em cima, faz cintura e abre de novo na aba de trás (H, H2) */
export function bico160(p3){
  const v={U0:[718,160,0],U1:[715,158.2,45],U2:[704,152,84],U3:[695.5,147,96],U4:[684.5,141,105],U5:[675,136,111],T:[671.5,139,138],
    M0:[730,171.6,0],M1:[726,169.7,46],M2:[713,164.2,88],L0:[739.6,187.4,0],L1:[734,183.8,45],L2:[719.5,177.4,86],
    K4:[684,149.5,128],K3:[700,161,118],K2:[716,176,111],B4:[669.5,148,147],B3:[674,160,153],S:[684,162,149],O1:[680,173,156],O2:[695,179.5,150],O3:[709,187,137.5],O4:[718,198,123],O5:[727,214,104],O6:[732.5,231,88],
    E4:[725,187,103],E5:[733,200,89.5],E6:[740,215,76],E7:[743.5,232,71.5],E8:[743,243,70.5],C3:[713,182.5,117],C4:[722.5,193,108],C5:[730.5,206,95],C6:[736.8,221,81],C7:[739.5,237,75.5],
    R2:[686,188,150],R3:[697,207,128],R4:[710,219,106],N:[717,227,95],H:[699,232,111],H2:[704,240.5,107],G1:[718,244.5,94],T0:[736,249,74]};
  const pontos=Object.fromEntries(Object.entries(v).map(([k,[a,b,z]])=>[k,p3(a,b,z)]));
  return casco({pontos,espelha:true,meio:0,nivel:4,uv:p=>[p[2],1100-p[1]],aba:3,fora:p=>[1,.2,Math.sign(p[2])*.6],
    faces:['U0 U1 M1 M0','M0 M1 L1 L0','U1 U2 M2 M1','M1 M2 L2 L1','M2 K3 K2 L2','U2 U3 K3 M2','U3 U4 K4 K3','U4 U5 T K4','T B4 S K4','B4 B3 S','B3 O1 O2 S','K4 S O2 K3','K3 O2 O3 K2','O1 R2 O2','O2 R2 R3 O3','O3 R3 R4 O4','O4 R4 N O5','R4 H H2 N','N H2 G1 O6','O5 N O6','O6 G1 T0 C7','K2 C3 E4','K2 O3 C3','C3 O3 O4 C4','C3 C4 E4','C4 O4 O5 C5','C5 O5 O6 C6','C6 O6 C7','E4 C4 C5 E5','E5 C5 C6 E6','E6 C6 C7 E7','E7 C7 T0 E8'].map(s=>s.split(' ')),
    vincos:[[['T','K4','K3','K2'],2.4],[['O1','O2','O3'],2.6],[['O3','O4'],1.6],[['O4','O5','O6'],1],[['K2','C3','C4','C5','C6','C7'],1.8],[['R4','N','G1'],1]],
    cantos:{U0:2,U2:1,U5:3,T:2,L0:1.6,K2:1.6,O1:2.5,H:2.6,R4:1.6,H2:2,T0:1.4,E8:1}});
}
const L=s=>s.split(',').map(f=>f.trim().split(' ')),pts=(p3,o)=>Object.fromEntries(Object.entries(o).map(([k,[a,b,z]])=>[k,p3(a,b,z)]));
/* Para-brisa preto: placa do meio quase plana, chanfro em volta e duas faces dos lados; a base fica escondida embaixo do bico */
export function tela160(p3){
  const v={a0:[683,119.2,0],a1:[679.3,129.5,96],a2:[675.5,136.5,109],a3:[702,155.5,83],a4:[719,164,0],d0:[687.5,121.8,0],d1:[683.5,130.5,90],m0:[701.5,135.5,0],m1:[694.5,140.5,84],d3:[706,151.5,77],d4:[716.5,158.5,0]};
  return casco({pontos:pts(p3,v),espelha:true,meio:.5,nivel:4,aba:5,fora:()=>[1,.4,0],faces:L('a0 a1 d1 d0,d0 d1 m1 m0,m0 m1 d3 d4,d3 a3 a4 d4,a1 a2 m1 d1,a2 a3 d3 m1'),
    vincos:[[['d0','d1'],2],[['d1','m1','d3'],2.6],[['d3','d4'],2]],cantos:{a0:2.6,a1:3,a2:3,a3:2,a4:2,d1:2,d3:2,d0:1,d4:1.5}});
}
/* Lente, com o mesmo contorno da janela do bico descontado o friso preto: lados com cintura e base em V */
const vidro160=p3=>vidro(Object.fromEntries(Object.entries({
  c:[[741.2,190.5,0],[747.5,202,0],[752.3,214,0],[755.2,229,0],[753.8,241,0],[750.5,250,0]],
  a:[[733.6,187.3,31],[742,199.6,30],[750,211.8,27],[754,227,23],[752.8,239.4,21],[749.9,248,20]],
  b:[[724.2,183.4,66],[733.8,195.6,60],[744,207.6,54],[749.8,223,46],[749.8,236.6,41],[748.4,245.6,40]],
  e:[[718,180.5,102],[726,191,91],[733,202,81],[740,216.5,69],[744.3,233,61.5],[745.5,243.5,59.5]]}).map(([k,l])=>[k,l.map(q=>p3(...q))])));
export const lente160=p3=>vidro160(p3).lente();
/* Friso preto em volta da lente, com a mesma largura, e queixo em V com o parafuso no meio e as estrias dos lados */
export function friso160(p3){
  const fora={a0:[738.6,188.4,0],a1:[728.4,183,45],a2:[718.5,177.6,86],a3:[712.6,177,111],a4:[721,188,105],a5:[729,201,91.5],a6:[736,216,78],a7:[739.5,232.5,74],a8:[740,244,73]};
  const dentro={c0:[741.5,191.3,0],c1:[730.8,187,42],c2:[722,183,76],c3:[718,182,100.5],c4:[726,192,89.5],c5:[733.2,203,79.5],c6:[740.2,217.2,67.5],c7:[744.4,233.3,60],c8:[745.6,243.2,58.5]};
  const q={d0:[751,249,0],d1:[749.6,246,34],f0:[751.4,253,0],f1:[749.4,250,34],f2:[743,246.6,66],g0:[742,264.5,0],g1:[739,259.8,32],g2:[733,252,66]};
  const anel=casco({pontos:pts(p3,{...fora,...dentro}),espelha:true,nivel:3,aba:4,fio:.5,fora:()=>[1,.2,0],faces:L('a0 a1 c1 c0,a1 a2 c2 c1,a2 a3 c3 c2,a3 a4 c4 c3,a4 a5 c5 c4,a5 a6 c6 c5,a6 a7 c7 c6,a7 a8 c8 c7'),cantos:{a0:2,c0:2,a3:2.5,c3:2.5}});
  const queixo=casco({pontos:pts(p3,{...q,a8:fora.a8,c8:dentro.c8}),espelha:true,meio:2.4,nivel:3,aba:3,fio:.5,fora:()=>[1,-.2,0],faces:L('d0 d1 f1 f0,d1 c8 f2 f1,c8 a8 f2,f0 f1 g1 g0,f1 f2 g2 g1'),vincos:[[['f0','f1','f2'],2]],cantos:{a8:1,g2:1,g0:1.5,f0:2}});
  const c=p3(747.6,258,0);queixo.junta(torno(c,[.88,-.47,0],[[7.4,-3],[7.4,.4],[6.2,1],[5,.4],[4.8,-3],[0,-3]],28));
  for(const s of [1,-1])for(let i=0;i<4;i++){const z=26+i*8.5,P=t=>{const q=p3(mix(mix(749.6,744.2,(z-20)/46),mix(740.4,734.8,(z-20)/46),t),mix(mix(251.4,247.6,(z-20)/46),mix(259.8,252.6,(z-20)/46),t),(z-5*t)*s);return [q[0]+2.6,q[1]-.6,q[2]]};queixo.junta(tubo([P(.2),P(.5),P(.84)],1.5,{lados:6,passo:9}))}
  return [anel,queixo];
}
/* Refletor: bacia espelhada em gomos verticais, como o farol de verdade, com a capa redonda na frente da lâmpada */
export const refletor160=p3=>{const c=p3(716,213,0),l=p3(739,209,0);return espelho(vidro160(p3).na,{y:c[1],raio:[66,72],uv:p=>[(p[2]+110)/220,(p[1]-855)/190]}).junta(aro(l[0]-9,l[1],12.5))};
export const capa160=p3=>{const c=p3(739,209,0);return capa(c[0],c[1],12.5)};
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
/* em mm; ajustado até o contorno cobrir as fotos da peça solta de frente, por trás e por baixo (mais de 90%) */
const F160=[[[1131,825.6,0],[1122,825.4,38],[1098.4,872,63.1],[1110.6,820.7,70.2],[1112.9,773.5,68.2]],
  [[1167.2,830.9,0],[1162.7,833,36],[1155.9,863.5,59.6],[1158.1,826.2,77.6],[1158.1,781.7,79.6]],
  [[1210.2,839.7,0],[1210.2,840.8,33],[1210.2,858.5,54.6],[1210.2,829.5,81.6],[1210.2,794,83.6]],
  [[1266.7,847.8,0],[1266.7,846.9,28],[1266.7,851,45],[1269,823.9,83.1],[1266.7,803.3,88.1]],
  [[1323.3,840.8,0],[1323.3,840.3,23],[1323.3,838.6,41],[1323.3,813.6,90.2],[1323.3,797,100.2]],
  [[1391.1,820.7,0],[1391.1,820.2,21],[1391.1,817.8,39],[1391.1,796.9,88.2],[1391.1,781.4,100.2]],
  [[1459,790.3,0],[1459,789.8,19],[1459,787.4,35],[1459,771.1,74.9],[1459,756.4,87.9]],
  [[1520.1,757.6,0],[1520.1,757.2,15],[1519.5,755.6,28],[1516.5,747,55.9],[1517.8,732.7,82.2]],
  [[1579,715.9,0],[1578.6,716.2,14],[1577,716.6,27],[1561,720,55]]]; // meio, fundo do canal, crista, lateral, borda de baixo
const T160=[[[1103.9,821.3,0],[1101.6,819,47],[1105,773,53]],
  [[1076.7,807.2,0],[1075.6,806.5,51],[1092,758,54]],
  [[1032,769.5,0],[1032,768,55.5],[1047,732,61]],
  [[998.7,721.2,0],[999.8,717.8,38.1],[1021.3,696.7,54.3]],
  [[978.1,665.3,0],[979.3,663,38.1],[1004,654.4,53.3]],
  [[948.2,594.6,0],[950.5,593.5,35.1],[969.5,588,46]]]; // saia de trás: meio, dobra, borda
export const paralama160=()=>paralamaInteiro(F160,T160);
/* F: fileiras da frente (meio, canal, crista, lateral, borda), da orelha até a ponta; T: saia de trás (meio, dobra, borda). Tudo já em mm */
export function paralama(F,T){
  const pontos={},faces=[],v1=[],v2=[],v3=[];
  F.forEach((l,i)=>l.forEach((q,j)=>pontos['f'+i+j]=q));T.forEach((l,i)=>l.forEach((q,j)=>pontos['t'+i+j]=q));
  for(let i=0;i<7;i++)for(let j=0;j<4;j++)faces.push(['f'+i+j,'f'+(i+1)+j,'f'+(i+1)+(j+1),'f'+i+(j+1)]);
  for(let j=0;j<3;j++)faces.push(['f7'+j,'f8'+j,'f8'+(j+1),'f7'+(j+1)]);faces.push(['f73','f83','f74']);
  faces.push(['t00','f00','f01','t01']);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)faces.push(['t'+(i+1)+j,'t'+i+j,'t'+i+(j+1),'t'+(i+1)+(j+1)]);
  for(let i=0;i<4;i++){v1.push('f'+i+2);v2.push('f'+i+1)}for(let i=2;i<8;i++)v3.push('f'+i+3);
  return casco({pontos,faces,espelha:true,nivel:3,aba:5,fio:.7,fora:()=>[.35,1,0],vincos:[[v1,1.8],[v2,.8],[v3,1.3],[['t01','t11','t21','t31','t41','t51'],1.2]],cantos:{f02:2.4,f04:2,f83:1,f74:1,t52:1.2}});
}

/* Para-lama inteiro: igual ao de cima, mas com a sela fechada. A lateral vai da aba até a saia sem corte, e por cima há o canal do meio e os quatro assentos dos parafusos.
   Na sela a saia tem quatro pontos por fileira: meio (fundo do canal), beira do canal, dobra e borda. As três primeiras fileiras de T são a sela. */
export function gaiolaInteira(F,T,{fundo=15}={}){
  const pontos={},faces=[],v1=[],v2=[],v3=[];
  F.forEach((l,i)=>l.forEach((q,j)=>pontos['f'+i+j]=q));
  T.forEach(([m,d,e],i)=>{const c=i<2?fundo:0;pontos['m'+i]=[m[0],m[1]-c,0];pontos['g'+i]=[mix(m[0],d[0],.35),mix(m[1],d[1],.35)-(i<2?0:.5),i<3?11:d[2]*.4];pontos['d'+i]=d;pontos['e'+i]=e});
  for(let i=0;i<7;i++)for(let j=0;j<4;j++)faces.push(['f'+i+j,'f'+(i+1)+j,'f'+(i+1)+(j+1),'f'+i+(j+1)]);
  for(let j=0;j<3;j++)faces.push(['f7'+j,'f8'+j,'f8'+(j+1),'f7'+(j+1)]);faces.push(['f73','f83','f74']);
  faces.push(['m0','f00','g0'],['f00','f01','d0','g0'],['f01','f02','e0','d0'],['f02','f03','f04','e0']);
  for(let i=0;i<T.length-1;i++)for(const [a,b] of ['mg','gd','de'])faces.push([a+(i+1),a+i,b+i,b+(i+1)]);
  for(let i=0;i<4;i++){v1.push('f'+i+2);v2.push('f'+i+1)}for(let i=2;i<8;i++)v3.push('f'+i+3);
  return {pontos,faces,vincos:[[v1,1.8],[v2,.8],[v3,1.3],[['f02','f03','f04'],2.4],[['g0','g1','g2'],1.6],[['m1','m2'],1],[['d2','d3','d4','d5'],1.2]],cantos:{f02:2.4,f04:1.6,f82:2.8,f83:2.6,f74:1.2,e5:1.2}};
}
export function paralamaInteiro(F,T,o){
  const m=casco({...gaiolaInteira(F,T,o),espelha:true,nivel:3,aba:5,fio:.7,fora:()=>[.35,1,0]});
  /* assentos dos quatro parafusos: arruela em relevo com o furo no meio, encostada na sela */
  const furos=new Malha(),parafs=new Malha(),perto=(x,z)=>m.base.reduce((a,p)=>Math.hypot(p[0]-x,p[2]-z)<Math.hypot(a[0]-x,a[2]-z)&&p[1]>T[2][0][1]-30?p:a,[1e6,0,0]);
  for(const x of [mix(T[0][0][0],T[1][0][0],.35),mix(T[1][0][0],T[2][0][0],.6)])for(const s of [1,-1]){
    const c=perto(x,s*27),a=perto(x+14,s*27),b=perto(x-14,s*27),l=Math.hypot(a[0]-b[0],a[1]-b[1]),n=[(b[1]-a[1])/l,(a[0]-b[0])/l];
    m.junta(torno([(a[0]+b[0])/2,Math.max(c[1],(a[1]+b[1])/2),c[2]],[n[0],n[1],0],[[14,-6],[13.4,2],[12.4,3],[6,3],[5.4,2.4],[5.2,-7]],32));
    furos.junta(torno([(a[0]+b[0])/2,Math.max(c[1],(a[1]+b[1])/2),c[2]],[n[0],n[1],0],[[5.3,1],[0,1]],24));
    parafs.junta(allen([(a[0]+b[0])/2+n[0]*3,Math.max(c[1],(a[1]+b[1])/2)+n[1]*3,c[2]],[n[0],n[1],0],7.4));
  }
  m.furos=furos;m.parafusos=parafs;
  return m;
}
