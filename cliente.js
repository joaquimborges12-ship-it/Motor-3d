/* Tela Mostrar ao cliente: a peça boa ao lado da gasta, para explicar um serviço no balcão.
   Os serviços e os textos estão em trocas.js, as cores e tamanhos em cliente.css.
   O desgaste é desenhado na hora sobre a mesma peça em 3D. É uma ilustração, não uma foto de peça usada. */
(window.TELAS_EXTRA=window.TELAS_EXTRA||[]).push({id:'cliente',cria(app){
'use strict';
const {T,P,ITENS,itemDe,CASCA,VISTAS,cam,orb,render,cena,cria,foto,parado,REAL,MOTO}=app,$=id=>document.getElementById(id);
const TODOS=window.SERVICOS.map(s=>TROCA_JUNTO.resolve(s,itemDe)).filter(r=>TROCA_JUNTO.existe(r)&&r.compara.length);
const E={r:null,c:null,onde:false,mexeu:false,t:0};   // serviço, comparação, "onde fica" e balanço da câmera

/* ---------- Desgaste desenhado na superfície ----------
   p = posição na peça em mm, n = para onde a superfície aponta. Cada tipo muda cor, brilho (asp), metal e altura (alt, em mm). */
const mancha='float m1=rui(p*.22)*.6+rui(p*.7)*.4,m2=rui(p*2.1)*.6+rui(p*5.)*.4;';
const CALOR=`float h=rui(p*.09+3.)*.65+m1*.35;vec3 k=mix(vec3(1.),vec3(.86,.66,.42),smoothstep(.26,.44,h));k=mix(k,vec3(.42,.27,.3),smoothstep(.4,.56,h));k=mix(k,vec3(.17,.21,.36),smoothstep(.5,.68,h));cor*=k;`;
const TINTA={
  pistao:`float topo=smoothstep(A.z-9.,A.z-6.,p.z),cima=smoothstep(.5,.8,n.z)*step(A.z-14.,p.z);
    float carv=max(cima,topo)*smoothstep(.12,.5,m1*.7+m2*.5);cor=mix(cor,vec3(.018,.014,.011)+.03*m2,carv*.96);asp=mix(asp,.95,carv);metal*=1.-carv*.9;alt+=carv*m2*.35;
    float lado=smoothstep(.55,.85,abs(n.y))*(1.-smoothstep(A.z-16.,A.z-13.,p.z)),ang=atan(p.y,p.x)*30.;
    float r1=smoothstep(.6,.78,rui(vec3(ang*1.5,3.,p.z*.05))),r2=smoothstep(.55,.8,rui(vec3(ang*4.,9.,p.z*.09)));float ris=lado*max(r1,r2*.7);
    cor=mix(cor,vec3(.07,.06,.05),ris*.85);alt-=ris*.3;asp=mix(asp,.6,ris);
    float queima=(1.-topo)*smoothstep(A.z-22.,A.z-11.,p.z)*smoothstep(.35,.7,m1)*(1.-cima);cor=mix(cor,cor*vec3(.42,.26,.13),queima*.8);`,
  aneis:`float f=smoothstep(.3,.6,m1);cor=mix(cor,vec3(.16,.075,.03),f*.75);metal*=1.-f*.5;asp=mix(asp,.75,f);float r=smoothstep(.55,.75,rui(vec3(atan(p.y,p.x)*70.,p.z*.2,2.)));cor*=1.-.55*r;alt-=r*.12;`,
  cilindro:`float rr=length(p.xy),dentro=(1.-smoothstep(DR,DR+.8,rr))*smoothstep(.5,.8,-dot(normalize(p.xy+1e-4),n.xy));float ang=atan(p.y,p.x)*DR;
    float r1=smoothstep(.58,.72,rui(vec3(ang*.9,3.,p.z*.02))),r2=smoothstep(.55,.75,rui(vec3(ang*3.2,8.,p.z*.04)));float r=dentro*max(r1,r2*.75);
    cor=mix(cor,vec3(.035,.03,.027),r*.9);alt-=r*.5;asp=mix(asp,.65,r);float an=dentro*smoothstep(A.z-9.,A.z-5.,p.z);cor=mix(cor,vec3(.03,.022,.015),an*.85);metal*=1.-an*.6;
    float ox=(1.-dentro)*smoothstep(.45,.75,m1);cor=mix(cor,cor*vec3(.5,.42,.33),ox*.7);`,
  queimado:`float agarra=1.-smoothstep(.1,.3,metal);float q=smoothstep(.25,.6,m1);cor=mix(cor,mix(vec3(.022,.018,.016),vec3(.075,.045,.028),smoothstep(.45,.75,m2)),agarra*(.72+.28*q));asp=mix(asp,.34+.3*m2,agarra);alt-=agarra*smoothstep(.6,.75,m2)*.25;
    float aco=1.-agarra;cor=mix(cor,cor*mix(vec3(.8,.6,.4),vec3(.3,.33,.46),smoothstep(.35,.65,m1)),aco*.75);`,
  lona:`float r=length(p.yz),l=smoothstep(A.r-6.5,A.r-5.8,r);cor=mix(cor,vec3(.02,.017,.015)+.04*smoothstep(.5,.75,m2),l*.96);metal*=1.-l;asp=mix(asp,.32+.3*m2,l);float c=(1.-l)*smoothstep(A.r-16.,A.r-6.,r);cor=mix(cor,cor*vec3(.62,.45,.32),c*(.4+.6*m1));`,
  calor:CALOR+`float r=smoothstep(.58,.75,rui(vec3(length(p.yz)*2.4,2.,atan(p.z,p.y)*1.3)));cor*=1.-.5*r;alt-=r*.15;asp=mix(asp,.45,r);`,
  garfo:CALOR+`cor*=1.-.35*smoothstep(.6,.75,m2);`,
  vela:`float ponta=1.-smoothstep(1.5,4.5,p.z),rosca=1.-smoothstep(10.,19.,p.z);float c=clamp(ponta+rosca*smoothstep(.42,.7,m1)*.8,0.,1.);cor=mix(cor,vec3(.016,.014,.013)+.035*smoothstep(.5,.8,m2),c*.97);metal*=1.-c;asp=mix(asp,.97,c);alt+=c*m2*.3;
    float su=smoothstep(26.,30.,p.z)*(1.-smoothstep(34.,42.,p.z));cor=mix(cor,vec3(.33,.2,.1),su*smoothstep(.3,.7,m1)*.75);float fe=(1.-c)*step(.5,metal)*smoothstep(.5,.75,m1);cor=mix(cor,vec3(.2,.09,.035),fe*.7);metal*=1.-fe*.6;`,
  valvula:`float r=length(p.xy),cab=1.-smoothstep(B.z+9.,B.z+27.,p.z);float carv=cab*smoothstep(.2,.55,m1*.6+m2*.5)*(1.-smoothstep(A.r-1.6,A.r-.7,r)*.6);cor=mix(cor,mix(vec3(.02,.016,.013),vec3(.2,.13,.08),smoothstep(.5,.8,rui(p*.8))),carv*.95);metal*=1.-carv*.9;asp=mix(asp,.96,carv);alt+=carv*m2*.6;
    float an=atan(p.y,p.x)-QA,bo=smoothstep(A.r-5.5,A.r-1.,r);float qq=smoothstep(.62,.2,abs(an))*bo;cor=mix(cor,vec3(.5,.42,.36),qq*(.35+.4*m2));
    if(r>A.r-3.6*exp(-an*an*22.)-.9*m2*exp(-an*an*4.))discard;float has=(1.-cab)*smoothstep(.55,.75,rui(vec3(atan(p.y,p.x)*6.,p.z*.1,3.)));cor*=1.-.5*has;`,
  ferrugem:`float f=smoothstep(.45,.68,m1*.75+m2*.3)*.9;cor=mix(cor,cor*vec3(.6,.5,.42),.7);cor=mix(cor,mix(vec3(.17,.07,.026),vec3(.07,.03,.016),smoothstep(.4,.7,m2)),f*.92);metal*=1.-f*.85;asp=mix(asp,.92,f);alt+=f*m2*.12;float pt=smoothstep(.66,.74,rui(p*1.5+7.));cor*=1.-.8*pt;alt-=pt*.35;`,
  dentes:`float r=length(p.yz),d=smoothstep(DR-1.,DR+2.,r);float f=smoothstep(.5,.72,m1);cor=mix(cor,vec3(.13,.06,.028),f*.6*(1.-d));metal*=1.-f*.4*(1.-d);cor=mix(cor,vec3(.06,.055,.05),(1.-d)*.45*smoothstep(.3,.6,m2));float b=d*smoothstep(.35,.7,m2);cor=mix(cor,cor*1.25,d*.6);alt-=b*.14;`,
  sulco:`float pos=X3>.5?p.z:p.x,mid=X3>.5?0.:(A.x+B.x)*.5;float a=X3>.5?smoothstep(.45,.6,rui(vec3(1.,2.,p.z*1.6))):max(smoothstep(1.1,.5,abs(p.x-mid-1.9)),smoothstep(1.1,.5,abs(p.x-mid+1.9)))*smoothstep(.4,.8,abs(n.y));
    cor=mix(cor,X3>.5?vec3(.1,.06,.03):vec3(.13,.125,.12)*(.6+.8*m2),a*.85);asp=mix(asp,.55,a);alt-=a*.8;cor=mix(cor,cor*vec3(1.6,1.2,.8)+.01,smoothstep(.5,.8,m1)*.5);`,
  comando:`float r=length(p.yz),an=atan(p.z,p.y),lob=0.;if(p.x>R1.x-.3&&p.x<R1.y+.3)lob=smoothstep(.1,.6,cos(an-R1.z));if(p.x>R2.x-.3&&p.x<R2.y+.3)lob=max(lob,smoothstep(.1,.6,cos(an-R2.z)));lob*=smoothstep(.75,.35,abs(n.x));float ri=smoothstep(.5,.72,rui(vec3(p.x*3.2,2.,atan(p.z,p.y)*1.2)));float pt=smoothstep(.56,.68,rui(p*1.25+4.));cor=mix(cor,vec3(.42,.4,.38),lob*.45);cor*=1.-lob*(.75*pt+.45*ri);alt-=lob*(pt*.7+ri*.25);asp=mix(asp,.55,lob);float k=smoothstep(.5,.8,m1)*(1.-lob);cor=mix(cor,cor*vec3(.75,.5,.3),k*.7);`,
  biela:`float pe=1.-smoothstep(16.,40.,p.z);float h=pe*(.72+.5*(m1-.5));vec3 k=mix(vec3(1.),vec3(.88,.66,.4),smoothstep(.08,.32,h));k=mix(k,vec3(.42,.27,.31),smoothstep(.28,.5,h));k=mix(k,vec3(.17,.22,.4),smoothstep(.45,.7,h));cor*=k*mix(1.,1.15,pe);
    float d=(1.-smoothstep(DR,DR+.8,length(p.yz)))*step(abs(n.x),.5),r=d*smoothstep(.45,.65,rui(vec3(p.x*3.,atan(p.z,p.y)*1.5,3.)));cor*=1.-.8*r;alt-=r*.5;`,
  borracha:`float an=X3>.5?atan(p.y,p.x):atan(p.z,p.y),r=X3>.5?length(p.xy):length(p.yz);float seco=smoothstep(.25,.65,m1);cor=mix(cor*.45,vec3(.16,.13,.115),seco*.6);asp=mix(asp,.95,seco);
    float w=an*4.5+rui(vec3(r*.8,an*2.,1.))*1.6,tr=abs(fract(w/1.0)-.5),ra=smoothstep(.075,.02,tr)*step(.35,rui(vec3(floor(w)*3.7,2.,5.)))*(1.-smoothstep(DR,DR+2.5,r));cor*=1.-.95*ra;alt-=ra*.9;float c2=smoothstep(.05,.015,abs(rui(p*.55)-.5));cor*=1.-.75*c2;alt-=c2*.35;`,
  junta:`float y=p.y+(rui(vec3(p.x*.45,1.,2.))-.5)*7.+(rui(vec3(p.x*1.6,4.,2.))-.5)*2.5;float d=abs(y)-3.2;float faixa=smoothstep(24.,27.,p.x);if(d<0.&&p.x>DR-6.&&p.x<QA+4.)discard;float h=faixa*(1.-smoothstep(0.,11.,d));cor=mix(cor,vec3(.012,.01,.009),h);metal*=1.-h;asp=mix(asp,.97,h);
    float r=length(p.xy),anel=1.-smoothstep(DR+1.,DR+5.,r+m2*3.);cor=mix(cor,vec3(.03,.022,.017),anel*.85);cor=mix(cor,cor*vec3(.75,.55,.38),smoothstep(.4,.7,m1)*.7);`,
  quebrado:`float r=length(p.yz),d=smoothstep(A.r-6.,A.r-3.5,r);float pt=d*smoothstep(.6,.72,rui(p*.9+2.));cor*=1.-.6*pt;alt-=pt*.5;float an=atan(p.z,p.y)-QA,q=smoothstep(.46,.36,abs(an))*smoothstep(A.r-7.,A.r-6.,r);cor=mix(cor,vec3(.42,.41,.4)*(.6+.7*m2),q);asp=mix(asp,.8,q);alt+=q*m2*.8;`,
  arredonda:`float r=smoothstep(.4,.7,m2);float pt=smoothstep(.64,.74,rui(p*.9+3.));cor=mix(cor,cor*vec3(.65,.5,.38),smoothstep(.4,.7,m1)*.7);cor*=1.-.6*pt;alt-=pt*.6;float f=smoothstep(.7,.95,abs(n.x));cor=mix(cor,cor*1.35,f*r*.5);`,
  borra:`float f=smoothstep(.2,.55,m1);cor=mix(cor,vec3(.03,.018,.009),.45+.5*f);metal*=.35;asp=mix(asp,.3,f);`
};
const normaDe=`{vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(gAlt),hy=dFdy(gAlt);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float de=dot(dx,r1);if(abs(de)>1e-9){vec3 g=sign(de)*(hx*r1+hy*r2);normal=normalize(abs(de)*normal-g);}}`;
function materialGasto(tipo,r,med){const base=r.real.m,m=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:1,roughness:1,side:T.DoubleSide});
  const f=v=>(+v).toFixed(4),u=`const vec3 A=vec3(${[med.max.x,med.max.y,med.max.z].map(f)}),B=vec3(${[med.min.x,med.min.y,med.min.z].map(f)});const float A_r=${f(med.raio)},DR=${f(med.dr)},QA=${f(med.qa)},X3=${med.z?'1.':'0.'};`+(med.res?`const vec4 R1=vec4(${med.res[0].map(f)}),R2=vec4(${med.res[1].map(f)});`:'');
  m.onBeforeCompile=(s,re)=>{base.onBeforeCompile(s,re);const troca=(a,b)=>{if(!s.fragmentShader.includes(a))throw Error('desgaste: '+a);s.fragmentShader=s.fragmentShader.replace(a,b)};
    troca('void main() {',u+'\nfloat gMetal,gAlt;\nvoid main() {');
    troca('roughnessFactor=clamp(roughnessFactor,.045,1.);',`{gMetal=vAc.x;gAlt=0.;vec3 p=vPe-vec3(0.,${eixoDe(tipo).map(f)}),n=normalize(vNe),cor=diffuseColor.rgb;float asp=roughnessFactor,metal=gMetal,alt=0.;${mancha}${TINTA[tipo].replaceAll('A.r','A_r')}
      diffuseColor.rgb=max(cor,0.);roughnessFactor=asp;gMetal=clamp(metal,0.,1.);gAlt=alt;}roughnessFactor=clamp(roughnessFactor,.045,1.);`);
    troca('float metalnessFactor=vAc.x;','float metalnessFactor=gMetal;');
    troca('#include <clearcoat_normal_fragment_begin>',normaDe+'\n#include <clearcoat_normal_fragment_begin>')};
  m.customProgramCacheKey=()=>'gasto-'+tipo+u;return m}

/* ---------- Desgaste na forma: dentes finos, ressalto baixo, dente quebrado ---------- */
const FORMA={
  dentes(v,med,id){ // o dente afina e entorta para um lado, como gancho
    const N=id==='coroa'?contaDentes(v,med):MOTO.pinhao,fase=faseDentes(v,med,N),pa=2*Math.PI/N,alto=id==='coroa'?3.2:Math.min(9,med.raio*.24),r0=med.raio-alto;
    return q=>{const r=Math.hypot(q.y,q.z);if(r<=r0)return;const t=Math.min(1,(r-r0)/alto);let a=Math.atan2(q.z,q.y),k=Math.round((a-fase)/pa),d=a-fase-k*pa;d=d*(1-.5*t)+pa*.2*t*t;a=fase+k*pa+d;const s=r-alto*.12*t;q.y=Math.cos(a)*s;q.z=Math.sin(a)*s}},
  comando(v,med){return q=>{const u=med.res.find(u=>q.x>=u[0]-.3&&q.x<=u[1]+.3),r=Math.hypot(q.y,q.z),r0=u&&u[3]+.2;if(!u||r<=r0)return;const s=r0+(r-r0)*.6;q.y*=s/r;q.z*=s/r}},
  quebrado(v,med){const r0=med.raio-6;return q=>{const r=Math.hypot(q.y,q.z),a=Math.atan2(q.z,q.y)-med.qa;if(r<=r0||Math.abs(a)>.4)return;const s=r0+.6+1.1*Math.sin(q.x*2.1+a*31);q.y*=s/r;q.z*=s/r}},
  queimado(v,med){const x=(med.min.x+med.max.x)/2;return q=>{q.x=x+(q.x-x)*.62}},
  lona(v,med){return q=>{const r=Math.hypot(q.y,q.z);if(r>med.raio-3){const s=(med.raio-2.4)/r;q.y*=s;q.z*=s}}},
  arredonda(v,med){return q=>{const r=Math.hypot(q.y,q.z),b=Math.min(q.x-med.min.x,med.max.x-q.x);if(b<.5&&r>med.raio*.6)q.x+=(q.x>(med.min.x+med.max.x)/2?-1:1)*1.6*Math.abs(Math.sin(Math.atan2(q.z,q.y)*3.5))}}
};
const pontas=(v,med)=>{const l=[];for(let i=0;i<v.length;i+=3){const r=Math.hypot(v[i+1],v[i+2]);if(r>med.raio-.35)l.push(Math.atan2(v[i+2],v[i+1]))}return l};
function forca(l,n){let c=0,s=0;for(const a of l){c+=Math.cos(n*a);s+=Math.sin(n*a)}return[Math.hypot(c,s)/l.length,Math.atan2(s,c)/n]}
function contaDentes(v,med){const l=pontas(v,med);let m=0,b=20;for(let n=12;n<=48;n++){const f=forca(l,n)[0];if(f>m+.02){m=f;b=n}}return b}
const faseDentes=(v,med,n)=>forca(pontas(v,med),n)[1];
// Medidas de cada peça que o desenho do desgaste usa: caixa, raio, um raio de interesse (dr) e um ângulo (qa).
function medidas(tipo,g,id){const v=g.attributes.position.array,b=g.boundingBox||(g.computeBoundingBox(),g.boundingBox),z=/^(valvula|retentor_(adm|esc)|vela|pistao|anel|cilindro|junta_cab|tela|agulha)/.test(id);let raio=0,menor=1e9;
  for(let i=0;i<v.length;i+=3){const r=z?Math.hypot(v[i],v[i+1]):Math.hypot(v[i+1],v[i+2]);if(r>raio)raio=r;if(r<menor)menor=r}
  const m={min:b.min,max:b.max,raio,z,dr:menor,qa:0};
  if(tipo==='dentes')m.dr=raio-(id==='coroa'?3.2:Math.min(9,raio*.24));
  if(tipo==='comando'){m.res=ressaltos(noEixo(v,EIXO));while(m.res.length<2)m.res.push(m.res[0]||[0,0,0,99])}
  if(tipo==='cilindro')m.dr=menor+.3;
  if(tipo==='junta')m.dr=menor,m.qa=ladoCorrente(g,menor);
  if(tipo==='biela')m.dr=menor+.4;
  if(tipo==='borracha')m.dr=menor+(raio-menor)*.3;
  if(tipo==='valvula')m.qa=-1.2;if(tipo==='quebrado')m.qa=.9;
  return m}
// Junta do cabeçote: até onde vai o material entre o furo do cilindro e a janela da corrente, na linha do meio.
function ladoCorrente(g,r){const v=g.attributes.position.array,ix=g.index.array,l=[];
  for(let i=0;i<ix.length;i+=3){const x=[];for(let k=0;k<3;k++){const a=ix[i+k]*3,b=ix[i+(k+1)%3]*3,ya=v[a+1]-.013,yb=v[b+1]-.013;if(ya*yb<0)x.push(v[a]+(v[b]-v[a])*ya/(ya-yb))}if(x.length===2&&Math.max(...x)>0)l.push([Math.min(...x),Math.max(...x)])}
  l.sort((a,b)=>a[0]-b[0]);let f=r;for(const [a,b] of l)if(a<=f+.6)f=Math.max(f,b);return f>r+1?f:r+14}
// O desgaste do comando é medido em volta do eixo dele. Com varetas o comando fica embaixo, longe do meio do desenho: o eixo é o da engrenagem que o gira.
const EIXO=(()=>{const g=P.coroa&&P.coroa.o.geometry;if(!P.braco_osc_adm||!g)return[0,0];g.computeBoundingBox();const c=g.boundingBox.getCenter(new T.Vector3());return[c.y,c.z]})(),eixoDe=tipo=>tipo==='comando'?EIXO:[0,0];
const noEixo=(v,[y,z])=>{if(!y&&!z)return v;const s=v.slice();for(let i=0;i<s.length;i+=3){s[i+1]-=y;s[i+2]-=z}return s};
// Comando: os trechos em que o contorno é fora de centro são os ressaltos. Devolve [início, fim, direção da ponta].
function ressaltos(v){const fx={};for(let i=0;i<v.length;i+=3){const k=Math.round(v[i]*2)/2;(fx[k]=fx[k]||[]).push([v[i+1],v[i+2]])}
  const l=[];for(const k of Object.keys(fx).map(Number).sort((a,b)=>a-b)){let r=0,d=null;for(const q of fx[k]){const h=Math.hypot(...q);if(h>r){r=h;d=q}}if(r<9)continue;const op=Math.max(...fx[k].map(q=>-(q[0]*d[0]+q[1]*d[1])/r));if(r-op<2.2||fx[k].length<12)continue;
    const a=Math.atan2(d[1],d[0]),u=l[l.length-1];if(u&&k-u[1]<12&&Math.abs(Math.atan2(Math.sin(a-u[2]),Math.cos(a-u[2])))<.35)u[1]=k;else l.push([k,k,a,op])}
  return l.filter(u=>u[1]-u[0]>2).slice(0,2)}
const GASTAS={};
function gasta(pid,tipo){const k=pid+tipo;if(GASTAS[k])return GASTAS[k];const r=P[pid];if(!r.real){REAL.veste(r,true)}
  const g0=r.real.g,med=medidas(tipo,g0,pid);let g=g0;
  if(FORMA[tipo]||tipo==='aneis'){g=g0.clone();const a=g.attributes.position,v=a.array;
    if(FORMA[tipo]){const f=FORMA[tipo](v.slice(),med,pid),q=new T.Vector3(),[y,z]=eixoDe(tipo);for(let i=0;i<v.length;i+=3){q.set(v[i],v[i+1]-y,v[i+2]-z);f(q);v[i]=q.x;v[i+1]=q.y+y;v[i+2]=q.z+z}}
    else abreAnel(g);
    a.needsUpdate=true}
  return GASTAS[k]={g,m:materialGasto(tipo,r,med)}}
// O corte do anel: as faces das duas pontas são as únicas que apontam ao longo da volta.
function corteAnel(g){const v=g.attributes.position,n=g.attributes.normal;let c=0,s=0;for(let i=0;i<v.count;i++){const r=Math.hypot(v.getX(i),v.getY(i)),x=v.getX(i)/r,y=v.getY(i)/r;if(Math.abs(n.getY(i)*x-n.getX(i)*y)>.9){c+=x;s+=y}}return Math.atan2(s,c)}
// No anel gasto as duas pontas ficam mais afastadas.
function abreAnel(g){const v=g.attributes.position.array,c=corteAnel(g);for(let i=0;i<v.length;i+=3){const r=Math.hypot(v[i],v[i+1]);let d=Math.atan2(v[i+1],v[i])-c;d=((d%(2*Math.PI))+2*Math.PI)%(2*Math.PI);d=Math.PI+(d-Math.PI)*.965;v[i]=Math.cos(d+c)*r;v[i+1]=Math.sin(d+c)*r}}
// Borra que tampa os furos da tela.
const BORRA={},enrola=(g,r)=>{const v=g.attributes.position;for(let i=0;i<v.count;i++){const a=v.getY(i);v.setY(i,Math.cos(a)*r);v.setZ(i,Math.sin(a)*r)}g.computeVertexNormals();return g};
function borra(pid){if(BORRA[pid])return BORRA[pid];const r=P[pid],b=r.o.geometry.boundingBox,l=b.max.x-b.min.x-2,c=b.max.y-b.min.y-2;
  const m=new T.MeshStandardMaterial({color:0x2a1a0c,roughness:.28,metalness:0,side:T.DoubleSide});
  m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=position.xy;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\nvarying vec2 vB;float hb(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}float nb(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hb(i),hb(i+vec2(1,0)),f.x),mix(hb(i+vec2(0,1)),hb(i+vec2(1,1)),f.x),f.y);}`)
     .replace('#include <color_fragment>','float b=nb(vB*.13+4.)*.62+nb(vB*.5)*.38;if(b<.42)discard;diffuseColor.rgb*=.35+1.1*nb(vB*1.7);')};
  // A tela em forma de copo leva a borra em volta do corpo; a tela plana, em cima.
  const x=(b.min.x+b.max.x)/2,y=(b.min.y+b.max.y)/2,z=(b.min.z+b.max.z)/2,copo=b.max.z-b.min.z>(b.max.y-b.min.y)*.6;let ra=0;
  if(copo){const v=r.o.geometry.attributes.position.array;for(let i=0;i<v.length;i+=3)if(Math.abs(v[i]-x)<(b.max.x-b.min.x)*.2)ra=Math.max(ra,Math.hypot(v[i+1]-y,v[i+2]-z))}
  const o=new T.Mesh(copo?enrola(new T.PlaneGeometry(l*.8,2*Math.PI,1,48),ra+.2):new T.PlaneGeometry(l,c),m);o.position.set(copo?x-l*.08:x,y,copo?z:b.max.z+.15);o.visible=false;r.o.add(o);return BORRA[pid]=o}

/* ---------- Página ---------- */
const painel=cria('div');painel.id='painel-cliente';
const lista=cria('div',painel,null,'c-lista'),ficha=cria('div',painel,null,'c-ficha');
cria('h2',lista,'O que vamos mostrar?');cria('p',lista,'Escolha o serviço. A tela mostra a peça boa ao lado da gasta.','c-sub');
const cartoes=cria('div',lista,null,'cartoes');
for(const r of TODOS){const b=cria('button',cartoes);b.type='button';foto(b,itemDe[r.s.foto]?itemDe[r.s.foto].id:r.compara[0][0]);cria('strong',b,r.s.nome);b.onclick=()=>vai(r)}
const palco=document.querySelector('.palco'),faixa=cria('div',palco,null,'c-faixa');cria('strong',faixa,'Boa');cria('strong',faixa,'Gasta');
const modo=cria('div',palco,null,'c-modo abas');modo.setAttribute('role','group');modo.setAttribute('aria-label','O que mostrar');
const bComp=cria('button',modo,'Boa e gasta'),bOnde=cria('button',modo,'Onde fica');for(const b of [bComp,bOnde])b.type='button';
bComp.onclick=()=>{E.onde=false;app.refaz()};bOnde.onclick=()=>{E.onde=true;app.refaz()};
function vai(r,c){E.r=r;E.c=c||r&&r.compara[0]||null;E.onde=false;monta();app.refaz()}
function monta(){lista.hidden=!!E.r;ficha.hidden=!E.r;ficha.replaceChildren();if(!E.r)return;const r=E.r,s=r.s;
  const v=cria('button',ficha,null,'volta');v.type='button';v.innerHTML='<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Outros serviços';v.onclick=()=>vai(null);
  cria('h2',ficha,s.nome);
  if(r.compara.length>1){const g=cria('div',ficha,null,'c-pecas vistas');for(const c of r.compara){const b=cria('button',g,c[1]);b.type='button';b.setAttribute('aria-pressed',c===E.c);b.onclick=()=>vai(r,c)}}
  cria('p',ficha,E.c[3],'c-gasta');
  cria('p',ficha,s.explica);
  cria('h3',ficha,'O que você percebe na moto');const u=cria('ul',ficha,null,'c-sinais');for(const x of s.sinais)cria('li',u,x);
  const vistos=new Set(),junta=l=>l.filter(q=>q.x?!vistos.has(q.x)&&vistos.add(q.x):true),grupo=(tit,l)=>{if(!l.length)return;cria('h3',ficha,tit);const com=l.filter(q=>q.x),sem=l.filter(q=>!q.x);
    if(com.length){const g=cria('div',ficha,null,'c-itens');for(const q of com){const d=cria('div',g);foto(d,q.x.id);cria('span',d,q.x.n)}}
    if(sem.length){const g=cria('ul',ficha,null,'c-tambem');for(const q of sem)cria('li',g,q.nome)}};
  // No câmbio e nos retentores só entra a peça que falhou; por isso mostra a que está na tela.
  const so=['cambio','retentores','virabrequim','corrente','comando','valvulas','partida','eletrica','carburador'].includes(s.id),principais=so?r.compara.map(c=>itemDe[c[0]]).filter(x=>r.troca.includes(x)):r.troca;
  grupo('Entra no serviço',junta([...principais.map(x=>({x})),...r.sempre]));grupo('O mecânico confere',junta(r.confira));
  cria('p',ficha,'Desenho para explicar. Na sua moto a peça pode estar mais ou menos gasta.','nota')}

/* ---------- O 3D em duas metades ---------- */
const ids=()=>itemDe[E.c[0]].mostra.filter(i=>P[i]);
// De onde olhar, para o desgaste aparecer de frente.
const OLHAR={cilindro:[.5,-1,.95],comando:[1,-.75,.4],vela:[.55,-1,-.42],junta_cabecote:[.35,-.8,1.1],tela_oleo:[.45,-.8,.95],disco1:[.95,-.6,.3],separador1:[.95,-.6,.3],pinhao_saida:[1,-.42,.22],coroa:[1,-.42,.22],movida3:[1,-.5,.3],contrapesos:[-.9,-.75,.35],catraca_kick:[.9,-.7,.35],corrente:[.85,-.7,.2],tensor:[.55,-1,.15],roda_livre:[1,-.4,.3],retentor_saida:[1,-.5,.3],biela:[.8,-.75,.35],rol_vira1:[1,-.6,.35],rol_cam1:[1,-.6,.35]};
if(MOTO.id==='125')OLHAR.tensor=[.5,-.8,-.75];
if(P.catraca_kick&&P.catraca_kick.o.geometry.boundingBox.min.x<0)OLHAR.catraca_kick=[-.9,-.7,.35];
const tam=new T.Vector2(),eixo=new T.Vector3(0,1,0);
orb.addEventListener('start',()=>{E.mexeu=true});
$('recentrar').addEventListener('click',()=>{E.mexeu=false;E.t=0});
function troca(lado){ // veste a peça gasta e devolve quem desfaz
  const antes=ids().map(i=>{const o=P[i].o,q=[o,o.geometry,o.material],w=gasta(i,E.c[2]);o.geometry=w.g;o.material=w.m;return q}),b=E.c[2]==='borra'&&borra(ids()[0]);if(b)b.visible=true;
  return()=>{for(const [o,g,m] of antes){o.geometry=g;o.material=m}if(b)b.visible=false}}
return{painel,
  get fatias(){return E.r&&!E.onde?2:1},
  semMotor:()=>!E.r,
  abre(sub){const [a,b]=sub.split('/'),r=TODOS.find(r=>r.s.id===a)||null;E.r=r;E.c=r&&(r.compara.find(c=>c[0]===b)||r.compara[0]);E.onde=false;monta()},
  sub:()=>E.r?E.r.s.id+'/'+E.c[0]:'',
  alvos(){document.body.classList.toggle('c-dupla',!E.onde);bComp.setAttribute('aria-pressed',!E.onde);bOnde.setAttribute('aria-pressed',E.onde);
    E.mexeu=false;E.t=0;const s=new Set(ids());app.mostra(E.onde?{fracas:new Set(Object.keys(P).filter(i=>CASCA.has(i))),acesas:s,opaco:.13}:{solidas:s,real:true})},
  vista(){if(E.onde)return VISTAS.fechado;const v=app.vistaDe(ids()),d=OLHAR[E.c[0]];if(d){v.de=d;const h=Math.hypot(...d),k=Math.abs(d[2])/h;v.alto=Math.max(v.alto,v.r*(.62+.3*k))}
    if(/^(comando|anel1)$/.test(E.c[0]))v.lado*=.8;
    if(E.c[0]==='comando'){const o=P.comando.o,l=ressaltos(noEixo(o.geometry.attributes.position.array,EIXO)),d=new T.Vector3();for(const u of l)d.add(new T.Vector3(0,Math.cos(u[2]),Math.sin(u[2])));if(d.length()>.2){d.normalize().transformDirection(o.matrixWorld);v.de=[.85,-d.z,d.y+.15]}}   // com os ressaltos virados para a tela
    // Anel: com o corte virado para a tela.
    if(E.c[0]==='anel1'){const o=P.anel1.o,a=corteAnel(o.geometry),d=new T.Vector3(Math.cos(a),Math.sin(a),0).transformDirection(o.matrixWorld);v.de=[d.x,-d.z,.75];v.alto*=.8}
    return v},
  passo(dt){if(E.onde||E.mexeu||parado)return;const a=.38*Math.sin(E.t*.55);E.t+=dt;const d=.38*Math.sin(E.t*.55)-a;cam.position.sub(orb.target).applyAxisAngle(eixo,d).add(orb.target)},
  desenha(){render.getSize(tam);const l=tam.x/2,h=tam.y;render.setScissorTest(true);
    for(let k=0;k<2;k++){render.setViewport(k*l,0,l,h);render.setScissor(k*l,0,l,h);const volta=k&&troca();render.shadowMap.needsUpdate=true;render.render(cena,cam);if(volta)volta()}
    render.setScissorTest(false);render.setViewport(0,0,tam.x,h)},
  sai(){document.body.classList.remove('c-dupla')}
}}});
