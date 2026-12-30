// O que fica por baixo dos plásticos da Bros 160 de 2015 a 2021: chassi, bateria com a partida, chicote e parte elétrica.
// Divisão das peças: desenhos do catálogo. O que se vê do chassi por fora vem da foto lateral; o que fica debaixo do tanque e do banco é estimado.
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,suave,soma,sub,uni} from './geo.mjs';
import {G} from './resto.mjs';
const LD=[1,-1],Zd=[0,0,1];
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const giro=(m,c,g)=>{const C=Math.cos(g),S=Math.sin(g);return m.move(p=>[c[0]+(p[0]-c[0])*C-(p[1]-c[1])*S,c[1]+(p[0]-c[0])*S+(p[1]-c[1])*C,p[2]])};
export function baixo160(){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),lado=(id,s)=>id+(s>0?'_d':'_e');
  const em=(l,z)=>l.map(p=>G(p[0],p[1],p[2]??z)),T=(l,r,lados=18)=>tubo(l,r,{lados});

  /* ================= Chassi ================= */
  const cb=[1013.4,873,0],ct=[952.6,998,0],dc=uni(sub(ct,cb)),cabeca=h=>soma(cb,dc,h);
  const desce=em([[1196,490,0],[1165,640,0],[1130,790,0],[1106,880,0],[1098,905,0]]);desce[0]=[972,888,0];desce[desce.length-1]=[880,430,0];
  const viga=[[978,945,0],[930,905,0],[860,858,0],[760,806,0],[690,768,0],[640,744,0]];
  const longa=s=>[[655,748,44*s],[600,724,62*s],[530,706,76*s],[430,697,84*s],[330,712,84*s],[200,758,82*s],[80,810,78*s],[-34,862,74*s],[-74,880,68*s]];
  const q=[torno(cabeca(-2),dc,[[21,0],[28,0],[28.5,3],[28.5,12],[26,15],[26,124],[28.5,127],[28.5,137],[28,140],[21,140]],40),T(viga,22,24),T(desce,19,24)];
  for(const s of LD){
    /* berço, laterais do motor, trilho do banco e braço de baixo */
    /* em mm, pela foto lateral: desce reto na frente, dobra embaixo, sobe por trás do motor inteiro e termina na viga. O diagonal passa onde a pedaleira do garupa parafusa */
    q.push(T([[884,455,6],[885,428,18],[880,385,42],[868,345,64],[842,311,81],[800,286,90],[740,273,92],[650,268,92],[578,275,92],[540,297,94],[517,335,99],[507,382,102],[508,425,101],[519,480,95],[540,545,91],[572,608,84],[604,668,72],[630,716,50],[648,744,26]].map(p=>[p[0],p[1],p[2]*s]),13.2,20),T(longa(s),11.5),
      T([[512,434,94],[440,476,86],[359,521,83],[280,590,78],[200,672,78],[165,722,79],[123,792,79]].map(p=>[p[0],p[1],p[2]*s]),10),
      placa(contorno([[506,436],[528,430],[548,417],[554,402],[547,385],[530,374],[506,370]],4),s>0?98:-105.5,s>0?105.5:-98,{ch:1.5}),
      cil([359,519,80*s],[359,519,114*s],9.5,20),placa(contorno([[398,506],[446,478],[442,456],[426,446],[411,452]],4),s>0?82:-89,s>0?89:-82,{ch:1.2}),cil([423,460,86*s],[423,460,114*s],9.5,20),cil([262,739,82*s],[262,739,97.5*s],8,20),
      /* chapa que segura o silencioso (direita) e o rabicho (esquerda), soldada no trilho */
      ...(s>0?[placa(contorno([[2,752],[10,834],[34,846],[40,826],[34,748],[19,738]],5),84.5,88,{ch:.8})]:[]));
    /* reforço da coluna: chapa entre a viga e o tubo da frente */
    q.push(placa([[985,905,1],[965,860,1],[951,800,1],[938,770,1],[925,800],[900,850],[868,868,1],[930,912,1]],s>0?14:-18,s>0?18:-14,{ch:1}));
    /* olhais: suporte do cabeçote (no furo de cima da placa, ver ENCAIXE), banco e bagageiro */
    q.push(placa(contorno([[705,789],[657,767],[653,741],[667,731],[705,749]],4),s>0?21:-25,s>0?25:-21,{ch:1}));
    q.push(torno([-20,857,(75+9)*s],[0,0,s],[[0,-2],[9,-2],[9,8],[4,8],[4,2]],20),torno([330,723,84*s],[0,1,0],[[0,-4],[8,-4],[8,6],[4,6],[4,0]],18));
    /* orelhas do amortecedor, na travessa */
    q.push(placa(contorno([[540,652],[500,650],[474,640],[457,621],[466,606],[486,606],[530,622]],4),s>0?24:-29,s>0?29:-24,{ch:1}));
  }
  q.push(placa(contorno([[236,668],[222,664],[204,634],[206,612],[226,612],[230,636]],4),-90,-86,{ch:.8}));
  const chapaZ=(pts,ri,e=3)=>{/* chapa deitada: pontos [x,y] do perfil visto de lado, de um trilho ao outro */const [a,b]=pts,d=uni([b[0]-a[0],b[1]-a[1],0]),n=[-d[1],d[0]],L=Math.hypot(b[0]-a[0],b[1]-a[1]),W=ri;
    const f=[];for(const z of [-.5,0,.5])f.push(circulo(L/2,z*W*1.1,L*.17,24));
    return chapa([[0,-W],[L,-W],[L,W],[0,W]].flatMap(([x,y],i,l)=>{const [x2,y2]=l[(i+1)%4];return Array.from({length:12},(_,k)=>[mix(x,x2,k/12),mix(y,y2,k/12)])}),f,-e/2,e/2).move(p=>[a[0]+d[0]*p[0]+n[0]*p[2],a[1]+d[1]*p[0]+n[1]*p[2],p[1]])};
  q.push(chapaZ([[625,742],[575,722]],60),chapaZ([[270,741],[215,760]],82),chapaZ([[-24,868],[-72,888]],70),
    T([[591,642,-76],[566,642,-64],[546,641,-42],[545,641,0],[546,641,42],[566,642,64],[591,642,76]],13,24),cil(G(842,1012,-90),G(842,1012,90),13,22),cil([522,461,-92],[522,461,92],9,20),cil([648,746,-44],[648,746,44],15,24),torno([640,744,0],uni([-1,-.45,0]),[[22,-3],[22,1],[19,4],[0,4]],24),
    cil([128,790,-76],[128,790,76],8,16));
  /* suporte do cilindro mestre de trás e do chicote */
  q.push(placa(contorno([[421,436],[486,446],[508,436],[508,374],[482,365],[421,365]],4),97.8,100,{ch:.6}));
  /* barra da borracha de trás do tanque, presa na travessa, embaixo da ponta do tanque (lugar do suplemento; suporte estimado) */
  for(const s of LD)q.push(placa(contorno([[590,726],[578,729],[526,724],[514,723],[513,711],[526,711],[580,718]],4),s>0?22.4:-25,s>0?25:-22.4,{ch:.4}));
  q.push(cil([520,717,-25],[520,717,25],6.2,20));
  add('chassi','preto_brilho',J(...q),40);

  /* Placas e parafusos que seguram o motor. O motor é parte do chassi: sem ele o quadro torce */
  for(const s of LD){const z=(a,b)=>s>0?[a,b]:[-b,-a],pl=(l,a,b,ch=1.2)=>placa(l,...z(a,b),{ch});
    add(lado('placa_cabecote',s),'preto',pl(contorno([[806,770],[770,790],[744,770],[752,740],[768,712],[772,686],[790,682],[800,694],[796,722],[812,748]],4),27,31.5),38);
    add(lado('placa_motor_frente',s),'preto',pl(contorno([[812,445],[815,461],[830,470],[866,494],[892,512],[907,506],[905,482],[898,450],[886,442],[850,444]],4),34,40,1.5),38);
    add(lado('placa_motor_tras',s),'preto',pl(contorno([[512,528],[534,532],[566,506],[574,488],[562,476],[538,484],[516,500]],4),72,77),38)}
  const passa=(x,y,z,r,L=0)=>J(parafuso([x,y,z],Zd,r,r*.8),cil([x,y,-z],[x,y,z],r*.62,14),torno([x,y,-z],[0,0,-1],[[r*1.6,-1],[r*1.6,1],[r*1.35,1.6],[r*1.35,r*1.3],[r*.6,r*1.3],[r*.6,r*.6]],6));
  const g=(u,v,z)=>G(u,v,z);
  add('paraf_motor_cabecote','zinco',J(passa(784,694,31.5,6.5),passa(770,772,31.5,6.5)));
  add('paraf_motor_frente','zinco',J(...[[1064,890],[1110,885],[1118,855]].map(([u,v])=>{const p=g(u,v,40);return passa(p[0],p[1],40,6.5)})));
  {const p=g(1043,970,60);add('paraf_motor_baixo','zinco',passa(p[0],p[1],64,6.5))}
  add('paraf_motor_tras','zinco',J(passa(556,494,78,8),passa(526,516,78,8)));
  add('borracha_tanque_frente','borracha',J(...LD.map(s=>placa(contorno([[912,914],[880,898],[884,886],[918,902],[922,912]],3),s>0?18:-30,s>0?30:-18,{ch:3}))));
  add('borracha_tanque_tras','borracha',J(torno([520,717,-22],Zd,[[6.4,0],[9.6,0],[10.6,1],[10.6,43],[9.6,44],[6.4,44]],32)));
  add('guia_cabo_embreagem','zinco',J(tubo([[944,700,-19],[948,704,-34],[956,716,-38],[964,712,-34],[962,702,-27]],2.4,{lados:10}),parafuso([944,700,-17],[0,0,-1],5,4)));
  /* Trava de capacete */
  add('porta_capacete','zinco',J(caixa([214,622,-96],[34,20,16],3),torno([208,622,-104],[0,0,-1],[[10,-2],[10,6],[9,7.5],[5,7.5],[4.6,5.5],[0,5.5]],28),tubo([[230,626,-98],[243,622,-98],[246,604,-98],[236,594,-98],[222,597,-98]],3.6,{lados:12}),caixa([208,622,-111],[7,1.4,1],.2)));

  /* ================= Bateria e partida ================= */
  {const c=[326,642,0],m=new Malha();
    add('bateria','preto_fosco',J(caixa([c[0],c[1]-6,0],[70,66,110],3)),38);
    add('bateria_tampa','bateria',J(caixa([c[0],c[1]+32,0],[72,12,112],2.5),caixa([c[0]-10,c[1]+41,0],[44,8,62],2),...LD.map(s=>caixa([c[0]+22,c[1]+39,44*s],[18,5,16],1))),38);
    add('bateria_polos','metal',J(...LD.map(s=>J(caixa([c[0]+22,c[1]+45,44*s],[13,9,12],1),torno([c[0]+22,c[1]+50,44*s],[0,1,0],[[5.5,0],[5.5,4],[3,4.4],[0,3]],18)))));
    /* Caixa de plástico: fundo, quatro paredes com abas e um bolso atrás para o relé */
    const e=3,x0=276,x1=372,y0=594,h=74,z0=62,pr=(l,a,b)=>placa(l,a,b,{ch:1});
    m.junta(caixa([(x0+x1)/2,y0,0],[x1-x0,e,2*z0],.8));
    for(const s of LD)m.junta(pr([[x0,y0,1],[x1,y0,1],[x1+6,y0+h-16],[x1-10,y0+h],[x0+22,y0+h],[x0-4,y0+h-22,1]],s>0?z0-e:-z0,s>0?z0:-z0+e)).junta(caixa([(x0+x1)/2+6,y0+h-2,(z0+7)*s],[62,e,16],.8)).junta(caixa([x0+26,y0+h*.45,(z0+2)*s],[5,h*.8,4],1)).junta(caixa([x0+62,y0+h*.45,(z0+2)*s],[5,h*.8,4],1));
    m.junta(caixa([x1-e/2,y0+24,0],[e,48,2*z0],.8)).junta(caixa([x0+e/2,y0+30,0],[e,60,2*z0],.8));
    /* continuação para trás, que protege da roda */
    const chao=(s,t)=>{const x=mix(x0+4,112,s),y=mix(y0+56,732,suave(0,1,s)*.55+s*.45),k=mix(-1,1,t);return [x,y-10*Math.abs(k)**4+0,k*mix(60,54,s)]};
    m.junta(grade((a,b)=>soma(chao(a,b),[0,1.6,0]),14,16)).junta(grade((a,b)=>soma(chao(a,1-b),[0,-1.6,0]),14,16));
    m.junta(caixa([182,712,36],[46,6,46],1)).junta(caixa([160,724,36],[4,26,46],1)).junta(caixa([182,724,58],[46,26,4],1));
    add('caixa_bateria','textura',m,34);
    /* Cinta de borracha por cima da bateria, do gancho ao parafuso */
    const ci=[[384,604],[386,650],[376,684],[352,690.5],[326,692],[296,690.5],[274,684],[266,650]],fita=(pts,z0,z1,e)=>placa([...pts.map(p=>[...p]),...[...pts].reverse().map((p,i,l)=>[p[0]+(p[0]>c[0]?-e:e)*(p[1]<686?1:.2),p[1]-(p[1]>=684?e:0)])],z0,z1,{ch:.6});
    add('cinta_bateria','borracha',J(fita(ci,-9,9,4)),36);
    add('paraf_cinta_bateria','zinco',parafuso([385,612,0],[1,0,0],6,5));
    /* Relé de partida com o fusível principal */
    const r=[182,738,36];
    add('rele_partida','preto_fosco',J(caixa([r[0],r[1],r[2]],[34,34,30],2),caixa([r[0]-4,r[1]+20,r[2]-2],[24,8,20],1.5)));
    add('rele_partida_bornes','metal',J(...LD.map(s=>J(cil([r[0]+18,r[1]+4,r[2]+8*s],[r[0]+30,r[1]+4,r[2]+8*s],3,14),torno([r[0]+20,r[1]+4,r[2]+8*s],[1,0,0],[[5.6,0],[5.6,4],[3,4]],6)))));
    add('borracha_rele','borracha',J(...[[-19,0,4,24,36],[19,-8,4,10,36]].map(([x,y,l,a,p])=>caixa([r[0]+x,r[1]+y-8,r[2]],[l,a,p],1.4)),caixa([r[0],r[1]-19,r[2]],[42,4,37],1.4),...LD.map(s=>caixa([r[0],r[1]-8,r[2]+17*s],[42,24,4],1.4))));
    const f=[r[0]-4,r[1]+27,r[2]-2];add('fusivel_principal','fusivel',J(caixa(f,[17,7,5],.8),caixa([f[0],f[1]+4,f[2]],[19,2.4,6],.6)));
    add('fusivel_principal_pes','metal',J(...LD.map(s=>caixa([f[0]+5.4*s,f[1]-7,f[2]],[4,9,.9],.2))));
    /* Cabos grossos: positivo, do motor de partida e terra */
    const olhal=(p,d,k=1)=>torno(p,d,[[3.2,-1],[7*k,-1],[7*k,1],[3.2,1],[3.2,-1]],20);
    add('cabo_positivo','vermelho',tubo([[c[0]+22,c[1]+52,50],[c[0]+20,c[1]+60,64],[290,712,70],[246,734,68],[222,744,54],[213,742,45]],4.6,{lados:14}));
    add('cabo_positivo_ponta','metal',J(olhal([c[0]+22,c[1]+55,44],[0,1,0]),olhal([214,742,44],[1,0,0])));
    add('capa_terminal','vermelho',J(caixa([c[0]+22,c[1]+59,47],[21,10,24],3),caixa([c[0]+21,c[1]+57,62],[13,9,14],3)));
    add('cabo_partida','borracha',tubo([[213,742,28],[232,752,30],[262,744,46],[330,700,60],[430,686,60],[504,680,64],[517,640,68],[548,602,70],[602,586,70],[644,560,64],[664,546,48],[668,538,34]],4.8,{lados:14}));
    add('cabo_partida_ponta','borracha',J(torno([668,540,32],[0,-1,0],[[0,-8],[8,-7],[10,-2],[10,4],[8,7],[0,7]],22)));
    add('cabo_terra','preto_fosco',tubo([[c[0]+22,c[1]+52,-50],[c[0]+34,c[1]+56,-62],[400,694,-66],[470,684,-62],[530,640,-66],[566,590,-70],[590,545,-66],[622,520,-60],[640,511,-52]],4.4,{lados:14}));
    add('cabo_terra_ponta','metal',J(olhal([c[0]+22,c[1]+55,-44],[0,1,0]),olhal([644,508,-50],[0,0,1])))}

  /* ================= Chicote e parte elétrica ================= */
  const con=(p,d,[l,a,b]=[22,12,15])=>{/* conector: caixa com a trava em cima, apontada para d */const D=uni(d),A=Math.abs(D[1])>.95?[1,0,0]:[0,1,0],S=uni([D[1]*A[2]-D[2]*A[1],D[2]*A[0]-D[0]*A[2],D[0]*A[1]-D[1]*A[0]]),U=[S[1]*D[2]-S[2]*D[1],S[2]*D[0]-S[0]*D[2],S[0]*D[1]-S[1]*D[0]];
    return J(caixa([0,0,0],[l,a,b],1.2),caixa([l*.12,a*.62,0],[l*.55,a*.3,b*.4],.8),caixa([-l*.42,0,0],[l*.2,a*1.12,b*1.12],.8)).move(q=>[0,1,2].map(i=>p[i]+D[i]*q[0]+U[i]*q[1]+S[i]*q[2]))};
  const copo=(p,d,r,h)=>torno(p,d,[[5,-4],[r*.55,-2],[r*.92,4],[r,9],[r,h],[r-2,h],[r-2.4,12],[0,12]],32);
  const tronco=[[1000,968,-46],[986,940,-50],[958,905,-46],[910,868,-34],[850,828,-32],[760,780,-32],[690,752,-38],[630,728,-46],[560,700,-54],[470,684,-60],[370,686,-60],[270,722,-60],[170,768,-58],[70,822,-54],[-20,872,-40],[-74,896,-18],[-104,908,0]];
  const ramos=[[[958,905,-46],[966,880,-52],[974,845,-54],[978,820,-52]],[[910,868,-34],[902,872,-10],[900,880,14],[904,880,26]],[[850,828,-32],[844,838,-20],[836,846,-4],[826,850,22]],[[690,752,-38],[668,730,-44],[650,700,-42],[642,676,-32]],[[630,728,-46],[604,734,-36],[572,734,-30],[556,718,-28]],[[560,700,-54],[542,696,-60],[528,684,-64],[520,664,-68]],[[270,722,-60],[252,750,-40],[232,772,-10],[214,766,14]],[[170,768,-58],[150,778,-48],[128,776,-40],[122,768,-18]],[[1000,968,-46],[1006,972,-44],[1014,975,-38]],[[986,940,-50],[1004,922,-44],[1020,914,-36]]];
  add('chicote','borracha',J(tubo(tronco,s=>s<.62?8.2:6.4,{lados:16}),...ramos.map(l=>tubo(l,4,{lados:10})),copo([1000,960,-46],uni([.35,-.92,-.05]),0+17,44),copo([-104,908,0],uni([-.9,.1,.35]),15,40)),44);
  add('chicote_fitas','fita',J(...[3,5,7,9,11,13].map(i=>{const a=tronco[i],b=tronco[i+1],d=uni(sub(b,a));return cil(a,soma(a,d,16),(i<10?8.2:6.6)+1,16)})));
  add('chicote_conectores','leitoso',J(...[1,2,3,5,7,8,9].map(i=>{const l=ramos[i],a=l[l.length-1],d=sub(a,l[l.length-2]);return con(soma(a,uni(d),8),d)})));
  add('chicote_conector_modulo','preto_fosco',J(con(soma([556,718,-28],[-6,-8,0]),[-.5,-.8,0],[24,14,34]),con([215,766,12],[-.6,-.3,.7],[24,14,20]),con([120,764,-18],[-.6,-.8,.1],[24,16,24])));
  /* Bobina, cabo de vela e cachimbo */
  add('bobina','preto_fosco',J(placa(contorno([[836,816],[866,834],[862,850],[846,862],[822,848],[826,828]],3),24,56,{ch:4}),torno([836,846,40],uni([-.6,.8,0]),[[0,0],[10,0],[10,14],[8,16],[0,16]],24)),36);
  add('bobina_nucleo','aco_escuro',J(placa([[826,810,1],[872,838,1],[866,848,1],[820,820,1]],28,52,{ch:.6}),caixa([878,846,40],[14,5,14],1),caixa([816,810,40],[14,5,14],1)));
  add('paraf_bobina','zinco',J(allen([880,849,40],uni([-.5,.86,0]),4.6),allen([814,813,40],uni([-.5,.86,0]),4.6)));
  add('cabo_vela','borracha',tubo([[827,859,40],[813,866,45],[802,848,50],[799,800,55],[797,740,66],[789,690,92],[782,650,94],[781,626,84]],3.6,{lados:12}));
  {const a=[781,582,44],b=[781,612,72];add('cachimbo_vela','borracha',J(tubo([a,[781,598,60],b,[781,628,85]],s=>mix(9.5,6.2,suave(.55,.9,s)),{lados:20}),torno([781,590,51],uni(sub(b,a)),[[9,-4],[12,-3],[12,1],[9,2]],24)))}
  /* Regulador retificador: corpo com aletas */
  {const c=[96,752,-14],g0=.42,m=J(caixa([c[0],c[1]-7,c[2]],[66,8,58],2),...Array.from({length:8},(_,i)=>caixa([c[0]-28+i*8,c[1]+4,c[2]],[3,18,52],1)),caixa([c[0],c[1]-6,c[2]-34],[18,6,14],2),caixa([c[0],c[1]-6,c[2]+34],[18,6,14],2));add('regulador','fundido',giro(m,c,-g0),34);
    add('regulador_conector','preto_fosco',giro(caixa([c[0]+40,c[1]-4,c[2]],[18,14,30],2),c,-g0));add('paraf_regulador','zinco',giro(J(...LD.map(s=>parafuso([c[0],c[1]-3,c[2]+35*s],[0,1,0],4.4,4))),c,-g0))}
  /* Módulo da injeção, dentro da capa de borracha */
  {const c=[506,684,-40],g0=.12;add('modulo','preto_fosco',giro(J(caixa([c[0]+6,c[1]+4,c[2]],[88,54,18],2),...Array.from({length:6},(_,i)=>caixa([c[0]-26+i*12,c[1]+4,c[2]-9],[3,46,3],.8)),caixa([c[0]+52,c[1]+6,c[2]],[16,40,15],2)),c,g0),34);
    add('modulo_capa','borracha',giro(J(caixa([c[0]-34,c[1]+4,c[2]],[10,64,28],3),caixa([c[0]-4,c[1]-25,c[2]],[66,6,28],2),caixa([c[0]-4,c[1]+33,c[2]],[66,6,28],2),caixa([c[0]-4,c[1]+4,c[2]+12.5],[66,56,3.5],1)),c,g0),34)}
  /* Buzina: disco de aço à esquerda do tubo da frente. Lugar medido na foto oficial 3/4 da esquerda: aparece no vão entre o tubo e a aba */
  {const c=[925,672,-82],d=uni([.8,-.1,-.6]);add('buzina','preto',J(torno(c,d,[[0,-20],[11,-20],[12,-13],[27,-9],[32,-6],[35,-2],[35,2],[33,4],[30,4],[28,2],[0,2]],48)),36);add('buzina_tampa','preto_brilho',J(torno(c,d,[[28,2],[28,4],[22,5.4],[19.5,3],[17,3],[15,6.4],[8,7],[0,7]],44)));
    add('buzina_suporte','zinco',J(tubo([soma(c,d,-18),[912,698,-64],[926,736,-40],[940,756,-22]],s=>5,{lados:4}),parafuso([944,756,-19],[0,0,-1],5,4)))}
  /* Relé dos piscas, na borracha (até 2017) */
  {const c=[918,884,34];add('rele_pisca','preto_fosco',giro(J(caixa(c,[26,30,24],2),caixa([c[0],c[1]-17,c[2]],[14,6,14],1)),c,.45));add('rele_pisca_borracha','borracha',giro(J(caixa([c[0],c[1]+4,c[2]],[31,12,29],3),caixa([c[0]-2,c[1]+4,c[2]-17],[12,16,8],2)),c,.45))}
  /* Sensor de inclinação: desliga o motor se a moto cai */
  {const c=[1026,934,-10];add('sensor_inclinacao','preto_fosco',J(caixa(c,[14,34,30],2),caixa([c[0]+8,c[1]+2,c[2]],[6,20,18],2),...LD.map(s=>torno([c[0]-6,c[1],c[2]+22*s],[1,0,0],[[4,0],[9,0],[9,9],[4,9],[4,0]],22))));add('sensor_inclinacao_paraf','zinco',J(...LD.map(s=>parafuso([c[0]+4,c[1],c[2]+22*s],[1,0,0],4,4))))}
  /* Porta-fusíveis do chicote */
  {const c=[140,776,8];add('caixa_fusivel','preto_fosco',J(caixa(c,[24,22,30],2),caixa([c[0],c[1]+12,c[2]],[26,4,32],1)));add('fusivel','fusivel2',J(...LD.map(s=>caixa([c[0]+0,c[1]+18,c[2]+7*s],[12,9,4.4],.7))));add('fusivel_pes','metal',J(...LD.flatMap(s=>LD.map(k=>caixa([c[0]+3.6*k,c[1]+12,c[2]+7*s],[2.6,7,.8],.2)))))}
  /* Tampa do pinhão, prateada: gota com a borda da frente em volta da tampa do alternador e o risco em C no meio */
  {const b=contorno([[551,505],[545,482],[546,446],[561,407],[570,385],[591,352,1],[604,356],[632,366],[652,388],[661,415],[656,444],[640,465]],5),C0=[612,424],m=J(placa(b,-92,-87.5,{ch:1.6}));
    /* parede em volta, menos atrás, por onde a corrente sai */
    const v=contorno([[591,353,1],[604,357],[632,367],[652,389],[660,415],[655,443],[639,463],[552,503,1]],5,false);m.junta(grade((s,t)=>{const p=v[Math.round(s*(v.length-1))];return [p[0],p[1],mix(-88,-64,t)]},v.length-1,2)).junta(grade((s,t)=>{const p=v[Math.round((1-s)*(v.length-1))],d=uni([p[0]-600,p[1]-425,0]);return [p[0]-d[0]*2.4,p[1]-d[1]*2.4,mix(-88,-64,t)]},v.length-1,2));
    m.junta(tubo(Array.from({length:40},(_,i)=>{const g=-2.2+i/39*4.5;return [C0[0]-24*Math.cos(g),C0[1]+24*Math.sin(g),-92.2]}),2.2,{lados:10,passo:40}));
    add('tampa_pinhao','fundido',m,34)}
  /* Parafusos do silencioso vão no escapamento; aqui, os quatro do para-lama dianteiro ficam em bros160-2015.mjs */
  encaixa(out);
  return out;
}
/* As placas e os parafusos que prendem o motor vão até os furos do motor de verdade, medidos no 3D e aprovados pelo mecânico em 29/12/2026.
   Em mm: [x e y do furo como desenhado acima, x e y do furo do motor, quanto o lado esquerdo e o direito andam para os lados até encostar na orelha].
   Cada parafuso vai inteiro para o furo dele. A placa acompanha e estica entre os dois primeiros furos. */
const ENCAIXE=[
  ['paraf_motor_cabecote',['placa_cabecote_d','placa_cabecote_e'],[[784,694,699.3,683.3,-31,0],[770,772,685.3,761.3]]],
  ['paraf_motor_frente',['placa_motor_frente_d','placa_motor_frente_e'],[[826.5,452,826.4,441.7,-12.5,12.5],[886.5,458,886.4,447.7],[897,497,896.9,486.7]]],
  ['paraf_motor_baixo',[],[[798.5,352,567,325.8]]],
  ['paraf_motor_tras',['placa_motor_tras_d','placa_motor_tras_e'],[[556,494,581,482,47.8,-47.8],[526,516,526,516]]]];
function encaixa(out){for(const [paraf,placas,furos] of ENCAIXE){const l=p=>p[2]<0?4:5,m=n=>out.find(o=>o[0]==='r_'+n)[2],[A,B=A]=furos,dx=B[0]-A[0],dy=B[1]-A[1],q=dx*dx+dy*dy||1;
  m(paraf).move(p=>{const f=furos.find(f=>Math.hypot(p[0]-f[0],p[1]-f[1])<16);if(!f)throw Error(paraf+' fora do furo: '+p);return [p[0]+f[2]-f[0],p[1]+f[3]-f[1],p[2]+(f[l(p)]||0)]});
  for(const n of placas)m(n).move(p=>{const t=Math.max(0,Math.min(1,((p[0]-A[0])*dx+(p[1]-A[1])*dy)/q)),anda=e=>(A[e+2]-A[e])*(1-t)+(B[e+2]-B[e])*t;return [p[0]+anda(0),p[1]+anda(1),p[2]+(A[l(p)]||0)*(1-suave(0,1,t))]})}}
export const TROCA_BAIXO=/^r_(motor_tampa_pinhao|quadro|suporte_motor|paraf_quadro|suporte_freio|cachimbo_vela)$/;
