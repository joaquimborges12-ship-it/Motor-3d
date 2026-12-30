// Tampas de trás da Pop 110i, em mm: os dois lados (80110 e 80120), com o alojamento da seta, e a tampa do meio (80115).
// Pontos medidos ao mesmo tempo em três fotos da peça solta e em cinco da moto, com as câmeras achadas junto.
import {Malha,placa,torno,mix} from './geo.mjs';
import {casco} from './casco.mjs';
const J=(...l)=>l.flat().reduce((m,x)=>m.junta(x),new Malha());
const pts=s=>Object.fromEntries(s.trim().split(/\s+/).map(t=>{const [n,q]=t.split(':');return [n,q.split(',').map(Number)]}));
/* a: beira de cima, no banco; k: quina de cima; v e g: dobras suaves do lado; b: beira da lanterna; n: recorte da alça;
   q: raiz do alojamento da seta; z e y: aba que vira para trás embaixo da lanterna; c: beira de baixo; r: quina da frente, atrás da lateral */
const P=pts(`a0:-284.5,778.3,58.6 e0:-284,767,58.6 a1:-214,778,68 a2:-184,769,72 a3:-112,748,84 a4:-45,728,97 k0:-286,773,71 k1:-238,771,81 k2:-181,756,87 k3:-120,739,95
 n1:-46,715,107 n2:-45,705,111 n3:-44,699,113 n4:-21,698,114 n5:-14,705,111 a5:-9,716,103 a6:34,708,104 a7:80,699,103 a8:127,686,103 a9:211,667,104
 v1:-244,757,86 v2:-189,733,99 v3:-144,714,108 v4:-109,702,114 v5:-47,672,119 b0:-286,767,72 b1:-240,748,87 b2:-203,725,89 b3:-185,701,92 b4:-170,664,96
 b6:-162,628,102 b7:-142,629,111 z0:-168,667,77 z1:-177,634,95 y0:-173,664,48 y1:-177,635,52
 q1:-74,659,110 q2:-85,674,111 q3:-101,685,112 q4:-122,694,111 q5:-144,694,107 q6:-159,674,96 q7:-164,655,97
 k6:72,675,127 k7:130,654,132 k8:183,639,139 r1:215,610,145 r2:253,566,147 r3:288,522,145 g5:25,680,121 g6:78,662,130 g7:135,635,135 g8:173,601,141 g9:201,566,143
 s5:2,660,121 s6:52,650,124 c2:-9,637,115 c3:0,614,114 c4:18,601,113 t1:42,597,105 t2:66,589,95 t3:77,600,99 c5:66,611,110 c6:73,631,123 c7:83,634,127 c8:124,619,132 c9:131,606,133 c10:126,586,135 c11:215,545,143 c12:277,519,145
 w1:229,657,108 w2:233,613,128 w3:270,561,134 e1:-140,703,109 e2:-128,701,164 e3:-127,668,181 e4:-130,630,166 e5:-146,631,112 e6:-158,670,103
 m2:-103,699,147 m3:-94,664,160 m4:-101,627,147`);
const FURO=[25,630],VOLTA=['s5','s6','c6','c5','t1','c4','c3','c2'];
VOLTA.forEach((n,i)=>{const p=P[n],d=Math.hypot(p[0]-FURO[0],p[1]-FURO[1]);P['h'+i]=[FURO[0]+(p[0]-FURO[0])*18/d,FURO[1]+(p[1]-FURO[1])*18/d,mix(120,p[2],.35)]});
const F=`a0 k0 b0 e0,a0 a1 k1 k0,a1 a2 k2 k1,a2 a3 k3 k2,a3 a4 n1 k3,k0 k1 v1 b0,k1 k2 v2 v1,k2 k3 v3 v2,k3 n1 n2 v4 v3,n2 n3 v5 v4,b0 v1 b1,b1 v1 v2 b2,b2 v2 v3 b3,b3 v3 q5 q6,v3 v4 q4 q5,b3 q6 q7 b4,
 v4 v5 q1 q2,v4 q2 q3 q4,b4 q7 b7 b6,z0 b4 b6 z1,y0 z0 z1 y1,n3 n4 s5 v5,n4 g5 s5,n4 n5 g5,n5 k6 g6 g5,k6 k7 g7 g6,k7 k8 g8 g7,k8 r1 r2 g8,g8 r2 r3 g9,g9 r3 c12 c11,g8 g9 c11 c10,g7 g8 c10 c9 c8,
 g6 g7 c8 c7,g6 c7 c6 s6,g5 g6 s6 s5,a5 a6 k6 n5,a6 a7 k6,a7 a8 k7 k6,a8 a9 k8 k7,a9 r1 k8,v5 s5 c2 q1,a9 w1 w2 r1,r1 w2 w3 r2,r2 w3 r3,t1 c5 t3 t2,
 e1 e2 m2 q4,m2 q3 q4,e2 e3 m3 m2,m2 m3 q2 q3,e3 e4 m4 m3,m3 m4 q1 q2,e4 e5 b7 m4,m4 b7 q1,e1 q4 q5,e1 q5 q6 e6,e6 q6 q7,e6 q7 b7 e5`.split(',').map(f=>f.trim().split(' ')).concat(VOLTA.map((n,i)=>[n,VOLTA[(i+1)%8],'h'+(i+1)%8,'h'+i]));
const l=s=>s.split(' ');
export function rabeta110(){
  return casco({pontos:P,faces:F,nivel:3,aba:2.2,fio:.7,fora:()=>[0,.3,1],uv:()=>[0,0],
    vincos:[[l('a0 k0 b0 e0'),3],[l('k0 k1 k2 k3 n1'),3],[l('n5 k6 k7 k8 r1'),3],[l('b0 v1 v2 v3 v4 v5'),2],[l('n4 g5 g6 g7 g8 g9'),2.2],[l('r1 r2 r3'),3],[l('b4 b6'),2.6],[l('z0 z1'),2.6],[l('q1 q2 q3 q4 q5 q6 q7 b7 q1'),2.6]],
    cantos:{a0:9,e0:9,k0:9,b0:9,a4:9,a5:9,b3:.6,z1:9,b6:9,y0:9,y1:9,c10:1.6,c12:1.2,r3:1.4,q1:1.5,z0:9,b4:9,b7:0,c3:1,c4:1,t1:1,t2:1.5,t3:1.5,w1:1,e1:1.2,e2:.5,e3:.3,e4:.5,e5:1.2,c5:1,c6:1.4,c7:1.4,c8:2.4,c9:1.6,k8:1,...Object.fromEntries(VOLTA.map((_,i)=>['h'+i,.0]))}});
}
/* A volta da lente da seta, que fecha a boca do alojamento: alto, meio (a quina) e baixo, de dentro para fora */
export const LENTE={T:[[-138,698,113],[-128,692,156]],M:[[-154,669,107],[-127,667,176]],B:[[-144,636,114],[-130,640,157]]};
/* Tampa do meio: beira de trás em ponta, degrau em arco no meio, dobra da frente também em arco, e as três orelhas de fixação, que ficam debaixo do banco */
export function tampa110(){
  const p={},f=[],LIN=[['e',-292,765.5,-284,767,58],['a',-293,777.5,-284.5,778.6,58],['b',-290,781,-281,779.6,58.2],['c',-243,787,-235,782,63.4],['d',-240,783.4,-232,780,64],['g',-221,784.8,-209,780,67.4],['i',-217,779.8,-205,776,67.6],['h',-187,774,-187,769.5,68]];
  LIN.forEach(([n,x0,y0,x1,y1,z],i)=>{p[n+0]=[x0,y0,0];p[n+1]=[mix(x0,x1,.42),mix(y0,y1,.3),z*.55];p[n+2]=[x1,y1,z];if(i)for(const j of [0,1]){const o=LIN[i-1][0];f.push([o+j,o+(j+1),n+(j+1),n+j])}});
  const corpo=casco({pontos:p,faces:f,espelha:true,nivel:3,aba:1.8,fio:.5,fora:()=>[-.2,1,0],uv:()=>[0,0],vincos:[[l('a0 a1 a2'),1],[l('b0 b1 b2'),1],[l('c0 c1 c2'),2.4],[l('d0 d1 d2'),1.6],[l('g0 g1 g2'),2.6],[l('i0 i1 i2'),2]],cantos:{a2:9,b2:9,e2:9,h2:9,e0:1,a0:1,b0:1}});
  const orelha=(x,z,r)=>J(torno([x,766,z],[0,1,0],[[3.4,0],[r,0],[r,2.4],[3.4,2.4],[3.4,0]],24));
  return J(corpo,orelha(-181,69,8),orelha(-181,-69,8),orelha(-180,0,8),placa([[-192,58,1],[-192,66,1],[-178,75],[-174,64]],766,768.4,{passo:8,ch:.4}).move(([x,z,y])=>[x,y,z]),placa([[-192,-58,1],[-192,-66,1],[-178,-75],[-174,-64]],766,768.4,{passo:8,ch:.4}).move(([x,z,y])=>[x,y,z]),placa([[-192,-9,1],[-192,9,1],[-178,8],[-178,-8]],766,768.4,{passo:8,ch:.4}).move(([x,z,y])=>[x,y,z]));
}
