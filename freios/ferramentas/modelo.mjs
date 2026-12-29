// Tira da moto pronta das Carenagens as peças de freio, relação, suspensão e roda, e junta o resto numa malha só, leve, que a tela desenha em branco.
// Uso, dentro desta pasta: npm install; node modelo.mjs bros160 bros160-2015
// Lê ../<moto>/pecas.json (quais malhas entram) e ../../carenagens/<modelo>.js. Grava ../<moto>/modelo.js, no mesmo formato das Carenagens.
import {readFileSync,writeFileSync} from 'node:fs';
import {deflateRawSync,inflateRawSync} from 'node:zlib';
import {MeshoptSimplifier as MS} from 'meshoptimizer';
await MS.ready;
const [,,moto,fonte]=process.argv,ERRO=.7;   // mm que a forma do resto da moto pode mudar
const c={};new Function('window',readFileSync(new URL(`../../carenagens/${fonte}.js`,import.meta.url),'utf8'))(c);
const D=Object.values(c.CARENAGENS)[0],b=inflateRawSync(Buffer.from(D.bin,'base64')),{partes}=JSON.parse(readFileSync(new URL(`../${moto}/pecas.json`,import.meta.url),'utf8'));
const usadas=new Set(partes.flatMap(p=>[...(p.malhas||[]),...p.pecas.flatMap(x=>x.malhas)]));
for(const n of usadas)if(!D.pecas.some(p=>p.id===n))console.log('não existe na moto:',n);
/* cada valor está guardado como diferença para o anterior, com os bytes separados */
const le=(onde,q,n,L,Tipo)=>{const t=q*n,u=new Uint8Array(t*L);for(let i=0;i<t;i++)for(let k=0;k<L;k++)u[i*L+k]=b[onde+k*t+i];const d=new Tipo(u.buffer),o=new Tipo(t);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){a+=d[k*q+i];o[i*n+k]=a;a=o[i*n+k]}}return o};
const blocos=[];let onde=0;const poe=r=>{blocos.push(r);const e=onde;onde+=r.length;return e},fatia=(de,n)=>poe(b.subarray(de,de+n));
const guarda=(lista,n,Tipo)=>{const q=lista.length/n,o=new Tipo(lista.length);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const x=lista[i*n+k];o[k*q+i]=x-a;a=x}}const u=new Uint8Array(o.buffer),L=o.BYTES_PER_ELEMENT,r=Buffer.alloc(u.length);for(let i=0;i<o.length;i++)for(let k=0;k<L;k++)r[k*o.length+i]=u[i*L+k];return poe(r)};
const saida=[],pos=[],nor=[],luz=[],idx=[];let antes=0;
/* o que fica escondido dentro da moto, ou é fino demais para se ver em branco, não entra */
const FORA=/^r_(chicote|cabo_(positivo|partida|terra)|rele|fusivel|caixa_fusivel|bateria|modulo|sensor|bobina|capa_terminal|borracha_rele|regulador|motor_junta|motor_tb_paraf|motor_sensor_o2)|^(farol_refletor|farol_lampada|lanterna_fundo)$/;
for(const p of D.pecas){
  if(usadas.has(p.id)){const {id,mat,n,t,w,nf,eu}=p;saida.push({id,mat,n,t,w,...(nf?{nf}:{}),p:fatia(p.p,n*6),q:fatia(p.q,n*(nf?6:3)),a:fatia(p.a,n),...(p.u!==undefined?{u:fatia(p.u,n*4),...(eu?{eu}:{})}:{}),i:fatia(p.i,t*w)});continue}
  antes+=p.t/3;if(FORA.test(p.id))continue;
  const q=le(p.p,p.n,3,2,Int16Array),N=p.nf?le(p.q,p.n,3,2,Int16Array):le(p.q,p.n,3,1,Int8Array),A=le(p.a,p.n,1,1,Uint8Array),I=Uint32Array.from(le(p.i,p.t,1,p.w,p.w===2?Uint16Array:Uint32Array)),f=Float32Array.from(q,v=>v/20);
  const [r]=MS.simplify(I,f,3,0,ERRO/MS.getScale(f,3),[]),mapa=new Map(),k=p.nf?127/16000:1;
  for(const i of r){if(!mapa.has(i)){mapa.set(i,pos.length/3);pos.push(q[i*3],q[i*3+1],q[i*3+2]);nor.push(...[0,1,2].map(e=>Math.round(N[i*3+e]*k)));luz.push(A[i])}idx.push(mapa.get(i))}}
const n=pos.length/3,w=n<65536?2:4;saida.push({id:'base',mat:'base',n,t:idx.length,w,p:guarda(pos,3,Int16Array),q:guarda(nor,3,Int8Array),a:guarda(luz,1,Uint8Array),i:guarda(idx,1,w===2?Uint16Array:Uint32Array)});
const txt=`(window.CARENAGENS=window.CARENAGENS||{})[${JSON.stringify(moto+'-freios')}]=${JSON.stringify({pecas:saida,chao:{...D.chao,d:fatia(D.chao.d,D.chao.w*D.chao.h)},bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})};\n`;
writeFileSync(new URL(`../${moto}/modelo.js`,import.meta.url),txt);
console.log(moto,saida.length,'malhas; resto da moto de',antes,'para',idx.length/3,'triângulos;',(txt.length/1e6).toFixed(1),'MB');
