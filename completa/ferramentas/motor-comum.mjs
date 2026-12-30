// Peças comuns aos geradores de motor da Moto completa: lê um motor na Vista explodida do site e grava no formato que cena.js abre.
import {createRequire} from 'node:module';import {writeFileSync} from 'node:fs';import {deflateRawSync} from 'node:zlib';import {spawn} from 'node:child_process';
/* moto: o código da área Motor (160, 110, 125...). Precisa do Playwright: NODE_PATH=$(npm root -g) */
export async function le(moto){
const {chromium}=createRequire(process.env.NODE_PATH+'/')('playwright'),porta=8800+Math.floor(Math.random()*90),sv=spawn('python3',['-m','http.server',porta],{stdio:'ignore'});await new Promise(r=>setTimeout(r,800));
const b=await chromium.launch();let U;
try{const p=await b.newPage({viewport:{width:900,height:600},reducedMotion:'reduce'});p.on('pageerror',e=>console.log('ERRO',e.message));
  await p.goto(`http://localhost:${porta}/index.html?moto=${moto}#explodida`);await p.waitForFunction(()=>window.DESMONTA&&document.querySelector('.ex-barra input'),null,{timeout:90000});await p.waitForTimeout(2500);
  U=await p.evaluate(async()=>{const P=window.__motor.P,g=document.querySelector('.ex-barra input'),us=window.DESMONTA.unidades(),b64=a=>{let s='';const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
    /* no lugar: as matrizes saem com o motor fechado */g.value=0;g.oninput();await new Promise(r=>setTimeout(r,900));
    const lista=us.map(u=>({k:u.k,x:u.x?.id||null,n:window.DESMONTA.nome(u),ms:(u.m?[[u.k,u.m]]:u.ids.map(i=>[i,P[i].o])).map(([id,m])=>{m.updateWorldMatrix(true,false);const a=m.geometry.attributes;return {id,g:m.geometry.uuid,m:m.matrixWorld.elements.slice(),eixo:m.material.userData.eixoZ?.value||0,geo:{p:b64(Float32Array.from(a.position.array)),q:b64(Float32Array.from(a.normal.array,x=>a.normal.array instanceof Int8Array?x/127:x)),c:b64(Float32Array.from(a.color.array)),a:b64(/* a corrente de comando não tem acabamento no site: aço */a.acab?Float32Array.from(a.acab.array):Float32Array.from({length:a.position.count*4},(_,i)=>[1,.33,.12,.3][i%4])),o:b64(a.ao?Float32Array.from(a.ao.array):new Float32Array(a.position.count).fill(235)),i:b64(Uint32Array.from(m.geometry.index.array))}}})}));
    g.value=1000;g.oninput();await new Promise(r=>setTimeout(r,900));g.value=1000;g.oninput();await new Promise(r=>setTimeout(r,200));us.forEach((u,i)=>lista[i].off=u.off?u.off.toArray():[0,0,0]);return lista})}finally{await b.close();sv.kill()}
return U}
/* Motor do site: X à esquerda, Y para cima, Z para a frente. Moto (em metros, como as Carenagens): x para a frente, y para cima, z à direita */
export const vira=([x,y,z])=>[z,y,-x];
/* pecas: [{id,x,n,geo do site (m), sai em mm da moto}]; vira: ponto do virabrequim na moto, em mm */
export function grava(U,centro,saida){
const F=(s,T)=>{const x=Buffer.from(s,'base64');return new T(x.buffer.slice(x.byteOffset,x.byteOffset+x.length))},blocos=[];let onde=0,tri=0;
/* cada valor guardado como diferença para o anterior, com os bytes separados: comprime muito melhor */
const guarda=(l,n,T)=>{const q=l.length/n,o=new T(l.length);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const x=l[i*n+k];o[k*q+i]=x-a;a=x}}const u=new Uint8Array(o.buffer),L=T.BYTES_PER_ELEMENT,r=Buffer.alloc(u.length);for(let i=0;i<o.length;i++)for(let k=0;k<L;k++)r[k*o.length+i]=u[i*L+k];blocos.push(r);const e=onde;onde+=r.length;return e};
const formas=[],feitas=new Map(),paleta=[],pk=new Map();
function forma(m){const G=m.geo,I0=F(G.i,Uint32Array),P0=F(G.p,Float32Array),N0=F(G.q,Float32Array),C0=F(G.c,Float32Array),A0=F(G.a,Float32Array),O0=F(G.o,Float32Array),novo=new Map(),I=[],P=[],N=[],C=[],O=[];
  for(const v of I0){if(!novo.has(v)){novo.set(v,novo.size);P.push(P0[v*3],P0[v*3+1],P0[v*3+2]);const L=Math.hypot(N0[v*3],N0[v*3+1],N0[v*3+2])||1;N.push(...[0,1,2].map(e=>Math.round(N0[v*3+e]/L*127)));O.push(O0[v]);
      const c=[...C0.slice(v*3,v*3+3),...A0.slice(v*4,v*4+4)].map(x=>+x.toFixed(4)),k=c.join();if(!pk.has(k)){pk.set(k,paleta.length);paleta.push(c)}C.push(pk.get(k))}I.push(novo.get(v))}
  const lo=[0,1,2].map(e=>{let x=1e9;for(let i=e;i<P.length;i+=3)x=Math.min(x,P[i]);return x}),hi=[0,1,2].map(e=>{let x=-1e9;for(let i=e;i<P.length;i+=3)x=Math.max(x,P[i]);return x}),esc=Math.max(...hi.map((h,e)=>h-lo[e]))/65534||1,n=P.length/3,w=n<65536?2:4,chave=m.eixo+I.length+','+P.slice(0,60).map(x=>x.toFixed(3)).join()+P.slice(-60).map(x=>x.toFixed(3)).join()+C.slice(0,50);
  if(feitas.has(chave))return feitas.get(chave);tri+=I.length/3;
  const f={n,t:I.length,w,z:m.eixo,e:esc,m:lo.map(x=>+x.toFixed(4)),p:guarda(P.map((x,i)=>Math.round((x-lo[i%3])/esc)-32767),3,Int16Array),q:guarda(N,3,Int8Array),c:guarda(C,1,Uint8Array),a:guarda(O,1,Uint8Array),i:guarda(I,1,w===2?Uint16Array:Uint32Array)};formas.push(f);feitas.set(chave,formas.length-1);return formas.length-1}
const pecas=[];
for(const u of U)for(const m of u.ms){const e=m.m,col=[0,4,8].map(k=>vira([e[k],e[k+1],e[k+2]])),t=vira([e[12],e[13],e[14]]);t[0]+=centro[0];t[1]+=centro[1];t[2]+=centro[2]||0;
  pecas.push({id:'m_'+m.id,x:u.x,n:u.n,f:forma(m),m:[...col.flat(),...t].map(x=>+x.toFixed(5)),sai:vira(u.off).map(Math.round)})}
if(paleta.length>255)throw Error('cores demais: '+paleta.length);
writeFileSync(saida,'window.COMPLETA_MOTOR='+JSON.stringify({pecas,formas,paleta,bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})+';\n');
console.log(pecas.length,'peças',formas.length,'formas',tri,'triângulos,',paleta.length,'acabamentos');

}
