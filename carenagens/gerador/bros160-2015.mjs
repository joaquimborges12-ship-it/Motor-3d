// Honda Bros 160, carenagem de 2015 a 2021. Gera ../bros160-2015.js
// Contornos medidos em cima da foto lateral oficial (px); larguras pela foto de frente; divisão das peças pelo catálogo.
import {allen,curva,campo,painel,grade,torno,placa,tubo,caixa,parafuso,Malha,mix,lim,suave,soma,uni} from './geo.mjs';
import {nova,grava} from './base.mjs';
import {rolante} from './resto.mjs';
import {frente160,TROCA} from './frente160.mjs';
import {laterais160,TROCA_LAT} from './laterais160.mjs';
import {escape160,TROCA_ESC} from './escape160.mjs';
import {tras160,TROCA_TRAS} from './tras160.mjs';
import {baixo160,TROCA_BAIXO} from './baixo160.mjs';
import {bico160,tela160,friso160,lente160,refletor160,capa160,paralama160} from './frente-plastico160.mjs';
import {aba160,abaInferior160,tampaLateral160} from './lados-plastico160.mjs';
import {casco} from './casco.mjs';
import {bocal160} from './bocal160.mjs';
import {traseira160} from './traseira160.mjs';
export const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,U=x=>x/E+215;
const p3=(u,v,z)=>[X(u),Y(u,v),z];
const {pecas,poe,par,solta}=nova();

/* ---------- Plásticos dos lados ---------- */
const uvFoto=([x,y])=>{const u=U(x);return [u,621+.02*(u-215)-y/E]};
par('aba','pintura',aba160(p3,uvFoto),42);
par('aba_inferior','textura',abaInferior160(p3));
poe('tampa_lateral_d','lateral',tampaLateral160(p3,uvFoto));poe('tampa_lateral_e','lateral',tampaLateral160(p3,uvFoto,true).espelhada());
/* Cobertura dos conectores: só do lado esquerdo, entre a tampa lateral e o cilindro, por fora do tubo do chassi. Em mm, medida nas duas fotos do lado esquerdo */
{const v={o1:[660,714,88],o2:[667,655,88],o3:[656,606,88],o4:[627,563,88],o5:[590,546,98],o6:[512,543,113],
    i1:[651,708,100],i2:[661,653,104],i3:[648,606,105],i4:[618,569,106],i5:[588,554,109],i6:[513,549,118],
    n1:[631,706,109],n2:[637,652,122],n3:[602,583,125],n4:[539,602,125],R1:[506,600,122],R2:[523,640,120],R3:[552,682,113],R4:[592,708,107]};
  poe('cobertura_conectores','plastico_acetinado',casco({pontos:v,nivel:4,aba:4,fora:()=>[0,.1,1],faces:'o1 o2 i2 i1,o2 o3 i3 i2,o3 o4 i4 i3,o4 o5 i5 i4,o5 o6 i6 i5,i1 i2 n2 n1,i2 i3 n3 n2,i3 i4 n3,i4 i5 n3,i5 i6 n4 n3,i6 R1 n4,n1 n2 R3 R4,n2 n3 n4 R3,n4 R1 R2 R3'.split(',').map(f=>f.split(' ')),vincos:[[['i1','i2','i3','i4','i5','i6'],2.6],[['n1','n2','n3','n4','R1'],2.8],[['n2','R3'],2.2]],cantos:{o1:2,o3:2,o4:2,o5:2,i3:2,i4:2,i5:2,o6:2,i1:2,n1:3,n2:2,n3:2,i2:2,R4:2,i6:2,R1:2}}).espelhada())}
const zpl=138;par('paraf_lateral','inox',allen([X(433),Y(433,393),zpl+.5],[0,0,1],6.5));

/* ---------- Frente ---------- */
poe('bico','bico',bico160(p3),27);
/* Moldura: para-brisa preto em cima, friso em volta da lente e queixo embaixo */
const md=new Malha().junta(tela160(p3));friso160(p3).forEach(x=>md.junta(x));poe('moldura','fosco',md,40);
poe('farol_lente','vidro',lente160(p3),60);
poe('farol_refletor','visor_farol',refletor160(p3),42);
poe('farol_lampada','preto',capa160(p3));
/* Tampa de trás do farol */
const costas=[[668,139,1],[675,146],[682,155],[683,172],[692,195],[711,217,1],[703,227],[700,233],[697,241,1],[686,226],[673,203],[664,180],[660,158]];
const tr=new Malha(),zT=campo([[668,139,108],[683,172,138],[711,217,104],[697,241,92],[660,158,98],[673,203,88]]);
const lado=painel({borda:costas,P:(u,v)=>p3(u,v,zT(u,v)-3),h:5,dobra:2,aba:6});tr.junta(lado).junta(lado,true);
/* começa embaixo do painel, que fica na frente dela */
tr.junta(grade((s,t)=>{const v=mix(181,240,s),u=curva([[139,667],[158,662],[180,667],[203,676],[226,688],[241,699]])(v),w=zT(u,v)-6,a=mix(-1,1,t);return p3(u+4+10*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);

{const pf=new Malha();for(const s of [1,-1])pf.junta(allen([X(698),Y(698,223),(zT(698,223)-3)*s],[0,0,s],5));poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
{const pl=paralama160();poe('paralama_dianteiro','pintura2',pl,42);poe('furos_paralama','furo',pl.furos);poe('r_paraf_paralama_dianteiro','zinco',pl.parafusos)}

/* ---------- Tanque ---------- */
const tt=curva([[440,296],[455,283],[466,269],[480,243],[493,221],[517,204],[540,191.5],[553,190],[572,191.4],[596,195.4],[618,204],[640,222],[652,244]]),tb=curva([[440,305],[466,309],[480,310],[518,309],[560,306],[600,304],[625,296],[652,270]]),tw=curva([[440,80],[466,88],[480,95],[510,113],[545,134],[585,146],[620,138],[640,116],[652,80]]);
/* Embaixo da aba a lateral do tanque abre junto com ela, para a emenda ficar rente: cl = altura da borda de baixo da aba, cz = largura dela ali */
const cl=curva([[500,212],[530,223.2],[546,230],[572,236],[594,244.6],[616,256],[636,268.4],[652,276]]),cz=curva([[500,114],[515,122],[530,137],[546,162],[562,176],[572,188],[594,209],[616,221],[636,217],[652,200]]);
const bl=curva([[500,304],[540,303],[560,300],[580,292],[596,286],[612,284],[640,273],[652,277]]),bz=curva([[500,100],[540,112],[560,124],[580,140],[596,148],[612,175],[640,210],[652,190]]);
const encosta=(u,v,z)=>{if(u<500)return z;const c=cl(u),b=Math.max(bl(u),c+4),q=lim((v-c)/(b-c)),t=v<c?z+(cz(u)-z)*suave(c-mix(27,38,suave(560,600,u)),c-1,v):v<b?mix(cz(u),bz(u),q*(1.25-.25*q)):bz(u)-(v-b)*2.5;
  const w=suave(.5,.97,z/tw(u))*suave(500,530,u)*(1-suave(626,651,u)),d=t-z;return z+w*(d>12?d:d<-12?0:(d+12)**2/48)};
const tanque=(s,t)=>{const u=mix(440,652,s),a=mix(-1,1,t)*Math.PI/2*1.12,c=Math.cos(a),n=Math.sin(a),T=Y(u,tt(u)),B=Y(u,tb(u));const y=c>0?mix(B+(T-B)*.3,T,c**.62):B+(T-B)*.3*(1+c*2.6);return [X(u),y,encosta(u,(621+.02*(u-215)-y/E),tw(u)*Math.abs(n)**.6)*Math.sign(n)]};
/* o lado esquerdo usa outro pedaço do desenho (400 px à frente), para o nome sair legível dos dois lados */
const mt=new Malha().junta(grade(tanque,150,150));mt.uv=mt.v.map(p=>{const [u,v]=uvFoto(p);return [u+(p[2]<-1e-6?400:0),v]});
/* No meio do tanque os pontos se repetem, um para cada lado: senão o desenho inteiro da textura se espremia num fio em cima da emenda */
{const par=new Map();mt.t=mt.t.map(f=>f.some(i=>mt.v[i][2]<-1e-6)?f.map(i=>{if(mt.v[i][2]<-1e-6)return i;if(!par.has(i)){par.set(i,mt.ponto(mt.v[i],[mt.uv[i][0]+400,mt.uv[i][1]]));mt.n[mt.v.length-1]=mt.n[i]}return par.get(i)}):f)}
poe('tanque','tanque',mt,50);
/* Por baixo o tanque é fechado, com o túnel por onde passam a viga do chassi, o chicote e os cabos. `tunel` devolve o ponto de dentro que fica de frente para o ponto de fora */
{const tetoBomba=x=>799+(x-579)*.16,vigaY=curva([[440,745],[472,768],[500,783],[540,806],[584,858],[616,905],[652,960]]),tunel=(s,t)=>{const u=mix(440,652,s),q=mix(-1,1,t),b=Math.abs(q),e=tanque(s,t<.5?0:1),ze=Math.abs(e[2]),ye=e[1],pl=suave(462,471,u)*(1-suave(521,532,u)),/* teto chato onde a bomba parafusa */yT=mix(Math.max(ye+6,Math.min(vigaY(u)+46,Y(u,tt(u))-16)),tetoBomba(X(u)),pl),w=Math.min(64+4*pl,ze*.74),qd=mix(22,5,pl);
    let z,y;if(b>.7){const k=(b-.7)/.3;z=mix(w+6,ze,k);y=mix(ye+3,ye,k)}else if(b>.36){const k=(b-.36)/.34,h=yT-ye;z=w+6*k**6;y=mix(yT-Math.min(qd,h*.45),ye+3,k)}else{const g=b/.36*Math.PI/2;z=w*Math.sin(g);y=yT-Math.min(qd,(yT-ye)*.45)*(1-Math.cos(g))}
    return [X(u),y,z*Math.sign(q)]},f=new Malha().junta(grade((s,t)=>tunel(s,1-t),70,60));
  for(const s of [0,1])f.junta(grade((t,k)=>{const a=tanque(s,t),b=tunel(s,t);return [0,1,2].map(i=>mix(a[i],b[i],s?1-k:k))},80,3));
  poe('fundo_tanque','tanque',f,45);
  /* Bomba de combustível por baixo, no meio, logo atrás do túnel: prato de 115 mm com quatro porcas, a chapa de cima, o conector, a saída para o filtro e o retorno. Dreno na ponta do lóbulo esquerdo e respiro na do direito, em L para trás. Lugares do suplemento, medidos na proporção do tanque */
  const c=[636,tetoBomba(636)-1,0],no=uni([.16,-1,0]),nx=[-no[1],no[0],0],B=(x,h,z)=>soma(soma(soma(c,nx,x),no,h),[0,0,1],z),na=m=>m.move(p=>B(...p)),pn=(x,z)=>B(x,2,z);
  poe('r_bomba_base','preto_fosco',new Malha().junta(torno(B(0,0,0),no,[[0,2.4],[20,2.4],[22,4],[30,4],[32,2],[48,2],[48,0]],64)).junta(na(caixa([17,9,24],[24,13,17],2)))
    .junta(tubo([B(-20,2,33),B(-20,12,33),B(-25,15,34),B(-48,15,37)],4,{lados:14})).junta(tubo([B(4,2,-5),B(4,7,-5.5),B(1.5,9,-12),B(-6,11,-38)],4,{lados:14})),34);
  poe('r_bomba_aro','zinco',new Malha().junta(torno(B(0,0,0),no,[[47,.4],[47,2.6],[57.5,2.6],[57.5,.2]],72)).junta(na(placa([[-9,-50,1],[9,-50,1],[9,50,1],[-9,50,1]],2.6,4.2,{ch:.5}).move(p=>[p[0]-34,p[2],p[1]])))
    .junta([[51,0],[-51,0],[0,51],[0,-51]].map(([x,z])=>parafuso(pn(x,z),no,5,5)).reduce((m,x)=>m.junta(x),new Malha())),34);
  const bico=z=>{const y=tanque((866/E+215-440)/212,z>0?1:0)[1];return tubo([[866,y+3,z],[866,y-10,z],[862,y-15,z],[855,y-17,z],[832,y-17,z]],4,{lados:14}).junta(torno([866,y+1,z],[0,-1,0],[[4,0],[15,0],[15,1.6],[4,1.6]],28))};
  poe('r_tanque_bicos','zinco',bico(-88).junta(bico(88)),40);
  console.log('bomba',c.map(Math.round),'filtro',B(-48,15,37).map(Math.round),'retorno',B(-6,11,-38).map(Math.round),'conector',B(17,15.5,24).map(Math.round),'bicos',[832,tanque((866/E+215-440)/212,1)[1]-17])}
bocal160(poe,[X(566),Y(566,191.2),0],uni([-.05,1,0]));

traseira160({X,Y,E,p3,poe,par});
/* Resto da moto, com a frente e as laterais peça por peça no lugar das comuns. Quem tem dois lados termina em _d ou _e. */
pecas.push(...rolante({X,Y,p3,poe:solta,colo:-34,apoioGarupa:false,eixoBalanca:false}).filter(p=>!TROCA.test(p.id)&&!TROCA_LAT.test(p.id)&&!TROCA_ESC.test(p.id)&&!TROCA_TRAS.test(p.id)&&!TROCA_BAIXO.test(p.id)).map(p=>({...p,id:p.id.replace(/^(r_(?:haste|espelho_capa|espelho|pisca_\w+_f))(-?)1$/,(_,n,m)=>n+(m?'_e':'_d'))})),...[...frente160(),...laterais160(),...escape160(p3),...tras160(),...baixo160()].map(a=>solta(...a)));
await grava('bros160-2015',pecas,/^aba|^tampa_lateral|^bico|^tanque$/,true);
