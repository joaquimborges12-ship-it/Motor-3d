// Tira do site o motor da Pop 110i inteiro (como motor.mjs faz com o da Bros) e grava completa/pop110-2024/motor.js.
// Uso, na pasta do site: NODE_PATH=$(npm root -g) node completa/ferramentas/motor-pop.mjs     (precisa do Playwright). Depois: junta-pop.mjs.
import {le,grava} from './motor-comum.mjs';
/* virabrequim em (640, 276) mm: medido na foto de 2016 sem carenagem */
grava(await le(110),[640,276],'completa/pop110-2024/motor.js');
