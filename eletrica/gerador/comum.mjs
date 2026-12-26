// O que as motos da área Elétrica têm em comum: ler ponto em foto, linhas de contorno, rodas e o motor que vem da área Motor do site.
import {readFileSync} from 'fs';
import {inflateRawSync} from 'zlib';
import {tubo,torno,contorno,curva,Malha,soma,sub,dot,cruz} from '../../carenagens/gerador/geo.mjs';
export const TAU=2*Math.PI,LD=[1,-1];
export const J=(...l)=>{const m=new Malha();l.flat(9).forEach(x=>m.junta(x));return m};
/* Curvas de x, y e z ao longo de uma lista de pontos */
export const trilho=l=>{const n=l.length-1,c=[0,1,2].map(e=>curva(l.map((p,i)=>[i/n,p[e]])));return s=>c.map(f=>f(s))};
/* Por onde passa um vinco ou uma borda da gaiola depois de alisada (a mesma regra do casco), para desenhar a linha do contorno em cima dela */
export function risca(q,nomes,canto={},vezes=3){
  let l=nomes.map(n=>[q[n],canto[n]>=2]);
  for(let k=0;k<vezes;k++){const o=[];l.forEach(([p,c],i)=>{const a=l[i-1],b=l[i+1];o.push([a&&b&&!c?p.map((x,e)=>.75*x+.125*(a[0][e]+b[0][e])):p,c]);if(b)o.push([p.map((x,e)=>(x+b[0][e])/2),false])});l=o}
  return l.map(x=>x[0]);
}
/* Linhas dos dois lados da moto. O nome f_linha_ diz à tela para desenhar mais forte que o vidro. */
export const poda=(p,tol=.35)=>{const fica=new Set([0,p.length-1]),vai=(a,b)=>{let m=0,k=-1;const ab=sub(p[b],p[a]),L=dot(ab,ab)||1;for(let i=a+1;i<b;i++){const t=Math.max(0,Math.min(1,dot(sub(p[i],p[a]),ab)/L)),q=Math.hypot(...sub(p[i],soma(p[a],ab,t)));if(q>m){m=q;k=i}}if(m>tol){fica.add(k);vai(a,k);vai(k,b)}};vai(0,p.length-1);return [...fica].sort((a,b)=>a-b).map(i=>p[i])};
export const riscos=(listas,r=1.3)=>J(...listas.map(l=>poda(l)).flatMap(l=>LD.map(s=>tubo(l.map(p=>[p[0],p[1],p[2]*s]),r,{lados:5,passo:400}))));
/* naFoto(k,u,v,z): ponto da foto k que está à distância z do meio da moto. noGuidao: o mesmo para o que vira com o guidão, já com o guidão reto. */
export function abreFotos(FOTOS,EIXO){
  const raio=(k,u,v)=>{const F=FOTOS[k],a=[(u-F.c[0])/F.f,(v-F.c[1])/F.f,1];return [F.p,[0,1,2].map(j=>F.R[0][j]*a[0]+F.R[1][j]*a[1]+F.R[2][j]*a[2])]};
  const gira=(p,g)=>{const c=Math.cos(g),s=Math.sin(g),k=dot(EIXO.d,p),x=cruz(EIXO.d,p);return p.map((v,i)=>v*c+x[i]*s+EIXO.d[i]*k*(1-c))};
  const ate=(p,d,z)=>{const t=(z-p[2])/d[2];return [p[0]+d[0]*t,p[1]+d[1]*t,z]};
  return {naFoto:(k,u,v,z=0)=>ate(...raio(k,u,v),z),noGuidao:(k,u,v,z=0)=>{const [p,d]=raio(k,u,v),g=-FOTOS[k].giro;return ate(soma(gira(sub(p,EIXO.p),g),EIXO.p),gira(d,g),z)}};
}
/* Roda de raios. add: guarda a peça; R: raio de fora; w: largura do pneu */
export function roda(add,nome,c,R,w,aro,cubo,larg){
  const Zd=[0,0,1],h=R-aro,pf=contorno([[0,R],[w*.45,R-2.5],[w*.8,R-10],[w*.98,R-h*.42],[w*.92,aro+h*.25],[w*.62,aro-1]],7,false);
  add('pneu_'+nome,'pneu',torno(c,Zd,[...[...pf].reverse().map(p=>[p[1],-p[0]]),...pf.slice(1).map(p=>[p[1],p[0]])],72),40);
  const l=w*.62;add('aro_'+nome,'polido',torno(c,Zd,[[aro+4,-l],[aro-1,-l-1],[aro-7,-l+3],[aro-9,-l+9],[aro-13,-6],[aro-13,6],[aro-9,l-9],[aro-7,l-3],[aro-1,l+1],[aro+4,l]],72),40);
  const s=new Malha();for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,z=(i%2?1:-1)*larg*.42,ga=g+(i%4<2?1:-1)*.62;s.junta(tubo([[c[0]+(cubo-4)*Math.cos(ga),c[1]+(cubo-4)*Math.sin(ga),z],[c[0]+(aro-12)*Math.cos(g),c[1]+(aro-12)*Math.sin(g),z*.12]],1.6,{lados:4}))}
  add('raios_'+nome,'inox',s,70);
  add('cubo_'+nome,'fundido',torno(c,Zd,[[0,-larg*.62],[16,-larg*.62],[18,-larg*.5],[cubo-3,-larg*.5],[cubo,-larg*.46],[cubo,-larg*.36],[cubo*.82,-larg*.3],[cubo*.78,larg*.3],[cubo,larg*.36],[cubo,larg*.46],[cubo-6,larg*.5],[20,larg*.6],[0,larg*.62]],40),34);
}
/* Peças do motor da área Motor do site, já na posição da moto. arquivo: motor-modelo-*.js; VIRA: centro do virabrequim.
   No modelo do motor X é a esquerda, -Y a frente e Z para cima. `ids`: {id da peça no motor: [id novo, material]} */
export function abreMotor(arquivo,VIRA){
  const c={};new Function('window',readFileSync(new URL('../../'+arquivo,import.meta.url),'utf8'))(c);
  const {formas,pecas}=c.MOTOR,bruto=inflateRawSync(Buffer.from(c.MOTOR.bin,'base64'));
  const abre=(off,qtd,n,larg,Tipo)=>{const tot=qtd*n,u=new Uint8Array(tot*larg);for(let i=0;i<tot;i++)for(let k=0;k<larg;k++)u[i*larg+k]=bruto[off+k*tot+i];
    const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let p=0;for(let i=0;i<qtd;i++){p+=d[k*qtd+i];o[i*n+k]=p;p=o[i*n+k]}}return o};
  return ids=>Object.entries(ids).map(([de,[id,mat]])=>{const p=pecas.find(p=>p.id===de);if(!p)throw new Error('peça do motor: '+de);
    const f=formas[p.f],q=abre(f.p,f.v,3,2,Int16Array),n=abre(f.n,f.v,3,1,Int8Array),i=abre(f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),m=p.m,pos=[],nor=[];
    for(let k=0;k<f.v;k++){const a=[0,1,2].map(e=>(q[k*3+e]+32767)*f.e+f.m[e]),b=[0,1,2].map(e=>n[k*3+e]/127),A=[0,1,2].map(e=>m[e]*a[0]+m[4+e]*a[1]+m[8+e]*a[2]+m[12+e]),B=[0,1,2].map(e=>m[e]*b[0]+m[4+e]*b[1]+m[8+e]*b[2]);
      pos.push(VIRA[0]-A[1],VIRA[1]+A[2],-A[0]);nor.push(-B[1],B[2],-B[0])}
    return {id,mat,pos,nor,uv:new Array(f.v*2).fill(0),idx:[...i]}});
}
