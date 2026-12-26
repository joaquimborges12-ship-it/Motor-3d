// Câmeras de quatro fotos de rua da Biz 125 (2008 a 2010), achadas cruzando uns 20 pontos que aparecem em mais de uma, com a distância entre eixos (1.261 mm), o cáster e os pneus do manual.
// Conferido com medidas do manual que não entraram na conta: altura do banco (755) e traseira do para-lama. A: lateral direita; B e D: lateral esquerda; C: três quartos da direita (1280 x 720 px).
// As fotos são de terceiros e não entram no repositório. f: foco em px, c: meio da foto, p: posição da câmera, R: giro, giro: quanto o guidão está virado.
import {abreFotos} from './comum.mjs';
export const FOTOS={
 A:{f:1213.9,c:[640,360],p:[314.7,778.9,1948.1],R:[[0.99142,0.065704,0.113004],[0.054715,-0.993706,0.097747],[0.118715,-0.090726,-0.988775]],giro:0.1202},
 B:{f:1017.7,c:[640,360],p:[367.1,1267.6,-1663.0],R:[[-0.994074,-0.032593,0.1037],[-0.011799,-0.915998,-0.401009],[0.108059,-0.399856,0.910186]],giro:-0.0002},
 C:{f:1216.8,c:[640,360],p:[2110.0,874.0,2856.3],R:[[0.888702,0.014879,-0.458243],[0.059487,-0.994767,0.083068],[-0.454609,-0.101082,-0.884937]],giro:-0.6953},
 D:{f:1022.1,c:[640,360],p:[1014.7,558.9,-2765.4],R:[[-0.99401,-0.041235,-0.101212],[0.036374,-0.998116,0.049414],[-0.103059,0.045437,0.993637]],giro:-0.1378},
};
/* Eixo da direção: cáster de 26°30', trail de 69 mm */
const g=26.5*Math.PI/180;export const EIXO={p:[1330,0,0],d:[-Math.sin(g),Math.cos(g),0]};
export const {naFoto,noGuidao}=abreFotos(FOTOS,EIXO);
/* Atalho para a lateral direita */
export const S=(u,v,z=0)=>naFoto('A',u,v,z);
