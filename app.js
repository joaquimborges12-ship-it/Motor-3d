/* MOTOR BROS
   index.html      = textos e botões da página
   topo.css        = cores, letra e barra de cima, com as da área Carenagens
   estilo.css      = o visual das telas do motor
   app.js          = este arquivo: movimento do motor e controles
   moto.js         = a escolha da moto e os números de cada uma
   som.js          = o som do motor, calculado na hora
   comandos.js     = a barra da tela Ligar o motor (ligar, marcha e acelerador), com comandos.css
   diagnostico.js, textos-diagnostico.js e diagnostico.css = a tela Diagnóstico, com os testes de cada sintoma
   cliente.js      = a tela Mostrar ao cliente, peça boa ao lado da gasta, com cliente.css
   trocas.js       = os serviços: o que se troca junto e os textos de Mostrar ao cliente
   desmonta.js     = a tela Desmontar: tocar em uma peça ou parafuso e ocultar, com desmonta.css
   explode.js      = a tela Vista explodida: as peças se afastam no ar e voltam, com explode.css
   realismo.js     = materiais, luz e sombra das peças na aba Peças
   textos-pecas.js = nomes e explicações da aba Peças
   fotos/          = fotos das peças, tiradas deste 3D
   motor-modelo.js = as peças em 3D
   (os arquivos com 100, 110, 125 ou 160 no nome são os da Pop 100, da Pop 110i, da Biz 125 e da Bros 160)
   alimentacao.js  = nas Pop e na Biz, a aba Carburador ou Injeção eletrônica, feita com as peças do próprio motor
   injecao.js, textos-injecao.js e injecao-modelo.js = a aba Injeção eletrônica
   biblioteca-3d.js = Three.js, que desenha o 3D no navegador */
(function(){
'use strict';
const $=id=>document.getElementById(id);
const MOTO=window.MOTO, {grupos,pecas,formas,cores,tabelas:TAB}=window.MOTOR, DIM=TAB.dim, GR=Math.PI/180;
const num=(v,c=0)=>v.toLocaleString('pt-BR',{minimumFractionDigits:c,maximumFractionDigits:c});
const limita=(v,a,b)=>Math.min(b,Math.max(a,v));
const mod=(a,b)=>((a%b)+b)%b;

/* ---------- Textos (pode editar à vontade) ---------- */
const FASES=[
 {nome:'Admissão',cor:'#2a78d6',titulo:'1º tempo: admissão',texto:'O pistão desce e a válvula de admissão está aberta. A descida puxa a mistura de ar e combustível para dentro do cilindro.'},
 {nome:'Compressão',cor:'#7a5bd0',titulo:'2º tempo: compressão',texto:'O pistão sobe. Depois que a válvula de admissão termina de fechar, a mistura é apertada em um espaço '+(MOTO.taxa||'9,5')+' vezes menor e esquenta.'},
 {nome:'Combustão',cor:'#d9631e',titulo:'3º tempo: combustão',texto:'A vela solta a faísca um pouco antes de o pistão chegar ao alto. A mistura queima e os gases empurram o pistão para baixo. É o único tempo que produz força. Um pouco antes do fim da descida, a válvula de escape já começa a abrir.'},
 {nome:'Escape',cor:'#6a737c',titulo:'4º tempo: escape',texto:'A válvula de escape está aberta e o pistão sobe, empurrando para fora os gases queimados. Depois o ciclo recomeça.'}];
const MARCHAS=MOTO.marchas;
// Câmbio de 4 marchas das Pop e da Biz (na Bros são 5). Nele o tambor vai em ordem: N, 1, 2, 3, 4.
const QUATRO=MOTO.cambio4;
// Biz: não tem manete. A embreagem centrífuga pega sozinha com a rotação e o pedal de câmbio solta a outra.
const AUTO=MOTO.centrifuga;
const PECAS_MARCHA={1:['eixo_primario','movida1'],2:['motora2','movida2'],3:['motora3','movida3'],4:['motora4','movida4'],5:['motora5','movida5'],...MOTO.pecasMarcha};
for(const b of [...document.querySelectorAll('#marchas button')])if(+b.dataset.m&&!MARCHAS[b.dataset.m])b.remove();
// Motor de dois cilindros: onde fica cada um (x) e em que ângulo do primeiro o ciclo dele começa.
const CILINDROS=MOTO.cilindros||[{x:0,atraso:0}],DOIS=CILINDROS[1];

/* ---------- Movimento: contas do motor ---------- */
// Lê uma tabela de 0 a 720 graus, com um valor a cada 3 graus.
function le(nome,g){const t=TAB[nome],x=mod(g,720)/3,i=Math.floor(x);return t[i]+(t[Math.min(i+1,240)]-t[i])*(x-i)}
const alturaPino=g=>DIM.R*Math.cos(g*GR)+Math.sqrt(DIM.L**2-(DIM.R*Math.sin(g*GR))**2);

/* ---------- Cena 3D ---------- */
const T=window.THREE, tela=$('cena');
let render;
try{render=new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true})}
catch(e){MOTO.falha('Este navegador não conseguiu abrir o 3D. Tente atualizar o navegador ou usar outro aparelho.');return}
render.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
render.toneMapping=T.NeutralToneMapping; render.toneMappingExposure=1.0;
render.localClippingEnabled=true;
const cena=new T.Scene();
const luzSala=()=>new T.PMREMGenerator(render).fromScene(new T.RoomEnvironment(),.04).texture;cena.environment=luzSala();
const EM_PE=matchMedia(MOTO.EM_PE),DEITADO=matchMedia(MOTO.DEITADO),cel=()=>EM_PE.matches||DEITADO.matches;   // no celular o 3D fica com a maior parte da tela (celular.css)
cena.environmentIntensity=.75;
const sol=new T.DirectionalLight(0xffffff,1.6);cena.add(sol,sol.target);
const cam=new T.PerspectiveCamera(30,1,10,5000);
const orb=new T.OrbitControls(cam,tela);orb.enableDamping=true;orb.minDistance=120;orb.maxDistance=1600;
const motor=new T.Group();motor.rotation.x=-Math.PI/2;cena.add(motor);   // no modelo, Z aponta para cima

/* ---------- Monta as peças ---------- */
const bruto=(()=>{const s=atob(window.MOTOR.bin),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return T.inflateSync(b)})();
delete window.MOTOR.bin;
// Desfaz a compactação: valores guardados como diferença para o anterior.
function abre(bruto,off,qtd,n,larg,Tipo){const tot=qtd*n,u=new Uint8Array(tot*larg);for(let i=0;i<tot;i++)for(let k=0;k<larg;k++)u[i*larg+k]=bruto[off+k*tot+i];
  const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let p=0;for(let i=0;i<qtd;i++){p+=d[k*qtd+i];o[i*n+k]=p;p=o[i*n+k]}}return o}
const paleta=cores.map(c=>new T.Color(c));
const geos=formas.map(f=>{const g=new T.BufferGeometry(),q=abre(bruto,f.p,f.v,3,2,Int16Array),p=new Float32Array(f.v*3);
  for(let i=0;i<p.length;i++)p[i]=(q[i]+32767)*f.e+f.m[i%3];
  g.setAttribute('position',new T.BufferAttribute(p,3));
  g.setAttribute('normal',new T.BufferAttribute(abre(bruto,f.n,f.v,3,1,Int8Array),3,true));
  g.setIndex(new T.BufferAttribute(abre(bruto,f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),1));
  if(f.c>=0){const c=abre(bruto,f.c,f.v,1,1,Uint8Array),a=new Float32Array(f.v*3);for(let i=0;i<f.v;i++)paleta[c[i]].toArray(a,i*3);g.setAttribute('color',new T.BufferAttribute(a,3))}
  return g});

// Um grupo para cada movimento. Os grupos seguem a montagem real (o câmbio gira junto com o eixo, etc.).
const G={'':motor};
const eixoV={},origV={},_m=new T.Matrix4(),_m2=new T.Matrix4(),_v=new T.Vector3();
for(const n in grupos){const g=new T.Group();g.matrixAutoUpdate=false;G[n]=g;eixoV[n]=new T.Vector3(...grupos[n].e).normalize();origV[n]=new T.Vector3(...grupos[n].o)}
for(const n in grupos)G[grupos[n].pai].add(G[n]);
function gira(n,graus){const g=G[n],o=origV[n];g.matrix.makeRotationAxis(eixoV[n],graus*GR);_v.copy(o).applyMatrix4(g.matrix);g.matrix.setPosition(o.x-_v.x,o.y-_v.y,o.z-_v.z);g.matrixWorldNeedsUpdate=true}
function desliza(n,mm){const e=eixoV[n];G[n].matrix.makeTranslation(e.x*mm,e.y*mm,e.z*mm);G[n].matrixWorldNeedsUpdate=true}
// Mola de torção: a ponta em x0 fica presa, a ponta em x1 gira junto com o grupo n, e as voltas do meio acompanham aos poucos.
function torce(id,n,graus,x0,x1){const r=P[id];if(!r||(r.torcida||0)===graus)return;r.torcida=graus;
  const {position:p,normal:q}=r.o.geometry.attributes,a=r.solta||(r.solta={p:p.array.slice(),q:q.array.slice()}),{y,z}=origV[n];
  for(let i=0;i<p.count;i++){const k=i*3,t=graus*GR*Math.min(1,Math.max(0,(a.p[k]-x0)/(x1-x0))),c=Math.cos(t),s=Math.sin(t),u=a.p[k+1]-y,v=a.p[k+2]-z;
    p.array[k+1]=y+u*c-v*s;p.array[k+2]=z+u*s+v*c;q.array[k+1]=a.q[k+1]*c-a.q[k+2]*s;q.array[k+2]=a.q[k+1]*s+a.q[k+2]*c}
  p.needsUpdate=q.needsUpdate=true}
function aperta(n,s){ // comprime a mola ao longo do próprio eixo, com a base parada
  const e=eixoV[n],o=origV[n],k=s-1,m=G[n].matrix,a=[e.x,e.y,e.z],r=[];
  for(let i=0;i<3;i++){for(let j=0;j<3;j++)r.push((i===j?1:0)+k*a[i]*a[j]);r.push(-k*a[i]*(e.x*o.x+e.y*o.y+e.z*o.z))}
  m.set(...r,0,0,0,1);G[n].matrixWorldNeedsUpdate=true}

const ACAB={a:[.55,.48],s:[.8,.36],p:[0,.55],b:[0,.85]};  // [metal, aspereza]: alumínio, aço, plástico, borracha
const corteX=new T.Plane(new T.Vector3(-1,0,0),-.005), semCorte=[], comCorte=[corteX];
// Uma peça pode ter outro plano de corte (corte, em mm): na Africa Twin o cabeçote é cortado no meio das válvulas, que ficam fora do meio do cilindro.
const planoDe={},corteDe=p=>p.corte?planoDe[p.corte]||(planoDe[p.corte]=[new T.Plane(new T.Vector3(-1,0,0),p.corte-.005)]):comCorte;
// No corte dos 4 tempos some o que está do lado esquerdo do plano. Estas ficam inteiras: na Fan 2008 o comando e as varetas trabalham fora do plano.
const INTEIRAS=new Set((MOTO.inteiras||'').split(' '));
const P={};
for(const p of pecas){
  if(window.INJ3D&&(p.id==='corpo_acelerador'||p.id==='sensor_oxigenio'))continue;   // trocados pelas peças detalhadas, em injecao-modelo.js
  const f=formas[p.f],[me,ro]=ACAB[p.a];
  const mat=new T.MeshStandardMaterial({color:f.c>=0?0xffffff:cores[p.c],vertexColors:f.c>=0,metalness:me,roughness:ro});
  const o=new T.Mesh(geos[p.f],mat);o.matrixAutoUpdate=false;o.matrix.fromArray(p.m);o.userData.peca=p;G[p.g].add(o);
  const r={p,o,mat,op:1,alvo:1,face:null};P[p.id]=r;
  geos[p.f].computeBoundingBox();const b=geos[p.f].boundingBox.clone().applyMatrix4(o.matrix);r.fora=b.min.x>=(p.corte||0)-.02&&!INTEIRAS.has(p.id);
  if(p.k){ // face plana do corte
    const q=abre(bruto,p.k.p,p.k.v,2,2,Int16Array),v=new Float32Array(p.k.v*3),n=new Float32Array(p.k.v*3),e=p.k.e||100;   // e = partes de milímetro
    for(let i=0;i<p.k.v;i++){v[i*3]=p.corte||0;v[i*3+1]=q[i*2]/e;v[i*3+2]=q[i*2+1]/e;n[i*3]=1}
    const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(v,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setIndex(new T.BufferAttribute(abre(bruto,p.k.i,p.k.t,1,2,Uint16Array),1));
    r.face=new T.Mesh(g,new T.MeshStandardMaterial({color:new T.Color(cores[p.c]).multiplyScalar(.92),metalness:0,roughness:.9,side:T.DoubleSide}));r.face.userData.peca=p;G[p.g].add(r.face)}
}

/* ---------- Corrente de comando das Pop: passa também pela engrenagem da bomba de óleo e pelo rolete do tensor ----------
   O caminho vem pronto do modelo, em arcos [y, z, raio, ângulo inicial, sentido, comprimento] e retas [y0, z0, y1, z1, comprimento]. */
function correnteLivre(){
  const {seg,PIT,N1}=DIM;let tot=0;   // a malha e o caminho estão os dois no quadro do cilindro
  const ini=seg.map(q=>{const a=tot;tot+=q.at(-1);return a});
  function no(q,d){if(q.length===5){const l=q[4],y=(q[2]-q[0])/l,z=(q[3]-q[1])/l;return[q[0]+y*d,q[1]+z*d,y,z]}
    const t=q[3]+q[4]*d/q[2],s=q[4];return[q[0]+q[2]*Math.cos(t),q[1]+q[2]*Math.sin(t),-s*Math.sin(t),s*Math.cos(t)]}
  const em=d=>{d=mod(d,tot);let i=seg.length-1;while(i&&ini[i]>d)i--;return no(seg[i],d-ini[i])};
  function acha(y,z){let m=1e9,b=0;seg.forEach((q,i)=>{const l=q.at(-1);let d;if(q.length===5)d=limita(((y-q[0])*(q[2]-q[0])+(z-q[1])*(q[3]-q[1]))/l,0,l);
      else{d=mod((Math.atan2(z-q[1],y-q[0])-q[3])*q[4],2*Math.PI)*q[2];if(d>l)d=d-l<2*Math.PI*q[2]-d?l:0}
      const p=no(q,d),h=Math.hypot(p[0]-y,p[1]-z);if(h<m){m=h;b=ini[i]+d}});return b}
  const g=P.corrente.o.geometry,pos=g.attributes.position,p0=pos.array,nn=g.attributes.normal,n0=Float32Array.from({length:nn.count*3},(_,i)=>nn.array[i]/127),N=pos.count;
  const D=new Float32Array(N),H=new Float32Array(N),L=new Float32Array(N),A=new Float32Array(N),B=new Float32Array(N);
  for(let i=0;i<N;i++){const y=p0[i*3+1],z=p0[i*3+2],d=acha(y,z),q=em(d),dy=y-q[0],dz=z-q[1],ny=n0[i*3+1],nz=n0[i*3+2];
    D[i]=d;L[i]=dy*q[2]+dz*q[3];H[i]=dy*q[3]-dz*q[2];A[i]=ny*q[2]+nz*q[3];B[i]=ny*q[3]-nz*q[2]}
  pos.setUsage(35048);nn.setUsage(35048);let ult=null;
  return giro=>{if(!P.corrente.o.visible)return;const an=mod(giro/360*N1*PIT,2*PIT);if(an===ult)return;ult=an;
    for(let i=0;i<N;i++){const q=em(D[i]+an),y=q[0]+L[i]*q[2]+H[i]*q[3],z=q[1]+L[i]*q[3]-H[i]*q[2],a=A[i]*q[2]+B[i]*q[3],b=A[i]*q[3]-B[i]*q[2];
      p0[i*3+1]=y;p0[i*3+2]=z;nn.array[i*3+1]=127*a;nn.array[i*3+2]=127*b}
    pos.needsUpdate=true;nn.needsUpdate=true}}
/* ---------- Corrente de comando: cada ponto anda sobre o caminho entre as duas engrenagens ---------- */
const corrente=(()=>{
  if(!P.corrente)return()=>{};   // Fan 2008: o comando é movido por engrenagem
  if(DIM.seg)return correnteLivre();
  const {r1,r2,ZC,PIT}=DIM,al=Math.asin((r2-r1)/ZC),c=Math.cos(al),s=Math.sin(al),reta=ZC*c,a1=r1*(Math.PI-2*al),a2=r2*(Math.PI+2*al),tot=2*reta+a1+a2;
  // Começa embaixo, no pinhão, e segue para +Y. Devolve posição e direção no plano (y,z).
  function em(d){d=mod(d,tot);let x=a1/2;
    if(d<x){const t=d/r1;return[r1*Math.sin(t),-r1*Math.cos(t),Math.cos(t),Math.sin(t)]}d-=x;
    if(d<reta)return[r1*c+s*d,-r1*s+c*d,s,c];d-=reta;
    if(d<a2){const t=-al+d/r2;return[r2*Math.cos(t),ZC+r2*Math.sin(t),-Math.sin(t),Math.cos(t)]}d-=a2;
    if(d<reta)return[-(r2*c)+s*d,ZC-r2*s-c*d,s,-c];d-=reta;
    const t=d/r1-(a1/2)/r1;return[r1*Math.sin(t),-r1*Math.cos(t),Math.cos(t),Math.sin(t)]}
  function acha(y,z){ // ponto mais próximo do caminho
    let m=1e9,b;const ve=(d)=>{const q=em(d),h=Math.hypot(q[0]-y,q[1]-z);if(h<m){m=h;b=d}};
    let t=Math.atan2(y,-z);if(Math.abs(t)<=a1/2/r1+1e-6)ve(t*r1);
    t=Math.atan2(z-ZC,y);if(t<-Math.PI/2)t+=2*Math.PI;if(t>=-al-1e-6&&t<=Math.PI+al+1e-6)ve(a1/2+reta+(t+al)*r2);
    let d=limita((y-r1*c)*s+(z+r1*s)*c,0,reta-1e-6);ve(a1/2+d);
    d=limita((y+r2*c)*s-(z-(ZC-r2*s))*c,0,reta-1e-6);ve(a1/2+reta+a2+d);return b}
  const g=P.corrente.o.geometry,pos=g.attributes.position,p0=pos.array,nn=g.attributes.normal,n0=Float32Array.from({length:nn.count*3},(_,i)=>nn.array[i]/127),N=pos.count;
  const D=new Float32Array(N),H=new Float32Array(N),L=new Float32Array(N),A=new Float32Array(N),B=new Float32Array(N);
  for(let i=0;i<N;i++){const y=p0[i*3+1],z=p0[i*3+2],d=acha(y,z),q=em(d),dy=y-q[0],dz=z-q[1];D[i]=d;L[i]=dy*q[2]+dz*q[3];H[i]=dy*q[3]-dz*q[2];A[i]=n0[i*3+1]*q[2]+n0[i*3+2]*q[3];B[i]=n0[i*3+1]*q[3]-n0[i*3+2]*q[2]}
  pos.setUsage(35048);nn.setUsage(35048);let ult=null;
  return giro=>{if(!P.corrente.o.visible)return;const an=mod(giro/360*17*PIT,2*PIT);if(an===ult)return;ult=an;
    for(let i=0;i<N;i++){const q=em(D[i]+an);p0[i*3+1]=q[0]+L[i]*q[2]+H[i]*q[3];p0[i*3+2]=q[1]+L[i]*q[3]-H[i]*q[2];nn.array[i*3+1]=127*(A[i]*q[2]+B[i]*q[3]);nn.array[i*3+2]=127*(A[i]*q[3]-B[i]*q[2])}
    pos.needsUpdate=true;nn.needsUpdate=true}
})();
if(P.corrente)P.corrente.o.frustumCulled=false;

/* ---------- Queima (queima.js) e borboleta ---------- */
const ct=DIM.TILT?Math.cos(DIM.TILT*GR):.9659258,st=DIM.TILT?Math.sin(DIM.TILT*GR):.2588190;   // inclinação do cilindro
const QUEIMAS=CILINDROS.map(c=>window.criaQueima({T,motor,MOTO,DIM,le,limita,mod,alturaPino,ct,st},c.x)),QUEIMA=QUEIMAS[0];
const cortado=()=>S.tela==='tempos';   // tela com o motor aberto ao meio
// Em Ligar o motor a queima aparece por dentro do motor transparente, com o clarão no pistão e nas válvulas.
const mostraFogo=()=>S.tela==='func'&&F.vista==='dentro'&&F.ligado;let comFogo=false;   // comFogo: como a câmera está arrumada
// Com o motor ligado, o que fica entre o olho e o cilindro também fica quase transparente, e o caminho do ar também.
const NA_FRENTE=DOIS?/^(junta_c|pino_guia|parafusos_cabecote|arruelas_cabecote|tensor$|guia$|placa_guia|corrente$|coroa$|cachimbo|vela|tubos_vela|coletor|abracadeiras$|corpo_acelerador|placa_corpo|unidade_tbw|sensor_map|vedacao_corpo|parafusos_corpo|linha_combustivel|parafusos_injetor|injetor|oring_injetor|junta_acionador|acionador_tensor|parafusos_acionador|termostato|tampa_termostato|parafusos_termostato|oring_termostato|sensor_temperatura|mangueira_agua|junta_agua|abracadeiras_agua|motor_partida)/:/^(coxim|prisioneiro|junta_c|pino_guia|tensor$|guia$|guia_corrente|corrente$|coroa$|cabo|cachimbo|rolete_guia|pino_rolete|arruela_cab|porca_cab|parafuso_lat|isolador|bracadeira|oring_isolador|coletor|oring_coletor|parafusos_coletor|junta_acionador|acionador_tensor|sensor_temperatura|arruela_eot|tb_corpo|tb_conexao|tb_suporte|corpo_carb|carburador)/;
// A borboleta acompanha o acelerador, de 0 a 1. Nas de carburador quem abre é o pistonete: ele sobe com a agulha e aperta a mola contra a tampa. O da Bros 150 KS e o das Fan são inclinados.
const abreBorboleta=(()=>{let partes=null,mola,meio,topo,alto,aberta=0;const volta=new T.Matrix4(),gira=new T.Matrix4(),SOBE=MOTO.carbInclinado?19:9,INC=MOTO.carbInclinado?17.25*GR:0,eixo=[0,-Math.sin(INC),Math.cos(INC)];
  const solta=l=>l.flatMap(r=>[r.o,r.face]).filter(Boolean).map(o=>{if(o.matrixAutoUpdate){o.updateMatrix();o.matrixAutoUpdate=false}return{o,m:o.matrix.clone()}}),anda=l=>{for(const {o,m} of l){o.matrix.multiplyMatrices(gira,m);o.matrixWorldNeedsUpdate=true}};
  // As formas só são procuradas quando a borboleta mexe pela primeira vez, já com tudo montado no lugar.
  const acha=()=>{
    if(P.pistonete){partes=solta(['pistonete','agulha_carb','arruela_agulha','mola_agulha','retentor_agulha'].map(id=>P[id]).filter(Boolean));mola=solta([P.mola_carb]);
      const v=new T.Vector3(),a=mola[0].o.geometry.attributes.position;let base=1e9;topo=-1e9;for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(mola[0].m);const h=v.y*eixo[1]+v.z*eixo[2];base=Math.min(base,h);topo=Math.max(topo,h)}alto=topo-base;return}
    const l=P.borboleta?[P.borboleta]:INJ.Q.tb_borboleta.ps,b=new T.Box3();partes=solta(l);
    for(const r of l){r.o.geometry.computeBoundingBox();b.union(r.o.geometry.boundingBox.clone().applyMatrix4(r.o.matrix))}
    meio=b.getCenter(new T.Vector3());volta.makeTranslation(-meio.x,-meio.y,-meio.z)};
  return c=>{if(c===aberta)return;if(!partes)acha();aberta=c;
    if(!P.pistonete){gira.makeRotationX(-72*c*GR).setPosition(meio).multiply(volta);anda(partes);return}
    const [,y,z]=eixo,s=SOBE*c,k=-s/alto;gira.makeTranslation(0,y*s,z*s);anda(partes);
    gira.set(1,0,0,0, 0,1+k*y*y,k*y*z,-k*y*topo, 0,k*y*z,1+k*z*z,-k*z*topo, 0,0,0,1);anda(mola)}})();

/* ---------- Movimento de tudo que depende do virabrequim ---------- */
const VARETA=!!TAB.HA;   // motor com comando embaixo, braços oscilantes e varetas
const z0=alturaPino(0), K1=MOTO.primaria[0]/MOTO.primaria[1];
function poeMotor(g){
  gira('giro',g);
  gira('cabeca_biela',-Math.asin(DIM.R*Math.sin(g*GR)/DIM.L)/GR-g);
  desliza('curso_pistao',alturaPino(g)-z0);
  gira('giro_comando',VARETA?-g/2:g/2);   // com engrenagem no lugar da corrente, o comando gira ao contrário
  // As válvulas foram desenhadas na posição do ângulo 0. Na Fan 2008, nas Pops e na Biz, fechadas.
  const F=VARETA||TAB.fechado,a=le('LA',g)-(F?0:TAB.LA[0]),e=le('LE',g)-(F?0:TAB.LE[0]);
  if(VARETA){gira('gira_osc_adm',le('OA',g));gira('gira_osc_esc',le('OE',g));desliza('sobe_haste_adm',le('HA',g));desliza('sobe_haste_esc',le('HE',g))}
  desliza('abre_adm',a);desliza('abre_esc',e);
  gira('gira_balancim_adm',le('RA',g));gira('gira_balancim_esc',le('RE',g));
  aperta('mola_adm',1-a/MOTO.molaValvula);aperta('mola_esc',1-e/MOTO.molaValvula);
  if(DOIS){const h=g-DOIS.atraso,a2=le('LA',h),e2=le('LE',h);   // os dois moentes estão a 270 graus um do outro
    gira('giro_2',h);gira('cabeca_biela_2',-Math.asin(DIM.R*Math.sin(h*GR)/DIM.L)/GR-h);desliza('curso_pistao_2',alturaPino(h)-z0);
    desliza('abre_adm_2',a2);desliza('abre_esc_2',e2);gira('gira_balancim_esc_2',le('RE',h));aperta('mola_adm_2',1-a2/MOTO.molaValvula);aperta('mola_esc_2',1-e2/MOTO.molaValvula)}
  if(G.giro_balanceiro_tras)gira('giro_balanceiro_tras',-g);
  if(G.giro_balanceiro)gira('giro_balanceiro',-g);if(!AUTO)gira('giro_campana',-g*K1);
  gira('giro_bomba',MOTO.bomba*g);gira('giro_rotor_ext',MOTO.rotorBomba*g);
  corrente(g)}

/* ---------- Câmbio e embreagem ---------- */
// Posições do tambor seletor: 0 = 1ª, 1 = neutro, 2 em diante = 2ª à última. tambor: quanto ele gira em cada uma, a partir do neutro.
// GARFOS: quanto cada garfo anda. LEVA: a engrenagem que vai junto com ele. SOLTAS: as que giram livres no eixo até a vizinha encaixar.
const {garfos:GARFOS,leva:LEVA,soltas:SOLTAS,tambor:TAMBOR}=MOTO.cambio5||MOTO.cambio6||{garfos:{m3:[0,0,0,0,-4,4],c4:[-4,0,0,4,0,0],c5:[0,0,4,0,0,0]},leva:{m3:'motora3',c4:'movida4',c5:'movida5'},soltas:{movida:[1,2,3],motora:[4,5]}};
// Partida a pedal na campana: dentes da campana, da intermediária e do pinhão do pedal, e onde a mola de retorno começa e termina (x).
const KICK=MOTO.pedalKS&&(MOTO.kick||{dentes:[24,29,24],mola:[-73.1,-80.6]});
const rel=m=>MARCHAS[m][1]/MARCHAS[m][0];
function poeCambio4(s){
  gira('primario',s.prim);gira('saida',s.saida);
  desliza('embreagem',1.6*s.emb);
  if(AUTO){desliza('empurra_came',1.6*s.emb);const c=s.carc||0,a=s.arranque||0;gira('giro_carcaca',c);gira('giro_campana',-c*K1);
    gira('arranque',a);gira('arranque_int',MOTO.partida[0]*a);gira('arranque_motor',MOTO.partida[1]*a)}
  else{desliza('empurra_haste',1.6*s.emb);gira('gira_braco',18*s.emb)}
  const i=Math.min(4,Math.floor(s.pos)),f=s.pos-i,v=k=>{const g=QUATRO.garfos[k];return g[i]+((g[i+1]??g[0])-g[i])*f};   // depois da 4ª, o tambor rotativo da Biz completa a volta e cai no neutro
  for(const k in QUATRO.garfos)desliza(k,v(k));for(const k in QUATRO.deslizam)desliza(k,v(QUATRO.deslizam[k]));
  for(const m in QUATRO.livres)if(QUATRO.livres[m]==='movida')gira('giro_movida'+m,-s.prim/rel(m));else gira('giro_motora'+m,-s.saida*rel(m));
  gira('tambor_gira',72*s.pos);gira('detente',11*Math.abs(Math.sin(s.pos*Math.PI)));
  // Pedal de partida: a catraca encosta no pinhão, que está sempre engrenado na movida da 1ª.
  gira('giro_kick',s.prim*QUATRO.kick);gira('partida',s.part);desliza('engate_kick',QUATRO.engata*s.engk);desliza('desliza_mola_catraca',QUATRO.engata*s.engk);
  gira('pedal_gira',-(s.pedal||0))}   // nas Pop e na Biz, a ponta do pedal desce para passar a marcha
function poeCambio(s){
  if(QUATRO){poeCambio4(s);return}
  gira('primario',s.prim);gira('saida',s.saida);
  desliza('embreagem',1.6*s.emb);desliza('empurra_haste',1.6*s.emb);gira('gira_braco',18*s.emb);
  const i=Math.min(Object.keys(MARCHAS).length-1,Math.floor(s.pos)),f=s.pos-i;
  for(const k in GARFOS)desliza('engate_'+k,GARFOS[k][i]+(GARFOS[k][i+1]-GARFOS[k][i])*f);
  const v=k=>GARFOS[k][i]+(GARFOS[k][i+1]-GARFOS[k][i])*f;
  for(const k in LEVA)desliza('desliza_'+LEVA[k],v(k));
  for(const m of SOLTAS.movida)gira('giro_movida'+m,-s.prim*MARCHAS[m][0]/MARCHAS[m][1]);
  for(const m of SOLTAS.motora)gira('giro_motora'+m,-s.saida*MARCHAS[m][1]/MARCHAS[m][0]);
  gira('tambor_gira',TAMBOR?TAMBOR[i]+(TAMBOR[i+1]-TAMBOR[i])*f:60*(s.pos-1));gira('detente',11*Math.abs(Math.sin(3*s.pos*60*GR)));
  if(MOTO.pedalKS){ // Bros 150 KS e Fan 2008: o pedal gira a campana direto, pela engrenagem intermediária
    gira('kick_eixo',s.part);torce('mola_kick','kick_eixo',s.part||0,...KICK.mola);desliza('kick_engate',-3*s.engk);desliza('kick_mola',-1.5*s.engk);gira('kick_pinhao',anguloKick(s));gira('kick_inter',-anguloKick(s)*KICK.dentes[2]/KICK.dentes[1])}
  else{gira('partida',s.part);gira('partida_int',MOTO.partida[0]*s.part);gira('partida_motor',MOTO.partida[1]*s.part);if(G.partida_int2)gira('partida_int2',MOTO.partida[2]*s.part)}
  gira('pedal_gira',s.pedal||0)}

/* ---------- Estado ---------- */
const parado=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const LENTA=MOTO.lenta||1400;   // rotação de marcha lenta
const S={tela:'inicio',
  tempos:{giro:20,roda:!parado,vel:60},
  pecas:{item:null,conj:null,noMotor:false},
  func:{giro:0,ligado:false,ritmo:0,part:0,engk:0,pe:null,arr:0,rpm:LENTA,rot:LENTA,lento:40,real:false,marcha:0,pos:MOTO.cambio4?0:1,emb:0,pressa:false,prim:0,saida:0,vprim:0,vsai:0,pedal:0,engatada:0,passo:null,vista:'dentro',carga:0,
    carc:0,vcarc:0,arranque:0,pegou:0,pisado:0,lado:1}};   // só na Biz: carcaça da embreagem centrífuga, partida elétrica e pedal
const F=S.func, L=S.pecas;

function trocaMarcha(m){if(F.marcha===m&&!F.passo)return;
  // Rotação em que o motor encontra a marcha nova sem dar tranco: cai ao subir marcha e sobe ao reduzir.
  F.sinc=F.engatada&&m?limita(F.rot*rel(m)/rel(F.engatada),1400,9000):F.passo&&F.sinc&&m?F.sinc:0;F.volta=!m&&F.pos>3.5&&giraTudo();F.marcha=m;F.passo=F.passo&&F.passo.t!=='solta'?F.passo:{t:'aperta'};mostraFunc()}
// Câmbio rotativo da Biz: com a moto parada (menos de 1 km/h), depois da 4ª vem o neutro. Andando, o tambor trava na 4ª.
const giraTudo=()=>!!QUATRO&&!!QUATRO.rotativo&&Math.abs(F.vsai)*(F.real?1:F.lento)<150;
const posDe=m=>QUATRO?(!m&&F.volta?5:m):m===1?0:m===0?1:m;
const marchaEm=p=>QUATRO?p%5:p===0?1:p===1?0:p;

// Pinhão do pedal de partida: nas Pop e na Biz ele anda com o eixo primário. Na Bros 150 KS, com a campana.
// NO_PE: quanto o pinhão gira por volta do motor, de quantos em quantos graus a catraca encaixa e quanto o pedal desce livre.
const NO_PE=MOTO.pedalKS?{volta:K1*KICK.dentes[0]/KICK.dentes[2],passo:18,livre:22,solta:18}:QUATRO&&{volta:K1*QUATRO.kick,passo:40,livre:8,solta:0};
function anguloKick(s){return MOTO.pedalKS?-(s.giro||0)*NO_PE.volta:s.prim*QUATRO.kick}
const LIGACAO=.4;  // nos primeiros instantes quem gira o motor é o motor de partida
// Partida no pedal, nas Pop, na Biz e na Bros 150 KS. O pedal desce livre até a catraca encontrar o encaixe do pinhão, empurra o motor e volta com a mola.
// Devolve quantos graus por segundo o pé faz o virabrequim girar.
function pedalPartida(dt){const k=F.pe;
  if(k==='volta'){F.part*=Math.exp(-dt/.18);F.engk=Math.max(0,F.engk-dt/.1);if(F.part>-.2){F.part=0;F.pe=null}return 0}
  if(k.livre){F.part=Math.max(k.livre,F.part-dt*200);F.engk=limita((F.part+NO_PE.solta)/(k.livre+NO_PE.solta),0,1);if(F.part>k.livre)return 0;k.livre=0;k.fim=F.part-60;return 0}
  k.v=Math.min(150,k.v+dt*600);F.part-=k.v*dt;if(F.part<k.fim)F.pe='volta';return k.v/NO_PE.volta}
const pisa=()=>{F.pe={livre:-mod(-anguloKick(F)-NO_PE.livre,NO_PE.passo)-NO_PE.livre,v:0};F.arr=0};

// Embreagem centrífuga da Biz: devolve o giro da carcaça dela. Os contrapesos abrem aos poucos com a rotação.
// Na partida a pedal, a embreagem de um sentido trava e a carcaça gira junto com o virabrequim.
function centrifuga(w,pe,dt){const x=limita((F.rot*F.ritmo-AUTO[0])/(AUTO[1]-AUTO[0]),0,1);F.pegou=x*x*(3-2*x);
  if(pe)F.vcarc=w;else{F.vcarc+=(w*F.pegou-F.vcarc)*(1-Math.exp(-dt*5));F.vcarc=Math.min(F.vcarc,w)}
  F.carc+=F.vcarc*dt;return F.vcarc}

function andaFunc(dt){
  F.arr=Math.max(0,F.arr-dt);const pe=!!F.pe&&F.pe!=='volta',puxando=F.ligado&&(pe||F.arr>LIGACAO);
  F.ritmo=puxando?Math.min(F.ritmo+dt/.3,Math.max(F.ritmo-dt,380/F.rot)):limita(F.ritmo+(F.ligado?dt/.6:-dt/.8),0,1);
  const p=F.passo,trocando=p&&p.t!=='solta';
  // O motor leva um instante para mudar de rotação. Em marcha alta ele demora mais, como na moto.
  F.rot+=((trocando?F.sinc||F.rpm*.8:F.rpm)-F.rot)*(1-Math.exp(-dt/(trocando?.13:F.emb>.5?.18:[.18,.4,.65,.95,1.3,1.7,2.1][F.marcha])));
  const pisada=F.pe?pedalPartida(dt):0,w=pe?pisada:F.rot*6/(F.real?1:F.lento)*F.ritmo;F.w=w;F.giro+=w*dt;if(puxando){if(!NO_PE)F.part+=w*dt;else if(!pe)F.arranque+=w*dt}
  const eixo=AUTO?centrifuga(w,pe,dt):w;   // giro que chega ao câmbio
  // Troca de marcha: aperta a embreagem, gira o tambor passo a passo e solta.
  // Enquanto isso a moto continua andando: o eixo de saída gira livre e o primário se ajusta a ele.
  let puxa=0;
  if(p){
    if(p.t==='aperta'){puxa=1;if(F.emb>.98){p.t='gira';F.engatada=0;p.de=F.pos;p.para=F.pos;p.x=1}}
    else if(p.t==='gira'){puxa=1;
      if(p.x>=1){F.pos=p.para;if(QUATRO&&F.pos===5){F.pos=0;F.volta=false}const alvo=posDe(F.marcha);
        if(F.pos===alvo){F.engatada=F.marcha;if(F.marcha)F.vprim=-rel(F.marcha)*F.vsai;p.t='solta'}
        else{p.de=F.pos;p.para=F.pos+Math.sign(alvo-F.pos);p.x=0;const m=marchaEm(p.para);p.r=m&&rel(m);p.livre=F.prim;
          if(m){const passo=QUATRO?(QUATRO.livres[m]==='movida'?90*p.r:90):SOLTAS.movida.includes(m)?120*p.r:120,fim=.2;p.c=Math.round((F.prim+F.vprim*fim+p.r*(F.saida+F.vsai*fim))/passo)*passo}}}
      if(p.t==='gira'){p.x=Math.min(1,p.x+dt/(F.pressa?.15:.45));const y=Math.min(1,p.x/.65),s=y*y*(3-2*y),q=p.r?Math.min(1,s*1.6):0;F.pos=p.de+(p.para-p.de)*s;
        // A ponta do pedal desce para voltar marcha e sobe para passar; no fim ele volta sozinho.
        F.pisado=p.x<.65?s:.5+.5*Math.cos(Math.PI*(p.x-.65)/.35);if(p.x<1)F.lado=Math.sign(p.de-p.para);F.pedal=11*F.lado*F.pisado;
        F.saida+=F.vsai*dt;p.livre+=F.vprim*dt;F.prim=p.livre+(p.r?(p.c-p.r*F.saida-p.livre)*q:0);if(q===1){F.vprim=-p.r*F.vsai;p.livre=F.prim}}}
    else if(F.emb<.02)F.passo=null}
  F.emb+=limita(puxa-F.emb,-dt/.35,dt/.22);
  if(AUTO){if(p&&p.t==='aperta')F.lado=Math.sign(F.pos-posDe(F.marcha))||F.lado;F.pedal=F.lado*(4*F.emb+7*(F.emb>.5?F.pisado:0))}   // na Biz, o começo do curso do pedal solta a embreagem
  // O eixo primário acompanha o motor quando os discos estão apertados.
  if(!p||p.t!=='gira'){const solto=F.emb>.5;
    if(solto)F.vprim*=Math.exp(-dt/(F.engatada?3:1));else if(pe)F.vprim=-eixo*K1;else F.vprim+=(-eixo*K1-F.vprim)*(1-Math.exp(-dt*(1-F.emb)*18));
    const d=F.vprim*dt;F.prim+=d;if(F.engatada){F.saida-=d/rel(F.engatada);F.vsai=-F.vprim/rel(F.engatada)}else{F.vsai*=Math.exp(-dt/2);F.saida+=F.vsai*dt}}
}

/* ---------- Injeção eletrônica: peças novas e aba própria ---------- */
const cria=(tag,pai,txt,cl)=>{const e=document.createElement(tag);if(txt!=null)e.textContent=txt;if(cl)e.className=cl;if(pai)pai.append(e);return e};
const INJ=window.criaInjecao({T,motor,P,S,cena,render,cam,orb,tela,num,limita,mod,cria,abre,ACAB,parado,aplicaOp:()=>aplicaOp(),enquadra:s=>enquadra(s)});
// No motor e na aba Peças, estes nomes viram as peças do corpo do acelerador detalhado.
const CORPO=Object.keys(INJ.Q).filter(k=>['corpo','bico'].includes(INJ.Q[k].d.conj)),expande=l=>l.flatMap(id=>INJ.Q[id]?INJ.Q[id].ps.map(r=>r.p.id):[id]);
const NO_MOTOR=new Set(expande([...CORPO,'sensor_o2'])),TAMPA_TAMBOR=new Set(expande(['tb_tampa']));

/* ---------- Lista de peças ---------- */
const itemDe={},ITENS=[];
for(const c of window.PECAS)for(const x of c.itens){x.conjunto=c.conjunto;x.c=c;x.id=x.ids.split(' ')[0];x.original=x.n;x.n=EDICOES.nome(x);x.mostra=expande(x.ids.split(' '));x.todas=x.mostra.concat(x.outras?x.outras.split(' '):[]);x.qtd=x.q||x.todas.length;ITENS.push(x);
  for(const id of x.todas)if(P[id]){itemDe[id]=x;P[id].p.n=x.n}}

const REAL=window.criaRealismo({T,render,cena,sol,cam,orb,formas,cores,indices:f=>abre(bruto,f.c,f.v,1,1,Uint8Array),sombra:f=>abre(bruto,f.o,f.v,1,1,Uint8Array)});

/* ---------- Telas a mais (treinamento e outras) ----------
   Cada uma mora no próprio arquivo, carregado antes deste, que faz:
     (window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id,cria(app){return tela}})
   id vira o endereço (#id). O cartão da tela fica no bloco "funcoes" de index.html (data-tela="id"). A tela pode ter:
     painel      = o elemento com os controles (app.js põe na página e mostra só na hora certa)
     abre(resto) = chamada ao entrar, com o que vier depois de #id/ no endereço
     sub()       = devolve esse resto, para o endereço acompanhar
     semMotor()  = verdadeiro quando a tela não usa o 3D
     alvos()     = diz o que aparece, chamando app.mostra
     vista()     = de onde olhar: {de,c,r} ou app.vistaDe([peças])
     enquadra()  = no lugar de vista(), quando a tela calcula a própria câmera: {d,c,dist,min,max,y}
     mesmaCena() = verdadeiro quando a câmera deve ficar onde a pessoa deixou
     toca(peca,item,e) = toque no 3D, passo(dt) e sai()
     malhas()    = outras formas que também podem ser tocadas, além das peças
     fatias      = em quantas partes iguais, lado a lado, a tela divide o 3D; aí ela mesma desenha, em desenha() */
const EX={};
// ids sólidas, ids quase transparentes e ids acesas. real = metal de verdade em vez das cores de estudo.
// frente: as acesas aparecem por cima das quase transparentes, com a cor cheia.
// A peça clara com luz laranja fica rosada: escurecer a cor dela deixa o laranja cheio. Volta ao normal em seguida.
function escurece(r,sim){if(sim&&!r.cor0){r.cor0=r.mat.color.clone();r.mat.color.multiplyScalar(.22)}else if(!sim&&r.cor0){r.mat.color.copy(r.cor0);r.cor0=null}}
function mostraPecas({solidas,fracas,acesas,cor='#ff9500',real=false,opaco=.1,frente=false}){REAL.liga(real);const tem=(l,id)=>!!l&&l.has(id);
  for(const id in P)REAL.veste(P[id],false);INJ.arruma();   // arruma troca a forma das peças da injeção, por isso vem antes do metal
  for(const id in P){const r=P[id],a=tem(acesas,id);r.frente=frente&&a;escurece(r,r.frente);REAL.veste(r,real&&!a&&id!=='corrente');r.alvo=a||tem(solidas,id)?1:tem(fracas,id)?opaco:0;
    r.mat.clippingPlanes=semCorte;r.mat.side=T.FrontSide;r.mat.emissive.set(a?cor:0);r.mat.emissiveIntensity=a?.85:0;r.mat.needsUpdate=true;if(r.face)r.face.visible=false}
  aplicaOp()}

/* ---------- O que aparece ---------- */
const CASCA=new Set((MOTO.casca+' junta_dir junta_esq junta_tampa junta_carcaca carcaca_dir carcaca_esq tampa_dir tampa_esq tampa_cabecote cabecote cilindro suporte_comando').split(' '));
const FICA=new Set((MOTO.fica+' virabrequim biela pistao pino anel1 anel2 anel3 trava_pino1 trava_pino2 pinhao eng_motora eng_movida eng_primaria balanceiro bucha_balanceiro colar_balanceiro chaveta3 porca_balanceiro arruela_porca_bal arruela_bal_a arruela_bal_b mola_encosto anel_elastico_bal mola_am1 mola_am2 borracha1 borracha2 rol_vira0 rol_vira1 rol_bal0 rol_bal1 campana').split(' '));
const iCamb=pecas.findIndex(p=>p.id==='campana'), iFim=pecas.findIndex(p=>p.id==='tela_oleo');
const CAMBIO=new Set(pecas.filter((p,i)=>p.id==='pedal'||FICA.has(p.id)||(i>=iCamb&&i<iFim)).map(p=>p.id).concat(MOTO.cambio.split(' ')));
const ALTO=new Set('comando coroa corrente tensor guia'.split(' '));
// O motor fechado aparece com o metal de verdade, como na aba Peças. As outras vistas ficam com as cores de estudo.
function alvos(rapido){
  const fora=S.tela==='func'&&F.vista==='fechado',real=S.tela==='pecas'&&!!L.item&&!L.noMotor;REAL.liga(real||fora);
  for(const id in P){REAL.veste(P[id],false);P[id].frente=false;escurece(P[id])}
  if(EX[S.tela]){if(EX[S.tela].alvos)EX[S.tela].alvos();if(rapido)for(const id in P)P[id].op=P[id].alvo;aplicaOp();return}
  if(S.tela==='injecao'){INJ.alvos();if(rapido)for(const id in P)P[id].op=P[id].alvo;aplicaOp();return}
  const t=cortado(),pc=S.tela==='pecas',v=F.vista;
  for(const id in P){const r=P[id];
    r.alvo=pc?(L.item&&(L.noMotor?L.item.todas:L.item.mostra).includes(id)?1:L.noMotor&&CASCA.has(id)?.1:0):r.inj?(!NO_MOTOR.has(id)||v==='cambio'&&!t?0:TAMPA_TAMBOR.has(id)&&(t||v!=='fechado')?.0:1):t?1:v==='fechado'?1:v==='cambio'?(CAMBIO.has(id)?1:0):CASCA.has(id)?.12:1;
    if(!pc&&!t&&mostraFogo()&&r.alvo===1&&NA_FRENTE.test(id))r.alvo=id==='corrente'||id==='coroa'?.35:.2;
    if(rapido)r.op=r.alvo;
    r.mat.clippingPlanes=t&&!INTEIRAS.has(id)?corteDe(r.p):semCorte;r.mat.side=t?T.DoubleSide:T.FrontSide;r.mat.needsUpdate=true;
    if(r.face)r.face.visible=t&&r.alvo>0&&!INTEIRAS.has(id);
    const aceso=!t&&!pc&&F.marcha&&PECAS_MARCHA[F.marcha].includes(id);r.mat.emissive.set(aceso?cores[r.p.c]:0);r.mat.emissiveIntensity=aceso?.45:0;
    if(pc&&L.noMotor&&r.alvo===1){r.mat.emissive.set('#ff9500');r.mat.emissiveIntensity=.85}}
  INJ.arruma();if(real)for(const id of L.item.mostra)REAL.veste(P[id],true);if(fora)for(const id in P)if(id!=='corrente')REAL.veste(P[id],true);aplicaOp()}
function aplicaOp(dt){const corta=cortado();QUEIMA.grupo.visible=corta;for(const q of QUEIMAS)q.vol.visible=mostraFogo();for(const id in P){const r=P[id];if(dt)r.op+=limita(r.alvo-r.op,-dt*2.2,dt*2.2);
  const tr=r.op<.995;if(r.mat.transparent!==(tr||!!r.frente)){r.mat.transparent=tr||!!r.frente;r.mat.needsUpdate=true}r.mat.depthWrite=!tr;
  r.mat.opacity=r.op;r.o.renderOrder=r.frente?3:tr?2:0;r.o.visible=r.op>.01&&!(corta&&r.fora)}}

/* ---------- Câmera ---------- */
// Direção de onde se olha, centro e raio, nas medidas do modelo.
const VISTAS={tempos:{de:[1,-.1,.08],...MOTO.vistas.tempos},fechado:{de:[.8,-1,.45],...MOTO.vistas.motor},dentro:{de:[.8,-1,.45],...MOTO.vistas.motor},cambio:{de:[.75,1,.6],...MOTO.vistas.cambio}};
let viagem=null,raioPeca=100,girou=false;try{girou=localStorage.getItem('motor3d-girou')==='1'}catch(e){}
function vistaPeca(ids=L.item.mostra){ // enquadra só a peça escolhida, seja ela grande ou pequena
  motor.updateMatrixWorld(true);const b=new T.Box3();for(const id of ids)if(P[id])b.expandByObject(P[id].o);
  const c=b.getCenter(new T.Vector3());const t=b.getSize(new T.Vector3()),lado=Math.hypot(t.x,t.z)/2;return{de:[c.x<-25?-.8:.8,-1,.45],mundo:c,r:Math.max(2,t.length()/2*1.12),lado,alto:t.y/2*.95+lado*.33}}
/* Ligar o motor e injeção: o que está à vista cabe no espaço livre do palco, com o centro no meio desse espaço.
   Cada peça entra com alguns pontos da própria malha. de = de onde se olha, nas medidas da cena. livre = quanto fica ocupado em cada borda, em px. */
// Em Mostrar ao cliente cada peça tem metade da largura.
let desvio=0;const poeDesvio=y=>{desvio=y;const l=tela.clientWidth/(EX[S.tela]&&EX[S.tela].fatias||1),h=tela.clientHeight;if(y)cam.setViewOffset(l,h,0,-y,l,h);else cam.clearViewOffset()};
const pontosDe=g=>g.userData.pontos||(g.userData.pontos=(a=>{const l=[],n=Math.max(1,Math.floor(a.count/250));for(let i=0;i<a.count;i+=n)l.push(new T.Vector3().fromBufferAttribute(a,i));return l})(g.attributes.position));
function enquadraLivre(suave,de,{alto,baixo,lados,cheio},min){
  const l=tela.clientWidth,h=tela.clientHeight,ky=Math.tan(cam.fov*GR/2),kx=ky*l/h*(l-lados*2)/l*cheio,kl=ky*(h-alto-baixo)/h*cheio,f=de.normalize(),x=new T.Vector3().crossVectors(cam.up,f).normalize(),y=new T.Vector3().crossVectors(f,x);
  // A distância certa sai direto das contas: para cada lado, o ponto que chegaria primeiro à borda.
  const m=[-1e9,-1e9,-1e9,-1e9,-1e9,1e9],p=new T.Vector3();motor.updateMatrixWorld(true);
  for(const id in P){const r=P[id];if(r.alvo<.01||!r.o.geometry)continue;for(const v of pontosDe(r.o.geometry)){p.copy(v).applyMatrix4(r.o.matrixWorld);const a=p.dot(x),b=p.dot(y),c=p.dot(f);
    m[0]=Math.max(m[0],a+kx*c);m[1]=Math.max(m[1],-a+kx*c);m[2]=Math.max(m[2],b+kl*c);m[3]=Math.max(m[3],-b+kl*c);m[4]=Math.max(m[4],c);m[5]=Math.min(m[5],c)}}
  const meio=(m[4]+m[5])/2,dist=Math.max((m[0]+m[1])/2/kx,(m[2]+m[3])/2/kl)-meio;
  const alvo=x.multiplyScalar((m[0]-m[1])/2).addScaledVector(y,(m[2]-m[3])/2).addScaledVector(f,meio);
  const d=f.multiplyScalar(dist).add(alvo);poeCamera(suave,d,alvo,dist,min||dist*.35,2600,(alto-baixo)/2);return[d,alvo]}
const deOnde=q=>new T.Vector3(q[0],q[2],-q[1]);
function poeCamera(suave,d,c,dist,min,max,y=0){
  cam.near=Math.max(.2,dist/60);cam.far=dist*20+2000;cam.updateProjectionMatrix();orb.minDistance=min;orb.maxDistance=max;
  if(suave&&!parado)viagem={t:0,p0:cam.position.clone(),c0:orb.target.clone(),p1:d,c1:c,y0:desvio,y1:y};else{viagem=null;poeDesvio(y);cam.position.copy(d);orb.target.copy(c);orb.update()}}
// Motor ligado: chega perto do cilindro, no espaço livre entre os botões.
function enquadraFogo(suave,de,alto,baixo){motor.updateMatrixWorld(true);const b=new T.Box3();for(const id of ['cilindro','cabecote'])b.expandByObject(P[id].o);
  const h=tela.clientHeight,fv=cam.fov*GR/2,fh=Math.atan(Math.tan(fv)*tela.clientWidth/h),r=b.getSize(new T.Vector3()).length()/2*.8,c=b.getCenter(new T.Vector3()),dist=r/Math.sin(Math.min(Math.atan(Math.tan(fv)*(h-alto-baixo)/h),fh));
  poeCamera(suave,(de||deOnde(VISTAS.dentro.de)).normalize().multiplyScalar(dist).add(c),c,dist,90,2600,(alto-baixo)/2)}
// O que está escrito por cima do 3D, no celular: o motor e a peça enchem o resto. Os botões do canto direito não contam.
const fimDoTexto=e=>{const r=document.createRange();r.selectNodeContents(e);return r.getBoundingClientRect().bottom-palco3d.getBoundingClientRect().top};   // Boa e Gasta: a caixa vai até o pé, a palavra não
function sobrando(){const mede=(s,f)=>s.reduce((m,q)=>{for(const e of palco3d.querySelectorAll(q))if(e.getClientRects().length)m=Math.max(m,f(e));return m},8);
  return{alto:mede(['.volta-topo','.nome-cima','.treino-pede','.c-faixa strong'],e=>e.localName==='strong'?fimDoTexto(e)+4:e.offsetTop+e.offsetHeight),baixo:mede(['.dica','.peca-modo','.c-modo'],e=>palco3d.clientHeight-e.offsetTop+2)}}
// A peça sozinha gira na tela: a distância em que ela cabe em toda a volta. Em Mostrar ao cliente ela só balança para os lados.
function distGirando(v,alto,baixo){const kl=Math.tan(cam.fov*GR/2)*.94,ky=kl*(1-(alto+baixo)/tela.clientHeight),kx=kl*cam.aspect,d0=deOnde(v.de).normalize(),f=new T.Vector3(),x=new T.Vector3(),y=new T.Vector3(),p=new T.Vector3(),voltas=S.tela==='pecas'?[0,1,2,3,4,5,6,7].map(i=>i*Math.PI/4):[-.38,0,.38];let m=0;
  for(const g of voltas){f.copy(d0).applyAxisAngle(cam.up,g);x.crossVectors(cam.up,f).normalize();y.crossVectors(f,x);
    for(const id in P){const r=P[id];if(r.alvo<.2||!r.o.geometry)continue;for(const q of pontosDe(r.o.geometry)){p.copy(q).applyMatrix4(r.o.matrixWorld).sub(v.mundo);m=Math.max(m,p.dot(f)+Math.max(Math.abs(p.dot(x))/kx,Math.abs(p.dot(y))/ky))}}}
  return m}
const palco3d=document.querySelector('.palco');
function enquadra(suave,de){
  if(S.tela==='func'){const c=$('por-cima'),[alto,baixo]=DEITADO.matches?[8,8]:[c.offsetTop+c.offsetHeight,$('bloco-lento').offsetHeight+16];   // deitado, os botões ficam dos lados do motor
    if(comFogo){enquadraFogo(suave,de,alto,baixo);return}enquadraLivre(suave,de||deOnde(VISTAS[F.vista].de),{alto,baixo,lados:0,cheio:tela.clientWidth<700?.96:.93},120);return}
  if(S.tela==='injecao'){const v=INJ.vista();v.pronto(()=>INJ.mira(...enquadraLivre(suave,deOnde(v.de),INJ.livre())));return}
  if(EX[S.tela]&&EX[S.tela].enquadra){const v=EX[S.tela].enquadra();if(v)poeCamera(suave,v.d,v.c,v.dist,v.min,v.max,v.y);return}   // a tela faz a própria conta
  // alto e baixo = quanto o texto por cima do 3D toma em cima e embaixo, em px
  const tl=EX[S.tela],ex=tl&&tl.vista(),{alto=0,baixo=0}=(cel()?sobrando():S.tela==='tempos'?{baixo:Math.max($('recentrar').offsetHeight,$('dica').offsetHeight)+20}:tl&&tl.livre&&tl.livre())||{},so=ex?!!ex.mundo:S.tela==='pecas'&&!L.noMotor,v=ex||(so?vistaPeca():VISTAS[S.tela==='tempos'?'tempos':S.tela==='pecas'?'fechado':F.vista]),a=cam.aspect,ty=Math.tan(cam.fov*GR/2);
  if(cel()&&(v.c===VISTAS.fechado.c||v===VISTAS.tempos)){enquadraLivre(suave,deOnde(v.de),{alto,baixo,lados:0,cheio:.96},120);return}   // o motor inteiro
  const fv=Math.atan(ty*(1-(alto+baixo)/tela.clientHeight)),fh=Math.atan(ty*a),dist=so?Math.max(2,cel()&&S.tela!=='treino'?distGirando(v,alto,baixo):Math.max(v.alto/Math.tan(fv),v.lado/Math.tan(fh))*1.08+v.lado*.6):v.r/Math.sin(Math.min(fv,fh*1.12));
  if(so)raioPeca=v.r;const c=v.mundo||new T.Vector3(v.c[0],v.c[2],-v.c[1]),d=new T.Vector3(v.de[0],v.de[2],-v.de[1]).normalize().multiplyScalar(dist).add(c);
  poeCamera(suave,d,c,dist,so?v.r*.6:Math.min(120,v.r*2),so?dist*3:2600,(alto-baixo)/2)}
orb.addEventListener('start',()=>{viagem=null;orb.autoRotate=false;if(girou){$('dica').hidden=true;return}
  // Quem já girou uma vez não precisa mais da dica neste aparelho.
  girou=true;try{localStorage.setItem('motor3d-girou','1')}catch(e){}
  if(parado)$('dica').hidden=true;else $('dica').animate([{opacity:1},{opacity:0}],200).onfinish=()=>{$('dica').hidden=true}});
function tamanho(){const l=tela.clientWidth,h=tela.clientHeight;if(!l||!h)return;const a0=cam.aspect;render.setSize(l,h,false);cam.aspect=l/h/(EX[S.tela]&&EX[S.tela].fatias||1);cam.updateProjectionMatrix();if(desvio)poeDesvio(desvio);if(Math.abs(a0-cam.aspect)>.02)enquadra(false)}
new ResizeObserver(tamanho).observe(tela);
// O iPhone joga fora o 3D quando falta memória (ao trocar de aplicativo, por exemplo). Na volta, a luz precisa ser refeita.
tela.addEventListener('webglcontextrestored',()=>{REAL.refaz(luzSala());tamanho()});

/* ---------- Tocar em uma peça ---------- */
const raio=new T.Raycaster();let toque=null,marcada=null,tempoPeca=0;
tela.addEventListener('pointerdown',e=>{toque=[e.clientX,e.clientY];tela.dataset.mouse=1});tela.addEventListener('blur',()=>{delete tela.dataset.mouse});
tela.addEventListener('pointerup',e=>{if(S.tela==='pecas'||!toque||Math.hypot(e.clientX-toque[0],e.clientY-toque[1])>6)return;
  const q=tela.getBoundingClientRect();raio.setFromCamera(new T.Vector2((e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2),cam);
  const lista=[];for(const id in P){const r=P[id];if(r.o.visible&&r.op>.5)lista.push(r.o);if(r.face&&r.face.visible)lista.push(r.face)}
  if(EX[S.tela]&&EX[S.tela].malhas)lista.push(...EX[S.tela].malhas());
  const h=raio.intersectObjects(lista,false).find(x=>!cortado()||x.point.x<=.05);if(EX[S.tela]){const p=h?h.object.userData.peca:null;if(EX[S.tela].toca)EX[S.tela].toca(p,p&&itemDe[p.id]||null,e);return}if(S.tela==='injecao'){INJ.toca(h&&h.object.userData.peca);$('dica').hidden=true;return}marca(h?h.object.userData.peca:null)});
function marca(p){if(marcada)marcada=null;const c=$('peca');if(!p){c.hidden=true;alvos();return}
  marcada=p;$('peca-nome').textContent=p.n;c.hidden=false;$('dica').hidden=true;tempoPeca=6;alvos();const r=P[p.id];r.mat.emissive.set('#ffb000');r.mat.emissiveIntensity=.55;
  if(r.face){r.face.material.emissive.set('#ffb000');r.face.material.emissiveIntensity=.45}}
function desmarca(){for(const id in P)if(P[id].face)P[id].face.material.emissiveIntensity=0}
const _marca=marca;marca=function(p){desmarca();_marca(p)};

/* ---------- Tela 1: controles, leituras e gráficos ---------- */
let faseAtual=-1;const Q=S.tempos;
function mostraTempos(){
  const g=mod(Q.giro,720),f=Math.min(3,Math.floor(g/180));
  $('t-giro').value=g;$('t-ang').textContent=num(g)+'°';
  $('l-adm').textContent=num(le('LA',g),1)+' mm';$('l-esc').textContent=num(le('LE',g),1)+' mm';
  $('l-pis').textContent=num(z0-alturaPino(g),1)+' mm';$('l-pre').textContent=num(le('PR',g),1)+' bar';
  gValv.cursor(g);gPres.cursor(g);if(gCil)gCil(g);
  if(f!==faseAtual){faseAtual=f;const x=FASES[f];$('fase-titulo').textContent=x.titulo;$('fase-texto').textContent=x.texto;$('aviso').textContent=x.nome;document.documentElement.style.setProperty('--fase',x.cor);
    for(const b of $('fases').children)b.setAttribute('aria-pressed',b.dataset.fase==f)}}
const botaoPlay=()=>{$('t-play').textContent=Q.roda?'Pausar':'Girar'};
$('t-play').onclick=()=>{Q.roda=!Q.roda;botaoPlay()};
$('t-giro').oninput=e=>{Q.giro=+e.target.value;Q.roda=false;botaoPlay();mostraTempos()};
$('t-vel').oninput=e=>{Q.vel=+e.target.value};
$('fases').onclick=e=>{const b=e.target.closest('button');if(!b)return;Q.giro=+b.dataset.ir;Q.roda=false;botaoPlay();mostraTempos()};

const SVG='http://www.w3.org/2000/svg';
const el=(n,a,pai,txt)=>{const e=document.createElementNS(SVG,n);for(const k in a)e.setAttribute(k,a[k]);if(txt!=null)e.textContent=txt;if(pai)pai.append(e);return e};
function grafico(caixa,series,max,marcas,casas,unidade){
  const L=352,A=132,x0=26,x1=L-6,y0=A-20,y1=8,X=g=>x0+(x1-x0)*g/720,Y=v=>y0-(y0-y1)*v/max;
  const s=el('svg',{viewBox:`0 0 ${L} ${A}`,role:'img','aria-label':series.map(q=>q.nome).join(' e ')+' ao longo de 720 graus do virabrequim'},caixa);
  for(const m of marcas){el('line',{x1:x0,x2:x1,y1:Y(m),y2:Y(m),stroke:'#e3e6e8'},s);el('text',{x:x0-6,y:Y(m)+4,'text-anchor':'end'},s,m)}
  for(let g=0;g<=720;g+=180)el('text',{x:X(g),y:A-4,'text-anchor':g===0?'start':g===720?'end':'middle'},s,g+'°');
  for(const q of series){el('path',{d:TAB[q.t].map((v,i)=>(i?'L':'M')+X(i*3).toFixed(1)+' '+Y(v).toFixed(1)).join(''),fill:'none',stroke:q.cor,'stroke-width':2,'stroke-linejoin':'round'},s);
    if(q.rot)el('text',{x:X(q.rot[0]),y:Y(q.rot[1]),'text-anchor':q.rot[2]||'middle',style:'font-weight:600;fill:var(--tinta)'},s,q.nome)}
  const lin=el('line',{y1:y1,y2:y0,stroke:'#16191d'},s),bol=series.map(q=>el('circle',{r:4.5,fill:q.cor,stroke:'#fff','stroke-width':2},s));
  const mira=el('line',{y1:y1,y2:y0,stroke:'#565d66',visibility:'hidden'},s),bal=document.createElement('div');bal.className='balao';bal.hidden=true;caixa.append(bal);
  const de=e=>{const r=s.getBoundingClientRect();return limita(((e.clientX-r.left)/r.width*L-x0)/(x1-x0)*720,0,720)};
  s.addEventListener('pointermove',e=>{const g=Math.round(de(e));mira.setAttribute('x1',X(g));mira.setAttribute('x2',X(g));mira.setAttribute('visibility','visible');bal.hidden=false;bal.replaceChildren();
    const t=document.createElement('div');t.textContent=g+'°';bal.append(t);
    for(const q of series){const d=document.createElement('div'),i=document.createElement('i'),b=document.createElement('b');i.className='cor';i.style.background=q.cor;b.textContent=num(le(q.t,Math.min(g,719.99)),casas)+' '+unidade;d.append(i,b,' '+q.nome);bal.append(d)}
    const p=X(g)/L*100;bal.style.left=p<50?`calc(${p}% + 10px)`:'';bal.style.right=p<50?'':`calc(${100-p}% + 10px)`});
  s.addEventListener('pointerleave',()=>{bal.hidden=true;mira.setAttribute('visibility','hidden')});
  s.addEventListener('click',e=>{Q.giro=de(e);Q.roda=false;botaoPlay();mostraTempos()});
  return{cursor(g){lin.setAttribute('x1',X(g));lin.setAttribute('x2',X(g));series.forEach((q,i)=>{bol[i].setAttribute('cx',X(g));bol[i].setAttribute('cy',Y(le(q.t,g)))})}}}
const gValv=grafico($('g-valv'),[{nome:'Admissão',t:'LA',cor:'#2a78d6',rot:[215,6.2,'start']},{nome:'Escape',t:'LE',cor:'#d8573b',rot:[508,6.2,'end']}],MOTO.escalaValvula,[0,MOTO.escalaValvula/2,MOTO.escalaValvula],1,'mm');
const gPres=grafico($('g-pres'),[{nome:'Pressão',t:'PR',cor:'#d9631e'}],50,[0,25,50],1,'bar');
// Dois cilindros: uma faixa com os tempos de cada um. O corte mostra o primeiro, da esquerda.
const gCil=DOIS&&(()=>{$('f-cilindros').hidden=false;const L=352,x0=26,x1=L-6,X=g=>x0+(x1-x0)*g/720,s=el('svg',{viewBox:`0 0 ${L} 92`,role:'img','aria-label':'O tempo de cada cilindro ao longo de 720 graus do virabrequim'},$('g-cil'));
  CILINDROS.forEach((c,i)=>{const y=10+i*32;el('text',{x:x0-6,y:y+16,'text-anchor':'end'},s,i+1);
    for(let k=-4;k<4;k++){const a=Math.max(0,k*180+c.atraso),b=Math.min(720,k*180+180+c.atraso);if(a>=b)continue;const f=FASES[mod(k,4)];el('rect',{x:X(a)+.5,y,width:X(b)-X(a)-1,height:24,fill:f.cor},s);
      if(b-a>=180)el('text',{x:X((a+b)/2),y:y+16,'text-anchor':'middle',style:'fill:#fff;font-weight:600'},s,f.nome)}});
  for(let g=0;g<=720;g+=180)el('text',{x:X(g),y:88,'text-anchor':g===0?'start':g===720?'end':'middle'},s,g+'°');
  const lin=el('line',{y1:6,y2:70,stroke:'#16191d','stroke-width':2},s);
  s.addEventListener('click',e=>{const r=s.getBoundingClientRect();Q.giro=limita(((e.clientX-r.left)/r.width*L-x0)/(x1-x0)*720,0,720);Q.roda=false;botaoPlay();mostraTempos()});
  return g=>{lin.setAttribute('x1',X(g));lin.setAttribute('x2',X(g));const h=mod(g-DOIS.atraso,720);
    $('l-cil').textContent=`O corte mostra o cilindro 1, da esquerda. Agora o cilindro 2, da direita, está em ${FASES[Math.min(3,Math.floor(h/180))].nome.toLowerCase()}, com o pistão ${num(z0-alturaPino(h),1)} mm abaixo do ponto alto. As faíscas saem com 270° e depois 450° de intervalo.`}})();
{const t=$('tabela'),lin=(a,tag)=>{const r=t.insertRow();for(const x of a){const c=document.createElement(tag);c.textContent=x;r.append(c)}};
 lin(['Ângulo','Admissão (mm)','Escape (mm)','Pressão (bar)'],'th');for(let g=0;g<=720;g+=60){const i=g/3;lin([g+'°',num(TAB.LA[i],1),num(TAB.LE[i],1),num(TAB.PR[i],1)],'td')}}

/* ---------- Tela 2: controles ---------- */
// A barra (ligar, marcha, acelerador e velocidade) é de comandos.js. Aqui fica o que está em cima do 3D.
function mostraFunc(){
  $('f-lento-v').textContent=num(F.lento)+' vezes';$('f-lento').setAttribute('aria-valuetext',num(F.lento)+' vezes mais devagar');$('lento-quanto').hidden=F.real;
  $('f-devagar').setAttribute('aria-pressed',!F.real);
  for(const b of $('vistas').children)b.setAttribute('aria-pressed',b.dataset.v===F.vista);
  if(window.COMANDOS)COMANDOS.mostra()}
function daPartida(){F.ligado=true;if(NO_PE&&!AUTO)pisa();else{F.arr=1.1;if(som&&som.ligado)som.arranca()}}
$('f-lento').oninput=e=>{F.lento=+e.target.value;ajustaVel()};
const filme=real=>{if(F.real===real)return;F.real=real;ajustaVel()};
$('f-devagar').onclick=()=>filme(!F.real);
// Ao trocar a velocidade do filme, câmbio e motor mudam juntos.
function ajustaVel(){const n=F.rot*6/(F.real?1:F.lento)*F.ritmo,k=F.w>0?n/F.w:0;F.vprim*=k;F.vsai*=k;F.vcarc*=k;F.w=n;mostraFunc()}
$('vistas').onclick=e=>{const b=e.target.closest('button');if(!b)return;const a=VISTAS[F.vista],fogo=comFogo;F.vista=b.dataset.v;comFogo=mostraFogo();mostraFunc();alvos();if(a.c!==VISTAS[F.vista].c||fogo!==comFogo)enquadra(true)};

/* ---------- Tela 4: peças, com fotos ----------
   Primeiro a parte do motor, depois as peças dela. As fotos ficam na pasta fotos, com o nome da peça no 3D. */
const limpo=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const foto=(pai,nome)=>{const i=cria('img',pai);i.loading='lazy';i.alt='';i.src=MOTO.fotos+(MOTO.nomeFoto?MOTO.nomeFoto(nome):nome)+'.webp';return i};
function cartao(pai,x,clique){const b=cria('button',pai);b.type='button';foto(b,x.id);cria('span',b,x.n);b.onclick=clique;return b}

window.PECAS.forEach((c,i)=>{const b=cria('button',$('p-conjuntos'));b.type='button';foto(b,'conjunto-'+i);cria('strong',b,c.conjunto);cria('small',b,c.itens.length+' peças');b.onclick=()=>abrePeca(c.itens[0],'outras')});
function mostraConjunto(c){if(L.conj===c)return;L.conj=c;$('p-grade').replaceChildren();if(!c)return;$('p-conj-nome').textContent=c.conjunto;
  for(const x of c.itens)x.botao=cartao($('p-grade'),x,()=>{escolhe(x);endereco(true);scrollTo({top:0,behavior:parado?'auto':'smooth'})})}
function modoPeca(m){if(L.noMotor===m)return;L.noMotor=m;escolhe(L.item,true)}
$('p-so').onclick=()=>modoPeca(false);$('p-motor').onclick=()=>modoPeca(true);
function escolhe(x,suave){
  mostraConjunto(x.c);L.item=x;for(const y of x.c.itens)y.botao.setAttribute('aria-pressed',y===x);
  $('p-nome').textContent=$('p-nome-cima').textContent=x.n;$('p-texto').textContent=x.t;$('p-qtd').textContent=x.qtd===1?'1 no motor':x.qtd+' no motor';mostraLocal(x);FICHAS.mostra(x);edita(false);if(window.TROCA_JUNTO)TROCA_JUNTO.mostra(x,itemDe,abrePeca,vaiCliente);mostraAba(L.aba);
  $('p-so').setAttribute('aria-pressed',!L.noMotor);$('p-motor').setAttribute('aria-pressed',L.noMotor);
  if(S.tela==='pecas'){alvos(true);enquadra(suave)}}
// Abre a tela da peça, vinda da lista de partes, da busca ou do motor.
function abrePeca(x,aba='tecnica'){L.noMotor=false;L.aba=aba;mostraConjunto(x.c);L.item=x;abreTela('pecas')}
// Ao lado da peça aparece uma coisa por vez: a ficha técnica, o que trocar junto ou as outras peças do conjunto.
function mostraAba(a){L.aba=a;const junto=$('p-junto').childElementCount>0;if(a==='junto'&&!junto)a='tecnica';
  for(const b of $('p-abas').children){const k=b.dataset.aba;b.hidden=k==='junto'&&!junto;b.setAttribute('aria-pressed',k===a);$('p-'+k).hidden=k!==a}}
for(const b of $('p-abas').children)b.onclick=()=>mostraAba(b.dataset.aba);
$('p-volta').onclick=()=>{const i=window.PECAS.indexOf(L.conj);mostraPartes();$('p-conjuntos').children[i].focus({preventScroll:true})};
function mostraPartes(){L.item=null;mostraConjunto(null);abreTela('pecas')}
function filtra(){const q=limpo($('p-busca').value.trim()),l=q?ITENS.filter(x=>limpo(x.n+' '+x.conjunto+' '+EDICOES.local(x)+' '+FICHAS.busca(x)).includes(q)).sort((a,b)=>limpo(b.n).includes(q)-limpo(a.n).includes(q)):[];   // primeiro as que têm a palavra no nome
  $('p-conjuntos').hidden=!!q;$('p-achadas').hidden=!q;$('p-achadas').replaceChildren();for(const x of l)cartao($('p-achadas'),x,()=>abrePeca(x));
  $('p-conta').textContent=!q?'':l.length?l.length+(l.length===1?' peça encontrada':' peças encontradas'):'Nenhuma peça com esse nome ou código. Tente uma palavra mais curta.'}
$('p-busca').oninput=filtra;filtra();
$('peca').onclick=()=>{const x=marcada&&itemDe[marcada.id];if(x)abrePeca(x)};

// Nome e localização: cada pessoa muda no próprio aparelho (edicoes.js guarda).
function mostraLocal(x){const l=EDICOES.local(x);$('p-local').textContent=l||'Em branco';$('p-local').classList.toggle('vazio',!l)}
function edita(abre){const x=L.item;$('p-form').hidden=!abre;$('p-ficha').classList.toggle('editando',abre);$('p-erro').hidden=true;if(!abre)return;
  $('p-ed-nome').value=x.n;$('p-ed-nome').placeholder=x.original;$('p-ed-local').value=EDICOES.local(x);$('p-original').hidden=!EDICOES.mudou(x)}
function guarda(ok){const x=L.item;if(!ok){$('p-erro').hidden=false;return}
  x.n=EDICOES.nome(x);for(const id of x.todas)if(P[id])P[id].p.n=x.n;x.botao.querySelector('span').textContent=x.n;filtra();escolhe(x,true);$('p-editar').focus()}
$('p-editar').onclick=()=>{edita(true);$('p-ed-local').focus()};
$('p-cancela').onclick=()=>{edita(false);$('p-editar').focus()};
$('p-form').onsubmit=e=>{e.preventDefault();guarda(EDICOES.salva(L.item,$('p-ed-nome').value,$('p-ed-local').value))};
$('p-original').onclick=()=>guarda(EDICOES.volta(L.item));
$('p-copia').onclick=()=>{const a=document.createElement('a'),u=URL.createObjectURL(new Blob([EDICOES.copia()],{type:'application/json'}));a.href=u;a.download='nomes-e-localizacoes.json';a.click();setTimeout(()=>URL.revokeObjectURL(u),1e4)};
$('p-abre').onclick=()=>$('p-arquivo').click();
$('p-arquivo').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let n;
  try{n=EDICOES.abre(await f.text())}catch(erro){$('p-copia-nota').textContent='Não consegui abrir esse arquivo. Escolha o nomes-e-localizacoes.json que este site salvou.';return}
  for(const x of ITENS){x.n=EDICOES.nome(x);for(const id of x.todas)if(P[id])P[id].p.n=x.n}filtra();$('p-copia-nota').textContent='Pronto: '+n+(n===1?' peça atualizada':' peças atualizadas')+' neste aparelho.'};

/* ---------- Som (feito na hora pelo som.js, sem gravação) ---------- */
let som=null;
function ligaSom(on){
  if(on&&!som)som=window.__motor.som=window.SomMotor.cria(TAB,CILINDROS.map(c=>c.atraso));if(som){som.ligado=on;on?som.c.resume():som.c.suspend()}}
// O som segue sempre a rotação real, mesmo com a imagem em câmera lenta.
function poeSom(){if(!som||!som.ligado)return;const puxando=F.pe?F.pe!=='volta':F.arr>LIGACAO,solto=F.passo&&F.passo.t!=='solta';
  som.poe(F.rot*F.ritmo,S.tela!=='func'?0:puxando?.12:!F.ligado?.3*F.ritmo:solto?.6:1)}

/* ---------- Borrão de movimento ----------
   Na rotação real o motor dá mais de uma volta entre duas imagens da tela. Mostrar só uma posição por imagem
   faria as peças parecerem lentas ou girando para trás. Aqui cada imagem é a média de várias posições,
   como o olho vê uma peça girando depressa. */
const borrao=(()=>{
  const gl=render.getContext();if(!gl.getExtension('EXT_color_buffer_float')&&!gl.getExtension('EXT_color_buffer_half_float'))return null;
  const ce=new T.Scene(),ca=new T.OrthographicCamera(-1,1,1,-1,0,1),vs='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
  const faz=(fs,o)=>new T.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:vs,fragmentShader:'uniform sampler2D t;varying vec2 u;void main(){vec4 c=texture2D(t,u);'+fs+'}',depthTest:false,depthWrite:false,toneMapped:false,...o});
  const soma=faz('gl_FragColor=vec4(pow(c.rgb,vec3(2.2)),c.a);',{blending:T.CustomBlending,blendSrc:T.ConstantAlphaFactor,blendDst:T.OneMinusConstantAlphaFactor});
  const mostra=faz('gl_FragColor=vec4(min(pow(max(c.rgb,0.),vec3(1./2.2)),vec3(c.a)),c.a);',{blending:T.NoBlending});
  const q=new T.Mesh(new T.PlaneGeometry(2,2),soma);q.frustumCulled=false;ce.add(q);
  let foto=null,guarda=null,ativo=false,n=4,max=6,media=16,vez=0;const vista=new T.Matrix4(),tam=new T.Vector2();
  const quadro=()=>render.render(ce,ca);
  return{para(){ativo=false},get n(){return n},
    // de, ate: onde as peças estavam no quadro anterior e onde estão agora
    desenha(de,ate,dt){
      render.getDrawingBufferSize(tam);
      if(!foto||foto.image.width!==tam.x||foto.image.height!==tam.y){if(foto){foto.dispose();guarda.dispose()}
        foto=new T.FramebufferTexture(tam.x,tam.y);guarda=new T.WebGLRenderTarget(tam.x,tam.y,{type:T.HalfFloatType,depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});ativo=false}
      // Menos posições por imagem se o aparelho não acompanhar.
      media+=(dt*1000-media)*.05;if(++vez>30){if(media>26&&n>1){n--;max=n;vez=0}else if(media<18&&n<max){n++;vez=0}}
      const mexeu=cam.position.distanceToSquared(_v.setFromMatrixPosition(vista))>.01;vista.copy(cam.matrixWorld);
      const K=ativo?n:12,e=ativo?Math.exp(-dt/(mexeu?.015:.07)):0,c=(1-e)/K;ativo=true;
      for(let k=1;k<=K;k++){const s=(k-Math.random())/K,m=x=>de[x]+(ate[x]-de[x])*s;
        poeMotor(m('giro'));poeCambio({giro:m('giro'),prim:m('prim'),saida:m('saida'),part:m('part'),carc:m('carc'),arranque:m('arranque'),engk:ate.engk,emb:ate.emb,pos:ate.pos,pedal:ate.pedal});
        render.render(cena,cam);render.copyFramebufferToTexture(foto);
        q.material=soma;soma.uniforms.t.value=foto;soma.blendAlpha=c/(e+k*c);
        render.setRenderTarget(guarda);render.autoClear=false;quadro();render.setRenderTarget(null);render.autoClear=true}
      q.material=mostra;mostra.uniforms.t.value=guarda.texture;quadro()}}})();
const onde=()=>({giro:F.giro,prim:F.prim,saida:F.saida,part:F.part,carc:F.carc,arranque:F.arranque,emb:F.emb,pos:F.pos,pedal:F.pedal,engk:F.engk});

/* ---------- Troca de tela ---------- */
const TELAS=['tempos','func','injecao','pecas'], ENDERECO={inicio:'#inicio',tempos:'#quatro-tempos',func:'#funcionando',injecao:'#injecao',pecas:'#pecas'};
const DICA=$('dica').textContent;
// Guarda a tela no endereço, para o botão voltar do navegador funcionar.
let voltando=false;
function endereco(troca){const sub=EX[S.tela]&&EX[S.tela].sub&&EX[S.tela].sub(),h=ENDERECO[S.tela]+(S.tela==='pecas'&&L.item?'/'+L.item.id:sub?'/'+sub:'');if(voltando||location.hash===h)return;
  try{history[troca?'replaceState':'pushState'](troca?history.state:{n:Date.now()},'',h)}catch(e){}if(troca)aqui.h=location.hash}
/* Quem volta reencontra a lista na mesma rolagem e com a busca escrita. Cada endereço guarda o seu lugar: pelo número da visita (voltar do
   navegador) e pelo nome (botão de voltar do site). O menu sempre começa do topo. */
const LUGAR='motor3d-lugar-'+MOTO.id,ROLAM=[document.documentElement,$('conteudo'),document.querySelector('.painel'),$('inicio')];
let aqui={n:0,h:''},rolou=[0,0,0,0],lugares={},noVoltar=false;try{lugares=JSON.parse(sessionStorage.getItem(LUGAR))||{}}catch(e){}
try{history.scrollRestoration='manual'}catch(e){}
addEventListener('scroll',()=>{rolou=ROLAM.map(x=>x.scrollTop)},{capture:true,passive:true});
function guardaLugar(){if(!aqui.h)return;lugares[aqui.n]=lugares[aqui.h]={r:rolou,b:$('p-busca').value};try{sessionStorage.setItem(LUGAR,JSON.stringify(lugares))}catch(e){}}
addEventListener('pagehide',guardaLugar);
document.addEventListener('click',e=>{noVoltar=!!e.target.closest('.volta,.volta-topo')},true);document.addEventListener('click',()=>{noVoltar=false});
function chega(){   // anota onde a pessoa está e põe a rolagem no lugar
  if(!(history.state&&history.state.n))try{history.replaceState({n:Date.now()},'')}catch(e){}
  aqui={n:history.state&&history.state.n,h:location.hash||'#inicio'};const l=voltando?lugares[aqui.n]:noVoltar?lugares[aqui.h]:null;
  if(l&&S.tela==='pecas'&&!L.item&&$('p-busca').value!==l.b){$('p-busca').value=l.b;filtra()}
  rolou=l?l.r:[0,0,0,0];ROLAM.forEach((x,i)=>{x.scrollTop=rolou[i]})}
// A tela nova entra em 0,18 s: os controles sobem 8 px e o 3D só clareia. Passo seguinte ou pergunta seguinte não conta como tela nova.
let ultima='';
function suave(t,semMotor){const k=location.hash.split('/').slice(0,2).join('/');if(k===ultima)return;ultima=k;if(parado)return;
  const o={duration:180,easing:'ease-out'},sobe=[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],clareia=[{opacity:0},{opacity:1}];
  if(t==='inicio'){$('inicio').animate(sobe,o);return}
  (EX[t]?EX[t].painel:$('painel-'+t)).animate(sobe,o);if(!semMotor){tela.animate(clareia,o);$('p-ficha').animate(clareia,o)}}
// No celular o botão de voltar fica acima do 3D: um só, que repete o da tela aberta.
const VOLTA=$('volta-topo');
// No celular, a função, a quantidade e a localização da peça vão para o painel; em cima do 3D fica só o nome.
function arruma(){if(cel())$('p-abas').before($('p-ficha'));else palco3d.prepend($('p-ficha'));poeVolta()}
for(const q of [EM_PE,DEITADO])q.addEventListener('change',()=>{arruma();if(!girou&&S.tela!=='func')$('dica').textContent=cel()?'Arraste para girar':DICA});
function poeVolta(){const b=[...document.querySelectorAll('.painel .volta')].find(x=>!x.closest('[hidden]'));VOLTA.hidden=!b;const casa=cel()&&!document.body.classList.contains('partes')?palco3d:$('conteudo');if(VOLTA.parentNode!==casa)casa.prepend(VOLTA);if(b){VOLTA.lastElementChild.textContent=b.textContent;VOLTA.onclick=()=>b.click()}}
function abreTela(t){guardaLugar();const ex=EX[t],antes=EX[S.tela];S.tela=t;if(antes&&antes!==ex&&antes.sai)antes.sai();
  const plana=t==='pecas'&&!L.item||!!(ex&&ex.semMotor&&ex.semMotor()),semMotor=t==='inicio'||plana;
  abreBorboleta(0);comFogo=mostraFogo();document.body.dataset.tela=t;document.body.classList.toggle('partes',plana);
  $('inicio').hidden=t!=='inicio';$('conteudo').hidden=t==='inicio';
  for(const k of TELAS)$('painel-'+k).hidden=k!==t;
  marcaMenu(t);
  for(const k in EX)EX[k].painel.hidden=k!==t;
  $('p-partes').hidden=!!L.item;$('p-conjunto').hidden=!L.item;
  endereco();poeVolta();chega();suave(t,semMotor);
  $('aviso').hidden=t==='func'||t==='pecas'||!!ex;orb.autoRotate=false;
  if(semMotor){INJ.nomes();return}   // sem 3D nesta tela
  tamanho();
  $('dica').textContent=cel()?'Arraste para girar':t==='pecas'?'Arraste para girar.':DICA;$('dica').hidden=girou;marca(null);
  if(t!=='func'){poeCambio({prim:0,saida:0,emb:0,pos:QUATRO?0:1,part:0,engk:0});if(t==='pecas'||ex)poeMotor(0)}
  if(t==='pecas')escolhe(L.item);else alvos(true);
  if(t==='injecao')INJ.entra();
  poeVolta();
  if(ex&&ex.mesmaCena){const c=ex.mesmaCena();if(!c)enquadra(false)}else enquadra(false);if(t!=='injecao')INJ.nomes();orb.autoRotate=t==='pecas'&&!parado;orb.autoRotateSpeed=1.5;
  if(t==='tempos'){faseAtual=-1;mostraTempos()}else if(t==='func')mostraFunc()}
$('ir-inicio').onclick=e=>{e.preventDefault();abreTela('inicio')};
// Peças sempre abre na escolha das partes, com a busca limpa.
for(const x of window.TELAS_EXTRA||[]){
  const ex=EX[x.id]=x.cria({T,P,S,MOTO,ITENS,itemDe,CASCA,CAMBIO,NO_MOTOR,VISTAS,cam,orb,render,cena,num,limita,limpo,cria,foto,parado,REAL,mostra:mostraPecas,vistaDe:vistaPeca,enquadra,tamanho,poeMotor,poeCambio,abrePeca,
    vai,refaz(){if(S.tela===x.id)abreTela(x.id)},guarda(){endereco();ultima=location.hash.split('/').slice(0,2).join('/')},alvos});
  ENDERECO[x.id]='#'+x.id;ex.painel.hidden=true;document.querySelector('.painel').append(ex.painel);new MutationObserver(poeVolta).observe(ex.painel,{childList:true,subtree:true})}
function vai(t){if(EX[t]){if(EX[t].abre)EX[t].abre('');abreTela(t);return}
  if(t==='pecas'){$('p-busca').value='';filtra();L.item=null;mostraConjunto(null)}abreTela(t)}
const vaiCliente=EX.cliente&&(sub=>{EX.cliente.abre(sub);abreTela('cliente')});
function segueEndereco(){const [a,id,...mais]=location.hash.split('/'),t=Object.keys(ENDERECO).find(t=>ENDERECO[t]===a)||'inicio';
  L.aba='tecnica';L.item=t==='pecas'&&ITENS.find(x=>x.id===id)||null;if(!L.item)mostraConjunto(null);if(EX[t]&&EX[t].abre)EX[t].abre([id,...mais].filter(Boolean).join('/'));voltando=true;abreTela(t);voltando=false}

// O menu: os cartões da página inicial (#funcoes) valem também para a lista ao lado (computador) e para a janela do botão "Tudo que dá para fazer" (celular).
const MENU=[...$('funcoes').children],COPIAS=[$('lado'),$('menu').querySelector('.funcoes')].map(c=>MENU.map(b=>{const n=b.cloneNode(true),i=n.querySelector('img');if(c===$('lado')&&i.dataset.mini)i.src=MOTO.fotos+(MOTO.nomeFoto?MOTO.nomeFoto(i.dataset.mini):i.dataset.mini)+'.webp';c.append(n);return n}));
for(const b of [MENU,...COPIAS].flat())b.onclick=()=>{$('menu').close();vai(b.dataset.tela)};
$('tudo').onclick=$('tudo-topo').onclick=()=>$('menu').showModal();$('menu-fecha').onclick=()=>$('menu').close();$('menu').onclick=e=>{if(e.target===$('menu'))$('menu').close()};
const PE=[...document.querySelectorAll('#pe [data-tela]')];for(const b of PE)b.onclick=()=>vai(b.dataset.tela);
function marcaMenu(t){$('lado').hidden=$('pe').hidden=$('tudo-topo').hidden=t==='inicio';for(const b of [...COPIAS.flat(),...PE])b.setAttribute('aria-current',b.dataset.tela===t?'page':'false');
  $('tudo').setAttribute('aria-current',PE.some(b=>b.dataset.tela===t)?'false':'page')}
MOTO.procura=()=>{const t=$('i-busca').value;$('i-busca').value='';vai('pecas');$('p-busca').value=t;filtra();$('p-busca').focus()};
$('recentrar').onclick=()=>enquadra(true);
tela.addEventListener('keydown',e=>{if(S.tela==='func'&&tela.dataset.mouse)return;   // depois de arrastar com o mouse, as setas são da marcha e do acelerador
  const d={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,-.1],ArrowDown:[0,.1]}[e.key];if(!d)return;e.preventDefault();viagem=null;
  const v=cam.position.clone().sub(orb.target),r=v.length(),a=Math.atan2(v.x,v.z)+d[0],b=limita(Math.acos(v.y/r)+d[1],.1,3);v.set(r*Math.sin(b)*Math.sin(a),r*Math.cos(b),r*Math.sin(b)*Math.cos(a));cam.position.copy(orb.target).add(v)});

/* ---------- Relógio ---------- */
// O acelerador chega à borboleta e à queima com um pequeno atraso. Acima de 1.400 graus por segundo não dá para ver cada queima: vira um brilho parado.
function poeCarga(dt){const alvo=$('f-acel').value/100;F.carga+=(alvo-F.carga)*(1-Math.exp(-dt/.12));if(Math.abs(alvo-F.carga)<(alvo?.004:.04))F.carga=alvo;abreBorboleta(F.carga);
  // Ao ligar e desligar, a câmera chega perto e volta sem mudar de lado.
  if(mostraFogo()!==comFogo){comFogo=!comFogo;alvos();enquadra(true,cam.position.clone().sub(orb.target))}
  tempoFogo+=dt;CILINDROS.forEach((c,i)=>ilumina(comFogo?QUEIMAS[i].poeDentro(F.giro-c.atraso,{rpm:F.rot*F.ritmo,carga:F.carga,corrido:F.w>1400,ligado:F.ligado,tempo:tempoFogo+i*3.7}):0,i))}
// A chama clareia as peças em volta dela. A peça tocada fica com a cor de selecionada.
function ilumina(luz,i){if(luz||luzAntes[i])for(const id of ILUMINA[i]){if(marcada&&marcada.id===id)continue;const m=P[id].mat;m.emissive.set(luz?'#ff6a10':0);m.emissiveIntensity=luz*(BRILHO[id.replace('_2','')]||.7)}luzAntes[i]=luz}
const BRILHO={pistao:.16,vela:.15};
let tempoFogo=0,luzAntes=[0,0];const ILUMINA=[['pistao','anel1','anel2','valvula_adm','valvula_esc','vela','valvula_adm_b','valvula_esc_b'],['pistao_2','anel1_2','anel2_2','valvula_adm_2','valvula_esc_2','vela_2','valvula_adm_2b','valvula_esc_2b']].map(l=>l.filter(id=>P[id]));
function passo(dt,semDesenho){let de=null;
  if(S.tela!=='func')luzAntes=[0,0];   // ao trocar de tela, alvos() já devolve a cor das peças
  if(S.tela==='inicio'||document.body.classList.contains('partes')){poeSom();return}
  if(S.tela==='tempos'){if(Q.roda){Q.giro=mod(Q.giro+Q.vel*dt,720);mostraTempos()}poeMotor(Q.giro);abreBorboleta(.5);QUEIMA.poe(Q.giro,{rpm:4000,carga:.5})}
  else if(S.tela==='pecas')poeMotor(0);
  else if(EX[S.tela]){if(EX[S.tela].passo)EX[S.tela].passo(dt);aplicaOp(dt)}
  else if(S.tela==='injecao'){INJ.passo(dt);aplicaOp(dt)}
  else{if(window.COMANDOS)COMANDOS.anda(dt);de=onde();andaFunc(dt);if(!borrao||F.w<480){de=null}poeMotor(F.giro);poeCambio(F);poeCarga(dt);aplicaOp(dt)}
  poeSom();
  if(tempoPeca>0&&(tempoPeca-=dt)<=0)marca(null);
  if(viagem){viagem.t=Math.min(1,viagem.t+dt/.8);const s=viagem.t*viagem.t*(3-2*viagem.t);cam.position.lerpVectors(viagem.p0,viagem.p1,s);orb.target.lerpVectors(viagem.c0,viagem.c1,s);if(viagem.y0!==viagem.y1)poeDesvio(viagem.y0+(viagem.y1-viagem.y0)*s);if(viagem.t===1)viagem=null}
  orb.update(dt);if(S.tela==='injecao')INJ.nomes(dt);if(REAL.ligado)REAL.luz(S.tela==='func'||EX[S.tela]&&!(EX[S.tela].fatias>1)?VISTAS.fechado.r:raioPeca);else{sol.position.copy(cam.position);sol.position.y+=cam.position.distanceTo(orb.target)*.4}sol.target.position.copy(orb.target);
  if(semDesenho)return;if(EX[S.tela]&&EX[S.tela].fatias>1){if(borrao)borrao.para();EX[S.tela].desenha()}else if(de)borrao.desenha(de,onde(),dt);else{if(borrao)borrao.para();render.render(cena,cam)}}
let ant=0;
function quadro(t){const dt=Math.min(.05,(t-ant)/1000||0);ant=t;passo(dt);if(!window.__parar)requestAnimationFrame(quadro)}
botaoPlay();arruma();tamanho();
segueEndereco();
addEventListener('popstate',segueEndereco);
MOTO.pronto();if(MOTO.toque==='pecas'&&($('i-busca').value||document.activeElement===$('i-busca')))MOTO.procura();else if(MOTO.toque)vai(MOTO.toque);   // o cartão tocado antes da hora
window.__motor={EX,rel,K1,alvos,INJ,S,passo,P,G,cam,orb,enquadra,abreTela,trocaMarcha,giraTudo,daPartida,ligaSom,ITENS,escolhe,modoPeca,borrao};
requestAnimationFrame(quadro);
})();
