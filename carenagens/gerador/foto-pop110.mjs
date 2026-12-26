// Posição da câmera nas fotos oficiais da Pop 110i. S, L e R vêm da área Elétrica; B é a foto de estúdio da moto branca, em três quartos da direita (2000 px de largura).
// A lateral foi medida cruzando B, L (virada como num espelho) e R: erro de uns 5 px. As fotos não entram no repositório.
import {FOTOS as F} from '../../eletrica/gerador/foto110.mjs';
export const FOTOS={...F,B:{f:2960.2,c:[1000.0, 751.0],p:[2102.8, 712.8, 2388.0],R:[[0.851683, 0.048963, -0.521764], [0.074087, -0.996876, 0.027386], [-0.518793, -0.061981, -0.85265]],giro:0}};
export {S,naFoto} from '../../eletrica/gerador/foto110.mjs';
/* Ponto da foto k no plano de profundidade z */
import {uni} from './geo.mjs';
export function ponto(k,u,v,z){const {f,c,p,R}=FOTOS[k],a=[(u-c[0])/f,(v-c[1])/f,1],d=uni([0,1,2].map(i=>R[0][i]*a[0]+R[1][i]*a[1]+R[2][i]*a[2])),t=(z-p[2])/d[2];return [p[0]+d[0]*t,p[1]+d[1]*t,z]}
