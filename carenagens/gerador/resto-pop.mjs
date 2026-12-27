// O que não é carenagem nas Pop: rodas raiadas, freios a tambor, garfo, guidão, quadro, motor, escapamento, banco. Nada daqui se toca na tela.
// Quadro, tanque, bandeja da bateria e filtro de ar vêm do desenho da área Elétrica (fundo110.mjs), que já foi medido e aprovado. O resto foi medido em foto-pop110.mjs.
import {alturaPop} from './paralama-pop.mjs';

import Delaunator from 'delaunator';
import {tubo,cil,torno,placa,caixa,grade,painel,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz,dentro} from './geo.mjs';
import {fundo110} from '../../eletrica/gerador/fundo110.mjs';
import {S} from './foto-pop110.mjs';
import {casco} from './casco.mjs';
import {topoMotor} from './motor-pop.mjs';
import {motorDeFora} from './motor.mjs';
const Zd=[0,0,1],TAU=2*Math.PI,LD=[1,-1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
const aneis=(a,b,p=10)=>{const n=Math.ceil(Math.hypot(...sub(b,a))/p);return Array.from({length:n+1},(_,i)=>soma(a,sub(b,a),i/n))};
export const EIXO_T=[0,259,0],EIXO_D=[1234,278,0];

/* ---------- Pneu de rua: carcaça lisa e gomos baixos, separados por sulcos inclinados ---------- */
export function pneu(add,nome,c,R,w,aro,passos){
  const h=R-aro,pf=contorno([[0,R-2.4],[w*.35,R-4],[w*.66,R-9],[w*.88,R-h*.36],[w*.985,R-h*.56],[w,aro+h*.34],[w*.95,aro+h*.2],[w*.84,aro+h*.09],[w*.72,aro+2],[w*.66,aro-4]],2.4,false);
  const m=J(torno(c,Zd,[...[...pf].reverse().map(p=>[p[1],-p[0]]),...pf.slice(1).map(p=>[p[1],p[0]])],132)),ac=[0];for(let i=1;i<pf.length;i++)ac.push(ac[i-1]+Math.hypot(pf[i][0]-pf[i-1][0],pf[i][1]-pf[i-1][1]));
  const L=ac[pf.findIndex(p=>p[1]<R-h*.45)],em=l=>{const s=Math.sign(l)||1,q=Math.abs(l);let i=0;while(i<ac.length-2&&ac[i+1]<q)i++;const t=(q-ac[i])/(ac[i+1]-ac[i]),a=pf[i],b=pf[i+1],n=uni([a[1]-b[1],b[0]-a[0],0]);return [s*mix(a[0],b[0],t),mix(a[1],b[1],t),s*n[0],n[1]]};
  const P=(g,l,alt)=>{const [z,r,nz,nr]=em(l),q=r+nr*alt;return [c[0]+q*Math.cos(g),c[1]+q*Math.sin(g),z+nz*alt]},pa=TAU/passos;
  const gomos=[[[.03,.03],[.95,.03],[1.1,.3],[1.26,.55],[.38,.6],[.2,.34]],[[.42,.67],[1.3,.62],[1.42,1.03],[.62,1.03]]];
  for(const s of LD)for(let k=0;k<passos;k++)for(const g of gomos){
    const f=q=>[(k+q[0]*.985+(s<0?.5:0))*pa,s*q[1]*L],b=[];for(let i=0;i<g.length;i++){const p=g[i],q=g[(i+1)%g.length];for(let j=0;j<3;j++)b.push([mix(p[0],q[0],j/3),mix(p[1],q[1],j/3)])}
    const c0=[g.reduce((a,p)=>a+p[0],0)/g.length,g.reduce((a,p)=>a+p[1],0)/g.length],enc=b.map(p=>[mix(p[0],c0[0],.035),mix(p[1],c0[1],.035)]),mio=[];
    for(let x=.1;x<1.5;x+=.2)for(let y=.1;y<1;y+=.13)if(dentro([x,y],enc.map(q=>[mix(q[0],c0[0],.22),mix(q[1],c0[1],.22)])))mio.push([x,y]);
    const top=[...enc,...mio],o=m.v.length,n=b.length;for(const p of b)m.ponto(P(...f(p),-1));for(const p of top)m.ponto(P(...f(p),2.4));
    for(let i=0;i<n;i++){const j=(i+1)%n,A=o+i,B=o+j;m.t.push(...(s<0?[[A,B,B+n],[A,B+n,A+n]]:[[A,B+n,B],[A,A+n,B+n]]))}
    const T=Delaunator.from(top).triangles;for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]];if(!dentro([(top[t[0]][0]+top[t[1]][0]+top[t[2]][0])/3,(top[t[0]][1]+top[t[1]][1]+top[t[2]][1])/3],enc))continue;const [x,y,z]=t.map(q=>top[q]),ccw=(y[0]-x[0])*(z[1]-x[1])-(y[1]-x[1])*(z[0]-x[0])>0;m.t.push((ccw!==(s>0))?[o+n+t[0],o+n+t[1],o+n+t[2]]:[o+n+t[0],o+n+t[2],o+n+t[1]])}
  }
  add('pneu_'+nome,'pneu',m,32);
}
/* ---------- Roda raiada: aro R, flanges do cubo em zf, raio dos furos rf ---------- */
export function roda(add,nome,c,l,R,rf,zf,valvula){
  const pf=[[R+3,-l+2],[R+4,-l],[R+3,-l-1.6],[R,-l-1.4],[R-4,-l+1],[R-8,-l+2.5],[R-11,-l+6],[R-12,-l+10],[R-15,-l+14],[R-17,-5],[R-17,5],[R-15,l-14],[R-12,l-10],[R-11,l-6],[R-8,l-2.5],[R-4,l-1],[R,l+1.4],[R+3,l+1.6],[R+4,l],[R+3,l-2],[R-3,l-5],[R-11,0],[R-3,-l+5],[R+3,-l+2]];
  add('aro_'+nome,'polido',torno(c,Zd,pf,120),40);
  const raios=[new Malha(),new Malha()],nip=new Malha();
  for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*.66,h=[c[0]+rf*Math.cos(ga),c[1]+rf*Math.sin(ga),zf[la]+(la?1:-1)*(cr>0?3.4:-3.4)],r=[c[0]+(R-16)*Math.cos(g),c[1]+(R-16)*Math.sin(g),(la?1:-1)*3],d=uni(sub(r,h));
    raios[cr>0?0:1].junta(cil(h,r,1.75,8)).junta(torno(h,[0,0,(la?1:-1)*cr],[[0,3],[3.2,1.8],[3.8,-.4]],8));nip.junta(cil(soma(r,d,-14),r,2.9,8)).junta(torno(soma(r,d,-3),d,[[2.9,0],[5,2],[5,5]],10))}
  add('raios_fora_'+nome,'inox',raios[0],70);add('raios_dentro_'+nome,'inox',raios[1],70);add('niples_'+nome,'zinco',nip,40);
  const a=[Math.cos(valvula),Math.sin(valvula)],v=(r0,r1,q,w)=>cil([c[0]+a[0]*r0,c[1]+a[1]*r0,0],[c[0]+a[0]*r1,c[1]+a[1]*r1,0],q,12,w);add('valvula_'+nome,'borracha',J(v(R-17,R-42,4.2,3.4),v(R-40,R-51,4.6)));
}
const furos=(c,r,z,s)=>J(...Array.from({length:18},(_,i)=>{const g=(i+.5)/18*TAU;return torno([c[0]+r*Math.cos(g),c[1]+r*Math.sin(g),z],[0,0,s],[[3.6,.35],[0,.36]],12)}));

/* combi: freio que divide a força entre as rodas (três cabos na frente). preto: garfo e escape pretos, como na 2025 */
export function restoPop({poe,combi=true,mBanco='banco',protetor=true,novo=false,medida={},troca={}}){
  /* medida: o que muda de lugar na Pop 100. mexe(id) devolve a função que leva a peça da 110 para o lugar dela; troca tem as peças refeitas (null tira a peça) */
  const G={pivo:[474,252],amort:[[126,592,110],[40,290,106]],motor:[641,252,'motor-modelo-110.js'],pinhao:[541,257],ar:[[714,390,0],[690,391,0],[660,402,0],[610,430,0],[540,476,0]],saida:[821,222],mexe:()=>null,...medida};
  const out=[],add=(id,mat,m,a)=>{if(id in troca)return;const f=G.mexe(id);out.push(poe('r_'+id,mat,f?m.move(f):m,a))},D=EIXO_D,T=EIXO_T,F0=Object.fromEntries(fundo110().pecas.map(p=>[p[0],p]));
  const copia=(de,mat,a)=>add(de.slice(2),mat||F0[de][1],F0[de][2],a||F0[de][3]);

  /* ---------- Rodas e freios a tambor ---------- */
  pneu(add,'diant',D,276,32,220,46);pneu(add,'tras',T,259,43,181,34);
  {const rF=69;roda(add,'diant',D,20,219,rF,[-26,30],-1.52);
   add('cubo_diant','aluminio_cubo',torno(D,Zd,[[14,58],[19,58],[21,54],[22,45],[27,43],[30,41],[58,40],[60,36.5],[62,35.5],[74,35],[77,33.5],[77.6,31],[77,28],[73,26],[67,23],[66,8],[69,6],[69,2],[66,0],[66,-10],[69,-17],[75,-20],[77.6,-23],[77,-28],[74,-30],[64,-30.5],[63,-29]],96),34);
   add('furos_cubo_diant','furo',J(furos(D,rF,35.4,1),furos(D,rF,-30.8,-1)));
   const ne=new Malha();for(let i=0;i<8;i++){const g=i/8*TAU;ne.junta(cil([D[0]+26*Math.cos(g),D[1]+26*Math.sin(g),-58],[D[0]+54*Math.cos(g),D[1]+54*Math.sin(g),-45],3.4,8))}
   add('espelho_diant','aluminio_cubo',J(torno(D,[0,0,-1],[[14,68],[22,68],[24,60],[31,53],[46,49],[56,44],[62,37],[62.5,28]],72),ne,torno([D[0]+30,D[1]+38,-44],[0,0,-1],[[13,0],[13,20],[10,22],[0,22]],24)),34);
   /* braço com furos, sai do prato e desce na frente do eixo. Foto da esquerda */
   const a=[D[0]+30,D[1]+38],b=[D[0]+62,D[1]-74],d=uni([b[0]-a[0],b[1]-a[1],0]),n=[-d[1],d[0]],q=(k,w)=>[a[0]+d[0]*k+n[0]*w,a[1]+d[1]*k+n[1]*w];
   add('braco_freio_diant','zinco',J(cil([...a,-60],[...a,-80],10,20),parafuso([...a,-79],[0,0,-1],6,6),chapa(contorno([q(-13,-9),q(-13,9),q(8,11),q(60,9),q(78,13),q(124,10),q(126,-8),q(80,-12),q(60,-8),q(8,-11)],3),[34,52,92].map(k=>circulo(...q(k,0),3.2,12)),-79,-75),...(combi?[88,118]:[118]).map(k=>J(cil([...q(k,0),-88],[...q(k,0),-66],5.5,14),tubo([[...q(k-1,-16),-84],[...q(k,30),-84],[...q(k-2,86),-82]],2.4,{lados:8}),cil([...q(k-1,-18),-84],[...q(k-1,-4),-84],5,6)))),34);
   const l=[[1196,250],[1180,220]];add('guia_cabo','zinco',J(placa([[1206,262,1],[1168,240],[1158,196,1],[1170,192,1],[1184,226],[1214,246,1]],-84,-79,{ch:1}),...(combi?[[1180,226],[1168,204]]:[[1168,204]]).map(([x,y])=>cil([x+16,y+2,-84],[x-16,y-3,-84],6,12))),34);
   const cab=(o,z)=>tubo([[o[0]+14,o[1]+2,-84],[o[0]-30,o[1]-4,-84],[1090,248+(o[1]-204)*.6,-83],[1032,320,-80+z],[1010,430,-76+z],[1012,560,-72+z],[1010,680,-60+z],...(medida.caboFim||[[985,800,-60+z*2],[948,880,-86+z],[905,935,-150]])],4.6,{lados:10,passo:10});
   add('cabos_freio','borracha',J(cab([1168,204],0),...(combi?[cab([1180,226],9)]:[]),tubo([[1212,300,-62],[1160,290,-76],[1080,296,-80],[1024,360,-74],[1002,470,-68],[1004,600,-62],[1000,720,-50],[990,810,-40]],4.2,{lados:10,passo:10})),60)}
  {const rT=80;roda(add,'tras',T,24,180,rT,[-28,30],-1.4);
   add('cubo_tras','aluminio_cubo',torno(T,Zd,[[20,-52],[50,-50],[58,-44],[72,-38],[84,-34],[89,-31],[90,-27],[88,-24],[82,-21],[79,-10],[78,8],[81,19],[87,24],[90,28],[89.5,32],[85,34.5],[76,35.5]],90),34);
   add('furos_cubo_tras','furo',J(furos(T,rT+3,34.8,1),furos(T,rT+3,-34.8,-1)));
   const ne=new Malha();for(let i=0;i<8;i++){const g=(i+.3)/8*TAU;ne.junta(cil([26*Math.cos(g),T[1]+26*Math.sin(g),60],[62*Math.cos(g),T[1]+62*Math.sin(g),48],3.4,8))}
   add('espelho_freio','aluminio_cubo',J(torno(T,Zd,[[15,64],[25,64],[29,58],[44,53],[60,49],[70,44],[76,38],[77,33]],72),ne,torno([-60,T[1]-14,43],Zd,[[12,0],[12,26],[9,28],[0,28]],24)),34);
   const a=[-60,T[1]-14],b=[-42,T[1]-104],d=uni([b[0]-a[0],b[1]-a[1],0]),n=[-d[1],d[0]],q=(k,w)=>[a[0]+d[0]*k+n[0]*w,a[1]+d[1]*k+n[1]*w];
   add('braco_freio','zinco',J(cil([...a,68],[...a,84],10,20),parafuso([...a,84],Zd,6,6),chapa(contorno([q(-12,-9),q(-12,9),q(10,10),q(84,8),q(96,5),q(96,-5),q(84,-8),q(10,-10)],3),[30,48,66].map(k=>circulo(...q(k,0),3.2,12)),75,79),
     cil([...b,70],[...b,92],6,14),tubo([[b[0]-34,b[1]-6,84],[b[0],b[1],84],[180,172,84],[420,176,84],[560,180,86]],3,{lados:8}),
     /* tirante do prato, chapa com rasgos */
     chapa(contorno([[-6,186],[8,176],[300,196],[306,206],[298,212],[8,196]],4),[[[30,183,1],[90,187,1],[90,197,1],[30,193,1]],[[110,189,1],[170,193,1],[170,202,1],[110,198,1]]].map(f=>contorno(f,4)),62,66),parafuso([4,187,66],Zd,8,8),parafuso([296,204,66],Zd,7,7)),34)}

  /* cilindro sanfonado do lado direito, da balança até perto do cubo */
  {const a=[188,338,92],b=[284,232,92],d=uni(sub(b,a)),L=Math.hypot(...sub(b,a)),pf=[[0,0],[11,0]];for(let i=0;i<10;i++){const k=4+i*L*.52/10;pf.push([14,k],[14,k+3],[10.5,k+4],[10.5,k+5.4])}pf.push([13,L*.56],[13,L*.9],[9,L],[0,L]);add('sanfona_freio','borracha',torno(a,d,pf,26),34);add('paraf_sanfona','zinco',parafuso([b[0],b[1],104],[0,0,1],7,7),34)}

  /* ---------- Garfo, mesa e coluna ---------- */
  const gx=y=>1226-(y-278)*.4986,g=(y,z,o=0)=>[gx(y)+o,y,z],eg=uni([-.4986,1,0]);
  for(const s of LD){const n=s>0?'_d':'_e',z=78*s;
    add('bengala'+n,'inox',tubo(aneis(g(470,z),g(662,z)),13,{lados:32,passo:99}),40);
    /* canela: larga embaixo do guarda-pó, afina e volta a abrir na orelha do eixo */
    add('canela'+n,'canela_pop',J(tubo(aneis(g(206,z,-10),g(478,z,-3)),q=>curva([[0,17],[.06,20.5],[.3,20],[.55,19.5],[.8,21],[.94,23.5],[1,23]])(q),{lados:32,passo:99}),torno(g(206,z,-10),[.4463,-.8949,0],[[17,-1],[16,3],[8,3],[7,-2],[0,-2]],28),
      tubo([g(330,z,2),g(300,z,8),[1232,276,z]],q=>mix(16,21,q),{lados:24,passo:6}),torno([1234,278,z-20*s],[0,0,s],[[0,0],[22,0],[23,3],[23,36],[21,39],[0,39]],36)),40);
    add('guarda_po'+n,'borracha',torno(g(462,z,-3),eg,[[24.4,-4],[25.6,0],[25.6,20],[24.5,26],[22.6,30],[22.6,42],[20,46],[15,48],[13,48]],36),36);
    add('paraf_eixo'+n,'zinco',J(parafuso([1234,278,z+19*s],[0,0,s],9,10)),34);
    if(s<0)add('trava_canela','canela_pop',J(placa(contorno([[1150,408],[1166,414],[1160,436],[1144,430]],3),z-34,z-14,{ch:2})),34)}
  /* a mesa fica por cima do para-lama: por baixo só aparece a luva preta de cada bengala e as cabeças dos parafusos */
  add('mesa','preto',J(cil(g(694,-62),g(694,62),16,20),...LD.map(s=>cil(g(622,78*s),g(666,78*s),21,28)),cil(g(690,0),g(724,0),27,28)),40);
  add('paraf_paralama','zinco',J(...LD.flatMap(s=>[parafuso([1108,alturaPop(novo?'p110':'p100',1108,28)-3,28*s],[0,-1,0],7,5),parafuso(g(616,78*s,21),[.9,-.3,0],7,6)])),34);
  copia('f_coluna');add('eixo_diant','zinco',cil([1234,278,-100],[1234,278,100],7,14));

  /* ---------- Guidão, manoplas, comandos, manetes e espelhos ---------- */
  copia('f_guidao');
  for(const s of LD){const n=s>0?'_d':'_e',a=[816,958.8,262*s],b=[777,958,372*s],d=uni(sub(b,a)),L=Math.hypot(...sub(b,a)),pf=[[13,-3],[21,-3],[21.5,0],[21.5,4],[17,6]];
    for(let i=0;i<9;i++){const k=9+i*(L-22)/9,e=(L-22)/9;pf.push([16.2,k],[16.6,k+1.2],[16.9,k+e-2.4],[15.4,k+e-1.4],[15.4,k+e-.2])}pf.push([16.6,L-12],[19,L-8],[19,L-2],[16,L],[0,L]);
    add('manopla'+n,'borracha',torno(a,d,pf,36),36);
    /* comando: caixa em duas metades, com os botões do lado de quem pilota */
    const c0=soma(a,d,-26),P=(u,h,w)=>{const y=[0,1,0],x=uni(cruz(y,d));return soma(soma(soma(c0,d,w),x,u),y,h)};
    add('comando'+n,'preto',J(caixa([0,0,0],[44,38,36],9).move(p=>P(p[0],p[1],p[2])),caixa([0,-24,0],[26,16,28],5).move(p=>P(p[0],p[1],p[2]))),36);
    add('botoes'+n,s>0?'vermelho':'preto_fosco',s>0?caixa([-23,-4,0],[6,14,14],2).move(p=>P(...p)):J(...[-11,3,14].map((h,i)=>caixa([-23,h,0],[8,7,i===1?18:13],2).move(p=>P(...p)))),40);
    const m0=soma(a,d,-52);add('suporte_manete'+n,'preto',J(torno(soma(m0,d,-9),d,[[11,0],[17,0],[17,18],[11,18]],28),caixa([22,-2,0],[34,22,20],5).move(p=>{const y=[0,1,0],x=uni(cruz(y,d));return soma(soma(soma(m0,d,p[2]),x,-p[0]*-1),y,p[1])}),parafuso([m0[0]+30,m0[1]+9,m0[2]],[0,1,0],6,5)),36);
    add('manete'+n,s>0?'preto':'preto',tubo([[m0[0]+24,955,m0[2]],[m0[0]+36,955,m0[2]+14*s],[m0[0]+40,953,m0[2]+44*s],[m0[0]+34,950,m0[2]+100*s],[m0[0]+26,948,m0[2]+142*s],[m0[0]+24,948,m0[2]+160*s]],q=>q>.95?9:mix(8,6.4,suave(.1,.5,q)),{lados:14,passo:5}),50);
    add('espelho'+n+'_corpo','preto',F0['f_espelho'+n][2],50);
    /* vidro do espelho, virado para trás */
    const e=S(955,90,332),fo=[-.5,0,.866],ns=[.866,0,.5],co=contorno([[88,4],[66,38],[22,52],[-30,46],[-68,14],[-74,-14],[-58,-40],[-10,-50],[46,-42],[78,-24]],9),k=co.length;
    add('vidro'+n,'espelho',grade((u,v)=>{const q=co[Math.round(v*k)%k],r=u*.9;return [e[0]+fo[0]*q[0]*r*.95-ns[0]*2.2,e[1]+q[1]*r*.95,(e[2]+fo[2]*q[0]*r-ns[2]*2.2)*s]},2,k),50)}
  add('cabos','borracha',J(tubo([[838,948,222],[872,930,170],[900,890,120],[925,840,70],[950,770,34],[955,690,20]],4.4,{lados:10,passo:10}),tubo([[838,944,214],[880,920,160],[912,870,104],[938,800,56],[956,720,28]],3.6,{lados:8,passo:10}),tubo([[838,944,-214],[880,924,-168],[910,880,-108],[936,810,-60],[950,730,-30]],3.6,{lados:8,passo:10})),70);

  /* ---------- Quadro e o que fica debaixo do banco ---------- */
  copia('f_quadro');copia('f_tanque','preto');copia('f_caixa_bateria');
  /* mangueira sanfonada, do carburador ou do corpo de injeção até a caixa do filtro */
  {const L=G.ar,c=[0,1].map(e=>curva(L.map((q,i)=>[i/(L.length-1),q[e]]))),em=t=>[c[0](t),c[1](t),0],m=[tubo(Array.from({length:30},(_,i)=>em(i/29)),22,{lados:28,passo:99})];
   for(let i=0;i<13;i++){const t=.16+i*.06;m.push(torno(em(t),uni(sub(em(t+.02),em(t-.02))),[[21,-4],[26,-1.4],[26,1.4],[21,4]],32))}
   m.push(torno(em(.05),uni(sub(em(.07),em(.03))),[[21,-6],[25,-5],[25,5],[21,6]],32));
   poe('r_mangueira_ar','borracha',J(...m),40);poe('r_bracadeira_ar','zinco',torno(em(.05),uni(sub(em(.07),em(.03))),[[25,-3.5],[26,-3],[26,3],[25,3.5]],36),40)}
  add('miolo','preto_fosco',J(placa([...(medida.topoMiolo||[[700,560],[930,820],[1010,840]]),[1060,700],[930,560],[800,470],[660,490]],-46,46,{ch:12}),placa([[300,600],[640,570],[660,470],[560,440],[420,470],[300,520]],-52,52,{ch:12}),...(novo?[placa([[430,470],[650,480],[668,430],[640,386],[560,350],[486,350],[440,400]],-46,46,{ch:10})]:[])),36);
  if(novo)add('fiacao','borracha',J(tubo([[600,470,58],[592,420,66],[606,376,62],[616,350,50],[618,322,40]],3.2,{lados:8,passo:8}),tubo([[560,470,62],[530,420,72],[520,370,86],[536,336,98]],3.6,{lados:8,passo:8}),tubo([[690,450,54],[682,416,60],[694,390,46],[716,386,20]],3,{lados:8,passo:8})),60);
  /* capa de dentro da frente: une a lateral à coluna, com a buzina redonda e a trava da chave */
  /* na 110 fica atrás das costas do para-lama, sem encostar */
  const [bx,by,bz]=novo?[-26,16,-9]:[0,0,0];
  for(const s of LD){const l=novo?[[1016,636],[976,598],[946,558],[914,496],[902,468],[862,474],[850,494],[864,520],[902,562],[958,606],[1004,642]]:[[1040,628],[1010,560],[972,470],[944,430],[886,440],[872,480],[892,520],[930,560],[980,600],[1024,634]];
    add('capa_interna'+(s>0?'_d':'_e'),'pintura2',placa(l,s>0?50+bz:-56-bz,s>0?56+bz:-50-bz,{passo:14,ch:3}),36);
    add('chapa_buzina'+(s>0?'_d':'_e'),'preto',placa([[948,536,1],[886,524],[872,490],[888,452],[942,436,1],[962,470],[964,520,1]].map(([x,y,...q])=>[x+bx,y+by,...q]),s>0?52+bz:-60-bz,s>0?60+bz:-52-bz,{passo:10,ch:2}),36);
    const o=[917+bx,487+by,(61+bz)*s];add('buzina'+(s>0?'_d':'_e'),'preto_brilho',torno(o,[.12,0,.99*s],[[33,0],[34,8],[32,13],[27,14],[25,10],[17,10],[15,14],[7,15],[6,18],[0,18]],44),30)}
  {const o=[985,575,78];add('trava','preto',J(torno(soma(o,[0,0,-24]),Zd,[[15,0],[15,22],[13,24],[11,24]],28),caixa([985,592,64],[34,24,20],5)),36);add('miolo_trava','zinco',J(torno(o,Zd,[[11,0],[10,1.5],[0,1.5]],28)));add('fenda_trava','furo',caixa([985,575,79.6],[3,11,.6],.1))}

  /* ---------- Balança, amortecedores, corrente ---------- */
  add('balanca','preto',J(...LD.map(s=>placa([[-34,245,1],[30,241],[260,244+(G.pivo[1]-252)*.5],[G.pivo[0]-34,G.pivo[1]-16],[G.pivo[0]+10,G.pivo[1]-14],[G.pivo[0]+18,G.pivo[1]+2],[G.pivo[0]+6,G.pivo[1]+16],[G.pivo[0]-34,G.pivo[1]+18],[260,276+(G.pivo[1]-252)*.5],[30,275],[-34,273,1]],s>0?64:-92,s>0?92:-64,{passo:10,ch:4})),cil([G.pivo[0]-74,G.pivo[1],-66],[G.pivo[0]-74,G.pivo[1],66],16,18),cil([...G.pivo,-96],[...G.pivo,96],15,24)),36);
  add('eixo_tras','zinco',J(cil([0,259,-108],[0,259,108],8,14),...LD.map(s=>parafuso([0,259,92*s],[0,0,s],12,10)),...LD.map(s=>J(cil([-62,259,80*s],[-20,259,80*s],4.4,10),placa(contorno([[-30,244],[14,242],[20,259],[14,276],[-30,274]],4),92*s-2,92*s+2,{ch:.8}))),...LD.map(s=>parafuso([...G.pivo,96*s],[0,0,s],11,9))),34);
  for(const s of LD){const n=s>0?'_d':'_e',a=[G.amort[0][0],G.amort[0][1],G.amort[0][2]*s],b=[G.amort[1][0],G.amort[1][1],G.amort[1][2]*s],d=uni(sub(b,a)),Dd=Math.hypot(...sub(b,a)),x=uni(cruz(d,Zd)),y=cruz(d,x),mo=[],nv=15,k0=26,k1=Dd-104;
    for(let i=0;i<=nv*18;i++){const t=i/(nv*18),w=t*nv*TAU,p=soma(a,d,mix(k0,k1,t*.55+.45*t**1.6)),r=24;mo.push(soma(soma(p,x,r*Math.cos(w)),y,r*Math.sin(w)))}
    add('mola'+n,'mola_preta',tubo(mo,4.4,{lados:8,passo:60}));
    add('amortecedor'+n,'preto',J(tubo(aneis(soma(a,d,20),soma(a,d,Dd*.66)),16,{lados:28,passo:99}),torno(soma(a,d,k0-8),d,[[8,-8],[22,-5],[28,0],[28,5],[17,8]],32),torno(soma(a,d,k1+2),d,[[17,-3],[28,-2],[29,2],[28,6],[19,8]],32)),36);
    add('corpo_amort'+n,'canela_pop',J(tubo(aneis(soma(a,d,Dd*.64),soma(b,d,-14)),19,{lados:30,passo:99}),torno(soma(b,d,-15),d,[[19,-1],[17,5],[10,9]],28),cil([b[0],b[1],b[2]-13*s],[b[0],b[1],b[2]+13*s],15,24)),40);
    add('topo_amort'+n,'preto',J(cil([a[0],a[1],a[2]-13*s],[a[0],a[1],a[2]+13*s],16,28),tubo([a,soma(a,d,22)],14,{lados:20})),36);
    add('paraf_amort'+n,'zinco',J(parafuso([a[0],a[1],a[2]+13*s],[0,0,s],9,9),parafuso([b[0],b[1],b[2]+13*s],[0,0,s],9,9)),34)}
  copia('f_para_barro','preto_fosco');
  /* capa da corrente: calha comprida que cobre a balança do lado esquerdo e acaba em ponta */
  add('capa_corrente','preto',J(placa([[-70,292,1],[10,318],[200,340],[330,352],[470,350],[540,330],[548,272],[520,262],[470,280],[330,286],[200,292],[20,284]],-104,-70,{passo:9,ch:7}),placa([[330,346],[470,344],[470,300],[330,304]],-107,-101,{passo:12,ch:3}),parafuso([300,318,-104],[0,0,-1],7,5)),34);
  { const cz=-81,rc=37*12.7/TAU,rp=14*12.7/TAU,pn=G.pinhao,yT=T[1],cor=[];for(let i=0;i<74;i++){const w=(i+.5)/74*TAU;cor.push([(rc+(i%2?4.5:-4))*Math.cos(w),yT+(rc+(i%2?4.5:-4))*Math.sin(w)])}
    add('coroa','aco_escuro',chapa(cor,[circulo(0,yT,34,36),...Array.from({length:4},(_,i)=>circulo(54*Math.cos(i/4*TAU+.4),yT+54*Math.sin(i/4*TAU+.4),9,18))],cz-3,cz+3));
    const Dc=Math.hypot(pn[0],pn[1]-yT),th=Math.atan2(pn[1]-yT,pn[0]),al=Math.acos((rc-rp)/Dc),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const w=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(w),o[1]+r*Math.sin(w)])}};
    arco([0,yT],rc,th+al,th+TAU-al);arco(pn,rp,th-al,th+al);cam.push(cam[0]);const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));
    const tot=ac.at(-1),nl=Math.round(tot/12.7/2)*2,pt=k=>{const d=(k%nl)/nl*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]},co=new Malha();
    for(let i=0;i<nl;i++){const a=pt(i),b=pt(i+1),w0=Math.atan2(b[1]-a[1],b[0]-a[0]),el=[];for(const [o,g0] of [[a,Math.PI/2],[b,-Math.PI/2]])for(let k=0;k<=4;k++){const w=w0+g0+k/4*Math.PI;el.push([o[0]+5.4*Math.cos(w),o[1]+5.4*Math.sin(w)])}const z=i%2?6.2:4.2;co.junta(chapa(el,[],cz-z-1.4,cz-z)).junta(chapa(el,[],cz+z,cz+z+1.4)).junta(cil([a[0],a[1],cz-7.8],[a[0],a[1],cz+7.8],3.6,6))}
    add('corrente','aco_escuro',co,30)}

  /* ---------- Motor ---------- */
  /* o motor é o da área Motor do site, só com o que se vê por fora; os pedais são os da moto, medidos nas fotos */
  const matMotor=id=>/^tampa_pinhao|^tampa_acelerador/.test(id)?'preto_fosco':/^sensor_(ox|temp)|^gerador_pulsos/.test(id)?'preto':/^(tampa_(dir|esq)|tampa_lateral)/.test(id)?'fundido_liso':G.matMotor?.(id);
  let pecasMotor=motorDeFora(...G.motor,{tira:novo?/^pedal|^parafusos_pinhao/:/^pedal/,mat:matMotor});
  if(novo){ /* até 2024 o motor é o de 2016, igual ao da área Motor; em 2025 mudam cilindro, cabeçote e tampas, e entra o motor de partida */
    const TOPO=/^r_motor_(cilindro|cabecote|tampa_cabecote|vela|cachimbo|cabo_vela|junta_c|junta_tampa|parafuso_tampa|protetor_|paraf_protetor|sensor_ox|sensor_temp|abracadeira|parafuso_lat|tampa_dir$|parafusos_tampa_dir$)/;
    pecasMotor=pecasMotor.map(p=>TOPO.test(p.id)?{...p,id:p.id+'_v16'}:p);
    pecasMotor.push(...[...motorDeFora(G.motor[0],G.motor[1],'motor-modelo-100.js',{tira:/^pedal/,mat:matMotor}).filter(p=>/_(tampa_dir|parafusos_tampa_dir)$/.test(p.id)),...motorDeFora(G.motor[0],G.motor[1],'motor-modelo-125.js',{so:/^motor_partida/,mat:()=>'fundido_liso'})].map(p=>({...p,id:p.id+'_v25'})));
    topoMotor(G.motor).forEach(([id,...p])=>poe('r_'+id+'_v25',...p));
    {const [x,y]=G.motor,K=[0,0,-1],o=[x,y,-138];poe('r_motor_tampa_lisa_v25','fundido_liso',J(torno(o,K,[[58,-10],[58,0],[56.5,5],[52,10],[45,13.5],[38,15],[36.6,14.6],[36,11.6],[21,11.2],[20.4,10.6],[20.4,8]],80),torno([x+15,y+33,-138],K,[[16.5,0],[14.5,12],[13,20],[12.4,21],[10,21],[9.6,15],[0,15]],40)),30);
      poe('r_motor_tampa_centro_v25','aco_escuro',torno(o,K,[[20,8],[20,11.6],[19.2,12.4],[0,12.4]],60),30);poe('r_motor_tampa_sextavado_v25','furo',torno([x,y,-150.4],K,[[6,0],[6,.3],[0,.3]],6),30);poe('r_motor_tampa_bujao_v25','zinco',parafuso([x+15,y+33,-153],K,5,4),30)}}

  /* ---------- Escapamento com o protetor de dois rasgos ---------- */
  const v16=novo?'_v16':'';
  add('escape'+v16,'escape_pop',F0.f_escape[2],40);
  if(protetor){add('protetor_escape'+v16,'escudo_pop',F0.f_protetor_escape[2],38);add('paraf_protetor'+v16,'zinco',F0.f_protetor_escape_parafusos[2],36)}
  if(novo){ /* 2025: corpo que afina antes, protetor preto comprido e um cano grosso (catalisador) embaixo do motor */
    const L=[[140,864],[300,884],[450,911],[560,934],[640,953],[735,974]],c=curva(L),R=curva([[140,52],[300,52],[440,49],[520,42],[600,29],[660,20],[735,16]]),X=u=>S(u,c(u),mix(122,112,suave(400,735,u))),
      em=(u,g,f)=>{const p=X(u),r=R(u)+f;return [p[0]+r*Math.sin(g)*.13,p[1]+r*Math.sin(g),p[2]+r*Math.cos(g)*.95]};
    const f=X(735),G=Math.PI/180;
    add('escape_v25','escape_pop',J(grade((s,t)=>em(mix(140,735,s),t*TAU,0),60,40,{tampa:true}),torno(X(140),[-.99,.12,0],[[52,-3],[52,2],[47,8],[34,14],[18,16],[18,4],[0,4]],40),torno(X(440),[.985,-.17,0],[[47,-3],[51,-2],[51,2],[47,3]],40),
      tubo([f,[600,132,106],[640,132,92],[668,138,78]],16,{lados:24,passo:8}),...(()=>{ /* pela foto 09-motor-e-saia-2025: o cano desce do cabeçote, faz a curva para a frente e entra num bico chato, que volta para a panela; o bico tem uma emenda em volta */
        const A=[660,137,80],B=[862,152,-12],pan=tubo(aneis(A,B,24),q=>curva([[0,16],[.04,17],[.2,27],[.225,29],[.25,28.4],[.27,29],[.86,29],[.885,27.6],[1,15]])(q),{lados:44,passo:99}),
          H=curva([[848,9],[856,13.5],[870,14],[890,12.5],[906,9.5],[914,5.5],[917,1]]),W=curva([[848,14],[858,28],[872,33],[892,31],[906,25],[914,16],[917,3]]),Z=curva([[848,-10],[866,5],[917,6]]),
          bico=grade((u,t)=>{const x=917-69*(1-u)**1.6,g=t*TAU,c=Math.cos(g),d=Math.sin(g);return [x,152+H(x)*Math.sign(d)*Math.abs(d)**.8,Z(x)+W(x)*Math.sign(c)*Math.abs(c)**.8]},34,48),
          borda=grade((u,t)=>{const x=mix(862,919,u),k=t*4,w=W(Math.min(917,x))+2.6;return [x,152+(k<1||k>3?-1.3:1.3),Z(Math.min(917,x))+(k<2&&k>=1||k<1?1:-1)*0+mix(-w,w,k<1?k:k<2?1:k<3?3-k:0)]},26,4);
        return [pan,bico,borda,tubo([[821,236,0],[821,216,1],[823,197,10],[830,178,22],[843,163,27],[858,155,25],[876,152,20]],13,{lados:26,passo:4}),torno([866,153.4,22],uni([1,-.12,-.2]),[[13,-3],[15.4,-2],[15.4,2],[13,3]],28)]})()),44);
    /* protetor, com o contorno da peça solta (61, original): x de trás para a frente e v de baixo para cima, em mm de foto. Lado plano, quina e aba de cima virada para dentro,
       recorte no meio da borda de cima, ponta que passa por cima do abafador atrás e uma ponteira separada na frente */
    const E=.9,ln=l=>x=>{let i=0;while(i<l.length-2&&l[i+1][0]<x)i++;return mix(l[i][1],l[i+1][1],lim((x-l[i][0])/(l[i+1][0]-l[i][0])))},
      baixo=ln([[0,79],[22,58],[45,36],[70,14],[100,1],[560,4],[690,1],[705,12]]),cima=ln([[0,82],[8,85],[247,85],[272,62],[296,62],[321,85],[400,84],[535,61],[560,54]]),quina=ln([[0,80],[245,64],[385,59],[560,48],[705,30]]),zs=ln([[0,60],[350,57],[480,44],[560,34],[705,27]]),y0=ln([[0,-15],[350,-18],[560,-22],[705,-19]]),
      sec=(x,v,f=0,recuo=0)=>{const u=148+x*E,o=X(Math.min(735,u)),e=Math.max(0,u-735),q=quina(x),w=Math.min(v,q),y=y0(x)+v*E,z=zs(x)+f-recuo+2.5*Math.sin(Math.PI*lim(w/Math.max(q,1)))-w*.12-Math.max(0,v-q)*1.25;return [o[0]+y*.13+e*1.17,o[1]+y-e*.24,o[2]+z*.95]},
      folha=(x0,x1,topo,h,obl=0,n=150)=>{const P=(s,t,f=0,d=0)=>{const x=mix(x0,x1,s),b=baixo(x),c=Math.max(b+.6,topo(x)),q=lim(quina(x),b+.3,c),v=t<.62?mix(b,q,t/.62):mix(q,c,(t-.62)/.38);return sec(x+obl*(v/60)*s**12,v,f,d)};
        return J(grade((s,t)=>P(s,t,h),n,26),...[0,1].map(e=>grade((s,k)=>P(s,e,h,9*k),n,2)),grade((k,t)=>P(1,t,h,9*k),2,26),grade((k,t)=>P(0,t,h,9*k),2,26))};
    add('protetor_escape_v25','alca',J(folha(0,535,cima,0,26),folha(528,705,ln([[528,50],[690,36],[705,24]]),-3.5,0,40)),28);
    add('paraf_protetor_v25','zinco',J(...[113,355].map(x=>{const o=sec(x,27,1),n=uni([0,.1,.99]);return J(torno(o,n,[[13.5,1.2],[13,1.4],[12,-2],[11,-3],[10.5,0],[9,1.6],[0,1.6]],32),allen(soma(o,n,1.7),n,4.5))})),36);
  }
  {const [x,y]=G.saida;add('flange_escape','preto',J(placa(contorno([[-34,-10],[-34,10],[-16,21],[16,21],[34,10],[34,-10],[16,-21],[-16,-21]],5),0,8,{passo:14,ch:1.4}).move(q=>[x+q[1],y+q[2]-6,q[0]]),torno([x,y-5,0],[0,-1,0],[[19,0],[19,4],[15,9]],32)),36);
   add('paraf_flange_escape','zinco',J(...LD.map(s=>J(cil([x,y+16,25*s],[x,y-22,25*s],3.4,14),parafuso([x,y-6,25*s],[0,-1,0],7,8)))),36)}

  /* ---------- Pedais, pedaleiras e descanso ---------- */
  add('barra_pedaleira','preto_brilho',J(tubo([[566,226,168],[562,196,160],[566,150,138],[572,136,90],[572,134,0],[572,136,-90],[570,160,-138],[572,200,-160],[574,222,-168]],9,{lados:14,passo:6}),placa([[540,150,1],[610,150,1],[604,134],[546,134]],-70,70,{ch:3})),50);
  for(const s of LD){const a=[570,225,166*s],b=[556,226,262*s],d=uni(sub(b,a)),L=Math.hypot(...sub(b,a)),pf=[[0,0],[13,0],[16,3]];for(let i=0;i<7;i++){const k=8+i*(L-20)/7;pf.push([17.6,k],[17.6,k+7],[15.2,k+8.5],[15.2,k+10.5])}pf.push([18.5,L-10],[18.5,L-2],[16,L],[0,L]);add('pedaleira'+(s>0?'_d':'_e'),'borracha',torno(a,d,pf,28),34)}
  add('pedal_freio'+v16,'fundido_liso',J(tubo([[566,150,118],[600,136,132],[628,142,146],[642,176,152],[650,214,154],[652,230,154]],q=>q<.3?9:10,{lados:16,passo:6}),placa(contorno([[628,232],[694,238],[692,246],[628,241]],3),136,174,{ch:2}),cil([566,150,60],[566,150,126],12,18)),40);
  /* pedal de partida: haste em curva com o pino serrilhado */
  add('pedal_partida'+v16,'fundido_liso',J(tubo([[556,196,112],[520,198,124],[486,212,132],[456,260,134],[440,320,134],[432,372,134]],q=>mix(9.5,7.5,q),{lados:16,passo:6}),torno([432,372,120],Zd,[[0,0],[10,0],[10,24],[8,26],[8,32],...Array.from({length:8},(_,i)=>[[9,34+i*7],[9,38+i*7],[7.4,39.5+i*7]]).flat(),[8,92],[0,92]],20)),40);
  /* 2025: sem pedal de partida; o pedal de freio é um tubo preto grosso, dobrado para cima na frente da pedaleira */
  if(novo){add('pedal_freio_v25','preto',J(tubo([[566,150,118],[600,134,136],[640,122,150],[672,122,158],[684,136,160],[680,172,160],[668,226,158]],q=>mix(9.5,11.5,suave(0,.5,q)),{lados:18,passo:5}),cil([566,150,60],[566,150,126],12,18)),40);
    add('sapata_freio_v25','fundido_liso',placa(contorno([[632,230],[692,238],[690,247],[632,240]],3),138,178,{ch:2}),40)}
  add('pedal_marcha','fundido_liso',J(tubo([[660,190,-128],[620,186,-140],[580,196,-146],[530,218,-148],[494,240,-148]],7.5,{lados:14,passo:6}),cil([610,186,-100],[610,186,-146],11,18),...[[672,188],[482,246]].map(([x,y])=>J(placa(contorno([[x-26,y-4],[x+26,y-4],[x+24,y+5],[x-24,y+5]],3),-176,-136,{ch:3}),...Array.from({length:5},(_,i)=>caixa([x-16+i*8,y+6,-156],[3,3,34],.8))))),36);
  {const a=[556,150,-98],b=[588,20,-250];add('descanso','preto_brilho',J(tubo([a,[562,110,-120],[572,50,-178],[578,28,-204],[586,20,-228],[590,17,-262]],q=>q>.82?7:10,{lados:18,passo:6}),placa(contorno([[560,14],[606,14],[606,20],[560,20]],3),-276,-248,{ch:2}),placa(contorno([[534,138],[578,138],[574,172],[540,172]],5),-104,-84,{ch:3})),40);
   add('paraf_descanso','zinco',parafuso([556,152,-104],[0,0,-1],8,7));
   const p=[552,148,-112],q=[582,72,-164],d=uni(sub(q,p)),L=Math.hypot(...sub(q,p)),x=uni(cruz(d,Zd)),y=cruz(d,x),mo=[];for(let i=0;i<=14*14;i++){const t=i/(14*14),w=t*14*TAU;mo.push(soma(soma(soma(p,d,mix(12,L-12,t)),x,5.6*Math.cos(w)),y,5.6*Math.sin(w)))}
   add('mola_descanso','mola_aco',J(tubo(mo,1.7,{lados:6,passo:60}),tubo([p,soma(p,d,13)],1.8,{lados:6}),tubo([q,soma(q,d,-13)],1.8,{lados:6})));add('pino_mola','zinco',cil([582,70,-150],[582,70,-172],5,12))}

  /* ---------- Banco e alça ---------- */
  add('banco',mBanco,F0.f_banco[2],44);copia('f_banco_apoio');
  {const q=[[1088,1034,108],[1091,1012,118],[1097,1003,130],[1112,1001,146],[1140,1008,172],[1170,1016,192],[1186,1027,197],[1194,1044,192],[1192,1068,170],[1184,1092,140],[1181,1104,122],[1188,1111,116],[1200,1110,112]].map(([u,v,z])=>S(u-838,v-523,z));
   add('alca','preto_brilho',J(...LD.map(s=>J(tubo(q.map(p=>[p[0],p[1],p[2]*s]),8.5,{lados:18,passo:6}),torno([...q[0].slice(0,2),102*s],[0,0,s],[[0,14],[13,12],[15,0]],20)))),50)}
  for(const [id,v] of Object.entries(troca))if(v)poe('r_'+id,v[0],v[1],v[2]||36);
  return pecasMotor;
}
