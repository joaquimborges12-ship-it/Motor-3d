// Honda Bros 125 de 2003 a 2005 e Bros 150 de 2003 a 2008. Gera ../bros150-2003.js
// Contornos medidos em cima da foto lateral de estúdio da 2003 (1000 x 667 px).
import {allen,chapa,circulo,contorno,curva,campo,painel,grade,placa,tubo,torno,caixa,Malha,mix,suave} from './geo.mjs';
import {nova,grava,tanque,banco,calha,tronco} from './base.mjs';
import {aba03,oficina,tampaFrente03,tras03,volta} from './plasticos150.mjs';
import {paralama150} from './paralama-bros150.mjs';
import {resto150} from './resto150.mjs';
import {bico03,vidro03,tampaLateral03} from './bico-bros150.mjs';
import {lingua} from './lingua-bros150.mjs';
import {farol150} from './farol150.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z];
const G=(u,v,z=0)=>{const k=2.4*(1-Math.abs(z)/3250);return [678+(u-502)*k,568+(382-v)*k,z]};
const {pecas,poe,par,solta}=nova();
const lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:3.6,dobra:1.5,mm:2.4,aba:9,...o});
/* ---------- Tanque e abas ---------- */
const topo=curva([[448,319],[456,298],[467,271],[476,243],[490,235],[510,223],[530,214.5],[550,211],[570,214],[585,222],[600,235],[625,249],[645,262]]);
const tq=tanque({de:448,ate:645,topo,baixo:curva([[448,320],[480,328],[530,333],[580,332],[620,315],[645,290]]),larg:curva([[448,96],[465,106],[490,117],[530,127],[570,129],[610,116],[645,88]]),
  perfil:[[0,0],[.02,.34],[.05,.53],[.12,.74],[.27,.9],[.42,.97],[.6,1],[.8,1],[.92,.97],[1,.9]],P:G});poe('tanque','tanque',tq,46);
{const c=G(551,210);poe('tampa_tanque','metal',new Malha().junta(torno([c[0],c[1]+1,0],[-.03,1,0],[[0,9],[16,9],[17,8],[33,8],[36.5,6],[37.5,2],[43,2],[45,.5],[45,-9]],56)))}
/* ---------- Plásticos ---------- */
const uv=volta(G,560,290),P=oficina(G,uv);
/* a aba nunca entra no tanque: cada ponto fica pelo menos 14 mm para fora dele */
const foraDoTanque=(u,v,z)=>G(u,v,u<645&&v<352?mix(z,Math.max(z,tq.z(u,v)+14),suave(352,334,v)):z);
/* orelha de fixação na ponta de trás, com o furo grande e o pequeno (pontos em px da foto da peça solta) */
const orelha=(()=>{const q=(x,y)=>{const a=(495-x)/2.47,b=(y-383)/2.47,c=.961,s=.276;return G(446+a*c-b*s,315.5+a*s+b*c,124)},l=[[480,384],[478,393],[466,396],[466,407],[458,414],[446,415],[438,419],[426,419],[414,411],[374,372]].map(p=>q(...p).slice(0,2)),f=(x,y,r)=>{const o=q(x,y);return circulo(o[0],o[1],r,28)};
  const m=chapa(contorno(l,3),[f(431,404,8.6),f(456,403,5)],132,134.2);/* sai do nível da aba e entra para trás da tampa dianteira */m.v=m.v.map(p=>{const [u,v]=uv(p),a=(u-446)*.961+(v-315.5)*.276;return [p[0],p[1],p[2]-24*Math.min(1,Math.max(0,(47-a)/14))]});m.uv=m.v.map(p=>uv(p));return m})();
par('aba','pintura',aba03(oficina(foraDoTanque,uv)).junta(allen(foraDoTanque(531,234,119),[0,0,1],7)).junta(allen(G(589,350,127.5),[.05,-.35,1],7)).junta(orelha),42);
/* avesso preto e fosco, e uma parede escura no fundo da boca da aba */
{const O=oficina((u,v,z)=>{const p=foraDoTanque(u,v,z);return [p[0],p[1],p[2]-4.8]},uv);par('forro_aba','preto_fosco',aba03((v,f,k,c,o)=>O(v,f,k,c,{...o,aba:.6})),42)}
{const l=[[597,276],[626,266],[640,284],[622,318],[606,330],[592,318]].map(([u,v])=>G(u,v,110).slice(0,2)),m=new Malha();for(const [a,b] of [[76,112],[-112,-76]])m.junta(placa(l,a,b,{ch:4}));poe('r_fundo_aba','preto_fosco',m)}
/* frente do farol: ponto a ponto das fotos da peça solta */
const mm=(x,y,z)=>[x,y,z];
{const [m,o]=bico03();poe('bico','bico',m,42);farol150({poe,F:mm,...vidro03(),lampada:G(706.5,221.5).slice(0,2),y0:908,raio:[58,62]});
/* parafuso que prende a carenagem, embaixo do farol */
poe('r_paraf_bico','zinco',allen([o[0]+3.4,o[1]-2.4,0],[.82,-.57,0],5.5))}
{const [t,pf]=tras03(P,G);poe('tras_farol','fosco',t);poe('paraf_tras_farol','zinco',pf)}
poe('paralama_dianteiro','pintura2',paralama150(2003),36);
/* ---------- Banco ---------- */
poe('banco','banco',banco({de:178,ate:478,topo:curva([[178,236],[182,229.5],[190,226.5],[210,228],[250,234],[290,240],[303,243.5],[320,254],[345,263],[370,267.5],[400,268],[425,266],[445,258],[460,248.5],[471,241.5],[478,242]]),
  baixo:curva([[178,239],[186,247],[200,256],[220,264],[240,275],[256,284],[280,292],[320,306],[350,319],[380,333],[400,334],[425,330],[447,323],[460,292],[470,266],[478,247]]),larg:curva([[178,56],[190,76],[215,92],[300,112],[380,104],[420,88],[450,76],[478,58]]),P:G}),60);
/* ---------- Laterais ---------- */
par('tampa_lateral','lateral',tampaLateral03(uv),42);
par('tampa_dianteira','escudo',tampaFrente03(P).junta(allen(G(436,374,131.5),[0,0,1],6.5)));
/* ---------- Rabeta: uma peça só, até a ponta ---------- */
const rt=curva([[93,229],[97,225.8],[120,227.6],[150,231],[178,234.5],[187,236]]),rb=curva([[93,231],[98,239],[104,247.5],[111,253],[125,257.6],[140,261],[160,265],[182,270],[187,271]]),rw=curva([[93,34],[97,46],[105,56],[120,66],[150,78],[187,90]]);
const tampo=(s,t)=>{const u=mix(93,187,s),a=mix(-1,1,t),b=Math.abs(a),k=.62,q=b<k?0:(b-k)/(1-k),p=G(u,rt(u)),h=(rb(u)-rt(u))*2.4;return [p[0],p[1]-3*(b/k>1?1:b/k)**2-(h-3)*(q<=0?0:.5*(1-Math.cos(q*Math.PI/2))+.5*q**1.4),Math.sign(a)*(rw(u)*(b<k?b/k*.88:.88+.12*Math.sin(q*Math.PI/2))+(q>0?-3*q:0))]};
poe('rabeta','rabeta',new Malha().junta(grade(tampo,60,60)).junta(grade((s,t)=>{const p=tampo(0,t);return [p[0]+s*7,p[1]-s*3,p[2]*.98]},1,60)).junta(grade((s,k)=>{const p=tampo(mix(.21,1,s),k?1:0);return [p[0],p[1]+2,p[2]*.95]},60,1)),40);
/* ---------- Alças: uma barra fina de cada lado, da rabeta até o meio do banco, rente à lateral ---------- */
{const l=[[176,252,72],[179,251.6,84],[184,252.4,95],[192,255,103],[210,261,111],[228,267.6,117],[236,272,119],[243,279,119],[246,284.6,114],[246.5,287.5,106]].map(p=>G(...p)),a=new Malha().junta(tubo(l,5.9,{lados:18,passo:7}));
  for(const [u,v,z] of [[246.5,287,108],[186,257,92]]){const p=G(u,v,z);a.junta(caixa(p,[22,17,6],2))}par('alca','alca',a)}
/* ---------- Lanterna, para-lama traseiro e placa ---------- */
const lz=k=>(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),p=G(mix(96.3,111,s**1.15),mix(232.6,254.5,s)),w=mix(40,55,s**.7);return [p[0]+k+b**2.6*mix(9,11,s),p[1]-b**2*5*(1-s)+k*.4,a*w]};
poe('lanterna_lente','lente_vermelha',new Malha().junta(grade(lz(0),24,36)));
{const f=new Malha().junta(grade(lz(15),14,18));for(let i=0;i<4;i++){const s=.14+i*.22;f.junta(tubo([lz(5)(s,.1),lz(4)(s,.3),lz(4)(s,.5),lz(4)(s,.7),lz(5)(s,.9)],2,{lados:6}))}poe('lanterna_fundo','fundo_vermelho',f)}
const pt=new Malha(),cx=lado([[112,240,1],[140,250],[172,265.5,1],[158,274],[138,278],[122,266]],(u,v)=>mix(50,72,(u-112)/60),{h:3.4});pt.junta(cx).junta(cx,true);
pt.junta(calha(G,[116,330],curva([[116,260],[150,268],[200,288],[260,330],[330,366]]),curva([[116,48],[150,66],[230,80],[330,62]]),curva([[116,4],[180,12],[330,10]]))).junta(lingua({topo:G(127,279).slice(0,2),pe:G(60,342).slice(0,2),w0:62,w1:45,gola:[...G(120,260).slice(0,2),52]}));poe('paralama_traseiro','fosco',pt);
poe('refletor','lente_vermelha',caixa(G(108,287),[7,24,84],3));poe('placa','placa',tronco(G(104.5,291),G(64.5,328),98,98,1.2,1.2));
const resto=resto150({X,Y,p3,solta,corQuadro:'prata',protetor:'plastico_preto',escape:'2003',painel:{centro:[1000,1090],quadrado:1},beira:[[642.6,144.6,0],[642.8,145.6,56],[644.2,150,95],[650.5,173,115],[656.5,189,129]].map(p=>G(...p)),cabos:.1,piscas:[['f',G(653,175,190).slice(0,2),112,1],['t',G(127,250,120).slice(0,2),58,-1]]});
/* proteções do escape: pretas até 2005, cromadas de 2006 a 2008 */
for(const p of resto)if(/^r_protetor_(escape|curva)$/.test(p.id)){pecas.push({...p,id:p.id+'_es'},{...p,id:p.id+'_ex',mat:'polido'})}else pecas.push(p);

await grava('bros150-2003',pecas,/^aba|^tampa_lateral|^bico|^r_mostrador/);
