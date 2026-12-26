// Posição da câmera nas fotos oficiais da Pop 110i. S, L e R vêm da área Elétrica; B é a foto de estúdio da moto branca, em três quartos da direita (2000 px de largura).
// A lateral foi medida cruzando B, L (virada como num espelho) e R: erro de uns 5 px. As fotos não entram no repositório.
import {FOTOS as F} from '../../eletrica/gerador/foto110.mjs';
export const FOTOS={...F,B:{f:2960.2,c:[1000.0, 751.0],p:[2102.8, 712.8, 2388.0],R:[[0.851683, 0.048963, -0.521764], [0.074087, -0.996876, 0.027386], [-0.518793, -0.061981, -0.85265]],giro:0}};
export {S,naFoto} from '../../eletrica/gerador/foto110.mjs';
/* Ponto da foto k no plano de profundidade z */
import {uni} from './geo.mjs';
export function ponto(k,u,v,z){const {f,c,p,R}=FOTOS[k],a=[(u-c[0])/f,(v-c[1])/f,1],d=uni([0,1,2].map(i=>R[0][i]*a[0]+R[1][i]*a[1]+R[2][i]*a[2])),t=(z-p[2])/d[2];return [p[0]+d[0]*t,p[1]+d[1]*t,z]}
/* As câmeras de cima foram achadas só com pontos do corpo, e o corpo saiu fora do lugar em relação às rodas.
   N são as câmeras refeitas com as rodas na medida real e pontos do corpo juntos; corrige leva um ponto medido nas antigas para o lugar certo. */
export const N={
  B:{f:3120.9,c:[1000,751],p:[2296.5,733.6,2407],R:[[.818636,.034028,-.573304],[.060584,-.99779,.027285],[-.571108,-.05707,-.818888]],giro:-.0064},
  L:{f:7242.6,c:[1440,960],p:[4051.9,1562.5,-4257],R:[[-.80313,.128082,-.581874],[-.000121,-.976655,-.214814],[-.595804,-.172453,.784396]],giro:-.0514},
  R:{f:5653.2,c:[1440,960],p:[3932.6,-154.1,2283.5],R:[[.575369,.03632,-.817087],[-.137147,-.980584,-.140163],[-.806314,.192706,-.559216]],giro:-.0179},
  S:{f:9357.8,c:[800,567.5],p:[107.7,55.1,10923.9],R:[[.998879,-.019175,.043269],[-.016799,-.998366,-.054626],[.044246,.053838,-.997569]],giro:0}};
/* k de 0 a 1: quanto da correção se aplica, para as peças que ligam o corpo às rodas */
export function corrige([x,y,z],k=1){const a=Math.abs(z),w=Math.min(1,a/70)*k,s=z<0?-1:1;
  return [x+k*(-.0059*x+.0347*y+.0001*a-31.93),y+k*(-.0151*x-.0084*y-.0014*a+42.4),z+s*w*(-.0495*x+.0212*y-.0331*a+32.92)]}
/* Caminho de volta, só em x e y: os adesivos foram desenhados com as medidas antigas */
export function antes([x,y]){const a=x+31.93,b=y-42.4,d=.9941*.9916+.0347*.0151;return [(.9916*a-.0347*b)/d,(.9941*b+.0151*a)/d]}
