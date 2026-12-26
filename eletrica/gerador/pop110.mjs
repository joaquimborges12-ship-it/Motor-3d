// Pop 110i, área Elétrica. Gera ../pop110/modelo.js e ../pop110/fios.json
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'fs';
process.env.RAIOS??='0';
const {nova,grava}=await import('../../carenagens/gerador/base.mjs');
const {fundo110}=await import('./fundo110.mjs');
const {pecas,poe}=nova(),fu=fundo110();
fu.pecas.forEach(a=>poe(...a));pecas.push(...fu.motor);
if(existsSync(new URL('./eletrica110.mjs',import.meta.url))){const {eletrica110}=await import('./eletrica110.mjs');const e=eletrica110();e.pecas.forEach(a=>poe(...a));pecas.push(...e.motor);mkdirSync(new URL('../pop110/',import.meta.url),{recursive:true});writeFileSync(new URL('../pop110/fios.json',import.meta.url),JSON.stringify(e.fios))}
mkdirSync(new URL('../pop110/',import.meta.url),{recursive:true});
await grava('../eletrica/pop110/modelo',pecas,/^$/);
const f=new URL('../pop110/modelo.js',import.meta.url);writeFileSync(f,readFileSync(f,'utf8').replace(/\["\.\.\/eletrica\/pop110\/modelo"\]/,"['pop110-eletrica']"));
if(process.env.PESO)for(const p of pecas.map(p=>[p.id,p.idx.length/3]).sort((a,b)=>b[1]-a[1]).slice(0,25))console.log(...p);
