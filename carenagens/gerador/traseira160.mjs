// Banco, rabeta, alças, lanterna e para-lama traseiro da Bros 160. São os mesmos códigos Honda de 2015 a 2024.
import {soma,curva,campo,painel,grade,tubo,caixa,placa,chapa,circulo,contorno,torno,allen,Malha,mix} from './geo.mjs';
import {casco} from './casco.mjs';
import {calha,tronco} from './base.mjs';
import {rabeta160,coxim160,mRabeta160} from './lados-plastico160.mjs';
export function traseira160({X,Y,E,p3,poe,par,braco,lentePlana}){ // lentePlana: lanterna quase chata, fechada dentro da moldura preta (2022)
/* ---------- Banco ---------- */
const bt=curva([[153,207.4],[158,205.8],[164,204.6],[172,204.4],[200,207.5],[250,213.5],[285,219.2],[295,221.1],[300,223],[306,226.4],[318,233.2],[332,240],[360,250.6],[390,255.6],[420,257],[442,254],[462,245],[480,231.5],[490,223],[497,221]]);
const bb=curva([[153,220.6],[158,222],[172,226],[200,232],[235,245],[262,259],[300,276],[340,293],[370,307],[390,311],[412,309.5],[440,303.4],[443.5,300],[458,279],[474,254],[487,234],[497,222]]);
/* Largura de cada lado: embaixo ela encosta na borda da tampa lateral, na frente fecha até a largura do tanque */
const bw=curva([[153,50],[156,65],[161,80],[168,90],[182,96],[210,103],[240,112],[290,114.5],[330,115],[365,112],[395,109],[420,103],[445,96],[470,86],[485,77],[497,66]]);
/* Corte do banco, medido nas fotos da peça solta e de cima: tampo quase chato, quina e flanco. Atrás a quina é viva; do degrau para a frente ela se arredonda e desce. `e` = quanto entra em toda a volta (para a espuma) */
const U=x=>x/E+215;
const quina=curva([[153,13],[240,13],[290,13.4],[306,14.5],[320,20],[336,29],[360,46],[380,54],[430,50],[470,38],[497,24]]),ombro=curva([[153,.86],[240,.86],[290,.85],[315,.88],[340,.87],[370,.8],[420,.74],[470,.76],[497,.8]]),cai=curva([[153,3],[240,4],[285,5],[300,9],[318,20],[338,31],[360,31],[390,22],[430,13],[480,5],[497,3]]);
/* embaixo da ponta da frente fica o rabicho do tanque: a base assenta por cima dele */
const rabo=curva([[440,296],[455,283],[466,269],[480,243],[493,221]]),yb=u=>p3(u,Math.max(bb(u),bt(u)+2),0)[1],yt=u=>p3(u,bt(u),0)[1];
/* A base por dentro, em mm: `alto` = altura do meio, por cima da caixa do filtro; `trilho` = altura dos lados, por cima dos tubos do quadro e do chicote */
const alto0=curva([[-128,916],[-72,912],[-24,897],[50,873],[120,850],[170,828],[220,808],[270,798],[320,795],[508,792]]),trilho=curva([[-128,904],[-72,902],[-20,887],[50,850],[120,829],[170,804],[220,786],[270,768],[320,751],[370,739],[420,731],[470,731],[505,745],[520,762],[545,790]]);
const alto=u=>{const x=X(u),a=u<440?alto0(x):Math.max(792,p3(u,rabo(u),0)[1]+5);return Math.min(a,yt(u)-11)};
const base=(u,z)=>{const k=Math.min(1,bw(u)/112),b=Math.abs(z)/k,L=(bw(u)-4)/k,x=X(u),A=alto(u),T=Math.min(A,Math.max(trilho(x),yb(u)+2)),B=Math.min(T,yb(u)+1.5);return b<68?A:b<73?mix(A,T,(b-68)/5):b<97?T:mix(T,B,Math.min(1,(b-97)/Math.max(3,Math.min(6,L-97))))};
const corte=(u,e,topoE)=>{const y0=yt(u)-topoE,H=Math.max(4,y0-yb(u)),w=bw(u)-e,r=Math.min(quina(u),H*.55,w*.4),P1=[w*ombro(u),-Math.min(cai(u),H*.4)],P2=[w,-H*.72],L1=P1[0],L2=Math.hypot(P2[0]-P1[0],P2[1]-P1[1]),d2=[(P2[0]-P1[0])/L2,(P2[1]-P1[1])/L2],r2=Math.min(r,L2*.7),a=[P1[0]-r,P1[1]*(1-r/L1)],c=[P1[0]+d2[0]*r2,P1[1]+d2[1]*r2];
  return b=>{let z,y;if(b<.36){const k=b/.36;z=a[0]*k;y=a[1]*k*k}else if(b<.66){const k=(b-.36)/.3,m=1-k;z=m*m*a[0]+2*m*k*P1[0]+k*k*c[0];y=m*m*a[1]+2*m*k*P1[1]+k*k*c[1]}
    else if(b<.9){const k=(b-.66)/.24;z=mix(c[0],P2[0],k)+Math.sin(k*Math.PI)*1.6;y=mix(c[1],P2[1],k)}else{const k=(b-.9)/.1;z=w-2.2*k*k;y=mix(P2[1],-H,k)}return [z,y0+y]}};
const S=(u,q,e=0,topoE=0)=>{const [z,y]=corte(u,e,topoE)(Math.abs(q));return [X(u),y,Math.sign(q)*z]};
/* capa: tampo e flancos; atrás desce arredondada; na frente termina num rebordo grosso por cima do tanque; embaixo dobra para dentro e é grampeada na base */
{const m=new Malha().junta(grade((s,t)=>S(mix(153,497,s),mix(-1,1,t)),150,76)),tras=(k,t)=>{const p=S(153,mix(-1,1,t)),g=k*Math.PI/2;return [p[0]-9*Math.sin(g),mix(p[1],yb(153),1-Math.cos(g)),p[2]*(1-.04*(1-Math.cos(g)))]};
  m.junta(grade((k,t)=>tras(1-k,t),10,76));
  for(const s of [1,-1])m.junta(grade((a,k)=>{const u=mix(160,444,a),p=S(u,s),z=Math.abs(p[2])-15*(s>0?1-k:k);return [p[0],p[1]-.6+(s>0?1-k:k)*1.2,s*z]},90,3));
  const beira=[...Array.from({length:22},(_,i)=>S(mix(441,497,i/21),1)),...Array.from({length:31},(_,i)=>S(497,mix(.97,-.97,i/30))),...Array.from({length:22},(_,i)=>S(mix(497,441,i/21),-1))].map(p=>[p[0]+.8,p[1]-1.6,p[2]*.985]);
  m.junta(tubo(beira,4.6,{lados:12,passo:4}));
  /* a beirada vira para dentro e some em cima da base */
  m.junta(grade((k,t)=>{const p=S(497,mix(-1,1,t));return [p[0]-10*k,p[1]-5-5*k,p[2]*(.96-.06*k)]},2,76));
  poe('banco','banco_grao',m,48)}
/* espuma: 4 mm por dentro da capa, até a base */
{const E=(s,t)=>{const u=mix(166,490,s),p=S(u,mix(-1,1,t),4,3.4);return [p[0],Math.max(p[1],base(u,p[2])+1.2),p[2]]},m=new Malha().junta(grade(E,110,60));
  for(const s of [0,1])m.junta(grade((k,t)=>{const p=E(s,t),u=s?490:166;return [p[0],mix(p[1],Math.min(p[1],base(u,p[2])+1),s?k:1-k),p[2]]},2,60));poe('r_espuma_banco','espuma',m,60)}
/* base de plástico: tampo por cima da caixa do filtro, degrau para os lados, nervuras, duas orelhas com parafuso, encaixes da frente e lingueta de trás. Formas vistas nas fotos da peça original por baixo */
{const W=u=>bw(u)-4,chao=(h,a=164,b=490)=>(s,t)=>{const u=mix(a,b,s),z=mix(-1,1,t)*W(u);return [X(u),base(u,z)+h,z]},m=new Malha().junta(grade(chao(1),130,90)).junta(grade((s,t)=>chao(-1.4)(s,1-t),130,90));
  for(const t of [0,1])m.junta(grade((s,k)=>{const p=chao(0)(s,t);return [p[0],p[1]+mix(-1.4,1,t?1-k:k),p[2]]},130,1));for(const s of [0,1])m.junta(grade((t,k)=>{const p=chao(0)(s,t);return [p[0],p[1]+mix(-1.4,1,s?k:1-k),p[2]]},90,1));
  /* nervuras: `ao longo` e atravessadas */
  const nerv=(x0,z0,x1,z1,h)=>m.junta(tubo(Array.from({length:9},(_,i)=>{const x=mix(x0,x1,i/8),z=mix(z0,z1,i/8);return [x,base(U(x),z)-h/2,z]}),h*.6,{lados:4,passo:60}));
  for(const z of [-48,-24,0,24,48])nerv(300,z,494,z,3.4);for(let i=0;i<8;i++)nerv(306+i*26,-60,306+i*26,60,3.4);
  for(const z of [-40,-22,22,40])nerv(-60,z*.8,190,z,7);for(let i=0;i<5;i++)nerv(40+i*18,-34,40+i*18,34,7);
  for(const s of [1,-1]){for(let i=0;i<7;i++)nerv(196+i*22,72*s,196+i*22,93*s,6);for(let i=0;i<4;i++)nerv(360+i*30,72*s,360+i*30,93*s,5);
    /* orelha do parafuso */
    m.junta(chapa(contorno([[238,772],[286,772],[281,744],[272,729],[262,725],[252,729],[243,744]],3),[circulo(262,738,4.2,20)],s>0?98:-102,s>0?102:-98));
    /* encaixe de borracha da frente e o apoio dele */
    const x=490,y=base(U(x),38);m.junta(torno([x,y+1,38*s],[0,-1,0],[[4.5,0],[11,0],[11,9],[4.5,9]],28))}
  m.junta(placa([[-106,917],[-117,917],[-124,897],[-146,895],[-146,889],[-120,889],[-106,906]],-12,12,{ch:1}));
  poe('r_base_banco','preto_fosco',m,40);
  poe('r_borrachas_banco','borracha',[430,288,6].flatMap(x=>[1,-1].map(s=>{const l=x===430?46:x===288?36:40,y=base(U(x),84),h=9,c=chapa(contorno([[-l/2,-9,1],[l/2,-9,1],[l/2,9,1],[-l/2,9,1]],3),[-1,0,1].map(k=>circulo(k*l*.3,0,3.4,18)),0,h);const dy=(base(U(x+10),84)-base(U(x-10),84))/20;return c.move(p=>[x+p[0],y-1.2-h+p[2]+dy*p[0],s*(84+p[1])])})).reduce((a,b)=>a.junta(b),new Malha()),40);
  poe('r_grampos_banco','aco_escuro',[1,-1].flatMap(s=>Array.from({length:24},(_,i)=>{const u=mix(176,436,i/23),p=S(u,1);return caixa([p[0],p[1]-.2,s*(p[2]-13)],[9,1,1.4],.3)})).reduce((a,b)=>a.junta(b),new Malha()),40);
  poe('r_paraf_banco','zinco',[1,-1].map(s=>allen([262,738,102.5*s],[0,0,s],6)).reduce((a,b)=>a.junta(b),new Malha()),36)}

/* ---------- Rabeta ---------- */
poe('rabeta','rabeta',rabeta160(p3,braco,lentePlana),40);if(lentePlana)poe('rabeta_m','rabeta_fosca',mRabeta160(p3),30);
par('coxim','borracha',coxim160(p3),50);

/* ---------- Alça traseira ---------- */
const zAl=campo([[90,204,92],[120,205,112],[152,212,128],[200,226,135],[240,242,133],[270,261,126],[297,275,117],[237,262,124]]);
const abre=z=>z>95?95+(z-95)*1.3:z;const alca=painel({borda:[[84,202,1],[92,199.6],[112,200],[140,205],[165,210.5],[200,219],[232,233],[250,245],[272,260],[297,274.5,1],[284,277.5],[262,271],[243,260,1],[239,265,1],[235.5,264,1],[236,255],[230,247.5],[208,237],[180,226.5],[152,217],[122,210],[98,209.5]],P:(u,v)=>{const c=curva([[84,205],[140,211],[200,227],[250,253],[297,276]])(u),d=(v-c)/9;return p3(u,v,abre(zAl(u,v))-d*d*3)},h:4,dobra:3.4,aba:20});
const alt=new Malha().junta(alca);
for(const [a,b] of [[95,118],[150,172]])alt.junta(caixa([X((a+b)/2),Y((a+b)/2,mix(208,216,(a-95)/55)),104-(a<100?18:10)],[(b-a)*E,9,34],2));
par('alca','alca',alt);

/* ---------- Lanterna: lente em hexágono mais largo que alto, barras deitadas e moldura preta em toda a volta ---------- */
const la=v=>v<232.5?mix(36,57,(v-219)/13.5):v<246.5?mix(57,43,(v-232.5)/14):mix(43,2,Math.min(1,(v-246.5)/5.2)),lc=v=>84.2+(v-213.2)*1.092,le=v=>lentePlana?lc(v)+mix(1,5,Math.min(1,(v-219)/13.5)):v<232.5?mix(93,125,(v-219)/13.5):126;
/* ponto da lente: v da foto, z e quanto entra para dentro da moto */
const pl=(v,z,k)=>{const w=la(Math.min(246,v)),q=Math.min(1.12,Math.abs(z)/w),p=p3(mix(lc(v),Math.max(lc(v),le(v)),Math.min(1.1,q**1.7)),v,z);return [p[0]+k*.74,p[1]+k*.67,p[2]]};
poe('lanterna_lente','lente_lanterna',grade((s,t)=>{const v=mix(218,251.8,s);return pl(v,mix(-1,1,t)*(la(v)*1.03+1),3)},44,40),50);
const lf=new Malha().junta(grade((s,t)=>{const v=mix(218,251.8,s);return pl(v,mix(-1,1,t)*(la(v)*1.03+1),17)},20,24));
for(let i=0;i<8;i++){const v=222+i*3.45,w=la(v)-3;lf.junta(tubo(Array.from({length:13},(_,k)=>pl(v,mix(-w,w,k/12),10)),2.5,{lados:8,passo:9}))}
poe('lanterna_fundo','lanterna_acesa',lf,60);
/* para-lama traseiro: moldura da lanterna, laterais pretas, calha e suporte da placa */
const ptr=new Malha();
ptr.junta(casco({nivel:4,aba:5,espelha:true,fora:()=>[-1,-.3,0],pontos:Object.fromEntries(Object.entries({i0:[90.5,218.8,0],i1:[93,219,36],i2:[125,232.5,57.5],i3:[126,246.5,43.5],i4:[126.5,251.7,0],o0:[69.5,197.8,0],o1:[79,199.6,56],o2:[99,210.6,78],o3:[126,211,89],g2:[104.5,215.5,78],g3:[125.5,229.5,84],g4:[128,250,75],g5:[130,257,0],p1:[152,218,93],p2:[153,233,92],p3:[150,255,82],p4:[190,254,92],p5:[215,270,92],p6:[196,268,85],p7:[168,258,84],...(lentePlana?{i1:[91.5,219,36],i2:[110.3,232.5,57.5],i3:[125.6,246.5,43.5],g3:[106.5,229.5,84],g4:[124,250.5,75]}:{})}).map(([k,q])=>[k,p3(...q)])),
  faces:'o0 o1 i1 i0,o1 o2 g2 i1,i1 g2 g3 i2,i2 g3 g4 i3,i3 g4 g5 i4,o2 o3 g3 g2,o3 p1 p2 g3,g3 p2 p3 g4,p2 p4 p7 p3,p4 p5 p6 p7'.split(',').map(f=>f.split(' ')),vincos:[[['g2','g3','g4'],2],[['o1','i1'],1]],cantos:{i1:3,i2:3,i3:3,i4:3,o1:1.5,p1:1.5,p5:2,p3:1}}));
ptr.junta(calha(p3,[126,330],curva([[126,252],[165,248],[215,262],[270,295],[330,345]]),curva([[126,46],[165,78],[215,84],[270,72],[330,60]]),curva([[126,5],[165,12],[215,16],[330,14]])));
const chapaZ=(l,w,ch=4)=>placa(l.map(([u,v])=>{const q=p3(u,v,0);return [q[0],q[1],1]}),-w,w,{ch});
ptr.junta(chapaZ([[97,263.2],[124,261.5],[136,254],[158,256],[139,286],[119,303],[100,303],[101.5,277],[97,276.5]],43)).junta(chapaZ([[88.5,304.5],[119,302],[108,318],[62,381],[53,379]],47,5)).junta(chapaZ([[81.5,263.6],[99,262.6],[99,276.2],[82.5,275]],25,3));
poe('paralama_traseiro','fosco',ptr,34);
poe('luz_placa','cristal',new Malha().junta(caixa(p3(88.5,275.4,0),[17,4,38],1.5)));
poe('refletor','lente_vermelha',new Malha().junta(caixa(p3(99.5,290,0),[5,30,66],2)));
poe('placa','placa_moto',new Malha().junta(tronco(p3(86,307.5,0),p3(50.5,374,0),92,92,1.2,1.2)));
/* Tampa de manutenção da lanterna, pintada, por baixo da rabeta: a foto de trás de 2018 mostra a pintura, que só se vê de baixo. Acompanha a calha do para-lama 6 mm mais baixa e fica escondida de lado, por dentro das laterais pretas */
poe('tampa_lanterna','rabeta',new Malha().junta(calha(p3,[170,213],curva([[170,251.8],[190,257],[213,264.2]]),curva([[170,72],[200,75],[213,72]]),curva([[170,3],[213,4.5]]),4)));
/* dois calços pretos encostam a tampa no para-lama */
poe('r_calco_lanterna','preto_fosco',new Malha().junta(...[[179,254],[205,261.7]].map(([u,v])=>caixa(soma(p3(u,v,0),[0,4,0]),[16,10,12],1.5))));
}
