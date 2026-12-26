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
  colmeia(x,c.colmeia,[[487,172],[500,179],[515,189.5],[532,199.5],[543,211],[542,214],[536,217],[524,223],[516,222],[519,215],[517,211],[510.5,208.5],[506,201],[498,186]]);
  area(x,c.contorno,[[461,262],[463,255],[481,243.5],[500,232],[517,222],[538,215.5],[541,216],[520,227.4],[500,239],[480,250]]);
  comContorno(x,'BROS',468,257,-.535,6.4,62,c.letra,c.contorno,esq,.34,.1,1.7,-.5)}},
 tampa_lateral:{mat:'lateral',area:[152,196,330,298],escala:9,desenha(x,c,esq){area(x,c.contorno,[[222,238],[262,258],[290,271],[309,283],[318,291],[298,291.5],[287,281],[272,269],[250,256]]);area(x,c.contorno,[[224,216],[240,222.5],[256,233],[250,234],[238,227]]);colmeia(x,c.colmeia,[[268,266],[290,272.5],[309,284],[317,290.5],[298,291],[287,281]]);comContorno(x,'BROS',277,272.5,.56,3.3,27,c.letra,c.contorno,esq,.34,.1,1.6)}}},
'bros150-2013':{
 aba:{mat:'pintura',area:[393,172,545,300],escala:11,desenha(x,c,esq){
  area(x,c.contorno,[[434,181],[446,179],[453,178],[470,186.5],[500,202],[525,215],[538,227.5],[537,229.5],[520,220],[495,208],[470,197],[452,190],[437,185.5]]);
  comContorno(x,'BROS',447,189.2,.4,6,54,c.letra,c.contorno,esq,.34,.08,1.8);comContorno(x,'150',502,210.8,.45,4.2,23,c.letra,c.contorno,esq,.34,.06,1.6);
  area(x,c.contorno,[[540,230],[515,226.5],[492,230],[480,239],[469,257],[471,263],[482,247],[494,237],[512,232]]);risco(x,c.friso,1.1,[[535,230.6],[512,232.6],[494,237.6],[482,247.6],[471,263]])}},
 tampa_lateral:{mat:'lateral',area:[152,196,330,298],escala:9,desenha(x,c){area(x,c.contorno,[[236,248],[262,259],[290,273],[316,288.5],[300,284],[276,275],[254,262]]);area(x,c.contorno,[[318,289.5],[296,291.5],[266,291.5],[300,289.4]]);risco(x,c.friso,.9,[[238,250.5],[256,263.5],[278,276.5],[302,286]]);area(x,c.contorno,[[224,216],[240,222.5],[256,233],[250,234],[238,227]])}}},
'bros150-2003':{
 aba:{mat:'pintura',area:[440,214,672,372],escala:8,desenha(x,c,esq){
  if(c.faixa2){area(x,c.faixa1,[[585,277],[650,299],[628,322],[617,336],[560,318],[498,309],[545,302],[540,296],[556,285]]);area(x,c.faixa2,[[560,283],[584,280],[640,299],[600,297],[575,289]]);area(x,c.faixa2,[[505,308.5],[556,303],[560,313],[624,322],[616,333],[566,316]]);
   comContorno(x,'BROS',545,303,.1,9.5,88,c.letra,c.contorno,esq,.34,.12,1.8)}
  else{area(x,c.faixa1,[[540,226],[565,228],[600,240],[640,260],[662,280],[640,276],[600,262],[560,248],[535,240]]);comContorno(x,'BROS',556,241,.37,8.5,74,c.letra,c.contorno,esq,.34,.05,1.8);
   area(x,c.faixa1,[[560,284],[600,284],[655,292],[600,292]]);area(x,c.faixa1,[[505,299],[570,297],[640,304],[570,303]]);area(x,c.faixa1,[[470,312],[560,309],[632,315],[560,315]])}}}}
};
window.TRACO={letreiro,comContorno,area,risco};
})();
