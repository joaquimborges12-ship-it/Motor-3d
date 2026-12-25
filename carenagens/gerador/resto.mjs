// O resto da moto, simples de propósito: rodas, garfo, motor, escapamento. Serve para as carenagens não ficarem soltas no ar.
import {tubo,cil,torno,placa,caixa,grade,Malha,mix,curva,soma} from './geo.mjs';
export function rolante({X,Y,p3,poe}){
  const out=[],J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m},add=(id,mat,m,a)=>out.push(poe('r_'+id,mat,m,a));
  const Zd=[0,0,1];
  const roda=(nome,c,R,larg,aro,disco,raios)=>{
    const w=larg/2,per=[];for(let i=0;i<=18;i++){const g=mix(-1.28,1.28,i/18)*Math.PI/2*1.0;const f=Math.max(0,Math.abs(g)-1.25)/.76;per.push([R-7-(R-7-aro-2)*(1-Math.cos(g))/1.42,Math.sign(g)*w*(Math.sin(Math.min(Math.abs(g),1.5))*1.02-f*f*.42)])}
    const t=J(torno(c,Zd,per,84)),n=Math.round(2*Math.PI*R/46);
    for(let i=0;i<n;i++){const g=i/n*2*Math.PI;for(const [z,l,h,d] of [[0,24,larg*.3,0],[w*.55,26,larg*.2,.5],[-w*.55,26,larg*.2,.5],[w*.86,20,larg*.1,0],[-w*.86,20,larg*.1,0]]){
      const rr=R-7-(1-Math.cos(z/w*1.15))*22,a=g+d*2*Math.PI/n;t.junta(caixa([0,rr+1,z],[l,13,h],2.2).move(p=>[c[0]+p[0]*Math.cos(a)+p[1]*Math.sin(a),c[1]-p[0]*Math.sin(a)+p[1]*Math.cos(a),p[2]+(Math.abs(z)>w*.7?Math.sign(z)*-2:0)]))}}
    add('pneu_'+nome,'pneu',t,30);
    add('aro_'+nome,'aluminio',J(torno(c,Zd,[[aro+9,-larg*.27],[aro+9,-larg*.33],[aro+5,-larg*.34],[aro-7,-larg*.29],[aro-10,-larg*.2],[aro-19,-9],[aro-19,9],[aro-10,larg*.2],[aro-7,larg*.29],[aro+5,larg*.34],[aro+9,larg*.33],[aro+9,larg*.27]],96)),30);
    const s=new Malha();for(let i=0;i<raios;i++){const g=i/raios*2*Math.PI,l=i%2?1:-1,v=(i%4<2?1:-1)*.42,h=36,z=l*24;s.junta(cil([c[0]+h*Math.cos(g+v*2.3),c[1]+h*Math.sin(g+v*2.3),z],[c[0]+(aro-14)*Math.cos(g),c[1]+(aro-14)*Math.sin(g),l*4],1.6,5))}
    add('raios_'+nome,'inox',s,80);
    add('cubo_'+nome,'fundido',J(torno(c,Zd,[[8,-46],[24,-46],[30,-34],[44,-30],[44,-22],[30,-18],[28,18],[44,22],[44,30],[30,34],[24,46],[8,46]],40)));
    const dz=nome==='diant'?-58:58;const d=[];d.push(torno([c[0],c[1],dz],Zd,[[disco-34,-2],[disco,-2],[disco,2],[disco-34,2],[disco-34,-2]],72));
    for(let i=0;i<5;i++){const g=i/5*2*Math.PI;d.push(placa([[34,-9,1],[disco-30,-7,1],[disco-30,7,1],[34,9,1]],dz-3,dz+3,{passo:99,ch:.6}).move(p=>[c[0]+p[0]*Math.cos(g)-p[1]*Math.sin(g),c[1]+p[0]*Math.sin(g)+p[1]*Math.cos(g),p[2]]))}
    d.push(torno([c[0],c[1],dz],Zd,[[20,-5],[38,-5],[38,5],[20,5]],30));add('disco_'+nome,'inox',J(...d));
  };
  const ct=[0,Y(215,484),0],cd=[X(814.5),Y(814.5,490),0];
  roda('tras',ct,312,112,222,110,36);roda('diant',cd,321,92,247,120,36);
  /* Garfo */
  const dir=[X(652),Y(652,196)],pe=[X(801),Y(801,513)],em=t=>[mix(dir[0],pe[0],t),mix(dir[1],pe[1],t)];
  for(const s of [1,-1]){const z=88*s;add('bengala'+s,'inox',J(cil([...em(-.03),z],[...em(.62),z],15.5,28)));
    add('canela'+s,'fundido',J(tubo([[...em(.565),z],[...em(.58),z],[...em(.62),z],[...em(.9),z],[...em(1),z]],q=>q<.08?23:q>.97?20:22.5,{lados:28}),cil([cd[0],cd[1],z-18*s],[cd[0],cd[1],z+14*s],17,24),caixa([mix(pe[0],cd[0],.5),mix(pe[1],cd[1],.5)+4,z],[36,40,26],6)))}
  add('mesa','preto',J(...[[-.0,40],[.27,38]].map(([t,h])=>{const p=em(t);return caixa([p[0]-12,p[1],0],[62,h*.62,214],6)}),cil([em(-.02)[0]-42,em(-.02)[1]+4,0],[em(.27)[0]-42,em(.27)[1],0],30,24)));
  add('pinca','fundido',J(caixa([X(757),Y(757,480),-62],[62,86,44],9)));add('mangueira','preto',J(tubo([p3(757,455,-66),p3(738,436,-84),p3(740,416,-100),p3(718,372,-104),p3(690,300,-104),p3(668,230,-90),p3(640,170,-90)],4.2,{lados:8}),tubo([p3(750,352,104),p3(727,312,104),p3(700,258,104),p3(672,205,96)],3.6,{lados:8})));
  /* Guidão, painel e espelhos */
  const g=[X(628),Y(628,163)];
  add('guidao','preto',J(tubo([[X(590),Y(590,146),370],[X(604),Y(604,147),240],[X(622),Y(622,163),120],[g[0],g[1]-4,55],[g[0],g[1]-4,-55],[X(622),Y(622,163),-120],[X(604),Y(604,147),-240],[X(590),Y(590,146),-370]],11,{lados:14}),caixa([g[0],g[1]-12,0],[40,42,110],5)));
  for(const s of [1,-1]){const a=[X(592),Y(592,146),352*s],b=[X(596),Y(596,146),255*s];add('manopla'+s,'borracha',J(tubo([b,soma(b,soma(a,b,-1),.1),soma(b,soma(a,b,-1),.95),a],q=>q<.08?20:16.5+1*Math.cos(q*60),{lados:18,passo:4}),cil(a,soma(a,[-2,0,30*s]),14.5,18)));
    add('comando'+s,'preto',J(caixa([b[0]+4,b[1],232*s],[40,40,40],9),caixa([b[0]+30,b[1]+6,200*s],[34,26,44],8),tubo([[b[0]+34,b[1]-4,215*s],[b[0]+56,b[1]-10,250*s],[b[0]+50,b[1]-10,330*s],[b[0]+44,b[1]-9,384*s]],q=>q>.96?8:5.5,{lados:10})));
    add('haste'+s,'preto',J(tubo([[X(594),Y(594,128),205*s],[X(588),Y(588,112),222*s],[X(577),Y(577,95),268*s]],4,{lados:10}),grade((u,v)=>{const r=Math.sin(u*Math.PI/2)**.6,k=v*2*Math.PI;return [X(566)+34*(1-u)**1.2,Y(566,88)+46*r*Math.sin(k),282*s+66*r*Math.cos(k)]},10,36)));
    add('espelho'+s,'espelho',J(torno([X(566)-1,Y(566,88),282*s],[-1,0,0],[[0,0],[1,0]],40).move(p=>[p[0],Y(566,88)+(p[1]-Y(566,88))*44,282*s+(p[2]-282*s)*63])))}
  add('painel','preto',J(caixa([0,0,0],[36,72,150],14).move(p=>{const q=-.62;return [X(661)+p[0]*Math.cos(q)-p[1]*Math.sin(q),Y(662,166)+p[0]*Math.sin(q)+p[1]*Math.cos(q)+4,p[2]]})));
  add('visor_painel','espelho',J(caixa([0,0,0],[2,56,126],.6).move(p=>{const q=-.62;return [X(661)+(p[0]-18.5)*Math.cos(q)-p[1]*Math.sin(q),Y(662,166)+(p[0]-18.5)*Math.sin(q)+p[1]*Math.cos(q)+4,p[2]]})));
  /* Piscas */
  for(const s of [1,-1])for(const [n,u,v,z,d] of [['f',683,161,150,1],['t',137,219,104,-1]]){const c=[X(u),Y(u,v),(z+62)*s];
    add('pisca_haste_'+n+s,'preto',J(tubo([[X(u)-(d>0?14:-6),c[1],(z-26)*s],[c[0],c[1],(z+20)*s],[c[0],c[1],(z+34)*s]],q=>mix(12,15,q),{lados:14}),grade((a,b)=>{const k=a*Math.PI/2,w=b*2*Math.PI;return [c[0]-d*26*Math.cos(k),c[1]+23*Math.sin(k)*Math.sin(w),c[2]+36*Math.sin(k)*Math.cos(w)]},8,24)));
    add('pisca_lente_'+n+s,'cristal',J(grade((a,b)=>{const k=a*Math.PI/2,w=b*2*Math.PI;return [c[0]+d*24*Math.cos(k)**.8,c[1]+22.5*Math.sin(k)*Math.sin(w),c[2]+35.5*Math.sin(k)*Math.cos(w)]},10,24)));
    add('pisca_lampada_'+n+s,'ambar',J(torno([c[0]+d*2,c[1],c[2]],[d,0,0],[[7,-4],[8,6],[6,12],[0,15]],14)))}
  /* Quadro, balança e amortecedor */
  const T=(l,r,o)=>tubo(l,r,o),q=[T([p3(652,205,0),p3(630,290,0),p3(609,392,0),p3(603,430,0),p3(594,466,0)],19)];
  for(const s of [1,-1]){q.push(T([p3(596,455,20*s),p3(590,474,52*s),p3(570,492,86*s),p3(548,505,92*s),p3(490,503,92*s),p3(455,494,92*s),p3(436,470,92*s),p3(441,420,92*s),p3(452,362,94*s),p3(472,322,88*s),p3(500,290,60*s)],13));
    q.push(T([p3(645,222,20*s),p3(590,262,40*s),p3(500,292,58*s),p3(400,322,84*s),p3(300,290,82*s),p3(200,240,74*s)],11),T([p3(438,425,86*s),p3(360,372,80*s),p3(270,300,76*s)],10))}
  q.push(placa([[X(430),Y(430,405)],[X(452),Y(452,410)],[X(456),Y(456,480)],[X(440),Y(440,500)],[X(424),Y(424,488)],[X(424),Y(424,440)]],-96,96,{ch:4}));add('quadro','preto',J(...q));
  const bal=s=>placa([[X(188),Y(188,475),1],[X(222),Y(222,471)],[X(300),Y(300,459)],[X(418),Y(418,450),1],[X(425),Y(425,476),1],[X(320),Y(320,485)],[X(225),Y(225,498)],[X(188),Y(188,500),1]],s*78-13,s*78+13,{ch:4});
  add('balanca','aluminio',J(bal(1),bal(-1),cil([X(418),Y(418,463),-90],[X(418),Y(418,463),90],24)));add('eixo','inox',J(cil([0,ct[1],-104],[0,ct[1],104],10),torno([0,ct[1],96],Zd,[[0,14],[11,14],[14,12],[14,0]],6)));
  const mola=[];for(let i=0;i<=90;i++){const a=i/90,k=a*7*2*Math.PI;const o=[mix(X(372),X(392),a),mix(Y(372,455),Y(392,350),a),0];mola.push([o[0]+32*Math.cos(k),o[1]+6*Math.sin(k),32*Math.sin(k)])}
  add('mola','vermelho_mola',J(tubo(mola,5.5,{lados:8,passo:30})));add('amortecedor','preto',J(cil(p3(372,458,0),p3(392,350,0),17)));
  /* Corrente, coroa e guarda da corrente, lado esquerdo */
  const pin=[X(436),Y(436,463)];add('coroa','inox',J(torno([0,ct[1],-60],Zd,[[60,-3],[88,-3],[88,3],[60,3],[60,-3]],44)));
  add('corrente','preto',J(...[[88,28],[-88,-28]].map(([a,b])=>cil([0,ct[1]+a,-60],[pin[0],pin[1]+b,-60],7,8))));
  add('guarda_corrente','preto',J(placa([[X(172),Y(172,447)],[X(215),Y(215,432)],[X(320),Y(320,437)],[X(400),Y(400,446),1],[X(400),Y(400,455),1],[X(320),Y(320,452)],[X(215),Y(215,450)]],-76,-58,{ch:3})));
  /* Motor */
  const bloco=placa([[X(462),Y(462,440)],[X(470),Y(470,412)],[X(500),Y(500,402)],[X(560),Y(560,404)],[X(576),Y(576,425)],[X(577),Y(577,460)],[X(566),Y(566,487)],[X(536),Y(536,498)],[X(500),Y(500,494)],[X(462),Y(462,484)],[X(456),Y(456,470)]],-88,88,{ch:9});
  const circ=(u,v,r,z0,z1,c=8)=>torno([X(u),Y(u,v),0],Zd,z1>0?[[r,z0],[r,z1-c],[r-c*.4,z1-c*.3],[r-c,z1],[r-c-6,z1-2],[0,z1-2]]:[[r,z0],[r,z1+c],[r-c*.4,z1+c*.3],[r-c,z1],[0,z1]],56);
  add('motor','fundido',J(bloco,circ(500,443,68,60,116),circ(500,443,46,100,124,5),circ(538,456,50,60,112),circ(538,456,30,96,119,4),circ(470,473,20,60,104,4),circ(536,452,72,-60,-116),circ(536,452,44,-100,-124,6),circ(478,455,46,-60,-104)),36);
  const a0=[X(552),Y(552,402)],a1=[X(568),Y(568,322)],eix=[a1[0]-a0[0],a1[1]-a0[1]],L=Math.hypot(...eix),ey=[eix[0]/L,eix[1]/L],ex=[ey[1],-ey[0]],loc=p=>[a0[0]+ex[0]*p[0]+ey[0]*p[1],a0[1]+ex[1]*p[0]+ey[1]*p[1],p[2]],al=[];
  for(let i=0;i<11;i++){const y=8+i*9.6,f=i>7?8:0;al.push(caixa([0,y,0],[118+f,3,126+f],1))}al.push(caixa([0,58,0],[84,120,90],8),caixa([0,132,0],[112,34,118],7),caixa([0,164,0],[104,34,112],12));
  const cil1=new Malha();al.forEach(x=>cil1.junta(x));add('cilindro','fundido',cil1.move(loc));add('vela_tampa','preto',J(torno([X(510),Y(510,355),0],Zd,[[26,20],[28,84],[24,92],[0,92]],30),tubo([p3(516,345,0),p3(490,340,0),p3(452,335,0)],24)));
  /* Miolo escuro: caixa do filtro e bateria */
  add('miolo','preto',J(placa([[X(330),Y(330,300)],[X(400),Y(400,306)],[X(478),Y(478,298)],[X(466),Y(466,322)],[X(448),Y(448,372)],[X(425),Y(425,400)],[X(370),Y(370,392)],[X(322),Y(322,350)]],-88,88,{ch:12})));
  /* Escapamento, lado direito */
  const mu=(a,b,r,k={})=>tubo([a,b],r,k),e0=p3(146,272,150),e1=p3(318,374,140);
  const eixo=t=>[mix(e0[0],e1[0],t),mix(e0[1],e1[1],t),mix(e0[2],e1[2],t)],r1=curva([[0,45],[.62,47],[.8,38],[.93,26],[1,20]]);
  const corpo=grade((s,t)=>{const c=eixo(mix(.07,1,s)),k=t*2*Math.PI,r=r1(s),d=[-.51,.86];return [c[0]+d[0]*r*Math.sin(k)*1.04,c[1]+d[1]*r*Math.sin(k)*1.04,c[2]+r*.86*Math.cos(k)]},30,40,{tampa:true});
  add('escape','preto',J(corpo,tubo([eixo(1),p3(352,394,128),p3(400,404,112),p3(450,402,112),p3(520,392,118),p3(580,396,112),p3(612,408,70),p3(618,392,30),p3(600,372,10),p3(582,358,0)],17,{lados:18})));
  add('ponteira','aluminio',J(grade((s,t)=>{const c=eixo(mix(-.035,.1,s)),k=t*2*Math.PI,r=curva([[0,34],[.12,44],[1,48]])(s),d=[-.51,.86];return [c[0]+d[0]*r*Math.sin(k)*1.04,c[1]+d[1]*r*Math.sin(k)*1.04,c[2]+r*.88*Math.cos(k)]},10,40,{tampa:true})));
  add('protetor_escape','preto_fosco',J(grade((s,t)=>{const c=eixo(mix(.12,.97,s)),k=mix(-.35,1.75,t),r=r1(mix(.05,.97,s))+7-5*Math.abs(2*t-1)**4,d=[-.51,.86];return [c[0]+d[0]*r*Math.sin(k)*1.04,c[1]+d[1]*r*Math.sin(k)*1.04,c[2]+r*.9*Math.cos(k)]},26,18),
    grade((s,t)=>{const u=mix(480,614,s),h=curva([[480,24],[500,31],[545,29],[590,20],[614,14]])(u),v=curva([[480,391],[520,386],[570,392],[614,399]])(u),a=mix(-1,1,t);return p3(u,v+a*h/2,136-26*Math.abs(a)**3-(u>590?(u-590)*.9:0))},24,14)));
  /* Pedaleiras, pedal de freio e cavalete */
  for(const s of [1,-1])add('pedaleira'+s,'preto',J(caixa([X(468),Y(468,508),148*s],[34,18,96],5),caixa([X(462),Y(462,502),100*s],[44,30,14],4)));
  add('pedal_cambio','inox',J(tubo([p3(478,470,-118),p3(505,484,-128),p3(530,490,-132)],6),cil(p3(530,490,-126),p3(530,490,-164),8)));add('pedal_freio','preto',J(tubo([p3(462,486,112),p3(500,506,122),p3(538,494,126)],7),caixa(p3(541,493,136),[34,10,36],3)));
  add('cavalete','preto',J(tubo([p3(452,494,-100),p3(425,520,-120),p3(380,520,-128),p3(330,512,-128)],10,{lados:12}),caixa(p3(326,512,-130),[46,8,40],3)));
  return out;
}
