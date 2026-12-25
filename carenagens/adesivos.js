/* Adesivos de cada moto, desenhados nas coordenadas da foto lateral em que as peças foram medidas. Sem marca registrada da Honda.
   Cada entrada: mat = cor de fundo, area = pedaço da foto que a peça ocupa, escala = pontos por px, desenha(contexto, cor da moto, lado esquerdo?). */
(()=>{'use strict';
/* Letras largas e chanfradas, no estilo das da moto, feitas de traços; no lado esquerdo saem ao contrário para continuar legíveis */
const LETRAS={2:[[-.1,0,.84,0,1,.16,1,.36,.84,.5,.16,.5,0,.64,0,1,1.05,1]],5:[[1.08,0,0,0,0,.42,.84,.42,1,.58,1,.84,.84,1,-.1,1]],1:[[.1,0,.62,0,.62,1.06]],6:[[1,0,.2,0,0,.2,0,.8,.2,1,.8,1,1,.8,1,.62,.86,.47,.1,.47]],0:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],B:[[-.12,0,.84,0,1,.16,1,.36,.86,.49,1,.64,1,.84,.84,1,0,1],[0,.36,0,1],[.05,.49,.88,.49]],R:[[-.12,0,.84,0,1,.16,1,.42,.84,.56,.05,.56],[0,.36,0,1.13],[.5,.56,1.02,1.13]],O:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],S:[[1.1,0,.16,0,0,.14,0,.34,.14,.47,.86,.47,1,.62,1,.84,.84,1,-.12,1]]};
function letreiro(x,txt,u,v,ang,alt,larg,cor,esq,gr=.24,inclina=.42){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.transform(1,0,esq?inclina:-inclina,1,0,0);x.strokeStyle=cor;x.lineWidth=alt*gr;x.lineJoin='miter';x.miterLimit=6;const n=txt.length,p=larg/n,l=p*.7;
  [...txt].forEach((c,i)=>{for(const t of LETRAS[c]){x.beginPath();for(let k=0;k<t.length;k+=2)x[k?'lineTo':'moveTo'](i*p+t[k]*l,(t[k+1]-1)*alt);x.stroke()}});x.restore()}
/* Mesma letra, com a borda contada à parte para as duas passadas caírem no mesmo lugar */
function letreiroG(x,txt,u,v,ang,alt,larg,cor,esq,gr,borda,g,inc=.42){x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.transform(1,0,esq?inc:-inc,1,0,0);x.scale(g,1);x.strokeStyle=cor;x.lineWidth=alt*(gr+borda);x.lineJoin='miter';x.miterLimit=6;const n=txt.length,p=larg/g/n,l=p-alt*gr*1.25;
  [...txt].forEach((c,i)=>{for(const t of LETRAS[c]){x.beginPath();for(let k=0;k<t.length;k+=2)x[k?'lineTo':'moveTo'](i*p+t[k]*l,(t[k+1]-1)*alt);x.stroke()}})}
/* Letra com contorno: primeiro a cor de fora, mais grossa */
const comContorno=(x,txt,u,v,ang,alt,larg,cor,fora,esq,gr=.3,borda=.1,gordo=1.7,inc)=>{const g=gordo;for(const [c,b] of [[fora,borda*2],[cor,0]]){x.save();letreiroG(x,txt,u,v,ang,alt,larg,c,esq,gr,b,g,inc);x.restore()}};
const area=(x,cor,p)=>{if(!cor)return;x.fillStyle=cor;x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.fill()};
const risco=(x,cor,larg,p)=>{if(!cor)return;x.strokeStyle=cor;x.lineWidth=larg;x.lineJoin='round';x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()};
window.ADESIVOS={
'bros160-2015':{
 aba:{mat:'pintura',area:[508,190,716,282],desenha(x,c){if(c.risco)area(x,'#ec640c',[[560,238],[715,277],[715,270],[585,234]])}},
 tampa_lateral:{mat:'lateral',area:[236,254,522,406],desenha(x,c,esq){
  if(c.risco){x.strokeStyle=c.risco;for(const [d,l] of [[0,5],[8,2.4]]){x.lineWidth=l;x.beginPath();x.moveTo(362,311+d);x.quadraticCurveTo(392,322+d,425,319+d);x.lineTo(520,300+d);x.stroke()}}
  const pr=x.createLinearGradient(280,290,345,330);if(c.risco){pr.addColorStop(0,c.letra);pr.addColorStop(1,c.letra)}else{pr.addColorStop(0,'#f4f5f6');pr.addColorStop(.45,'#c9cccf');pr.addColorStop(1,'#6d7174')}
  letreiro(x,'160',272,286,.5,14.5,92,pr,esq,.37);letreiro(x,'BROS',324,327.5,.48,6.6,62,c.letra,esq,.38)}}},
'bros160-2022':{
 aba:{mat:'pintura',area:[954,460,1350,818],escala:5,desenha(x,c,esq){
  area(x,c.faixa1,[[1128.6,594.8],[1170,571.3],[1300.6,620],[1285,626.6],[1192.6,591],[1163.4,609.5]]);area(x,c.faixa2,[[1163.4,609.5],[1192.6,591],[1285,626.6],[1277,629.5],[1204.8,603.5],[1184,611],[1178.6,619],[1173.4,638],[1164,636]]);
  area(x,c.faixa1,[[1138.8,623],[1157,625.8],[1151.3,744],[1161.9,760.6],[1140,743]]);area(x,c.faixa2,[[1159.5,632],[1171.8,640.6],[1161.2,753],[1153,743]]);
  comContorno(x,'BROS',1077,500,.345,13,200,c.letra,c.contorno,esq,.34,.11,1.9);comContorno(x,'160',1150,647,.25,9.6,78,c.letra160,c.pintura,esq,.34,.1,1.6)}},
 tampa_lateral:{mat:'lateral',area:[464,594,966,850],escala:4,desenha(x,c){
  if(c.metade)area(x,c.metade,[[464,594],[540,622],[640,674],[826,846],[700,806],[600,722],[500,650]]);
  area(x,c.faixaLat,[[468,601],[509.5,622],[537,622],[631,670],[647,681.6],[748,777],[720.6,762],[645,716],[619.6,687.5],[537,645],[477,615]]);risco(x,c.riscoLat,4.5,[[474,617],[537,651],[617,693],[634,710]])}}}
};
window.TRACO={letreiro,comContorno,area,risco};
})();
