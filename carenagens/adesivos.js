/* Adesivos de cada moto, desenhados nas coordenadas da foto lateral em que as peças foram medidas. Sem marca registrada da Honda.
   Cada entrada: mat = cor de fundo, area = pedaço da foto que a peça ocupa, escala = pontos por px, desenha(contexto, cor da moto, lado esquerdo?). */
(()=>{'use strict';
/* Letras largas e chanfradas, no estilo das da moto, feitas de traços; no lado esquerdo saem ao contrário para continuar legíveis */
const LETRAS={T:[[-.16,0,1.16,0],[.5,0,.5,1.12]],I:[[.5,-.12,.5,1.12]],A:[[-.02,1.12,.44,0,.72,0,.98,1.12],[.2,.72,.9,.72]],N:[[0,1.12,0,0,.2,0,.8,1,1,1,1,-.12]],C:[[1.08,0,.2,0,0,.2,0,.8,.2,1,1.08,1]],G:[[1.08,0,.2,0,0,.2,0,.8,.2,1,1,1,1,.52,.5,.52]],2:[[-.1,0,.84,0,1,.16,1,.36,.84,.5,.16,.5,0,.64,0,1,1.05,1]],5:[[1.08,0,0,0,0,.42,.84,.42,1,.58,1,.84,.84,1,-.1,1]],1:[[.1,0,.62,0,.62,1.06]],6:[[1,0,.2,0,0,.2,0,.8,.2,1,.8,1,1,.8,1,.62,.86,.47,.1,.47]],0:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],B:[[-.12,0,.84,0,1,.16,1,.36,.86,.49,1,.64,1,.84,.84,1,0,1],[0,.36,0,1],[.05,.49,.88,.49]],R:[[-.12,0,.84,0,1,.16,1,.42,.84,.56,.05,.56],[0,.36,0,1.13],[.5,.56,1.02,1.13]],O:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],S:[[1.1,0,.16,0,0,.14,0,.34,.14,.47,.86,.47,1,.62,1,.84,.84,1,-.12,1]]};
function letreiro(x,txt,u,v,ang,alt,larg,cor,esq,gr=.24,inclina=.42,junto=.7){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.transform(1,0,esq?inclina:-inclina,1,0,0);x.strokeStyle=cor;x.lineWidth=alt*gr;x.lineJoin='miter';x.miterLimit=6;const n=txt.length,fino=junto>.7,lg=[...txt].map(c=>fino&&c==='I'?.5:1),p=larg/lg.reduce((a,b)=>a+b,0),l=p*junto;let anda=0;
  [...txt].forEach((c,k0)=>{const i=anda-(fino&&c==='I'?.2:0);anda+=lg[k0];for(const t of LETRAS[c]){x.beginPath();for(let k=0;k<t.length;k+=2)x[k?'lineTo':'moveTo'](i*p+t[k]*l,(t[k+1]-1)*alt);x.stroke()}});x.restore()}
/* Mesma letra, com a borda contada à parte para as duas passadas caírem no mesmo lugar */
function letreiroG(x,txt,u,v,ang,alt,larg,cor,esq,gr,borda,g,inc=.42){x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.transform(1,0,esq?inc:-inc,1,0,0);x.scale(g,1);x.strokeStyle=cor;x.lineWidth=alt*(gr+borda);x.lineJoin='miter';x.miterLimit=6;const n=txt.length,p=larg/g/n,l=p-alt*gr*1.25;
  [...txt].forEach((c,i)=>{for(const t of LETRAS[c]){x.beginPath();for(let k=0;k<t.length;k+=2)x[k?'lineTo':'moveTo'](i*p+t[k]*l,(t[k+1]-1)*alt);x.stroke()}})}
/* Letra com contorno: primeiro a cor de fora, mais grossa */
const comContorno=(x,txt,u,v,ang,alt,larg,cor,fora,esq,gr=.3,borda=.1,gordo=1.7,inc)=>{const g=gordo;for(const [c,b] of [[fora,borda*2],[cor,0]]){x.save();letreiroG(x,txt,u,v,ang,alt,larg,c,esq,gr,b,g,inc);x.restore()}};
const area=(x,cor,p)=>{if(!cor)return;x.fillStyle=cor;x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.fill()};
const risco=(x,cor,larg,p)=>{if(!cor)return;x.strokeStyle=cor;x.lineWidth=larg;x.lineJoin='round';x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()};
/* Desenho de colmeia dentro de um contorno */
const colmeia=(x,cor,p)=>{area(x,cor,p);x.save();x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.clip();x.strokeStyle='rgba(190,194,198,.42)';x.lineWidth=.35;const r=1.7,us=p.map(q=>q[0]),vs=p.map(q=>q[1]);
  for(let j=0,v=Math.min(...vs);v<Math.max(...vs)+r;v+=r*1.5,j++)for(let u=Math.min(...us)+(j%2?r*.866:0);u<Math.max(...us)+r;u+=r*1.732){x.beginPath();for(let k=0;k<6;k++){const g=(k+.5)*Math.PI/3;x[k?'lineTo':'moveTo'](u+r*.86*Math.cos(g),v+r*.86*Math.sin(g))}x.closePath();x.stroke()}x.restore()};
/* O 160 da Titan: letras cheias, coladas e bem deitadas. Medidas em mm, antes de deitar */
const N160=[[[4,9.3],[1,12.6],[20,12.6],[20,0],[8,0],[8,9.3]],
  [[27,12.6],[60,12.6],[60,9.6],[36,9.6],[36,7.8],[55,7.8],[59,5.8],[59,2],[55,0],[27,0],[23,2],[23,10.6]],[[35,5],[47,5],[47,2.8],[35,2.8]],
  [[63,12.6],[96,12.6],[101,10.4],[101,2.4],[96,0],[63,0]],[[75,9.6],[89,9.6],[89,3],[75,3]]];
function numero160(x,u,v,ang,larg,cor,esq){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.fillStyle=cor;x.beginPath();
  for(const l of N160){l.forEach(([a,h],i)=>x[i?'lineTo':'moveTo'](a*larg/114+h*.95,-h));x.closePath()}x.fill('evenodd');x.restore()}
/* O 160 da tampa da Bros 160 de 2015: três blocos chanfrados, traçados na foto. Ponto de apoio em (272,291), inclinação .46 */
const B160=[[[264.6,274.7],[271.2,275.3],[289.2,284.2],[282.3,288],[272.3,290.7],[266.6,284],[272.3,279.9]],[[278.9,293.2],[286.9,287.9],[297.7,288.2],[330.8,306.8],[323.4,307.5],[301,294.1],[298.5,295.2],[325,310],[317.7,311.5],[305.4,310.8]],[[293.5,296.8],[296.5,296.5],[308.5,303.5],[303.8,302.7]],[[319.7,315],[328.5,310.4],[340,311.2],[363,324.2],[370,330],[360.8,334.2],[351.5,333.2]],[[333.4,319.6],[338.5,317],[343.8,316.8],[356.2,324],[351.5,326],[343.8,325.8]]];
function numero160b(x,u,v,ang,sx,sy,cor,esq){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(108*sx,0);x.scale(-1,1)}x.scale(sx,sy);x.rotate(-.46);x.translate(-272,-291);x.fillStyle=cor;x.beginPath();for(const l of B160){l.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath()}x.fill('evenodd');x.restore()}
/* O nome grande da laranja: começa no tanque e termina na aba, por isso as duas peças usam o mesmo desenho */
const BROS_LARANJA=[ /* cada letra: contorno e rasgos brancos, traçados na foto; largura e altura de 0 a 1, antes de deitar */
 [[[0,0],[.89,0],[.97,.14],[.97,.4],[.91,.5],[1,.62],[1,1],[0,1]],[[0,.58],[.55,.58],[.59,.7],[0,.7]],[[.2,.27],[.55,.27],[.59,.39],[.2,.39]]],
 [[[0,0],[.27,0],[.36,.3],[.57,.3],[.68,0],[.97,0],[.89,.28],[1,.46],[1,1],[0,1]],[[0,.55],[.58,.55],[.62,.67],[0,.67]]],
 [[[0,.16],[.07,0],[.93,0],[1,.14],[1,.84],[.93,1],[.07,1],[0,.86]],[[.24,.33],[.68,.33],[.76,.47],[.76,.68],[.32,.68],[.24,.54]]],
 [[[0,0],[.91,0],[1,.14],[1,1],[.08,1],[0,.86]],[[.22,.6],[1,.6],[1,.72],[.22,.72]],[[0,.28],[.74,.28],[.78,.4],[0,.4]]]];
const brosGrande=(x,c,esq)=>{const L=198,H=14.5,p=L/4,l=p-2;x.save();x.translate(476,283.5);x.rotate(-.134);if(esq){x.translate(L,0);x.scale(-1,1)}x.transform(1,0,esq?.7:-.7,1,0,0);x.fillStyle=c.pintura2;
  BROS_LARANJA.forEach((f,i)=>{const k=i;x.beginPath();for(const t of f){t.forEach(([a,h],n)=>x[n?'lineTo':'moveTo'](k*p+a*l,-h*H));x.closePath()}x.fill('evenodd')});x.restore()};
/* BROS da 150 de 2009, letra por letra em cima da foto da aba solta. A linha de baixo é curva, por isso cada ponto é guardado com a altura contada dela */
const BROS09=[[[[61,463],[142,385],[520,374],[542,375],[549,383],[542,392],[520,402],[488,409],[502,414],[499,422],[480,440],[450,452],[390,456]],[[215,439],[268,396],[392,390],[378,402],[270,407],[255,418],[384,416],[362,434]]],[[[490,456],[568,392],[910,382],[938,384],[944,391],[935,402],[905,410],[890,413],[908,419],[905,428],[872,448],[768,448],[800,421],[658,422],[672,410],[810,408],[825,396],[660,401],[600,452]]],[[[980,391],[1012,375],[1050,371],[1350,360],[1375,364],[1378,371],[1365,382],[1330,405],[1312,413],[1202,415],[1248,379]],[[965,398],[1090,393],[1045,426],[1310,416],[1300,423],[1250,434],[1180,439],[945,444],[922,441],[919,432],[930,420]]],[[[1400,386],[1415,370],[1445,358],[1500,350],[1600,342],[1800,322],[1780,338],[1545,356],[1535,370],[1600,365],[1650,358],[1750,354],[1778,356],[1779,364],[1768,375],[1745,382],[1638,388],[1645,380],[1500,391],[1420,393],[1402,391]],[[1345,422],[1352,414],[1500,405],[1748,386],[1720,398],[1680,406],[1600,412],[1475,422],[1350,428]]]],NXR09=[[[[618,355],[652,322],[698,320],[728,342],[755,318],[785,318],[750,352],[710,354],[680,330],[655,354]]],[[[790,318],[830,316],[848,328],[870,314],[910,312],[864,335],[890,345],[855,346],[832,336],[808,348],[768,348],[818,329]]],[[[900,345],[938,312],[1048,308],[1055,312],[1042,322],[1030,326],[1035,330],[1018,342],[975,344],[995,329],[960,330],[968,323],[1008,320],[1012,316],[972,318],[940,344]]],[[[1090,328],[1108,312],[1145,310],[1115,339],[1082,340],[1102,324]]],[[[1142,338],[1150,331],[1200,328],[1205,324],[1155,324],[1182,309],[1255,305],[1245,311],[1198,314],[1190,318],[1245,316],[1248,322],[1225,332],[1190,338]]],[[[1258,322],[1290,301],[1385,296],[1390,301],[1360,320],[1335,328],[1265,328]],[[1302,320],[1325,306],[1355,304],[1330,319]]]],KS09=[[[[1408,318],[1442,291],[1475,289],[1460,299],[1500,285],[1560,278],[1508,296],[1528,306],[1500,309],[1475,302],[1450,306],[1440,316]]],[[[1545,304],[1640,293],[1650,286],[1575,291],[1572,285],[1600,272],[1700,261],[1685,269],[1615,275],[1610,280],[1680,274],[1690,278],[1665,292],[1620,300]]]],FUNDO09=[[28,476],[128,376],[540,363],[950,370],[1100,356],[1390,349],[1500,334],[1822,308],[1790,408],[1720,412],[1350,440],[940,457],[490,468]],PE09=[[62,463],[490,455],[940,444],[1350,427],[1800,392]];
const pe09=a=>{let i=1;while(i<PE09.length-1&&a>PE09[i][0])i++;const [p,q]=[PE09[i-1],PE09[i]];return p[1]+(q[1]-p[1])*(a-p[0])/(q[0]-p[0])};
/* M: para onde vão (62,463), um passo de 1 na largura e um passo de 1 na altura; reta: sem a curva da beirada da aba */
/* Letras da 150 de 2013 e 2014, tiradas das fotos de lado e de cima: largas, deitadas para a frente e com o R aberto embaixo. Altura 1, contornos de fora e de dentro */
const BROS13=[[[0,0],[1.12,0],[1.38,.18],[1.36,.4],[1.16,.5],[1.36,.6],[1.38,.84],[1.12,1],[0,1]],[[.42,.17],[.94,.17],[.94,.4],[.42,.4]],[[.42,.6],[.94,.6],[.94,.83],[.42,.83]],
  [[1.6,0],[2.02,0],[2.02,.3],[2.3,.34],[2.95,0],[3.6,0],[2.75,.42],[3.15,.52],[3.25,.76],[3.05,1],[1.6,1]],[[2.02,.58],[2.8,.58],[2.8,.8],[2.02,.8]],
  [[3.72,.2],[3.95,0],[5.4,0],[5.65,.22],[5.65,.8],[5.42,1],[3.95,1],[3.72,.8]],[[4.16,.22],[5.2,.22],[5.2,.78],[4.16,.78]],
  [[5.85,0],[7.65,0],[7.95,.18],[7.95,.44],[7.65,.62],[6.4,.62],[6.4,.77],[8,.77],[8,1],[6.15,1],[5.88,.84],[5.88,.56],[6.15,.39],[7.42,.39],[7.42,.23],[5.85,.23]]],
 N150=[[[.25,0],[.68,0],[.68,1],[0,1],[0,.76],[.25,.76]],[[.95,0],[2.1,0],[2.35,.18],[2.35,.5],[2.1,.64],[1.36,.64],[1.36,.78],[2.35,.78],[2.35,1],[.95,1],[.95,.42],[1.92,.42],[1.92,.22],[.95,.22]],[[2.6,.18],[2.82,0],[3.8,0],[4.02,.18],[4.02,.82],[3.8,1],[2.82,1],[2.6,.82]],[[3.02,.22],[3.6,.22],[3.6,.78],[3.02,.78]]];
const NXR=[[[0,0],[.4,0],[.4,.62],[1.2,0],[1.6,0],[1.6,1],[1.2,1],[1.2,.4],[.42,1],[0,1]],[[1.75,0],[2.25,0],[2.7,.34],[3.15,0],[3.65,0],[2.95,.5],[3.65,1],[3.15,1],[2.7,.66],[2.25,1],[1.75,1],[2.45,.5]],[[3.85,0],[4.25,0],[4.25,.3],[4.5,.3],[5,0],[5.6,0],[4.95,.38],[5.3,.46],[5.45,.7],[5.3,1],[3.85,1]],[[4.25,.54],[5,.54],[5,.78],[4.25,.78]]],
 KS=[[[0,0],[.42,0],[.42,.36],[1.15,0],[1.8,0],[.8,.5],[1.8,1],[1.15,1],[.42,.64],[.42,1],[0,1]],[[2,0],[3.6,0],[3.85,.18],[3.85,.46],[3.6,.62],[2.45,.62],[2.45,.77],[3.85,.77],[3.85,1],[2.25,1],[2,.84],[2,.54],[2.25,.39],[3.4,.39],[3.4,.23],[2,.23]]];
/* Deita as letras numa faixa: baixo e cima são as duas beiradas, de trás para a frente. Do lado esquerdo a palavra é lida ao contrário */
function faixaLetras(x,letras,largura,baixo,cima,cor,esq,deita=.55){
  const em=(l,t)=>{const k=t*(l.length-1),i=Math.max(0,Math.min(l.length-2,Math.floor(k))),f=k-i;return [0,1].map(c=>l[i][c]+(l[i+1][c]-l[i][c])*f)},W=largura+deita;
  x.beginPath();for(const l of letras){l.forEach(([a,b],n)=>{for(const f of n?[.25,.5,.75,1]:[1]){const [c,d]=n?l[n-1]:[a,b],A=c+(a-c)*f,B=d+(b-d)*f;let t=(A+deita*B)/W;if(esq)t=1-t;const p=em(baixo,t),q=em(cima,t),u=p[0]+(q[0]-p[0])*B,v=p[1]+(q[1]-p[1])*B;n?x.lineTo(u,v):x.moveTo(u,v)}});x.closePath()}
  x.fillStyle=cor;x.fill('evenodd');
}
function brosTraco(x,letras,M,cor,fora,esq,borda=0,reta=false){const [u0,v0,ax,ay,bx,by]=M,q=([a,b])=>{const h=pe09(a)-b,A=esq?1862-a:a,y=463-(reta?463:pe09(A))+h;return [u0+(A-62)*ax+y*bx,v0+(A-62)*ay+y*by]};
  x.beginPath();for(const l of letras)for(const t of l){t.forEach((p,i)=>x[i?'lineTo':'moveTo'](...q(p)));x.closePath()}
  if(fora){x.strokeStyle=fora;x.lineWidth=borda;x.lineJoin='round';x.stroke()}x.fillStyle=cor;x.fill('evenodd')}
window.ADESIVOS={
/* Nas CG as coordenadas são em mm: u = x da moto, v = 1100 - altura */
'cg160-titan-2022':{
 tampa_lateral:{mat:'lateral',area:[225,355,822,645],escala:5,desenha(x,c,esq){const p=l=>l.map(([a,b])=>[a,1100-b]);
  area(x,c.faixa1,p([[483,667],[640,735],[652,737],[822,702],[822,682],[652,717],[640,715],[514,667]]));risco(x,c.faixa2,4.6,p([[512,661],[528,667.5],[641,711],[652,712.5],[822,678]]));
  numero160(x,663,1100-713.7,.2,118,c.letra160,esq);
  letreiro(x,'TITAN',243,1100-656,.247,15,162,c.letra,esq,.5,.95,.86);
  x.save();x.beginPath();p([[234,654],[290,640],[418,599],[484,577],[440,565],[326,610]]).forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.clip();x.strokeStyle=c.hachura;x.lineWidth=4.2;for(let u=200;u<560;u+=7.4){x.beginPath();x.moveTo(u,1100-540);x.lineTo(u+75,1100-660);x.stroke()}x.restore();
  x.strokeStyle=c.letra;x.lineWidth=2.2;x.beginPath();p([[424,615],[430,619],[470,604],[476,596],[474,590],[468,589],[428,606]]).forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.stroke();letreiro(x,'CG',433,1100-606,.34,7.6,37,c.letra,esq,.34,.5,.8)}}},
'bros160-2015':{
 aba:{mat:'pintura',area:[508,190,716,282],escala:6,desenha(x,c,esq){if(c.risco)brosGrande(x,c,esq)}},
 tanque:{mat:'tanque',area:[436,180,1116,330],escala:3,desenha(x,c){if(!c.risco)return;brosGrande(x,c,false);x.translate(400,0);brosGrande(x,c,true)}},
 tampa_lateral:{mat:'lateral',area:[236,254,522,406],escala:7,desenha(x,c,esq){
  if(c.risco){x.strokeStyle=c.risco;for(const [d,l] of [[0,5],[8,2.4]]){x.lineWidth=l;x.beginPath();x.moveTo(362,311+d);x.quadraticCurveTo(392,322+d,425,319+d);x.lineTo(520,300+d);x.stroke()}
   numero160b(x,277,287,.53,.5,.62,c.letra,esq);letreiro(x,'BROS',329,315.5,.42,3.1,30,c.letra,esq,.42,.25,.8)}
  else{const pr=x.createLinearGradient(312,322,322,301);pr.addColorStop(0,'#7d8286');pr.addColorStop(.45,'#c3c7ca');pr.addColorStop(1,'#f3f5f6');numero160b(x,272,291,.46,1,1,pr,esq);letreiro(x,'BROS',313.5,318,.49,4.8,73,c.letra,esq,.33,.3,.78)}}}},
'bros160-2022':{
 aba:{mat:'pintura',area:[954,460,1350,818],escala:5,desenha(x,c,esq){
  area(x,c.faixa1,[[1128.6,594.8],[1170,571.3],[1300.6,620],[1285,626.6],[1192.6,591],[1163.4,609.5]]);area(x,c.faixa2,[[1163.4,609.5],[1192.6,591],[1285,626.6],[1277,629.5],[1204.8,603.5],[1184,611],[1178.6,619],[1173.4,638],[1164,636]]);
  area(x,c.faixa1,[[1138.8,623],[1157,625.8],[1151.3,744],[1161.9,760.6],[1140,743]]);area(x,c.faixa2,[[1159.5,632],[1171.8,640.6],[1161.2,753],[1153,743]]);
  comContorno(x,'BROS',1077,500,.345,13,200,c.letra,c.contorno,esq,.34,.11,1.9);comContorno(x,'160',1150,647,.25,9.6,78,c.letra160,c.pintura,esq,.34,.1,1.6)}},
 tampa_lateral:{mat:'lateral',area:[464,594,966,850],escala:4,desenha(x,c){
  if(c.metade)area(x,c.metade,[[464,594],[540,622],[640,674],[826,846],[700,806],[600,722],[500,650]]);
  area(x,c.faixaLat,[[468,601],[509.5,622],[537,622],[631,670],[647,681.6],[748,777],[720.6,762],[645,716],[619.6,687.5],[537,645],[477,615]]);risco(x,c.riscoLat,4.5,[[474,617],[537,651],[617,693],[634,710]])}}},
'bros160-2025':{
 aba:{mat:'pintura',area:[715,318,918,514],escala:9,desenha(x,c,esq){area(x,c.letra,[[735,331],[744,328],[757,327],[764,336],[748,333]]);comContorno(x,'BROS',756,341,.318,9.4,150,c.letra,c.contorno,esq,.34,.08,2.1)}},
 cobertura_tanque:{mat:'tanque',area:[604,298,912,448],escala:7,desenha(x,c,esq){area(x,c.risco,[[755,327],[772,321],[807,324.6],[815,333.6],[850,345.6],[880,360],[909,376],[906,382],[880,370],[850,356],[820,344],[800,333],[775,329]]);comContorno(x,'160',774,327.4,.1,3.6,31,c.letra160,c.risco,esq,.34,.02,1.8)}},
 paralama_dianteiro:{mat:'pintura2',area:[840,360,1146,520],escala:5,desenha(x,c){area(x,c.contorno,[[895,374],[912,379.6],[944,391],[964,393.5],[940,398],[915,403],[895,400]]);area(x,c.risco,[[905,374],[930,381],[964,393],[944,392],[905,382]])}},
 tampa_lateral:{mat:'lateral',area:[328,362,536,488],escala:6,desenha(x,c){area(x,c.faixaLat,[[346,376],[376,386],[412,394],[448,408],[472,434],[440,420],[400,402]])}}},
'bros150-2009':{
 aba:{mat:'pintura',area:[386,150,549,284],escala:11,desenha(x,c,esq){
  colmeia(x,c.colmeia,[[479.5,169],[490,173],[508,182],[525,193],[540,206],[543.4,211.4],[541.5,214.4],[534,217.8],[524,222],[515,221],[518.4,214],[517,211],[508,204],[495,189.5],[486,179]]);
  const M=[461.2, 262.1, 0.03711, -0.02071, 0.00642, -0.07952];brosTraco(x,[[FUNDO09]],M,c.contorno,0,esq);brosTraco(x,BROS09,M,c.letra,c.contorno,esq,.9);brosTraco(x,NXR09,M,c.letra2,0,esq);brosTraco(x,KS09,M,c.letra3,0,esq)}},
 tampa_lateral:{mat:'lateral',area:[152,196,330,298],escala:9,desenha(x,c,esq){area(x,c.contorno,[[222,238],[262,258],[290,271],[309,283],[318,291],[298,291.5],[287,281],[272,269],[250,256]]);area(x,c.contorno,[[224,216],[240,222.5],[256,233],[250,234],[238,227]]);colmeia(x,c.colmeia,[[268,266],[290,272.5],[309,284],[317,290.5],[298,291],[287,281]]);brosTraco(x,BROS09,[277, 272.5, 0.01316, 0.00825, 0.03173, -0.05062],c.letra,c.contorno,esq,.6,true)}}},
'bros150-2013':{
 aba:{mat:'pintura',area:[393,172,545,300],escala:11,desenha(x,c,esq){
  area(x,c.fundo,[[434.5,189],[439,181.8],[462,185],[474,188.3],[490,195.5],[508,204],[522,211.5],[531,218.5],[540,230.3],[526,222.4],[506,212.8],[486,204.2],[469,198],[461,193.8],[449,191.6]]);
  area(x,c.faixa,[[453,178.2],[470,183.6],[485,190.6],[500,198.2],[515,206],[527,213],[534,219.5],[540.3,230.2],[529.5,221.5],[520,212.6],[508,205.6],[492,197.6],[476,190],[465,185.6]]);
  faixaLetras(x,BROS13,8,[[438,188.2],[449,190.6],[460,192.8],[471,197.4],[482,202],[493,206.3],[503.5,210.9]],[[438,182.8],[449,184.3],[460,186.1],[471,189.3],[482,193.9],[493,199.4],[503.5,204.8]],c.tinta,esq);
  faixaLetras(x,N150,4.02,[[508.5,212.6],[517.5,216.8],[526.5,221.3]],[[508.5,207.6],[517.5,212.1],[526.5,217.2]],c.tinta,esq);
  area(x,c.contorno,[[540,230],[515,226.5],[492,230],[480,239],[469,257],[471,263],[482,247],[494,237],[512,232]]);risco(x,c.friso,1.1,[[535,230.6],[512,232.6],[494,237.6],[482,247.6],[471,263]])}},
 tampa_lateral:{mat:'lateral',area:[152,196,330,298],escala:9,desenha(x,c){area(x,c.contorno,[[236,248],[262,259],[290,273],[316,288.5],[300,284],[276,275],[254,262]]);area(x,c.contorno,[[318,289.5],[296,291.5],[266,291.5],[300,289.4]]);risco(x,c.friso,.9,[[238,250.5],[256,263.5],[278,276.5],[302,286]]);area(x,c.contorno,[[224,216],[240,222.5],[256,233],[250,234],[238,227]])}}},
'bros150-2003':{
 aba:{mat:'pintura',area:[440,214,672,372],escala:8,desenha(x,c,esq){
  if(c.faixa2){ /* 2003: três faixas em ponta, BROS branco com sombra e a linha fina embaixo */
   area(x,c.faixa1,[[548,292],[563,284],[575,281.2],[585,277.5],[650.5,298.4],[640,312],[622,330],[560,320],[488,312.6],[500,308],[540,300.5]]);
   area(x,c.faixa2,[[563,288.3],[574,284.4],[592,285.2],[649,299.3],[614,299],[590,292.3]]);area(x,c.faixa2,[[494,310],[540,303.2],[550,304.2],[548,308],[560,311],[626,320.5],[619,326.4],[560,317.4]]);
   const b=[[540,300.6],[570,304.2],[600,309],[632,314.2]],t=[[540,290.6],[570,293.8],[600,298.6],[632,304]],d=(l,a,e)=>l.map(p=>[p[0]+a,p[1]+e]);
   for(const [a,e] of [[1.1,1.2],[-.7,-.7],[.8,-.6],[-.6,.8]])faixaLetras(x,BROS13,8,d(b,a,e),d(t,a,e),c.contorno,esq);faixaLetras(x,BROS13,8,b,t,c.letra,esq);
   faixaLetras(x,NXR,5.6,[[558,309.4],[592,314.4]],[[558,305.4],[592,310.4]],c.linha,esq);faixaLetras(x,KS,3.9,[[599,315.6],[622,319]],[[599,311.6],[622,315]],c.letra,esq)}
  else{ /* 2006 a 2008: BROS em cima, num fundo preto, e o raio da cor da moto embaixo */
   area(x,c.faixa1,[[511.4,239.3],[535.5,228.3],[554.6,231.0],[590.3,240.5],[615.7,247.9],[641.2,258.6],[664.8,275.0],[641.3,268.6],[615.8,260.1],[590.3,252.2],[564.8,246.6],[539.4,242.8]]);risco(x,c.friso,.7,[[511.4,239.3],[535.5,228.3],[554.6,231.0],[590.3,240.5],[615.7,247.9],[641.2,258.6],[664.8,275.0],[641.3,268.6],[615.8,260.1],[590.3,252.2],[564.8,246.6],[539.4,242.8]]);
   faixaLetras(x,BROS13,8,[[547.0,242.9],[564.8,245.6],[583.9,249.6],[605.6,255.9],[631.1,264.6]],[[547.0,235.0],[564.8,238.0],[583.9,242.1],[605.6,248.3],[631.0,256.9]],c.letra,esq);
   area(x,c.faixa1,[[592.9,267.3],[615.8,271.7],[641.3,278.0],[664.9,285.6],[657.9,295.3],[628.7,303.3],[590.0,315.5],[607.2,324.7],[539.7,321.1],[488.8,317.6],[455.7,315.0],[482.4,301.4],[510.3,294.6],[548.5,283.7],[571.3,276.0]]);area(x,c.pintura,[[455.7,313.2],[526.9,301.6],[568.9,296.2],[615.9,287.9],[553.6,284.8],[561.2,279.8],[603.2,283.0],[642.6,287.4],[642.0,289.7],[568.9,300.1],[526.9,305.9],[463.4,314.5]]);area(x,c.pintura,[[479.8,302.0],[497.6,293.2],[526.9,292.0],[568.9,296.2],[552.4,299.2],[524.3,295.8],[500.2,297.8]]);
   faixaLetras(x,N150,4.02,[[603.1,273.3],[629.9,280.7]],[[606.3,268.2],[633.7,275.6]],c.linha,esq)}}},
 tampa_lateral:{mat:'lateral',area:[180,250,434,372],escala:7,desenha(x,c,esq){if(!c.tampa)return;const b=[[346,340.5],[384,350]],t=[[346,332.5],[384,342]],d=(l,a,e)=>l.map(p=>[p[0]+a,p[1]+e]);
   for(const [a,e] of [[1.2,1.1],[-1,-1],[1.1,-.8],[-.9,1]])faixaLetras(x,N150,4.02,d(b,a,e),d(t,a,e),c.contorno,esq);faixaLetras(x,N150,4.02,b,t,c.tampa,esq)}}}
};
window.TRACO={letreiro,comContorno,area,risco};
})();
