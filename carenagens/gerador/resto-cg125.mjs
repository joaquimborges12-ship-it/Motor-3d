// O que não é carenagem na CG 125 Fan de 2008: rodas raiadas, tambores, garfo, guidão, farol, painel, quadro, motor, escapamento e banco. Nada daqui se toca na tela.
// Medidas em mm, do cruzamento das fotos (foto125.mjs). Estimados: o que fica atrás do motor, a espessura das chapas e o fundo das peças fechadas.
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq,naChapa} from './plasticos-titan160.mjs';
import {pneu} from './resto-pop.mjs';
import {freiosTambor} from './plasticos-start160.mjs';
import {motor} from './motor.mjs';
import {naFoto} from './foto125.mjs';
export const EIXO_T=[0,305,0],EIXO_D=[1297,293,0];
const Zd=[0,0,1],TAU=2*Math.PI,LD=[1,-1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const nome=s=>s>0?'_d':'_e',foto=(k,l,z)=>l.map(p=>{const q=naFoto(k,p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});
/* garfo: passa pelo eixo da frente; coluna: linha paralela, 49 mm atrás. Inclinação de 26,3 graus */
const INC=26.3*Math.PI/180,eg=[-Math.sin(INC),Math.cos(INC),0],ng=[Math.cos(INC),Math.sin(INC),0],G=(y,z,o=0)=>[1297-(y-293)*Math.tan(INC)+ng[0]*o,y+ng[1]*o,z],ZG=92;
/* painel: plano inclinado de 45 graus; z para a direita, b para cima, h para fora */
const R2=Math.SQRT1_2,OP=[1043,1011],NP=[-R2,R2,0],PP=(z,b,h=0)=>[OP[0]+(b-h)*R2,OP[1]+(b+h)*R2,z];

/* base da haste do espelho, em cima do suporte do manete */
const P0=s=>[893,1032,226*s];

export function resto125({poe}){
  const out=[],add=(id,mat,m,a)=>out.push(poe('r_'+id,mat,m,a));
  /* ---------- Rodas: 2.75-18 na frente e 90/90-18 atrás, com tambor de 130 mm ---------- */
  pneu(add,'diant',EIXO_D,299,36,238,50);pneu(add,'tras',EIXO_T,311,46,239,40);
  freiosTambor((id,mat,m,a)=>{if(id==='cabo_freio')return;const d=/diant|guia_cabo/.test(id)?[EIXO_D[0]-1315,EIXO_D[1]-306]:[0,2];add(id,mat,m.move(p=>[p[0]+d[0],p[1]+d[1],p[2]]),a)});
  add('eixo_diant','zinco',cil([1297,293,-112],[1297,293,112],7,14));

  /* ---------- Garfo: tubo cromado, guarda-pó curto e canela prateada com as orelhas do para-lama ---------- */
  for(const s of LD){const n=nome(s),z=ZG*s,r=curva([[0,20],[.05,21],[.2,18.5],[.8,19.5],[.93,22],[1,22]]);
    add('bengala'+n,'cromo',J(cil(G(560,z),G(884,z),13.6,36),torno(G(884,z),eg,[[13.6,0],[12,2],[8,2],[8,0],[0,0]],24)),40);
    add('canela'+n,'canela',J(tubo(Array.from({length:28},(_,k)=>G(mix(276,562,k/27),z)),r,{lados:36,passo:99}),cil([1297,293,z-16*s],[1297,293,z+17*s],20,32),
      ...[[1213,518],[1229,462]].map(([x,y])=>cil([x,y,z-12*s],[x,y,z+8*s],10,18)),placa(contorno([[1196,532],[1218,530],[1240,462],[1222,452]],4),z-6,z+6,{passo:9,ch:2})),36);
    add('guarda_po'+n,'borracha',torno(G(556,z),eg,[[23,-6],[24,0],[24,10],[21,16],[18,22],[14.5,24]],36),36);
    add('paraf_garfo'+n,'zinco',J(...[[1213,518],[1229,462]].map(([x,y])=>parafuso([x,y,z+8*s],[0,0,s],6,5)),parafuso([1297,293,z+16*s],[0,0,s],10,9)),34)}
  const mesa=(y,e,d)=>placa(contorno([[-116,-14],[-114,16],[-94,24],[-70,14],[-30,-14],[0,-20],[30,-14],[70,14],[94,24],[114,16],[116,-14],[96,-24],[70,-26],[34,-66],[0,-74],[-34,-66],[-70,-26],[-96,-24]],5),-e/2,e/2,{passo:8,ch:3}).move(p=>{const q=G(y,0,p[1]);return [q[0]+eg[0]*p[2],q[1]+eg[1]*p[2],p[0]]});
  add('mesa_cima','preto',mesa(864,20),36);add('mesa_baixo','preto',J(mesa(704,28),...LD.map(s=>cil(G(688,ZG*s),G(722,ZG*s),21,28))),36);
  add('coluna','preto_brilho',J(cil(G(712,0,-49),G(852,0,-49),29,36),torno(G(846,0,-49),eg,[[29,0],[31,2],[31,10],[26,12]],36)),40);
  add('porca_coluna','cromado',torno(G(868,0,-49),eg,[[21,0],[21,3],[17,5],[16,16],[13,18],[0,18]],32),30);
  add('paraf_mesa','zinco',J(...LD.map(s=>parafuso(G(884,ZG*s),eg,9,6))),34);

  /* ---------- Guidão cromado alto, preso em duas abraçadeiras ---------- */
  const barra=[[990,906,0],[990,906,74],[989,909,92],[981,932,112],[962,980,136],[949,1004,155],[932,1016,176],[900,1020,210],[868,1015,240],[843,1007,272],[787,989,358]];
  add('guidao','cromado',tubo([...barra.slice(1).reverse().map(p=>[p[0],p[1],-p[2]]),...barra],11,{lados:24,passo:7}));
  add('fixa_guidao','preto_brilho',J(...LD.map(s=>J(placa(contorno([[-18,-14],[18,-14],[20,0],[18,13],[8,18],[-8,18],[-18,13],[-20,0]],5),42*s-12,42*s+12,{ch:3}).move(p=>{const c=Math.cos(INC),q=Math.sin(INC);return [990+p[0]*c-p[1]*q,906+p[0]*q+p[1]*c,p[2]]}),cil(G(868,42*s,-22),[990,906,42*s],15,24)))),36);
  add('paraf_guidao','zinco',J(...LD.flatMap(s=>[-12,12].map(o=>parafuso([990+o*ng[0]+eg[0]*17,906+o*ng[1]+eg[1]*17,42*s],eg,5,6)))));
  /* manoplas, punhos com os botões e manetes pretos dos dois lados (a Fan 2008 tem freio a tambor: sem reservatório) */
  for(const s of LD){const n=nome(s),a=[838,1005.4,280*s],b=[787,989,358*s],d=uni(sub(b,a)),L=Math.hypot(...sub(b,a)),y=uni(cruz(cruz(d,[0,1,0]),d)),x=uni(cruz(y,d)).map(v=>v*(s>0?1:-1)),fx=x[0]>0?x:x.map(v=>-v),
      P=(k,f,h)=>soma(soma(soma(a,d,k),fx,f),y,h),pf=[[11,-8],[20,-8],[21,-5],[21,-1],[16.6,2]];
    for(let i=0;i<13;i++){const k=5+i*(L-16)/13,e=(L-16)/13;pf.push([16.6,k],[17.2,k+1],[17.2,k+e-2],[15.8,k+e-1.2],[15.8,k+e-.2])}pf.push([17,L-10],[19.5,L-7],[19.5,L-1],[17,L+2],[0,L+3]);
    add('manopla'+n,'borracha',torno(a,d,pf,36),36);
    /* caixa dos botões em duas metades */
    add('punho'+n,'preto',J(placa(contorno([[-20,-22],[20,-22],[24,-6],[22,14],[8,21],[-12,20],[-22,8]],5),-46,-9,{passo:8,ch:4}).move(p=>P(p[2],p[0],p[1])),placa(contorno([[-14,-34],[12,-34],[16,-18],[-18,-18]],4),-40,-14,{passo:8,ch:3}).move(p=>P(p[2],p[0],p[1]))),36);
    if(s<0)add('botoes'+n,'preto_fosco',J(...[[12,18],[-1,20],[-14,14]].map(([h,w])=>caixa([0,0,0],[8,7,w],2).move(p=>P(-27+p[2],-23+p[0],h+p[1])))),40);
    /* suporte do manete e a lâmina, que acaba em bola */
    add('suporte_manete'+n,'preto',J(torno(P(-74,0,0),d,[[11,0],[18,0],[19,2],[19,20],[18,22],[11,22]],32),placa(contorno([[8,-10],[34,-12],[46,-4],[44,8],[28,13],[8,12]],4),-72,-46,{passo:8,ch:3}).move(p=>P(p[2],p[0],p[1])),torno(P(-62,0,14),y,[[12,0],[12,12],[9,15]],20)),36);
    add('manete'+n,'preto',J(tubo([P(-58,34,-2),P(-44,46,-3),P(-20,54,-4),P(20,52,-6),P(58,44,-8),P(82,42,-9)],q=>mix(6.6,5,q),{lados:14,passo:5}),torno(P(76,42.5,-9),d,[[0,0],[6,1],[8.4,5],[8.4,9],[6,13],[0,14]],20),cil(P(-58,34,-12),P(-58,34,10),7,18)),46)}

  /* ---------- Espelhos: haste preta dobrada e carcaça em trapézio de cantos redondos, virada para dentro ---------- */
  for(const s of LD){const n=nome(s),V=16*Math.PI/180,O=[868,1176,366],q=[[2,32],[14,42],[70,46],[122,36],[136,20],[133,-22],[118,-34],[20,-40],[4,-34],[-4,-14],[-6,8]],liso=contorno(q,4),N=liso.length,mc=[66,2];
    /* w ao longo do espelho, h para cima, f para trás (para o piloto) */
    const E=(w,h,f)=>[O[0]-w*Math.sin(V)-f*Math.cos(V)-h*-.08,O[1]+h,(O[2]+w*Math.cos(V)-f*Math.sin(V))*s];
    const p0=P0(s);
    add('haste_espelho'+n,'preto_brilho',J(tubo([[p0[0],p0[1]+14,p0[2]],[p0[0]-1,p0[1]+46,p0[2]+2*s],[890,1102,250*s],[882,1134,288*s],[874,1160,334*s],[868,1172,360*s],E(16,-4,-10)],5,{lados:14,passo:6}),torno(p0,[0,1,0],[[10,-4],[12,-2],[12,12],[9,15],[8,30],[6,34]],20)),40);
    add('espelho_capa'+n,'preto',J(grade((u,v)=>{const p=liso[Math.round(v*N)%N],k=u<.14?0:(u-.14)/.86,h=u<.14?u/.14*9:9+16*Math.sin(k*Math.PI/2)**.8,e=1-Math.cos(k*Math.PI/2);return E(mix(p[0],mc[0],e),mix(p[1],mc[1],e),-h)},16,N),grade((u,v)=>{const p=liso[Math.round(v*N)%N],k=mix(1,.95,u);return E(mc[0]+(p[0]-mc[0])*k,mc[1]+(p[1]-mc[1])*k,u>.6?1.6:0)},3,N)),50);
    add('espelho'+n,'espelho',grade((u,v)=>{const p=liso[Math.round(v*N)%N],k=.955*u;return E(mc[0]+(p[0]-mc[0])*k,mc[1]+(p[1]-mc[1])*k,1.4)},1,N))}

  /* ---------- Farol redondo: concha preta, aro preto, lente lisa e espelho de facetas ---------- */
  {const o=[1157,867,0],x=[1,0,0];
   add('farol_concha','preto',torno(o,x,[[84,-4],[85,-12],[84,-30],[80,-48],[71,-68],[56,-84],[34,-94],[0,-97]],72),40);
   add('farol_aro','preto_brilho',torno(o,x,[[82,-10],[89,-10],[91,-4],[91,4],[89,9],[85,12],[82,11],[80.5,6]],96),40);
   add('farol_lente','vidro',grade((s,t)=>{const r=82*s,g=t*TAU;return [1168+16*(1-s*s),866+r*Math.sin(g),r*Math.cos(g)]},14,96),60);
   /* espelho: caneluras em pé, com duas faixas deitadas, como na peça solta */
   /* refletor de facetas em pé: em cima, no meio e embaixo as tiras têm larguras e inclinações diferentes, como no farol de cristal */
   {const m=[],fundo=(y,z)=>1111+50*(y*y+z*z)/6561,tira=(z0,z1,y0,y1,k)=>{const zc=(z0+z1)/2,lim=z=>Math.sqrt(Math.max(0,81*81-z*z));m.push(grade((s,t)=>{const z=mix(z0,z1,t),Y=lim(z),y=mix(Math.max(-Y,Math.min(Y,y0)),Math.max(-Y,Math.min(Y,y1)),s),u=t*2-1,b=Math.min(1,(1-Math.hypot(y,z)/81.5)*9);return [fundo(y,z)+(2.6*(1-u*u)+k*u)*Math.max(0,b),866+y,z]},16,6))};
    const faixa=(y0,y1,n,dz)=>{for(let i=0;i<n;i++){const a=t=>{const q=-80.8+161.6*t;return q};const z0=a(i/n),z1=a((i+1)/n);tira(z0,z1,y0,y1,dz*(((i*7)%5)-2)*.9)}};
    faixa(30,81,17,1);faixa(18,30,13,-.7);faixa(-16,18,21,.8);faixa(-81,-16,19,-1);add('farol_refletor','polido',J(...m),14)}
   add('farol_lampada','cromado',torno([1117,867,0],x,[[17,-6],[17,18],[15,24],[8,26],[0,26]],36),40);
   add('farol_paraf','inox',J(...LD.map(s=>parafuso([1101,867,97*s],[0,0,s],8,6))),34);
   /* aranha: orelha de chapa que sai do garfo de cada lado e o arame de cima */
   for(const s of LD)add('suporte_farol'+nome(s),'preto_brilho',J(placa(contorno([[1112,888],[1116,866],[1108,846],[1064,838],[1018,826],[1000,860],[1020,884],[1070,894]],5),s*92-2,s*92+2,{ch:1}),tubo([[1060,890,91*s],[1072,930,70*s],[1080,962,40*s],[1082,966,0]],4.5,{lados:10}),tubo([[1030,834,90*s],[1072,770,74*s],[1094,712,60*s]],5,{lados:10})),34);
   }
  /* ---------- Piscas: haste curta, corpo preto e lente âmbar ---------- */
  const pisca=(id,c,s,frente)=>{const d=uni([frente*.93,0,.36*s]),e=uni(cruz([0,1,0],d)),F=(k,g,r)=>{const w=[.5,.98,1,.86,.4],a=39*r*Math.cos(g),b=20.5*r*Math.sin(g);return soma(soma(soma(c,d,k),e,a),[0,1,0],b)};
    const sq=g=>1/(Math.abs(Math.cos(g))**3.2+Math.abs(Math.sin(g))**3.2)**(1/3.2);
    add('pisca_corpo_'+id,'preto',grade((u,t)=>{const g=t*TAU,k=[[-34,0],[-34,.34],[-30,.55],[-18,.82],[-4,.97],[4,1],[4,.95]][Math.round(u*6)];return F(k[0],g,k[1]*sq(g))},6,48),40);
    add('pisca_lente_'+id,'lente_ambar',grade((u,t)=>{const g=t*TAU,k=[[3,.95],[10,.95],[17,.88],[22,.7],[24.5,.4],[25,0]][Math.round(u*5)];return F(k[0],g,k[1]*sq(g))},5,48),50);
    add('pisca_refletor_'+id,'refletor_pisca',grade((u,t)=>{const g=t*TAU;return F(-14+16*u,g,u*.92*sq(g))},4,48),50);add('pisca_lampada_'+id,'bulbo',torno(soma(c,d,-8),d,[[5,0],[8,8],[7,15],[0,19]],20),40)};
  for(const s of LD){const c=[1093,848,194*s];pisca('diant'+nome(s),c,s,1);add('pisca_haste_diant'+nome(s),'preto',J(tubo([[1066,852,92*s],[1064,848,140*s],[1062,846,178*s]],q=>mix(11,14,q),{lados:20,passo:6}),torno([1066,852,94*s],Zd.map(v=>v*s),[[17,0],[17,6],[12,8]],24)),40);
    const t=[-240,694,172*s];pisca('tras'+nome(s),t,s,-1);add('pisca_haste_tras'+nome(s),'preto',placa(contorno([[30,-9],[100,-8],[152,-11],[152,9],[100,9],[30,11]],4),-7,7,{passo:8,ch:3}).move(([z,y,x])=>[-186-z*.19+x,700-z*.03+y,z*s]),40)}

  /* ---------- Painel: dois relógios redondos numa chapa só, com a chave no meio ---------- */
  {const Z=65,fora=contorno([[-34,32],[34,32],[78,30],[98,4],[94,-34],[86,-58],[76,-82],[27,-86],[14,-97],[0,-99],[-14,-97],[-27,-86],[-76,-82],[-86,-58],[-94,-34],[-98,4],[-78,30]],4);
   add('painel_chapa','preto',J(chapa(fora,[circulo(0,-70,17.5,40),circulo(Z,0,50,64),circulo(-Z,0,50,64)],-3,0).move(q=>PP(...q)),grade((s,t)=>{const n=fora.length,p=fora[Math.round(t*n)%n];return PP(p[0],p[1],-14*s)},2,fora.length)),30);
   for(const s of LD){const c=(b,h)=>PP(s*Z,b,h),n=nome(s);
    add('painel_copo'+n,'preto',torno(c(0,0),NP,[[59.5,4],[59.5,-6],[57,-28],[53,-50],[48,-55],[36,-56],[35,-64],[0,-64]],72),40);
    add('painel_aro'+n,'preto',torno(c(0,0),NP,[[50,-3],[50.4,4],[52,9],[54,10.6],[57.4,10.6],[59.6,8],[60,2]],96),40);
    const m=new Malha(),k=m.ponto(c(0,-1),[0,0]),A=[.3,.6,.8,.92,1],q=64;for(const a of A)for(let i=0;i<q;i++){const g=i/q*TAU,z=51*a*Math.cos(g),b=51*a*Math.sin(g);m.ponto(PP(s*Z+z,b,-1),[z,-b])}
    for(let i=0;i<q;i++){const e=(i+1)%q;m.t.push([k,k+1+i,k+1+e]);for(let r=1;r<A.length;r++){const a=k+1+(r-1)*q,b=a+q;m.t.push([a+i,b+i,b+e],[a+i,b+e,a+e])}}
    add('mostrador'+n,'preto',m,30);
    add('painel_vidro'+n,'vidro',grade((u,t)=>PP(s*Z+50.5*u*Math.cos(t*TAU),50.5*u*Math.sin(t*TAU),4+3*(1-u*u)),4,64),60)}
   const g=200*Math.PI/180,d=[Math.cos(g),Math.sin(g)],p=(k,w,h)=>PP(-Z+d[0]*k-d[1]*w,d[1]*k+d[0]*w,h);add('ponteiro','ponteiro_vivo',grade((s,t)=>p(mix(-10,41,s),mix(-1,1,t)*mix(3.2,1.5,s),1.8),6,2),40);add('ponteiro_cubo','preto',torno(PP(-Z,0,-1),NP,[[6,0],[6,3],[5,4],[0,4]],28),34);
   add('painel_paraf','inox',J(...LD.map(s=>parafuso(PP(88*s,-20,-8),[0,0,s],4,4))),34);
   /* chave de contato */
   const o=PP(0,-70,0);add('chave_copo','preto',torno(o,NP,[[17,-22],[17,3],[15.5,5],[13.5,5],[13,1.5],[0,1.5]],44),32);add('chave_miolo','zinco',torno(o,NP,[[12,1],[12,5],[10.5,6.4],[0,6.4]],36),32);add('chave_corte','furo',placa([[-1.3,-6],[1.3,-6],[1.3,6],[-1.3,6]],6.3,6.8,{passo:9,ch:.05}).move(q=>PP(q[0],-70+q[1],q[2])),30);
   add('suporte_painel','preto_brilho',J(...LD.map(s=>tubo([PP(44*s,-52,-14),[1040,930,46*s],[1036,884,52*s],G(872,56*s,-4)],6,{lados:10}))),40)}

  /* ---------- Cabos ---------- */
  {const c=(l,r)=>tubo(l,r,{lados:10,passo:8});
   add('cabos','borracha',J(c([[899,1014,249],[912,1008,232],[934,990,206],[985,966,170],[1030,916,118],[1046,860,72],[1020,790,46],[980,730,40],[930,700,34]],4.4),c([[880,1004,240],[900,994,212],[936,978,188],[984,946,152],[1020,892,104],[1030,830,64],[1000,760,44],[950,712,36]],3.6),
     c([[899,1014,-249],[912,1008,-232],[934,990,-206],[985,966,-170],[1030,916,-118],[1046,860,-72],[1020,790,-46],[980,730,-40],[930,700,-34]],4.4),
     /* freio da frente: sai do manete direito, passa pela mesa e desce atrás da canela esquerda */
     c([[898,1008,252],[914,1002,240],[946,984,212],[1010,956,166],[1064,900,96],[1078,830,30],[1062,720,-40],[1040,620,-78],[1030,500,-86],[1040,390,-80],[1080,300,-74],[1140,240,-74],[1210,214,-76],[1300,205,-76]],5),
     /* velocímetro */
     c([PP(-59,0,-56),[1086,900,-60],[1050,800,-66],[1052,680,-72],[1080,560,-70],[1120,440,-66],[1172,340,-68],[1232,284,-70],[1278,268,-70]],4)),70)}

  /* ---------- Quadro ---------- */
  {const q=[tubo([G(800,0,-49),[850,790,0],[700,742,0],[560,690,0],[470,636,0]],19,{lados:20})];
   for(const s of LD)q.push(tubo([[470,650,30*s],[466,560,48*s],[462,470,58*s],[462,390,70*s],[462,330,80*s],[492,250,66*s]],14,{lados:18}),tubo([[500,668,34*s],[380,668,84*s],[240,662,98*s],[60,682,96*s],[-90,742,78*s],[-180,770,50*s]],12,{lados:16}),tubo([[462,372,60*s],[360,500,62*s],[262,626,84*s]],11,{lados:14}));
   /* caixa de chapa que desce da coluna até a frente do motor */
const Y=[800,740,690,650,600,549,500,455,421,390,362],fr=[1003,1010,994,976,950,926,900,878,861,846,826],tr=[890,830,812,822,838,839,832,817,803,788,774],zd=[36,42,42,38,33,28,25,23,21,20,18],P=f=>Y.map((y,i)=>f(y,i));
   q.push(casco({...linhas({c:P((y,i)=>[tr[i],y,0]),r:P((y,i)=>[tr[i],y,zd[i]*.7]),d:P((y,i)=>[mix(tr[i],fr[i],.35),y,zd[i]]),f:P((y,i)=>[fr[i]-9,y,zd[i]*.94]),g:P((y,i)=>[fr[i]-1,y,zd[i]*.55]),h:P((y,i)=>[fr[i],y,0])}),vincos:[[seq('r',0,10),2],[seq('f',0,10),1.6]],nivel:3,espelha:true,aba:0,fio:0,fora:p=>[p[0]-870,0,p[2]]}));
   /* beirada enrolada da chapa, de cada lado */
   for(const s of LD)q.push(tubo([[838,690,40*s],[852,620,36*s],[854,565,32*s],[849,520,29*s],[838,482,27*s],[821,441,25*s],[804,408,23*s],[786,378,20*s]],5.5,{lados:12,passo:8}));
   add('quadro','preto_brilho',J(q),40);
   for(const s of LD)add('suporte_motor'+nome(s),'preto',J(placa(contorno([[857,440],[834,444],[818,424],[801,393],[776,386],[757,380],[753,350],[756,302],[768,288],[800,322],[826,364],[846,396],[857,425]],5),s>0?34:-40,s>0?40:-34,{passo:12,ch:1.5}),...[[836,421],[813,372],[768,364]].map(([x,y])=>parafuso([x,y,40*s],[0,0,s],8,6))),34);
   /* fundo escuro entre banco, tanque e tampa */
   for(const s of LD)add('fundo_tampa'+nome(s),'preto_fosco',placa([[252,632],[330,648],[430,664],[520,652],[560,646],[530,680],[480,698],[430,700],[350,690],[280,684],[200,690],[120,706],[40,740],[-30,772],[-60,768],[10,722],[80,680],[190,640]],s*103-2,s*103+2,{ch:1}),30);
   for(const s of LD)add('fundo_ponta'+nome(s),'preto_fosco',placa([[470,600],[540,640],[600,620],[566,560],[543,530],[500,536],[474,560]],s*80-2,s*80+2,{ch:1}),30);
   add('miolo','preto_fosco',J(placa([[250,620],[430,640],[520,630],[520,520],[470,420],[400,392],[340,420],[270,560]],-56,56,{ch:12}),placa([[540,680],[800,735],[880,700],[800,680],[600,650]],-50,50,{ch:10})),36)}

  /* ---------- Balança, amortecedores, corrente ---------- */
  add('balanca','preto_brilho',J(...LD.map(s=>placa([[-40,292,1],[20,288],[240,308],[440,322],[470,326],[482,341],[470,358],[440,362],[240,340],[20,322],[-40,318,1]],s>0?72:-98,s>0?98:-72,{ch:5})),cil([466,341,-92],[466,341,92],20,28),cil([400,336,-80],[400,336,80],14,20)),36);
  add('eixo_tras','zinco',J(cil([0,305,-112],[0,305,112],8),...LD.map(s=>parafuso([0,305,102*s],[0,0,s],12,10)),...LD.map(s=>parafuso([464,341,100*s],[0,0,s],13,9)),...LD.map(s=>J(cil([-62,305,86*s],[-20,305,86*s],4.4,10),placa(contorno([[-40,294],[-26,294],[-26,316],[-40,316]],3),86*s-10,86*s+10,{ch:1})))),34);
  for(const s of LD){const n=nome(s),a=[229,655,121*s],b=[76,370,121*s],d=uni(sub(b,a)),D=Math.hypot(...sub(b,a)),x=uni(cruz(d,Zd)),y=cruz(d,x),mo=[],nv=13;
    for(let i=0;i<=nv*20;i++){const t=i/(nv*20),w=t*nv*TAU,p=soma(a,d,mix(28,D*.60,t));mo.push(soma(soma(p,x,22*Math.cos(w)),y,22*Math.sin(w)))}
    add('mola'+n,'mola_preta',tubo(mo,4.8,{lados:10,passo:30}));
    add('haste_amort'+n,'cromado',cil(soma(a,d,20),soma(a,d,D*.62),6.5,18));
    add('amortecedor'+n,'preto',J(cil(soma(a,d,D*.2),soma(a,d,D*.58),13,24),torno(soma(a,d,D*.6),d,[[8,-3],[26,-2],[27,1],[26,5],[15,8]],36)),36);
    add('corpo_amort'+n,'cromado',J(cil(soma(a,d,D*.61),soma(b,d,-14),13,30),torno(soma(b,d,-16),d,[[13,-1],[12,5],[9,9]],28),cil([b[0],b[1],b[2]-13*s],[b[0],b[1],b[2]+13*s],14,24)),40);
    add('topo_amort'+n,'canela',J(cil([a[0],a[1],a[2]-12*s],[a[0],a[1],a[2]+12*s],15,32),torno(soma(a,d,10),d,[[9,0],[10,4],[17,9],[25,13],[25,19],[12,21]],36)),34);
    add('paraf_amort'+n,'cromado',J(torno([a[0],a[1],a[2]+12*s],[0,0,s],[[12,0],[12,7],[10,10],[0,11]],28),parafuso([b[0],b[1],b[2]+13*s],[0,0,s],8,8)),34)}
  { const cz=-62,rc=41*12.7/TAU,rp=14*12.7/TAU,pn=[549,362],yT=305,cor=[];for(let i=0;i<82;i++){const g=(i+.5)/82*TAU;cor.push([(rc+(i%2?4.5:-4))*Math.cos(g),yT+(rc+(i%2?4.5:-4))*Math.sin(g)])}
    add('coroa','aco_escuro',chapa(cor,[circulo(0,yT,36,36),...Array.from({length:4},(_,i)=>circulo(58*Math.cos(i/4*TAU+.4),yT+58*Math.sin(i/4*TAU+.4),12,18))],cz-3,cz+3));
    const D=Math.hypot(pn[0],pn[1]-yT),th=Math.atan2(pn[1]-yT,pn[0]),al=Math.acos((rc-rp)/D),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const g=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)])}};
    arco([0,yT],rc,th+al,th+TAU-al);arco(pn,rp,th-al,th+al);cam.push(cam[0]);const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));
    const tot=ac.at(-1),nl=Math.round(tot/12.7/2)*2,pt=k=>{const d=(k%nl)/nl*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]},co=new Malha();
    for(let i=0;i<nl;i++){const a=pt(i),b=pt(i+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),el=[];for(const [o,g0] of [[a,Math.PI/2],[b,-Math.PI/2]])for(let k=0;k<=4;k++){const w=g+g0+k/4*Math.PI;el.push([o[0]+5.4*Math.cos(w),o[1]+5.4*Math.sin(w)])}const z=i%2?6.2:4.2;co.junta(chapa(el,[],cz-z-1.4,cz-z)).junta(chapa(el,[],cz+z,cz+z+1.4)).junta(cil([a[0],a[1],cz-7.8],[a[0],a[1],cz+7.8],3.6,6))}
    add('corrente','aco_escuro',co,30);
    add('capa_corrente','preto',J(placa([[470,420,1],[470,448,1],[330,446],[205,441],[60,436],[-20,426],[-66,404],[-92,383],[-89,375],[-62,385],[-20,396],[60,402],[205,406],[330,412]],-92,-46,{passo:10,ch:6})),36);
  }
  /* a Fan 2008 não tem o braço prateado da Titan: só uma chapinha clara no eixo da balança, do lado esquerdo */
  add('chapa_eixo_e','fundido_liso',placa(contorno([[500,306],[506,330],[498,362],[484,380],[458,390],[438,374],[432,340],[440,314],[462,302]],6),-108,-99,{passo:9,ch:3}),36);
  add('paraf_chapa_eixo','zinco',J(torno([464,341,-108],[0,0,-1],[[17,0],[17,3],[13,5],[11,3],[0,3]],32)),34);

  /* ---------- Motor ---------- */
  out.push(...motor(682,351,'motor-modelo-2008.js',/^(porcas_cabecote|parafuso_cabecote|eixo_osc|tubo_ar|parafusos_cilindro|parafusos_tampa_cabecote|parafusos_tampa_dir|parafusos_tampa_esq|carburador|tampa_carb|cuba|parafusos_cuba|parafuso_dreno_cuba|afogador|alavanca_afogador|tampa_ar|parafusos_ar|bracadeira|parafuso_lenta|prisioneiros_escape|bujao_dreno|medidor_oleo|parafusos_tubo_ar|parafusos_isolador|porcas_carburador|placa_afogador|cachimbo|cabo_vela|suporte_cabo|braco_embreagem|parafuso_empuxo)$/).filter(p=>!/pedal|motor_partida/.test(p.id)).map(p=>/cachimbo|cabo_vela/.test(p.id)?{...p,mat:'borracha'}:p));
  escape(add);pedais(add);bancoELanterna(add);
  return out;
}

/* ---------- Escapamento cromado: curva, corpo que abre até o fim e protetor com dois rasgos ---------- */
function escape(add){
  const L=[[806,498,8],[833,484,20],[856,452,30],[866,412,35],[861,374,34],[836,323,28],[794,276,32],[745,244,58],[690,227,92],[620,215,114],[552,213,116],[465,226,118],[380,250,122],[262,279,128],[109,311,140],[-51,343,153],[-205,373,165]],n=L.length-1,ac=[0];for(let i=1;i<=n;i++)ac.push(ac[i-1]+Math.hypot(...sub(L[i],L[i-1])));
  const C=[0,1,2].map(c=>curva(L.map((p,i)=>[ac[i],p[c]]))),em=t=>C.map(f=>f(t)),T=ac[n],i0=ac[11],rr=curva([[0,14.5],[i0-60,15],[i0+10,19],[ac[12],24],[ac[13],33],[ac[14],41],[ac[15],46],[T,49]]);
  const E=(t,g,f=0)=>{const p=em(t),d=uni(sub(em(Math.min(T,t+4)),em(Math.max(0,t-4)))),l=uni(cruz(d,[0,1,0])),u=cruz(l,d),r=rr(t)+f,s=l[2]>0?1:-1;return soma(soma(p,l,s*r*Math.cos(g)),u,r*Math.sin(g))};
  add('escape_curva','cromado',tubo(Array.from({length:120},(_,i)=>em(i/119*(i0+6))),q=>rr(q*(i0+6)),{lados:32,passo:99}),60);
  add('escape','cromado',J(grade((s,t)=>E(mix(i0-4,T,s),t*TAU),60,56),grade((s,t)=>{const k=[[0,0],[4,-1],[6,-4],[5,-7],[-6,-8],[-20,-9]][Math.round(s*5)];return soma(E(T,t*TAU,k[1]),uni(sub(em(T),em(T-6))),k[0])},5,56),torno(em(i0),uni(sub(em(i0+6),em(i0))),[[16,-16],[20,-15],[21,-4],[20,8],[17,9]],32)),50);
  add('boca_escape','furo',grade((s,t)=>soma(em(T),sub(E(T-.1,t*TAU,-10),em(T-.1)).map(v=>v*s),1),1,48),60);
  add('flange_escape','fundido',J(torno([810,497,9],uni([-27,12,-10]),[[25,-7],[28,-5],[28,2],[19,4]],32),parafuso([816,497,34],[.9,-.3,.3],6,8),parafuso([806,492,-18],[.9,-.3,.3],6,8)),34);
  /* protetor: chapa cromada por fora, do meio do corpo até passar da ponta, com quina em cima e rebaixo escuro entre ela e o tubo */
  const s0=ac[12]+26,s1=T-6,cima=s=>mix(1.35,1.52,s),baixo=s=>mix(-.15,-.62,suave(0,.5,s)),ponta=s=>Math.min(1,Math.sqrt(Math.max(0,s/.07)));
  const X=(s,q,f)=>{const m=(cima(s)+baixo(s))/2,h=(cima(s)-baixo(s))/2*ponta(s);return E(mix(s0,s1-78*lim((1-q)/1.3,0,1),s),m+h*q,f+3.2*Math.exp(-(((q-.34)/.12)**2)))};
  add('protetor_escape','cromado',J(grade((s,t)=>X(s,mix(-1,1,t),7),110,36),...[-1,1].map(e=>grade((s,t)=>X(s,e,mix(1,7,t)),110,2)),...[0,1].map(e=>grade((s,t)=>X(e,mix(-1,1,s),mix(1,7,t)),24,2))),40);
  /* fresta escura entre a chapa e o cano */
  add('fresta_escape','aco_escuro',grade((s,t)=>X(mix(.01,.992,s),mix(-.99,.99,t),2.4),110,30),40);
  const rasgo=(a,b)=>grade((s,t)=>{const k=mix(a,b,s),w=.075*Math.sqrt(Math.max(0,1-(2*s-1)**8));return X(k,-.2+mix(-w,w,t),7.9)},40,2);
  add('rasgo_protetor','furo',J(rasgo(.14,.42),rasgo(.5,.86)),60);
  add('paraf_protetor','zinco',J(...[[.09,-.02],[.46,.1]].map(([s,q])=>{const o=X(s,q,7),d=uni(sub(X(s,q,17),o));return J(torno(o,d,[[12,-1],[12,1.4],[10,2]],28),allen(soma(o,d,1.4),d,6))})),34);
}

/* ---------- Pedais, pedaleiras e descansos ---------- */
function pedais(add){
  add('barra_pedaleira','preto_brilho',J(tubo([[526,280,152],[520,262,130],[516,226,96],[516,222,0],[516,226,-96],[520,262,-130],[526,280,-152]],10,{lados:16,passo:6}),placa([[486,232,1],[546,232,1],[540,214],[492,214]],-60,60,{ch:3})),50);
  const borracha=(a,b,r=15)=>{const d=uni(sub(b,a)),L=Math.hypot(...sub(b,a)),pf=[[0,0],[r-2,0],[r+1,3]];for(let i=0;i<7;i++){const k=8+i*(L-20)/7;pf.push([r+1.6,k],[r+1.6,k+7],[r-.8,k+8.5],[r-.8,k+10.5])}pf.push([r+2.5,L-10],[r+2.5,L-2],[r,L],[0,L]);return torno(a,d,pf,28)};
  for(const s of LD){add('pedaleira'+nome(s),'borracha',s>0?borracha([530,278,156],[547,276,262]):borracha([549,290,-156],[547,278,-240]),34);
  }
  /* da garupa: presas na balança, a esquerda aberta e a direita dobrada para trás */
  add('pedaleira_garupa_e','borracha',borracha([244,354,-116],[240,384,-228],14),34);add('pedaleira_garupa_d','borracha',borracha([244,352,112],[142,356,114],12),34);
  add('suporte_garupa','preto_brilho',J(...LD.map(s=>J(placa(contorno([[212,318],[284,320],[282,346],[262,366],[228,366],[214,346]],6),97*s-4,97*s+4,{ch:1.5}),cil([245,352,97*s],[245,353,118*s],10,20)))),38);
  /* orelha preta que prende o silencioso no quadro */
  add('suporte_escape','preto_brilho',J(tubo([[462,320,104],[452,292,116],[444,268,136]],8,{lados:14,passo:6}),placa(contorno([[418,278],[432,284],[478,256],[494,238],[486,226],[470,228],[424,260]],5),142,152,{ch:3})),36);
  add('paraf_escape','zinco',parafuso([430,270,152],[0,0,1],9,7),34);
  add('pedal_freio','cromado',J(tubo([[474,214,104],[484,196,122],[520,182,140],[600,176,150],[660,180,150],[694,200,150],[708,236,150],[714,258,150]],8,{lados:18,passo:6}),cil([474,214,84],[474,214,116],13,22),placa(contorno([[690,258],[736,264],[734,272],[690,267]],3),130,172,{ch:2})),40);
  /* partida: braço prateado em pé, com o pino dobrado para dentro */
  add('pedal_partida','fundido_liso',J(cil([513,315,118],[513,315,150],17,26),tubo([[513,315,140],[517,338,146],[540,400,148],[552,470,146],[562,512,142]],q=>mix(11,8,q),{lados:18,passo:6}),torno([562,516,150],[0,0,-1],[[0,0],[10,0],[11,3],[11,28],[9,30],[0,30]],24)),40);
  add('pedal_marcha','fundido_liso',J(tubo([[583,306,-112],[586,302,-136],[606,280,-146],[642,266,-150],[672,262,-152],[692,262,-153]],7,{lados:14,passo:6}),cil([583,306,-96],[583,306,-138],11,18)),36);add('borracha_marcha','borracha',torno([692,262,-148],[0,0,-1],[[0,0],[9,0],[10,2],[10,36],[8,39],[0,39]],22),36);
  add('descanso','preto_brilho',J(tubo([[404,284,-108],[402,220,-132],[402,130,-172],[400,60,-196],[394,20,-208],[384,12,-228]],q=>q>.86?7:11,{lados:18,passo:6}),placa(contorno([[368,6],[410,6],[410,14],[368,14]],3),-246,-214,{ch:2}),placa(contorno([[384,300],[432,316],[430,280],[392,262]],5),-112,-92,{ch:3})),40);
  add('paraf_descanso','zinco',parafuso([406,286,-116],[0,0,-1],8,7));
  {const p=[424,300,-120],q=[402,150,-172],d=uni(sub(q,p)),L=Math.hypot(...sub(q,p)),x=uni(cruz(d,Zd)),y=cruz(d,x),l=[];for(let i=0;i<=16*14;i++){const t=i/224,w=t*16*TAU,r=6*Math.min(1,Math.min(t,1-t)*12);l.push(soma(soma(soma(p,d,L*t),x,r*Math.cos(w)),y,r*Math.sin(w)))}add('mola_descanso','zinco',tubo(l,1.5,{lados:6,passo:20}),50)}
}

/* ---------- Banco, alça, lanterna e para-lama de trás ---------- */
function bancoELanterna(add){
  const T=[[-172,866],[-141,884],[-70,864],[30,846],[110,840],[150,834],[200,811],[260,799],[333,789],[406,788],[448,788],[472,786]],B=[[-166,838,70],[-122,810,90],[-62,777,108],[12,741,117],[80,714,119],[146,690,121],[218,670,119],[290,663,118],[362,674,115],[424,689,110],[462,696,111],[506,711,112]],
    M={c:T.map(p=>[...p,0]),p:T.map(([x,y],i)=>[x+(i===11?16:i===10?6:0),y-2,[36,46,56,60,60,60,58,54,50,46,48,53][i]]),h:T.map(([x,y],i)=>[x+[3,2,0,0,0,0,0,0,0,0,20,60][i],y-[10,13,15,14,14,14,13,12,11,11,13,22][i],[60,78,94,101,102,101,97,92,87,84,86,90][i]]),
      s:T.map(([x,y],i)=>i===11?[546,733,111]:[mix(x,B[i][0],.6)+(i===10?22:i===9?7:0),mix(y,B[i][1],.55),B[i][2]+3]),b:B};
  const bc=casco({...linhas(M),vincos:[[seq('b',0,11),1],[seq('h',4,8),.6]],cantos:{b11:.6},nivel:4,espelha:true,aba:2.5,fio:0,fora:p=>[(p[0]-180)*.3,p[1]-720,p[2]]});
  add('banco','banco',bc,50);
  /* filete da capa */
  const v=curva(B.map((p,i)=>[i/11,p[0]])),w=curva(B.map((p,i)=>[i/11,p[1]])),z=curva(B.map((p,i)=>[i/11,p[2]]));add('banco_filete','preto',J(...LD.map(s=>tubo(Array.from({length:60},(_,i)=>{const t=i/59;return [v(t),w(t)-3,(z(t)-3)*s]}),4,{lados:8,passo:40}))),50);
  /* fundo escuro embaixo do banco, entre ele e a rabeta, para não se ver através da moto */
  const by=curva(B.map(p=>[p[0],p[1]])),bz=curva(B.map(p=>[p[0],p[2]])),A=[[-176,836,72],[-128,803,92],[-58,754,106],[2,728,110],[74,703,113],[132,684,112],[166,672,106]],ay=curva(A.map(p=>[p[0],p[1]])),az=curva(A.map(p=>[p[0],p[2]]));
  add('fundo_banco','furo',J(...LD.map(e=>grade((s,t)=>{const x=mix(-165,160,s),a=[by(x)+9,bz(x)-9],b=[ay(x)-26,az(x)-13];return [x,mix(a[0],b[0],t),mix(a[1],b[1],t)*e]},60,3)),grade((s,t)=>[-160+4*s,mix(846-10*(2*t-1)**2,790,s),mix(-64,64,t)],6,6)),30);
  /* alça de plástico de cada lado, que nasce no rasgo da rabeta */
  for(const s of LD)add('alca'+nome(s),'fosco',tubo([[-165,814,74*s],[-162,815,98*s],[-150,810,114*s],[-117,790,126*s],[-89,768,131*s],[-73,752,127*s],[-66,744,106*s]],q=>9.3,{lados:16,passo:6}),50);
  /* lanterna: lente vermelha entre as duas metades da rabeta, com o refletor embaixo */
  {const filas=[['a',865,-335,-327,46],['b',845,-331,-313,58],['c',814,-318,-290,69],['d',780,-299,-263,74],['e',757,-283,-246,72]],P={};
   for(const [k,y,x,xb,z] of filas)[[0,0],[.42,.1],[.78,.48],[1,1]].forEach(([f,g],i)=>P[k+i]=[mix(x,xb,g),y-(k==='a'?2.5*f*f:0),z*f]);
   /* duas pernas da lente descem uma de cada lado do refletor */
   P.d2=[-291,780,50];P.e2=[-277,757,46];P.g2=[-268,728,46];P.g3=[-246,729,65];P.gm=[-259,727,57];P.em=[-267,757,61];
   const l=casco({pontos:P,faces:[...['ab','bc','cd','de'].flatMap(([p,q])=>[0,1,2].map(i=>[p+i,p+(i+1),q+(i+1),q+i])).filter(f=>!(f[0]==='d2')),['d2','d3','em','e2'],['d3','e3','em'],['e2','em','gm','g2'],['em','e3','g3','gm']],vincos:[[['a0','a1','a2','a3'],1.4]],cantos:{a3:1,e2:1.6,g2:1.6,g3:1.6},nivel:4,espelha:true,aba:14,fio:0,fora:()=>[-1,.1,.1]});
   add('lanterna','lente_rubi',l,50);
   /* fundo vermelho escuro atrás de tudo, para não se ver através da lente */
   add('lanterna_caixa','vermelho_escuro',l.move(([x,y,z])=>[x+11+20*Math.max(0,1-(z/58)**2),y,z*.985]),50);
   /* fundo com frisos: deitados no meio e em pé dos lados, claros e escuros, como na lente original */
   const cy=y=>{let i=0;while(i<3&&filas[i+1][1]>y)i++;const a=filas[i],b=filas[i+1],t=lim((a[1]-y)/(a[1]-b[1]),0,1);return [mix(a[2],b[2],t),mix(a[3],b[3],t),mix(a[4],b[4],t)]},
     em=(y,f,o)=>{const [x,xb,z]=cy(y),q=Math.abs(f);return [mix(x,xb,q<.42?q/.42*.1:q<.78?mix(.1,.48,(q-.42)/.36):mix(.48,1,(q-.78)/.22))+o,y,z*f]};
   add('lanterna_refletor','fundo_rubi',grade((s,t)=>{const f=mix(-.95,.95,t),q=Math.abs(f);return em(mix(862,755,s),f,10+(q<.56?7*Math.abs(((s*9)%1)-.5)+9*(1-(q/.56)**2):8*Math.abs(((q*14)%1)-.5)))},108,140),20);
   add('lanterna_sombra','vermelho_escuro',J(...Array.from({length:9},(_,i)=>grade((s,t)=>em(862-107*(i+.36+.28*s)/9,mix(-.54,.54,t),9+7*Math.abs(.36+.28*s-.5)+9*(1-(mix(-.54,.54,t)/.56)**2)),2,30)),...LD.map(e=>grade((s,t)=>em(mix(858,757,s),e*mix(.565,.62,t),9),30,2)),...LD.map(e=>grade((s,t)=>[mix(-252,-240,s),mix(757,732,s),e*mix(47,mix(68,63,s),t)],3,3))),30);
   add('lanterna_lampada','lampada',torno([-246,806,0],uni([-.8,.3,0]),[[7,-6],[12,6],[12,16],[7,24],[0,26]],24),40);
   add('refletor_tras','vermelho',caixa([-250,738,0],[14,22,78],3),30);add('refletor_moldura','preto',caixa([-244,737,0],[12,28,84],3),34)}
  /* para-lama de trás e para-barro: calha preta que segue por baixo da rabeta e desce atrás do pneu */
  {const O=[[60,668],[0,700],[-60,734],[-120,760],[-180,764],[-226,742],[-262,712],[-302,653],[-341,598],[-366,556],[-385,518]],I=[[70,640],[10,652],[-50,672],[-103,694],[-139,689],[-193,662],[-240,628],[-278,592],[-304,560],[-322,538],[-336,522]],wz=[60,62,62,60,56,56,62,70,75,77,78];
   const f=casco({...linhas({c:O.map(p=>[...p,0]),d:O.map((p,i)=>[p[0]+1,p[1]+1,wz[i]*.6]),e:O.map((p,i)=>[p[0]+5,p[1]-3,wz[i]*.94]),f:O.map((p,i)=>[mix(p[0],I[i][0],.4),mix(p[1],I[i][1],.4),wz[i]]),g:I.map((p,i)=>[...p,wz[i]-1])}),vincos:[[seq('e',0,10),1.6]],nivel:3,espelha:true,aba:3,fio:0,fora:p=>[-.6,.6,p[2]*.02]});
   add('para_barro','preto_fosco',f,36)}
}
