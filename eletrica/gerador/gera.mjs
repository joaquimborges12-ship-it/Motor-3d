// Escreve ../<moto>/modelo.js e ../<moto>/fios.json. fundo: {pecas,motor}; el: o mesmo mais {fios}
import {readFileSync,writeFileSync,mkdirSync} from 'fs';
process.env.RAIOS??='0';
const {nova,grava}=await import('../../carenagens/gerador/base.mjs');
export async function gera(moto,fundo,el){
  const {pecas,poe}=nova();mkdirSync(new URL(`../${moto}/`,import.meta.url),{recursive:true});
  for(const x of [fundo,el])if(x){x.pecas.forEach(a=>poe(...a));pecas.push(...x.motor)}
  if(el)writeFileSync(new URL(`../${moto}/fios.json`,import.meta.url),JSON.stringify(el.fios));
  await grava(`../eletrica/${moto}/modelo`,pecas,/^$/);
  const f=new URL(`../${moto}/modelo.js`,import.meta.url);writeFileSync(f,readFileSync(f,'utf8').replace(`["../eletrica/${moto}/modelo"]`,`['${moto}-eletrica']`));
  if(process.env.PESO)for(const p of pecas.map(p=>[p.id,p.idx.length/3]).sort((a,b)=>b[1]-a[1]).slice(0,25))console.log(...p);
}
