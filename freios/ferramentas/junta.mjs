// Prepara uma moto para a tela. Uso: node freios/ferramentas/junta.mjs bros160
// Lê <moto>/pecas.json (as peças do 3D) e <moto>/textos.json (o que se lê na tela) e grava <moto>/pecas.js. Põe em motos.js o código de cada arquivo, para o navegador não usar um antigo guardado.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const id=process.argv[2],pasta=new URL(`../${id}/`,import.meta.url),le=n=>readFileSync(new URL(n,pasta),'utf8');
const d=JSON.parse(le('pecas.json')),{pecas,...t}=JSON.parse(le('textos.json'));Object.assign(d,t);
for(const p of d.partes)for(const x of p.pecas){const y=pecas[p.id]?.[x.id];if(y)Object.assign(x,y);else console.log('sem texto:',p.id,x.id)}
for(const [k,v] of Object.entries(pecas))for(const q in v)if(!d.partes.find(p=>p.id===k)?.pecas.some(x=>x.id===q))console.log('texto sem peça:',k,q);
/* número e unidade não se separam no fim da linha: "3,5 mm" */
const texto=JSON.stringify(d).replace(/(\d) (mm|cm|km|N·m|kgf·m|dentes|elos|cm³|psi|graus)(?![\wÀ-ú])/g,'$1\u00a0$2');
writeFileSync(new URL('pecas.js',pasta),`(window.FREIOS=window.FREIOS||{})[${JSON.stringify(id)}]=${texto};\n`);
const h=n=>createHash('sha256').update(le(n)).digest('hex').slice(0,8),lista=new URL('../motos.js',import.meta.url);
writeFileSync(lista,readFileSync(lista,'utf8').replace(new RegExp(`(\\{id:'${id}',[^}]*?)(?:,v:'[^']*')?(?:,vp:'[^']*')?\\}`),`$1,v:'${h('modelo.js')}',vp:'${h('pecas.js')}'}`));
