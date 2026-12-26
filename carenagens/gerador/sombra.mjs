// Quanto de luz do ambiente chega em cada ponto da moto (0 a 255) e a sombra dela no chão.
// Calculado uma vez, aqui, por raios, dividido entre os núcleos. RAIOS=0 pula a conta (para testar formas depressa).
import {BufferGeometry,BufferAttribute,Ray,DoubleSide} from 'three';
import {MeshBVH} from 'three-mesh-bvh';
import {Worker,isMainThread,parentPort,workerData} from 'worker_threads';
import {availableParallelism} from 'os';
const RAIOS=+(process.env.RAIOS??40),ALC=420,CH={w:200,h:104,x0:-620,x1:1980,z0:-676,z1:676};
/* direções em volta da normal, mais juntas perto dela; o giro muda de ponto a ponto */
const dir=n=>Array.from({length:n},(_,i)=>{const r=Math.sqrt((i+.5)/n),f=i*2.399963;return [r*Math.cos(f),r*Math.sin(f),Math.sqrt(1-r*r)]});
function conta({pos,idx,fila,pontos}){
  const g=new BufferGeometry();g.setAttribute('position',new BufferAttribute(pos,3));g.setIndex(new BufferAttribute(new Uint32Array(idx),1)); // cópia: a árvore reordena os índices
  const bvh=new MeshBVH(g),ray=new Ray(),o=ray.origin,d=ray.direction,D=dir(RAIOS),L=dir(RAIOS*3);
  const luz=(x,y,z,nx,ny,nz,giro,L,alc,chao)=>{const s=nz<0?-1:1,a=-1/(s+nz),b=nx*ny*a,T=[1+s*nx*nx*a,s*b,-s*nx],B=[b,s+ny*ny*a,-ny],c=Math.cos(giro),e=Math.sin(giro);let v=0;
    for(const [p,q,r] of L){const u=p*c-q*e,w=p*e+q*c;d.set(T[0]*u+B[0]*w+nx*r,T[1]*u+B[1]*w+ny*r,T[2]*u+B[2]*w+nz*r);o.set(x+nx*1.2+d.x*.6,y+ny*1.2+d.y*.6,z+nz*1.2+d.z*.6);const h=bvh.raycastFirst(ray,DoubleSide,0,alc);
      let k=h?Math.min(1,(h.distance/alc)**.8)*.9:1;if(chao&&d.y<0){const t=-o.y/d.y;if(!h||t<h.distance)k=Math.min(k,.45+.4*Math.min(1,t/700))}v+=k}return Math.round(255*v/L.length)};
  const N=pontos.length/6;
  for(;;){const i0=Atomics.add(fila,0,500);if(i0>=N+CH.w*CH.h)return;
    for(let i=i0;i<Math.min(i0+500,N+CH.w*CH.h);i++){if(i<N){const p=pontos.subarray(i*6,i*6+6);const g=(i*2.17)%6.28;/* algumas malhas têm a normal para dentro: vale o lado mais aberto */fila[i+1]=Math.max(luz(p[0],p[1],p[2],p[3],p[4],p[5],g,D,ALC,true),luz(p[0],p[1],p[2],-p[3],-p[4],-p[5],g,D,ALC,true))}
      else{const k=i-N,a=k%CH.w,b=Math.floor(k/CH.w);fila[i+1]=255-luz(CH.x0+(CH.x1-CH.x0)*(a+.5)/CH.w,0,CH.z0+(CH.z1-CH.z0)*(b+.5)/CH.h,0,1,0,((a*7+b*13)%17)*.37,L,1500,false)}}}
}
if(!isMainThread){conta(workerData);parentPort.postMessage(1)}
export async function ocluir(pecas,fora,so=null){
  if(!RAIOS)return {ao:pecas.map(p=>new Array(p.pos.length/3).fill(215)),chao:{...CH,d:new Array(CH.w*CH.h).fill(0)}};
  const part=(T,n)=>new T(new SharedArrayBuffer(n*4));let np=0,ni=0;for(const p of pecas)if(!fora.test(p.id)){np+=p.pos.length;ni+=p.idx.length}
  const pos=part(Float32Array,np),idx=part(Uint32Array,ni);let a=0,b=0;
  for(const p of pecas){if(fora.test(p.id))continue;const v=a/3;for(const x of p.pos)pos[a++]=x;for(const i of p.idx)idx[b++]=v+i}
  /* pontos iguais entram uma vez só na conta */
  const lista=[],onde=pecas.map(p=>{const c=new Map(),r=[];if(so&&!so.test(p.id))return null;for(let i=0;i<p.pos.length;i+=3){const q=p.nor.slice(i,i+3),k=[p.pos[i]*4,p.pos[i+1]*4,p.pos[i+2]*4,q[0]*8,q[1]*8,q[2]*8].map(Math.round).join();if(!c.has(k)){c.set(k,lista.length/6);lista.push(p.pos[i],p.pos[i+1],p.pos[i+2],...q)}r.push(c.get(k))}return r});
  const pontos=part(Float32Array,lista.length);pontos.set(lista);const N=lista.length/6,fila=part(Int32Array,N+CH.w*CH.h+1);
  await Promise.all(Array.from({length:availableParallelism()},()=>new Promise((ok,erro)=>new Worker(new URL(import.meta.url),{workerData:{pos,idx,pontos,fila}}).on('message',ok).on('error',erro))));
  const ao=pecas.map((p,j)=>{if(!onde[j])return null;const n=p.pos.length/3,r=onde[j].map(k=>fila[k+1]);
    /* alisa entre vizinhos da mesma face, para tirar o granulado */
    for(let volta=0;volta<2;volta++){const s=new Float32Array(n),c=new Float32Array(n);for(let i=0;i<p.idx.length;i+=3){const t=[p.idx[i],p.idx[i+1],p.idx[i+2]],m=(r[t[0]]+r[t[1]]+r[t[2]])/3;for(const v of t){s[v]+=m;c[v]++}}for(let i=0;i<n;i++)if(c[i])r[i]=Math.round(r[i]*.4+s[i]/c[i]*.6)}
    return r});
  /* chão: borra o granulado e some nas beiradas */
  let c=Array.from(fila.slice(N+1));for(let k=0;k<3;k++)c=c.map((v,i)=>{const x=i%CH.w,y=Math.floor(i/CH.w);let s=0,q=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const X=x+a,Y=y+b;if(X<0||Y<0||X>=CH.w||Y>=CH.h)continue;const p=a||b?.5:1;s+=c[Y*CH.w+X]*p;q+=p}return s/q});
  c=c.map((v,i)=>{const x=(i%CH.w+.5)/CH.w*2-1,y=(Math.floor(i/CH.w)+.5)/CH.h*2-1,b=(1-x**6)*(1-y*y*y*y),f=Math.max(0,v-14)*b;return Math.min(235,Math.round(f*(.75+f/420)))});
  return {ao,chao:{...CH,d:c}};
}
