// A moto que aparece transparente atrás da parte elétrica: rodas, quadro, plásticos, banco, tanque e motor. É só cenário.
// Contornos vistos de lado: medidos na foto lateral oficial. Larguras e o que fica debaixo dos plásticos: a olho, pelas figuras do manual.
import {tubo,cil,torno,placa,caixa,grade,contorno,Malha,mix,curva,soma,sub,uni,suave} from '../../carenagens/gerador/geo.mjs';
import {casco} from '../../carenagens/gerador/casco.mjs';
import {P,M,LD,E} from './medidas.mjs';
import {motor} from './motor110.mjs';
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
    add('garfo_'+(s>0?'d':'e'),'fundido_liso',J(tubo([g(222,78*s),g(250,78*s),g(420,78*s),g(485,78*s)],q=>q<.12?17:q>.86?23:20,{lados:18}),cil(g(470,78*s),g(650,78*s),13,16)),40);
  }
  const col=h=>soma([979,650,0],coluna,h);
  add('mesa','preto',J(cil(g(600,-98),g(600,98),17,16),cil(g(630,-92),g(630,92),13,16),cil(g(612,0),col(-24),22,18)),40);
  add('eixo_diant','zinco',cil([1234,278,-108],[1234,278,108],8,14));
  add('coluna','preto_brilho',J(torno(col(-12),coluna,[[0,0],[28,0],[28,14],[23,17],[23,132],[29,136],[29,152],[20,156],[15,158],[15,190],[0,190]],28)),40);
  const bar=[[892,812,0],[890,812,38],[876,850,74],[856,926,128],[846,951,160],[836,957,200],[804,960,300],[778,958,368]];
  add('guidao','preto_brilho',tubo([...[...bar].reverse().map(p=>[p[0],p[1],-p[2]]),...bar.slice(1)],11,{lados:14,passo:16}));
  for(const s of LD){const n=s>0?'d':'e',a=[822,958.6,246*s],b=[777,958,372*s];
    add('manopla_'+n,'borracha',J(cil(a,b,16.5,18),cil(soma(b,uni(sub(b,a)),-6),b,19,18)));
    add('manete_'+n,'preto',J(tubo([[846,957,204*s],[874,958,214*s],[888,954,260*s],[872,950,330*s],[866,949,362*s]],q=>q>.96?8:6,{lados:10}),caixa([850,957,205*s],[40,24,26],5)),40);
    const e=[812,1150,262*s],co=contorno([[-62,-14],[-40,-36],[8,-42],[52,-26],[64,4],[44,34],[-10,40],[-50,24]],14),k=co.length;
    add('espelho_'+n,'preto',J(tubo([[846,968,212*s],[846,1060,214*s],[836,1092,226*s],[818,1128,250*s]],5,{lados:10}),grade((u,v)=>{const q=co[Math.round(v*k)%k],r=Math.cos(u*Math.PI/2)**.6;return [e[0]+(u?6+26*Math.sin(u*Math.PI/2):0),e[1]+q[1]*r,e[2]+q[0]*r*s]},7,k),grade((u,v)=>{const q=co[Math.round(v*k)%k];return [e[0],e[1]+q[1]*u,e[2]+q[0]*u*s]},1,k)),50)}
  /* ---------- Quadro ---------- */
  const viga=[[958,650,0],[890,592,0],[800,534,0],[710,492,0],[620,470,0],[560,452,0]],q=[tubo(viga,s=>mix(31,28,s),{lados:22,passo:30})];
  for(const s of LD){q.push(tubo([[700,494,24*s],[655,512,58*s],[600,532,76*s],[540,551,82*s],[400,585,86*s],[283,615,88*s],[114,655,90*s],[10,680,86*s],[-70,700,70*s],[-105,706,30*s],[-108,707,0]],12.5,{lados:14,passo:26}),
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
  add('capa_corrente','preto',J(placa(em([[640,790],[560,800],[470,800],[300,832],[215,852],[215,866],[330,862],[480,846],[640,840]]).map(p=>[p[0],p[1]]),-100,-82,{passo:14,ch:3})),40);
  add('corrente','inox',tubo([[529,284,-81],[300,292,-81],[0,300,-81],[-30,288,-81],[-42,259,-81],[-30,230,-81],[0,218,-81],[300,222,-81],[529,222,-81],[553,240,-81],[553,268,-81],[529,284,-81]],5.5,{lados:6,passo:40}));
  /* ---------- Escapamento, pedaleiras, cavalete ---------- */
  add('escape','preto',J(tubo([M(180,-18,0),M(190,-62,6),M(170,-92,40),M(110,-104,80),M(0,-106,98),M(-130,-90,108),[430,176,112]],13,{lados:14,passo:22}),tubo([[440,174,112],[400,180,114],[330,190,118],[60,232,122],[-150,264,122]],q=>q<.1?mix(16,34,q*10):q>.97?34:q<.2?mix(34,41,q*10-1):41,{lados:22,passo:24})),40);
  add('protetor_escape','cromado',grade((s,t)=>{const x=mix(330,-120,s),c=curva([[330,190],[60,232],[-150,264]])(x),a=mix(-.95,.95,t)*(1-.35*s*s);return [x,c+45*Math.sin(a),121+45*Math.cos(a)]},16,12),40);
  add('pedaleiras','preto',J(...LD.map(s=>J(tubo([[560,150,0],[572,158,90*s],[584,186,140*s],[588,200,160*s]],9,{lados:10}),cil([588,202,155*s],[588,204,245*s],15,16)))),40);
  add('pedal_freio','zinco',J(tubo([[500,190,96],[540,168,130],[620,160,138],[690,186,140],[720,196,140]],7,{lados:10}),caixa([730,200,142],[40,9,30],3)));
  add('cavalete','preto',J(tubo([[505,165,-86],[490,110,-100],[470,45,-128],[462,18,-140]],9,{lados:10}),caixa([478,10,-146],[52,7,26],2)));
  /* ---------- Plásticos ---------- */
  const pt={},linhas=['c','t','m','b'];
  const col_=[[null,[1250,397,90],[1274,452,96],[1268,492,84]],[null,[1140,337,88],[1188,452,126],[1160,563,108]],[[1075,357,0],[1075,367,78],[1086,500,128],[1062,608,102]],[[1000,392,0],[1002,402,60],[1006,560,112],[1030,728,88]],[[948,434,0],[950,444,54],[930,612,100],[930,716,92]],[[884,520,0],[886,530,48],[850,642,98],[842,729,98]],[[830,572,0],[838,584,58],[772,636,108],[735,737,98]],[null,[762,584,96],[700,632,120],[640,702,106]],[null,[606,592,118],[560,628,122],[528,630,112]],[null,[462,555,109],[461,558,110],[460,562,109]]];
  col_.forEach((c,i)=>c.forEach((p,k)=>{if(p)pt[linhas[k]+i]=P(...p)}));
  const fc=[];for(let i=0;i<9;i++){for(const [a,b] of [['t','m'],['m','b']])fc.push([a+i,a+(i+1),b+(i+1),b+i]);if(i>=2&&i<6)fc.push(['c'+i,'c'+(i+1),'t'+(i+1),'t'+i])}
  const seq=k=>col_.map((c,i)=>c[linhas.indexOf(k)]?k+i:null).filter(Boolean);
  add('carenagem_central','branco',casco({pontos:pt,faces:fc,vincos:[[seq('m'),3],[seq('t'),2.2]],cantos:{t0:9,t1:9,m0:9,b0:9,b1:1,b2:9,b3:9,b7:9,t9:9,b9:9,m9:9,t6:1},nivel:3,espelha:true,aba:3}),38);
  /* Capa do farol, para-brisa e para-lama */
  add('parabrisa','preto_brilho',J(grade((s,t)=>{const a=mix(-1,1,t),p=P(mix(1252,1140,s),mix(396,286,s));return [p[0]-26*a*a,p[1]-10*a*a,mix(92,66,s)*a]},8,16),grade((s,t)=>{const a=mix(-1,1,t),p=P(mix(1136,1070,s),mix(292,352,s));return [p[0]-10*a*a,p[1],mix(66,62,s)*a]},4,12)),40);
  add('capa_farol','preto_fosco',grade((s,t)=>{const a=mix(-1,1,t),p=P(mix(1284,1190,s),mix(492,548,s));return [p[0]-24*a*a,p[1],mix(80,96,s)*a]},6,14),40);
  {const l=[[1458,583,8,2],[1430,566,34,8],[1380,545,52,20],[1290,520,64,42],[1210,533,68,74],[1150,575,66,60]],n=l.length-1,cv=k=>curva(l.map((p,i)=>[i/n,p[k]])),u=cv(0),v=cv(1),w=cv(2),d=cv(3);
   add('paralama_diant','branco',grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),p=P(u(s),v(s)+d(s)*b**3/E);return [p[0],p[1],w(s)*a*(1+.06*b)]},26,20),40)}
  {const l=[[1150,590],[1110,650],[1080,740],[1068,820],[1070,884]],n=l.length-1,u=curva(l.map((p,i)=>[i/n,p[0]])),v=curva(l.map((p,i)=>[i/n,p[1]]));
   add('protetor_diant','branco',grade((s,t)=>{const a=mix(-1,1,t),p=P(u(s),v(s));return [p[0]+34*a**4,p[1],mix(66,s>.8?52:62,s)*a]},16,16),40)}
  /* Traseira */
  const tt=curva([[40,456],[130,469],[300,494],[460,555],[528,630],[640,704]]),tb=curva([[40,462],[90,528],[138,542],[215,572],[340,602],[440,642],[520,706],[600,764],[640,752]]),tz=curva([[40,52],[138,84],[300,102],[460,107],[640,102]]);
  add('traseira','preto_fosco',J(...LD.map(s=>grade((a,b)=>{const u=mix(40,640,a),c=mix(tt(u),tb(u),b);return P(u,c,s*(tz(u)-6*(2*b-1)**2))},44,8)),grade((a,b)=>{const u=mix(40,110,a);return P(u,tt(u)-1,mix(-1,1,b)*tz(u))},4,6)),50);
  add('paralama_tras','preto_fosco',J(grade((s,t)=>{const a=mix(-1,1,t),p=P(mix(160,2,s)-14*Math.sin(s*Math.PI),mix(556,786,s));return [p[0]+12*a*a,p[1],mix(76,58,s)*a]},14,12),grade((s,t)=>{const u=mix(160,470,s),a=mix(-1,1,t);const p=P(u,mix(556,640,s)-22*Math.sin(s*Math.PI));return [p[0],p[1]-12*a*a,66*a]},12,8)),40);
  add('alca','preto_brilho',J(...LD.map(s=>tubo([P(246,512,100*s),P(256,488,116*s),P(290,478,124*s),P(338,486,124*s),P(361,516,120*s),P(358,560,112*s),P(352,588,102*s)],8,{lados:12,passo:12}))));
  /* Banco */
  const bt=curva([[90,428],[110,412],[250,424],[380,442],[500,464],[600,478],[700,486],[760,500],[795,525],[808,551]]),bb=curva([[90,438],[200,470],[300,492],[400,526],[500,566],[600,589],[640,589],[720,573],[808,557]]),bw=curva([[90,58],[180,88],[380,112],[600,122],[720,104],[790,72],[808,48]]);
  add('banco','couro',grade((s,t)=>{const u=mix(90,808,s),g=mix(-1,1,t)*Math.PI/2,k=Math.abs(Math.sin(g))**.62*Math.sign(g),T=bt(u),B=bb(u);return P(u,mix(B,T,Math.max(0,Math.cos(g))**.55),bw(u)*k)},56,26),46);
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
