// Tira do modelo do motor da Bros 160 ou da 150 (os mesmos da área Motor do site) só as peças que se vê por fora e põe na posição da moto.
import {readFileSync} from 'fs';
import {inflateRawSync} from 'zlib';
let formas,pecas,bruto;
function le(arquivo){const c={};new Function('window',readFileSync(new URL('../../'+arquivo,import.meta.url),'utf8'))(c);({formas,pecas}=c.MOTOR);bruto=inflateRawSync(Buffer.from(c.MOTOR.bin,'base64'))}
function abre(off,qtd,n,larg,Tipo){const tot=qtd*n,u=new Uint8Array(tot*larg);for(let i=0;i<tot;i++)for(let k=0;k<larg;k++)u[i*larg+k]=bruto[off+k*tot+i];
  const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let p=0;for(let i=0;i<qtd;i++){p+=d[k*qtd+i];o[i*n+k]=p;p=o[i*n+k]}}return o}
const PRETO=/^(motor_partida|tampa_pinhao|coxim|isolador|sensor_pulso|sensor_vel|borracha)/,ZINCO=/^(paraf|bujao|porca|sensor|pino|arruela)/;
const FORA=/^(carcaca_dir|carcaca_esq|tampa_dir|tampa_esq|motor_partida|cilindro|cabecote|tampa_cabecote|vela|pedal|isolador|parafusos_carcaca|parafuso_lat\d|parafuso_tampa|parafuso_tampa_lat|parafuso_limitador|tampa_lateral|tampao_\d+|tampa_pinhao|paraf_tampa_pinhao|suporte_cabo|braco_embreagem|bujao_dreno|sensor_oxigenio|sensor_velocidade|acionador_tensor|pinhao_saida|placa_pinhao|eixo_secundario|porca_cab\d)$/;
/* Virabrequim em (cx,cy) da moto; no motor X é a esquerda, -Y a frente e Z para cima. */
/* `mais`: outras peças do modelo que nessa moto também aparecem por fora */
export function motor(cx,cy,arquivo='motor-modelo-160.js',mais){
  le(arquivo);
  return pecas.filter(p=>FORA.test(p.id)||mais?.test(p.id)).map(p=>{const f=formas[p.f],q=abre(f.p,f.v,3,2,Int16Array),n=abre(f.n,f.v,3,1,Int8Array),i=abre(f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),m=p.m,pos=[],nor=[];
    for(let k=0;k<f.v;k++){const a=[0,1,2].map(e=>(q[k*3+e]+32767)*f.e+f.m[e]),b=[0,1,2].map(e=>n[k*3+e]/127),A=[0,1,2].map(e=>m[e]*a[0]+m[4+e]*a[1]+m[8+e]*a[2]+m[12+e]),B=[0,1,2].map(e=>m[e]*b[0]+m[4+e]*b[1]+m[8+e]*b[2]);
      pos.push(cx-A[1],cy+A[2],-A[0]);nor.push(-B[1],B[2],-B[0])}
    return {id:'r_motor_'+p.id,mat:PRETO.test(p.id)?'preto_fosco':p.id==='vela'?'borracha':p.id==='pedal'?'preto':/^(pinhao|eixo_|braco)/.test(p.id)?'inox':ZINCO.test(p.id)?'zinco':'fundido',pos,nor,uv:new Array(f.v*2).fill(0),idx:[...i]}});
}

/* ---------- Motor inteiro visto por fora, do modelo da área Motor ----------
   Em vez de uma lista de peças à mão, olha o motor de 60 lados e fica com tudo o que aparece; de cada peça, só os triângulos que se vê (e os vizinhos deles), para o arquivo não pesar.
   tira: peças que não vão para a moto; so: só estas; injecao: nas Bros, quanto o cabeçote sobe (moto.js), para trocar o corpo do acelerador simples pelo detalhado; mat(id): material da peça, ou nada para o de costume; minimo: quantos pontos a peça precisa ter à vista; versao(peça): diz se a peça entra, nas motos com duas versões no mesmo arquivo (Bros 150: v 'es' e 'ks'). */
const CARB=/^(carburador|cuba|coletor|corpo_acelerador|tampa_ar|suporte_cabo|braco_embreagem|parafuso_haste)$/,BORR=/^(vela|cachimbo|cabo_vela|isolador|oring|junta|tampao_borracha|medidor_oleo|sensor_tp|injetor|tampa_acelerador|afogador|tampa_carb)/;
/* corpo do acelerador, bico e sensor de oxigênio das Bros, da tela de injeção do site, no lugar deles no motor (a mesma conta de injecao.js) */
function pecasDaInjecao(sobe){
  const c={};new Function('window',readFileSync(new URL('../../injecao-modelo.js',import.meta.url),'utf8'))(c);const D=c.INJ3D,antes=bruto;bruto=inflateRawSync(Buffer.from(D.bin,'base64'));
  const sy=-sobe*.258819,sz=sobe*.9659258,cs=Math.cos(17.3*Math.PI/180),sn=Math.sin(17.3*Math.PI/180),l=[];
  for(const d of D.pecas)d.corpos.forEach((k,i)=>{const f=k.g,q=abre(f.p,f.v,3,2,Int16Array),n=abre(f.n,f.v,3,1,Int8Array),idx=abre(f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),pos=new Float32Array(f.v*3),nor=new Float32Array(f.v*3),moto=d.conj==='moto',cor=parseInt(D.cores[k.c].slice(1),16),R=cor>>16,B=cor&255;
    for(let v=0;v<f.v;v++){const a=[0,1,2].map(e=>(q[v*3+e]+32767)*f.e+f.m[e]),b=[0,1,2].map(e=>n[v*3+e]/127),g=([x,y,z],t)=>moto?[x,y+t*sy,z+t*sz]:[x,y*cs-z*sn+t*(79.75+sy),y*sn+z*cs+t*(185.35+sz)],A=g(a,1),N=g(b,0);pos.set([-A[1],A[2],-A[0]],v*3);nor.set([-N[1],N[2],-N[0]],v*3)}
    l.push({id:d.id+(i||''),pos,nor,idx,visto:new Uint8Array(idx.length/3),pontos:0,mat:R<90?'preto_fosco':R-B>40?'zinco':'fundido_liso'})});
  bruto=antes;return l}
/* parte ao meio as arestas compridas das faces lisas: a sombra é guardada em cada ponto, e num triângulo grande ela sai torta */
function reparte(pos,nor,idx,max=20){
  for(let volta=0;volta<4;volta++){const meio=new Map(),longe=(a,b)=>(pos[a*3]-pos[b*3])**2+(pos[a*3+1]-pos[b*3+1])**2+(pos[a*3+2]-pos[b*3+2])**2>max*max,novo=[];let mudou=false;
    const m=(a,b)=>{const k=a<b?a+'_'+b:b+'_'+a;let i=meio.get(k);if(i===undefined){i=pos.length/3;const n=[0,1,2].map(e=>nor[a*3+e]+nor[b*3+e]),l=Math.hypot(...n)||1;for(let e=0;e<3;e++){pos.push((pos[a*3+e]+pos[b*3+e])/2);nor.push(n[e]/l)}meio.set(k,i)}return i};
    for(let t=0;t<idx.length;t+=3){let v=[idx[t],idx[t+1],idx[t+2]],L=[longe(v[0],v[1]),longe(v[1],v[2]),longe(v[2],v[0])];const q=L.filter(Boolean).length;if(!q){novo.push(...v);continue}mudou=true;
      while(!(q===3||q===1&&L[0]||q===2&&!L[2])){v=[v[1],v[2],v[0]];L=[L[1],L[2],L[0]]}
      const [a,b,c]=v,x=m(a,b);if(q===1)novo.push(a,x,c,x,b,c);else{const y=m(b,c);if(q===2)novo.push(x,b,y,a,x,y,a,y,c);else{const z=m(c,a);novo.push(a,x,z,x,b,y,z,y,c,x,y,z)}}}
    idx.length=0;for(const i of novo)idx.push(i);if(!mudou)break}}
export function motorDeFora(cx,cy,arquivo,{tira,so,mat,minimo=900,injecao=null,versao}={}){
  le(arquivo);
  const G=pecas.filter(p=>(!versao||versao(p))&&!tira?.test(p.id)&&(!so||so.test(p.id))).map(p=>{const f=formas[p.f],q=abre(f.p,f.v,3,2,Int16Array),n=abre(f.n,f.v,3,1,Int8Array),idx=abre(f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),m=p.m,pos=new Float32Array(f.v*3),nor=new Float32Array(f.v*3);
    for(let k=0;k<f.v;k++){const a=[0,1,2].map(e=>(q[k*3+e]+32767)*f.e+f.m[e]),b=[0,1,2].map(e=>n[k*3+e]/127),A=[0,1,2].map(e=>m[e]*a[0]+m[4+e]*a[1]+m[8+e]*a[2]+m[12+e]),B=[0,1,2].map(e=>m[e]*b[0]+m[4+e]*b[1]+m[8+e]*b[2]);
      pos.set([-A[1],A[2],-A[0]],k*3);nor.set([-B[1],B[2],-B[0]],k*3)}
    return {id:p.id,pos,nor,idx,visto:new Uint8Array(idx.length/3),pontos:0}});
  if(injecao!==null)G.push(...pecasDaInjecao(injecao));
  const lim=[0,1,2].map(e=>{let a=1e9,b=-1e9;for(const g of G)for(let i=e;i<g.pos.length;i+=3){a=Math.min(a,g.pos[i]);b=Math.max(b,g.pos[i])}return [(a+b)/2,b-a]}),N=900,E=Math.hypot(...lim.map(l=>l[1]))/N;
  for(const el of [-60,-25,0,25,60])for(let az=0;az<360;az+=30){const a=az*Math.PI/180,e=el*Math.PI/180,D=[Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)],R=[-Math.sin(a),0,Math.cos(a)],U=[D[1]*R[2]-D[2]*R[1],D[2]*R[0]-D[0]*R[2],D[0]*R[1]-D[1]*R[0]],
      fundo=new Float32Array(N*N).fill(-1e9),dono=new Int32Array(N*N).fill(-1),tri=new Int32Array(N*N);
    G.forEach((g,gi)=>{const n=g.pos.length/3,X=new Float32Array(n),Y=new Float32Array(n),Z=new Float32Array(n);
      for(let k=0;k<n;k++){const x=g.pos[k*3]-lim[0][0],y=g.pos[k*3+1]-lim[1][0],z=g.pos[k*3+2]-lim[2][0];X[k]=(x*R[0]+z*R[2])/E+N/2;Y[k]=(x*U[0]+y*U[1]+z*U[2])/E+N/2;Z[k]=x*D[0]+y*D[1]+z*D[2]}
      for(let t=0;t<g.idx.length;t+=3){const a=g.idx[t],b=g.idx[t+1],c=g.idx[t+2],ar=(X[b]-X[a])*(Y[c]-Y[a])-(X[c]-X[a])*(Y[b]-Y[a]);if(Math.abs(ar)<1e-6)continue;
        const x0=Math.ceil(Math.min(X[a],X[b],X[c])),x1=Math.max(X[a],X[b],X[c]),y1=Math.max(Y[a],Y[b],Y[c]);
        for(let y=Math.ceil(Math.min(Y[a],Y[b],Y[c]));y<=y1;y++)for(let x=x0;x<=x1;x++){const u=((X[b]-x)*(Y[c]-y)-(X[c]-x)*(Y[b]-y))/ar,v=((X[c]-x)*(Y[a]-y)-(X[a]-x)*(Y[c]-y))/ar,w=1-u-v;if(u<0||v<0||w<0)continue;
          const d=u*Z[a]+v*Z[b]+w*Z[c],o=y*N+x;if(d>fundo[o]){fundo[o]=d;dono[o]=gi;tri[o]=t/3}}}});
    for(let o=0;o<N*N;o++)if(dono[o]>=0){const g=G[dono[o]];g.pontos++;g.visto[tri[o]]=1}}
  return G.filter(g=>g.pontos>minimo).map(g=>{
    /* vizinhos: triângulos que tocam num ponto de um triângulo visto; duas voltas, para não abrir buraco */
    const n=g.pos.length/3,no=new Int32Array(n),mapa=new Map();for(let k=0;k<n;k++){const c=Math.round(g.pos[k*3]*50)+','+Math.round(g.pos[k*3+1]*50)+','+Math.round(g.pos[k*3+2]*50);if(!mapa.has(c))mapa.set(c,mapa.size);no[k]=mapa.get(c)}
    let v=g.visto;for(let r=0;r<2;r++){const toca=new Uint8Array(mapa.size),w=new Uint8Array(v.length);v.forEach((x,t)=>{if(x)for(let j=0;j<3;j++)toca[no[g.idx[t*3+j]]]=1});for(let t=0;t<w.length;t++)w[t]=toca[no[g.idx[t*3]]]|toca[no[g.idx[t*3+1]]]|toca[no[g.idx[t*3+2]]];v=w}
    const novo=new Int32Array(n).fill(-1),pos=[],nor=[],idx=[];for(let t=0;t<v.length;t++)if(v[t])for(let j=0;j<3;j++){const k=g.idx[t*3+j];if(novo[k]<0){novo[k]=pos.length/3;pos.push(g.pos[k*3]+cx,g.pos[k*3+1]+cy,g.pos[k*3+2]);nor.push(g.nor[k*3],g.nor[k*3+1],g.nor[k*3+2])}idx.push(novo[k])}
    if(!/^(cabecote|cilindro|pedal|eixo_|parafusos)/.test(g.id))reparte(pos,nor,idx,26); /* nas aletas a sombra já sai certa e partir só pesaria */
    return {id:'r_motor_'+g.id,mat:mat?.(g.id)||g.mat||(/^pedal/.test(g.id)?'inox':BORR.test(g.id)?'borracha':CARB.test(g.id)?'fundido_liso':/^(pinhao|eixo_)/.test(g.id)?'inox':/^(paraf|bujao|porca|sensor|pino|arruela)/.test(g.id)?'zinco':'fundido'),pos,nor,uv:new Array(pos.length/3*2).fill(0),idx}});
}
