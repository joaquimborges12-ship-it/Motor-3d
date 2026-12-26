// Peças do motor da Pop 110i (o mesmo da área Motor do site), já na posição da moto.
import {readFileSync} from 'fs';
import {inflateRawSync} from 'zlib';
import {VIRA} from './medidas.mjs';
const c={};new Function('window',readFileSync(new URL('../../motor-modelo-110.js',import.meta.url),'utf8'))(c);
const {formas,pecas}=c.MOTOR,bruto=inflateRawSync(Buffer.from(c.MOTOR.bin,'base64'));
function abre(off,qtd,n,larg,Tipo){const tot=qtd*n,u=new Uint8Array(tot*larg);for(let i=0;i<tot;i++)for(let k=0;k<larg;k++)u[i*larg+k]=bruto[off+k*tot+i];
  const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let p=0;for(let i=0;i<qtd;i++){p+=d[k*qtd+i];o[i*n+k]=p;p=o[i*n+k]}}return o}
/* No modelo do motor X é a esquerda, -Y a frente e Z para cima. `ids`: {id da peça no motor: [id novo, material]} */
export function motor(ids){
  return Object.entries(ids).map(([de,[id,mat]])=>{const p=pecas.find(p=>p.id===de);if(!p)throw new Error('peça do motor: '+de);
    const f=formas[p.f],q=abre(f.p,f.v,3,2,Int16Array),n=abre(f.n,f.v,3,1,Int8Array),i=abre(f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),m=p.m,pos=[],nor=[];
    for(let k=0;k<f.v;k++){const a=[0,1,2].map(e=>(q[k*3+e]+32767)*f.e+f.m[e]),b=[0,1,2].map(e=>n[k*3+e]/127),A=[0,1,2].map(e=>m[e]*a[0]+m[4+e]*a[1]+m[8+e]*a[2]+m[12+e]),B=[0,1,2].map(e=>m[e]*b[0]+m[4+e]*b[1]+m[8+e]*b[2]);
      pos.push(VIRA[0]-A[1],VIRA[1]+A[2],-A[0]);nor.push(-B[1],B[2],-B[0])}
    return {id,mat,pos,nor,uv:new Array(f.v*2).fill(0),idx:[...i]}});
}
