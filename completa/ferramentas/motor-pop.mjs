// Motor da Pop 110i de 2025 para a Moto completa: grava completa/pop110-2025/motor.js. Não existe manual desta moto.
// Por dentro é o motor da Biz 125 da área Motor (embreagem centrífuga, embreagem de discos, motor de partida e câmbio), que segue o mesmo desenho do motor da Biz 110i,
// com os rolos da corrente, a injeção e os sensores do motor da Pop 110i. Cabeçote, cilindro e tampas foram refeitos pelas fotos da moto de 2025 (pop110/topo.py e monta.py).
// Uso, na pasta do site: NODE_PATH=$(npm root -g) node completa/ferramentas/motor-pop.mjs     (Playwright; e, no Python, pip install manifold3d numpy)
// No fim, monta.py lista as peças que atravessam outra. Depois rode junta-pop.mjs.
import {le,grava} from './motor-comum.mjs';import {writeFileSync,readFileSync,mkdtempSync} from 'node:fs';import {tmpdir} from 'node:os';import {execFileSync} from 'node:child_process';
const t=process.env.PASTA||mkdtempSync(tmpdir()+'/pop-');
if(!process.env.PASTA)await Promise.all([110,125].map(async m=>writeFileSync(`${t}/U${m}.json`,JSON.stringify(await le(m)))));
console.log(execFileSync('python3',['completa/ferramentas/pop110/monta.py',t,t+'/Upop.json'],{maxBuffer:1e9}).toString());
/* o virabrequim fica em (614, 282,6) mm na moto, como nas Carenagens */
grava(JSON.parse(readFileSync(t+'/Upop.json')),[614,282.6],'completa/pop110-2025/motor.js');
