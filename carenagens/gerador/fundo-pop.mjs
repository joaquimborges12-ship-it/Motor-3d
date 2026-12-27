// A moto que aparece transparente atrás da parte elétrica: rodas, quadro, plásticos, banco, tanque e motor. É só cenário.
// Contornos vistos de lado: medidos na foto lateral oficial. Larguras e o que fica debaixo dos plásticos: a olho, pelas figuras do manual.
import {tubo,cil,torno,placa,caixa,grade,contorno,painel,Malha,mix,curva,soma,sub,uni,suave} from './geo.mjs';
import {casco} from './casco.mjs';
import {P,M,LD,E} from '../../eletrica/gerador/medidas.mjs';
import {motor} from '../../eletrica/gerador/motor110.mjs';
import {S} from '../../eletrica/gerador/foto110.mjs';
import {plasticos110} from '../../eletrica/gerador/plasticos110.mjs';
const TAU=2*Math.PI,Zd=[0,0,1];
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const em=l=>l.map(p=>P(...p));
export function fundo110(){
  const out=[],add=(id,mat,m,a)=>out.push(['f_'+id,mat,m,a]);
  /* ---------- Rodas ---------- */
  const roda=(nome,c,R,w,aro,cubo,larg)=>{
    const h=R-aro,pf=contorno([[0,R],[w*.45,R-2.5],[w*.8,R-10],[w*.98,R-h*.42],[w*.92,aro+h*.25],[w*.62,aro-1]],7,false);
    add('pneu_'+nome,'pneu',torno(c,Zd,[...[...pf].reverse().map(p=>[p[1],-p[0]]),...pf.slice(1).map(p=>[p[1],p[0]])],72),40);
    const l=w*.62;add('aro_'+nome,'polido',torno(c,Zd,[[aro+4,-l],[aro-1,-l-1],[aro-7,-l+3],[aro-9,-l+9],[aro-13,-6],[aro-13,6],[aro-9,l-9],[aro-7,l-3],[aro-1,l+1],[aro+4,l]],72),40);
    const s=new Malha();for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,z=(i%2?1:-1)*larg*.42,ga=g+(i%4<2?1:-1)*.62;s.junta(tubo([[c[0]+(cubo-4)*Math.cos(ga),c[1]+(cubo-4)*Math.sin(ga),z],[c[0]+(aro-12)*Math.cos(g),c[1]+(aro-12)*Math.sin(g),z*.12]],1.6,{lados:4}))}
    add('raios_'+nome,'inox',s,70);
    add('cubo_'+nome,'fundido',torno(c,Zd,[[0,-larg*.62],[16,-larg*.62],[18,-larg*.5],[cubo-3,-larg*.5],[cubo,-larg*.46],[cubo,-larg*.36],[cubo*.82,-larg*.3],[cubo*.78,larg*.3],[cubo,larg*.36],[cubo,larg*.46],[cubo-6,larg*.5],[20,larg*.6],[0,larg*.62]],40),34);
  };
  const ct=[0,259,0],cd=[1234,278,0];
  roda('tras',ct,259,42,181,68,92);roda('diant',cd,276,32,219,76,84);
  /* ---------- Garfo, coluna e guidão ---------- */
  const gx=y=>1226-(y-278)*.4986,g=(y,z)=>[gx(y),y,z],coluna=[-.4462,.8949,0];
  for(const s of LD){
    add('garfo_'+(s>0?'d':'e'),'fundido_liso',J(tubo([g(222,78*s),g(250,78*s),g(420,78*s),g(485,78*s)],q=>q<.12?17:q>.86?23:20,{lados:18}),cil(g(470,78*s),g(650,78*s),13,16),cil([1234,278,78*s],[1234,278,104*s],15,18)),40);
    add('guarda_po_'+(s>0?'d':'e'),'borracha',tubo([g(462,78*s),g(474,78*s),g(496,78*s),g(504,78*s)],q=>q<.3?26:q<.75?25:17,{lados:20,passo:4}),36);
  }
  const col=h=>soma([979,650,0],coluna,h);
  add('mesa','preto',J(cil(g(600,-90),g(600,90),17,16),cil(g(630,-88),g(630,88),13,16),cil(g(612,0),col(-24),22,18)),40);
  add('eixo_diant','zinco',cil([1234,278,-108],[1234,278,108],8,14));
  add('coluna','preto_brilho',J(torno(col(-12),coluna,[[0,0],[28,0],[28,14],[23,17],[23,132],[29,136],[29,152],[20,156],[15,158],[15,190],[0,190]],28)),40);
  const bar=[[892,808,0],[891,811,46],[884,836,88],[873,880,110],[860,928,126],[849,951,146],[836,957,192],[804,960,300],[778,958,368]];
  add('guidao','preto_brilho',tubo([...[...bar].reverse().map(p=>[p[0],p[1],-p[2]]),...bar.slice(1)],11,{lados:14,passo:16}));
  for(const s of LD){const n=s>0?'d':'e',a=[822,958.6,246*s],b=[777,958,372*s];
    add('manopla_'+n,'borracha',J(cil(a,b,16.5,18),cil(soma(b,uni(sub(b,a)),-6),b,19,18)));
    add('manete_'+n,'preto',J(tubo([[846,957,204*s],[874,958,214*s],[888,954,260*s],[872,950,330*s],[866,949,362*s]],q=>q>.96?8:6,{lados:10}),caixa([850,957,205*s],[40,24,26],5)),40);
    /* espelho: concha inclinada para dentro, virada para quem pilota */
    const e=S(955,90,332),fo=[-.5,0,.866],ns=[.866,0,.5],co=contorno([[88,4],[66,38],[22,52],[-30,46],[-68,14],[-74,-14],[-58,-40],[-10,-50],[46,-42],[78,-24]],9),k=co.length,no=(a,b,c)=>[e[0]+fo[0]*a*.95+ns[0]*c,e[1]+b*.95,(e[2]+fo[2]*a+ns[2]*c)*s];
    add('espelho_'+n,'preto',J(tubo([S(992,250,197),S(992,205,197),S(991,172,198),S(989,160,204),S(981,135,242),S(970,108,286)].map(p=>[p[0],p[1],p[2]*s]),5,{lados:10,passo:8}),cil([...S(992,232,197).slice(0,2),197*s],[...S(991,190,197).slice(0,2),197*s],9.5,14),
      grade((u,v)=>{const q=co[Math.round(v*k)%k],r=Math.cos(u*Math.PI/2)**.55;return no(q[0]*r,q[1]*r,u?5+32*Math.sin(u*Math.PI/2):0)},9,k),grade((u,v)=>{const q=co[Math.round(v*k)%k];return no(q[0]*u*.95,q[1]*u*.95,-1)},1,k)),50)}
  /* ---------- Quadro ---------- */
  const viga=[[958,650,0],[890,592,0],[800,534,0],[710,492,0],[620,470,0],[560,452,0]],q=[tubo(viga,s=>mix(31,28,s),{lados:22,passo:30})];
  for(const s of LD){q.push(tubo([[700,494,24*s],[655,512,58*s],[600,532,76*s],[540,548,77*s],[400,582,83*s],[283,615,88*s],[114,655,90*s],[10,680,86*s],[-70,700,70*s],[-105,706,30*s],[-108,707,0]],12.5,{lados:14,passo:26}),
      tubo([[566,452,24*s],[540,420,50*s],[505,360,66*s],[478,300,70*s],[470,250,70*s],[474,206,66*s]],13,{lados:12,passo:26}),
      tubo([[520,400,62*s],[400,480,84*s],[270,575,90*s],[190,636,90*s]],10,{lados:12,passo:40}),
      placa([[96,664,1],[132,656,1],[126,582],[114,574],[102,582]],s>0?92:-97,s>0?97:-92,{ch:1}),
      placa([[700,500,1],[800,540,1],[800,470],[770,430],[745,430],[716,470]],s>0?24:-28,s>0?28:-24,{ch:1}))}
  q.push(cil([474,250,-80],[474,250,80],15,18),cil([300,611,-88],[300,611,88],9,12),cil([114,655,-90],[114,655,90],11,14),tubo([[900,570,0],[912,520,0],[905,486,0]],10,{lados:10}));
  add('quadro','preto_brilho',J(q),40);
  /* ---------- Balança, amortecedores, corrente ---------- */
  add('balanca','preto',J(...LD.map(s=>tubo([[474,250,64*s],[380,256,74*s],[200,262,76*s],[-30,259,76*s]],s=>15,{lados:12,passo:40})),cil([400,255,-72],[400,255,72],14,14),cil([0,259,-104],[0,259,104],8,14)),40);
  for(const s of LD){const a=[114,588,106*s],b=[20,296,100*s],d=uni(sub(b,a)),mo=[],pa=uni([d[1],-d[0],0]);for(let i=0;i<=108;i++){const k=i/108,t=k*9*TAU,p=soma(a,d,34+k*168);mo.push(soma(soma(p,pa,21*Math.cos(t)),Zd,21*Math.sin(t)))}
    add('amortecedor_'+(s>0?'d':'e'),'preto',J(cil(a,soma(a,d,210),9,12),cil(soma(a,d,200),b,15,16),tubo(mo,4,{lados:6,passo:60}),cil(soma(a,Zd,-14),soma(a,Zd,14),13,16),cil(soma(b,Zd,-12),soma(b,Zd,12),12,16)),40)}
  {const fora=[[418,683],[432,690],[470,707],[520,752],[553,801],[600,797],[643,786]],tras=[[422,700],[437,728],[455,790],[470,826],[510,850],[590,858],[645,862]],T=l=>{const n=l.length-1,a=curva(l.map((p,i)=>[i/n,p[0]])),b=curva(l.map((p,i)=>[i/n,p[1]]));return s=>S(a(s),b(s),0)},A=T(fora),B=T(tras);
   add('para_barro','preto_fosco',grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),k=b<.7?0:(b-.7)/.3,p=A(s),q=B(s),w=mix(58,70,s);return [mix(p[0],q[0],k),mix(p[1],q[1],k),Math.sign(a)*w*(b<.7?b/.7*.9:.9+.1*Math.sqrt(k))]},30,30),36)}
  add('capa_corrente','preto',J(placa(em([[640,790],[560,800],[470,800],[300,832],[215,852],[215,866],[330,862],[480,846],[640,840]]).map(p=>[p[0],p[1]]),-100,-82,{passo:14,ch:3})),40);
  add('corrente','inox',tubo([[529,284,-81],[300,292,-81],[0,300,-81],[-30,288,-81],[-42,259,-81],[-30,230,-81],[0,218,-81],[300,222,-81],[529,222,-81],[553,240,-81],[553,268,-81],[529,284,-81]],5.5,{lados:6,passo:40}));
  /* ---------- Escapamento, pedaleiras, cavalete ---------- */
  /* ponteira grossa atrás, afinando para a frente; o protetor cromado tem o desenho e os dois rasgos do original */
  const ex=(u,z=122)=>S(u,curva([[140,864],[300,884],[450,911],[560,926],[640,941],[720,957]])(u),z),er=curva([[140,51],[300,47],[450,40],[560,37],[600,35],[650,26],[720,17]]);
  add('escape','preto',J(tubo([M(180,-18,0),M(190,-62,6),M(170,-92,40),M(110,-104,80),M(0,-106,98),M(-60,-100,108),ex(735,116)],13,{lados:14,passo:22}),
    grade((s,t)=>{const u=mix(140,735,s),c=ex(u,mix(122,116,s)),g=t*TAU,R=er(u);return [c[0]+R*Math.sin(g)*.13,c[1]+R*Math.sin(g),c[2]+R*Math.cos(g)*.95]},40,26,{tampa:true}),torno(ex(140),[-.99,.12,0],[[51,-2],[51,2],[46,4],[40,-6],[14,-6],[14,8],[10,8],[10,-20]],26)),40);
  {const lado=(u,v)=>{const c=ex(u),d=(curva([[140,864],[300,884],[450,911],[560,926],[640,941]])(u)-v)*E,R=er(u)+7;return [S(u,v,140)[0],c[1]+d,c[2]+Math.sqrt(Math.max(R*R*.1,R*R-d*d))*.95]};
   add('protetor_escape','cromado',painel({borda:[[167,832],[181,828],[290,846],[400,868],[480,887],[556,905],[585,926],[604,946],[600,957],[575,961],[535,955],[490,937],[440,922],[330,904],[240,890],[205,866]],furos:[[[268,861,1],[334,873,1],[345,886,1],[283,874,1]],[[349,877,1],[398,888,1],[406,900,1],[352,889,1]]],P:lado,h:9,dobra:2.4,mm:E,aba:5}),38);
   add('protetor_escape_parafusos','zinco',J([[245,864],[426,898]].map(([u,v])=>torno(lado(u,v),[0,0,1],[[11,-3],[11,1],[8,3],[5,3],[5,0],[0,0]],20))),36)}
  add('pedaleiras','preto',J(...LD.map(s=>J(tubo([[560,150,0],[572,158,90*s],[584,186,140*s],[588,200,160*s]],9,{lados:10}),cil([588,202,155*s],[588,204,245*s],15,16)))),40);
  add('pedal_freio','zinco',J(tubo([[500,190,96],[540,168,130],[620,160,138],[690,186,140],[720,196,140]],7,{lados:10}),caixa([730,200,142],[40,9,30],3)));
  add('cavalete','preto',J(tubo([[553,158,-92],[560,110,-128],[572,50,-186],[578,30,-206],[584,22,-226],[588,20,-262]],q=>q>.7?8:10,{lados:12}),caixa([552,164,-84],[40,24,30],3)));
  /* ---------- Plásticos, farol e banco ---------- */
  plasticos110(add);
  /* Tanque debaixo do banco, com o bocal, e caixa do filtro de ar */
  {const top=curva([[70,672],[150,668],[300,640],[400,606],[428,592]]),bx=curva([[70,640],[110,600],[200,560],[300,528],[428,512]]),w=x=>58*Math.min(1,Math.sqrt(Math.min(x-66,432-x)/30));
   add('tanque','fundido_liso',J(grade((s,t)=>{const x=mix(67,431,s),a=t*TAU,c=Math.cos(a),n=Math.sin(a),p=k=>Math.sign(k)*Math.abs(k)**.45;return [x,mix(bx(x),top(x),.5+.5*p(n)),w(x)*p(c)]},30,28,{tampa:true}),cil([215,652,0],[212,686,0],33,28)),46);
   add('filtro_ar','preto_fosco',J(caixa([474,545,0],[80,104,138],12),torno([486,597,0],[0,1,0],[[42,0],[42,8],[30,16],[0,18]],24),tubo([M(66,137,0),[668,408,0],[610,440,0],[540,480,0],[500,505,0]],q=>mix(17,24,q),{lados:16})),40)}
  /* Caixa da bateria: bandeja aberta, presa na viga */
  {const x0=524,x1=616,y0=505,z0=66;add('caixa_bateria','preto_fosco',J(caixa([(x0+x1)/2,y0,0],[x1-x0,4,2*z0],1),caixa([x1,y0+34,0],[4,68,2*z0],1),...LD.map(s=>caixa([(x0+x1)/2,y0+26,z0*s],[x1-x0,52,4],1)),caixa([628,y0+50,0],[22,50,34],4)),40)}
  /* ---------- Motor ---------- */
  const o='fundido',m={};for(const k of ['carcaca_dir','carcaca_esq','tampa_dir','tampa_esq','cilindro','cabecote','tampa_cabecote'])m[k]=['f_motor_'+k,o];
  for(const k of ['coletor','corpo_acelerador','borboleta','tampa_acelerador','braco_embreagem','eixo_kick','rotor'])m[k]=['f_motor_'+k,'aco'];
  Object.assign(m,{pedal:['f_motor_pedal','zinco'],pedal_partida:['f_motor_pedal_partida','zinco'],tampa_pinhao:['f_motor_tampa_pinhao','preto'],isolador:['f_motor_isolador','borracha']});
  return {pecas:out,motor:motor(m)};
}
