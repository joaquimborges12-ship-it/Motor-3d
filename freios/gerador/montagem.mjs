// O que toda moto precisa na hora de montar: a moto branca enxuta e a luz das peças.
import {ocluir} from '../../carenagens/gerador/sombra.mjs';
import {MeshoptSimplifier} from 'meshoptimizer';
await MeshoptSimplifier.ready;
export function junta(id,lista){const B={id,mat:'fosco',pos:[],nor:[],uv:[],ao:[],idx:[]};let antes=0;
  for(const p of lista){if(!p.idx.length)continue;const P=new Float32Array(p.pos),I=new Uint32Array(p.idx);antes+=I.length/3;
    const [r]=MeshoptSimplifier.simplifyWithAttributes(I,P,3,new Float32Array(p.nor),3,[.4,.4,.4],null,0,.9,['ErrorAbsolute','Prune']),m=new Map();
    for(const i of r){if(!m.has(i)){m.set(i,B.pos.length/3);B.pos.push(...p.pos.slice(i*3,i*3+3));B.nor.push(...p.nor.slice(i*3,i*3+3));B.uv.push(0,0);B.ao.push(p.ao?.[i]??255)}B.idx.push(m.get(i))}}
  console.log(id,lista.length,'peças',antes,'->',B.idx.length/3);return B}
/* Vale mais a luz da peça sozinha; a da moto montada entra pela metade */
export async function luz(feitas,bases){const gasta=/__/,semLuz=/^nunca$/,m=feitas.filter(p=>!gasta.test(p.id)),q=await ocluir([...m,...bases],semLuz,/^(?!base)/);
  const so=await ocluir(feitas.map((p,i)=>({...p,pos:p.pos.map((x,k)=>k%3===0?x+(i%16)*2500:k%3===1?x+20000:x+Math.floor(i/16)*2500)})),semLuz);
  let k=0;return feitas.map((p,i)=>{const s=so.ao[i],j=gasta.test(p.id)?null:q.ao[k++];return Array.from(s,(y,v)=>{const x=Math.max(y,85);return Math.round(j?x*.62+Math.max(j[v],x*.45)*.38:x)})})}
