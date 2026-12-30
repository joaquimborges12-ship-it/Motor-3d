// Frente da Bros 160 de 2015 a 2021 peça por peça: guidão e comandos, suspensão, roda e freio.
// Divisão das peças: desenhos do catálogo. Formas e medidas de fora: fotos de estúdio e de detalhe. O que fica dentro do cubo e da bengala é estimado.
import {painelKre} from './painel160.mjs';
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,suave,curva,soma,sub,uni,cruz} from './geo.mjs';
import {G} from './resto.mjs';
const TAU=2*Math.PI,LD=[1,-1],Zd=[0,0,1];
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
/* Anel de revolução: raio de dentro e de fora, do começo ao fim no eixo */
const anel=(o,d,ri,re,a,b,ch=.6,n=48)=>torno(o,d,[[ri,a+ch],[ri+ch,a],[re-ch,a],[re,a+ch],[re,b-ch],[re-ch,b],[ri+ch,b],[ri,b-ch],[ri,a+ch]],n);
/* yCabo: altura da ponta do ajustador do cabo da embreagem, no motor */
export function frente160(yCabo=505){
  /* Na 160 a chave fica uns 42 mm à direita do meio, na frente do fixador direito do guidão (foto da mesa solta). A 150 usa a mesa com o furo no meio e troca painel, chave e cabos. */
  const eh160=yCabo===505,zk=eh160?42:0,ko=eh160?40:32,zc=eh160?58:44,rk=eh160?.86:1;
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),lado=(id,s)=>id+(s>0?'_d':'_e');
  /* t: ao longo da bengala, de cima para baixo; o: para a frente; z: para a direita */
  const fa=[995,988],fb=[1200,574],fd=uni([fb[0]-fa[0],fb[1]-fa[1],0]),fn=[-fd[1],fd[0]],F=(t,o=0,z=0)=>[fa[0]+fd[0]*t+fn[0]*o,fa[1]+fd[1]*t+fn[1]*o,z],cima=[-fd[0],-fd[1],0],T1=Math.hypot(fb[0]-fa[0],fb[1]-fa[1]);
  const C=[1356,321,0],em=(l,z)=>l.map(p=>G(p[0],p[1],p[2]??z));
  /* Placa desenhada em (z, o) com espessura ao longo da bengala */
  const mesa=(b,t0,t1,furos)=>chapa(b.map(p=>[p[0],p[1]]),furos.map(([z,o,r])=>circulo(z,o,r,36)),-t1,-t0).move(p=>{const q=F(-p[2],p[1]);return [q[0],q[1],p[0]]});
  const esp=l=>[...l,...[...l].reverse().filter(p=>Math.abs(p[0])>.01).map(p=>[-p[0],...p.slice(1)])];

  /* ================= Roda ================= */
  const R=247,aroP=[[R+4,-24],[R+5,-26],[R+4,-27.5],[R+1.5,-27],[R-2,-25],[R-7,-24],[R-9,-21],[R-9.5,-15],[R-14,-10],[R-16,-5],[R-16,5],[R-14,10],[R-9.5,15],[R-9,21],[R-7,24],[R-2,25],[R+1.5,27],[R+4,27.5],[R+5,26],[R+4,24],[R-2,22],[R-6,17],[R-7,13],[R-11,8],[R-12.5,0],[R-11,-8],[R-7,-13],[R-6,-17],[R-2,-22],[R+4,-24]];
  add('aro_diant','polido',torno(C,Zd,aroP,128),40);
  /* Raios: 18 de cada flange, metade por fora e metade por dentro, cruzando */
  const hr=59,fz=[-24,30],raios=[0,1].map(()=>[new Malha(),new Malha()]);
  for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,[s,nip]=raios[(la?cr:-cr)>0?0:1],ga=g+cr*.86+(cr>0?-.04:.04),h=[C[0]+hr*Math.cos(ga),C[1]+hr*Math.sin(ga),fz[la]+cr*3.4],r=[C[0]+(R-15)*Math.cos(g),C[1]+(R-15)*Math.sin(g),(la?1:-1)*4],d=uni(sub(r,h));
    s.junta(cil(h,r,1.75,8));nip.junta(cil(soma(r,d,-13),soma(r,d,-1),3,8)).junta(torno(soma(r,d,-3),d,[[3,0],[5,2],[5,5]],10));s.junta(torno(h,[0,0,cr],[[0,3.4],[3.2,2.2],[3.6,0]],8))}
  raios.forEach(([a,b],i)=>{add('raios_'+(i?'dentro':'fora'),'inox',a,70);add('niples_'+(i?'dentro':'fora'),'zinco',b,40)});
  /* Cubo: flanges furados, miolo com a caixa dos rolamentos e nervuras do lado direito */
  {const cb=new Malha(),fl=(z,re,ri)=>chapa(circulo(C[0],C[1],re,72),[circulo(C[0],C[1],ri,48),...Array.from({length:18},(_,i)=>circulo(C[0]+hr*Math.cos((i+.5)/18*TAU),C[1]+hr*Math.sin((i+.5)/18*TAU),2.6,8))],z-2.6,z+2.6);
    cb.junta(fl(30,67,50)).junta(fl(-24,67,42));
    cb.junta(torno(C,Zd,[[18.6,-47],[21,-48.5],[41,-48.5],[42.5,-47],[42.5,-26],[38,-19],[31,-10],[30,8],[36,18],[46,25],[50.5,28],[50.5,33],[47,35],[44,32],[36,31],[31,34],[26,37],[24.5,42],[23,43],[18.6,43],[18.6,22],[11,21],[11,-27],[18.6,-28],[18.6,-47]],64));
    for(let i=0;i<6;i++){const g=i/6*TAU;cb.junta(placa([[24,-2,1],[47,-2.6,1],[47,2.6,1],[24,2,1]],31,38,{passo:99,ch:.8}).move(p=>[C[0]+p[0]*Math.cos(g)-p[1]*Math.sin(g),C[1]+p[0]*Math.sin(g)+p[1]*Math.cos(g),p[2]]))}
    add('cubo_diant','fundido',cb,34)}
  /* Rolamento 6301: pista de fora 37, de dentro 12, largura 12, com a tampa de borracha */
  for(const q of LD){const z=q>0?28.5:-34.5;
    add(lado('rolamento_diant',q),'metal',J(anel([C[0],C[1],z],Zd,15.6,18.5,-6,6),anel([C[0],C[1],z],Zd,6,8.6,-6,6)));
    add(lado('rolamento_tampa',q),'borracha',anel([C[0],C[1],z],Zd,8.6,15.6,-5.2,5.2,.3));
    const w=q>0?39:-44;add(lado('retentor_diant',q),'borracha',J(anel([C[0],C[1],w],[0,0,q],14,18.4,-3.5,3.5),torno([C[0],C[1],w],[0,0,q],[[18.4,2.2],[12.5,2.8],[10.6,4.6],[10.2,3.4],[12,1.4]],48)));
    /* buchas entre o cubo e a bengala: a da direita é a comprida que aparece */
    add(lado('bucha_diant',q),'aco_escovado',q>0?torno(C,Zd,[[6.2,35],[10,35],[10,45],[13,47],[13,50],[10,52],[10,78.5],[6.2,78.5]],40):torno(C,[0,0,-1],[[6.2,41],[10,41],[10,50],[12.5,52],[12.5,78.5],[6.2,78.5]],40))}
  add('espacador_diant','zinco',anel(C,Zd,6.2,9.2,-28,22,.5,32));
  add('eixo_diant','zinco',J(cil([C[0],C[1],108],[C[0],C[1],-124],5.95,28),parafuso([C[0],C[1],111],Zd,10.5,10),torno([C[0],C[1],-124],[0,0,-1],[[5.95,0],[5,1.5],[0,1.5]],24)));
  add('porca_eixo','zinco',J(torno([C[0],C[1],-111],[0,0,-1],[[14,-1],[14,1.5],[10.5,2.5]],28),torno([C[0],C[1],-111],[0,0,-1],[[10.5,1],[10.5,9],[9.5,10.5],[6,10.5],[6,6]],6)));
  /* Câmara e fita: ficam dentro do pneu */
  {const N=96,rt=26,Rt=279;add('camara_diant','camara',J(grade((a,b)=>{const u=a*TAU,w=b*TAU,r=Rt+rt*.86*Math.cos(w)*(1+.0*u);return [C[0]+r*Math.cos(u),C[1]+r*Math.sin(u),rt*1.12*Math.sin(w)]},N,28),torno([C[0]+2,C[1]-Rt+22,0],[0,1,0],[[15,0],[14,2.4],[7,4],[4.2,7],[4.2,58],[0,58]],20)),60);
    add('valvula_tampa','borracha',J(cil([C[0]+2,C[1]-R+34,0],[C[0]+2,C[1]-R+50,0],5,14),torno([C[0]+2,C[1]-R+50,0],[0,1,0],[[5,0],[4,2],[0,2]],14)));
    add('fita_diant','borracha',torno(C,Zd,[[R-5.5,-12],[R-4.2,-12],[R-7,-7],[R-9,0],[R-7,7],[R-4.2,12],[R-5.5,12],[R-8.4,7],[R-10.4,0],[R-8.4,-7],[R-5.5,-12]],96),60)}

  /* ================= Freio ================= */
  const dz=-54,furos=[];for(let i=0;i<12;i++)for(const [r,o] of [[112,0],[102,.34],[91,.67]])furos.push(circulo(C[0]+r*Math.cos((i+o)/12*TAU),C[1]+r*Math.sin((i+o)/12*TAU),4,14));
  add('disco_diant','disco',chapa(circulo(C[0],C[1],120,140),[circulo(C[0],C[1],79,100),...furos],dz-2,dz+2),30);
  {const jan=[];for(let i=0;i<6;i++){const g=i/6*TAU,p=(r,a)=>[C[0]+r*Math.cos(g+a),C[1]+r*Math.sin(g+a),1],b=[];for(let k=0;k<=8;k++)b.push(p(73,mix(.14,.86,k/8)));for(let k=8;k>=0;k--)b.push(p(46,mix(.12,.66,k/8)-.16));jan.push(b.map(q=>[q[0],q[1]]))}
    const pf=Array.from({length:6},(_,i)=>circulo(C[0]+33*Math.cos((i+.5)/6*TAU),C[1]+33*Math.sin((i+.5)/6*TAU),3.2,12)),rb=new Malha();
    for(let i=0;i<12;i++){const g=(i+.5)/12*TAU;rb.junta(torno([C[0]+80.5*Math.cos(g),C[1]+80.5*Math.sin(g),dz-3.4],[0,0,-1],[[4,-1],[4,.6],[2.6,1.6],[0,1.6]],14))}
    add('miolo_disco_diant','preto',J(chapa(circulo(C[0],C[1],85,120),[circulo(C[0],C[1],22,40),...jan,...pf],dz+1.6,dz+5.4),chapa(circulo(C[0],C[1],85,120),[circulo(C[0],C[1],76.5,96)],dz-3.4,dz-1.9)),30);add('rebites_disco','zinco',rb);
    add('paraf_disco_diant','zinco',J(Array.from({length:6},(_,i)=>parafuso([C[0]+33*Math.cos((i+.5)/6*TAU),C[1]+33*Math.sin((i+.5)/6*TAU),dz+1],[0,0,-1],5,5))),34)}
  /* Pinça: r cresce para longe do eixo, s ao longo do disco. Fica atrás da bengala esquerda. */
  const ap=2.98,er=[Math.cos(ap),Math.sin(ap)],es=[-er[1],er[0]],Q=(r,q,z)=>[C[0]+er[0]*r+es[0]*q,C[1]+er[1]*r+es[1]*q,z],naQ=m=>m.move(p=>Q(...p));
  {const corpo=contorno([[74,-40],[92,-46],[118,-42],[130,-30],[134,0],[130,30],[118,42],[92,46],[74,40],[70,22],[76,0],[70,-22]],5);
    const ponte=contorno([[122.5,-36],[134,-31],[138,0],[134,31],[122.5,36]],5),dedo=contorno([[82,-34],[104,-36],[130,-31],[134,0],[130,31],[104,36],[82,34],[80,20],[94,16],[94,4],[80,0],[94,-4],[94,-16],[80,-20]],4);
    const pc=J(naQ(placa(corpo,-92,-66,{ch:4})),naQ(placa(ponte,-70,-38,{ch:2.5})),naQ(placa(dedo,-43.5,-33,{ch:2})));
    for(const q of [-19,19])pc.junta(torno(Q(100,q,-92),[0,0,-1],[[19,-3],[18.5,2],[16.5,6.5],[12,8.5],[0,9]],36));
    pc.junta(J(torno(Q(82,46,-79),[es[0],es[1],0],[[9,-6],[9,5],[7,7],[0,7]],22),torno(Q(82,-46,-79),[-es[0],-es[1],0],[[9,-6],[9,5],[7,7],[0,7]],22),torno(Q(126,24,-84),[er[0],er[1],0],[[8.5,-6],[8.5,9],[7,10.5],[0,10.5]],20)));
    add('pinca_diant','fundido',pc,36);
    add('sangrador','zinco',J(torno(Q(128,-22,-82),[er[0],er[1],0],[[5,-2],[5,6],[3,7],[3,12],[3.6,13],[3.6,16],[0,16]],12)));
    add('pinos_pinca','borracha',J(torno(Q(82,-38,-79),[-es[0],-es[1],0],[[7,-8],[8.4,-6],[7,-4],[8.4,-2],[7,0]],18),torno(Q(82,38,-79),[es[0],es[1],0],[[7,-8],[8.4,-6],[7,-4],[8.4,-2],[7,0]],18)));
    /* Suporte: preso na bengala por dois parafusos, segura as pastilhas pelas pontas */
    const sup=contorno([[58,-62],[74,-60],[86,-52],[100,-52],[102,-40],[84,-36],[70,-30],[60,-10],[60,12],[70,30],[84,36],[102,40],[100,52],[84,52],[70,46],[52,34],[46,10],[46,-20],[50,-48]],4);
    add('suporte_pinca','zinco',J(naQ(placa(sup,-73,-66,{ch:1.2}))),36);
    add('paraf_pinca_diant','zinco',J(parafuso(Q(62,-50,-73),[0,0,-1],6.5,7),parafuso(Q(56,26,-73),[0,0,-1],6.5,7)));
    const pas=contorno([[80,-34],[100,-37],[120,-31],[123,0],[120,31],[100,37],[80,34],[78,0]],5);
    for(const [z0,z1,z2] of [[-65.5,-62,-56.3],[-43.8,-46.5,-51.7]])add('pastilha_chapa'+(z0<-50?'1':'2'),'aco_escuro',naQ(placa(pas.map(p=>[p[0],p[1]]),Math.min(z0,z1),Math.max(z0,z1),{ch:.6}))),add('pastilha_massa'+(z0<-50?'1':'2'),'pastilha',J(...LD.map(q=>naQ(placa([[82,q>0?2:-32,1],[118,q>0?2:-28,1],[118,q>0?28:-2,1],[82,q>0?32:-2,1]],Math.min(z1,z2),Math.max(z1,z2),{ch:1})))))}
  /* Flexível: do cilindro mestre, por cima do painel, desce atrás da bengala esquerda até a pinça */
  const bt=[842,1120,268],ponta=[804,1112,388],dg=q=>uni([ponta[0]-bt[0],ponta[1]-bt[1],(ponta[2]-bt[2])*q]),base=(q,k)=>soma([bt[0],bt[1],bt[2]*q],dg(q),k);
  const mz=base(1,-58);
  {const cam=[Q(140,20,-84),Q(145,-12,-86),F(520,-46,-112),F(330,-40,-126),F(150,-34,-130),F(20,-14,-128),[1004,1085,-120],[1006,1172,-84],[1004,1212,-10],[985,1204,80],[945,1170,150],[mz[0]+44,mz[1]+26,mz[2]-34],[mz[0]+16,mz[1]+4,mz[2]-32]];
    add('flexivel_diant','borracha',tubo(cam,5.2,{lados:12}),70);
    add('flexivel_ponta','zinco',J(torno(Q(130,24,-84),[er[0],er[1],0],[[6,0],[9,1],[9,8],[6,9],[6,16]],12),parafuso(Q(137,24,-91),[0,0,-1],6,7),torno([mz[0]+16,mz[1]+4,mz[2]-34],[0,0,-1],[[6,-10],[6,-2],[9,-1],[9,6],[0,7]],14),cil(F(150,-34,-130),F(172,-35,-129),7,14),cil(F(330,-40,-126),F(352,-41,-125),7,14)))}

  /* ================= Suspensão ================= */
  for(const q of LD){const z=95*q;
    add(lado('tubo_bengala',q),'cromado',J(cil(F(-40,0,z),F(T1+190,0,z),15.5,36)));
    add(lado('bujao_bengala',q),'zinco',torno(F(-40,0,z),cima,[[15.5,-1],[15.5,2],[13,4],[11,4]],32).junta(torno(F(-40,0,z),cima,[[11,3],[11,8],[10,9],[0,9]],6)));
    const mola=[];for(let i=0;i<=360;i++){const k=i/360;mola.push(F(mix(-20,T1+150,k),11*Math.cos(k*36*TAU),z+11*Math.sin(k*36*TAU)))}
    add(lado('mola_bengala',q),'mola_aco',tubo(mola,2,{lados:7,passo:400}));
    const L=T1+345,pf=[[17,L-T1-346],[25.5,-4],[26.5,-6],[26.5,-34],[25,-40],[23.2,-54],[22.6,-120],[22.6,-262],[23.4,-292],[23,-322],[20,-334],[16,-338],[16,-344],[12,-346],[0,-346]].map(p=>[p[0],p[1]]).reverse().map(([r,h])=>[r,h]);
    const cn=J(torno(F(T1,0,z),cima,pf,44));
    /* olhal do eixo, à frente do tubo, com a nervura que liga os dois */
    cn.junta(J(torno([C[0],C[1],z],[0,0,q],[[6.4,-16],[15,-16],[17.5,-14],[17.5,14],[16,16],[6.4,16]],32),placa(contorno([[T1+252,4],[T1+262,22],[T1+280,36],[T1+296,42],[T1+312,36],[T1+322,20],[T1+326,4]],5),-10,10,{ch:4}).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],z+p[2]]})));
    if(q<0)for(const [r,o] of [[62,-50],[56,26]])cn.junta(J(torno(Q(r,o,-73),[0,0,-1],[[9.5,0],[9.5,16],[8,24]],24),placa([[r-1,o-7,1],[r-1,o+7,1],[r-26,o+8,1],[r-26,o-8,1]],-92,-78,{ch:2}).move(p=>Q(...p))));
    else cn.junta(allen(F(T1+300,-22,z+4),[-fn[0]*.2,-fn[1]*.2,1],3));
    add(lado('canela',q),'fundido_liso',cn,38);
    add(lado('guarda_po',q),'borracha',torno(F(T1,0,z),cima,[[26.6,-5],[27.2,-3],[27.2,3],[25,7],[20,10],[17.5,14],[15.7,14.5],[15.7,8]],36));
    add(lado('retentor',q),'aco_escuro',anel(F(T1+14,0,z),cima,15.7,22,-5,5,.8,36))}
  /* Mesa de cima, prateada, com as torres do guidão e a caixa da chave na frente */
  const gc=[966,1056],[gt,go]=(()=>{const d=[gc[0]-fa[0],gc[1]-fa[1]];return [d[0]*fd[0]+d[1]*fd[1],d[0]*fn[0]+d[1]*fn[1]]})();
  {const b=contorno([...(eh160?[[18,34],[17,54],[28,68],[45,73],[61,68],[71,54],[75,34],[84,25],[104,25]]:[[0,60],[24,54],[33,38],[42,26],[66,18],[84,25],[104,25]]),[119,12],[122,-4],[116,-20],[100,-26],[78,-24],[58,-26],[36,-44],[24,-56],[0,-60],[-24,-56],[-36,-44],[-58,-26],[-78,-24],[-100,-26],[-116,-20],[-122,-4],[-119,12],[-104,25],[-84,25],[-66,18],...(eh160?[[-42,22],[-20,25],[4,28]]:[[-42,26],[-33,38],[-24,54]])],4);
    const m=J(mesa(b,-33,-13,[[95,0,15.8],[-95,0,15.8],[0,-34,13],[zk,ko,22*rk]]));for(const q of LD){m.junta(torno(F(-34,0,95*q),cima,[[25.5,-24],[25.5,2],[24,4],[16.5,4],[15.8,3],[15.8,-24],[25.5,-24]],36));
      m.junta(placa(contorno([[go-25,-30],[go+25,-30],[go+22,gt+20],[go+20,gt+3],[go-20,gt+3],[go-22,gt+20]],5),zc*q-14,zc*q+14,{ch:3}).move(p=>{const u=F(p[1],p[0]);return [u[0],u[1],p[2]]}))}
    m.junta(torno(F(-34,ko,zk),cima,[[29,-4],[28,5],[25.5,7],[23,7],[22,5],[22,-20],[29,-20],[29,-4]].map(p=>[p[0]*rk,p[1]]),44));add('mesa_cima',eh160?'mesa160':'prata',m,36);
    add('paraf_mesa_cima','zinco',J(parafuso(F(-30,-34),cima,14,9),torno(F(-39,-34),cima,[[11,0],[11,3],[9,4.5],[0,5]],28),...LD.map(q=>parafuso(F(-23,24,116*q),[fn[0],fn[1],0],6,7))))}
  {const b=contorno([[0,20],[34,16],[62,16],[84,27],[106,26],[121,12],[123,-6],[116,-22],[98,-28],[74,-26],[52,-32],[30,-54],[0,-62],[-30,-54],[-52,-32],[-74,-26],[-98,-28],[-116,-22],[-123,-6],[-121,12],[-106,26],[-84,27],[-62,16],[-34,16]],4);
    add('mesa_baixo','mesa',J(mesa(b,112,142,[[95,0,15.8],[-95,0,15.8]]),...LD.map(q=>torno(F(108,0,95*q),cima,[[26,-38],[26,0],[24,2],[16.5,2],[15.8,1],[15.8,-38],[26,-38]],36)),...LD.map(q=>caixa([0,0,0],[24,30,15],3).move(p=>F(127+p[1],24+p[0],108*q+p[2])))),36);
    add('coluna_direcao','aco_escuro',cil(F(112,-34),F(-28,-34),13.5,32));
    add('paraf_mesa_baixo','zinco',J(...LD.flatMap(q=>[119,135].map(t=>parafuso(F(t,37,108*q),[fn[0],fn[1],0],6,7)))));
    for(const [n,t,d] of [['',1,1],['2',98,-1]]){const o=F(t,-34);add('rolamento_coluna'+n,'metal',J(anel(o,cima,15,20,-2-4*d,5-4*d,.8),anel(o,cima,19,26,-5+4*d,2+4*d,.8),...Array.from({length:20},(_,i)=>{const g=i/20*TAU,x=fn;return torno(soma([o[0]+x[0]*20*Math.cos(g),o[1]+x[1]*20*Math.cos(g),20*Math.sin(g)],cima,0),Zd,[[0,-3],[2.1,-2.1],[3,0],[2.1,2.1],[0,3]],8)})))}}

  /* ================= Guidão e comandos ================= */
  {const h=[[804,1112,392],[823,1116,328],[842,1120,268],[866,1123,215],[915,1112,150],...(eh160?[[953,1069,102],[966,1056,76],[966,1056,40]]:[[950,1072,92],[966,1056,56]]),[966,1056,0]],b=[...h,...h.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])];add('guidao','prata',tubo(b,11.2,{lados:28,passo:9}),50);
    const cl=new Malha(),pf=new Malha(),L=(x,y)=>F(gt-y,go+x);
    for(const q of LD){cl.junta(placa(contorno([[-23,0],[-23,8],[-17,13],[-9,18],[9,18],[17,13],[23,8],[23,0],[12,.6],[-12,.6]],4),zc*q-14,zc*q+14,{ch:2.5}).move(p=>{const u=L(p[0],p[1]);return [u[0],u[1],p[2]]}));for(const x of [-16.5,16.5])pf.junta(parafuso([...L(x,12).slice(0,2),zc*q],cima,5.4,6))}
    add('fixador_guidao',eh160?'mesa160':'prata',cl,36);add('paraf_guidao','zinco',pf)}
  for(const q of LD){const d=dg(q),x=uni(cruz(d,[0,1,0])),y=cruz(d,x),b=base(q,0),Lg=122,at=(t,r,g)=>soma(soma(soma(b,d,t),x,r*Math.cos(g)),y,r*Math.sin(g));
    add(lado('manopla',q),'borracha',J(grade((u,v)=>{const t=u*Lg,g=v*TAU;let r=16;if(t<7)r=mix(17,22.5,suave(0,2.5,t));else if(t>Lg-5)r=mix(18,15,suave(Lg-4,Lg,t));else{const pn=Math.min(1,suave(.02,.05,((t-7)/22)%1)*(1-suave(.93,.97,((t-7)/22)%1))),fx=suave(.05,.09,Math.abs(((g/TAU*4)%1)-.5)*2>.92?0:.1);r+=pn*fx*(1+.45*Math.sin(t*1.9+g*17)*Math.sin(t*1.9-g*17))}return at(t,r,g)},150,84),torno(soma(b,d,Lg-1),d,[[15,0],[17.5,2],[18,5],[17,8],[13,10],[0,10.5]],32)),44);
    /* caixa de botões: redonda atrás, com o bloco dos botões virado para o piloto */
    const cx=soma(b,d,-22),loc=o=>p=>soma(soma(soma(o,d,p[2]),[1,0,0],p[0]),[0,1,0],p[1]),lc=loc(cx);
    const cxm=J(placa(contorno([[-25,-22],[-8,-30],[14,-27],[25,-12],[26,8],[16,25],[-6,28],[-24,18]],4),-15,19,{ch:5}).move(lc),placa(contorno([[-19,-19],[14,-22],[21,0],[12,19],[-12,20],[-20,4]],5),-22,-12,{ch:3}).move(lc));
    if(q>0)cxm.junta(torno(lc([6,24,-4]),[.3,.95,0],[[8,-6],[8,3],[6,5],[6,12]],16)).junta(torno(lc([14,18,-4]),[.75,.65,0],[[8,-6],[8,3],[6,5],[6,12]],16));
    add(lado('interruptor',q),'preto',cxm,40);
    const bt1=q>0?[['botao_vermelho',[[-26,12,1],[12,15,18]]],['botao',[[-25,-13,1],[7,11,14]]]]:[['botao',[[-25,14,1],[7,9,16]]],['botao',[[-26,0,1],[9,9,13]]],['botao',[[-24,-14,1],[8,11,15]]]];
    bt1.forEach(([m,[c,t]],i)=>add(lado('interruptor_botao'+i,q),m,caixa(c,t,2.4).move(lc)));
    const wz=q*225;add(lado('interruptor_fio',q),'borracha',tubo([lc([-4,-26,4]),soma(lc([4,-34,-14]),[2,-4,0]),[892,1098,q*178],[934,1070,q*112],...(eh160?[[982,1060,q*92],...(q>0?[[1030,1034,94],[1040,980,83]]:[[1030,1034,-76],[1038,975,-72]])]:[[978,1036,q*70],[1012,1012,q*50],[1040,960,q*34]])],5.4,{lados:10}),70);
    const m0=base(q,-58),lm=loc(m0);
    if(q>0){
      /* cilindro mestre: corpo deitado, reservatório com fundo inclinado e tampa de dois parafusos */
      const bom=J(placa(contorno([[-17,-15],[4,-17],[17,-12],[17,12],[2,17],[-15,14]],5),-13,13,{ch:3}).move(lm),torno(lm([26,-6,28]),soma([0,0,0],d,-1),[[0,-6],[10,-6],[11,-4],[11,52],[9.5,55],[0,55]],28),caixa([22,-6,4],[34,26,26],4).move(lm),
        placa([[2,8,1],[46,2,1],[50,31,1],[0,31,1]],-34,30,{ch:3.5}).move(lm));
      add('cilindro_mestre','preto',bom,36);add('tampa_mestre','plastico',placa([[-2,31,1],[52,31,1],[52,36,1],[-2,36,1]],-36,32,{ch:1.6}).move(lm),36);add('paraf_mestre','zinco',J(allen(lm([25,36,-26]),[0,1,0],3.4),allen(lm([25,36,22]),[0,1,0],3.4)));
    }else{add('suporte_manete_e','preto',J(placa(contorno([[-17,-15],[4,-17],[17,-12],[17,12],[2,17],[-15,14]],5),-13,13,{ch:3}).move(lm),placa(contorno([[10,-14],[36,-19],[48,-14],[46,0],[30,4],[10,9]],5),-9,14,{ch:3}).move(lm),torno(lm([33,-7,-10]),soma([0,0,0],d,-1),[[7,-2],[7,10],[5.5,12],[5.5,24],[0,24]],16)),36);
      add('regulagem_cabo_e','zinco',torno(lm([33,-7,-18]),soma([0,0,0],d,-1),[[9.5,0],[9.5,6],[6,7],[6,16],[0,16]],20))}
    /* manete: haste em meia-cana, joelho e bolinha na ponta */
    const pv=lm([40,-9,4]),pt=(a,bx,c)=>soma(soma(pv,d,a),[bx,c,0]),lin=[pt(-4,0,0),pt(14,6,-1),pt(34,13,-3),pt(62,13,-5),pt(96,6,-6),pt(130,1,-6),pt(160,1,-6),pt(176,2,-6)];
    add(q>0?'manete_freio':'manete_embreagem','preto_brilho',J(tubo(lin,k=>k<.12?9:mix(8.4,5.6,Math.min(1,k*1.25)),{lados:16,passo:4}),grade((u,v)=>{const g=u*Math.PI,h=v*TAU,c=pt(180,2,-6);return [c[0]+8.6*Math.sin(g)*Math.cos(h),c[1]+8.6*Math.sin(g)*Math.sin(h),c[2]-q*8.6*Math.cos(g)]},12,20)),50);
    add(lado('pivo_manete',q),'zinco',J(parafuso(soma(pv,[0,9,0]),[0,1,0],5,5),torno(soma(pv,[0,-9,0]),[0,-1,0],[[8,-1],[8,4],[0,4]],6)));
    add(lado('capa_manete',q),'borracha',placa(contorno([[-9,-11],[8,-13],[17,-5],[15,6],[2,10],[-10,7]],4),-7,13,{ch:3}).move(p=>soma(soma(soma(pv,d,p[2]-6),[1,0,0],p[0]-3),[0,1,0],p[1])),40)}
  /* Cabos: os dois do acelerador correm lado a lado, passam entre o guidão e o painel, descem na frente da mesa, por dentro da bengala direita, e vão por cima da tampa do cabeçote até a polia; o da embreagem desce pela esquerda até o motor */
  {const lc=p=>soma(soma(soma(base(1,-22),dg(1),p[2]),[1,0,0],p[0]),[0,1,0],p[1]);
    const ac=(a,k)=>tubo([lc(a),soma(lc(a),k?[16,14,-4]:[8,18,-4]),[k?912:898,1172+k*6,172],[958,1146+k*8,122],[995,1098+k*7,86],...(eh160?[[1020+k*7.5,1048+k*4,84],[1028+k*7.5,1005,77],[1017+k*7.5,950,62],[1002+k*7.5,900,51],[998+k*7.5,862,44],[976+k*7.5,825,45]]:[[1011+k*7,1046+k*4,68],[1017+k*7,1005,59],[1005+k*7.5,955,52],[974+k*7.5,900,48]]),[944+k*7,800,50],[910+k*5,728+k*7,54],...(eh160?[[850,700+k*8,55],[780,694+k*8,54]]:[[850,706+k*8,57],[780,702+k*8,57]]),[722,684+k*8,48],[692,654+k*8,36]],3.4,{lados:10});
    add('cabo_acelerador_a','borracha',ac([9,34,-4],0),70);add('cabo_acelerador_b','borracha',ac([22,26,-4],1),70);
    const lm=p=>soma(soma(soma(base(-1,-58),dg(-1),p[2]),[1,0,0],p[0]),[0,1,0],p[1]);
    add('cabo_embreagem','borracha',tubo([lm([33,-7,-34]),lm([42,-4,-70]),[928,1122,-100],...(eh160?/* passa na frente da mesa, desce pela esquerda do quadro por dentro da guia, na frente do tubo, e só embaixo do escapamento cruza para a direita */[[985,1096,-90],[1016,1030,-79],[1009,960,-71],[1001,915,-64],[1001,880,-46],[989,846,-28],[947,798,-23.5],[948,755,-24.5],[955,707,-28.5],[953,645,-17],[942,580,-3],[928,528,12],[917,496,36],[898,483,58],[866,488,66],[832,500,63],[792,505,57.5]]:[[966,1072,-66],[980,1000,-52],[978,880,-44],...em([[1190,560,10],[1150,640,75]]),/* desce na frente do tubo do escapamento e volta por baixo dele */[930,590,90],[928,540,92],[914,510,91],[888,502,87],[858,507,80],[825,519,68],[792,yCabo,57.5]])],3.8,{lados:10}),70)}

  /* ================= Painel e chave ================= */
  {const X0=eh160?[1055,1099]:[1010,1118],pq=eh160?-.85:-.80,pl=(x,y,z)=>[X0[0]+x*Math.cos(pq)-y*Math.sin(pq),X0[1]+x*Math.sin(pq)+y*Math.cos(pq),z],de=m=>m.move(p=>pl(-p[2],p[1],p[0]));
    /* na 160 o mostrador fica mais alto que as abas e o fundo, para livrar a chave; as abas e o fundo seguem a carenagem do farol */const kre=c=>painelKre({centro:[c[0]-10,c[1]-16],inclina:pq,fundo:52,semBaixo:eh160}),casca=/^(abas_painel|tampas_painel|fundo_painel)$/;
    for(const p of eh160?[...kre(X0).filter(p=>!casca.test(p[0])),...kre([1052,1090]).filter(p=>casca.test(p[0])).map(p=>p[0]==='fundo_painel'?[p[0],p[1],p[2].move(([x,y,z])=>[x-6,y-3,z*1]),p[3]]:p)]:kre(X0))add(...(eh160&&p[0]==='fundo_painel'?[p[0],p[1],J(p[2],/* fecha o vão entre a mesa e o farol */grade((s,t)=>[mix(1063,1024,s),mix(1040,986,s),mix(-46,46,t)],6,10)),p[3]]:p));
    add('suporte_painel','preto',J(...LD.map(q=>tubo([pl(26,10,52*q),[eh160?1052:1032,eh160?1040:1060,50*q],[1030,1012,40*q]],5,{lados:12}))));
    const kt=F(eh160?-37:-34,ko,zk);add('chave_corpo','preto',J(torno(kt,cima,[[22,-60],[24,-58],[24,-30],[21.8,-28],[21.8,5],[20,8],[9,8],[8,5],[0,5]].map(p=>[p[0]*rk,p[1]]),40),caixa([0,0,0],[36*rk,30,40*rk],4).move(p=>F(6+p[1],ko-3+p[0],zk+p[2]))));
    add('chave_miolo','zinco',J(torno(kt,cima,[[8,4],[8,8],[7,9],[0,9]],28),torno(kt,cima,[[15.6,8],[15.4,9],[13.6,9],[13.4,8]],40),/* argola do chaveiro, no furo da chave */eh160?tubo(Array.from({length:33},(_,i)=>{const g=i/32*TAU;return soma(soma(soma(kt,cima,40-11*Math.cos(g)),[fn[0],fn[1],0],-11*Math.sin(g)*.5),Zd,11*Math.sin(g)*.87)}),1.1,{lados:8,passo:3}):new Malha()));
    add('chave','preto_brilho',J(placa([[-4,8,1],[4,8,1],[4,24,1],[9,28],[10,42],[5,48],[-5,48],[-10,42],[-9,28],[-4,24,1]],-1.5,1.5,{ch:.5}).move(p=>{const u=F((eh160?-37:-34)-p[1],ko+p[2]);return [u[0],u[1],zk+p[0]]})))}
  return out;
}
/* Peças do desenho comum que esta frente troca */
export const TROCA=/^r_(aro|raios|niples|cubo|disco|miolo_disco|paraf_disco|valvula)_diant|^r_(canela|bengala|guarda_po|porca_eixo|manopla|comando|botoes2?|suporte_manete|manete)-?1$|^r_(mesa_cima|mesa_baixo|paraf_mesa|pinca|paraf_pinca|mangueira|guidao|fixa_guidao|paraf_guidao|cabos|painel|visor_painel|chave)$/;
