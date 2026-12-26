// Honda Bros 160, carenagem de 2022 a 2024. Gera ../bros160-2022.js
// Contornos medidos em cima da foto lateral de estúdio da 2022 (px de uma versão de 2000 de largura), já descontando a perspectiva (G).
import {allen,curva,campo,painel,grade,tubo,torno,Malha,dentro,distancia,mix,lim,suave,uni} from './geo.mjs';
import {nova,grava,tanque} from './base.mjs';
import {rolante} from './resto.mjs';
import {T160} from './frente-plastico160.mjs';
import {G,capa22,ladoTanque22,frenteTanque22,bracoRabeta22,paredeBanco22,paredeAba22,aba22,abaInferior22,bico22,lente22,moldura22,paralama22,refletor22,tampaLateral22} from './plasticos160-2022.mjs';
import {escape160,TROCA_ESC} from './escape160.mjs';
import {laterais160,TROCA_LAT} from './laterais160.mjs';
import {painelKre} from './painel160.mjs';
import {bocal160} from './bocal160.mjs';
import {traseira160} from './traseira160.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z]; // foto da 2015, das peças que não mudaram
const {pecas,poe,par,solta}=nova();
const lado=(borda,z,o={})=>painel({borda,P:(u,v)=>G(u,v,z(u,v)),h:7,dobra:2.6,mm:1.319,aba:9,...o});
/* Rebaixo de fundo chato dentro de um contorno */
const rebaixo=(poli,fundo,larg)=>(u,v)=>{const [d]=distancia([u,v],poli);return dentro([u,v],poli)?-fundo*suave(0,larg,d):0};

/* ---------- Tanque ---------- */
const topoT=curva([[831,652],[877,594],[911,540],[921,503],[938,481],[958,462],[974,451.5],[984,448.2],[1000,447.5],[1030,449],[1065,454],[1109,462],[1150,480],[1190,503],[1235,545]]);
const tq=tanque({de:831,ate:1235,topo:topoT,baixo:curva([[831,657],[900,651],[1000,633],[1060,621],[1110,612],[1170,640],[1235,610]]),larg:curva([[831,112],[880,118],[920,124],[960,130],[1010,136],[1060,140],[1110,138],[1170,122],[1235,70]]),
  perfil:[[0,0],[.004,.3],[.012,.5],[.024,.6],[.05,.655],[.14,.77],[.3,.9],[.55,.985],[.8,1],[.86,.995],[.93,.955],[1,.9]],P:(u,v,z)=>G(u,v,z)});
{const l=ladoTanque22();tq.junta(l).junta(l,true)}
poe('tanque','tanque',tq,30);
{const c=G(1034,449.5,0);bocal160(poe,c,uni([-.07,1,0]))}

/* ---------- Plásticos ---------- */
par('aba','pintura',aba22(),28);
par('aba_inferior','fosco',abaInferior22(),24);
pecas.push(solta('r_parede_aba','preto',(m=>paredeAba22().junta(m).junta(m,true))(frenteTanque22())));
par('tampa_lateral','lateral',tampaLateral22(),28);
par('paraf_lateral','inox',allen([...G(812,830,0).slice(0,2),163],[0,0,1],6.5));

/* ---------- Frente ---------- */
par('bico','bico',bico22(),42);
poe('moldura','fosco',moldura22(),40);
poe('farol_lente','vidro',lente22(),60);
poe('farol_refletor','visor_farol',refletor22(),42);
poe('farol_lampada','preto',capa22());
/* Tampa de trás do farol */
const zTr=campo([[1190,388,96],[1240,366,104],[1252,419,130],[1278,460,122],[1254,474,128],[1285,532,108],[1225,470,104],[1255,515,104]]);
const tr=new Malha(),tl=lado([[1194,388,1],[1238,364],[1250,392],[1255,420],[1268,441],[1282,462],[1258,473],[1272,498],[1284,518],[1262,505],[1228,474],[1202,430]],(u,v)=>zTr(u,v)-5,{h:6});tr.junta(tl).junta(tl,true);
tr.junta(grade((s,t)=>{const v=mix(384,535,s),u=curva([[384,1194],[430,1202],[478,1228],[520,1262],[535,1288]])(v),w=zTr(u,v)-7,a=mix(-1,1,t);return G(u+6+14*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);
{const pf=new Malha();for(const s of [1,-1]){const c=G(1308,541,96);pf.junta(allen([c[0],c[1],(c[2]-1)*s],[0,0,s],5))}poe('paraf_tras_farol','preto',pf)}

/* Tampa preta do bloco do farol, da chapa atrás do painel até a beirada de cima do vidro: de cima não se vê o refletor */
{const c=[[1350,452,0],[1343,446.5,39],[1332,439.5,72],[1317.5,430,97]].map(p=>G(...p)),f=i=>curva(c.map(p=>[p[2],p[i]])),fx=f(0),fy=f(1);
 pecas.push(solta('r_tampa_farol','preto_fosco',grade((s,t)=>{const a=mix(-1,1,t),z=a*mix(88,99,s),q=Math.min(97,Math.abs(z)),x1=fx(q)-3,y1=fy(q)+5,x0=1090,y0=1088;return [mix(x0,x1,s),mix(y0,y1,s)+Math.sin(s*Math.PI)*-6,z]},14,30),40))}

/* ---------- Para-lama dianteiro ---------- */
poe('paralama_dianteiro','pintura2',paralama22(T160.map(l=>l.map(q=>p3(...q)))),42);

/* Na foto de 3/4 da 2022 o banco, a rabeta e o silencioso ficam mais altos do que na foto da 2015: 18 mm no meio do banco e 21 na ponta da rabeta, na altura medida pelo conferente */
pecas.push(solta('r_parede_banco','preto',paredeBanco22()));
const sobe=x=>18+3*lim((200-x)/550),Ya=(u,v)=>Y(u,v)+sobe(X(u)),pa=(u,v,z)=>[X(u),Ya(u,v),z];
traseira160({X,Y:Ya,E,p3:pa,poe,par,braco:bracoRabeta22(),lentePlana:true});
pecas.push(...rolante({X,Y,p3,poe:solta,chaveFrente:20,sanfona:true,apoioGarupa:false,escora:false,mangueiras:'cima',guidaoMat:'fundido_liso',mesaMat:'fundido_liso',piscas:[['f',G(1262,403,200).slice(0,2),132,1],['t',[X(137),Ya(137,219)],104,-1]]}).filter(p=>!TROCA_ESC.test(p.id)&&!TROCA_LAT.test(p.id)&&!/^r_(painel|visor_painel)$/.test(p.id)),...[...painelKre({centro:[1008,1090],inclina:-.82,aba:'reta',fundo:74}),...laterais160(),...escape160(p3).map(([id,mat,m,a])=>[id,mat,m.move(p=>[p[0],p[1]+12*suave(500,250,p[0]),p[2]]),a])].map(a=>solta(...a)));
await grava('bros160-2022',pecas,/^aba|^tampa_lateral|^bico|^tanque$/,true);
