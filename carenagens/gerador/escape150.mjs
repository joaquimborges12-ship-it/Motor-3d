// Escapamento da Bros 150: silencioso do lado direito, ponteira, curva e os dois protetores. Medidas em px da foto lateral da 2009 (G09); larguras pelas fotos de trás e pela peça solta.
import {tubo,cil,torno,placa,grade,painel,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz,norma,dot} from './geo.mjs';
import {G09} from './traseira150.mjs';
const TAU=2*Math.PI,LD=[1,-1],Zd=[0,0,1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const anel=(o,d,ri,re,a,b,ch=.6,n=40)=>torno(o,d,[[ri,a+ch],[ri+ch,a],[re-ch,a],[re,a+ch],[re,b-ch],[re-ch,b],[ri+ch,b],[ri,b-ch],[ri,a+ch]],n);
/* Linha lisa por pontos [x,y,z,raio], cada um com os dois lados do tubo: x para fora da moto, y para cima */
export function trilho(pts,passo=6){
  const c=[],n=pts.length;for(let i=0;i<n-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2,k=Math.max(2,Math.ceil(norma(sub(p2,p1))/passo));
    for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;c.push([0,1,2,3].map(e=>.5*(2*p1[e]+(p2[e]-p0[e])*t+(2*p0[e]-5*p1[e]+4*p2[e]-p3[e])*t2+(3*p1[e]-p0[e]-3*p2[e]+p3[e])*t3)))}}
  c.push(pts[n-1]);let a=[0,0,1];return c.map((p,i)=>{const d=uni(sub(c[Math.min(i+1,c.length-1)].slice(0,3),c[Math.max(i-1,0)].slice(0,3)));a=uni(soma(a,d,-dot(a,d)));return {p:p.slice(0,3),r:p[3],x:a,y:cruz(d,a),d}});
}
const em=(q,g,r)=>soma(soma(q.p,q.x,r*Math.cos(g)),q.y,r*Math.sin(g));
export const varre=(q,lados=40)=>grade((s,t)=>{const k=q[Math.round(s*(q.length-1))];return em(k,t*TAU,k.r)},q.length-1,lados,{tampa:true});
/* Meia-cana por fora do tubo: folga(s) e abertura(s) em radianos, de s=0 a 1 */
export function meiaCana(q,folga,abre,esp=1.8){
  const n=q.length-1,P=(s,t,k)=>{const o=q[Math.round(s*n)],[a,b]=abre(s),g=mix(a,b,t);return em(o,g,o.r+folga(s,g)+k)},m=J(grade((s,t)=>P(s,t,esp),n,36),grade((s,t)=>P(s,t,0),n,36));
  for(const t of [0,1])m.junta(grade((s,k)=>P(s,t,k*esp),n,1));for(const s of [0,1])m.junta(grade((t,k)=>P(s,t,k*esp),36,1));return m;
}
/* Saída do cabeçote, medida no motor: centro da junta, para onde ela olha (15 graus para baixo) e os dois prisioneiros [altura, lado]. S(n,y,z): n para fora do motor */
const SO=[840.9,573.1,0],SD=[Math.cos(Math.PI/12),-Math.sin(Math.PI/12),0],PRIS=[[14.55,19.95],[-7.96,-21.05]],S=(n,y=0,z=0)=>[SO[0]+SD[0]*n-SD[1]*y,SO[1]+SD[1]*n+SD[0]*y,z];
/* meia volta por fora de um prisioneiro, em (z, y) */
const orelha=([y,z],r=8.6)=>{const g=Math.atan2(y,z);return [-1.45,-.8,0,.8,1.45].map(k=>[z+r*Math.cos(g+k),y+r*Math.sin(g+k)])};
/* A curva sai do cabeçote, desvia do tubo da frente do quadro, passa ao lado do cilindro, entra por dentro do quadro e sobe até o silencioso */
export const CURVA=[[...S(1.4),14],[856,569,1,14],[866,564.5,6,14],[874.5,558,17,14],[883,550,32,14.4],[890,542.5,50,15],[891,537.5,68,15.4],[884,535.5,86,15.5],[869,537,102,15.5],[848,541.5,112,15.5],[820,547.5,118,15.5],[776,556,119,15.5],[722,568,117,15.5],[675,575,111,15.5],[637,570,101,15.5],[604,553,86,15.5],[575,534,70,16],[545,526,60,17],[486,528,58,17.5],[417,542,62,18]];
/* modelo '2003': silencioso mais baixo e mais fino atrás, protetor curto e a chapinha de dois parafusos na curva */
export function escape150({protetor='escudo',modelo='2009'}={}){
  const v03=modelo==='2003';
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]);
  const e0=v03?[-166,763.7,108]:G09(103,210,117),e1=v03?[164.3,664.6,68]:G09(213,266,119),ed=uni(sub(e1,e0)),en=uni([-ed[1],ed[0],0]),ez=cruz(ed,en)[2]>0?cruz(ed,en):cruz(en,ed),EE=(t,g,r)=>soma(soma(soma(e0,ed,t),en,r*Math.sin(g)),ez,r*Math.cos(g)),RB=v03?43.5:47,L=345;
  const ei=(t,r)=>[...EE(t,0,0),r];
  add('escape','preto',varre(trilho([ei(2,RB),ei(90,RB),ei(200,RB),ei(L-28,RB),ei(L-6,RB-.5),ei(L+10,RB-7),ei(L+42,30),ei(L+58,23),ei(L+78,20.5),[...EE(L+104,0,0).map((v,i)=>v+[0,v03?-3:1,v03?2:-4][i]),20],v03?[350,563,62,19]:[349,560,88,19],v03?[386,549,63,18.4]:[386,549,72,18.4],[417,542,62,18]],7),64),40);
  /* ponteira de alumínio: ombro redondo, boca funda com o lábio virado para dentro */
  /* 2003: ponteira cromada e curta: aro reto rebitado, ombro, degrau e a saída menor com um tubo dentro */
  if(v03){add('ponteira','polido',torno(e0,ed,[[RB-1,16],[RB+1.2,15.4],[RB+1.5,13],[RB+1.5,-3.4],[RB+.6,-5],[41.6,-8.6],[37.6,-12.6],[33.4,-15.2],[31.6,-15.8],[31,-16.6],[30.6,-24.6],[29.8,-26],[28,-26.6],[26.6,-26],[26,-24],[26,-4]],84),30);
    add('boca_escape','furo',J(torno(e0,ed,[[26,-18],[25.4,-4],[0,-4]],48),torno(e0,ed,[[15,-4],[15,-19],[16.6,-20.4],[18.4,-19],[18.4,-4]],40)),36)}
  else {add('ponteira','aco_escovado',torno(e0,ed,[[RB-1,5],[RB+1.4,4.4],[RB+1.6,2],[RB+1.6,-5],[RB+.8,-11],[44.6,-19],[41.4,-28],[37,-36.5],[32,-43],[28,-46.4],[25,-47.4],[22.6,-46.8],[20.8,-44.6],[20,-41],[20,-26]],84),34);
  add('boca_escape','furo',J(torno(e0,ed,[[20,-34],[19.4,-10],[0,-10]],48),torno(e0,ed,[[10,-12],[10,-33],[11.4,-34.4],[13,-33],[13,-12]],40),anel(e0,ed,15.4,19.6,-26,-23,.8,48)),36)}
  add('rebites','zinco',J(...[.35,-1.3,3.3].map(g=>torno(EE(v03?6:-3,g,RB+.6),uni(sub(EE(-3,g,60),EE(-3,g,50))),[[5,0],[5,1.6],[3.6,3],[2.4,3],[2.4,1.6],[0,1.6]],20))));
  {const cord=(o,d,r,w=2.4)=>torno(o,d,Array.from({length:7},(_,i)=>[r-.6+2*Math.sin(i/6*Math.PI),mix(-w,w,i/6)]),64),m=J(cord(EE(L-4,0,0),ed,RB-.8),cord(EE(L+58,0,0),ed,23,2));
    /* orelhas do suporte e os apoios do protetor */
    m.junta(J(...LD.map(q=>placa([[-24,RB-3,1],[24,RB-3,1],[9,70],[-9,70]],q*10-1.5,q*10+1.5,{ch:.5}).move(p=>soma(soma(soma(soma(e0,ed,235),ed,p[0]),en,p[1]),ez,-24+p[2])))));
    for(const [t,g] of [[70,.95],[283,-.25]])m.junta(torno(EE(t,g,RB-2),uni(sub(EE(t,g,60),EE(t,g,50))),[[9,0],[9,5],[7,6],[0,6]],24));
    add('escape_solda','preto',m,40);
    const c=soma(soma(soma(e0,ed,235),en,61),ez,-24);add('coxim_escape','borracha',J(anel(c,Zd,6,13,-9,9,1.6,32),anel(c,Zd,6,9.5,-13,13,1,32)));
    add('paraf_escape','zinco',J(parafuso([c[0],c[1],c[2]+13.5],Zd,5.5,6),cil([c[0],c[1],c[2]-34],[c[0],c[1],c[2]+14],4,14)),36);
    add('suporte_escape','preto_brilho',J(placa(contorno([[-14,-13],[13,-13],[15,8],[26,44],[10,48],[-6,20]],4),-1.8,1.8,{ch:.6}).move(p=>[c[0]+p[0],c[1]+p[1],c[2]-16+p[2]])),40)}
  /* ---------- Protetor curto da 2003 a 2008: começa em bico atrás, alarga para a frente, tem a beirada de cima dobrada e a orelha com o furo ---------- */
  if(v03){const q=[];for(let t=34;t<=306;t+=4)q.push({p:EE(t,0,0),r:RB,x:ez,y:en,d:ed});
    const baixo=curva([[0,1.05],[.08,.82],[.3,.42],[.6,-.12],[.85,-.55],[1,-.68]]),cima=curva([[0,1.2],[.1,1.5],[.3,1.72],[1,1.86]]);
    /* folga: cresce para a frente, com uma quina comprida perto da dobra de cima */
    add('protetor_escape',protetor,J(meiaCana(q,(x,g)=>4+3*suave(0,.3,x)+3.4*Math.exp(-(((g-cima(x)+.42)/.16)**2))-3*suave(cima(x)-.22,cima(x),g),x=>[baixo(x),cima(x)],2),
      placa(contorno([[-13,-10],[13,-10],[14,6],[8,17],[-8,17],[-14,6]],4),-1.2,1.2,{ch:.4}).move(p=>soma(soma(soma(EE(276,Math.PI/2,RB+8),ed,p[0]),en,p[1]),ez,-10+p[2]))),32);
    const w=EE(276,Math.PI/2,RB+13);add('paraf_protetor','zinco',J(parafuso(soma(w,ez,-8.6),ez,5.5,5)))}
  else  {const dir=[.8911,.4538],TN=(u,v)=>{const a=u-103,b=v-210;return [(a*dir[0]+b*dir[1])*2.73,(a*dir[1]-b*dir[0])*2.73]};
    const topo=curva([[-22,64],[60,76],[117,82],[165,84],[220,85],[265,72],[298,60],[374,29],[470,-9]]),afina=curva([[-30,0],[290,0],[345,-5],[400,-20],[475,-42]]);
    const A=[171.5,226.5],B=[209.5,244.5],C=[183,255.5],ladoDe=(p,a,b)=>((b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]))/Math.hypot(b[0]-a[0],b[1]-a[1]);
    const z=(u,v)=>{const [t,n]=TN(u,v),T=topo(t),k=T-n; /* k: quanto falta para a beirada de cima */
      let q=n<0?Math.sqrt(Math.max(0,1-(n/64)**2)):Math.sqrt(Math.max(.02,1-(n/108)**2));let h=e0[2]+(e1[2]-e0[2])*t/L+55*q+afina(t);
      h-=11*(1-suave(0,15,k))+(k<0?-k*.4:0);
      /* asa: funda junto do rasgo, some para a frente */
      const p=[u,v],d1=ladoDe(p,A,B),d2=-ladoDe(p,A,C),d3=ladoDe(p,B,C);if(d1>-.8&&d2>-.6&&d3>-3){const f=suave(-.7,1.9,d1)*suave(-.3,.6,d2)*suave(-3,11,d3);h-=7.5*f*Math.max(0,1-d2/30)}
      /* nunca encosta no silencioso: folga mínima de 3 mm */
      const s=e0[2]+(e1[2]-e0[2])*t/L+(RB+3-24*suave(L-8,L+58,t))*Math.sqrt(Math.max(0,1-(n/(RB+3))**2)),a=h-s;return a>3?h:s+3*Math.exp(Math.max(-9,(a-3)/3))};
    const borda=[[107.4,187.5],[109.5,185.2],[118,186.6],[140,195.6],[155,203],[172,211],[189,219.6],[200,229],[210,240],[230,262.8],[245,279.8],[255.5,292,1],[251,293.8],[232,291.5],[216,287.4],[205,280.4],[180,260.5],[155,240.6],[130,222.8],[114,210.6],[108.2,204.5],[106.6,197]];
    const fio=(a,b,n)=>Array.from({length:n+1},(_,i)=>[mix(a[0],b[0],i/n),mix(a[1],b[1],i/n)]),quina=[];for(let t=-12;t<=440;t+=6){const n=topo(t)-14,a=t/2.73,b=n/2.73;quina.push([103+a*dir[0]+b*dir[1],210+a*dir[1]-b*dir[0]])}
    const P=(u,v)=>G09(u,v,z(u,v));
    add('protetor_escape',protetor,painel({borda,furos:[[[171.3,227.6,1],[174.6,230.6],[178.6,238],[183.4,254.6,1],[178.2,246.5],[174.2,237.5]],circulo(213.7,273.7,2.5,20)],P,h:2.1,dobra:.9,mm:2.73,aba:3,linhas:[[quina,2.6],[fio([A[0]-.26-.4,A[1]+.54-.2],[B[0]-.26,B[1]+.54],44),1.7]]}),32);
    const w=P(213.7,273.7);add('paraf_protetor','zinco',J(allen([w[0],w[1],w[2]-2],Zd,6.4),anel([w[0],w[1],w[2]-4],Zd,5,8.6,-1,1.4,.4,30)))}
  /* ---------- Curva, flange e junção com o silencioso ---------- */
  {const q=trilho(CURVA,6),m=varre(q,36);
    /* flange: chapa em volta do tubo com uma orelha em cada prisioneiro (a de baixo mais fina, para dar folga ao sensor de oxigênio), e o colarinho que aperta a junta. Desenhada em (z, y) */
    const fl=contorno([...orelha(PRIS[0]),[0,19.5],[-12,15.5],...orelha(PRIS[1],7.7),[0,-19.5],[12,-15.5]],2.5);
    m.junta(chapa(fl,[circulo(0,0,14.2,40),...PRIS.map(p=>circulo(p[1],p[0],4.5,18))],3.4,9).move(p=>S(p[2],p[1],p[0]))).junta(anel(SO,SD,13.8,16.6,1.4,4,.5,44));
    add('escape_curva','preto',m,48);
    add('junta_escape','metal',anel(SO,SD,13.6,16.5,-1.4,1.4,.5,44));
    /* arruela e porca em cada prisioneiro do motor, com a ponta da rosca para fora */
    add('porcas_escape','zinco',J(...PRIS.map(([y,z])=>J(anel(S(0,y,z),SD,4,7.4,10,11.4,.4,24),torno(S(0,y,z),SD,[[3.9,11.4],[6.9,11.4],[6.9,18],[6,19],[3.9,19]],6)))),36);
    /* abraçadeira que aperta a entrada do silencioso na curva */
    const a=[486,528,58],b=[417,542,62],e=uni(sub(b,a)),c=soma(b,e,-22);
    add('vedante_escape','grafite',anel(c,e,17.8,19.6,-15,-9,.4,36));const lado=uni(cruz(e,Zd)),k=lado[1]>0?-1:1;
    add('abracadeira','preto',J(anel(c,e,19,21.6,-9,9,.6,44),...LD.map(s=>placa([[19,-8,1],[34,-8,1],[34,8,1],[19,8,1]],s*5-1.3,s*5+1.3,{ch:.4}).move(p=>soma(soma(soma(c,lado,k*p[0]),e,p[1]),Zd,p[2])))),36);
    add('paraf_abracadeira','zinco',J(parafuso(soma(soma(c,lado,k*27),Zd,6.5),Zd,5,5),cil(soma(soma(c,lado,k*27),Zd,-13),soma(soma(c,lado,k*27),Zd,8),3,12)),36);
    /* os protetores ficam sempre para fora da moto, seja qual for a volta que a curva deu antes */
    const fora=l=>l.map(o=>{const x=uni(soma(Zd,o.d,-o.d[2]));return {...o,x,y:cruz(o.d,x)}});
    /* 2003: chapinha curta, presa por dois parafusos */
    if(v03){const i0=q.findIndex(o=>o.p[0]<800&&o.p[2]>100),i1=q.findIndex(o=>o.p[0]<640),k=fora(q.slice(i0,i1+1)),n=k.length-1,ab=x=>{const w=.95*Math.sqrt(Math.max(.02,1-Math.abs(2*x-1)**5));return [-w,w]};
      add('protetor_curva','preto',meiaCana(k,()=>1.6,ab,2),34);add('paraf_curva','zinco',J(...[.13,.87].map(x=>{const o=k[Math.round(x*n)];return parafuso(em(o,0,o.r+3.3),o.x,5.4,4.6)})));return out}
    /* protetor da curva: meia-cana larga com um parafuso em cada ponta, mais estreita na frente */
    const i0=q.findIndex(o=>o.p[0]<846&&o.p[2]>100),i1=q.findIndex(o=>o.p[0]<598&&o.p[2]<95),s=fora(q.slice(i0,i1+1)),n=s.length-1,ab=x=>{const w=curva([[0,.9],[.05,1.35],[.16,1.75],[.9,1.8],[1,1.5]])(x);return [-w*.92,w]};
    const quina=g=>5.6*Math.exp(-(((g-.95)/.3)**2))+4.2*Math.exp(-(((g+.95)/.32)**2));
    const furo=[.2,.88].map(x=>Math.round(x*n)/n),fundo=(x,g)=>furo.reduce((a,f)=>a+Math.exp(-((((x-f)*n*6/9)**2+(g*22/9)**2)**2)),0);
    add('protetor_curva','plastico_preto',meiaCana(s,(x,g)=>curva([[0,2],[.08,5],[.3,6.4],[.9,7],[1,6]])(x)+quina(g)*Math.min(1,x*8)-3.6*fundo(x,g),ab),34);
    add('paraf_curva','zinco',J(...furo.map(x=>{const o=s[Math.round(x*n)];return J(allen(em(o,0,o.r+4.4),o.x,5.6),anel(em(o,0,o.r+3.6),o.x,5,8.4,-1,1.2,.3,28))})))}
  return out;
}
export const TROCA_ESC=/^r_(escape|ponteira|boca_escape|rebites|protetor_escape|paraf_protetor|protetor_curva|paraf_curva|escape_curva)$/;
