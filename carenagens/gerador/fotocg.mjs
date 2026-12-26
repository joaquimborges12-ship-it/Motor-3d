// Posição de cada foto oficial da CG 160 Titan de 2022 a 2024, achada cruzando uns 45 pontos da moto que aparecem em mais de uma (sobra de 1 a 5 mm).
// Com isto, um ponto marcado em duas fotos vira medida em mm. T: três quartos da frente (3955 px de largura), M: lateral da Titan (767 px), L: lateral da Cargo (860 px),
// F: farol montado, foto de loja vista de frente e de perto (1024 px), achada com 11 pontos que também aparecem na T; G: a foto T para o conjunto da frente, que nela está virado 8 graus para o lado (pontos em px da foto original, de 4000 px); S: aba, vista de trás; R: rabeta; Q: tampa lateral, vista de trás (924 px). f: foco em px, c: meio da foto, p: posição da câmera, R: giro. As fotos não entram aqui.
import {curva} from './geo.mjs';
export const FOTOS={
 T:{f:6686,c:[1977.5,1318.5],p:[3310,634.7,2927.4],R:[[0.762504,-0.019179,-0.646699],[-0.017496,-0.999806,0.009022],[-0.646747,0.004436,-0.762692]]},
 L:{f:1973.1,c:[430,275],p:[1052.6,1345.5,5956.9],R:[[0.997627,0.003238,-0.068768],[0.009791,-0.995413,0.095165],[-0.068145,-0.095612,-0.993083]]},
 S:{f:3396.1,c:[462,308],p:[-885.4,506.8,1790.1],R:[[0.689792,-0.117502,0.714409],[-0.003277,-0.987239,-0.159212],[0.724,0.107482,-0.681375]]},
 R:{f:3508.5,c:[462,308],p:[1855.4,738.7,2225.4],R:[[0.767712,0.061108,-0.637874],[0.049857,-0.998121,-0.035614],[-0.638852,-0.004461,-0.769317]]},
 Q:{f:3140.3,c:[462,308],p:[-1206.2,471.3,2003.4],R:[[0.752453,-0.128196,0.646049],[-0.055257,-0.989704,-0.13203],[0.656324,0.063648,-0.75179]]},
 F:{f:898.1,c:[513,627.2],p:[1422.4,1118.1,0],R:[[0,0,-1],[0.671930,-0.740614,0],[-0.740614,-0.671930,0]]},
 G:{larg:4000,f:6686,c:[1977.5,1318.5],p:[2941.3,443.9,3162.0],R:[[0.834969,0.018315,-0.549992],[-0.014680,-0.998349,-0.055531],[-0.550101,0.054441,-0.833322]]},
 M:{f:1517.8,c:[383.5,255.5],p:[876.6,562.4,5377.5],R:[[0.999264,-0.012498,-0.036259],[-0.014019,-0.999019,-0.042008],[-0.035698,0.042485,-0.998459]]},
 /* Titan 160 de 2016 a 2021. A: lateral de 2016 (1086 px); B: três quartos de 2016 (1102 px); C: três quartos da edição de 2019 (3600 px). Letra minúscula: a mesma foto para o que gira com o guidão (farol, para-lama, roda). tam: tamanho da foto quando c não é o meio dela. */
 A:{tam:[1086,725],f:4406.7,c:[543,362.5],p:[70.9,1065.0,8973.3],R:[[0.998267,0.004329,0.058686],[0.001691,-0.998989,0.044924],[0.058821,-0.044746,-0.997265]]},
 a:{tam:[1086,725],f:4406.7,c:[543,362.5],p:[391.9,1231.1,8994.3],R:[[0.999725,0.005084,0.022900],[0.003625,-0.997989,0.063290],[0.023175,-0.063190,-0.997732]]},
 B:{tam:[1102,736],f:2494.5,c:[544.4,-137.7],p:[3565.8,881.2,4476.3],R:[[0.840579,0.015587,-0.541464],[-0.070123,-0.988044,-0.137302],[-0.537131,0.153383,-0.829436]]},
 b:{tam:[1102,736],f:2494.5,c:[544.4,-137.7],p:[3509.1,851.9,4508.8],R:[[0.847346,0.019088,-0.530698],[-0.068344,-0.987123,-0.144626],[-0.526625,0.158818,-0.835130]]},
 C:{tam:[3600,2400],f:5873.3,c:[2142.3,835.7],p:[2369.6,-156.0,4425.8],R:[[0.957660,0.077476,-0.277282],[-0.000457,-0.962700,-0.270571],[-0.287902,0.259241,-0.921904]]},
 c:{tam:[3600,2400],f:5873.3,c:[2142.3,835.7],p:[3704.3,534.5,3871.9],R:[[0.821304,0.006925,-0.570449],[-0.059756,-0.993382,-0.098093],[-0.567352,0.114652,-0.815454]]},
 /* fim 2016 */
 /* Fan 160 de 2022 a 2024, achadas juntas (cinco fotos ao mesmo tempo). U: três quartos da vermelha de 2024; W: lateral direita de 2022; V: lado esquerdo de 2023. Letra minúscula: a mesma foto para o que gira com o guidão. */
 U:{tam:[3600,2400],f:6714.0,c:[1800.0,1200.0],p:[2719.6,699.8,3562.6],R:[[0.875673,0.006310,-0.482863],[0.011286,-0.999909,0.007402],[-0.482773,-0.011931,-0.875664]]},
 W:{tam:[1280,720],f:2390.9,c:[640.0,360.0],p:[370.5,757.1,3679.0],R:[[0.997828,0.021290,0.062341],[0.017391,-0.997898,0.062430],[0.063540,-0.061210,-0.996100]]},
 V:{tam:[1000,667],f:1554.0,c:[500.0,333.5],p:[-1776.2,635.5,-2910.3],R:[[-0.789590,-0.019928,0.613312],[0.011143,-0.999773,-0.018140],[0.613534,-0.007488,0.789633]]},
 u:{tam:[3600,2400],f:6714.0,c:[1800.0,1200.0],p:[2961.7,825.1,3440.3],R:[[0.840233,-0.012027,-0.542092],[0.013006,-0.999019,0.042323],[-0.542069,-0.042611,-0.839253]]},
 w:{tam:[1280,720],f:2390.9,c:[640.0,360.0],p:[700.5,927.8,3723.2],R:[[0.999373,0.022089,-0.027683],[0.024920,-0.994002,0.106483],[-0.025164,-0.107106,-0.993929]]},
 v:{tam:[1000,667],f:1554.0,c:[500.0,333.5],p:[-1490.3,783.5,-3167.5],R:[[-0.843610,-0.047879,0.534817],[0.015080,-0.997736,-0.065534],[0.536744,-0.047220,0.842423]]},
 /* fim fan 2022 */
};
const PESO={U:5/6100,W:1/3500,V:.8/2000,T:5/6700,L:.6/1970,M:.6/1520,S:2.2/3400,R:2.2/3500,Q:2.2/3140,F:3/835,G:5/6700,A:.6/2200,a:.6/2200,B:.8/2490,b:.8/2490,C:5/5870,c:5/5870};
const raio=(k,u,v)=>{const F=FOTOS[k],a=[(u-F.c[0])/F.f,(v-F.c[1])/F.f,1],d=[0,1,2].map(j=>F.R[0][j]*a[0]+F.R[1][j]*a[1]+F.R[2][j]*a[2]),n=Math.hypot(...d);return [F.p,d.map(x=>x/n)]};
/* Ponto da foto k na distância z do meio da moto */
export const naFoto=(k,u,v,z)=>{const [p,d]=raio(k,u,v),t=(z-p[2])/d[2];return [p[0]+d[0]*t,p[1]+d[1]*t,z]};
/* Onde um ponto em mm aparece na foto k */
export const volta=k=>([x,y,z])=>{const F=FOTOS[k],a=[x-F.p[0],y-F.p[1],z-F.p[2]],q=F.R.map(l=>l[0]*a[0]+l[1]*a[1]+l[2]*a[2]);return [F.f*q[0]/q[2]+F.c[0],F.f*q[1]/q[2]+F.c[1]]};
/* Cruzamento de duas ou mais fotos: o ponto mais perto de todos os raios */
export function cruza(vistas){
  const A=[[0,0,0,0],[0,0,0,0],[0,0,0,0]];
  for(const [k,u,v] of vistas){const [p,d]=raio(k,u,v),w=1/(PESO[k]*3500)**2;for(let i=0;i<3;i++)for(let j=0;j<3;j++){const m=((i===j)-d[i]*d[j])*w;A[i][j]+=m;A[i][3]+=m*p[j]}}
  for(let c=0;c<3;c++)for(let r=0;r<3;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let j=c;j<4;j++)A[r][j]-=f*A[c][j]}
  return A.map((l,i)=>l[3]/l[i]);
}
/* "nome M302,289 T1302,1298; nome M302,289 z120; nome 400,680,125": duas fotos, uma foto e a distância do meio, ou mm direto */
export const pontos=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/\s+/);if(/^[-\d]/.test(q[0]))return [n,q[0].split(",").map(Number)];
  const v=q.filter(a=>/^[A-Z]/.test(a)).map(a=>[a[0],...a.slice(1).split(",").map(Number)]),z=q.find(a=>a[0]==="z");return [n,z?naFoto(...v[0],+z.slice(1)):cruza(v)]}));

/* Ponto marcado na foto T que cai em cima de uma linha marcada na foto F (lista de [distância do meio em px, altura em px]) */
export function naLinhaF(u,v,l,z0=20,z1=175){
  const h=curva(l.map(([a,b])=>[b,a])),f=z=>{const q=volta('F')(naFoto('G',u,v,z));return Math.abs(q[0]-513)-h(Math.min(l.at(-1)[1],Math.max(l[0][1],q[1])))};let m=[1e9,z0];for(let z=z0;z<=z1;z+=.25){const e=Math.abs(f(z));if(e<m[0])m=[e,z]}
  return naFoto('G',u,v,m[1]);
}
