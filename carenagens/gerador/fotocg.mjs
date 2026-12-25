// Posição de cada foto oficial da CG 160 Titan de 2022 a 2024, achada cruzando uns 45 pontos da moto que aparecem em mais de uma (sobra de 1 a 5 mm).
// Com isto, um ponto marcado em duas fotos vira medida em mm. T: três quartos da frente (3955 px de largura), M: lateral da Titan (767 px), L: lateral da Cargo (860 px),
// S: aba, vista de trás; R: rabeta; Q: tampa lateral, vista de trás (924 px). f: foco em px, c: meio da foto, p: posição da câmera, R: giro. As fotos não entram aqui.
export const FOTOS={
 T:{f:6686,c:[1977.5,1318.5],p:[3310,634.7,2927.4],R:[[0.762504,-0.019179,-0.646699],[-0.017496,-0.999806,0.009022],[-0.646747,0.004436,-0.762692]]},
 L:{f:1973.1,c:[430,275],p:[1052.6,1345.5,5956.9],R:[[0.997627,0.003238,-0.068768],[0.009791,-0.995413,0.095165],[-0.068145,-0.095612,-0.993083]]},
 S:{f:3396.1,c:[462,308],p:[-885.4,506.8,1790.1],R:[[0.689792,-0.117502,0.714409],[-0.003277,-0.987239,-0.159212],[0.724,0.107482,-0.681375]]},
 R:{f:3508.5,c:[462,308],p:[1855.4,738.7,2225.4],R:[[0.767712,0.061108,-0.637874],[0.049857,-0.998121,-0.035614],[-0.638852,-0.004461,-0.769317]]},
 Q:{f:3140.3,c:[462,308],p:[-1206.2,471.3,2003.4],R:[[0.752453,-0.128196,0.646049],[-0.055257,-0.989704,-0.13203],[0.656324,0.063648,-0.75179]]},
 M:{f:1517.8,c:[383.5,255.5],p:[876.6,562.4,5377.5],R:[[0.999264,-0.012498,-0.036259],[-0.014019,-0.999019,-0.042008],[-0.035698,0.042485,-0.998459]]},
};
const PESO={T:5/6700,L:.6/1970,M:.6/1520,S:2.2/3400,R:2.2/3500,Q:2.2/3140};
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
