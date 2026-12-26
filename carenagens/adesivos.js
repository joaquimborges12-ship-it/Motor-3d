/* Adesivos de cada moto, desenhados nas coordenadas da foto lateral em que as peças foram medidas. Sem marca registrada da Honda.
   Cada entrada: mat = cor de fundo, area = pedaço da foto que a peça ocupa, escala = pontos por px, desenha(contexto, cor da moto, lado esquerdo?). */
(()=>{'use strict';
/* Letras largas e chanfradas, no estilo das da moto, feitas de traços; no lado esquerdo saem ao contrário para continuar legíveis */
const LETRAS={T:[[-.16,0,1.16,0],[.5,0,.5,1.12]],I:[[.5,-.12,.5,1.12]],A:[[-.02,1.12,.44,0,.72,0,.98,1.12],[.2,.72,.9,.72]],N:[[0,1.12,0,0,.2,0,.8,1,1,1,1,-.12]],C:[[1.08,0,.2,0,0,.2,0,.8,.2,1,1.08,1]],G:[[1.08,0,.2,0,0,.2,0,.8,.2,1,1,1,1,.52,.5,.52]],2:[[-.1,0,.84,0,1,.16,1,.36,.84,.5,.16,.5,0,.64,0,1,1.05,1]],5:[[1.08,0,0,0,0,.42,.84,.42,1,.58,1,.84,.84,1,-.1,1]],1:[[.1,0,.62,0,.62,1.06]],6:[[1,0,.2,0,0,.2,0,.8,.2,1,.8,1,1,.8,1,.62,.86,.47,.1,.47]],0:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],B:[[-.12,0,.84,0,1,.16,1,.36,.86,.49,1,.64,1,.84,.84,1,0,1],[0,.36,0,1],[.05,.49,.88,.49]],R:[[-.12,0,.84,0,1,.16,1,.42,.84,.56,.05,.56],[0,.36,0,1.13],[.5,.56,1.02,1.13]],O:[[.2,0,.8,0,1,.2,1,.8,.8,1,.2,1,0,.8,0,.2,.2,0,.4,0]],E:[[1.1,0,0,0,0,1,1.05,1],[0,.49,.9,.49]],K:[[0,-.12,0,1.12],[1,-.1,.62,.42,.1,.5],[.55,.45,1.02,1.12]],M:[[0,1.12,0,0,.14,0,.5,.62,.86,0,1,0,1,1.12]],H:[[0,-.12,0,1.12],[1,-.12,1,1.12],[0,.5,1,.5]],V:[[-.02,-.12,.42,1,.62,1,1.05,-.12]],Y:[[0,-.12,0,.36,.16,.5,1,.5],[1,-.12,1,.8,.8,1,-.05,1]],S:[[1.1,0,.16,0,0,.14,0,.34,.14,.47,.86,.47,1,.62,1,.84,.84,1,-.12,1]]};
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
const ZERO160=[[66,12.6],[96,12.6],[101,10.4],[101,2.4],[96,0],[68,0],[63,2.2],[63,10.6]];
function numero160(x,u,v,ang,larg,cor,esq,redondo){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}x.fillStyle=cor;x.beginPath();
  for(const n of N160){const l=redondo&&n===N160[3]?ZERO160:n;l.forEach(([a,h],i)=>x[i?'lineTo':'moveTo'](a*larg/114+h*.95,-h));x.closePath()}x.fill('evenodd');x.restore()}
/* O nome da Titan em letras cheias, largas e bem deitadas. Altura 1, antes de deitar; o contorno é opcional */
const TITAN=[[0,[[0,1],[2,1],[2,.75],[1.27,.75],[1.27,0],[.7,0],[.7,.75],[0,.75]]],[2.12,[[0,1],[.57,1],[.57,0],[0,0]]],[2.8,[[0,1],[2,1],[2,.75],[1.27,.75],[1.27,0],[.7,0],[.7,.75],[0,.75]]],
  [4.62,[[0,0],[.86,1],[2,1],[2,0],[1.45,0],[1.45,.25],[.84,.25],[.62,0]],[[1.04,.48],[1.45,.48],[1.45,.75],[1.27,.75]]],[6.74,[[0,0],[0,1],[.68,1],[1.5,.4],[1.5,1],[2.06,1],[2.06,0],[1.4,0],[.56,.62],[.56,0]]]];
function nomeTitan(x,u,v,ang,alt,larg,cor,esq,deita=.86,fora,borda=0){x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}const k=larg/8.8;x.beginPath();
  for(const [d,...f] of TITAN)for(const l of f){l.forEach(([a,h],i)=>x[i?'lineTo':'moveTo']((a+d)*k+h*alt*deita,-h*alt));x.closePath()}
  if(fora){x.strokeStyle=fora;x.lineWidth=borda*2;x.lineJoin='miter';x.miterLimit=3;x.stroke()}x.fillStyle=cor;x.fill('evenodd');x.restore()}
/* O nome da Fan no mesmo estilo, e o desenho das duas de 2025: as letras deitam para trás da moto nos dois lados */
const FAN=[[0,[[0,0],[0,1],[2.3,1],[2.3,.74],[.66,.74],[.66,.61],[1.95,.61],[1.95,.36],[.66,.36],[.66,0]]],[2.0,[[0,0],[1,1],[2.35,1],[2.35,0],[1.72,0],[1.72,.25],[1.02,.25],[.76,0]],[[1.25,.48],[1.72,.48],[1.72,.75],[1.5,.75]]],[4.6,[[0,0],[0,1],[.76,1],[1.7,.4],[1.7,1],[2.35,1],[2.35,0],[1.6,0],[.64,.62],[.64,0]]]];
function nome25(x,T,total,u,v,ang,alt,larg,cor,esq,deita){x.save();x.translate(u,v);x.rotate(ang);const d0=esq?deita:-deita;if(esq){x.translate(larg,0);x.scale(-1,1)}const k=larg/total;x.fillStyle=cor;x.beginPath();
  for(const [d,...f] of T)for(const l of f){l.forEach(([a,h],i)=>x[i?'lineTo':'moveTo']((a+d)*k+h*alt*d0,-h*alt));x.closePath()}x.fill('evenodd');x.restore()}
const cg160=(x,u,v,ang,alt,larg,cor,esq)=>{x.save();x.translate(u,v);x.rotate(ang);if(esq){x.translate(larg,0);x.scale(-1,1)}letreiro(x,'CG',0,0,0,alt,larg*.4,cor,false,.36,.1,.82);letreiro(x,'160',larg*.48,0,0,alt,larg*.52,cor,false,.36,.1,.8);x.restore()};
/* Selo do freio combinado: letra pequena e deitada; nas motos claras vem dentro de uma tarja preta */
function seloFreio(x,u,v,ang,cor,fundo,esq){x.save();x.translate(u,v);x.rotate(ang);area(x,fundo,[[-5,-3],[3,-9.5],[75,-9.5],[80,-6],[72,2.6],[0,2.6]]);if(esq){x.translate(75,0);x.scale(-1,1)}x.fillStyle=cor;x.font='italic 900 9.2px Arial,Helvetica,sans-serif';x.textBaseline='alphabetic';const t='Combi Brake',l=x.measureText(t).width;x.translate(5,-.6);x.scale(64/l,1);x.fillText(t,0,0);x.restore()}
/* Titan 160 de 2016 a 2021. Cada cor tem o desenho do seu ano (c.ano): a = 2016 e 2017, b = 2018, c = 2019 e 2020, d = 25 anos e Titan S */
const plano=l=>l.map(([a,b])=>[a,1100-b]),fio=(x,cor,l,p)=>{if(!cor)return;x.strokeStyle=cor;x.lineWidth=l;x.lineJoin='miter';x.miterLimit=8;x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.stroke()};
const recorta=(x,p,fn)=>{x.save();x.beginPath();p.forEach((q,i)=>x[i?'lineTo':'moveTo'](...q));x.closePath();x.clip();fn();x.restore()};
const grad=(x,a,b,...cs)=>{const g=x.createLinearGradient(...a,...b);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g};
/* Selo do CG: contorno de seis cantos com as letras dentro */
const selo=(x,u,v,ang,l,cor,esq,fundo)=>{x.save();x.translate(u,v);x.rotate(ang);const p=[[l*.1,0],[l*.02,-l*.13],[l*.14,-l*.27],[l*.92,-l*.27],[l*.99,-l*.14],[l*.87,0]];area(x,fundo,p);fio(x,cor,l*.04,[...p,p[0],p[1]]);letreiro(x,'CG',l*.2,-l*.06,0,l*.15,l*.68,cor,esq,.34,.5,.8);x.restore()};
/* Tanque: v = 500 no meio de cima. `lados` desenha a mesma coisa dos dois lados; `noMeio` dá o v de um ponto a z mm do meio */
const lados=(x,fn)=>{fn(false);x.save();x.transform(1,0,0,-1,0,1000);fn(true);x.restore()};
const TOPO=[[480,850],[500,868],[540,899],[580,919],[620,935],[660,952],[700,966],[740,972],[780,966],[820,955],[860,934],[900,900],[950,860]],altura=u=>{for(let i=1;i<TOPO.length;i++)if(u<=TOPO[i][0]){const [a,b]=TOPO[i-1],[c,d]=TOPO[i];return b+(d-b)*(u-a)/(c-a)}return 860},noMeio=(u,z)=>[u,500+200*Math.atan2(z,altura(u)-720)];
const tira=(x,cor,za,zb,u0,u1)=>{const n=16,a=[],b=[];for(let i=0;i<=n;i++){const u=u0+(u1-u0)*i/n;a.push(noMeio(u,za));b.push(noMeio(u,zb))}area(x,cor,[...a,...b.reverse()])};
const LINHA_C=[[[230,403],[350,421],[446,440],[458,438],[550,398],[646,357],[722,373],[830,398]],[[244,413],[436,458],[470,452],[650,378],[830,410]],[[251,421],[424,469],[478,461],[650,398],[830,432]],[[254,426],[432,475],[484,467],[650,404],[830,438]]];
/* Faixas do tanque de 2016 e 2017, marcadas na foto lateral e levadas para a chapa: sombra, faixa de fora, faixa de dentro e o friso */
const FAIXAS_A=[[[507,604],[534,635],[549,656],[565,674],[584,695],[604,711],[624,725],[644,738],[664,751],[684,765],[664,764],[644,762],[626,750],[609,737],[591,723],[574,707],[557,689],[540,664],[523,634]],[[525,596],[546,617],[566,639],[586,655],[607,668],[626,680],[645,690],[665,699],[685,707],[704,715],[724,723],[744,731],[766,741],[788,750],[810,761],[832,771],[855,783],[878,795],[847,816],[826,809],[805,803],[785,797],[760,789],[735,780],[710,772],[692,757],[674,743],[655,731],[636,719],[617,707],[598,693],[579,675],[561,652],[543,624]],[[594,677],[615,689],[636,699],[658,707],[679,715],[701,722],[722,729],[744,737],[765,746],[786,756],[807,765],[828,776],[849,787],[871,799],[852,817],[828,811],[805,802],[782,794],[760,786],[737,778],[719,765],[702,752],[684,741],[666,729],[648,718],[630,706],[612,693]],[[701,717],[723,721],[744,724],[763,731],[782,738],[759,735],[737,731],[719,724]]];
/* Nome com contorno, em letra larga */
const nome=(x,txt,u,v,ang,alt,larg,cor,fora,esq,junto=.93)=>{for(const [k,g] of [[fora,.62],[cor,.42]])letreiro(x,txt,u,v,ang,alt,larg,k,esq,g,.5,junto)};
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
'cg160-titan-2016':{
 tanque:{mat:'tanque',area:[430,130,1010,870],escala:3.4,desenha(x,c){
  if(c.ano==='a')lados(x,()=>FAIXAS_A.forEach((p,i)=>area(x,c.tq[i],p)));
  if(c.ano==='b')lados(x,()=>{const p=[[500,586],[726,717],[850,757],[822,784],[700,752],[637,765],[466,872],[430,850],[621,737],[626,705]];recorta(x,p,()=>{area(x,c.tq[0],[[430,560],[709,700],[690,752],[600,870],[430,880]]);for(let i=0;i<8;i++){const u=714+i*17.5,v=719+i*5.2;fio(x,c.tq[0],9-i*.7,[[u+4,v-12],[u-26,v+42]])}});fio(x,c.tq[1],5.5,[[498,585],[726,717],[850,757]]);fio(x,c.tq[1],9,[[506,592],[627,704],[622,738],[430,846]])});
  if(c.ano==='c'){for(const s of [1,-1]){const afina=(z,a,b)=>{const l=[];for(let i=0;i<=12;i++){const u=a+(b-a)*i/12;l.push(noMeio(u,z*s*(.62+.38*Math.min(1,(u-520)/200))))}return l};area(x,c.meio[0],[noMeio(494,0),...afina(38,511,770),noMeio(770,0)]);area(x,c.meio[1],[...afina(43,511,752),...afina(51,516,752).reverse()])}
   x.save();x.transform(0,1,-1,0,690,500);letreiro(x,'CG',-24,0,0,15,50,c.meio[2],false,.26,.42,.72);letreiro(x,'160',-14,15,0,8,34,c.meio[3],false,.34,.42,.72);x.restore()}
  if(c.ano==='d'){for(const s of [1,-1])tira(x,c.meio[0],0,(c.s?92:66)*s,470,1000);
   /* na frente o preto se abre até a aba */
   lados(x,esq=>{area(x,c.meio[0],[noMeio(585,c.s?90:64),noMeio(612,c.s?92:76),[640,591],[700,608],[793,630],[880,692],[1000,750],[1000,500],[585,500]]);area(x,c.tq[0],[[470,652],[492,660],[666,720],[785,757],[850,787],[833,800],[787,790],[657,760],[587,747],[494,697],[470,690]]);area(x,c.tq[1],[[430,715],[484,718],[590,768],[646,767],[660,900],[430,900]]);
    recorta(x,[[430,715],[484,718],[590,768],[646,767],[660,900],[430,900]],()=>{x.transform(1,0,0,1.21,0,354.5);nomeTitan(x,441,349,.241,35,389,c.letra,esq)});
    if(c.texto)for(const [t,d,a,l,g] of [['25',0,13,34,.26],['TH',37,5,14,.24],['ANNIVERSARY',56,10,186,.2]]){const k=esq?242-d-l:d;letreiro(x,t,503+k*.946,655+k*.326,.33,a,l,c.texto,esq,g,.42,.76)}})}}},
 aba:{mat:'pintura',area:[640,170,1110,560],escala:4,desenha(x,c,esq){const a=c.aba;
  if(c.ano==='a'){area(x,a[0],[[859,399],[893,402],[1012,428],[989,434],[930,552],[904,541]]);area(x,a[1],[[866,405],[898,408],[1000,430],[902,419],[912,540],[905,536]]);area(x,grad(x,[920,420],[958,510],a[2],a[3]),[[900,419],[986,430],[928,545],[914,540]]);
   recorta(x,[[900,419],[986,430],[928,545],[914,540]],()=>{for(let i=0;i<20;i++)fio(x,a[4],1.5,[[904+i*4.6,414],[914+i*1.2,548]])});area(x,a[5],[[884,389],[914,385],[1014,425],[955,411]]);area(x,a[1],[[897,389],[916,389],[985,414],[952,407]]);x.save();x.translate(903,435);x.rotate(.17);x.scale(1,.86);for(const k of [[-1,0],[1,0],[0,-1],[0,1]])numero160(x,k[0],k[1],0,64,a[6],esq,1);numero160(x,0,0,0,64,c.letra160,esq,1);x.restore()}
  if(c.ano==='b'){area(x,grad(x,[900,430],[945,540],a[2],a[3]),[[866,408],[974,431],[925,549],[905,540]]);recorta(x,[[872,392],[886,380],[1040,414],[991,424]],()=>{for(let i=0;i<8;i++)fio(x,a[1],8-i*.7,[[894+i*18,376],[856+i*18,424]])});fio(x,a[0],3,[[886,380],[1036,414]]);numero160(x,868,1100-676,.19,104,c.letra160,esq,1)}
  if(c.ano==='c'){recorta(x,[[840,394],[862,398],[980,427],[926,554],[904,541]],()=>{area(x,a[3],[[840,390],[990,424],[990,560],[840,560]]);area(x,a[0],[[840,392],[990,427],[990,470],[840,438]]);area(x,a[1],[[840,404],[990,438],[990,461],[840,428]])});letreiro(x,'160',893,431,.2,13,80,c.letra160,esq,.34,.42,.8)}
  if(c.ano==='d')area(x,a[3],[[640,165],[700,180],[750,192],[800,204],[850,226],[900,251],[950,271],[985,288],[985,300],[929,277],[878,255],[822,230],[775,216],[734,206],[700,194],[662,176]]);
  if(c.ano==='d'){area(x,a[0],[[872,387],[958,404],[1018,425],[970,421]]);area(x,a[3],[[862,404],[902,408],[998,432],[926,546],[908,540]]);if(c.s){letreiro(x,'S',884,452,.14,30,92,a[0],esq,.38,.42,.95);numero160(x,886,469,.14,80,c.letra160,esq,1)}else numero160(x,858,437,.15,112,c.letra160,esq,1)}}},
 tampa_lateral:{mat:'lateral',area:[225,340,835,675],escala:4,desenha(x,c,esq){const t=c.tampa;
  if(c.ano==='a'){const p=[[268,439],[329,447],[494,499],[482,542],[333,481],[276,458]];area(x,esq?grad(x,[480,520],[340,470],t[0],t[1]):grad(x,[290,450],[430,500],t[0],t[1]),p);area(x,t[2],[[275,460],[333,484],[479,549],[476,562],[319,491]]);selo(x,esq?424:277,esq?506:453,esq?.28:.2,54,c.letra,esq);nomeTitan(x,esq?284:338,esq?463:482,.283,11,140,t[4]||c.letra,esq,.62,t[3],1.3)}
  if(c.ano==='b'){area(x,t[0],[[262,414],[352,422],[366,432],[332,424]]);area(x,t[1],[[352,421],[388,428],[380,437],[366,433]]);selo(x,esq?420:254,esq?494:437,.25,54,c.letra,esq);nomeTitan(x,esq?262:320,esq?446:466,.28,12,146,c.letra,esq,.62,t[2],1.2)}
  if(c.ano==='c'){for(let i=0;i<3;i++)area(x,t[i],[...LINHA_C[i],...[...LINHA_C[i+1]].reverse()]);nomeTitan(x,283,463,.262,14,190,c.letra,esq,.62,t[3],1.4);selo(x,448,485,.25,42,t[4],esq)}
  if(c.ano==='d'){area(x,t[0],[[232,399],[363,440],[498,502],[366,452],[243,411]]);area(x,t[1],[[243,410],[366,451],[498,502],[368,464],[247,418]]);nomeTitan(x,441,349,.241,35,389,c.letra,esq);selo(x,416,512,.24,60,c.letra,esq)}}},
 /* Combi Brake na orelha do para-lama; nas edições d, com o fundo preto e o friso */
 paralama_dianteiro:{mat:'pintura2',area:[960,120,1520,880],escala:3.4,desenha(x,c){lados(x,esq=>{if(c.ano==='d'){area(x,c.aba[3],[[1219,645],[1252,651],[1299,659],[1284,677],[1258,702],[1234,740],[1224,734],[1197,672],[1200,663],[1214,657]]);area(x,c.aba[0],[[1217,631],[1249,636],[1281,644],[1308,651],[1301,656],[1262,648],[1220,640]])}
seloFreio(x,1218,657.5,.165,c.cb,c.cf,esq)})}},
 rabeta:{mat:'rabeta',area:[-150,300,390,560],escala:3,desenha(x,c){const r=c.rab;if(!r)return;
  area(x,r[0],[[-140,317],[-70,342],[66,360],[164,383],[166,394],[48,375],[-75,358],[-140,335]]);area(x,r[1],[[-140,322],[-72,346],[64,364],[165,387],[165,391],[50,371],[-73,354],[-140,330]])}}},
/* Nas CG as coordenadas são em mm: u = x da moto, v = 1100 - altura */
'cg160-titan-2025':{
 /* pontos marcados nas fotos da laranja e da edição especial e levados para a chapa */
 tampa_lateral:{mat:'lateral',area:[230,395,570,590],escala:7,desenha(x,c,esq){const t=c.tampa;
  if(t.fan){nome25(x,FAN,6.95,316,452,.272,16,190,t.letra,esq,.75);cg160(x,esq?384:380,esq?492:490,.272,7.4,82,t.cg,esq);return}
  area(x,t.fundo,[[273,426],[525,496],[468,510],[341,475],[301,454]]);area(x,t.faixa,[[301,454],[345,464],[470,498.5],[482,484],[525,496],[468,510],[341,475]]);
  nome25(x,TITAN,8.8,319,459,.268,14.5,196,t.letra,esq,.8);cg160(x,esq?400:398,esq?489:488.5,.272,6.2,74,t.cg,esq)}},
 aba:{mat:'pintura',area:[680,185,1125,460],escala:4,desenha(x,c){const a=c.aba;if(!a)return;
  if(a.sombra)area(x,grad(x,[800,390],[960,300],a.sombra,c.pintura),[[680,340],[815,318],[888,392],[1108,446],[1090,400],[930,330],[826,316]]);
  area(x,a.rabo,[[722,346],[806,326],[822,329],[871,383],[735,351]]);
  area(x,a.faixa,[[826,317],[882,342],[890,349],[905,371],[914,380],[1098,441],[1106,445],[1060,436],[882,390]]);
  area(x,typeof a.ponta==='string'?a.ponta:a.ponta&&grad(x,[900,360],[1060,420],...a.ponta),[[890,347],[1000,392],[1106,438],[1106,445],[1098,441],[914,380],[905,371]]);
  if(a.bronze){area(x,a.bronze,[[840,183],[995,266],[1008,292],[988,300],[1080,414],[1096,432],[1068,424],[944,268],[890,238]]);fio(x,'#141416',7,[[874,244],[934,274],[1052,414]]);fio(x,a.friso,3.6,[[872,247],[930,276],[1048,415]]);area(x,a.bronze,[[708,366],[840,389],[868,395],[846,396]]);fio(x,a.friso,3.4,[[716,356],[834,382]])}}},
 capa_tanque:{mat:'tanque',area:[350,520,960,940],escala:3.2,desenha(x,c,esq){const t=c.capa;if(!t)return;
  if(t.topo)area(x,t.topo,[[738,641],[772,648],[868,700],[862,712],[806,680]]);
  if(t.bronze){area(x,'#1b1a1a',[[360,866],[468,863],[560,822],[678,768],[716,770],[716,778],[678,780],[562,834],[470,876],[360,880]]);area(x,t.bronze,[[360,879],[470,877],[562,835],[680,781],[716,779],[690,796],[620,830],[556,862],[540,880],[531,909],[500,909],[448,900],[364,890]]);fio(x,t.friso,4.2,[[362,871],[468,869],[560,829],[678,774],[716,775]]);
   /* a tira de cima: preta, branca e bronze, fina atrás e larga na frente */
   area(x,'#1b1a1a',[[548,584],[650,578],[764,606],[826,634],[868,676],[862,694],[817,667],[760,630],[652,601]]);
   area(x,t.bronze,[[552,588],[652,603],[760,632],[817,669],[862,700],[852,722],[806,690],[748,656],[650,622]]);fio(x,t.friso,5,[[552,588],[652,602],[760,632],[817,669],[862,700]]);
   letreiro(x,'50',778,712,.35,15,34,'rgba(20,8,8,.42)',esq,.26,.1,.8)}}},
 paralama_dianteiro:{mat:'pintura2',area:[1130,120,1520,880],escala:3,desenha(x,c){const p=c.para;if(!p)return;
  lados(x,esq=>{x.save();x.translate(1211,668);x.scale(1,1.46);letreiro(x,'ABS',0,0,1.045,10,46,p.abs,esq,.27,.35,.76);x.restore()});
  if(p.bronze){const T=(cor,a,b)=>area(x,cor,[[1190,500-a],[1392,500-b],[1398,500-b*.6],[1398,500+b*.6],[1392,500+b],[1190,500+a]]);T(p.friso,34,14);T('#1b1a1a',28,10.5);T(p.bronze,23.5,7.6);
   area(x,p.friso,[[1226,484],[1236,476],[1266,476],[1276,484],[1276,516],[1266,524],[1236,524],[1226,516]]);area(x,'#a00f18',[[1228,485],[1237,478],[1265,478],[1274,485],[1274,515],[1265,522],[1237,522],[1228,515]]);x.save();x.translate(1246,500);x.rotate(-Math.PI/2);letreiro(x,'50',-14,7,0,13,28,'#c9c4bd',false,.24,.1,.8);x.restore()}}}},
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
window.ADESIVOS['cg160-fan-2025']=window.ADESIVOS['cg160-titan-2025'];
window.TRACO={letreiro,comContorno,area,risco};
})();
