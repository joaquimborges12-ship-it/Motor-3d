// Posição da câmera em três fotos oficiais da Pop 110i (sala de imprensa da Honda, 2019), achada cruzando uns 25 pontos da moto que aparecem em mais de uma.
// Com isto, um ponto marcado na foto vira medida em mm. S: lateral direita (1600 px de largura); L: três quartos da esquerda e R: três quartos da direita (2880 px).
// f: foco em px, c: meio da foto, p: posição da câmera, R: giro, giro: quanto o guidão está virado. As fotos não entram no repositório.
export const FOTOS={
 S:{f:7471.4,c:[800,567.5],p:[-71.6,271.6,8723.3],R:[[.996962,-.000656,.077881],[.002395,-.999233,-.039075],[.077847,.039143,-.996197]],giro:-.0156},
 L:{f:5727.9,c:[1440,960],p:[3184.6,1406,-3526.1],R:[[-.839401,.116175,-.530952],[.003828,-.975601,-.219518],[-.543499,-.186296,.818476]],giro:.0436},
 R:{f:4713.7,c:[1440,960],p:[3334.2,13.1,2099.3],R:[[.623934,.029014,-.780938],[-.115823,-.984841,-.129127],[-.772846,.171017,-.611115]],giro:-.0748},
};
/* Ponto (u,v) da foto k que está à distância z do meio da moto */
export function naFoto(k,u,v,z){const F=FOTOS[k],a=[(u-F.c[0])/F.f,(v-F.c[1])/F.f,1],d=[0,1,2].map(j=>F.R[0][j]*a[0]+F.R[1][j]*a[1]+F.R[2][j]*a[2]),t=(z-F.p[2])/d[2];return [F.p[0]+d[0]*t,F.p[1]+d[1]*t,z]}
/* Atalho para a foto lateral */
export const S=(u,v,z=0)=>naFoto('S',u,v,z);
