// Banco, laterais, rabeta, alças, lanterna e para-lama traseiro: os mesmos na 150 de 2009 a 2014 e na 125 de 2013 a 2015.
// Contornos medidos em cima da foto lateral oficial da 2009 (800 x 534 px).
import {allen,placa,curva,campo,painel,grade,tubo,torno,caixa,Malha,mix,suave} from './geo.mjs';
import {oficina,tampaFrente09,tampaTras09} from './plasticos150.mjs';
import {banco,calha,tronco} from './base.mjs';
export const G09=(u,v,z=0)=>{const k=2.837*(1-Math.abs(z)/3250);return [678+(u-399)*k,568+(300-v)*k,z]};
/* De mm para px da foto, para o adesivo cair no lugar */
export const uv09=([x,y,z])=>{const k=2.837*(1-Math.abs(z)/3250);return [399+(x-678)/k,300-(y-568)/k]};
export function traseira150({poe,par}){
  const G=G09,lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:3.2,dobra:1.3,mm:2.837,aba:9,...o}),L=.03;
  poe('banco','banco',banco({de:123,ate:382,topo:curva([[123,158.5],[128,157],[135,158],[170,162],[200,166],[218,169],[230,173],[245,182],[265,190],[285,195],[305,197],[325,198],[340,197],[352,193],[365,184],[375,176],[382,173]]),
    baixo:curva([[123,161],[140,168],[165,179],[185,191],[205,207],[212,211],[240,221],[262,230],[285,241],[300,244],[325,240],[350,234],[362,215],[375,196],[382,179]]),larg:curva([[123,58],[132,78],[150,92],[200,112],[250,113],[300,102],[335,90],[360,78],[382,60]]),P:G}),60);
  /* tampas laterais: a de trás é pintada */
  const P=oficina(G,uv09);
  par('tampa_lateral','lateral',tampaTras09(P).junta(allen(G(275,286,139.5),[0,0,1],6.5)),42);
  par('tampa_dianteira','escudo',tampaFrente09(P));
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
  pt.junta(calha(G,[92,238],curva([[92,193],[108,192],[140,206],[190,240],[238,284]]),curva([[92,40],[110,70],[160,84],[238,62]]),curva([[92,4],[140,12],[205,10],[238,0]])));
  pt.junta(tronco(G(108,196),G(86,206),60,46,22,14)).junta(tronco(G(90,202),G(73,222),48,46,14,9)).junta(tronco(G(75,219),G(34,274),62,40,8,4));poe('paralama_traseiro','fosco',pt);
  poe('luz_placa','preto',caixa(G(72,214),[46,24,76],5));poe('refletor','lente_vermelha',caixa(G(62,228),[7,24,84],3));poe('placa','placa',tronco(G(63,226),G(32,268),98,98,1.2,1.2));
}
/* Miolo escuro que fecha as frestas entre banco, tanque, tampas e protetor do escape, como o filtro de ar e o para-lama de dentro da moto */
export const miolo150=()=>{const c=(l,a,b)=>placa(l.map(([u,v])=>G09(u,v,b).slice(0,2)),a,b,{ch:3});
  return new Malha().junta(c([[215,212],[262,224],[300,233],[352,235],[390,241],[396,249],[372,251],[330,252],[270,247],[232,232]],-88,88)).junta(c([[160,200],[215,212],[262,240],[282,288],[258,296],[236,276],[208,250],[176,222]],-82,60))};
