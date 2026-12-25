// Banco, laterais, rabeta, alças, lanterna e para-lama traseiro: os mesmos na 150 de 2009 a 2014 e na 125 de 2013 a 2015.
// Contornos medidos em cima da foto lateral oficial da 2009 (800 x 534 px).
import {allen,curva,campo,painel,grade,tubo,torno,caixa,Malha,mix,suave} from './geo.mjs';
import {linha,ladoDe,banco,calha,tronco} from './base.mjs';
export const G09=(u,v,z=0)=>{const k=2.837*(1-z/3250);return [678+(u-399)*k,568+(300-v)*k,z]};
export function traseira150({poe,par}){
  const G=G09,lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:3.2,dobra:1.3,mm:2.837,aba:9,...o}),L=.03;
  poe('banco','banco',banco({de:123,ate:382,topo:curva([[123,158.5],[128,157],[135,158],[170,162],[200,166],[218,169],[230,173],[245,182],[265,190],[285,195],[305,197],[325,198],[340,197],[352,193],[365,184],[375,176],[382,173]]),
    baixo:curva([[123,161],[140,168],[165,179],[185,191],[205,207],[212,211],[240,221],[262,230],[285,241],[300,244],[325,240],[350,234],[362,215],[375,196],[382,179]]),larg:curva([[123,58],[132,78],[150,92],[200,112],[250,113],[300,102],[335,90],[360,78],[382,60]]),P:G}),60);
  /* tampa lateral de trás, pintada */
  const zT=campo([[156,199,97],[207,210,108],[256,227,119],[295,262,129],[326,290,138],[263,292,142],[235,260,133],[205,231,120],[180,214,108],[240,240,126]],L),cr=linha([[200,218],[240,245],[280,268],[322,290]]),dC=ladoDe(cr),fu=linha([[227,217],[240,223],[254,233]]);
  const fend=(u,v)=>{const a=Math.min(1,Math.max(0,(u-225)/29)),y=216.5+a*16.5;return u<224||u>256?0:-6*(1-suave(.9,2.1,Math.abs(v-y-1)))};
  par('tampa_lateral','lateral',new Malha().junta(lado([[156,199,1],[165,200.5],[180,205.5],[195,210],[207,209.5],[220,212.5],[240,220.5],[256,227],[264,233],[276,243],[295,260.5],[310,273],[322,284],[327,290.5,1],[321,293.5],[300,294.5],[280,294],[263,292.5,1],[250,276],[235,260.5],[220,246],[205,232],[190,219.5],[172,208.5]],(u,v)=>zT(u,v)+fend(u,v)-5*suave(0,7,dC(u,v)),{h:2.8,linhas:[[cr,6]]})).junta(allen([...G(275,286).slice(0,2),zT(275,286)-3],[0,0,1],6.5)));
  /* tampa lateral dianteira */
  const zD=campo([[257,228,104],[300,240,112],[350,234,118],[388,242,124],[370,256,130],[337,275,132],[336,290,136],[338,306,138],[285,296,130],[270,268,120],[310,262,126]],L),cd=linha([[262,233],[285,245],[303,252],[325,252],[350,246.5],[386,244]]),dD=ladoDe(cd);
  par('tampa_dianteira','escudo',lado([[256,227.5,1],[270,234],[285,240.5],[300,242.5],[325,239],[350,233.5],[370,237.5],[388,242.5,1],[370,255.5],[352,266.5],[337,274.5],[333,280],[336,288],[341,293.5,1],[338,306,1],[320,303.5],[295,299],[281,295,1],[275,275],[265,250]],(u,v)=>zD(u,v)+3-9*suave(0,7,-dD(u,v)),{linhas:[[cd,6]]}));
  /* rabeta: tampo atrás do banco e os dois lados */
  const rt=curva([[58,155],[64,151.5],[75,150.5],[100,153],[126,157.5]]),rw=curva([[58,40],[66,56],[80,68],[100,78],[126,88]]),rh=curva([[58,2],[70,6],[126,7]]);
  const tampo=(s,t)=>{const u=mix(58,126,s),a=mix(-1,1,t),b=Math.abs(a),k=.8,q=b<k?0:(b-k)/(1-k),p=G(u,rt(u)),w=rw(u);return [p[0],p[1]-rh(u)*2.8*(1-Math.cos(q*Math.PI/2))-3*suave(.24,.3,b)*(1-suave(.62,.68,b))*suave(62,68,u),Math.sign(a)*w*(b<k?b/k*.9:.9+.1*Math.sin(q*Math.PI/2))]};
  const rb=new Malha().junta(grade(tampo,50,60)).junta(grade((s,t)=>{const p=tampo(0,t);return [p[0]+s*6,p[1]-s*7,p[2]]},1,60));
  const zR=campo([[98,162,72],[115,168,82],[140,178,90],[177,200,98],[156,199,94],[106,173,76]],L),bl=lado([[88,161,1],[100,163],[115,167.5],[140,177.5],[165,190],[178,200],[173,208,1],[156,199.5],[140,190.5],[120,180],[104,173],[92,167,1]],zR,{h:3});rb.junta(bl).junta(bl,true);poe('rabeta','rabeta',rb,40);
  {const c=new Malha();for(const [a,b] of [[64,86],[90,118]])c.junta(grade((s,t)=>{const u=mix(a,b,s),d=Math.min(s,1-s,t,1-t),p=tampo((u-58)/68,.5+.5*mix(.3,.74,t));return [p[0],p[1]+8*suave(0,.09,d),p[2]]},20,16));par('coxim','borracha',c,50)}
  const cA=curva([[60,154],[100,157],[125,163],[150,172.5],[172,186],[190,199],[208,211]]),zA=campo([[60,154,62],[100,157,96],[140,168,114],[172,186,120],[208,211,113]],L);
  const al=new Malha().junta(lado([[60,153,1],[68,151],[100,152.5],[125,158.5],[150,167.5],[170,179.5],[190,195],[209,209.5,1],[203,213],[194,211.5],[184,205],[176,197.5],[165,189],[150,180],[135,173],[115,166],[90,161],[66,157.5]],(u,v)=>{const d=(v-cA(u))/5;return zA(u,v)-d*d*4},{dobra:2,aba:18,h:2.8}));
  for(const u of [84,122])al.junta(caixa([...G(u,rt(Math.min(u,125))+3).slice(0,2),rw(Math.min(u,126))+14],[52,10,34],3));par('alca','alca',al);
  /* lanterna em V, embaixo da rabeta */
  const lz=k=>(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),p=G(mix(64.5,93,s**.9),mix(161,194,s)),w=mix(66,30,s**1.3);return [p[0]+k+b**2.4*mix(58,34,s),p[1]+b**2*10*s+k*.4,a*w]};
  poe('lanterna_lente','lente_vermelha',new Malha().junta(grade(lz(0),24,36)));
  {const f=new Malha().junta(grade(lz(16),14,18));for(let i=0;i<5;i++){const s=.12+i*.17;f.junta(tubo([lz(5)(s,.1),lz(4)(s,.3),lz(4)(s,.5),lz(4)(s,.7),lz(5)(s,.9)],2.2,{lados:6}))}poe('lanterna_fundo','fundo_vermelho',f)}
  const pt=new Malha(),cx=lado([[74,161,1],[98,163],[110,176],[108,190],[97,195,1],[92,183]],(u,v)=>mix(56,74,(u-74)/36),{h:3});pt.junta(cx).junta(cx,true);
  pt.junta(calha(G,[92,238],curva([[92,193],[108,192],[140,206],[190,240],[238,284]]),curva([[92,40],[110,70],[160,84],[238,62]]),curva([[92,4],[140,12],[238,10]])));
  pt.junta(tronco(G(108,196),G(86,206),60,46,22,14)).junta(tronco(G(90,202),G(73,222),48,46,14,9)).junta(tronco(G(75,219),G(34,274),62,40,8,4));poe('paralama_traseiro','fosco',pt);
  poe('luz_placa','preto',caixa(G(72,214),[46,24,76],5));poe('refletor','lente_vermelha',caixa(G(62,228),[7,24,84],3));poe('placa','placa',tronco(G(63,226),G(32,268),98,98,1.2,1.2));
}
