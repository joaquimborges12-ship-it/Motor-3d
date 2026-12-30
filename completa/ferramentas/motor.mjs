// Tira do site o motor da Bros 160 inteiro (as peças da Vista explodida, com o acabamento realista) e grava completa/bros160-2015/motor.js.
// Uso, na pasta do site: NODE_PATH=$(npm root -g) node completa/ferramentas/motor.mjs     (precisa do Playwright)
// Se o motor, a injeção ou a Vista explodida mudarem, rode outra vez, e depois junta.mjs. O motor da Pop 110i 2025 é o motor-pop.mjs.
import {le,grava} from './motor-comum.mjs';
/* o virabrequim fica em (735, 408) mm na moto */
grava(await le(160),[735,408],'completa/bros160-2015/motor.js');
