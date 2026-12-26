// Honda Bros 160, carenagem de 2025 e 2026. Gera ../bros160-2025.js
// Tudo em mm: x para a frente a partir do eixo traseiro, y para cima, z para a direita. Medido cruzando as fotos oficiais de lado e de 3/4.
import {allen,curva,grade,placa,caixa,painel,campo,Malha,mix,suave} from './geo.mjs';
import {casco} from './casco.mjs';
import {nova,grava,tanque,calha,tronco} from './base.mjs';
import {G25 as G,fioAba25,avessoParalama25,aba25,banco25,bico25,centro25,cobertura25,costas25,led25,lente25,moldura25,paraBrisa25,paralama25,parede25,paredeBanco25,pretoFarol25,rabeta25,refletor25,tampaDianteira25,tampaMeio25,tampaTras25} from './plasticos160-2025.mjs';
import {rolante} from './resto.mjs';
import {escape2025} from './escape2025.mjs';
import {TROCA_ESC} from './escape160.mjs';
import {painelK1s} from './painel160.mjs';
import {laterais160,TROCA_LAT} from './laterais160.mjs';
import {bocal160} from './bocal160.mjs';
const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,p3=(u,v,z)=>[X(u),Y(u,v),z]; // foto da 2015, só para o que não é carenagem
const {pecas,poe,par,solta}=nova();
/* curva de alturas: [x, y] em mm vira [x, -y], porque as ferramentas contam v para baixo */
const alt=l=>curva(l.map(([x,y])=>[x,-y])),D=(u,v,z=0)=>[u,-v,z];

/* ---------- Tanque de aço, por dentro das coberturas ---------- */
const topoT=curva([[611,440],[625,425],[645,402],[660,378],[668,358],[673,340],[690,322],[710,305],[722,302],[760,306],[800,313],[830,326],[866,349]]);
const tq=tanque({de:611,ate:866,topo:topoT,baixo:curva([[611,442],[650,440],[700,427],[745,423],[795,436],[830,440],[866,415]]),larg:curva([[611,114],[640,121],[672,127],[700,132],[740,138],[785,138],[825,112],[866,62]]),
  perfil:[[0,0],[.02,.36],[.05,.56],[.12,.76],[.27,.9],[.33,.935],[.6,.985],[.8,1],[.9,.99],[1,.95]],P:G});
poe('tanque','preto',tq.move(p=>[mix(p[0],760,.06),p[1]-14,p[2]*mix(.86,.6,suave(850,1000,p[0]))]),46);
par('cobertura_tanque','tanque',cobertura25(),34);
poe('cobertura_central','fosco',centro25(),30);
bocal160(poe,[800,1036.5,0],[-.05,.99875,0]);

/* ---------- Plásticos do lado ---------- */
par('aba','pintura',aba25(),26);
pecas.push(solta('r_fio_aba','fio_luz',fioAba25(),70));
pecas.push(solta('r_parede_aba','preto',parede25()));
par('tampa_dianteira','fosco',tampaDianteira25(),30);
par('tampa_meio','fosco',tampaMeio25(),30);
{const c=new Malha();for(const s of [1,-1])c.junta(placa([[296,735],[340,738],[500,702],[530,650],[500,600],[395,628],[340,668]].map(p=>[...p,1]),Math.min(134*s,138*s),Math.max(134*s,138*s),{ch:0}));pecas.push(solta('r_fundo_tampa','preto_fosco',c))}
par('tampa_lateral','lateral',tampaTras25(),28);

/* ---------- Farol e a carenagem dele ---------- */
poe('bico','bico',bico25(),30);
poe('moldura','fosco',moldura25(),30);
poe('para_brisa','fume',paraBrisa25(),34);
poe('farol_lente','vidro',lente25(),60);
poe('farol_refletor','cromo',refletor25(),24);
poe('farol_preto','preto',pretoFarol25(),30);
poe('farol_lampada','lampada',led25());
poe('tras_farol','fosco',costas25(),30);
{const pf=new Malha();for(const s of [1,-1])pf.junta(allen([1051,1040,109*s],[0,0,s],5));poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
poe('paralama_dianteiro','pintura2',paralama25(),30);
pecas.push(solta('r_avesso_paralama','preto_fosco',avessoParalama25()));

/* ---------- Banco ---------- */
poe('banco','banco',banco25(),40);
pecas.push(solta('r_parede_banco','preto',paredeBanco25()));

/* ---------- Rabeta, borrachas e alças ---------- */
poe('rabeta','rabeta',rabeta25(),30);
{const yR=curva([[-322,1012],[-307,1015],[-200,1007],[-125,993],[-60,972]]),c=new Malha();for(const [a,b] of [[-284,-203],[-190,-116]])c.junta(grade((s,t)=>{const x=mix(a,b,s),bd=Math.min(s*1.4,(1-s)*1.4,t,1-t);return [x,yR(x)-3-t*3+5.5*suave(0,.1,bd),mix(20,57,t)]},22,18));par('coxim','borracha',c,50)}
{const zA=curva([[-262,92],[-200,122],[-100,155],[0,175],[90,186],[153,184],[200,174]]),yA=curva([[-262,973],[-190,957],[-110,946],[-5,918],[50,900],[110,858],[200,824]]);
 const a=painel({borda:[[-263,979,1],[-255,989],[-240,987],[-187,968],[-111,957],[-60,949],[-5,937],[48,926,1],[78,908],[115,867],[153,829],[178,820],[200,822,1],[187,829],[150,838],[115,850],[62,862],[51,868],[36,891,1],[-6,899],[-77,906],[-89,932,1],[-142,943],[-187,949],[-244,965]].map(([x,y,q])=>[x,-y,q]),
  P:(u,v)=>{const d=(-v-yA(u))/17,z=zA(u)-d*d*4,k=(1-z/3250)/(1-115/3250);return [678+(u-678)*k,647+(-v-647)*k,z]},h:8,dobra:5,mm:1,aba:42});
 for(const [x,y,z] of [[-215,962,76],[-105,940,98]])a.junta(caixa([x,y,z],[40,10,40],2.5));
 par('alca','alca',a)}

/* ---------- Lanterna larga e baixa, em trapézio, fechada numa moldura preta que a separa da rabeta ---------- */
const lw=curva([[0,60],[.18,68],[.36,71],[.7,64],[1,56]]),lant=(k,f=1)=>(s,t)=>{const a=mix(-1,1,t),w=lw(s)*f;return [mix(-289,-268,s)+27*Math.abs(a)**1.8+k,mix(950,902,s)+k*.3,a*w]};
poe('lanterna_lente','lente_lanterna',grade(lant(0,1.02),20,40),50);
{const lf=grade(lant(24),14,30);for(let i=0;i<5;i++){const s=.14+i*.18;lf.junta(grade((a,t)=>{const g=a*2*Math.PI,p=lant(11,.94)(s,t);return [p[0]+4*Math.cos(g),p[1]+2.4*Math.sin(g),p[2]]},8,24))}poe('lanterna_fundo','lanterna_acesa',lf,60)}
const K=(s,f)=>[s.split(' '),f],pts=o=>Object.fromEntries(o.split(';').map(x=>{const [n,...q]=x.trim().split(/[\s,]+/);return [n,q.map(Number)]}));
const ptr=casco({pontos:pts(`i0 -289,951,0;i1 -281,951,40;i2 -262,950,61;i3 -252,932,72;i4 -245,902,57;i5 -262,901,33;i6 -269,901,0;o0 -302,992,0;o1 -297,991,74;o2 -266,976,90;o3 -250,952,95;o4 -234,906,87;o5 -221,890,74;o6 -260,889,0;
   p1 -146,968,92;p2 -143,941,94;p3 -146,894,88;p4 -196,884,84`),
  faces:'o0 o1 i1 i0,o1 o2 i2 i1,o2 o3 i3 i2,o3 o4 i4 i3,o4 o5 i5 i4,o5 o6 i6 i5,o2 p1 p2 o3,o3 p2 p3 p4 o4,o4 p4 o5'.split(',').map(f=>f.split(' ')),vincos:[K('o2 o3 o4',2.2),K('o1 i1',1)],
  cantos:{i2:2.5,i3:2.5,i4:2.5,i1:.8,o1:1.8,o4:1.6,o5:1.6,p1:1.5,p3:1.5,p4:1.5},nivel:4,aba:5,espelha:true,fora:()=>[-1,-.2,.3]});
ptr.junta(calha(D,[-205,150],alt([[-215,887],[-100,868],[0,836],[80,780],[150,712]]),curva([[-205,72],[-50,84],[150,60]]),curva([[-205,14],[-100,28],[150,30]])));
/* pescoço e a chapa da placa, com quinas e recorte embaixo */
const chapaZ=(l,w,ch=4)=>placa(l.map(p=>[...p,1]),-1,1,{ch:0,passo:9}).move(p=>[p[0],p[1],p[2]*(typeof w==='function'?w(p[1]):w)]);
ptr.junta(placa([[-152,884],[-206,883],[-224,865],[-244,842],[-262,812],[-256,772],[-246,757],[-219,769],[-178,830],[-168,846]].map(p=>[...p,1]),-42,42,{ch:5}))
 .junta(chapaZ([[-286,762],[-219,770],[-240,738],[-262,722],[-352,606],[-390,574],[-394,566],[-386,563],[-398,570],[-372,632],[-318,722]],curva([[563,30],[600,40],[640,46],[700,60],[735,70],[770,70]])));
poe('paralama_traseiro','fosco',ptr,30);
poe('luz_placa','preto',placa([[-326,836],[-300,845],[-250,848],[-246,828],[-288,810],[-318,816]].map(p=>[...p,1]),-33,33,{ch:4}));
poe('refletor','lente_vermelha',tronco([-287,798,0],[-280,758,0],33,33,3.4,3.4));
poe('placa','placa_moto',tronco([-307,746,0],[-379,620,0],98,98,1.2,1.2));

const fora=p=>!/^r_(painel|visor_painel)$/.test(p.id)&&!TROCA_ESC.test(p.id)&&!TROCA_LAT.test(p.id);
pecas.push(...rolante({X,Y,p3,poe:solta,chaveFrente:20,sanfona:true,canela:'preto_brilho',espelho:'angular',apoioGarupa:false,escora:false,guidaoMat:'fundido_liso',tamPisca:1.32,piscas:[['f',[1089,1084],156,1],['t',[-189,928],144,-1]]}).filter(fora),...[...painelK1s({centro:[1030,1106],inclina:-.82}),...laterais160(),...escape2025(p3)].map(a=>solta(...a)));
await grava('bros160-2025',pecas,/^aba|^tampa_lateral|^cobertura_tanque|^paralama_dianteiro/,true);
