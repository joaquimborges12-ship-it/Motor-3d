// O que toda moto usa: guardar as peças, calcular a luz que chega em cada ponto e gravar o arquivo do modelo.
import {writeFileSync} from 'fs';
import {deflateRawSync} from 'zlib';
import {acabamento,contorno,curva,distancia,grade,Malha,lim,mix,suave} from './geo.mjs';
import {ocluir} from './sombra.mjs';
export function nova(){
  const pecas=[],poe=(id,mat,m,angulo)=>pecas.push({id,mat,...acabamento(m,angulo)});
  return {pecas,poe,par:(id,mat,m,angulo)=>{poe(id+'_d',mat,m,angulo);poe(id+'_e',mat,m.espelhada(),angulo)},solta:(id,mat,m,a)=>({id,mat,...acabamento(m,a)})};
}
/* Vinco: sobe ou desce `amp` mm do lado escolhido de uma linha, em `larg` px. */
export const vinco=(linha,amp,larg)=>(u,v)=>{const [d,s]=distancia([u,v],linha,false);return amp*suave(-larg/2,larg/2,d*s)};
/* Meia peça vista de frente, com z positivo ou negativo, vira a peça inteira. */
export const esp=l=>[...l,...[...l].reverse().filter(p=>Math.abs(p[0])>.01).map(p=>[-p[0],...p.slice(1)])];
export async function grava(nome,pecas,comAdesivo=/^aba|^tampa_lateral|^bico/){
const {ao,chao}=await ocluir(pecas,/lente|lente_|espelho[-1]/);
/* Posições em passos de 0,05 mm, guardadas como diferença para o ponto anterior, tudo num bloco só comprimido. */
const blocos=[];let onde=0,tri=0;
const guarda=(lista,n,Tipo)=>{const q=lista.length/n,o=new Tipo(lista.length);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const x=lista[i*n+k];o[k*q+i]=x-a;a=x}}
  const b=new Uint8Array(o.buffer),L=o.BYTES_PER_ELEMENT,r=Buffer.alloc(b.length);for(let i=0;i<o.length;i++)for(let k=0;k<L;k++)r[k*o.length+i]=b[i*L+k];blocos.push(r);const e=onde;onde+=r.length;return e};
const saida=pecas.map((p,j)=>{tri+=p.idx.length/3;const n=p.pos.length/3,w=n<65536?2:4;return {id:p.id,mat:p.mat,n,t:p.idx.length,w,p:guarda(p.pos.map((x,i)=>Math.round((x-(i%3===0?660:i%3===1?560:0))*20)),3,Int16Array),q:guarda(p.nor.map(x=>Math.round(x*127)),3,Int8Array),a:guarda(ao[j],1,Uint8Array),...(comAdesivo.test(p.id)?{u:guarda(p.uv.map(x=>Math.round(x*20)),2,Int16Array)}:/faixa_|visor/.test(p.mat)?{u:guarda(p.uv.map(x=>Math.round(x*4000)),2,Int16Array),eu:4000}:{}),i:guarda(p.idx,1,w===2?Uint16Array:Uint32Array)}});
const cg={...chao,d:guarda(chao.d,1,Uint8Array)};
writeFileSync(new URL('../'+nome+'.js',import.meta.url),'(window.CARENAGENS=window.CARENAGENS||{})['+JSON.stringify(nome)+']='+JSON.stringify({pecas:saida,chao:cg,bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})+';\n');
console.log(nome,pecas.length,'peças',tri,'triângulos');
}
/* Tanque: `perfil` diz a largura (0 a 1) em cada altura, do topo (0) até embaixo (1). Curvas em função de u. */
export function tanque({de,ate,topo,baixo,larg,perfil,P,nu=70}){
  const g=curva(perfil.map(p=>[Math.sqrt(p[0]),p[1]])),f=q=>g(Math.sqrt(Math.max(0,q))),n=30,q=Array.from({length:n+1},(_,i)=>(i/n)**1.7);
  const m=new Malha().junta(grade((s,t)=>{const u=mix(de,ate,s),k=Math.round(t*2*n)-n,a=q[Math.abs(k)],z=Math.sign(k)*larg(u)*f(a);return P(u,mix(topo(u),baixo(u),a),z)},nu,2*n,{tampa:true}));
  m.z=(u,v)=>u<de||u>ate?0:larg(u)*f((v-topo(u))/(baixo(u)-topo(u)));return m; // meia largura do tanque num ponto da foto, para as abas não entrarem nele
}
/* Linha de vinco lisa, para medir distância e para o painel pôr pontos em cima dela */
export const linha=(pts,passo=3)=>contorno(pts,passo,false);
/* Lado de uma linha, em px: positivo à direita de quem anda por ela */
export const ladoDe=l=>(u,v)=>{const [d,s]=distancia([u,v],l,false);return d*s};
export const maior=(a,b,k=4)=>{const h=lim(.5+.5*(a-b)/k);return mix(b,a,h)+k*h*(1-h)};
/* Para-lama dianteiro: linha do meio (cx,cy), meia largura (cw) e quanto a borda desce (cd), tudo em mm ao longo de s (0 atrás, 1 na ponta).
   `perfil`: [fração, largura, descida]. Antes de `vira`, a peça fica em pé atrás das bengalas. */
export function paralama({linha,larg,desce,perfil,vira=.42,crista=()=>0,esp:es=3.2,nu=100,nv=44}){
  const s0=linha.map(p=>p[0]),cx=curva(linha.map(p=>[p[0],p[1]])),cy=curva(linha.map(p=>[p[0],p[2]])),cw=curva(larg),cd=curva(desce),pz=curva(perfil.map(p=>[p[0],p[1]])),pd=curva(perfil.map(p=>[p[0],p[2]]));
  const P=(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),tr=1-suave(vira-.06,vira+.06,s),d=cd(s)*pd(b);return [cx(s)+tr*d*.8-(s>.97?b**4*8:0),cy(s)-d*(1-tr*.75)+crista(s,b),Math.sign(a)*cw(s)*pz(b)]};
  const m=grade(P,nu,nv);m.junta(grade((s,t)=>{const p=P(s,t);return [p[0],p[1]-es,p[2]*.985]},nu>>1,nv>>1));
  for(const t of [0,1])m.junta(grade((s,k)=>{const p=P(s,t);return [p[0],p[1]-es*k,p[2]*mix(1,.985,k)]},nu,1));
  for(const s of [0,1])m.junta(grade((t,k)=>{const p=P(s,t);return [p[0],p[1]-es*k,p[2]*mix(1,.985,k)]},nv,1));
  m.P=P;return m;
}
