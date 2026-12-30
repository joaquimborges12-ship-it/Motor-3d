// Procura peças que se atravessam e peças soltas no ar na moto montada.
// Uso: node completa/ferramentas/atravessa.mjs moto.json [menor tamanho em mm, 8]     moto.json = {malha:{p:[x,y,z...] em mm, i:[índices]}}, tirado da tela com todas as malhas à vista.
// Precisa de npm install em carenagens/gerador.
import {readFileSync} from 'fs';import {createRequire} from 'module';
const pede=createRequire(new URL('../../carenagens/gerador/base.mjs',import.meta.url)),T=await import(pede.resolve('three').replace('three.cjs','three.module.js')),{MeshBVH}=await import(pede.resolve('three-mesh-bvh').replace('index.umd.cjs','index.module.js'));
const M=JSON.parse(readFileSync(process.argv[2],'utf8')),MIN=+(process.argv[3]||8),L=[],I=new T.Matrix4();
for(const n in M){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(M[n].p),3));g.setIndex(new T.BufferAttribute(new Uint32Array(M[n].i),1));g.computeBoundingBox();g.boundsTree=new MeshBVH(g);L.push({n,g,b:g.boundingBox})}
console.warn=()=>{};
const LINHA=new T.Line3();
const out=[],toca=new Map(L.map(x=>[x.n,0]));const c=new T.Vector3();
for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){const A=L[a],B=L[b];if(!A.b.clone().expandByScalar(1.5).intersectsBox(B.b))continue;let q=0;const cx=new T.Box3();
  A.g.boundsTree.bvhcast(B.g.boundsTree,I,{intersectsTriangles(t1,t2){if(!t1.intersectsTriangle(t2,LINHA))return false;q++;if(LINHA.start.lengthSq()+LINHA.end.lengthSq()>1){cx.expandByPoint(LINHA.start);cx.expandByPoint(LINHA.end)}return false}});
  if(q){toca.set(A.n,1);toca.set(B.n,1);const s=cx.getSize(c),d=Math.max(s.x,s.y,s.z);if(d>=MIN)out.push([Math.round(d),A.n,B.n,cx.getCenter(new T.Vector3()).toArray().map(Math.round).join()])}}
out.sort((a,b)=>b[0]-a[0]);for(const o of out)console.log(o.join('\t'));
/* solta: nenhuma outra malha a menos de 1,5 mm */
for(const A of L)if(!toca.get(A.n)){let d=1e9,q='';const P=A.g.attributes.position,k=Math.max(1,Math.floor(P.count/200)),r={};for(const B of L){if(B===A||A.b.distanceToPoint(B.b.clampPoint(A.b.getCenter(c),new T.Vector3()))>40)continue;for(let i=0;i<P.count;i+=k){const h=B.g.boundsTree.closestPointToPoint(c.fromBufferAttribute(P,i),r,0,d);if(h&&h.distance<d){d=h.distance;q=B.n}}}if(d>1.5)console.log('SOLTA\t'+A.n+'\t'+q+'\t'+d.toFixed(1)+' mm')}
