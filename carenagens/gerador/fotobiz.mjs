// Posição das fotos oficiais da Biz 125 de 2025 e 2026, achada cruzando os pontos que aparecem em mais de uma (sobra de 2 a 5 mm). Mesma conta de fotocg.mjs.
// S: lateral direita da branca; T: três quartos da vermelha; R: três quartos de trás da vermelha; L: três quartos da branca pela esquerda. Letra minúscula: a mesma foto para o que gira com o guidão.
// Medidas em mm: x para a frente, a partir do eixo de trás; y a partir do chão; z para a direita da moto. As fotos não entram aqui.
export const FOTOS={
 S:{tam:[3200, 2133],f:11228.9,c:[1600.0, 1066.5],p:[3221.9, 402.0, 7993.1],R:[[0.951916, 0.002089, -0.306353], [-0.006931, -0.999574, -0.028351], [-0.306282, 0.029111, -0.951496]]},
 s:{tam:[3200, 2133],f:11228.9,c:[1600.0, 1066.5],p:[2929.3, 255.9, 8064.1],R:[[0.962442, 0.007343, -0.271387], [-0.005562, -0.998891, -0.046754], [-0.27143, 0.046507, -0.961334]]},
 T:{tam:[3200, 2133],f:13658.2,c:[1600.0, 1066.5],p:[7103.7, 768.3, 6161.5],R:[[0.702688, -0.018531, -0.711257], [-0.002304, -0.999715, 0.023771], [-0.711494, -0.015065, -0.70253]]},
 t:{tam:[3200, 2133],f:13658.2,c:[1600.0, 1066.5],p:[6994.6, 713.9, 6269.1],R:[[0.715064, -0.012353, -0.69895], [-0.002644, -0.999884, 0.014968], [-0.699054, -0.008855, -0.715014]]},
 R:{tam:[3200, 2133],f:16557.4,c:[1600.0, 1066.5],p:[-6813.9, 398.6, 8657.1],R:[[0.760516, 0.051426, 0.64728], [0.053778, -0.998422, 0.016138], [0.647088, 0.022536, -0.762082]]},
 r:{tam:[3200, 2133],f:16557.4,c:[1600.0, 1066.5],p:[-6999.0, 306.2, 8483.9],R:[[0.746356, 0.044358, 0.664067], [0.053533, -0.998545, 0.006533], [0.663391, 0.030674, -0.747644]]},
 L:{tam:[3200, 2133],f:6355.2,c:[1600.0, 1066.5],p:[2825.6, 437.8, -4395.0],R:[[-0.898163, -0.061361, -0.43536], [0.03815, -0.997355, 0.061864], [-0.438005, 0.038955, 0.898128]]},
 l:{tam:[3200, 2133],f:6355.2,c:[1600.0, 1066.5],p:[2804.6, 427.3, -4403.3],R:[[-0.900231, -0.062393, -0.43092], [0.038451, -0.997205, 0.064058], [-0.433712, 0.041098, 0.900114]]},
};
const raio=(k,u,v)=>{const F=FOTOS[k],a=[(u-F.c[0])/F.f,(v-F.c[1])/F.f,1],d=[0,1,2].map(j=>F.R[0][j]*a[0]+F.R[1][j]*a[1]+F.R[2][j]*a[2]),n=Math.hypot(...d),e=/l/i.test(k)?-1:1;return [[F.p[0],F.p[1],F.p[2]*e],[d[0]/n,d[1]/n,d[2]/n*e]]}; // L é a foto da esquerda: o ponto dela já sai espelhado para o lado direito
export const naFoto=(k,u,v,z)=>{const [p,d]=raio(k,u,v),t=(z-p[2])/d[2];return [p[0]+d[0]*t,p[1]+d[1]*t,z]};
export const volta=k=>([x,y,z])=>{const F=FOTOS[k],a=[x-F.p[0],y-F.p[1],(/l/i.test(k)?-z:z)-F.p[2]],q=F.R.map(l=>l[0]*a[0]+l[1]*a[1]+l[2]*a[2]);return [F.f*q[0]/q[2]+F.c[0],F.f*q[1]/q[2]+F.c[1]]};
export function cruza(vistas){
  const A=[[0,0,0,0],[0,0,0,0],[0,0,0,0]];
  for(const [k,u,v] of vistas){const [p,d]=raio(k,u,v);for(let i=0;i<3;i++)for(let j=0;j<3;j++){const m=(i===j)-d[i]*d[j];A[i][j]+=m;A[i][3]+=m*p[j]}}
  for(let c=0;c<3;c++)for(let r=0;r<3;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let j=c;j<4;j++)A[r][j]-=f*A[c][j]}
  return A.map((l,i)=>l[3]/l[i]);
}
/* "nome S302,289 T1302,1298; nome S302,289 z120; nome 400,680,125": fotos cruzadas, uma foto e a distância do meio, ou mm direto */
export const pontos=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/\s+/);if(/^[-\d]/.test(q[0]))return [n,q[0].split(',').map(Number)];
  const z=q.find(a=>/^z-?[\d.]+$/.test(a)),v=q.filter(a=>a!==z).map(a=>[a[0],...a.slice(1).split(',').map(Number)]);return [n,z?naFoto(...v[0],+z.slice(1)):cruza(v)]}));
