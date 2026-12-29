// O que toda moto usa: guardar as peças, calcular a luz que chega em cada ponto e gravar o arquivo do modelo.
import {writeFileSync} from 'fs';
import {deflateRawSync} from 'zlib';
import {acabamento,contorno,curva,distancia,grade,Malha,lim,mix,soma,suave,tubo} from './geo.mjs';
import {ocluir} from './sombra.mjs';
export function nova(){
  const pecas=[],poe=(id,mat,m,angulo)=>pecas.push({id,mat,...acabamento(m,angulo)});
  return {pecas,poe,par:(id,mat,m,angulo)=>{poe(id+'_d',mat,m,angulo);poe(id+'_e',mat,m.espelhada(),angulo)},solta:(id,mat,m,a)=>({id,mat,...acabamento(m,a)})};
}
/* Vinco: sobe ou desce `amp` mm do lado escolhido de uma linha, em `larg` px. */
export const vinco=(linha,amp,larg)=>(u,v)=>{const [d,s]=distancia([u,v],linha,false);return amp*suave(-larg/2,larg/2,d*s)};
/* Meia peça vista de frente, com z positivo ou negativo, vira a peça inteira. */
export const esp=l=>[...l,...[...l].reverse().filter(p=>Math.abs(p[0])>.01).map(p=>[-p[0],...p.slice(1)])];
export async function grava(nome,pecas,comAdesivo=/^aba|^tampa_lateral|^bico/,fina=false){
/* nas Pops, a seta e a placa não gravam sombra: viravam mancha escura na peça vista sozinha */
const fora=/^pop/.test(nome)?/lente|visor_painel|espelho([-1]|_[de]$)|pisca|r_placa/:/lente|visor_painel|espelho([-1]|_[de]$)/,tem=l=>l.filter(v=>pecas.some(p=>p.id.endsWith('_'+v))),freios=tem(['es','ex']),protetores=tem(['pa','pb']),
  /* cada versão da moto é a lista dos finais que ela NÃO usa: _es/_ex pelo freio, _pa/_pb pelo protetor de pernas */
  V=(freios.length>1?freios:['']).flatMap(a=>(protetores.length>1?protetores:['']).map(b=>[...freios.filter(x=>a&&x!==a),...protetores.filter(x=>b&&x!==b)]));let ao,chao;
if(V.length>1){ /* duas versões na mesma moto: cada uma recebe só a sombra das suas peças; nas peças comuns vale o lado mais claro */
  ao=pecas.map(()=>null);for(const sai of V){const quais=pecas.map((p,i)=>i).filter(i=>!sai.some(w=>pecas[i].id.endsWith('_'+w))),r=await ocluir(quais.map(i=>pecas[i]),fora);chao||=r.chao;quais.forEach((i,k)=>{const a=ao[i];ao[i]=a?a.map((x,j)=>Math.max(x,r.ao[k][j])):r.ao[k]})}}
else{ /* Peça com final _v16 ou _v25 (ou _a1618, _a1921: anos) só aparece em parte dos anos: cada versão recebe a luz como se a outra não existisse */
  const N=/_v25$|_a(18|19)21(_[de])?$/;({ao,chao}=await ocluir(pecas.filter(p=>!N.test(p.id)),fora));
  if(pecas.some(p=>N.test(p.id))){const l=pecas.filter(p=>!/_v16$|_a16\d\d(_[de])?$/.test(p.id)),o=await ocluir(l,fora,N),q=[...ao];ao=[];for(const p of pecas)ao.push(N.test(p.id)?o.ao[l.indexOf(p)]:q.shift())}}
/* Para-lama da frente numa peça só: a sombra das vizinhas fica mais leve, senão vira mancha quando a peça aparece sozinha */
if(/^pop|^bros150|^biz125-20(06|11)/.test(nome))pecas.forEach((p,j)=>{if(p.id==='paralama_dianteiro')ao[j]=Array.from(ao[j],x=>x<228?Math.round(x+(228-x)*.65):x)});
empacota(nome,pecas,ao,chao,comAdesivo,fina)}
/* Grava as malhas já com a luz pronta. `arquivo` muda o lugar. */
export function empacota(nome,pecas,ao,chao,comAdesivo=/^aba|^tampa_lateral|^bico/,fina=false,arquivo=new URL('../'+nome+'.js',import.meta.url)){
/* Posições em passos de 0,05 mm, guardadas como diferença para o ponto anterior, tudo num bloco só comprimido. */
const blocos=[];let onde=0,tri=0;
const guarda=(lista,n,Tipo)=>{const q=lista.length/n,o=new Tipo(lista.length);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const x=lista[i*n+k];o[k*q+i]=x-a;a=x}}
  const b=new Uint8Array(o.buffer),L=o.BYTES_PER_ELEMENT,r=Buffer.alloc(b.length);for(let i=0;i<o.length;i++)for(let k=0;k<L;k++)r[k*o.length+i]=b[i*L+k];blocos.push(r);const e=onde;onde+=r.length;return e};
const saida=pecas.map((p,j)=>{tri+=p.idx.length/3;const n=p.pos.length/3,w=n<65536?2:4,fi=fina.test?fina.test(p.id):fina;return {id:p.id,mat:p.mat,n,t:p.idx.length,w,p:guarda(p.pos.map((x,i)=>Math.round((x-(i%3===0?660:i%3===1?560:0))*20)),3,Int16Array),q:guarda(p.nor.map(x=>Math.round(x*(fi?16000:127))),3,fi?Int16Array:Int8Array),...(fi?{nf:1}:{}),a:guarda(ao[j],1,Uint8Array),...(comAdesivo.test(p.id)?{u:guarda(p.uv.map(x=>Math.round(x*20)),2,Int16Array)}:/faixa_|visor/.test(p.mat)?{u:guarda(p.uv.map(x=>Math.round(x*4000)),2,Int16Array),eu:4000}:{}),i:guarda(p.idx,1,w===2?Uint16Array:Uint32Array)}});
const cg={...chao,d:guarda(chao.d,1,Uint8Array)};
writeFileSync(arquivo,'(window.CARENAGENS=window.CARENAGENS||{})['+JSON.stringify(nome)+']='+JSON.stringify({pecas:saida,chao:cg,bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})+';\n');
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

/* Banco: topo, costura de baixo e meia largura ao longo de u. `degrau`: até onde a borda de cima é mais chata. */
export function banco({de,ate,topo,baixo,larg,P,k=.56,frente=.3}){
  const S=(s,t)=>{const u=mix(de,ate,s),a=mix(-1,1,t),b=Math.abs(a),A=P(u,topo(u),0),B=P(u,baixo(u),0),w=larg(u),H=A[1]-B[1];let z,y;
    if(b<k){const q=b/k;z=q*w*.74;y=A[1]-q**3*5}else{const q=(b-k)/(1-k),g=q*Math.PI/2;z=w*(.74+.26*Math.sin(g)**.8)+Math.sin(q*Math.PI)*3;y=A[1]-5-(H-5)*(1-Math.cos(g))**.9}return [A[0],y,Math.sign(a)*z]};
  const m=new Malha().junta(grade(S,110,46)),y0=P(de,baixo(de),0)[1],y1=P(ate,baixo(ate),0)[1];
  m.junta(grade((s,t)=>{const p=S(0,t);return [p[0],mix(p[1],y0,s),p[2]]},1,46)).junta(grade((s,t)=>{const p=S(1,t);return [p[0],mix(p[1],y1,s),p[2]*(1-s*frente)]},2,46));
  for(const a of [0,1])m.junta(tubo(Array.from({length:40},(_,i)=>{const p=S(.05+i/39*.93,a);return [p[0],p[1]+1,p[2]+(a?1:-1)*-.4]}),2.1,{lados:6,passo:40}));return m}
/* Calha virada para baixo (para-lamas, tampas) e tronco de seção retangular entre dois pontos do meio da moto */
export const calha=(P,us,yt,w,d,n=30)=>grade((s,t)=>{const u=mix(us[0],us[1],s),a=mix(-1,1,t),b=Math.abs(a),q=b<.7?0:(b-.7)/.3;return P(u,yt(u)+d(u)*(1-Math.cos(q*Math.PI/2)),Math.sign(a)*w(u)*(b<.7?b/.7*.88:.88+.12*Math.sin(q*Math.PI/2)))},n,24);
export const tronco=(a,b,wa,wb,ea,eb)=>grade((s,t)=>{const g=t*4,i=Math.floor(g)%4,f=g-Math.floor(g),c=[[1,1],[1,-1],[-1,-1],[-1,1]],A=c[i],B=c[(i+1)%4],zz=mix(A[0],B[0],f),yy=mix(A[1],B[1],f),p=soma(a,soma(b,a,-1),s),d=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...d);return [p[0]-d[1]/L*yy*mix(ea,eb,s),p[1]+d[0]/L*yy*mix(ea,eb,s),zz*mix(wa,wb,s)]},10,32,{tampa:true});
