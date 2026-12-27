// Banco, laterais, rabeta, alças, lanterna e para-lama traseiro: os mesmos na 150 de 2009 a 2014 e na 125 de 2013 a 2015.
// Contornos medidos em cima da foto lateral oficial da 2009 (800 x 534 px).
import {allen,placa,curva,campo,painel,grade,tubo,torno,caixa,Malha,mix,suave} from './geo.mjs';
import {oficina,tampaFrente09,tampaTras09} from './plasticos150.mjs';
import {banco,calha,tronco} from './base.mjs';
export const G09=(u,v,z=0)=>{const k=2.837*(1-Math.abs(z)/3250);return [678+(u-399)*k,568+(300-v)*k,z]};
/* De mm para px da foto, para o adesivo cair no lugar */
export const uv09=([x,y,z])=>{const k=2.837*(1-Math.abs(z)/3250);return [399+(x-678)/k,300-(y-568)/k]};
/* rabicho: a parte de baixo do para-lama, quando a moto tem a sua */
export function traseira150({poe,par,rabicho}){
  const G=G09,lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:3.2,dobra:1.3,mm:2.837,aba:9,...o}),L=.03;
  poe('banco','banco',banco({de:123,ate:382,topo:curva([[123,158.5],[128,157],[135,158],[170,162],[200,166],[218,169],[230,173],[245,182],[265,190],[285,195],[305,197],[325,198],[340,197],[352,193],[365,184],[375,176],[382,173]]),
    baixo:curva([[123,161],[140,168],[165,179],[185,191],[205,207],[212,211],[240,221],[262,230],[285,241],[300,244],[325,240],[350,234],[362,215],[375,196],[382,179]]),larg:curva([[123,58],[132,78],[150,92],[200,112],[250,113],[300,102],[335,90],[360,78],[382,60]]),P:G}),60);
  /* tampas laterais: a de trás é pintada */
  const P=oficina(G,uv09);
  par('tampa_lateral','lateral',tampaTras09(P).junta(allen(G(275,286,139.5),[0,0,1],6.5)),42);
  par('tampa_dianteira','escudo',tampaFrente09(P));
  /* rabeta: tampo atrás do banco e os dois lados */
  const rt=curva([[58,155],[65,152.9],[75,152],[100,154.2],[126,157.9]]),rw=curva([[58,38],[66,52],[80,60],[100,68],[126,74]]),rh=curva([[58,2],[70,6],[126,7]]);
  const tampo=(s,t)=>{const u=mix(65,126,s),a=mix(-1,1,t),b=Math.abs(a),k=.8,q=b<k?0:(b-k)/(1-k),p=G(u,rt(u)),w=rw(u);return [p[0],p[1]-rh(u)*2.8*(1-Math.cos(q*Math.PI/2))-3*suave(.24,.3,b)*(1-suave(.62,.68,b))*suave(62,68,u)-2.2*(1-suave(.2,.23,b))*suave(68,70,u)*(1-suave(114,116,u))*suave(.55,.75,Math.abs(((u-68)/9)%1-.5)*2),Math.sign(a)*w*(b<k?b/k*.9:.9+.1*Math.sin(q*Math.PI/2))]};
  const rb=new Malha().junta(grade(tampo,120,64)).junta(grade((s,t)=>{const p=tampo(0,t);return [p[0]+s*6,p[1]-s*7,p[2]]},1,60));
  const zR=campo([[98,162,72],[115,168,82],[140,178,90],[177,200,98],[156,199,94],[106,173,76]],L),bl=lado([[88,161,1],[100,163],[115,167.5],[140,177.5],[165,190],[178,200],[173,208,1],[156,199.5],[140,190.5],[120,180],[104,173],[92,167,1]],zR,{h:3});rb.junta(bl).junta(bl,true);poe('rabeta','rabeta',rb,40);
  {const c=new Malha();for(const [a,b] of [[64,86],[90,118]])c.junta(grade((s,t)=>{const u=mix(a,b,s),d=Math.min(s,1-s,t,1-t),p=tampo((u-65)/61,.5+.5*mix(.3,.74,t));return [p[0],p[1]+8*suave(0,.09,d),p[2]]},20,16));par('coxim','borracha',c,50)}
  /* alça: uma barra chata e contínua, da ponta ao lado do banco até a beirada de trás. Cada linha: u, v do topo, meia largura de fora, altura (px), largura (mm) */
  const barra=[[207.6,208.8,112,1.6,6],[202,204.3,114.5,6.6,11],[193,197.3,117,8.6,14],[180,187,119,8.6,17],[165,177.4,119,8.4,20],[150,170.2,117,8.4,23],[130,162,112,8.2,26],[110,156.4,103.5,8,28],[90,153.4,94,7,29],[75,152,83,6,29],[65,151.8,72,4.8,29],[59.5,152.2,55,4.2,30],[57.2,152.5,28,4,31],[56.8,152.5,0,4,31]];
  const br=[0,1,2,3,4].map(c=>curva(barra.map((l,i)=>[i,l[c]]))),eixo=q=>{const p=G(br[0](q),br[1](q),br[2](q));return p};
  const secao=(s,t)=>{const q=s*(barra.length-1),o=eixo(q),a=eixo(Math.max(0,q-.04)),b=eixo(Math.min(barra.length-1,q+.04)),dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz)||1,n=[-dz/l,dx/l],sinal=n[1]>0?-1:1;
    const w=br[4](q)/2,h=br[3](q)*1.42,g=t*2*Math.PI,c=Math.cos(g),e=Math.sin(g),f=x=>Math.sign(x)*Math.abs(x)**.45,p=w*(1-f(c));return [o[0]+n[0]*sinal*p,o[1]-h+h*f(e)-(e>0?(1-c)*1.2:0),Math.max(0,o[2]+n[1]*sinal*p)]};
  const al=new Malha().junta(grade(secao,120,40));
  for(const [u,z] of [[73,73],[99,88]])al.junta(tubo([G(u,157.5,z),G(u-.3,163.5,z)],2.6,{lados:10}));
  par('alca','alca',al);
  /* lanterna: uma lente lisa, larga em cima, que abraça os dois lados. Em cima dela, a tira preta que fecha até a alça */
  const lu=curva([[-.14,61.5],[0,63.2],[.35,69.5],[.65,78],[1,92]]),lv=curva([[-.14,155],[0,160.5],[.35,173],[.65,184],[1,194]]),lw=curva([[-.14,60],[0,67],[.35,65],[.65,56],[1,42]]),ld=curva([[-.14,46],[0,48],[.65,44],[1,30]]);
  const lz=(k,f=1)=>(s,t)=>{const g=mix(-1,1,t)*Math.PI/2*f,q=Math.abs(Math.sin(g)),c=Math.abs(Math.cos(g)),p=G(lu(s),lv(s));return [p[0]+k+(ld(s)-k)*(1-c**.75),p[1],Math.sign(g)*(lw(s)-k)*q**.72]};
  poe('lanterna_lente','lente_vermelha',new Malha().junta(grade(lz(0),30,60)));
  {const f=new Malha().junta(grade(lz(9),20,40)).junta(grade((s,t)=>{const p=lz(4)(1,t);return [p[0]+s*18,p[1]+1,p[2]*(1-s*.9)]},4,40));for(let i=0;i<5;i++){const s=.14+i*.17,p=[];for(let n=0;n<=16;n++)p.push(lz(4,.86)(s,n/16));f.junta(tubo(p,2,{lados:6}))}poe('lanterna_fundo','fundo_vermelho',f)}
  const pt=new Malha(),cx=lado([[80,160.5,1],[98,163],[110,176],[109,190],[103.5,195,1],[99,184],[90,172]],(u,v)=>mix(64,42,(v-161)/33)+(u-80)*.35,{h:3});pt.junta(cx).junta(cx,true);
  pt.junta(grade((s,t)=>lz(1)(mix(-.14,.02,s),t),6,50));
  pt.junta(calha(G,[92,238],curva([[92,193],[108,192],[140,206],[190,240],[238,284]]),curva([[92,40],[110,70],[160,84],[238,62]]),curva([[92,4],[140,12],[205,10],[238,0]])));
  if(rabicho)pt.junta(rabicho);else pt.junta(tronco(G(108,196),G(86,206),60,46,22,14)).junta(tronco(G(90,202),G(73,222),48,46,14,9)).junta(tronco(G(75,219),G(34,274),62,40,8,4));poe('paralama_traseiro','fosco',pt);
  poe('luz_placa','preto',caixa(G(72,214),[46,24,76],5));poe('refletor','lente_vermelha',caixa(G(62,228),[7,24,84],3));poe('placa','placa',tronco(G(63,226),G(32,268),98,98,1.2,1.2));
}
/* Miolo escuro que fecha as frestas entre banco, tanque, tampas e protetor do escape, como o filtro de ar e o para-lama de dentro da moto */
export const miolo150=()=>{const c=(l,a,b)=>placa(l.map(([u,v])=>G09(u,v,b).slice(0,2)),a,b,{ch:3});
  return new Malha().junta(c([[215,212],[262,224],[300,233],[352,235],[390,241],[396,249],[372,251],[330,252],[270,247],[232,232]],-88,88)).junta(c([[160,200],[215,212],[262,240],[282,288],[258,296],[236,276],[208,250],[176,222]],-82,60))};
