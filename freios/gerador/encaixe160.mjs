// Encaixe da traseira da Bros 160 na moto inteira: linha da corrente mais para fora, pneu de 110 mm e pedal, interruptor e cilindro sem entrar no quadro nem na balança.
// Lugar de cada peça: fotos de estúdio e da moto real de 2016. Quanto a corrente fica para fora do meio é medido no próprio desenho: cabe entre o pneu e a balança.
import {tubo,cil,torno,placa,chapa,contorno,circulo,grade,parafuso,allen,soma,sub,uni,mix,suave} from '../../carenagens/gerador/geo.mjs';
import {G} from '../../carenagens/gerador/resto.mjs';
import {TAU,Zd,Ze,J,CZ,CT} from './comum.mjs';
import {caminho} from './relacao.mjs';
/* no pé do pneu a largura é a do aro; do meio da lateral para fora, a do pneu de 110 */
export const PNEU=r=>mix(1,55/62.4,suave(226,252,r));
const DZ=CZ+60,PARAF_CAPA=[[88,364],[286,399]],PARAF_GUIA=[[126,288],[64,276]];
/* altura da linha do meio da corrente em x: em cima (s=1) ou embaixo (s=-1) */
const cam=(()=>{const c=caminho(),l=[];for(let k=0;k<128;k+=.25)l.push(c.pt(k));return l})();
const corrente=(x,s)=>{let r=s>0?-1e9:1e9;for(const p of cam)if(Math.abs(p[0]-x)<2.4)r=s>0?Math.max(r,p[1]):Math.min(r,p[1]);return r};
const topoBalanca=x=>x<231?mix(349,376.5,(x-77)/154):mix(376.5,413,(x-231)/204);
function capa(){
  const b=contorno([[297,396,1],[292,466],[230,479],[120,484],[40,478],[-20,466],[-67,452],[-50,441],[0,437],[45,434],[68,416],[78,398],[79,378],[80,361],[88,355.5],[98,359],[112,366],[200,378],[276,392],[286,390.5],[297,393,1]],4),fu=[[272,428,10],[232,427,16],[182,425,20],[127,426,19],[86,437,11]];
  const topo=x=>{const l=[[-67,452],[-20,466],[40,478],[120,484],[230,479],[292,466]];let i=0;while(i<4&&l[i+1][0]<x)i++;const t=suave(0,1,(x-l[i][0])/(l[i+1][0]-l[i][0]))*.35+(x-l[i][0])/(l[i+1][0]-l[i][0])*.65;return mix(l[i][1],l[i+1][1],t)};
  const m=J(chapa(b,fu.map(([x,y,r])=>circulo(x,y,r,28)),-86,-83));
  for(const [x,y,r] of fu)m.junta(torno([x,y,0],Zd,[[r,-83],[r,-79],[r+1.6,-79],[r+1.6,-83]],28));
  for(const e of [0,2.4])m.junta(grade((u,v)=>{const x=mix(-66,292,u),g=v*Math.PI/2;return [x,topo(x)-9+(9-e)*Math.sin(Math.min(g*2.2,Math.PI/2)),-86+e+(28.4-e)*v**1.25]},60,16));
  return m}
function guia(){
  /* as duas paredes e o fundo passam por baixo da corrente; a parede de dentro contorna o cubo */
  const X=[150,130,110,90,70,50,30,10,-10,-28,-40],fundo=X.map(x=>[x,corrente(x,-1)-12]),n=X.length;
  const cima=[[-44,fundo[n-1][1]+10],[-34,232],[6,238]],presa=[[104,294],[126,300],[140,297],[152,280]],arco=r=>Array.from({length:7},(_,i)=>{const g=-1.35+i*.17;return [r*Math.cos(g),310+r*Math.sin(g)]});
  const fora=contorno([...fundo,...cima,...arco(74),[58,284],[76,285],...presa],4),dentro=contorno([...fundo,[-44,fundo[n-1][1]+8],[-34,fundo[n-2][1]+12],...arco(88),...presa],4);
  const m=J(placa(fora,-78+DZ,-74.5+DZ,{ch:.8}),placa(dentro,-46.6+DZ,-43.5+DZ,{ch:.8}));
  const f=(x)=>{let i=0;while(i<n-2&&X[i+1]>x)i++;return mix(fundo[i][1],fundo[i+1][1],(x-X[i])/(X[i+1]-X[i]))};
  for(const e of [0,2.2])m.junta(grade((u,v)=>{const x=mix(150,-40,u);return [x,f(x)+.6+e,mix(-77.6,-44,v)+DZ]},40,4));
  return m}
function deslizador(){
  const baixo=y=>x=>Math.min(y,corrente(x,1)-6.2),l=[[454,430],[478,432],[504,434],[540,429],[557.5,406],[549,376],[522,362],[490,355],[454,349]].map(([x,y],i)=>i<4?[x,baixo(y)(x)]:[x,y]);
  const c=contorno([...l,...[...l].reverse().map(([x,y])=>{const d=uni([x-470,(y-392)*2,0]);return [x-d[0]*4,y-d[1]*5]})],6);return placa(c,-77.4,-56,{ch:1.2})}
/* p = [nome, material, malha]. Muda a malha da peça que veio das Carenagens ou de suspensao.mjs */
export function encaixa(p){
  const id=p[0].slice(2),g6=i=>.35+i/6*TAU;
  if(id==='capa_corrente')p[2]=capa();
  if(id==='paraf_capa_corrente')p[2]=J(PARAF_CAPA.map(([x,y])=>J(torno([x,y,-86],Ze,[[8.5,-1],[8.5,1]],24),parafuso([x,y,-87],Ze,5.4,5))));
  if(id==='guia_corrente')p[2]=guia();
  if(id==='deslizador')p[2]=J(deslizador());
  if(id==='paraf_deslizador')p[2]=J(allen([466,corrente(466,1)-9.4,-77],Ze,4));
  if(id==='paraf_guia_corrente')p[2]=p[2].move(([x,y,z])=>[x,y,z+DZ]);
  /* rolete: a orelha encosta no tubo do berço e o parafuso acaba nela */
  if(id==='rolete')p[2]=p[2].move(([x,y,z])=>[x-6,y-2,z+DZ]);
  if(id==='paraf_rolete')p[2]=J(cil([496,322,-84],[496,322,-46],4,16),torno([496,322,CZ],Zd,[[4,-14],[6.4,-14],[6.4,14],[4,14]],20),placa(contorno([[487,322],[490,315],[497,313],[512,318],[514,330],[497,331],[490,329]],3),-83,-79.5,{ch:.5}),parafuso([496,322,-83],Ze,5.4,5));
  /* reservatório 5 mm mais baixo, para a tampa não encostar no silencioso */
  if(/^(tampa_|paraf_)?reservatorio_tras$/.test(id))p[2]=p[2].move(([x,y,z])=>[x,y-5,z]);
  /* a cabeça do eixo de trás encosta na balança */
  if(id==='eixo_tras')p[2]=p[2].move(([x,y,z])=>[x,y,z<-99?z+2.5:z]);
  /* cubo: a flange da coroa e as torres dos parafusos vão junto com a coroa; as porcas assentam mais para fora, longe dos raios */
  if(id==='cubo_tras')p[2]=p[2].move(([x,y,z])=>{const r=Math.hypot(x,y-310);if(r>35&&z<-49)return [x,y,-40+(z+40)*(CZ+3+40)/(-57+40)];if(r>50&&(Math.abs(z+34)<.01||Math.abs(z+31)<.01)&&[0,1,2,3,4,5].some(i=>Math.hypot(x-70*Math.cos(g6(i)),y-310-70*Math.sin(g6(i)))<11.5))return [x,y,-44.4];return [x,y,z]});
  /* balança: o braço esquerdo começa 2,4 mm mais para fora por dentro, para o rebite da corrente passar; orelhas dos parafusos da capa e da guia */
  if(id==='balanca'){p[2]=p[2].move(([x,y,z])=>z<=-73&&z>-76.6?[x,y,-75.6-(-73-z)*.3]:[x,y,z]);
    for(const [x,y] of PARAF_CAPA)p[2].junta(placa(contorno([[x-8,topoBalanca(x)-6],[x+8,topoBalanca(x)-4],[x+7.5,y+3],[x+4,y+7.5],[x-4,y+7.5],[x-7.5,y+3]],3),-82.8,-79.6,{ch:.6}));
    for(const [x,y] of PARAF_GUIA)p[2].junta(placa(contorno([[x-8,y+28],[x-7.5,y-3],[x-4,y-7],[x+4,y-7],[x+7.5,y-3],[x+8,y+28]],3),-79.9,-76.8,{ch:.6}))}
  if(id==='colar_tras_e')p[2]=p[2].move(([x,y,z])=>[x,y,z<-71?-75.4:z]);
  /* pedal: o cubo do pivô e as arruelas encostam na chapa do quadro (face em 106), sem entrar nela */
  if(id==='pedal_freio')p[2]=p[2].move(([x,y,z])=>Math.hypot(x-485.5,y-329)<19&&z<108.6?[x,y,Math.max(z,108.6)]:[x,y,z]);
  if(id==='vedador_pedal')p[2]=p[2].move(([x,y,z])=>z<104?[x,y,106.3+(z-98)*.7]:[x,y,z]);
  if(id==='interruptor_freio'){const a=[573,470,107.5],b=[568.5,420.4,110.5],d=uni(sub(b,a)),q=t=>soma(a,d,t);
    p[2]=J(torno(a,d,[[0,-34],[5,-34],[6.5,-30],[7,-12],[8.6,-10],[8.6,-6],[7.6,-4],[7.6,0],[9,1],[9,9],[7.8,10],[7.8,22]],30),torno(a,d,[[13,14],[13,20],[7,20]],6),torno(a,d,[[7.8,22],[7,24],[7.6,27],[6,29],[6.6,32],[5,35],[5.4,38],[3.6,42],[1.6,44],[0,44]],26),tubo([q(-32),[577,510,112],[576,524,121.5],[573,542,122.5],[570,560,114],[571,578,100],[578,600,86]],3.6,{lados:10}))}
  if(id==='mola_interruptor'){const a=[566.4,379,111.6],b=[548.5,361,110.6],d=uni(sub(b,a)),L=Math.hypot(...sub(b,a)),n=uni([-d[1],d[0],0]),l=[];for(let i=0;i<=216;i++){const k=i/216,g=k*18*TAU;l.push([0,1,2].map(c=>a[c]+d[c]*L*(.16+.68*k)+n[c]*4.2*Math.cos(g)+(c===2?4.2*Math.sin(g):0)))}p[2]=J(tubo([soma(a,d,-4),a,l[0]],1,{lados:6}),tubo(l,1,{lados:6,passo:60}),tubo([l.at(-1),b,soma(b,d,4)],1,{lados:6}))}
  return p}
/* pneu pronto das Carenagens: 124 mm de largura vira 110, a medida do 110/90-17 */
export function estreita(p){if(!/_tras/.test(p.id))return p;const pos=[...p.pos],nor=[...p.nor];for(let i=0;i<nor.length;i+=3){const k=PNEU(Math.hypot(pos[i],pos[i+1]-310));pos[i+2]*=k;const z=nor[i+2]/k,n=Math.hypot(nor[i],nor[i+1],z)||1;nor[i]/=n;nor[i+1]/=n;nor[i+2]=z/n}return {...p,pos,nor}}
export {CT};
