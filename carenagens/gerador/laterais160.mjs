// Laterais da Bros 160 de 2015 a 2021 peça por peça: pedaleiras, pedais, cavalete e escapamento.
// Divisão das peças: desenhos do catálogo. Formas e lugares: foto lateral de estúdio (lado direito) e fotos de rua (lado esquerdo). O que o motor e os protetores escondem é estimado.
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,suave,curva,soma,sub,uni,cruz,norma} from './geo.mjs';
import {G} from './resto.mjs';
const TAU=2*Math.PI,LD=[1,-1],Zd=[0,0,1];
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const anel=(o,d,ri,re,a,b,ch=.6,n=40)=>torno(o,d,[[ri,a+ch],[ri+ch,a],[re-ch,a],[re,a+ch],[re,b-ch],[re-ch,b],[ri+ch,b],[ri,b-ch],[ri,a+ch]],n);
/* Mola de tração entre dois ganchos: ponta reta, espiras, ponta reta */
const mola=(a,b,r,fio,n,ponta=.14)=>{const d=uni(sub(b,a)),L=norma(sub(b,a)),x=uni(cruz(d,Math.abs(d[2])<.9?Zd:[1,0,0])),y=cruz(d,x),p=[a,soma(a,d,L*ponta*.7)];
  for(let i=0;i<=n*12;i++){const g=i/12*TAU;p.push(soma(soma(soma(a,d,mix(ponta,1-ponta,i/(n*12))*L),x,r*Math.cos(g)),y,r*Math.sin(g)))}
  p.push(soma(b,d,-L*ponta*.7),b);return tubo(p,fio,{lados:7,passo:400})};
export function laterais160(){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),par=(id,mat,m,a)=>{add(id+'_d',mat,m,a);add(id+'_e',mat,m.espelhada(),a)};
  const em=(l,z)=>l.map(p=>G(p[0],p[1],p[2]??z)),plano=(l,z)=>l.map(p=>{const q=G(p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});

  /* ================= Pedaleira do piloto: x para a frente, y para cima, z para fora ================= */
  {const o=G(884,1036,150),L=m=>m.move(p=>[o[0]+p[0],o[1]+p[1]-(p[2]-112)*.045,p[2]]);
    const fora=contorno([[-17,122,1],[-22,138],[-23,160],[-21,184],[-13,196],[0,199],[13,196],[21,184],[23,160],[22,138],[17,122,1]],2.4),n=fora.length,c=[0,158],enc=k=>fora.map(p=>{const d=Math.hypot(p[0]-c[0],p[1]-c[1]);return [p[0]-(p[0]-c[0])/d*k,p[1]-(p[1]-c[1])/d*k]}),A=fora,B=enc(3.2);
    /* parede com a borda em dentes, aberta embaixo */
    const alto=i=>2+4.6*Math.abs(((i/4)%1)*2-1),m=grade((s,t)=>{const i=Math.round(t*n)%n,k=Math.round(s*4),q=[[B,-13],[A,-13],[A,alto(i)],[B,alto(i)],[B,-13]][k];return [q[0][i][0],q[1],q[0][i][1]]},4,n);
    m.junta(placa([[-19,150,1],[19,150,1],[19,157,1],[-19,157,1]],-11,-2,{ch:.8}).move(p=>[p[0],p[2],p[1]]));m.junta(placa([[-16,122,1],[16,122,1],[20,140,1],[-20,140,1]],-13,-9,{ch:.8}).move(p=>[p[0],p[2],p[1]]));
    for(const q of LD)m.junta(placa(contorno([[107,-8],[114,-15],[126,-15,1],[126,1,1],[114,3]],3),q*14-2.2,q*14+2.2,{ch:.7}).move(p=>[p[2],p[1],p[0]]));
    par('pedaleira','preto',L(m),34);
    const bor=contorno([[-18,127],[-21,145],[-21,180],[-14,194],[0,197.5],[14,194],[21,180],[21,145],[18,127],[0,125]],4),b=J(placa(bor,1,11,{ch:2}).move(p=>[p[0],p[2],p[1]]));
    for(let i=0;i<9;i++){const z=131+i*7.2,w=z>184?34-(z-184)*1.2:39;b.junta(caixa([0,13,z],[w,7,4.4],1.3))}
    par('borracha_pedaleira','borracha',L(b),30);
    par('placa_pedaleira','zinco',L(J(placa(contorno([[-13,128],[-15,146],[-8,150],[-7,172],[7,172],[8,150],[15,146],[13,128]],4),-1.2,1.2,{ch:.4}).move(p=>[p[0],p[2]-.8,p[1]]),parafuso([0,-9,162],[0,-1,0],4,5),cil([0,-9,162],[0,0,162],3,12))),36);
    par('pino_pedaleira','zinco',L(J(cil([-24,-6,114],[22,-6,114],4,20),torno([22,-6,114],[1,0,0],[[4,-1],[7,0],[7,2],[6,3],[0,3]],24),anel([-18.5,-6,114],[1,0,0],4.2,8,-1,1,.2,24),tubo([[-21.5,-15,113],[-21.5,-6,114],[-21.5,2,115],[-21.5,5,118]],1,{lados:6}))),36);
    {const h=[[0,-17,121],[-2,-13,118]];for(let i=0;i<=60;i++){const g=i/60*5*TAU+2.4;h.push([mix(-9,9,i/60),-6+7.2*Math.cos(g),114+7.2*Math.sin(g)])}h.push([10,-14,108],[10,-16,101]);par('mola_pedaleira','mola_aco',L(tubo(h,1.2,{lados:7,passo:400})),60)}
    /* olhal soldado no quadro, onde a pedaleira gira */
    par('olhal_pedaleira','preto_brilho',L(J(cil([0,2,90],[0,-3,105],10,20),caixa([0,-5,106.5],[23,20,15],2))))}

  /* ================= Pedaleira do garupa, dobrada para trás ================= */
  {const z=130,o=G(620,921,z),t=G(559,850,z),d=uni(sub(t,o)),n=[-d[1],d[0],0].map(x=>-x),loc=m=>m.move(p=>[o[0]+d[0]*p[0]+n[0]*p[1],o[1]+d[1]*p[0]+n[1]*p[1],p[2]+z+8]);
    par('barra_garupa','preto',loc(J(cil([4,0,0],[112,0,0],9.5,24),torno([110,0,0],[1,0,0],[[9,-1],[17,0],[18,1.5],[18,4],[16.5,5.5],[0,5.5]],36),placa(contorno([[-9,-8],[-9,8],[8,9.5],[18,9.5],[18,-9.5],[8,-9.5]],3),-9,9,{ch:1.5}))),36);
    const b=J(grade((s,t)=>{const g=t*TAU,x=mix(20,109,s),r=s<.02||s>.98?.86:1,q=Math.abs(Math.sin(g))**.7*Math.sign(Math.sin(g)),c=Math.abs(Math.cos(g))**.7*Math.sign(Math.cos(g));return [x,(q*13-2)*r,c*18*r]},24,40,{tampa:true}));
    for(let i=0;i<12;i++){const x=26+i*7;b.junta(placa(contorno([[-17.5,6,1],[-17,14],[-10,17.5],[10,17.5],[17,14],[17.5,6,1]],4),x-2.1,x+2.1,{ch:.9}).move(p=>[p[2],p[1],p[0]]))}
    par('borracha_garupa','borracha',loc(b),32);
    par('pino_garupa','zinco',loc(J(cil([0,-17,0],[0,15,0],4,18),torno([0,15,0],[0,1,0],[[4,-1],[7,0],[7,2],[6,3],[0,3]],22),anel([0,-14.5,0],[0,1,0],4.2,8,-1,1,.2,22),tubo([[8,-16.3,1],[0,-16.3,0],[-7,-16.3,-1],[-9,-16.3,-4]],1,{lados:6}))),36);
    /* suporte: dois braços que se juntam na forquilha e a alça de arame */
    const olho=(u,v,r)=>{const c=G(u,v,118);return J(anel(c,Zd,4.5,r,-3.5,3.5,.8,28))},sup=J(tubo(em([[699,853,118],[684,859,119],[655,880,122],[628,900,127],[617,914,131]]),6.8,{lados:16}),tubo(em([[737,884,118],[700,903,120],[655,922,125],[632,929,130],[616,924,134]]),6.8,{lados:16}),olho(699,849,11),olho(745,880,11));
    sup.junta(placa(plano([[737,877],[743,871],[752,877],[749,887],[738,889]],118),115.5,120.5,{ch:1}));
    sup.junta(loc(J(...LD.map(q=>placa(contorno([[-10,-9],[-10,9],[6,9],[11,0],[6,-9]],4),-2.4,2.4,{ch:.7}).move(p=>[p[0],q*12+p[2],p[1]])),placa([[-14,-14,1],[-14,14,1],[-9,14,1],[-9,-14,1]],-9,9,{ch:1}))));
    const comum=tubo(em([[626,908,129],[631,893,130],[622,880,130],[600,867,129],[596,858,128],[612,850,128],[642,849,128],[652,855,128],[646,865,128],[624,879,127]]),3.3,{lados:10,passo:7});
    par('suporte_garupa','preto_brilho',J(sup,comum),40);
    par('paraf_garupa','zinco',J(...[[699,849],[745,880]].map(([u,v])=>{const c=G(u,v,118);return J(parafuso([c[0],c[1],122],Zd,6.5,7),cil([c[0],c[1],84],[c[0],c[1],122],4,14))})),36)}

  /* ================= Pedal do freio ================= */
  {const pv=G(798,998,113),z=curva([[768,107],[790,113],[840,119],[900,121],[1005,121]]),peca=placa(plano([[769,1005],[771,1000],[779,997],[786,989],[795,984],[806,985],[822,987],[850,990.5],[880,989],[895,988.5],[912,992],[930,998],[950,1006],[966,1011.5],[985,1013],[1007,1013,1],[1007,1024,1],[985,1024],[965,1022],[945,1014],[925,1005.5],[905,1001.5],[885,1001.5],[860,1003.5],[830,1008],[809,1009],[809,1030,1],[802,1031,1],[797,1019],[790,1012],[782,1013],[771,1014.5]],116),-3.6,3.6,{ch:1.2,passo:4});
    const u=x=>950+(x-678)/1.272,m=J(peca.move(p=>[p[0],p[1],p[2]+z(u(p[0]))]));
    m.junta(anel(pv,Zd,6.5,13,-12,9,1.2,36)).junta(anel(pv,Zd,6.5,18,-3,7,2,36));
    /* piso com dentes, para fora */
    const a=G(981,1015,121),b=G(1006,1015,121);m.junta(placa([[a[0],a[1]-9,1],[b[0],a[1]-9,1],[b[0],a[1]-2,1],[a[0],a[1]-2,1]],119,147,{ch:1}));for(let i=0;i<4;i++)for(let k=0;k<5;k++)m.junta(torno([mix(a[0]+4,b[0]-4,i/3),a[1]-2.6,122+k*5.4],[0,1,0],[[3.2,0],[.6,4.4],[0,4.4]],4));
    m.junta(placa(plano([[843,989,1],[843,974],[846,970],[851,970],[853,975],[853,989,1]],112),109,112,{ch:.6}));const g=G(804,1032,113);m.junta(tubo([[g[0]+4,g[1]+5,113],[g[0],g[1]-1,113],[g[0]-3,g[1]-2,113]],3,{lados:10}));
    add('pedal_freio','preto',m,32);
    add('vedador_pedal','borracha',J(anel(pv,Zd,8,12.5,9,12,.5,30),anel(pv,Zd,8,12.5,-15,-12,.5,30)));
    add('trava_pedal','zinco',J(anel(pv,Zd,7,14,12,13.6,.3,30),cil([pv[0],pv[1],99],[pv[0],pv[1],116],6,24)));
    add('mola_freio','preto',mola(G(806,1031,113),G(865,1038,113),8.5,1.7,17,.2),60);
    add('mola_interruptor','mola_aco',mola(G(854,931,106),G(848,973,109),4.2,1,18,.16),60)}
  /* Interruptor da luz do freio, em pé atrás da tampa do motor, com a borracha e o fio */
  {const a=G(857,889,103),b=G(854,928,106),d=uni(sub(b,a)),p=t=>soma(a,d,t);
    add('interruptor_freio','preto',J(torno(a,d,[[0,-34],[5,-34],[6.5,-30],[7,-12],[8.6,-10],[8.6,-6],[7.6,-4],[7.6,0],[9,1],[9,9],[7.8,10],[7.8,22]],30),torno(a,d,[[13,14],[13,20],[7,20]],6),torno(a,d,[[7.8,22],[7,24],[7.6,27],[6,29],[6.6,32],[5,35],[5.4,38],[3.6,42],[1.6,44],[0,44]],26),tubo([p(-32),...em([[860,845,101],[862,828,98],[872,812,90],[872,790,76],[850,762,60]])],3.6,{lados:10})),40)}

  /* ================= Pedal de câmbio, lado esquerdo ================= */
  {const e=[612,338],m=new Malha(),z=curva([[600,-101],[630,-101],[680,-112],[745,-118]]),braco=contorno([[600,346],[612,352],[624,346],[640,333],[690,322],[738,319],[748,312],[742,303],[730,302],[688,309],[636,319],[618,325],[602,330]],4);
    m.junta(placa(braco,-3.6,3.6,{ch:1.4,passo:4}).move(p=>[p[0],p[1],p[2]+z(p[0])]));m.junta(anel([...e,0],Zd,7,14.5,-111,-89,1.4,36));
    m.junta(placa([[e[0]-24,e[1]-1,1],[e[0]-8,e[1]-9,1],[e[0]-8,e[1]+9,1],[e[0]-24,e[1]+9,1]],-109,-91,{ch:1.5}));m.junta(cil([740,310,-112],[740,310,-160],5,18));
    add('pedal_cambio','preto',m,34);
    const b=[];b.push([4.8,0]);b.push([8.4,0]);for(let i=0;i<7;i++)b.push([9.6,2+i*6],[9.6,5+i*6],[8.2,6+i*6],[8.2,7.4+i*6]);b.push([9.8,45],[9.4,48],[0,49]);add('borracha_cambio','borracha',torno([740,310,-117],[0,0,-1],b,30),40);
    add('paraf_cambio','zinco',J(parafuso([e[0]-16,e[1]-6,-100],[0,-1,0],5,6),cil([e[0]-16,e[1]-6,-100],[e[0]-16,e[1]+12,-100],3,12)),36);
    add('eixo_cambio','inox',J(cil([...e,-60],[...e,-111],6.8,28),torno([...e,-111],[0,0,-1],[[6.8,0],[6,.8],[0,.8]],24)))}

  /* ================= Cavalete lateral, aberto ================= */
  {const a=G(847,1013,-106),c=G(874,1167,-186),d=uni(sub(c,a)),ex=uni(cruz(d,[1,0,0])),fr=cruz(ex,d),L=norma(sub(c,a)),R=(m)=>m.move(p=>soma(soma(soma(a,d,p[1]),fr,p[0]),ex,p[2])),ez=ex[2]<0?1:-1;
    const pt=(t,f=0,e=0)=>soma(soma(soma(a,d,t),fr,f),ex,e);
    const m=J(...LD.map(q=>R(placa(contorno([[-13,0],[-9,-10],[0,-13.5],[9,-10],[13,0],[12,28],[8,46],[-8,46],[-12,28]],4),q*8-2.5,q*8+2.5,{ch:.8}))),tubo([pt(34),pt(L-6)],10.5,{lados:24}),cil(pt(40),pt(52),11.8,20));
    m.junta(cil(pt(L*.42),pt(L*.42,0,-20*ez*-1),4.5,14));
    /* sapata deitada no chão e a orelha da borracha */
    const sap=contorno([[-26,-17],[0,-21],[26,-17],[34,0],[26,17],[0,20],[-26,15],[-33,0]],4);m.junta(placa(sap,-3.5,3.5,{ch:1.4}).move(p=>[c[0]+p[0],c[1]-4+p[2]+p[1]*.08,c[2]-6+p[1]]));
    m.junta(R(placa(contorno([[-34,L-46,1],[-8,L-50,1],[-8,L-14,1],[-30,L-16,1]],4),-2,2,{ch:.6})));
    add('cavalete','preto',m,36);
    add('borracha_cavalete','borracha',R(placa(contorno([[-35,L-48],[-18,L-50],[-15,L-22],[-24,L-2],[-44,L+3],[-46,L-8],[-36,L-20]],4),3,15,{ch:2})),36);
    add('paraf_borracha_cavalete','zinco',J(parafuso(pt(L-36,-25,ez>0?15:15),ex,5,6),cil(pt(L-36,-25,-6),pt(L-36,-25,15),3,12)));
    add('paraf_cavalete','zinco',J(cil(pt(0,0,-14),pt(0,0,14),6,24),parafuso(pt(0,0,10.5),ex,8,8),torno(pt(0,0,-10.5),[-ex[0],-ex[1],-ex[2]],[[13,0],[13,1.5],[9.5,2.5]],26),torno(pt(0,0,-10.5),[-ex[0],-ex[1],-ex[2]],[[9.5,1],[9.5,9],[8.5,10],[0,10]],6)),36);
    const g=G(862,1001,-112);add('mola_cavalete','mola_aco',mola([g[0],g[1],g[2]-6],pt(L*.42,0,20*ez-2*ez),7.6,1.7,17,.16),60);
    /* orelha soldada no quadro */
    add('olhal_cavalete','preto_brilho',J(R(placa(contorno([[-12,-34],[-13,0],[-8,10],[0,13],[8,10],[13,0],[14,-34]],4),-5,5,{ch:1})),cil([g[0],g[1],-92],[g[0],g[1],-120],4,14),torno([g[0],g[1],-119],[0,0,-1],[[4,0],[6.5,1],[6.5,3],[0,3]],16)))}

  /* ================= Escapamento ================= */
  const e0=G(300,623,150),e1=G(664,817,138),ed=uni(sub(e1,e0)),en=uni([-ed[1],ed[0],0]),eb0=cruz(ed,en),eb=eb0[2]<0?eb0.map(x=>-x):eb0,EE=(t,g,r,k=.8)=>soma(soma(soma(e0,ed,t),en,r*Math.sin(g)),eb,r*k*Math.cos(g)),rm=curva([[0,52],[30,55],[200,55],[300,50],[380,40],[430,30],[470,20]]);
  /* corpo: costuras de solda, tubo de entrada e os suportes */
  {const cord=(t,w)=>grade((s,q)=>{const g=q*TAU;return EE(t+w*Math.cos(s*Math.PI),g,rm(t)+1.8*Math.sin(s*Math.PI)+.02*Math.sin(g*60))},6,72),m=J(cord(292,3),cord(6,3),cord(446,3));
    m.junta(tubo([soma(e0,ed,440),...em([[686,829,130],[700,834,128],[712,836.5,126.5]])],19.5,{lados:28}));
    m.junta(placa(plano([[684,812],[700,816],[712,836],[711,856],[699,861],[688,853],[686,832]],121),113,116.5,{ch:1}));
    m.junta(J(...LD.map(q=>placa([[-26,46,1],[26,46,1],[13,84],[-13,84]],q*9-1.5,q*9+1.5,{ch:.5}).move(p=>soma(soma(soma(e0,ed,150+p[0]),en,p[1]),Zd,-52+p[2])))));
    {const [t,g]=[395,-.15];m.junta(torno(EE(t,g,rm(t)-2),uni(sub(EE(t,g,60),EE(t,g,50))),[[10,0],[10,6],[8,8],[0,8]],24))}
    add('escape_solda','preto',m,40);
    const c=soma(soma(soma(e0,ed,150),en,70),Zd,-52);add('coxim_escape','borracha',J(anel(c,Zd,6,13,-9,9,1.6,32),anel(c,Zd,6,9.5,-13,13,1,32)));
    add('paraf_escape','zinco',J(anel(c,Zd,4.4,6,-13.5,13.5,.4,24),parafuso([c[0],c[1],c[2]+13.5],Zd,5.5,6),cil([c[0],c[1],c[2]-22],[c[0],c[1],c[2]+14],4,14)),36)}
  /* tubo de escape, com o alargamento embaixo do protetor, os apoios dele e o flange do cabeçote */
  {const cam=em([[705,835,127.5],[740,838,120],[820,832,112],[900,820,112],[1000,822,122],[1080,830,124],[1118,838,112],[1142,826,84],[1146,806,52],[1134,792,22],[1112,786,6],[1096,785,0]]),m=J(tubo(cam,s=>17+7*suave(.27,.37,s)*(1-suave(.56,.66,s)),{lados:30,passo:9}));
    const f=G(1096,785,0),fl=contorno([[-34,0],[-28,-9],[-16,-17],[0,-21],[16,-17],[28,-9],[34,0],[28,9],[16,17],[0,21],[-16,17],[-28,9]],3);
    const fx=f[0];m.junta(chapa(fl,[circulo(0,0,17,36),circulo(-26,0,4,14),circulo(26,0,4,14)],-3.5,3.5).move(p=>[fx+6+p[2],f[1]+p[1],p[0]]));
    for(const [u,v,z] of [[905,808,118],[1053,826,126]]){const a=G(u,v,z);m.junta(cil([a[0],a[1],z-10],[a[0],a[1],z+(u>1000?14:20)],8,20))}
    add('escape_curva','preto',m,48);
    add('junta_escape','metal',J(torno([fx-1,f[1],0],[1,0,0],Array.from({length:17},(_,i)=>[19+2.6*Math.cos(i/16*TAU),2.6*Math.sin(i/16*TAU)]),40)));
    add('porcas_escape','zinco',J(...LD.map(q=>J(cil([fx-14,f[1],26*q],[fx+20,f[1],26*q],3.8,14),torno([fx+9.5,f[1],26*q],[1,0,0],[[8,0],[8,1.5],[6.2,2]],20),torno([fx+9.5,f[1],26*q],[1,0,0],[[6.4,1],[6.4,8],[5.4,9.4],[0,9.4]],6)))),36);
    const a=G(690,830.5,129.5),b=G(712,836.5,126.5),d=uni(sub(b,a)),c=soma(a,d,16);
    add('vedante_escape','grafite',anel(c,d,17.2,19.3,-11,11,.4,36));
    const lado=uni(cruz(d,Zd));add('abracadeira','preto',J(anel(c,d,19.6,22,-9,9,.6,44),...LD.map(q=>placa([[20,-8,1],[35,-8,1],[35,8,1],[20,8,1]],q*5-1.3,q*5+1.3,{ch:.4}).move(p=>soma(soma(soma(c,lado,p[0]),d,p[1]),cruz(d,lado),p[2])))),36);add('paraf_abracadeira','zinco',J(parafuso(soma(soma(c,lado,28),cruz(d,lado),6.5),cruz(d,lado),5,5),cil(soma(soma(c,lado,28),cruz(d,lado),-14),soma(soma(c,lado,28),cruz(d,lado),8),3,12)),36)}
  /* protetor de dentro: calha por baixo da frente do silencioso */
  {const g0=-2.75,g1=-.35,P=(s,t,k)=>{const x=mix(262,440,s),b=Math.min(1,Math.min(s,1-s)*9),g=mix(g0,g1,t),e=.12*(1-b);return EE(x,mix(g0+e,g1-e,t),rm(x)+7+k)},m=J(grade((s,t)=>P(s,t,2),26,30),grade((s,t)=>P(s,t,0),26,30));
    for(const t of [0,1])m.junta(grade((s,k)=>P(s,t,k*2),26,1));for(const s of [0,1])m.junta(grade((t,k)=>P(s,t,k*2),30,1));add('protetor_frente','preto',m,40);
    add('paraf_protetor_frente','zinco',J(...[[285,-.6],[415,-.6]].map(([t,g])=>allen(EE(t,g,rm(t)+9),uni(sub(EE(t,g,60),EE(t,g,50))),5))))}
  return out;
}
/* O que sai do conjunto comum (rolante e motor) porque está aqui, peça por peça */
export const TROCA_LAT=/^r_(pedaleira(_garupa)?-?1|pedal_freio|mola_freio|cavalete|escape_curva|motor_pedal)$/;
