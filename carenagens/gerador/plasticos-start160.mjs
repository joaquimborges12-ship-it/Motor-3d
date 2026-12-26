// Peças próprias da CG 160 Start de 2022 a 2024: tanque sem abas, tampa lateral, caixa do filtro e as rodas raiadas com freio a tambor.
// Medidas em mm, do cruzamento de três fotos da Honda (X, Y e Z em fotocg.mjs). O lado esquerdo do cubo da frente e as larguras de dentro são estimados.
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,curva,soma,sub,uni} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq,uvLado,cunha,naChapa} from './plasticos-titan160.mjs';
import {bocal} from './plasticos-fan160.mjs';
import {EIXO_T,EIXO_D} from './resto-cg.mjs';
const Zd=[0,0,1],TAU=2*Math.PI,J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},fora=p=>[p[0]*0,0,p[2]];

/* ---------- Tanque de 14,6 litros: vinco alto que desce do banco até o canto da frente, lado fundo no meio e vinco de baixo ---------- */
export function tanqueStart(){
  const L={
    c:[[448,836,0],[502,879,0],[548,914,0],[592,943,0],[634,957,0],[680,965,0],[730,966,0],[785,960,0],[838,945,0],[876,924,0],[900,902,0],[914,882,0],[925,868,0]],
    p:[[450,830,37],[502,870,43],[545,905,48],[588,929,54],[628,948,62],[672,956,68],[724,956,75],[785,948,75],[838,932,70],[878,910,64],[906,890,60],[930,876,58],[952,868,58]],
    h:[[449,820,67],[497,858,78],[537,891,86],[577,914,91],[615,934,102],[655,939,106],[710,932,110],[772,916,112],[830,894,108],[872,874,102],[903,861,96],[924,857,91],[939,858,86]],
    e:[[447,804,86],[492,842,100],[530,872,110],[567,893,117],[605,913,132],[642,918,136],[698,908,140],[758,890,142],[818,866,138],[870,842,128],[910,822,114],[932,813,100],[944,812,89]],
    s:[[445,790,108],[488,826,122],[525,853,134],[560,870,142],[598,883,150],[632,894,153],[690,879,158],[745,857,161],[806,833,158],[862,812,146],[912,792,126],[944,779,104],[964,774,88]],
    m:[[418,730,122],[452,745,138],[492,752,149],[535,786,152],[595,815,153],[622,822,154],[675,812,160],[742,797,167],[808,780,167],[856,771,154],[905,771,128],[942,773,103],[966,771,86]],
    k:[[412,690,122],[436,684,134],[474,679,152],[518,712,150],[590,748,151],[612,753,152],[664,746,161],[746,734,168],[812,726,164],[848,732,150],[898,754,126],[938,770,102],[966,768,86]],
    l:[[408,676,122],[440,663,150],[480,664,146],[520,684,134],[590,727,131],[628,736,131],[650,722,132],[726,699,127],[797,689,126],[847,685,119],[894,707,108],[932,731,103],[962,758,88]],
    u:[[409,674,86],[440,661,112],[480,662,108],[520,682,98],[590,725,96],[626,734,96],[650,720,96],[726,697,92],[797,687,90],[846,684,84],[892,705,76],[928,730,70],[955,757,60]]};
  /* lábio da costura: a chapa vira para fora embaixo e na boca da frente */
  const {u,...cima}=L,R={...cima,v:L.l.map(([x,y,z])=>[x,y-1.5,z+4.5]),w:L.l.map(([x,y,z])=>[x,y-6.5,z+4.5]),u:u.map(([x,y,z])=>[x,y-6,z])};
  for(const k in R){const [x,y,z]=R[k][12],o=k==='c'?[0,4.5]:k==='p'?[2,4]:[3.5,0];R[k].push([x+1.5,y+o[1],z?z+o[0]:0],[x+6.5,y+o[1],z?z+o[0]:0])}
  const g=linhas(R);
  const corpo=casco({...g,vincos:[[seq('k',0,12),1.5],[seq('l',0,12),2.6],[seq('v',0,13),2.6],[seq('w',0,14),2.6],[Object.keys(R).slice(0,-2).map(k=>k+'13'),2.6],[seq('s',4,12),2],[seq('p',5,9),1.6],[['c12','p12','h12','e12','s12','m12','k12','l12'],2.6]],nivel:3,espelha:true,aba:5,fio:0,fora:p=>[p[0]-690,p[1]-800,p[2]]});
  return {corpo,tampa:bocal([790,957,0],uni([.16,1,0]))};
}

/* ---------- Tampa lateral: face que sobe em ponta sob o tanque, linha em diagonal, painel de trás com dois rasgos ---------- */
export function tampaStart(){
  const T={t0:[236,691,130],t1:[310,683,138],t2:[386,667,148],t3:[446,658,152],t4:[483,671,141],t5:[523,691,135],t6:[590,725,134],i1:[322,664,145],i2:[385,647,154],i3:[440,631,161],i4:[488,616,168],
    G0:[483,414,167],G1:[491,469,174],G2:[496,496,176],G3:[505,537,176],G4:[514,572,176],G5:[525,598,173],G6:[547,618,168],G7:[584,652,160],G8:[648,717,144],
    k0:[249,648,140],n0:[296,612,149],k1:[342,580,156],k2:[406,540,167],k3:[462,500,173],q:[478,545,174],j2:[360,541,161],j3:[376,502,164],j4:[400,444,167],r2:[415,505,169],r3:[428,470,171],r4:[458,462,173],e2:[440,430,168],f1:[462,421,168],
    m0:[251,611,135],m1:[267,583,138],mm:[290,555,142],m2:[314,528,145],m3:[345,490,152],m4:[392,445,161]};
  const F=[['t0','t1','i1'],['t1','t2','i2','i1'],['t2','t3','i3','i2'],['t3','t4','i4','i3'],['t4','G6','G5','i4'],['t4','t5','G7','G6'],['t5','t6','G8','G7'],
    ['t0','i1','n0','k0'],['i1','i2','k1','n0'],['i2','i3','k2','k1'],['i3','i4','q','k2'],['i4','G5','G4','q'],['q','G4','G3','k3'],['k2','q','k3'],['k3','G3','G2'],['k1','k2','r2','j2'],['k2','k3','r2'],['r2','k3','r4','r3'],['k3','G2','G1','r4'],['j2','r2','r3','j3'],['j3','r3','e2','j4'],['r3','r4','f1','e2'],['r4','G1','G0','f1'],
    ['k0','n0','m1','m0'],['n0','k1','mm','m1'],['k1','j2','m2','mm'],['j2','j3','m3','m2'],['j3','j4','m4','m3']];
  const face=casco({pontos:T,faces:F,vincos:[[['t0','i1','i2','i3','i4','G5'],1.1],[seq('G',0,8),2]],cantos:{t0:9,G8:3,t6:3,G0:9,k0:3,m0:3,m4:4,j4:3},nivel:4,aba:5,fora,uv:uvLado});
  const base=new Malha().junta(face);
  /* parede da frente: dobra na borda e desce para dentro, até o quadro */
  const G=[0,1,2,3,4,5,6,7,8].map(i=>T['G'+i]),v=[[14,-4],[15,-2],[16,-2],[16,-4],[17,-6],[18,-10],[18,-14],[16,-16],[8,-10]];
  const quina=casco({...linhas({a:G,b:G.map((p,i)=>[p[0]+v[i][0]*.7,p[1]+v[i][1]*.7,p[2]-7]),c:G.map((p,i)=>[p[0]+v[i][0]*1.5,p[1]+v[i][1]*1.5,p[2]-20]),d:G.map((p,i)=>[p[0]+v[i][0]*1.7,p[1]+v[i][1]*1.7,p[2]-60])}),vincos:[[seq('b',0,8),.8]],cantos:{a0:9,a8:9,d0:9,d8:9},nivel:3,aba:3,fora:()=>[1,-.2,.4],uv:uvLado});
  face.junta(quina);
  /* linha da emenda, em sulco preto fino, e os dois rasgos em cunha */
  const pt=l=>{const X=curva(l.map((p,i)=>[i,p[0]])),Y=curva(l.map((p,i)=>[i,p[1]]));return s=>[X(s*(l.length-1)),Y(s*(l.length-1))]};
  const fio=(l,w,afina=0)=>{const f=pt(l);return grade((s,t)=>{const p=f(s),q=f(Math.min(1,s+.01)),o=f(Math.max(0,s-.01)),d=[q[0]-o[0],q[1]-o[1]],h=Math.hypot(...d),k=(t-.5)*w*(afina?1-afina*s:1),r=[p[0]-d[1]/h*k,p[1]+d[0]/h*k];return [...r,naChapa(base,r)+.35]},60,1)};
  const chapinha=l=>{const m=new Malha();l.forEach(p=>m.ponto([p[0],p[1],naChapa(base,p)+.45]));for(let i=1;i<l.length-1;i++)m.t.push([0,i,i+1]);const [a,b,c]=l;if((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])<0)m.t=m.t.map(([x,y,z])=>[x,z,y]);return m};
  const sulco=J(fio([[249,648],[296,612],[342,580],[406,540],[462,501]],2.2,.75),fio([[342,580],[360,541],[376,502],[401,444]],1.8),chapinha([[277,590],[350,560],[353,552],[364,545],[330,561]]),chapinha([[320,534],[372,516],[372,505],[350,517]]));
  /* aba preta de trás, separada da face por uma dobra funda */
  const M=['m0','m1','mm','m2','m3','m4'].map(k=>T[k]);
  const tras=casco({...linhas({a:M.map(p=>[p[0],p[1],p[2]-1]),b:M.map(p=>[p[0]-3,p[1]-3,p[2]-7]),c:[[240,622,126],[246,574,128],[266,540,131],[298,504,136],[334,474,142],[388,443,153]],d:[[229,618,115],[217,583,114],[229,555,118],[262,515,124],[322,468,134],[384,441,148]],e:[[232,618,95],[222,583,94],[234,552,98],[268,511,104],[326,464,114],[386,438,128]]}),vincos:[[seq('b',0,5),2],[seq('d',0,5),1.6]],cantos:{a0:9,a5:9,d0:3,d5:3,e0:9,e5:9},nivel:3,aba:4,fora,uv:uvLado});
  return {face,sulco,tras};
}

/* Caixa preta facetada na frente da tampa, com a lâmina que sai do canto de trás */
export function caixaStart(){
  const f=[[537,555],[557,596],[609,649],[649,612],[643,575],[611,553]],z=[140,140,138,138,138,139],r=[[524,540],[545,604],[618,658],[668,614],[663,566],[624,534]],P={},F=[];
  f.forEach((p,i)=>{const j=(i+1)%6;P['f'+i]=[...p,z[i]+6];P['r'+i]=[...r[i],122];P['s'+i]=[...r[i],70];F.push(['f'+i,'f'+j,'r'+j,'r'+i],['r'+i,'r'+j,'s'+j,'s'+i])});P.o=[592,592,146];
  for(let i=0;i<6;i++)F.push(['f'+i,'f'+(i+1)%6,'o']);const anel=k=>[...seq(k,0,5),k+0];
  const x=casco({pontos:P,faces:F,vincos:[[anel('f'),4],[anel('r'),3.4],...seq('f',0,5).map((a,i)=>[[a,'r'+i,'s'+i],3.4])],nivel:3,aba:0,fio:0,fora:p=>[p[0]-595,p[1]-595,p[2]-90]});
  const b=new Malha().junta(x);x.junta(cunha(b,[[557,596,3],[626,582,0],[609,571,0],[547,578,3]],3));
  return {corpo:x,letras:letrasPGM(x)};
}

/* PGM-FI gravado na caixa: traços de letra inclinada, assentados na chapa */
function letrasPGM(chapa){
  const L={P:[[0,0,0,1],[0,1,.8,1],[.8,1,.8,.45],[.8,.45,0,.45]],G:[[.85,1,0,1],[0,1,0,0],[0,0,.85,0],[.85,0,.85,.5],[.85,.5,.45,.5]],M:[[0,0,0,1],[0,1,.5,.3],[.5,.3,1,1],[1,1,1,0]],'-':[[.1,.5,.3,.5]],F:[[0,0,0,1],[0,1,.85,1],[0,.52,.7,.52]],I:[[0,0,0,1]]},m=new Malha();let u=0;
  const p=(a,b)=>{const x=562+a*5.6+b*1.9,y=582.6-(x-562)*.135+b*4.6;return [x,y,naChapa(chapa,[x,y])+.35]};
  for(const c of 'PGM-FI'){for(const [a,b,d,e] of L[c]){const l=Math.hypot((d-a)*5.6,(e-b)*4.6),k=.62,nx=-(e-b)*4.6/l*k/5.6,ny=(d-a)*5.6/l*k/4.6,ex=(d-a)/l*.5,ey=(e-b)/l*.5;m.junta(grade((s,t)=>p(u+mix(a-ex,d+ex,s)+nx*(2*t-1),mix(b-ey,e+ey,s)+ny*(2*t-1)),6,2))}u+={M:1.5,I:.5,'-':.62}[c]||1.32}
  return m;
}

/* ---------- Roda raiada: aro cromado, 36 raios cruzados e cubo largo de alumínio ---------- */
export function rodaRaiada(add,nome,c,l,{rf,zf,valvula=-1.52}){
  const R=240,pf=[[R+3,-l+2],[R+4,-l],[R+3,-l-1.6],[R,-l-1.4],[R-4,-l+1],[R-8,-l+2.5],[R-11,-l+6],[R-12,-l+12],[R-16,-l+17],[R-18,-6],[R-18,6],[R-16,l-17],[R-12,l-12],[R-11,l-6],[R-8,l-2.5],[R-4,l-1],[R,l+1.4],[R+3,l+1.6],[R+4,l],[R+3,l-2],[R-3,l-5],[R-7,l-12],[R-11,l-19],[R-13,0],[R-11,-l+19],[R-7,-l+12],[R-3,-l+5],[R+3,-l+2]];
  add('aro_'+nome,'polido',torno(c,Zd,pf,144),40);
  const raios=[new Malha(),new Malha()],nip=new Malha();
  for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*.62,h=[c[0]+rf*Math.cos(ga),c[1]+rf*Math.sin(ga),zf[la]+(la?1:-1)*(cr>0?3.4:-3.4)],r=[c[0]+(R-17)*Math.cos(g),c[1]+(R-17)*Math.sin(g),(la?1:-1)*3],d=uni(sub(r,h)),m=raios[cr>0?0:1];
    m.junta(cil(h,r,1.75,8)).junta(torno(h,[0,0,(la?1:-1)*cr],[[0,3],[3.2,1.8],[3.8,-.4]],8));nip.junta(cil(soma(r,d,-14),soma(r,d,0),2.9,8)).junta(torno(soma(r,d,-3),d,[[2.9,0],[5,2],[5,5]],10))}
  add('raios_fora_'+nome,'inox',raios[0],70);add('raios_dentro_'+nome,'inox',raios[1],70);add('niples_'+nome,'zinco',nip,40);
  const a=[Math.cos(valvula),Math.sin(valvula)],v=(r0,r1,q,w)=>cil([c[0]+a[0]*r0,c[1]+a[1]*r0,0],[c[0]+a[0]*r1,c[1]+a[1]*r1,0],q,12,w);add('valvula_'+nome,'borracha',J(v(R-18,R-46,4.2,3.4),v(R-44,R-55,4.6)));
}
export function freiosTambor(add){
  const furos=(c,r,z,s)=>J(...Array.from({length:18},(_,i)=>{const g=(i+.5)/18*TAU;return torno([c[0]+r*Math.cos(g),c[1]+r*Math.sin(g),z],[0,0,s],[[3.6,.35],[0,.36]],12)}));
  /* frente: a face do lado direito é um disco liso; o prato das lonas fica do lado esquerdo */
  const D=EIXO_D,rF=85;rodaRaiada(add,'diant',D,24,{rf:rF,zf:[-30,37]});
  add('cubo_diant','aluminio_cubo',J(torno(D,Zd,[[17,62],[22,62],[25,58],[27,48],[36,45],[60,43],[78,41.5],[92,40],[95.5,38],[96.5,35],[95,32],[90,30],[86,24],[84,8],[84,-12],[87,-21],[95,-25],[96.5,-28],[96,-33],[92,-35],[80,-35]],96)),34);
  add('furos_cubo_diant','furo',furos(D,rF,40.6,1));
  add('espelho_diant','aluminio_cubo',J(torno(D,[0,0,-1],[[14,70],[24,70],[27,62],[36,57],[56,53],[74,47],[82,40],[83,34]],72),torno([D[0]+36,D[1]-44,-50],[0,0,-1],[[14,0],[14,18],[10,20],[0,20]],24)),34);
  { const a=[D[0]+36,D[1]-44],b=[D[0]+92,D[1]-58];add('braco_freio_diant','zinco',J(placa(contorno([[a[0]-9,a[1]-8],[a[0]-9,a[1]+8],[a[0]+6,a[1]+10],[b[0]+6,b[1]+6],[b[0]+8,b[1]-4],[b[0],b[1]-8],[a[0]+4,a[1]-10]],3),-78,-73,{ch:1}),parafuso([a[0],a[1],-78],[0,0,-1],7,6),cil([b[0],b[1],-84],[b[0],b[1],-66],6,14),
      tubo([[b[0]+2,b[1],-74],[b[0]-30,b[1]-12,-75],[1330,218,-76]],2.6,{lados:8}),cil([1372,234,-75],[1346,223,-76],6,12)));
    const cab=[[985,1010,-82],[1000,960,-88],[1040,850,-92],[1068,700,-90],[1078,560,-84],[1086,440,-78],[1097,360,-74],[1124,298,-74],[1168,252,-75],[1230,226,-76],[1330,218,-76]];add('cabo_freio','borracha',tubo(cab,5,{lados:12,passo:8}),60);
    add('guia_cabo','preto',J(cil([1296,206,-76],[1344,226,-76],7.5,14),placa([[1318,210,1],[1332,214],[1330,256],[1316,252,1]],-72,-66,{ch:1})),34) }
  /* traseira: tambor com dois flanges e o prato das lonas do lado direito */
  const T=EIXO_T,rT=86;rodaRaiada(add,'tras',T,27,{rf:rT,zf:[-30,31],valvula:3.5});
  add('cubo_tras','aluminio_cubo',torno(T,Zd,[[20,-54],[52,-52],[60,-46],[74,-41],[88,-37],[95,-34],[96,-30],[94,-26],[86,-23],[83,-12],[82,8],[85,20],[93,25],[96,29],[95.5,33],[91,35.5],[82,36.5]],96),34);
  add('furos_cubo_tras','furo',J(furos(T,rT+3.5,35.8,1),furos(T,rT+3.5,-36.2,-1)));
  { const ne=new Malha();for(let i=0;i<6;i++){const g=(i+.3)/6*TAU;ne.junta(cil([26*Math.cos(g),303+26*Math.sin(g),61],[66*Math.cos(g),303+66*Math.sin(g),49],3.2,8))}
    add('espelho_freio','aluminio_cubo',J(torno(T,Zd,[[16,66],[27,66],[31,60],[46,55],[64,50],[74,45],[80.5,40],[81,34]],72),ne,torno([-68,294,44],Zd,[[13,0],[13,28],[10,30],[0,30]],24)),34);
    const a=[-68,294],b=[-23,198],d=uni([b[0]-a[0],b[1]-a[1],0]),n=[-d[1],d[0]],q=(k,w)=>[a[0]+d[0]*k+n[0]*w,a[1]+d[1]*k+n[1]*w];add('braco_freio','zinco',J(cil([a[0],a[1],72],[a[0],a[1],90],11,24),parafuso([a[0],a[1],90],Zd,6.5,6),chapa(contorno([q(-12,-9),q(-12,9),q(10,11),q(100,7),q(112,5),q(112,-5),q(100,-7),q(10,-11)],3),[30,48,66,84].map(k=>circulo(...q(k,0),3.4,14)),80,84),
      tubo([[b[0]-46,b[1]-14,88],[b[0],b[1],88],[60,222,92],[250,262,96],[430,282,100]],3.2,{lados:10}),cil([b[0],b[1],76],[b[0],b[1],97],7,16),cil([b[0]-28,b[1]-8,88],[b[0]-10,b[1]-3,88],6,6)),34) }
}
