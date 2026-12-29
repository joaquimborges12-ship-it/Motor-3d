// Lê de volta um modelo gravado das Carenagens: malhas com posição, normal, luz e textura.
import {readFileSync} from 'fs';
import {inflateRawSync} from 'zlib';
export function le(arquivo,quais=null){
  const s=readFileSync(arquivo,'utf8'),j=JSON.parse(s.slice(s.indexOf(')[')).replace(/^\)\[[^\]]*\]=/,'').replace(/;\s*$/,'')),bin=inflateRawSync(Buffer.from(j.bin,'base64'));
  const abre=(onde,n,q,L,sem)=>{const o=Array.from({length:n*q},()=>0);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const c=k*q+i;let v=0;for(let b=0;b<L;b++)v|=bin[onde+b*n*q+c]<<(8*b);if(L===1)v=sem?v:v<<24>>24;else if(L===2)v=sem?v:v<<16>>16;a+=v;if(L===1)a=sem?a&255:a<<24>>24;else if(L===2)a=sem?a&65535:a<<16>>16;else a|=0;o[i*n+k]=a}}return o};
  const pecas=j.pecas.filter(p=>!quais||quais.test(p.id)).map(p=>({id:p.id,mat:p.mat,pos:abre(p.p,3,p.n,2).map((x,i)=>x/20+(i%3===0?660:i%3===1?560:0)),nor:abre(p.q,3,p.n,p.nf?2:1).map(x=>x/(p.nf?16000:127)),uv:p.u!==undefined?abre(p.u,2,p.n,2).map(x=>x/(p.eu||20)):new Array(p.n*2).fill(0),ao:abre(p.a,1,p.n,1,true),idx:abre(p.i,1,p.t,p.w,true)}));
  const {d,...c}=j.chao;return {pecas,chao:{...c,d:abre(d,1,c.w*c.h,1,true)}};
}
