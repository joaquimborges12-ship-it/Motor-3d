// Laterais da Bros 160 de 2015 a 2021 peça por peça: pedaleiras, pedais e cavalete.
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
    const olho=(u,v,r)=>{const c=G(u,v,118);return J(anel(c,Zd,4.5,r,-3.5,3.5,.8,28))},sup=J(tubo(em([[699,853,118],[684,859,119],[655,880,122],[628,900,127],[617,914,131]]),6.8,{lados:16}),tubo(em([[741,898,118],[700,913,120],[655,925,125],[632,930,130],[616,924,134]]),6.8,{lados:16}),olho(699,849,11),olho(749.4,895.6,11));
    sup.junta(placa(plano([[741,892],[747,886],[756,892],[753,902],[742,904]],118),115.5,120.5,{ch:1}));
    sup.junta(loc(J(...LD.map(q=>placa(contorno([[-10,-9],[-10,9],[6,9],[11,0],[6,-9]],4),-2.4,2.4,{ch:.7}).move(p=>[p[0],q*12+p[2],p[1]])),placa([[-14,-14,1],[-14,14,1],[-9,14,1],[-9,-14,1]],-9,9,{ch:1}))));
    const comum=tubo(em([[626,908,129],[631,893,130],[622,880,130],[600,867,129],[596,858,128],[612,850,128],[642,849,128],[652,855,128],[646,865,128],[624,879,127]]),3.3,{lados:10,passo:7});
    par('suporte_garupa','preto_brilho',J(sup,comum),40);
    par('paraf_garupa','zinco',J(...[[699,849],[749.4,895.6]].map(([u,v])=>{const c=G(u,v,118);return J(parafuso([c[0],c[1],122],Zd,6.5,7),cil([c[0],c[1],84],[c[0],c[1],122],4,14))})),36)}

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
  {const a=G(847,1013,-106),c=[a[0]+58,11,-236],d=uni(sub(c,a)),ex=uni(cruz(d,[1,0,0])),fr=cruz(ex,d),L=norma(sub(c,a)),R=(m)=>m.move(p=>soma(soma(soma(a,d,p[1]),fr,p[0]),ex,p[2])),ez=ex[2]<0?1:-1;
    const pt=(t,f=0,e=0)=>soma(soma(soma(a,d,t),fr,f),ex,e);
    const m=J(...LD.map(q=>R(placa(contorno([[-13,0],[-9,-10],[0,-13.5],[9,-10],[13,0],[12,28],[8,46],[-8,46],[-12,28]],4),q*8-2.5,q*8+2.5,{ch:.8}))),tubo([pt(34),pt(90),pt(L-60),pt(L+3)],q=>mix(13,9.6,q),{lados:28}),cil(pt(38),pt(50),14,24));
    m.junta(cil(pt(L*.4),pt(L*.4,0,19*ez),4.2,14)).junta(cil(pt(L*.4,0,19*ez),pt(L*.4,0,21*ez),7,16));
    /* sapata deitada no chão e a orelha da borracha */
    const sap=contorno([[-22,-17],[0,-20],[24,-17],[33,-2],[26,14],[4,18],[-20,15],[-27,0]],3);m.junta(placa(sap,-3.5,3.5,{ch:1.4}).move(p=>[c[0]+p[0],c[1]-6+p[2]+(p[0]>22?(p[0]-22)*.55:0),c[2]-3+p[1]]));
    m.junta(R(placa(contorno([[-25,L-46,1],[-6,L-54,1],[-6,L-14,1],[-23,L-16,1]],4),-2,2,{ch:.6})));
    add('cavalete','preto',m,36);
    add('borracha_cavalete','borracha',R(placa(contorno([[-27,L-48],[-12,L-50],[-11,L-20],[-18,L-7],[-33,L-3],[-36,L-11],[-28,L-22]],4),3,15,{ch:2})),36);
    add('paraf_borracha_cavalete','zinco',J(parafuso(pt(L-34,-19,ez>0?15:15),ex,5,6),cil(pt(L-34,-19,-6),pt(L-34,-19,15),3,12)));
    add('paraf_cavalete','zinco',J(cil(pt(0,0,-14),pt(0,0,14),6,24),parafuso(pt(0,0,10.5),ex,8,8),torno(pt(0,0,-10.5),[-ex[0],-ex[1],-ex[2]],[[13,0],[13,1.5],[9.5,2.5]],26),torno(pt(0,0,-10.5),[-ex[0],-ex[1],-ex[2]],[[9.5,1],[9.5,9],[8.5,10],[0,10]],6)),36);
    const g=G(858,999,-112);add('mola_cavalete','mola_aco',mola([g[0],g[1],g[2]-6],pt(L*.4,0,18*ez),7.6,1.7,17,.16),60);
    /* orelha soldada no quadro */
    add('olhal_cavalete','preto_brilho',J(R(placa(contorno([[-12,-34],[-13,0],[-8,10],[0,13],[8,10],[13,0],[14,-34]],4),-5,5,{ch:1})),cil([g[0],g[1],-92],[g[0],g[1],-120],4,14),torno([g[0],g[1],-119],[0,0,-1],[[4,0],[6.5,1],[6.5,3],[0,3]],16)))}

  return out;
}
/* O que sai do conjunto comum (rolante e motor) porque está aqui, peça por peça */
export const TROCA_LAT=/^r_(pedaleira(_garupa)?-?1|pedal_freio|mola_freio|cavalete|motor_pedal)$/;
