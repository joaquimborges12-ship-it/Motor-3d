// Cilindro deitado, cabeçote, tampas das válvulas, vela e corpo de injeção da Pop, vistos por fora. Substituem as caixas do modelo da área Motor.
// Medido em moto/09-motor-e-saia-2025 (lado direito) e moto/09-motor-sem-carenagem-2016 (lado esquerdo). A profundidade é estimada.
import {tubo,torno,placa,grade,contorno,parafuso,mix,lim,soma,uni,Malha,cil,circulo} from './geo.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
/* s: ao longo do cilindro a partir do virabrequim; h: para cima dele; z: para a direita da moto */
export function topoMotor([cx,cy],{inclina=9.7,frente=1}={}){
  const c=Math.cos(inclina*Math.PI/180),n=Math.sin(inclina*Math.PI/180),P=(S,h,z)=>{const s=S>144?144+(S-144)*frente:S;return [cx+s*c-h*n,cy+s*n+h*c,z]},D=(s,h,z)=>[s*c-h*n,s*n+h*c,z],L=P;
  /* seção: retângulo de cantos redondos; d é a metade para baixo, a para cima, e a esquerda, r a direita */
  const sec=(b,a,e,r,q,t)=>{const g=t*2*Math.PI,x=Math.cos(g),y=Math.sin(g),p=2/q,X=Math.sign(x)*Math.abs(x)**p,Y=Math.sign(y)*Math.abs(y)**p;return [mix(-b,a,(Y+1)/2),mix(-e,r,(X+1)/2)]};
  const corpo=(l,lados=72)=>{const an=l.flatMap(([s,b,a,e,r,q=5])=>[[s,b,a,e,r,q]]);const m=grade((u,t)=>{const k=an[Math.round(u*(an.length-1))],[h,z]=sec(...k.slice(1),1-t);return P(k[0],h,z)},an.length-1,lados);const f=(k,inv)=>{const g=grade((u,t)=>{const [h,z]=sec(...k.slice(1),1-t);return P(k[0],h*u+(1-u)*(k[2]-k[1])/2,z*u+(1-u)*(k[4]-k[3])/2)},1,lados);if(inv)g.t=g.t.map(t=>[t[0],t[2],t[1]]);return g};return J(m,f(an[0],true),f(an.at(-1)))};
  const aleta=(s,e,b,a,z0,z1,r=9)=>placa(contorno([[-z1,-b+r],[-z1,a-r],[-z1+r,a],[-z0-r,a],[-z0,a-r],[-z0,-b+r],[-z0-r,-b],[-z1+r,-b]],6),-e/2,e/2,{passo:12,ch:.7}).move(q=>P(s+q[2],q[1],-q[0]));
  const out=[],add=(...a)=>out.push(a);
  /* cilindro: miolo liso, aletas do lado direito, em cima e embaixo; do lado esquerdo o túnel da corrente é liso */
  {const m=[corpo([[66,46,46,62,42],[70,46,46,62,42],[136,46,46,62,42],[140,46,46,62,42]]),corpo([[66,48,47,65,20,7],[138,50,49,65,20,7]])];
   for(let i=0;i<9;i++)m.push(aleta(79+i*7.1,2.3,54,54,-34+i*1.2,56));
   m.push(placa([[-3,-1.4,1],[62,-1.4,1],[62,1.4,1],[-3,1.4,1]],0,8,{passo:99,ch:.5}).move(q=>P(76+q[0],2+q[1],48+q[2])));
   for(let i=0;i<4;i++)m.push(placa([[0,-1.3,1],[52,-1.3,1],[52,1.3,1],[0,1.3,1]],0,7,{passo:99,ch:.5}).move(q=>P(80+q[0],52-i*9,-64-q[2]).map((v,k)=>v)));
   add('motor_cilindro','fundido',J(...m),30)}
  /* cabeçote: corpo arredondado que cresce para a frente, com aletas curtas embaixo e em cima */
  {const m=[corpo([[140,53,55,64,50,4.5],[143,55,57,66,52,4.5],[146,55,57,66,52,4.5],[147,50,50,62,46,4.5],[168,50,54,62,46,4],[190,54,58,63,49,4],[206,54,60,64,50,4],[212,56,62,67,52,4],[218,56,62,67,52,4],[220,52,58,62,49,4]])];
   for(let i=0;i<5;i++)m.push(aleta(152+i*8.5,2.4,57,i<1?57:40,2,[55,54,53,51,49][i],8));
   /* bossa redonda da câmara, sede da vela e prisioneiros */
   m.push(torno(P(176,14,40),D(.12,.05,1).map(v=>v),[[21,0],[20,8],[16,14],[9,17],[0,18]],40),torno(P(152,8,40),D(-.05,0,1),[[15,0],[15,8],[12.5,12],[0,12]],32));
   for(const h of [44,-6])m.push(cil(P(186,h,45),P(221,h,45),7.5,20));
   /* coletor de admissão e saída do escape */
   m.push(cil(P(166,52,-2),P(160,80,-2),19,32),placa(contorno([[-30,-12],[-30,12],[-12,20],[12,20],[30,12],[30,-12],[12,-20],[-12,-20]],4),0,8,{passo:20,ch:1}).move(q=>P(160+q[1]*.98,80+q[2],-2+q[0])),cil(P(172,-46,0),P(172,-64,0),20,32));
   add('motor_cabecote','fundido',J(...m),34)}
  /* tampa da frente do cabeçote, com frisos em pé */
  {const m=[corpo([[219,49,56,62,47,3.6],[222,51,58,65,50,3.6],[227,51,58,65,50,3.6],[230,48,55,61,46,3.4],[246,46,53,57,42,3.2],[254,42,49,52,37,3],[259,33,40,43,28,2.8],[261,20,26,28,16,2.6]])];
   for(let i=0;i<7;i++){const z=-42+i*13,k=1-((z+7)/75)**2;m.push(placa(contorno([[222,-44*k],[250,-40*k],[261,-26*k],[264.5,-6],[264.5,14],[261,32*k],[250,46*k],[222,50*k]],5),-1.3,1.3,{passo:12,ch:.6}).move(q=>P(q[0],q[1],z+q[2])))}
   add('motor_tampa_cabecote','fundido',J(...m),34)}
  /* tampa redonda do comando, preta, do lado esquerdo */
  add('motor_tampa_comando','preto_fosco',torno(P(203,6,-63.5),[0,0,-1],[[25,0],[25,5.5],[23.6,7],[0,7]],48),34);
  /* as duas tampas redondas de regular as válvulas, cada uma com dois parafusos */
  {const m=[],pf=[];for(const [o,d,a] of [[P(212,55,12),uni(D(.28,1,.24)),.5],[P(224,-46,33),uni(D(.42,-.72,.62)),.2]]){m.push(torno(o,d,[[30,-14],[30,3],[31.5,3.6],[31.5,8],[30,9.4],[24,9.8],[23,11],[0,11.6]],56));
     const e=uni([d[1],-d[0],0]),f=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]];for(const g of [a,a+Math.PI])pf.push(parafuso(soma(soma(soma(o,d,9),e,25*Math.cos(g)),f,25*Math.sin(g)),d,4.6,6))}
   for(const h of [44,-6])pf.push(torno(P(221,h,45),D(1,0,0),[[9,0],[9,2],[6.6,2.2],[6.6,8],[5,11],[0,13]],6));
   for(const [h,z] of [[40,14],[40,-40],[-30,14],[-30,-40]])pf.push(torno(P(249,h*.92,z),D(1,0,0),[[8,0],[8,2],[6,2.2],[6,8],[4.4,11],[0,12.6]],6));
   pf.push(parafuso(P(112,4,-65),[0,0,-1],7,6),parafuso(P(74,50,-58),[0,1,0],5,5),...[-24,24].map(z=>parafuso(P(160,88,-2+z),D(0,1,0),5,8)),...[-22,22].map(z=>torno(P(172,-62,z),D(0,-1,0),[[7,0],[7,9],[4,10],[4,18],[0,18]],6)));
   add('motor_tampas_valvula','fundido',J(...m),34);add('motor_parafusos_cabecote','zinco',J(...pf),34);
   add('motor_arruelas_cobre','cobre',J(...[44,-6].map(h=>torno(P(220,h,45),D(1,0,0),[[10,0],[10,2.6],[0,2.6]],24))),34)}
  /* cachimbo da vela, em cotovelo, com o cabo que sobe para a bobina */
  {const a=P(150,8,51),b=P(152,8,72),f=P(168,62,72);add('motor_vela','borracha',J(cil(a,b,11.5,28),torno(b,[0,0,1],[[14,-10],[14,2],[11,6],[0,7]],28),tubo([P(152,9,68),P(157,26,72),P(162,42,72),f],s=>s<.45?9.5:s<.5?mix(9.5,11.5,(s-.45)/.05):11.5,{lados:22,passo:4}),torno(f,uni(D(.3,1,0)),[[11.5,0],[9,1.5],[6,2],[0,2]],22),tubo([P(166,56,72),P(176,88,70),P(182,120,58),P(170,150,34),P(140,166,16)],3.8,{lados:12,passo:8})),40)}
  /* corpo de borboleta e bico, pretos, e o duto até o filtro */
  add('motor_isolador','preto',J(placa(contorno([[-31,-13],[-31,13],[-12,21],[12,21],[31,13],[31,-13],[12,-21],[-12,-21]],4),0,7,{passo:20,ch:1}).move(q=>P(160+q[1],88+q[2],-2+q[0])),tubo([P(160,90,-2),P(154,108,-2),P(138,120,-2),P(110,124,-2),P(84,126,-2)],s=>mix(22,25,s),{lados:32,passo:5}),
    tubo([P(150,104,16),P(166,124,20),P(176,138,22)],s=>s<.6?9:12,{lados:20,passo:4}),torno(P(130,120,18),[0,0,1],[[22,0],[22,16],[19,19],[8,19],[8,24],[0,24]],36),torno(P(130,120,-22),[0,0,-1],[[21,0],[21,14],[18,17],[0,17]],36),...[0,1,2].map(i=>parafuso(P(130+16*Math.cos(i*2.1),120+16*Math.sin(i*2.1),36),[0,0,1],3,3))),34);
  return out;
}
