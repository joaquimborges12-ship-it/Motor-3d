// O que não é carenagem: rodas, garfo, guidão, motor, quadro, escapamento. Medidas tiradas de foto lateral de estúdio.
import Delaunator from 'delaunator';
import {tubo,cil,torno,placa,caixa,grade,painel,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz,dentro} from './geo.mjs';
import {motorDeFora} from './motor.mjs';
/* Ponto da foto (2000 px de largura) para mm, descontando a perspectiva: z é a distância do meio da moto. */
export const G=(u,v,z=0)=>{const k=1.319*(1-Math.abs(z)/3250);return [678+(u-950)*k,1090+(400-v)*k,z]};
const Zd=[0,0,1],TAU=2*Math.PI;
/* `sanfona`: bengalas com sanfona; `canela`: material da parte de baixo da bengala; `espelho`: 'redondo' ou 'angular'; `escape`: '2015', '2025' (capa inteira) ou '2003'; `serie`: '160' ou '150' (motor, freio traseiro a tambor, painel de ponteiro e escapamento); `colo`: quanto o tubo da direção fica à frente das bengalas; `apoioGarupa`: braços da pedaleira de trás junto com o quadro; `escora`: tubo inclinado do quadro de trás, que na 2022 apareceria no vão acima do silencioso; `tamPisca`: tamanho dos piscas (1 = os da 2015); `piscas`: [nome,[x,y],z,sentido] de cada par. */
/* Ponto da foto da 2025 para o da foto da 2022, para reaproveitar o que foi medido nela */
const p25=([u,v,q])=>[950+(u-701.5)*2.07/1.319,400+(443-(480-v)*2.1)/1.319,q];
/* O mesmo para a foto da 150 de 2009 */
const p09=([u,v,q])=>[950+(u-399)*2.837/1.319,400+(522-(300-v)*2.837)/1.319,q];
/* E para a foto da 125 de 2003 */
const p03=([u,v,q])=>[950+(u-502)*2.4/1.319,400+(522-(382-v)*2.4)/1.319,q];
export function rolante({centroMotor=[735,408],bocaDuto=null,X,Y,p3,poe,sanfona=false,canela='fundido_liso',espelho='redondo',escape='2015',serie='160',carburador=false,polia25=false,colo=38,apoioGarupa=true,eixoBalanca=true,escora=true,recuoPainel=[0,0],cabos=1,lentePisca='cristal',mangueiras='baixo',guidaoMat='preto_brilho',mesaMat='mesa',tamPisca=1,chaveFrente=0,piscas=[['f',[X(683),Y(683,161)],150,1],['t',[X(137),Y(137,219)],104,-1]]}){
  const out=[],J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m},add=(id,mat,m,a)=>out.push(poe('r_'+id,mat,m,a));
  const LD=[1,-1],em=(l,z)=>l.map(p=>G(p[0],p[1],p[2]??z)),plano=(l,z)=>l.map(p=>{const q=G(p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});

  /* ---------- Pneu: carcaça, blocos da banda de rodagem e faixa lateral com relevo ---------- */
  function pneu(nome,c,R,w,aro,passos){
    const h=R-aro,pf=contorno([[0,R-7],[w*.3,R-8.5],[w*.62,R-14.5],[w*.86,R-25],[w*.97,R-38],[w,aro+h*.5],[w*.95,aro+h*.3],[w*.8,aro+h*.12],[w*.66,aro+2],[w*.6,aro-3]],3,false);
    const per=[...[...pf].reverse().map(p=>[p[1],-p[0]]),...pf.slice(1).map(p=>[p[1],p[0]])];
    const m=J(torno(c,Zd,per,128)),ac=[0];for(let i=1;i<pf.length;i++)ac.push(ac[i-1]+Math.hypot(pf[i][0]-pf[i-1][0],pf[i][1]-pf[i-1][1]));
    const L=ac[pf.findIndex(p=>p[1]<R-41)],em2=l=>{const s=Math.sign(l)||1,q=Math.abs(l);let i=0;while(i<ac.length-2&&ac[i+1]<q)i++;const t=(q-ac[i])/(ac[i+1]-ac[i]),a=pf[i],b=pf[i+1],n=uni([a[1]-b[1],b[0]-a[0],0]);return [s*mix(a[0],b[0],t),mix(a[1],b[1],t),s*n[0],n[1]]};
    const P=(ang,l,alt)=>{const [z,r,nz,nr]=em2(l),q=r+nr*alt;return [c[0]+q*Math.cos(ang),c[1]+q*Math.sin(ang),z+nz*alt]};
    /* Dois desenhos por passo: gomo do meio em flecha e gomo do ombro, com o outro lado defasado */
    const meio=[[.05,.03],[.56,.03],[.74,.2],[.97,.36],[.84,.5],[.6,.42],[.34,.4],[.2,.22]],ombro=[[.14,.52],[.36,.5],[.62,.53],[.86,.62],[.76,.8],[.8,1],[.2,1],[.24,.8]],friso=[[.93,.7],[1.05,.66],[1.12,.9],[1.02,.93]];
    const pa=TAU/passos;
    for(const s of LD)for(let k=0;k<passos;k++)for(const g of [meio,ombro,friso]){
      const f=q=>[(k+q[0]+(s<0?.5:0))*pa,s*q[1]*L],b=[];for(let i=0;i<g.length;i++){const p=g[i],q=g[(i+1)%g.length],n=2;for(let j=0;j<n;j++)b.push([mix(p[0],q[0],j/n),mix(p[1],q[1],j/n)])}
      const alt=g===friso?4.5:7,c0=[g.reduce((a,p)=>a+p[0],0)/g.length,g.reduce((a,p)=>a+p[1],0)/g.length],enc=b.map(p=>[mix(p[0],c0[0],.05),mix(p[1],c0[1],.05)]);
      const mio=[];for(let x=.1;x<1.1;x+=.16)for(let y=.08;y<1;y+=.1){const p=[x,y];if(dentro(p,enc.map(q=>[mix(q[0],c0[0],.25),mix(q[1],c0[1],.25)])))mio.push(p)}
      const top=[...enc,...mio],o=m.v.length,n=b.length;
      for(const p of b)m.ponto(P(...f(p),-1));for(const p of b)m.ponto(P(...f(p),alt-1));for(const p of top)m.ponto(P(...f(p),alt));
      for(let r=0;r<2;r++)for(let i=0;i<n;i++){const j=(i+1)%n,A=o+r*n+i,B=o+r*n+j;m.t.push(...(s<0?[[A,B,B+n],[A,B+n,A+n]]:[[A,B+n,B],[A,A+n,B+n]]))}
      const T=Delaunator.from(top).triangles;for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]];if(!dentro([(top[t[0]][0]+top[t[1]][0]+top[t[2]][0])/3,(top[t[0]][1]+top[t[1]][1]+top[t[2]][1])/3],enc))continue;const [x,y,z]=t.map(q=>top[q]),ccw=(y[0]-x[0])*(z[1]-x[1])-(y[1]-x[1])*(z[0]-x[0])>0;m.t.push((ccw!==(s>0))?[o+2*n+t[0],o+2*n+t[1],o+2*n+t[2]]:[o+2*n+t[0],o+2*n+t[2],o+2*n+t[1]])}
    }
    add('pneu_'+nome,'pneu',m,32);
    /* faixa com a medida do pneu, 0,4 mm para fora da lateral */
    for(const s of LD){const i0=pf.findIndex(p=>p[1]<aro+h*.52),i1=pf.findIndex(p=>p[1]<aro+h*.17),f=grade((a,b)=>{const i=i0+Math.round(b*(i1-i0)),q=pf[i],t=a*TAU;return [c[0]+q[1]*Math.cos(t),c[1]+q[1]*Math.sin(t),s*(q[0]+.5)]},120,i1-i0);
      f.uv=f.uv.map(([a,b])=>[s>0?1-a:a,1-b]);if(s<0)f.t=f.t.map(([a,b,d])=>[a,d,b]);add('faixa_pneu_'+nome+(s>0?'_d':'_e'),'faixa_'+nome,f,60)}
  }
  function roda(nome,c,R,w,aro){
    const l=nome==='diant'?27:33;
    const perf=[[aro+4,-l+3],[aro+5,-l+1],[aro+4,-l-.5],[aro+1.5,-l],[aro-2,-l+2],[aro-7,-l+3],[aro-9,-l+6],[aro-9.5,-l+12],[aro-14,-l+17],[aro-16,-5],[aro-16,5],[aro-14,l-17],[aro-9.5,l-12],[aro-9,l-6],[aro-7,l-3],[aro-2,l-2],[aro+1.5,l],[aro+4,l+.5],[aro+5,l-1],[aro+4,l-3]];
    add('aro_'+nome,'polido',torno(c,Zd,perf,128),40);
    const s=new Malha(),nip=new Malha(),hr=nome==='diant'?59:62,fz=nome==='diant'?[-24,30]:[-30,30];
    for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=(i%4<2?1:-1),z=fz[la],ga=g+cr*.86+(cr>0?-.04:.04),h=[c[0]+hr*Math.cos(ga),c[1]+hr*Math.sin(ga),z+cr*3.4],r=[c[0]+(aro-15)*Math.cos(g),c[1]+(aro-15)*Math.sin(g),(la?1:-1)*4],d=uni(sub(r,h));
      s.junta(cil(h,r,1.75,7));nip.junta(cil(soma(r,d,-13),soma(r,d,-1),3,8)).junta(torno(soma(r,d,-3),d,[[3,0],[5,2],[5,5]],10));s.junta(torno(h,[0,0,cr],[[0,3.4],[3.2,2.2],[3.6,0]],8))}
    add('raios_'+nome,'inox',s,70);add('niples_'+nome,'zinco',nip,40);
    add('valvula_'+nome,'borracha',J(cil([c[0]+2,c[1]-aro+15,0],[c[0]+2,c[1]-aro+48,0],4.2,12,4)));
    /* cubo: dois flanges furados e o miolo */
    const cb=new Malha(),fl=(z,r,ri)=>{const fu=Array.from({length:18},(_,i)=>circulo(c[0]+hr*Math.cos(i/18*TAU),c[1]+hr*Math.sin(i/18*TAU),2.6,8));return chapa(circulo(c[0],c[1],r,72),[circulo(c[0],c[1],ri,48),...fu],z-2.6,z+2.6)};
    if(nome==='diant'){cb.junta(fl(30,67,50)).junta(fl(-24,67,40)).junta(torno(c,Zd,[[50,32.6],[51,27],[49,24],[44,18],[32,10],[29,-10],[36,-20],[40,-21]],56)).junta(torno(c,Zd,[[50,32.6],[47,34],[45,31],[40,30],[34,33],[25,35],[23,40],[16,41]],56));
      for(let i=0;i<6;i++){const g=i/6*TAU;cb.junta(placa([[20,-2,1],[47,-2.6,1],[47,2.6,1],[20,2,1]],31,36,{passo:99,ch:.8}).move(p=>[c[0]+p[0]*Math.cos(g)-p[1]*Math.sin(g),c[1]+p[0]*Math.sin(g)+p[1]*Math.cos(g),p[2]]))}}
    else cb.junta(fl(30,70,40)).junta(fl(-30,70,40)).junta(torno(c,Zd,[[41,33],[40,28],[34,22],[31,0],[34,-22],[40,-28],[52,-33],[54,-46],[50,-50],[26,-52]],56)).junta(torno(c,Zd,[[41,33],[38,40],[30,43],[20,44]],48));
    add('cubo_'+nome,'fundido',cb,34);
    /* disco com furos alternados e o miolo preto que segura ele no cubo */
    const D=nome==='diant'?120:110,ri=nome==='diant'?79:76,dz=nome==='diant'?-52:60,fu=[];for(let i=0;i<12;i++)for(const [r,o] of [[D-8,0],[D-18,.34],[D-29,.67]])fu.push(circulo(c[0]+r*Math.cos((i+o)/12*TAU),c[1]+r*Math.sin((i+o)/12*TAU),4,14));
    add('disco_'+nome,'disco',chapa(circulo(c[0],c[1],D,140),[circulo(c[0],c[1],ri,100),...fu],dz-2,dz+2),30);
    const na=nome==='diant'?6:3,ab=nome==='diant'?.2:.5,mi=[];for(let i=0;i<na;i++){const g=(i+.3)/na*TAU;for(let k=0;k<=4;k++){const a=mix(-ab,ab,k/4);mi.push([c[0]+(ri+4)*Math.cos(g+a),c[1]+(ri+4)*Math.sin(g+a)])}for(let k=1;k<6;k++){const a=mix(ab,TAU/na-ab,k/6);const r=nome==='diant'?46:62;mi.push([c[0]+r*Math.cos(g+a),c[1]+r*Math.sin(g+a)])}}
    const s2=Math.sign(dz);add('miolo_disco_'+nome,'preto',chapa(mi,[circulo(c[0],c[1],30,32)],dz-s2*5-2,dz-s2*5+3.2),30);
    const pb=new Malha();for(let i=0;i<na;i++){const g=(i+.3)/na*TAU;pb.junta(allen([c[0]+(ri-5)*Math.cos(g),c[1]+(ri-5)*Math.sin(g),dz+s2*-1],[0,0,s2],6))}add('paraf_disco_'+nome,'zinco',pb);
  }
  const ct=[0,310,0],cd=[1356,321,0];
  pneu('tras',ct,315,56,222,30);roda('tras',ct,315,56,222);pneu('diant',cd,321.5,46,247,34);roda('diant',cd,321.5,46,247);

  /* ---------- Garfo ---------- */
  const fa=[995,988],fb=[1200,574],fd=uni([fb[0]-fa[0],fb[1]-fa[1],0]),fn=[-fd[1],fd[0]],F=(t,o=0,z=0)=>[fa[0]+fd[0]*t+fn[0]*o,fa[1]+fd[1]*t+fn[1]*o,z],T1=Math.hypot(fb[0]-fa[0],fb[1]-fa[1]);
  for(const s of LD){const z=95*s;/* em anéis curtos: só com as pontas, que ficam escondidas na sombra, o tubo inteiro saía escuro */add('bengala'+s,'polido',J(grade((a,t)=>F(mix(-42,T1+30,a)+0,15.5*Math.cos(t*TAU),z+15.5*Math.sin(t*TAU)),Math.round((T1+72)/10),32),torno(F(-42,0,z),[-fd[0],-fd[1],0],[[15.5,0],[14.5,2],[10,2],[9.5,-1],[0,-1]],24)));
    const r=curva([[0,24.5],[.03,24.5],[.05,23],[.5,22.5],[.82,22.5],[.9,24],[.96,23],[1,18]]);
    add('canela'+s,canela,J(tubo([F(T1,0,z),F(T1+345,0,z)].flatMap((p,i,a)=>i?Array.from({length:24},(_,k)=>[0,1,2].map(e=>mix(a[0][e],a[1][e],(k+1)/24))):[p]),r,{lados:36,passo:99}),
      cil([cd[0],cd[1],z-16*s],[cd[0],cd[1],z+15*s],17.5,28),placa(contorno([[1356-15,321-14],[1356+4,321-17],[1356+17,321],[1356+4,321+18],[1322,338],[1312,312]],5).map(p=>p),z-13,z+13,{ch:3})));
    add('guarda_po'+s,'borracha',torno(F(T1,0,z),[-fd[0],-fd[1],0],[[25.5,-14],[26,-12],[26,2],[24,6],[18,9],[16,9]],32));
    if(sanfona){const n=17,t0=152,t1=T1-2,pf=[[17,T1-t0+4],[24,T1-t0+3],[24,T1-t0-6]];for(let i=n-1;i>=0;i--){const h=(i+.5)*(t1-t0-8)/n,k=mix(31,28.5,i/n);pf.push([k-8,h+8.6],[k-1.5,h+1.8],[k,h],[k-1.5,h-1.8])}pf.push([26,-4],[27.5,-6],[27.5,-20],[24,-20]);add('sanfona'+s,'borracha',torno(F(T1,0,z),[-fd[0],-fd[1],0],pf,40),40)}
    add('porca_eixo'+s,'zinco',J(parafuso([cd[0],cd[1],z+15*s],[0,0,s],11,9),parafuso(F(T1+318,-14,z+20*s),[0,0,s],4,4)))}
  const mesa=(t,e,l,cor)=>{const lo=[[-150,0],[-128,20],[-95,25],[-62,19],[-32,24],[0,40],[32,24],[62,19],[95,25],[128,20],[150,0]].map(p=>[p[0]*(l/150)*.86,p[1]]);const b=[...lo,...lo.slice(1,-1).reverse().map(p=>[p[0],p[1]>30?-46:-p[1]-(Math.abs(p[0])<60?14:0)])];
    return placa(b,-e/2,e/2,{passo:9,ch:2.5}).move(p=>{const q=F(t+p[2],p[1]);return [q[0],q[1],p[0]]})};
  add('mesa_cima',mesaMat,J(mesa(-22,24,146)),36);add('mesa_baixo','preto',J(mesa(120,30,146),cil(F(-20,38),F(135,38),25,28)),36);
  { const pm=new Malha(),n=[-fd[0],-fd[1],0];pm.junta(chaveFrente?torno(F(-34,-22),n,[[16,0],[16,3],[14,4],[14,12],[12,14],[6,14],[5,11],[0,11]],6):parafuso(F(-36,38),n,14,9));for(const s of LD){pm.junta(parafuso(F(-22,-14,s*124),[0,0,s],6,6)).junta(parafuso(F(120,-14,s*124),[0,0,s],6,6))}add('paraf_mesa','zinco',pm)}
  /* pinça da frente, suporte e mangueiras */
  const pin=plano([[1348,965],[1362,955],[1385,953],[1398,962],[1400,985],[1392,1010],[1372,1018],[1356,1012],[1352,990]],-60);
  add('pinca','fundido',J(placa(pin,-84,-56,{ch:6}),placa(pin.map(p=>[p[0]+2,p[1]]),-50,-34,{ch:4}),torno(G(1374,985,-84),[0,0,-1],[[24,-2],[24,6],[21,9],[0,9]],32),placa(plano([[1358,925],[1372,918],[1392,915],[1410,935],[1405,960],[1380,962],[1362,950]],-62),-68,-60,{ch:1.5})));
  add('paraf_pinca','zinco',J(parafuso(G(1370,932,-68),[0,0,-1],6),parafuso(G(1366,1004,-84),[0,0,-1],5)));
  /* nas 150 a carenagem começa mais para trás: os cabos descem mais perto da coluna */
  const cb=l=>em(l.map(([u,v,z])=>[u>1180?1180+(u-1180)*cabos:u,v,z]));
  /* nas 160 as mangueiras passam por baixo do painel e sobem por fora dele até o cilindro do freio */
  const porFora=k=>mangueiras==='cima'?[[1062,960,-116-k*.4],[1050,1080,-122-k*.4],[1040,1168-k*.8,-96],[1036,1200-k,-30],[1024,1204-k,50],[990,1180-k,120],[940,1142-k*.6,168],[896,1124-k*.6,192]]:[[1078,962-k,-104+k*.6],[1088,980-k,-50],[1088,990-k,40],[1062,1022-k,108+k*.5],[1000,1088-k*.6,146+k*.5],[940,1122-k*.4,172],[896,1122-k*.6,192]];
  add('mangueira','borracha',J(tubo([...em([[1350,958,-66],[1346,930,-80],[1356,900,-100],[1375,880,-122]]),F(150,-26,-128),F(30,-30,-124),...(serie==='160'?porFora(0):cb([[1215,340,-60],[1185,285,-5],[1150,300,60],[1150,340,130],[1150,350,205]]))],5,{lados:10}),tubo([...em([[1395,880,-118]]),F(120,-32,-116),F(20,-40,-108),...(serie==='160'?porFora(11):cb([[1222,352,-40],[1188,292,10],[1160,318,90],[1158,350,205]]))],4,{lados:10}),
    tubo([...em([[1405,1000,30],[1390,960,60],[1375,900,80]]),F(160,-24,122),F(20,-28,112),...em([[1228,420,60]])],3.6,{lados:8})),70);

  /* ---------- Guidão, manoplas, comandos e cabos ---------- */
  const gc=[966,1056],barra=[[804,1112,392],[838,1119,300],[868,1125,215],[915,1112,150],[950,1072,92],[966,1056,56],[966,1056,0]];
  add('guidao',guidaoMat,tubo([...barra,...barra.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])],11.2,{lados:20,passo:10}));
  { const cl=new Malha(),pc=new Malha();for(const s of LD){const z=44*s;cl.junta(placa(contorno([[-20,-16],[20,-16],[22,0],[20,14],[8,20],[-8,20],[-20,14],[-22,0]],6),z-14,z+14,{ch:3}).move(p=>[gc[0]+p[0]*.94-p[1]*.34,gc[1]+p[0]*.34+p[1]*.94,p[2]])).junta(cil([gc[0],gc[1]-8,z],[F(-30,42)[0],F(-30,42)[1],z],17,24));
      for(const o of [-14,14])pc.junta(parafuso([gc[0]+o*.94-19*.34,gc[1]+o*.34+19*.94,z],[-.34,.94,0],5,6))}add('fixa_guidao',mesaMat,cl,36);add('paraf_guidao','zinco',pc)}
  for(const s of LD){
    const a=[804,1112,388*s],b=[842,1120,268*s],d=uni(sub(a,b)),L=122,x=uni(cruz(d,[0,1,0])),y=cruz(d,x),at=(t,r,g)=>soma(soma(soma(b,d,t),x,r*Math.cos(g)),y,r*Math.sin(g));
    add('manopla'+s,'borracha',J(grade((u,v)=>{const t=u*L,g=v*TAU;let r=16.4;if(t<6)r=mix(17,21,suave(0,3,t));else if(t>L-5)r=mix(18.5,15,suave(L-5,L,t));else{const li=suave(.14,.24,Math.abs(((t-6)/9)%1-.5)),co=suave(.1,.2,Math.abs((g/TAU*10)%1-.5));r+=1.5*Math.min(1,li)*Math.min(1,co)*(Math.abs(Math.sin(g+.6))>.25?1:0)}return at(t,r,g)},112,60),torno(soma(b,d,L-1),d,[[15,0],[15.5,3],[17,5],[17,17],[14.5,20],[0,20.5]],28)),40);
    /* caixa dos botões, manete e suporte */
    const cx=soma(b,d,-22),loc=p=>soma(soma(soma(cx,d,p[2]),[1,0,0],p[0]),[0,1,0],p[1]);
    const cxm=J(placa(contorno([[-22,-26],[14,-30],[24,-18],[26,6],[16,24],[-10,26],[-24,14]],7),-20,16,{ch:5}).move(loc),placa(contorno([[-18,-20],[16,-22],[22,0],[12,18],[-12,18],[-20,4]],7),-34,-18,{ch:4}).move(loc));
    add('comando'+s,'preto',cxm,40);
    add('botoes'+s,s>0?'botao_vermelho':'botao',J(caixa([-26,14,-4],[7,10,14],2).move(loc)));add('botoes2'+s,'botao',J(caixa([-25,-6,-2],[8,11,18],2.5).move(loc),caixa([-24,-20,2],[7,7,11],2).move(loc)));
    const mz=soma(b,d,-58),lm=p=>soma(soma(soma(mz,d,p[2]),[1,0,0],p[0]),[0,1,0],p[1]);
    add('suporte_manete'+s,'preto',J(placa(contorno([[-16,-16],[10,-18],[44,-22],[52,-10],[40,0],[14,17],[-12,17]],7),-14,14,{ch:3}).move(lm),...(s>0?[caixa([20,32,-8],[46,30,62],5).move(lm),caixa([20,49,-8],[50,6,68],2).move(lm)]:[])),36);
    const pv=lm([40,-12,0]);add('manete'+s,s>0?'preto_brilho':'preto_brilho',tubo([pv,soma(soma(pv,d,28),[10,-3,0]),soma(soma(pv,d,80),[13,-8,0]),soma(soma(pv,d,140),[4,-10,0]),soma(soma(pv,d,178),[2,-9,0]),soma(soma(pv,d,184),[2,-9,0]),soma(soma(pv,d,196),[2,-9,0])],q=>q>.99?4:q>.9?9:mix(8.5,6,Math.min(1,q*1.6)),{lados:14,passo:5}));
    /* espelho */
    const bs=lm([4,14,0]),jt=[872,1276,238*s],ce=[846,1296,300*s];
    add('haste'+s,'preto_brilho',J(tubo([soma(bs,[0,20,0]),[mix(bs[0],jt[0],.45),mix(bs[1]+20,jt[1],.45),mix(bs[2],jt[2],.3)],jt],5,{lados:14}),torno(bs,[-.05,1,0],[[11,-6],[12,-2],[12,14],[10,24],[6,28]],6),cil(soma(jt,[-2,-9,0]),soma(jt,[-2,9,0]),9,20)),40);
    const co=contorno(espelho==='angular'?[[-66,-16,1],[-46,-40,1],[40,-46],[60,-34,1],[68,4,1],[44,36,1],[-34,42,1],[-62,24,1]]:[[-68,-22],[-52,-38],[-20,-47],[18,-46],[48,-32],[64,-6],[60,20],[38,38],[4,45],[-30,36],[-56,12],[-70,-8]],5),n=co.length,ap=[-26,-8];
    add('espelho_capa'+s,'preto',J(grade((u,v)=>{const q=co[Math.round(v*n)%n],k=u<.12?0:(u-.12)/.88,h=u<.12?u/.12*9:9+30*Math.sin(k*Math.PI/2)**.9,e=(1-Math.cos(k*Math.PI/2));return [ce[0]+h,ce[1]+mix(q[1],ap[1],e),ce[2]+s*mix(q[0],ap[0],e)]},16,n),grade((u,v)=>{const q=co[Math.round(v*n)%n],k=mix(1,.955,u);return [ce[0]+(u>.6?1.6:0),ce[1]+q[1]*k,ce[2]+s*q[0]*k]},3,n)),50);
    add('espelho'+s,'espelho',grade((u,v)=>{const q=co[Math.round(v*n)%n];return [ce[0]+1.4,ce[1]+q[1]*u*.96,ce[2]+s*q[0]*u*.96]},1,n));
  }
  add('cabos','borracha',J(tubo(cb([[1098,352,240],[1122,336,205],[1165,334,160],[1200,362,130],[1222,410,118],[1232,470,110],[1220,560,70],...(cabos<1?[[1130,650,34]]:[])]),3.6,{lados:8}),tubo(cb([[1104,362,240],[1130,345,200],[1172,348,150],[1208,380,125],[1222,440,112],[1205,540,70],...(cabos<1?[[1120,640,30]]:[])]),3.6,{lados:8}),tubo([...cb([[1110,372,-215],[1146,362,-160],...(serie==='160'?[]:[[1168,392,-104],[1176,440,-52],[1178,505,10],[1150,640,75],[1146,790,88],[1130,850,96],[1090,858,104],[1040,846,106]])]),/* na 160 desce pela esquerda do quadro, na frente do tubo, e só embaixo do escapamento cruza para o ajustador do motor */...(serie==='160'?[[985,1096,-90],[1016,1030,-79],[1009,960,-71],[1001,915,-64],[1001,880,-46],[989,846,-28],[947,798,-23.5],[948,755,-24.5],[955,707,-28.5],[953,645,-17],[944,580,-3],[950,548,16],[950,520,38],[937,495,54],[910,477,59],[880,480,64],[858,491,66],[832,500,63],[792,505,58.5]]:[])],3.8,{lados:8}),tubo(cb([[1100,392,232],[1122,408,170],[1140,420,140],[1180,430,80],[1225,440,30]]),6,{lados:10}),tubo(cb([[1100,392,-232],[1122,408,-170],[1140,420,-140],[1180,430,-80],[1225,440,-30]]),6,{lados:10})),70);

  /* ---------- Painel de instrumentos ---------- */
  const pc=[X(661)+recuoPainel[0],Y(661,151)+recuoPainel[1]],pq=-.86,pl=(x,y,z)=>[pc[0]+x*Math.cos(pq)-y*Math.sin(pq),pc[1]+x*Math.sin(pq)+y*Math.cos(pq),z];
  const cp=contorno([[-80,-26],[-66,-44],[0,-50],[66,-44],[80,-26],[78,8],[54,34],[0,46],[-54,34],[-78,8]],7),cp2=contorno([[-60,-16],[-50,-24],[0,-27],[50,-24],[60,-16],[56,10],[38,24],[0,31],[-38,24],[-56,10]],7);
  add('painel','preto',J(placa(cp,-34,0,{ch:6}).move(p=>pl(-p[2],p[1],p[0])),chapa(cp.map(p=>[p[0]*.93,p[1]*.93]),[cp2],-1,7).move(p=>pl(p[2]*-1,p[1],p[0]))),40);
  { const v=chapa(cp2.map(p=>[p[0]*1.03,p[1]*1.03]),[],0,1);v.uv=v.v.map(p=>[(p[0]+64)/128,(p[1]+30)/64]);add('visor_painel',serie==='150'?'visor_ponteiro':'visor',v.move(p=>pl(-1.6-p[2],p[1],p[0])),40)}
  /* nas 160 de 2022 em diante a chave fica na frente do guidão, encostada no painel, e a porca da coluna atrás */
  if(chaveFrente){const o=chaveFrente,c=[-fd[0],-fd[1],0];
    add('chave_corpo','preto',torno(F(-34,o),c,[[22,-6],[22,8],[20,11],[10,11],[9,8],[0,8]],40),40);add('chave_miolo','zinco',torno(F(-34,o),c,[[9,7],[9,11],[8,12],[0,12]],28),40);
    add('chave','preto_brilho',placa([[-4,11,1],[4,11,1],[4,20,1],[9,23],[10,36],[5,41],[-5,41],[-10,36],[-9,23],[-4,20,1]],-1.5,1.5,{ch:.5}).move(p=>{const u=F(-34-p[1],o+p[0]);return [u[0],u[1],p[2]]}),40)}
  else add('chave','zinco',J(torno(F(-34,-6),[-fd[0],-fd[1],0],[[17,0],[17,8],[14,10],[4,10],[4,7],[0,7]],28)));

  /* ---------- Piscas: corpo preto em gota, lente clara, lâmpada âmbar ---------- */
  for(const s of LD)for(const [n,q,z,d] of piscas){
    const novo=serie==='160',c=[...q,(z+66)*s],gt=novo?contorno([[-34,3,1],[-27,11],[-8,18.5,1],[10,17],[38,-1,1],[22,-13],[8,-19,1],[-17,-18],[-31,-9,1]],2):contorno([[-32,-15],[0,-18],[30,-16],[34,0],[30,16],[0,18],[-32,15],[-35,0]],2.2),N=gt.length,kp=tamPisca,em1=(q,x)=>[c[0]+d*x*kp,c[1]+q[1]*kp,c[2]+q[0]*s*kp];
    add('pisca_haste_'+n+s,'preto',J(tubo([[c[0]-d*22,c[1],(z-30)*s],[c[0]-d*16,c[1],(z+6)*s],[c[0]-d*12,c[1],(z+36)*s]],q=>novo?mix(13,10,q)-1.6*(q>.72&&Math.round(q*60)%3===0):mix(13,9,q),{lados:20,passo:novo?3:14}),
      grade((a,b)=>{const q=gt[Math.round(b*N)%N],k=Math.cos(a*Math.PI/2)**.62;return em1([q[0]*k+(1-k)*-6,q[1]*k],-34*Math.sin(a*Math.PI/2)-2)},14,N),grade((a,b)=>{const q=gt[Math.round(b*N)%N],k=mix(1,.9,a);return em1([q[0]*k,q[1]*k],-2+(a>.5?-1:1.5))},3,N)),novo?38:50);
    /* espelho do fundo, com nervuras em pé na serie 160, e lente: na 160 em losango facetado, com a face da frente chata */
    add('pisca_fundo_'+n+s,'cromo',novo?grade((a,b)=>{const q=gt[Math.round(b*N)%N],k=.94*(1-a),x=q[0]*k,y=q[1]*k;return em1([x,y],-1-15*Math.sin(a*Math.PI/2)+1.5*Math.min(1,a*4)*Math.abs(((x+60)/4.4)%1*2-1))},34,N):grade((a,b)=>{const q=gt[Math.round(b*N)%N],k=.92*(1-a*.96);return em1([q[0]*k,q[1]*k],-1-17*Math.sin(a*Math.PI/2))},8,N),novo?12:50);
    add('pisca_lente_'+n+s,lentePisca,novo?grade((a,b)=>{const q=gt[Math.round(b*N)%N],[k,x]=[[.965,-1],[.95,2],[.9,4.5],[.7,8],[.62,8.8],[.3,9.4],[0,9.6]][Math.round(a*6)];return em1([q[0]*k,q[1]*k],x)},6,N):grade((a,b)=>{const q=gt[Math.round(b*N)%N],k=Math.cos(a*Math.PI/2)**.75;return em1([q[0]*k*.99,q[1]*k*.99],26*Math.sin(a*Math.PI/2)**1.1)},14,N),novo?24:50);
    add('pisca_lampada_'+n+s,'ambar',novo?torno([c[0]-d*8,c[1],c[2]],[d,0,0],[[3.2,-9],[3.2,2.4],[4,3.4],[6.4,4.4],[6.6,8],[4.4,12],[0,13.4]].map(l=>l.map(x=>x*kp)),20):torno([c[0]-d*8,c[1],c[2]],[d,0,0],[[6,-6],[6,0],[9.5,6],[9.5,13],[6,19],[0,21]],20))}

  /* ---------- Quadro ---------- */
  const T=(l,r,o)=>tubo(l,r,o),q=[T(em([[1196,490,0],[1165,640,0],[1130,790,0],[1106,880,0],[1098,905,0]]),19,{lados:20}),T([p3(652,205,0),p3(600,245,0),p3(530,285,0),p3(470,310,0)],22,{lados:20})];
  for(const s of LD){q.push(T(em([[1104,880,6*s],[1096,925,36*s],[1078,965,66*s],[1046,1002,84*s],[1000,1022,90*s],[930,1028,92*s],[865,1022,92*s],[825,995,92*s],[806,950,92*s],[812,905,92*s],[832,850,92*s],[852,795,88*s],[868,730,78*s],[890,660,50*s]]),13.5,{lados:18}),
      T([p3(645,222,20*s),p3(590,262,40*s),p3(500,292,58*s),p3(400,322,84*s),p3(300,290,82*s),p3(200,240,74*s)],11),...(escora?[T(em([[822,900,88*s],[700,812,84*s],[600,740,80*s],[500,660,76*s]]),10)]:[]),
      ...(!apoioGarupa?[]:[T(em([[618,925,112*s],[668,898,106*s],[744,872,92*s],[770,862,88*s]]),7.5,{lados:12}),T(em([[612,905,112*s],[650,880,104*s],[690,850,90*s]]),7.5,{lados:12})]));
    q.push(placa(plano([[806,880],[826,872],[850,880],[856,930],[846,985],[826,1008],[806,990],[798,940]],100),s>0?99:-106,s>0?106:-99,{ch:2}))}
  q.push(cil(F(-10,colo),F(118,colo),27,28));
  add('quadro','preto_brilho',J(...q),40);
  add('suporte_motor','preto',J(...LD.map(s=>placa(plano([[1060,888],[1066,872],[1120,846],[1142,822],[1152,828],[1118,892],[1096,896]],40),s>0?34:-40,s>0?40:-34,{ch:1.5}))));
  { const l=[[1064,890,40],[1110,885,40],[1118,855,40],[1043,970,60],...(eixoBalanca?[[835,937,106]]:[])];const m=new Malha();for(const [u,v,z] of l)for(const s of LD)m.junta(parafuso([...G(u,v,z).slice(0,2),z*s],[0,0,s],z>90?13:7,z>90?10:6));add('paraf_quadro','zinco',m)}
  /* Balança, eixo, esticador */
  const ba=plano([[374,1001,1],[480,985],[600,962],[760,927],[815,917,1],[818,966,1],[760,974],[640,996],[520,1019],[420,1036],[383,1042,1]],100);
  add('balanca','balanca',J(...LD.map(s=>placa(ba,s>0?72:-98,s>0?98:-72,{ch:4})),cil(G(836,938,-80),G(836,938,80),24,28),placa(plano([[690,944],[760,930],[770,972],[700,984]],80),-80,80,{ch:4})),36);
  add('eixo','zinco',J(cil([0,310,-100],[0,310,100],9),...LD.map(s=>J(parafuso([0,310,107*s],[0,0,s],14,11),placa([[-24,-9],[-10,-15],[12,-15],[26,-6],[26,8],[-24,8]].map(p=>[p[0],p[1]+310]),s>0?103:-108,s>0?108:-103,{ch:1}),cil([-62,306,92*s],[-20,306,92*s],4,10),torno([-58,306,92*s],[-1,0,0],[[8,0],[8,7],[0,7]],6)))));
  const mola=[];for(let i=0;i<=120;i++){const a=i/120,k=a*7*TAU,A=G(742,930),B=G(790,770);mola.push([mix(A[0],B[0],a)+34*Math.cos(k)*.95,mix(A[1],B[1],a)+34*Math.cos(k)*-.25,34*Math.sin(k)])}
  add('mola','mola',tubo(mola,6,{lados:10,passo:30}));add('amortecedor','preto',J(cil(G(735,950),G(795,755),18)));
  /* Freio de trás: pinça, reservatório, cilindro */
  add('pinca_tras','fundido',J(placa(plano([[428,935],[440,915],[470,912],[492,925],[512,938],[522,968],[492,972],[470,976],[424,988],[432,960]],64),50,74,{ch:4}),torno(G(457,950,74),Zd,[[20,-2],[20,10],[17.5,12.5],[0,12.5]],36),placa(plano([[446,925],[470,918],[500,940],[492,962],[450,965]],80),74,84,{ch:3}),cil(G(436,922,60),G(436,922,86),7,16)));
  add('paraf_pinca_tras','zinco',J(parafuso(G(500,960,76),Zd,6),parafuso(G(440,918,76),Zd,4)));
  add('coifa_pinca','borracha',J(cil(G(431,956,70),G(440,953,84),9,18),cil(G(478,938,84),G(500,930,84),7,16),tubo(em([[520,945,88],[555,955,100],[600,948,108],[660,940,106],[725,925,104],[728,900,100],[700,885,100],[660,878,100],[650,868,104]]),5.5,{lados:12})));
  add('reservatorio','leitoso',J(caixa(G(636,849,104),[54,46,34],5),placa(plano([[656,845],[672,845],[672,860],[656,860]],100),98,103,{ch:1})));add('tampa_reservatorio','preto',caixa(G(636,832,104),[56,9,38],3));
  add('cilindro_freio','preto',J(cil(G(756,902,108),G(756,985,108),11,20),cil(G(756,940,108),G(740,940,108),9,16),caixa(G(762,925,102),[26,34,10],3),torno(G(756,905,108),[0,1,0],[[11,0],[8,6],[8,14],[5,15],[5,24],[0,24]],16)));add('suporte_freio','preto',placa(plano([[748,915],[800,905],[812,925],[806,955],[752,950]],100),92,99,{ch:1.5}));add('haste_freio','zinco',J(cil(G(757,985,108),G(757,1012,108),5),caixa(G(757,1008,108),[18,26,14],3)));

  /* ---------- Corrente, coroa e guarda, lado esquerdo ---------- */
  const cz=-60,cc=[ct[0],ct[1]];
  const pn=G(836,924),pin2=[centroMotor[0]-122,centroMotor[1]];
  { const dn=39,rc=dn*12.7/TAU,rp=17*12.7/TAU,cor=[];for(let i=0;i<dn*2;i++){const g=(i+.5)/(dn*2)*TAU;cor.push([cc[0]+(rc+(i%2?4.5:-4))*Math.cos(g),cc[1]+(rc+(i%2?4.5:-4))*Math.sin(g)])}
    add('coroa','aco_escuro',J(chapa(cor,[circulo(cc[0],cc[1],34,36),...Array.from({length:5},(_,i)=>circulo(cc[0]+54*Math.cos(i/5*TAU),cc[1]+54*Math.sin(i/5*TAU),9,18))],cz-3,cz+3)));
    const pc2=new Malha();for(let i=0;i<4;i++)pc2.junta(parafuso([cc[0]+44*Math.cos(i/4*TAU+.4),cc[1]+44*Math.sin(i/4*TAU+.4),cz-3],[0,0,-1],7,6));add('paraf_coroa','zinco',pc2);
    /* caminho: em volta da coroa, reta, em volta do pinhão, reta */
    const dx=pin2[0]-cc[0],dy=pin2[1]-cc[1],D=Math.hypot(dx,dy),th=Math.atan2(dy,dx),al=Math.acos((rc-rp)/D),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const g=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)])}};
    arco(cc,rc,th+al,th+TAU-al);arco(pin2,rp,th-al,th+al);cam.push(cam[0]);
    const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));const tot=ac.at(-1),nl=Math.round(tot/12.7/2)*2,pt=k=>{const d=(k%nl)/nl*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]};
    const co=new Malha();for(let i=0;i<nl;i++){const a=pt(i),b=pt(i+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),el=[];for(const [o,g0] of [[a,Math.PI/2],[b,-Math.PI/2]])for(let k=0;k<=4;k++){const w=g+g0+k/4*Math.PI;el.push([o[0]+5.4*Math.cos(w),o[1]+5.4*Math.sin(w)])}const z=i%2?6.2:4.2;co.junta(chapa(el,[],cz-z-1.4,cz-z)).junta(chapa(el,[],cz+z,cz+z+1.4)).junta(cil([a[0],a[1],cz-7.8],[a[0],a[1],cz+7.8],3.6,6))}
    add('corrente','aco_escuro',co,30)}
  add('guarda_corrente','preto',J(placa(plano([[384,888],[396,880],[450,874],[520,868],[600,880],[700,905],[790,915,1],[790,930,1],[690,925],[600,905],[520,892],[450,894],[400,897]],-80),-84,-44,{ch:4})),36);

  /* ---------- Motor: carcaças de verdade, mais o corpo de injeção e o duto ---------- */
  /* a 150 de 2003 é de carburador; as outras Bros são de injeção. O cachimbo e o cabo da vela são os da moto, medidos nas fotos */
  const carb=carburador,DEMAIS=carb?'sensor_temperatura|sensor_oxigenio|corpo_acelerador':'carburador|\\w+_mistura|\\w+_agulha|\\w+_ar|oring_lenta|tampa_carb|cuba|parafusos_cuba|parafuso_dreno_cuba|parafuso_lenta|afogador|alavanca_afogador|tampa_ar|placa_afogador|parafuso_afogador|anel_tampa|pistonete|junta_cuba|oring_dreno_cuba|boia|valvula_boia|agulha_carb|mola_carb|gicleur\\w*|pulverizador|corpo_acelerador|sensor_oxigenio';
  /* no arquivo da 150 há peças da injetada de partida elétrica (es) e da carburada de pedal (ks). A de 2003 é carburada de partida elétrica: cabeçote (sem o furo do sensor) e alimentação da ks, o resto da es */
  const daVersao=p=>!p.v||(!carb?p.v==='es':/^(cabecote|isolador|bracadeira)$/.test(p.id)?p.v==='ks':p.v==='es'||!/kick|partida|catraca|^(carcaca|tampa_dir|campana|eixo_secundario|placa_rol|junta_dir)/.test(p.id));
  const doMotor=motorDeFora(...centroMotor,serie==='150'?'motor-modelo.js':'motor-modelo-160.js',{versao:serie==='150'?daVersao:null,injecao:carb?null:serie==='150'?0:17.128,tira:new RegExp('^(cachimbo|cabo_vela|estator|'+(serie==='150'?'retentor_braco|':'')+'rol_.*|pino_.*|guia_pinhao|\\w+_pedal_partida|pedal_partida|eixo_kick|retentor_kick|'+DEMAIS+')$'),
    mat:id=>/^(motor_partida|tampa_pinhao|sensor_pulso|sensor_vel|borracha)/.test(id)?'preto_fosco':id==='pedal'?'preto':/^(carburador|tampa_carb|cuba)$/.test(id)?'fundido_liso':null});
  out.push(...doMotor.filter((p,i)=>doMotor.findIndex(q=>q.id===p.id)===i));
  add('cachimbo_vela','borracha',J(tubo([[783,590,44],[789,607,72],[795,628,84],[800,655,86]],q=>q<.25?10:9-q,{lados:16}),tubo([[800,655,86],[802,690,78],[790,730,40],[760,770,10]],3.6,{lados:8})),60);
  if(serie==='160'){ /* capa preta da polia do acelerador, do lado direito: disco com rebaixo na 2015 e na 2022, seis cantos na 2025 (medida pela foto lateral, com o disco de 68 mm) */
    const nova25=polia25,[cx,cy]=nova25?[665,634]:[668,621],em=l=>l.map(([x,y,q])=>[cx+x,cy+y,q]),paraf=(x,y,z)=>torno([cx+x,cy+y,z],Zd,[[5.4,0],[5.4,2.6],[4.6,3.6],[2.6,3.6],[2.6,1.6],[0,1.6]],20);
    if(nova25){add('capa_polia','preto',J(placa(em([[-62,-24],[-62,26],[-40,40],[30,44],[34,-26],[-20,-32]]),24,44,{ch:3}),placa(em([[-42,-10,1],[-10,42,1],[22,46,1],[38,28,1],[37,8,1],[19,-33,1],[-27,-33,1]]),44,60,{ch:7}),placa(em([[4,26,1],[15,14,1],[29,27,1],[18,38,1]]),59,61.6,{ch:1.2})),30);add('paraf_capa_polia','zinco',J(paraf(-54,-15,44)))}
    else{add('capa_polia','preto_fosco',J(placa(em([[-60,-14],[-60,8],[-40,18],[-38,52],[-12,62],[2,60],[16,34],[17,-22],[8,-34],[-22,-36]]),50,54,{ch:1.4}),torno([cx,cy,50],Zd,[[34.5,-2],[34.5,9],[33.4,12.6],[30.6,14.2],[27,14.2],[25,13.4],[21,9.6],[18,8.8],[0,8.8]],64)),34);add('paraf_capa_polia','zinco',J(paraf(-5,45,54),paraf(-51,-3,54)))}}
  { const a=G(812,755,34),b=bocaDuto||(carburador?[606,587,-3]:serie==='150'?[620,599,-1]:[624,616,-1]),n=11;const co=new Malha();co.junta(tubo([a,b],27,{lados:28}));for(let i=0;i<n;i++){const p=[0,1,2].map(e=>mix(a[e],b[e],(i+.6)/n));co.junta(torno(p,uni(sub(b,a)),[[27,-3.2],[30.5,-2.4],[30.5,2.4],[27,3.2]],28))}for(let i=0;i<8;i++){const g=i/8*TAU;co.junta(cil([a[0],a[1]+28.6*Math.sin(g),a[2]+28.6*Math.cos(g)],[b[0],b[1]+28.6*Math.sin(g),b[2]+28.6*Math.cos(g)],1.8,6))}add('duto_ar','borracha',co,40)}
  add('miolo','preto_fosco',J(placa([[X(330),Y(330,300)],[X(400),Y(400,306)],[X(478),Y(478,298)],[X(462),Y(462,318)],[X(440),Y(440,345)],[X(420),Y(420,385)],[X(370),Y(370,392)],[X(322),Y(322,350)]],-84,84,{ch:12})));

  /* ---------- Escapamento, lado direito ---------- */
  const BX=11,[ea,eb0]=escape==='2003'?[p03([134,301]),p03([290,357])]:serie==='150'?[p09([102,209]),p09([235,279])]:[[300,612+BX],[664,806+BX]],e0=G(...ea,150),e1=G(...eb0,138),ed=uni(sub(e1,e0)),eL=Math.hypot(...sub(e1,e0)),en=uni([-ed[1],ed[0],0]),eb=cruz(ed,en);
  const E=(t,g,r,k=.8)=>soma(soma(soma(e0,ed,t),en,r*Math.sin(g)),eb,-r*k*Math.cos(g)*Math.sign(-eb[2]||1));
  const zpos=E(0,0,1)[2]>e0[2]?1:-1,EE=(t,g,r,k=.8)=>E(t,zpos>0?g:Math.PI-g,r,k);
  const rm=curva([[0,52],[30,55],[200,55],[300,50],[380,40],[430,30],[470,20]]);
  add('escape','preto',grade((s,t)=>EE(s*465,t*TAU,rm(s*465)),44,48,{tampa:true}),44);
  add('escape_curva','preto',tubo([soma(e0,ed,450),...em([[690,832,130],[740,838,120],[820,832,112],[900,820,112],[1000,822,122],[1080,830,124],[1118,838,112],[1142,826,84],[1146,806,52],[1134,792,22],[1112,786,6],[1096,785,0]])],17,{lados:24}),60);
  add('ponteira','aco_escovado',J(grade((s,t)=>EE(mix(-52,8,s),t*TAU,curva([[0,39],[.16,43],[.9,54],[1,54]])(s)),14,48),grade((s,t)=>EE(-52+(s>.5?4:0),t*TAU,mix(39,19,s)),4,48)),40);
  add('boca_escape','furo',J(grade((s,t)=>EE(mix(-49,30,s),t*TAU,19),2,32,{tampa:true})));
  { const m=new Malha();for(const g of [.2,1.25,-.7,2.3])m.junta(torno(EE(-6,g,52.5),uni(sub(EE(-6,g,60),EE(-6,g,50))),[[4.5,0],[4,1.8],[0,2.6]],12));add('rebites','zinco',m)}
  /* protetor de plástico: contorno da foto assentado sobre o corpo */
  const inv=(u,v)=>{const p=G(u,v+BX,205),a=sub(p,e0),t=a[0]*ed[0]+a[1]*ed[1],n=a[0]*en[0]+a[1]*en[1];return [t,n]};
  const pr=(u,v)=>{const [t,n]=inv(u,v),r=rm(lim(t,0,470))+12,c=n/r,z=e0[2]+(e1[2]-e0[2])*t/eL+r*.86*(1-Math.abs(c)**2.3),p=G(u,v+BX,205);const risco=suave(-16,16,(v-(600+(u-380)*.72)));return [p[0],p[1],z+3*risco+0]};
  const capa=escape==='2003'?{borda:[[152,279,1],[170,279.5],[190,283],[207,290],[222,303],[240,324],[263,352,1],[248,350],[225,336],[205,320],[180,300],[162,287]].map(p03).map(([u,v,q])=>[u,v-BX,q]),furos:[]}:serie==='150'?{borda:[[108,187,1],[118,185.5],[145,196],[170,210],[190,226],[210,243],[230,265],[245,282],[253,293,1],[235,291],[215,285.5],[202,279],[190,268],[170,255],[150,240],[130,222],[113,207]].map(p09).map(([u,v,q])=>[u,v-BX,q]),furos:[]}:escape==='2025'?{borda:[[318,396,1],[335,400],[360,403],[385,415],[420,439],[434,461],[452,470],[482,481],[498,505],[505,533,1],[480,531],[450,520],[420,506],[395,494],[350,470],[318,452],[311,446,1],[320,430],[316,412]].map(p25),furos:[0,1,2].map(i=>[[343,418,1],[354,407,1],[365,408.5,1],[357,414],[351,422,1]].map(p=>p25([p[0]+i*10,p[1]+i*6.5,1])))}
    :{borda:[[312,570,1],[322,558],[337,553],[356,562],[420,592],[500,652],[590,716],[655,776],[681,808,1],[666,819],[626,814],[552,783],[470,724],[400,667],[342,620],[316,592]],furos:[[[388,632,1],[394,633],[436,671],[441,675,1],[430,674],[424,670]],[[460,698,1],[466,698],[512,740],[523,747,1],[508,746],[500,741]]]};
  const ce150=curva([[100,192],[110,197],[150,219],[190,247],[225,274],[255,296]]),ce03=curva([[150,282],[180,290],[215,312],[262,352]]),p150=(u,v)=>{if(escape==='2003'){const q=[502+(u-950)*1.319/2.4,382-(522-(v-400)*1.319)/2.4],d=(q[1]-ce03(q[0]))/11;return G(u,v+BX,196-10*d*d)}const q=[399+(u-950)*1.319/2.837,300-(522-(v-400)*1.319)/2.837],d=(q[1]-ce150(q[0]))/19;return G(u,v+BX,206-14*d*d-3*suave(-.12,.12,d))};
  add('protetor_escape',serie==='150'?'escudo':'plastico',J(painel({...capa,P:serie==='150'?p150:pr,h:5,dobra:2.6,mm:1.27,aba:14})),40);
  const pq150=escape==='2003'?p03([232,325]):p09([213,274]),pp=serie==='150'?p150(pq150[0],pq150[1]-BX):pr(613,769);add('paraf_protetor','zinco',J(allen([pp[0],pp[1],pp[2]+1],Zd,7)));
  const zc=(u,v)=>{const m=curva([[880,820],[940,812],[1000,808],[1060,820],[1100,838]])(u),k=(v-m)/30;return 148-26*k**4-(u>1060?(u-1060)*.5:0)};
  add('protetor_curva','plastico',painel({borda:[[882,836,1],[886,808],[902,794],[950,789],[1010,787],[1045,796],[1082,813],[1101,834,1],[1094,846],[1060,850],[1000,836],[950,834],[905,842]],P:(u,v)=>G(u,v,zc(u,v)),h:8,dobra:3,mm:1.27,aba:16}),40);
  { const z=zc(1053,826);add('paraf_curva','zinco',allen(G(1053,826,z),Zd,7))}

  /* ---------- Pedais, pedaleiras e cavalete ---------- */
  for(const s of LD){
    add('pedaleira'+s,'preto',J(...Array.from({length:9},(_,i)=>caixa([G(880,1012)[0],G(880,1012)[1]+(i%2?1.5:0),s*(118+i*9)],[42,16,7.5],1.5)),caixa([G(880,1022)[0],G(880,1022)[1],s*150],[34,12,84],3),caixa([G(862,1016)[0],G(862,1016)[1],s*104],[56,22,18],4)),30);
    /* pedaleira do garupa, recolhida */
    const a=G(560,850,136),b=G(612,925,136),d=uni(sub(b,a)),nn=[-d[1],d[0],0],pg=new Malha();pg.junta(placa([[0,-13],[88,-13],[92,0],[88,13],[0,13],[-5,0]],-9,9,{ch:4}));for(let i=0;i<13;i++)pg.junta(caixa([6+i*6.4,0,10.5],[3.6,24,5],1));
    add('pedaleira_garupa'+s,'borracha',pg.move(p=>[a[0]+d[0]*p[0]+nn[0]*p[1],a[1]+d[1]*p[0]+nn[1]*p[1],s*(136+p[2]-14)]),30)}
  add('pedal_freio','preto',J(placa(plano([[770,1000],[782,990],[795,985],[812,986],[840,990],[900,990],[930,998],[960,1012],[1005,1012,1],[1006,1022,1],[960,1022],[925,1012],[890,1002],[830,1004],[812,1008],[808,1030],[800,1026],[794,1010]],118),114,122,{ch:2}),caixa(G(990,1013,132),[28,9,32],2.5)));
  add('mola_freio','preto',J(cil(G(818,1031,116),G(845,1035,116),9,20)));
  add('cavalete','preto_brilho',J(tubo(em([[862,1010,-96],[820,1060,-128],[776,1130,-158],[752,1172,-172]]),10,{lados:16}),placa(contorno([[-34,-14],[20,-18],[36,-4],[30,14],[-20,16],[-38,4]],6),-3,3,{ch:1}).move(p=>{const c=G(748,1176,-176);return [c[0]+p[0],c[1]+p[2],c[2]+p[1]]})));
  if(serie==='150'){
    /* freio de trás a tambor: sai o disco e entra o espelho do freio, com o braço e a vareta que vai até o pedal */
    for(let i=out.length-1;i>=0;i--)if(/disco_tras|pinca_tras|coifa_pinca|reservatorio|cilindro_freio|suporte_freio|haste_freio/.test(out[i].id))out.splice(i,1);
    const nerv=new Malha();for(let i=0;i<10;i++){const g=i/10*TAU;nerv.junta(cil([ct[0]+30*Math.cos(g),ct[1]+30*Math.sin(g),61],[ct[0]+64*Math.cos(g),ct[1]+64*Math.sin(g),57],3,8))}
    add('tambor_tras','fundido',J(torno(ct,Zd,[[24,66],[34,66],[36,61],[66,57],[74,53],[78,46],[79,30],[78,-26],[72,-32],[40,-34]],72),nerv,torno([ct[0]+44,ct[1]+46,56],Zd,[[13,0],[13,14],[9,16],[0,16]],24)),34);
    const a=[ct[0]+44,ct[1]+46,76],b=[ct[0]+20,ct[1]-62,80];
    add('braco_freio','zinco',J(placa(contorno([[a[0]-9,a[1]+8],[a[0]+9,a[1]+8],[b[0]+7,b[1]-6],[b[0]-7,b[1]-6]],5),74,80,{ch:1}),tubo([b,[250,262,96],G(800,1000,112)],4,{lados:10}),torno([b[0]-16,b[1],b[2]],[1,0,0],[[7,0],[7,12],[0,12]],8)));
  }
  return out;
}
