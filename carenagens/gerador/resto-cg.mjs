// O que não é carenagem na CG 160: rodas de liga, garfo, guidão, motor, quadro, escapamento e banco. Nada daqui se toca na tela.
// Medidas em mm; o que tem letra (T, M, L...) foi marcado nas fotos oficiais, veja fotocg.mjs. O lado esquerdo atrás do motor é estimado.
import {PONTA,saida160} from './saida-cg160.mjs';
import Delaunator from 'delaunator';
import {tubo,cil,torno,placa,caixa,grade,painel,contorno,chapa,circulo,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz,dentro} from './geo.mjs';
import {FOTOS,naFoto} from './fotocg.mjs';
import {casco} from './casco.mjs';
import {cunha,naChapa} from './plasticos-titan160.mjs';
import {rolante} from './resto.mjs';
import {motor} from './motor.mjs';
const Zd=[0,0,1],TAU=2*Math.PI,LD=[1,-1];
const J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
/* Contorno marcado numa foto, assentado na distância z do meio: dá [x,y] para placa e chapa */
export const plano=(k,l,z)=>l.map(p=>{const q=naFoto(k,p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]});
/* Raio da foto k até o plano x = x0 */
const noX=(k,u,v,x0)=>{const p=FOTOS[k].p,q=naFoto(k,u,v,0),t=(x0-p[0])/(q[0]-p[0]);return [x0,p[1]+(q[1]-p[1])*t,p[2]+(q[2]-p[2])*t]};
export const EIXO_T=[0,303,0],EIXO_D=[1315,306,0];
/* sem: peças que a moto não usa (expressão sobre o nome, sem o r_). troca: outro material para uma peça, {protetor_escape:'preto'} */
export function restoCG({poe,roda:corRoda="roda",sem=null,troca={},suporte=null}){
  const out=[],add=(id,mat,m,a)=>{if(!sem?.test(id))out.push(poe('r_'+id,troca[id]||mat,m,a))};

  /* ---------- Pneu de rua: carcaça lisa e gomos baixos, separados por sulcos inclinados ---------- */
  function pneu(nome,c,R,w,aro,passos){
    const h=R-aro,pf=contorno([[0,R-2.6],[w*.35,R-4.4],[w*.66,R-10.5],[w*.88,R-21],[w*.985,R-33],[w,aro+h*.5],[w*.96,aro+h*.3],[w*.84,aro+h*.12],[w*.72,aro+2],[w*.66,aro-4]],2.4,false);
    const m=J(torno(c,Zd,[...[...pf].reverse().map(p=>[p[1],-p[0]]),...pf.slice(1).map(p=>[p[1],p[0]])],140)),ac=[0];for(let i=1;i<pf.length;i++)ac.push(ac[i-1]+Math.hypot(pf[i][0]-pf[i-1][0],pf[i][1]-pf[i-1][1]));
    const L=ac[pf.findIndex(p=>p[1]<R-30)],em=l=>{const s=Math.sign(l)||1,q=Math.abs(l);let i=0;while(i<ac.length-2&&ac[i+1]<q)i++;const t=(q-ac[i])/(ac[i+1]-ac[i]),a=pf[i],b=pf[i+1],n=uni([a[1]-b[1],b[0]-a[0],0]);return [s*mix(a[0],b[0],t),mix(a[1],b[1],t),s*n[0],n[1]]};
    const P=(g,l,alt)=>{const [z,r,nz,nr]=em(l),q=r+nr*alt;return [c[0]+q*Math.cos(g),c[1]+q*Math.sin(g),z+nz*alt]},pa=TAU/passos;
    const gomos=[[[.03,.02],[.95,.02],[1.13,.3],[1.3,.56],[.42,.6],[.24,.36]],[[.46,.67],[1.34,.63],[1.5,1.03],[.58,1.03]]];
    for(const s of LD)for(let k=0;k<passos;k++)for(const g of gomos){
      const f=q=>[(k+q[0]*.985+(s<0?.5:0))*pa*(1),s*q[1]*L],b=[];for(let i=0;i<g.length;i++){const p=g[i],q=g[(i+1)%g.length];for(let j=0;j<3;j++)b.push([mix(p[0],q[0],j/3),mix(p[1],q[1],j/3)])}
      const c0=[g.reduce((a,p)=>a+p[0],0)/g.length,g.reduce((a,p)=>a+p[1],0)/g.length],enc=b.map(p=>[mix(p[0],c0[0],.035),mix(p[1],c0[1],.035)]),mio=[];
      for(let x=.1;x<1.5;x+=.2)for(let y=.08;y<1;y+=.1)if(dentro([x,y],enc.map(q=>[mix(q[0],c0[0],.22),mix(q[1],c0[1],.22)])))mio.push([x,y]);
      const top=[...enc,...mio],o=m.v.length,n=b.length;for(const p of b)m.ponto(P(...f(p),-1));for(const p of top)m.ponto(P(...f(p),2.6));
      for(let i=0;i<n;i++){const j=(i+1)%n,A=o+i,B=o+j;m.t.push(...(s<0?[[A,B,B+n],[A,B+n,A+n]]:[[A,B+n,B],[A,A+n,B+n]]))}
      const T=Delaunator.from(top).triangles;for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]];if(!dentro([(top[t[0]][0]+top[t[1]][0]+top[t[2]][0])/3,(top[t[0]][1]+top[t[1]][1]+top[t[2]][1])/3],enc))continue;const [x,y,z]=t.map(q=>top[q]),ccw=(y[0]-x[0])*(z[1]-x[1])-(y[1]-x[1])*(z[0]-x[0])>0;m.t.push((ccw!==(s>0))?[o+n+t[0],o+n+t[1],o+n+t[2]]:[o+n+t[0],o+n+t[2],o+n+t[1]])}
    }
    add('pneu_'+nome,'pneu',m,32);
    for(const s of LD){const i0=pf.findIndex(p=>p[1]<aro+h*.52),i1=pf.findIndex(p=>p[1]<aro+h*.17),f=grade((a,b)=>{const q=pf[i0+Math.round(b*(i1-i0))],t=a*TAU;return [c[0]+q[1]*Math.cos(t),c[1]+q[1]*Math.sin(t),s*(q[0]+.5)]},120,i1-i0);
      f.uv=f.uv.map(([a,b])=>[s>0?1-a:a,1-b]);if(s<0)f.t=f.t.map(([a,b,d])=>[a,d,b]);add('faixa_pneu_'+nome+(s>0?'_d':'_e'),'faixa_cg_'+nome,f,60)}
  }
  /* ---------- Roda de liga: aro e cinco raios em Y ---------- */
  function roda(nome,c,l,giro){
    const e=239,pf=[[e-3,-l+3],[e+1,-l+1.5],[e+1,-l-.6],[e-2,-l-1.2],[e-8,-l+1],[e-13,-l+5],[e-16,-l+10],[e-19,-l+15],[e-21,-9],[e-22,0],[e-21,9],[e-19,l-15],[e-16,l-10],[e-13,l-5],[e-8,l-1],[e-2,l+1.2],[e+1,l+.6],[e+1,l-1.5],[e-3,l-3]];
    const m=J(torno(c,Zd,pf,144)),g=Math.PI/180,pol=(r,a,q)=>[c[0]+r*Math.cos(a*g),c[1]+r*Math.sin(a*g),...(q?[1]:[])];
    /* cada par já se separa logo depois do cubo e segue fino até o aro. Medidas ao longo do meio do par e para o lado */
    for(let i=0;i<5;i++){const a=(giro+13+72*i)*g,p=([r,t,q])=>[c[0]+r*Math.cos(a)-t*Math.sin(a),c[1]+r*Math.sin(a)+t*Math.cos(a),...(q?[1]:[])],meio=[[222,64,1],[211,52.5],[198,46],[160,31.5],[122,17.5],[108,15.5],[72,17],[38,24,1]];
      m.junta(placa([...meio.map(p),...[...meio].reverse().map(([r,t,q])=>p([r,-t,q])),...[[222,-26,1],[210,-32],[197,-33],[160,-18.5],[127,-5],[118,0],[127,5],[160,18.5],[197,33],[210,32],[222,26,1]].map(p)],-11,11,{passo:6,ch:4}));
      m.junta(placa([[38,-26,1],[78,-11],[103,-8],[111,0],[103,8],[78,11],[38,26,1]].map(p),-15,15,{passo:8,ch:4}))}
    add("roda_"+nome,corRoda,m,38);
    add('valvula_'+nome,'borracha',J(cil([c[0]+2,c[1]-e+16,0],[c[0]+2,c[1]-e+48,0],4.4,12,3.6),cil([c[0]+2,c[1]-e+44,0],[c[0]+2,c[1]-e+55,0],4.6,12)));
  }
  pneu('diant',EIXO_D,306,41,240,44);roda('diant',EIXO_D,27,21);
  pneu('tras',EIXO_T,303,51,240,40);roda('tras',EIXO_T,34,26);

  /* ---------- Cubo e freio a disco da frente, lado direito ---------- */
  const cd=EIXO_D,ct=EIXO_T,zd=66;
  add('cubo_diant',corRoda,J(torno(cd,Zd,[[18,-52],[24,-50],[28,-40],[34,-22],[46,-16],[50,0],[48,18],[44,34],[48,46],[50,56],[30,58],[20,60]],56)),36);
  { const fu=[];for(let i=0;i<14;i++)for(const [r,o] of [[112,0],[102,.34],[92,.67]])fu.push(circulo(cd[0]+r*Math.cos((i+o)/14*TAU),cd[1]+r*Math.sin((i+o)/14*TAU),3.6,14));
    add('disco_diant','disco',chapa(circulo(cd[0],cd[1],120,140),[circulo(cd[0],cd[1],82,100),...fu],zd-2,zd+2),30);
    /* aranha preta com cinco pares de rasgos */
    const ra=[];for(let i=0;i<5;i++)for(const o of [-11,11]){const g=(i+.5)/5*TAU+o*Math.PI/180,k=[Math.cos(g),Math.sin(g)],n=[-k[1],k[0]],l=[];for(let j=0;j<16;j++){const w=j/16*TAU,q=Math.cos(w)>0?12:-12;l.push([cd[0]+k[0]*(62+q+4.4*Math.cos(w))+n[0]*4.4*Math.sin(w),cd[1]+k[1]*(62+q+4.4*Math.cos(w))+n[1]*4.4*Math.sin(w)])}ra.push(l)}
    add('miolo_disco','preto',J(chapa(circulo(cd[0],cd[1],84.5,100),[circulo(cd[0],cd[1],30,40),...ra],zd-6,zd-1.5),torno(cd,Zd,[[30,zd-6],[34,zd+3],[31,zd+7],[24,zd+8],[20,zd+14],[14,zd+15]],48)),32);
    const pb=new Malha();for(let i=0;i<5;i++){const g=i/5*TAU+.05;pb.junta(allen([cd[0]+42*Math.cos(g),cd[1]+42*Math.sin(g),zd-1],Zd,6.4))}add('paraf_disco','zinco',pb)}
  /* pinça presa em duas orelhas da canela */
  { const o1=[1221,406],o2=[1249,322],p=[[1172,352,1],[1180,398],[1206,408],[1226,398],[1232,362],[1240,330],[1226,296],[1200,288],[1180,302]];
    add('pinca','preto',J(placa(p,zd+6,zd+34,{passo:6,ch:6}),placa(p.map(q=>[q[0]+3,q[1]]),zd-30,zd-6,{passo:8,ch:5}),placa([[1192,320,1],[1212,322],[1222,350],[1216,384],[1198,388],[1190,354]],zd+30,zd+42,{passo:6,ch:4}),
      cil([1190,412,zd+10],[1218,408,zd+10],9,18),cil([1180,340,zd+16],[1160,338,zd+16],10,18),cil([1186,376,zd+18],[1164,378,zd+18],8,18),cil([1232,338,zd+26],[1214,338,zd+42],11,20)),36);
    add('suporte_pinca','fundido_liso',J(placa([[1205,412],[1222,420],[1236,412],[1262,360],[1266,320],[1250,308],[1234,318],[1240,350],[1226,384]],zd+18,zd+26,{passo:7,ch:2})),34);
    add('paraf_pinca','zinco',J(parafuso([...o1,zd+26],Zd,7,6),parafuso([...o2,zd+26],Zd,7,6)))}

  /* ---------- Garfo ---------- */
  const fa=[985,932],fb=[1312,300],fd=uni([fb[0]-fa[0],fb[1]-fa[1],0]),fn=[-fd[1],fd[0]],TT=Math.hypot(fb[0]-fa[0],fb[1]-fa[1]),F=(t,o=0,z=0)=>[fa[0]+fd[0]*t+fn[0]*o,fa[1]+fd[1]*t+fn[1]*o,z],tc=382;
  for(const s of LD){const z=97*s;
    add('bengala'+s,'inox',J(cil(F(-18,0,z),F(tc+30,0,z),15.4,36),torno(F(-18,0,z),[-fd[0],-fd[1],0],[[15.4,0],[14,2],[9,2],[9,0],[0,0]],24)));
    const r=curva([[0,25],[.025,25.5],[.07,25],[.11,22.5],[.3,20.5],[.82,20],[.93,21],[1,20]]);
    add('canela'+s,'canela',J(tubo(Array.from({length:30},(_,k)=>F(mix(tc,TT-20,k/29),0,z)),r,{lados:36,passo:99}),
      placa(contorno([[-30,-19,1],[24,-20],[30,-14],[30,14],[24,20],[-30,19,1]],5),-14.5,14.5,{ch:3}).move(p=>{const q=F(TT+p[0]-4,p[1]);return [q[0],q[1],p[2]+z]}),
      /* apoio do para-lama, atrás */
      placa(contorno([[tc+28,-12],[tc+22,-44],[tc+32,-54],[tc+44,-46],[tc+62,-14]],4).map(p=>{const q=F(p[0],p[1]);return [q[0],q[1]]}),z-5,z+5,{passo:99,ch:1.5})),34);
    add('guarda_po'+s,'borracha',torno(F(tc,0,z),[-fd[0],-fd[1],0],[[25.8,-10],[26,-2],[24.5,5],[19,8],[16,8]],36));
    add('paraf_garfo'+s,'zinco',J(parafuso([...F(tc+33,-44).slice(0,2),z+5*s],[0,0,s],6,5),parafuso([cd[0]-2,cd[1]-2,z+14*s],[0,0,s],10,9)))}
  add('eixo_diant','zinco',cil([cd[0],cd[1],-112],[cd[0],cd[1],112],8));
  add('refletor_garfo','fundido_liso',J(cil([cd[0],cd[1],-88],[cd[0],cd[1],-50],20,28)),40);
  const mesa=(t,e,col)=>{const lo=[[-128,-12],[-126,14],[-108,24],[-84,20],[-52,-14],[-30,-44],[0,-56],[30,-44],[52,-14],[84,20],[108,24],[126,14],[128,-12],[108,-24],[76,-24],[40,-66],[0,-78],[-40,-66],[-76,-24],[-108,-24]];const b=contorno(lo,8);
    return chapa(b,[],-e/2,e/2).move(p=>{const q=F(t+p[2],p[1]);return [q[0],q[1],p[0]]})};
  { const cheia=(t,e)=>placa([[-128,-10],[-120,20],[-96,25],[-70,12],[0,16],[70,12],[96,25],[120,20],[128,-10],[108,-26],[80,-30],[44,-70],[0,-80],[-44,-70],[-80,-30],[-108,-26]],-e/2,e/2,{passo:8,ch:3}).move(p=>{const q=F(t+p[2],p[1]);return [q[0],q[1],p[0]]});
    add('mesa_cima','preto',cheia(0,22),36);add('mesa_baixo','preto',J(cheia(200,30),...LD.map(s=>cil(F(182,0,97*s),F(220,0,97*s),24,32))),36);
    add('coluna','preto_brilho',cil(F(14,-48),F(186,-48),27,32));add('porca_coluna','zinco',torno(F(-11,-48),[-fd[0],-fd[1],0],[[17,0],[17,6],[13,8],[13,13],[0,13]],6));
    /* chave de ignição na mesa: aro preto, miolo de metal e a fenda */
    { const k=F(-13,0),v=[-fd[0],-fd[1],0],w=[v[1],-v[0],0];add('chave','preto',torno(k,v,[[21,-4],[21,14],[19,17],[13,17.5],[12.5,15.5],[0,15.5]],40),30);add('miolo_chave','inox',torno(k,v,[[12,15],[12,16.8],[10.5,17.6],[0,17.6]],32),30);
      add('fenda_chave','furo',placa([[-1.6,-7,1],[1.6,-7,1],[1.6,7,1],[-1.6,7,1]],17.3,18,{passo:9}).move(([a,b,c])=>[k[0]+w[0]*b+v[0]*c,k[1]+w[1]*b+v[1]*c,a]),30)}}

  /* ---------- Guidão cromado ---------- */
  const gc=[F(-54,-30)[0],F(-54,-30)[1]],barra=[[gc[0],gc[1],0],[gc[0],gc[1],74],[gc[0]-1,gc[1]+4,96],[gc[0]-8,gc[1]+22,116],[gc[0]-26,gc[1]+66,146],[gc[0]-38,gc[1]+86,168],[gc[0]-58,gc[1]+92,206],[841,1057,242],[826,1054,290],[804,1049,364]];
  add('guidao','cromado',tubo([...barra.slice(1).reverse().map(p=>[p[0],p[1],-p[2]]),...barra],11.2,{lados:24,passo:8}));
  { const cl=new Malha(),pc=new Malha();for(const s of LD){const z=42*s;cl.junta(placa(contorno([[-19,-15],[19,-15],[21,0],[19,14],[8,19],[-8,19],[-19,14],[-21,0]],6),z-13,z+13,{ch:3}).move(p=>{const q=[p[0]*.888-p[1]*.46,p[0]*.46+p[1]*.888];return [gc[0]+q[0],gc[1]+q[1],p[2]]})).junta(cil([gc[0],gc[1],z],F(-6,-30,z),16,24));
      for(const o of [-13,13])pc.junta(parafuso([gc[0]+o*.888-18*.46,gc[1]+o*.46+18*.888,z],[-.46,.888,0],5.4,6))}add('fixa_guidao','mesa',cl,36);add('paraf_guidao','zinco',pc)}
  /* Manoplas, comandos e manetes são os mesmos desenhos da Bros, no lugar da CG */
  const guarda=[];rolante({X:u=>(u-215)*2.262,Y:(u,v)=>(621+.02*(u-215)-v)*2.262,p3:(u,v,z)=>[(u-215)*2.262,(621+.02*(u-215)-v)*2.262,z],poe:(id,mat,m,a)=>{if(/^r_(manopla|comando|botoes|suporte_manete|manete)/.test(id)){const s=/-1$/.test(id)?-1:1;m.move(p=>[p[0]-3,p[1]-64,p[2]-20*s]);guarda.push(poe(id,mat,m,a))}return {id,pos:[]}}});out.push(...guarda);
  /* ---------- Espelhos ---------- */
  for(const s of LD){
    const b=[911,1078,238],c=[896,1168,244],j=[832,1240,326],x0=836,co=[[1310,160],[1326,132],[1355,114],[1455,109],[1500,117],[1530,140],[1585,200],[1572,238],[1555,262],[1480,290],[1420,276],[1375,258],[1340,236]].map(p=>noX('T',...p,x0)).map(p=>[p[2],p[1]]),q=contorno(co,6),n=q.length,m0=[q.reduce((a,p)=>a+p[0],0)/n,q.reduce((a,p)=>a+p[1],0)/n];
    const E=(z,y,x)=>[x0+x-(z-m0[0])*.16+(y-m0[1])*-.12,y,s*z];
    add('haste'+s,'preto_brilho',J(tubo([[b[0],b[1]+24,b[2]*s],[c[0]+3,c[1]-22,c[2]*s-2*s],[c[0],c[1]-2,(c[2]+4)*s],[c[0]-10,c[1]+14,(c[2]+16)*s],[mix(c[0],j[0],.55),mix(c[1],j[1],.55),mix(c[2],j[2],.55)*s],[j[0],j[1],j[2]*s]],5,{lados:14,passo:6}),torno([b[0],b[1]-6,b[2]*s],[-.1,1,0],[[12,-8],[13,-4],[13,10],[11,14],[11,44],[8,50]],20)),40);
    add('espelho_capa'+s,'preto',J(grade((u,v)=>{const p=q[Math.round(v*n)%n],k=u<.14?0:(u-.14)/.86,h=u<.14?u/.14*8:8+26*Math.sin(k*Math.PI/2)**.85,e=1-Math.cos(k*Math.PI/2);return E(mix(p[0],m0[0]-20,e),mix(p[1],m0[1]-4,e),h)},16,n),grade((u,v)=>{const p=q[Math.round(v*n)%n],k=mix(1,.95,u);return E(m0[0]+(p[0]-m0[0])*k,m0[1]+(p[1]-m0[1])*k,u>.6?1.6:0)},3,n)),50);
    add('espelho'+s,'espelho',grade((u,v)=>{const p=q[Math.round(v*n)%n],k=.955*u;return E(m0[0]+(p[0]-m0[0])*k,m0[1]+(p[1]-m0[1])*k,1.4)},1,n));
  }
  /* cabos e mangueiras */
  add('cabos','borracha',J(tubo([[884,1088,228],[930,1108,190],[972,1078,135],[985,1028,96],[978,975,74],[955,880,46],[930,820,30]],4,{lados:8}),tubo([[882,1082,220],[926,1098,182],[962,1066,128],[974,1018,90],[966,960,66],[945,870,40],[922,810,22]],4,{lados:8}),tubo([[900,1072,-222],[940,1086,-172],[970,1050,-118],[976,1000,-86],[960,910,-56],[936,800,-34],[922,690,2],[906,580,30],[876,492,45],[830,466,50],[770,466,56],[700,467,57.5]],4,{lados:8}),
    tubo([[880,1040,214],[912,1032,165],[932,995,108],[945,940,60],[940,880,36]],5,{lados:8}),tubo([[880,1040,-214],[912,1032,-165],[932,995,-108],[945,940,-60],[940,880,-36]],5,{lados:8})),70);
  { const h=(a,z)=>tubo([[1003,700,60],...plano('T',a,z).map(p=>[...p,z]),[1172,440,z+2],[1188,404,zd+14]],5.6,{lados:10});
    add('mangueira','borracha',J(h([[2110,1330],[2118,1430],[2150,1520],[2210,1590],[2270,1650],[2320,1690]],104),h([[2140,1330],[2150,1420],[2190,1500],[2250,1570],[2300,1625],[2350,1670]],110)),70);
    add('presilha_mangueira','preto',caixa([1140,520,107],[30,16,34],3))}

  /* ---------- Quadro ---------- */
  const q=[];
  q.push(tubo([[950,840,0],[870,810,0],[700,760,0],[560,700,0],[470,640,0]],20,{lados:20}));
  for(const s of LD){q.push(tubo([[948,760,6*s],[914,640,18*s],[880,520,24*s],[850,420,26*s],[842,396,26*s]],15,{lados:18}),tubo([[470,650,30*s],[466,560,70*s],[462,460,84*s],[470,330,84*s],[500,262,70*s]],15,{lados:18}),
    tubo([[470,650,40*s],[330,672,92*s],[190,690,100*s],[60,716,94*s],[-60,770,80*s]],12,{lados:16}),tubo([[462,470,84*s],[330,580,92*s],[205,676,98*s]],9,{lados:14}))}
  add('quadro','preto_brilho',J(...q),40);
  /* chapas que prendem os tubos da frente no motor */
  for(const s of LD)add('suporte_motor'+s,'preto',J(placa(contorno([[878,470],[852,384],[800,366],[728,366],[728,404],[812,424],[846,474]],8),s>0?40:-46,s>0?46:-40,{passo:14,ch:1.5}),parafuso([852,440,46*s],[0,0,s],8,6),parafuso([750,386,46*s],[0,0,s],8,6)),34);
  /* capa preta na frente do motor */
  add('capa_quadro','preto',J(placa([[930,640,1],[905,640,1],[868,560],[818,400],[760,270,1],[790,258,1],[836,330],[862,420],[902,560]],-24,24,{passo:14,ch:5})),36);
  add('miolo','preto_fosco',J(placa([[250,640],[430,650],[470,610],[480,470],[440,400],[330,420],[240,560]],-78,78,{ch:12}),placa([[560,700],[840,760],[900,740],[820,700],[600,660]],-60,60,{ch:10})));
  /* Balança de aço, dois amortecedores, para-lama de dentro */
  add('balanca','preto',J(...LD.map(s=>placa([[-34,288,1],[20,284],[240,318],[470,346],[486,370],[470,394],[240,352],[20,326],[-34,322,1]],s>0?74:-100,s>0?100:-74,{ch:5})),cil([466,370,-90],[466,370,90],22,28),placa([[330,330],[400,340],[400,380],[330,366]],-76,76,{ch:4})),36);
  add('eixo_tras','zinco',J(cil([0,303,-112],[0,303,112],9),...LD.map(s=>parafuso([0,303,104*s],[0,0,s],13,10)),...LD.map(s=>cil([-60,303,87*s],[-20,303,87*s],4.5,10))));
  for(const s of LD){const a=[203,685,134*s],b=[92,372,122*s],d=uni(sub(b,a)),D=Math.hypot(...sub(b,a)),x=uni(cruz(d,Zd)),y=cruz(d,x),mo=[],nv=12.5;for(let i=0;i<=nv*20;i++){const t=i/(nv*20),w=t*nv*TAU,p=soma(a,d,mix(38,D-52,t));mo.push(soma(soma(p,x,27*Math.cos(w)),y,27*Math.sin(w)))}
    add('mola'+s,'mola_preta',tubo(mo,6.2,{lados:10,passo:30}));
    add('amortecedor'+s,'preto',J(cil(soma(a,d,D*.5),soma(b,d,-26),19,26),torno(soma(b,d,-56),d,[[0,0],[33,0],[34,3],[33,7],[18,9]],36),cil([b[0],b[1],b[2]-14*s],[b[0],b[1],b[2]+14*s],17,24)));
    add('haste_amort'+s,'cromado',cil(soma(a,d,30),soma(a,d,D*.6),7,18));
    add('topo_amort'+s,'fundido_liso',J(cil([a[0],a[1],a[2]-14*s],[a[0],a[1],a[2]+14*s],15.5,32),torno(soma(a,d,11),d,[[10,0],[11,4],[17,12],[21,18],[21,25],[12,27]],36)),34);
    add('paraf_amort'+s,'zinco',parafuso([a[0],a[1],a[2]+14*s],[0,0,s],9,8))}

  for(const s of LD){const p=naFoto('G',2436,1438,104);add('paraf_paralama'+s,'inox',J(torno([p[0],p[1]+10,100*s],[0,0,s],[[13,-6],[13,2],[11,4],[0,4]],28),parafuso([p[0],p[1]+10,103*s],[0,0,s],6,5)),34)}
  /* ---------- Cubo de trás com freio a tambor, vareta e braço ---------- */
  add('cubo_tras',corRoda,torno(ct,Zd,[[20,-60],[60,-58],[70,-50],[74,-34],[76,-10],[78,20],[76,36],[70,38]],72),36);
  { const ne=new Malha();for(let i=0;i<9;i++){const g=i/9*TAU;ne.junta(cil([28*Math.cos(g),303+28*Math.sin(g),62],[60*Math.cos(g),303+60*Math.sin(g),52],3.4,8))}
    add('espelho_freio','grafite',J(torno(ct,Zd,[[18,66],[30,66],[33,61],[60,54],[68,48],[70,40],[60,34]],64),ne,torno([-34,268,50],Zd,[[12,0],[12,22],[9,24],[0,24]],24)),34);
    const a=[-34,268,80],b=[-46,206,86];add('braco_freio','zinco',J(cil([a[0],a[1],74],[a[0],a[1],92],12,24),parafuso([a[0],a[1],92],Zd,7,6),placa(contorno([[a[0]-13,a[1]+4],[a[0]-6,a[1]+13],[a[0]+6,a[1]+13],[a[0]+13,a[1]+4],[b[0]+8,b[1]-3],[b[0]+3,b[1]-9],[b[0]-3,b[1]-9],[b[0]-8,b[1]-3]],4),80,87,{ch:1.4}),tubo([[b[0]-26,b[1]-4,b[2]],b,[120,236,96],[430,262,120]],3.6,{lados:10}),cil([b[0],b[1],b[2]-9],[b[0],b[1],b[2]+9],7,16),torno([b[0]-20,b[1]-3,b[2]],[1,.1,0],[[7,0],[7,11],[0,11]],8)))}

  /* ---------- Corrente com capa, lado esquerdo ---------- */
  { const cz=-62,rc=43*12.7/TAU,rp=15*12.7/TAU,pn=[546,382],cor=[];for(let i=0;i<86;i++){const g=(i+.5)/86*TAU;cor.push([(rc+(i%2?4.5:-4))*Math.cos(g),303+(rc+(i%2?4.5:-4))*Math.sin(g)])}
    add('coroa','aco_escuro',chapa(cor,[circulo(0,303,36,36),...Array.from({length:4},(_,i)=>circulo(58*Math.cos(i/4*TAU+.4),303+58*Math.sin(i/4*TAU+.4),12,18))],cz-3,cz+3));
    const D=Math.hypot(pn[0],pn[1]-303),th=Math.atan2(pn[1]-303,pn[0]),al=Math.acos((rc-rp)/D),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const g=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)])}};
    arco([0,303],rc,th+al,th+TAU-al);arco(pn,rp,th-al,th+al);cam.push(cam[0]);const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));
    const tot=ac.at(-1),nl=Math.round(tot/12.7/2)*2,pt=k=>{const d=(k%nl)/nl*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]},co=new Malha();
    for(let i=0;i<nl;i++){const a=pt(i),b=pt(i+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),el=[];for(const [o,g0] of [[a,Math.PI/2],[b,-Math.PI/2]])for(let k=0;k<=4;k++){const w=g+g0+k/4*Math.PI;el.push([o[0]+5.4*Math.cos(w),o[1]+5.4*Math.sin(w)])}const z=i%2?6.2:4.2;co.junta(chapa(el,[],cz-z-1.4,cz-z)).junta(chapa(el,[],cz+z,cz+z+1.4)).junta(cil([a[0],a[1],cz-7.8],[a[0],a[1],cz+7.8],3.6,6))}
    add('corrente','aco_escuro',co,30);
    add('capa_corrente','preto',J(placa([[-20,412],[60,422],[200,428],[380,432],[470,440],[470,416],[380,404],[200,400],[90,398],[30,390],[-20,384]],-84,-46,{passo:12,ch:5})),36)}

  /* ---------- Motor da 160 com as tampas escuras ---------- */
  out.push(...motor(659,370,undefined,/^medidor_oleo$/).map(p=>/medidor_oleo/.test(p.id)?{...p,mat:'borracha'}:/tampa_(dir|esq|lateral)$|tampao|tampa_pinhao/.test(p.id)?{...p,mat:'motor_escuro'}:p));
  /* cachimbo encaixado na vela, com o cabo subindo para dentro do quadro (o mesmo da Fan, em plasticos-fan160.mjs) */
  add('cachimbo_vela','borracha',J(torno([705.5,543.5,40.5],uni([10.6,39.8,43]),[[8.2,-1],[9.6,0],[9.6,4],[8.4,5.5]],24),tubo([[705.5,543.5,40.5],[709.5,559,57],[713,574,72],[717,594,81],[722,620,83]],q=>q<.75?8.4:mix(8.4,5.4,lim((q-.75)/.2)),{lados:18,passo:4}),tubo([[722,618,83],[727,640,79],[736,664,62],[742,684,40]],3.6,{lados:12,passo:5})),60);
  add('corpo_injecao','preto_fosco',J(torno([590,560,34],Zd,[[30,-34],[30,14],[26,22],[0,22]],36),cil([540,552,10],[640,560,8],25,28),caixa([586,516,24],[50,40,52],6)),36);
  { /* caixa do filtro: chapas planas com quina viva, dois rasgos com degrau e a janelinha do parafuso */
    const n=(u,v,z)=>naFoto('T',u,v,z),P={a:n(1382,1418,140),b:n(1508,1396,152),c:n(1624,1374,146),d:n(1638,1380,136),e:n(1634,1462,138),f:n(1600,1498,144),g:n(1508,1494,153),h:n(1440,1552,146),i:n(1402,1520,140),j:n(1380,1470,138)},B={};for(const k in P)B[k+'0']=[P[k][0],P[k][1],62];
    const o='abcdefghij',F=[['a','b','g','j'],['b','c','f','g'],['c','d','e','f'],['j','g','h','i']];for(let i=0;i<10;i++){const p=o[i],q=o[(i+1)%10];F.push([p,q,q+'0',p+'0'])}
    const cs=casco({pontos:{...P,...B},faces:F,vincos:[[[...o,'a'],3],[['b','g'],3],[['c','f'],3],[['j','g'],3],...[...o].map(k=>[[k,k+'0'],3])],cantos:Object.fromEntries([...o].map(k=>[k,3])),nivel:4,aba:0,fio:0,fora:p=>[p[0]-530,p[1]-570,p[2]-100]}),x=(u,v,h)=>[...n(u,v,150).slice(0,2),h];
    for(const v of [0,34])cs.junta(cunha(cs,[x(1532,1406+v,0),x(1588,1401+v,0),x(1586,1424+v,8),x(1546,1430+v,8)],2));
    add('caixa_ar','textura_cg2',cs,28);const jm=new Malha(),l=[[1388,1432],[1420,1478],[1410,1492],[1393,1462]].map(([u,v])=>{const p=n(u,v,142);return jm.ponto([p[0],p[1],naChapa(cs,p)+.6])});jm.t.push([l[0],l[2],l[1]],[l[0],l[3],l[2]]);add('janela_ar','furo',jm)}
  { add('duto_ar','borracha',tubo([[470,600,40],[510,580,34],[545,556,20]],30,{lados:24}))}

  /* ---------- Escapamento ---------- */
  { const ei=[[149,381,186],[172,389,185],[220,410,182],[262,429,178],[300,446,172],[334,456,162]].map(([u,v,z])=>naFoto('L',u,v,z)),cx=curva(ei.map((p,i)=>[i/5,p[0]])),cy=curva(ei.map((p,i)=>[i/5,p[1]])),cz=curva(ei.map((p,i)=>[i/5,p[2]])),rr=curva([[0,54],[.06,60],[.2,63],[.45,63],[.65,56],[.82,42],[1,24]]);
    const EE=(s,g,f=0,ex=0)=>{const d=uni([cx(Math.min(1,s+.02))-cx(Math.max(0,s-.02)),cy(Math.min(1,s+.02))-cy(Math.max(0,s-.02)),0]),r=rr(s)+f;return [cx(s)+d[0]*ex-d[1]*r*Math.sin(g),cy(s)+d[1]*ex+d[0]*r*Math.sin(g),cz(s)+r*.84*Math.cos(g)]};
    add('escape','preto',J(grade((s,t)=>EE(s,t*TAU),50,56)),46);
    add('ponteira','preto',J(grade((s,t)=>EE(0,t*TAU,-12*s**2,-16*Math.sin(s*Math.PI/2)),8,56),grade((s,t)=>EE(0,t*TAU,mix(-12,-34,s),-16+3*s),4,56),grade((s,t)=>EE(0,t*TAU,-34,-13+40*s),2,56)),40);
    add('boca_escape','furo',grade((s,t)=>EE(0,t*TAU,mix(-34,-53.9,s),14),1,56));
    add('escape_curva','preto_fosco',tubo([[cx(.95),cy(.95),cz(.95)],ei[5],[420,232,146],[497,230,132],[600,232,124],[700,246,120],[760,270,116],[820,318,110],[868,374,102],[890,432,92],...PONTA],s=>mix(mix(24.2,18.5,suave(.03,.11,s)),14.3,suave(.9,.985,s)),{lados:24,passo:10}),60);
    saida160(add)
    /* protetor de alumínio: a borda marcada na foto lateral vira posição no tubo (s) e ângulo, e a chapa acompanha o tubo por fora */
    const noTubo=(u,v)=>{const p=naFoto('L',u,v,225);let m=null;for(let i=0;i<=800;i++){const s=i/800,d=Math.hypot(cx(s)-p[0],cy(s)-p[1]);if(!m||d<m[0])m=[d,s]}const s=m[1],d=uni([cx(Math.min(1,s+.02))-cx(Math.max(0,s-.02)),cy(Math.min(1,s+.02))-cy(Math.max(0,s-.02)),0]),n=(p[0]-cx(s))*-d[1]+(p[1]-cy(s))*d[0];return [s,Math.asin(lim(n/(rr(s)+7),-.96,.96))]};
    const cima=curva([[172,363.5],[190,370.5],[220,384],[262,405],[290,417],[306,430],[321,442],[327.5,452]].map(p=>noTubo(...p))),baixo=curva([[168,364],[174,378.5],[186,391],[205,406],[230,423],[256,438.5],[280,449.5],[298,457],[313,460.5],[326,455]].map(p=>noTubo(...p))),vin=curva([[172,372],[200,388],[240,408],[275,427],[300,440],[326,454]].map(p=>noTubo(...p)));
    const s0=noTubo(170,364)[0],s1=noTubo(327,453.5)[0],PX=(s,q,f)=>{const S=mix(s0,s1,s),k=Math.sqrt(Math.min(1,Math.sin(Math.PI*Math.min(.5,s*4))))*Math.min(1,(1-s)*6.5)**.8,v=vin(S),c=v+(cima(S)-v)*k,b=v+(baixo(S)-v)*k,g=q>0?mix(v,c,q):mix(v,b,-q);return EE(S,g,f+4*Math.exp(-Math.abs(q)*4.5))};
    const capa=J(grade((s,t)=>PX(s,mix(-1,1,t),6),90,40));for(const e of [-1,1])capa.junta(grade((s,t)=>PX(s,e,mix(0,6,t)),90,2));
    add('protetor_escape','escudo_cg',capa,50);
    /* recorte em V e parafuso, marcados na foto C: acha onde o raio da foto encosta na chapa */
    const naCapa=(u,v)=>{for(let z=250;z>120;z-=.5){const p=naFoto('C',u,v,z);let m=[1e9];for(let i=0;i<=400;i++){const s=i/400,d=Math.hypot(cx(s)-p[0],cy(s)-p[1]);if(d<m[0])m=[d,s]}const s=m[1],d=uni([cx(Math.min(1,s+.02))-cx(Math.max(0,s-.02)),cy(Math.min(1,s+.02))-cy(Math.max(0,s-.02)),0]),n=(p[0]-cx(s))*-d[1]+(p[1]-cy(s))*d[0],h=(z-cz(s))/.84;if(Math.hypot(n,h)<=rr(s)+7)return [s,Math.atan2(n,h)]}};
    const naChapaE=(S,g,f)=>{const v=vin(S),q=g>v?(g-v)/Math.max(.02,cima(S)-v):(g-v)/Math.max(.02,v-baixo(S));return EE(S,g,f+4*Math.exp(-Math.abs(q)*4.5))};
    {const [a,b,c,d,e]=[[996,1637],[1054,1642],[1021,1657],[1035,1709],[1022,1700]].map(p=>naCapa(...p)),quad=(a,b,c,d)=>grade((s,t)=>naChapaE(...[0,1].map(i=>mix(mix(a[i],b[i],t),mix(d[i],c[i],t),s)),6.7),10,14);
      add('rasgo_protetor','furo',J(quad(a,b,b,c),quad(a,c,d,e)))}
    { const [ps,pg]=naCapa(1150,1748),o=naChapaE(ps,pg,6),n=uni(sub(naChapaE(ps,pg,16),o)),p=soma(o,n,.8);add('furo_protetor','furo',torno(p,n,[[13.5,0],[0,.1]],32));add('paraf_protetor','zinco',J(torno(p,n,[[14.6,-1],[14.6,1],[12.6,1.4],[12,-.4]],36),allen(soma(p,n,.2),n,6.6)))}}

  /* ---------- Suportes de alumínio das pedaleiras, iguais dos dois lados ---------- */
  { /* peça fundida só: chapa com furo fundo e dois braços em telhado que nascem dela; pontos da foto lateral da Titan de 2016 */
    const {fora,f1,f2,fu,cr,ch,ga}=suporte||{fora:[[202,482],[214,474,1],[226,463],[252,445],[351,421],[369,411,1],[403,437,1],[484,404,1],[496,396],[494,323],[498,280,1],[464,279],[443,286],[413,293],[381,305],[311,345],[269,377],[253,384],[230,384,1],[207,407,1],[222,421],[216,440],[197,470]],f1:[[273,412,1],[335,390,1],[311,381,1],[282,401]],f2:[[338,368,1],[386,376,1],[400,340,1]],fu:[469,364],cr:[[[[209,472],[250,431],[300,415],[364,398],[438,376]],[179,181,181,179,167],60],[[[226,404],[268,394],[338,350],[395,324],[452,299]],[178,181,181,178,167],62],[[[300,376],[326,384],[362,396]],[173,174,174],18]],ch:[[369,411],[388,376],[402,338],[415,293]],ga:[[172,497],[217,424]]};
    const c=contorno(fora,2),fr=[f1,f2].map(f=>contorno(f,2.5)),z=x=>mix(-14,0,suave(200,470,x));
    const crista=(p,h,q)=>{const X=curva(p.map((a,i)=>[i/(p.length-1),a[0]])),Y=curva(p.map((a,i)=>[i/(p.length-1),a[1]])),Z=curva(h.map((a,i)=>[i/(h.length-1),a])),l=Array.from({length:q},(_,i)=>[X(i/(q-1)),Y(i/(q-1)),Z(i/(q-1))]);return l};
    const cs=cr.map(l=>crista(...l));
    const seg=(p,l)=>{let m=1e9;for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length],d=[b[0]-a[0],b[1]-a[1]],t=lim(((p[0]-a[0])*d[0]+(p[1]-a[1])*d[1])/(d[0]*d[0]+d[1]*d[1]||1),0,1);m=Math.min(m,Math.hypot(p[0]-a[0]-d[0]*t,p[1]-a[1]-d[1]*t))}return m};
    const chapaZ=p=>{const e=ch;let x=e[0][0];for(let i=1;i<4;i++)if(p[1]<=e[i-1][1])x=mix(e[i-1][0],e[i][0],lim((e[i-1][1]-p[1])/(e[i-1][1]-e[i][1]),0,1));return mix(158,168,suave(x-(suporte?7:3),x+(suporte?6:1.5),p[0]))};
    const face=p=>{let h=chapaZ(p);for(const l of cs){let b=[1e9];for(let i=1;i<l.length;i++){const u=l[i-1],v=l[i],e=[v[0]-u[0],v[1]-u[1]],t=lim(((p[0]-u[0])*e[0]+(p[1]-u[1])*e[1])/(e[0]*e[0]+e[1]*e[1]),0,1),d=Math.hypot(p[0]-u[0]-e[0]*t,p[1]-u[1]-e[1]*t);if(d<b[0])b=[d,mix(u[2],v[2],t)]}const a=b[1]+1.1-.9*Math.hypot(b[0],1.2),k=1.6;h=h+k*Math.log1p(Math.exp(lim((a-h)/k,-30,30)))}const e=Math.min(seg(p,c)*(dentro(p,c)?1:-1),...fr.map(f=>seg(p,f)*(dentro(p,f)?-1:1)+1.5),Math.hypot(p[0]-fu[0],p[1]-fu[1])-18);return h-5*Math.max(0,1-e/5)**2+z(p[0])};
    const furo=circulo(fu[0],fu[1],20.5,36),aneis=[c,...fr,furo],pts=aneis.flat().map(p=>[p[0],p[1]]),nb=pts.length,livre=(p,d)=>pts.every(q=>Math.abs(p[0]-q[0])>d||Math.abs(p[1]-q[1])>d||Math.hypot(p[0]-q[0],p[1]-q[1])>d),vale=p=>dentro(p,c)&&![...fr,furo].some(f=>dentro(p,f));
    for(const l of cs)for(const q of l)if(vale(q)&&livre(q,1))pts.push([q[0],q[1]]);
    for(let y=250,k=0;y<484;y+=1.9,k++)for(let x=160+(k%2)*1.1;x<540;x+=2.2)if(vale([x,y])&&livre([x,y],1.1))pts.push([x,y]);
    const T=Delaunator.from(pts).triangles,corpo=new Malha(),n=pts.length;/* frente com a normal da própria forma, para o alumínio sair liso */
    for(const p of pts){const h=.5,gx=(face([p[0]+h,p[1]])-face([p[0]-h,p[1]]))/(2*h),gy=(face([p[0],p[1]+h])-face([p[0],p[1]-h]))/(2*h),i=corpo.ponto([p[0],p[1],face(p)]);corpo.n[i]=uni([-gx,-gy,1])}for(const p of pts)corpo.ponto([p[0],p[1],150+z(p[0])]);
    for(let i=0;i<T.length;i+=3){const [a,b,d]=[T[i],T[i+1],T[i+2]],g=[(pts[a][0]+pts[b][0]+pts[d][0])/3,(pts[a][1]+pts[b][1]+pts[d][1])/3];if(!vale(g))continue;const s=(pts[b][0]-pts[a][0])*(pts[d][1]-pts[a][1])-(pts[b][1]-pts[a][1])*(pts[d][0]-pts[a][0])>0;corpo.t.push(s?[a,b,d]:[a,d,b],s?[n+a,n+d,n+b]:[n+a,n+b,n+d])}
    {let o=0;aneis.forEach((l,k)=>{const m=l.length;let A=0;l.forEach((p,i)=>{const q=l[(i+1)%m];A+=p[0]*q[1]-q[0]*p[1]});const dir=(A>0)===(k===0),F=l.map((_,i)=>corpo.ponto([...corpo.v[o+i]]));for(let i=0;i<m;i++){const a=F[i],b=F[(i+1)%m],na=n+o+i,nb=n+o+(i+1)%m;corpo.t.push(...(dir?[[a,na,nb],[a,nb,b]]:[[a,nb,na],[a,b,nb]]))}o+=m})}
    for(const s of LD){
      add('suporte_pedal'+s,'fundido_liso',s>0?corpo:corpo.espelhada(),30);add('fundo_suporte'+s,'grafite',torno([fu[0],fu[1],141*s],[0,0,s],[[20.6,14],[20.5,.5],[0,0]],36),30);add('paraf_suporte'+s,'zinco',parafuso([fu[0],fu[1],143*s],[0,0,s],8.5,8));
      add('pedaleira'+s,'borracha',J(...Array.from({length:9},(_,i)=>caixa([550,303+(i%2?1.5:0),s*(182+i*9)],[42,14,7.5],1.5)),caixa([550,293,s*218],[34,12,84],3)),30);
      add('base_pedaleira'+s,'preto',J(caixa([550,294,s*166],[40,26,22],4),cil([550,292,s*96],[550,292,s*160],11,22),cil([572,294,s*166],[528,294,s*166],6,16)),34);
      const [a,b]=ga,d=uni([b[0]-a[0],b[1]-a[1],0]),nn=[-d[1],d[0]],pg=J(placa([[0,-13],[92,-13],[96,0],[92,13],[0,13],[-5,0]],-9,9,{ch:4}));for(let i=0;i<13;i++)pg.junta(caixa([8+i*6.4,7.5,10.5],[3.6,10,5],1));
      const vai=m=>m.move(p=>[a[0]+d[0]*p[0]+nn[0]*p[1],a[1]+d[1]*p[0]+nn[1]*p[1],s*(178+p[2])]);
      add('chapa_garupa'+s,'fundido_liso',vai(placa([[-3,-16],[84,-16],[92,-9],[92,1],[2,1],[-7,-8]],6,13,{ch:2.4})),30);add('furo_garupa'+s,'grafite',vai(caixa([44,-7,12.4],[14,7,1.6],.4)),30);
      add('pedaleira_garupa'+s,suporte?'fundido_liso':'borracha',pg.move(p=>[a[0]+d[0]*p[0]+nn[0]*p[1],a[1]+d[1]*p[0]+nn[1]*p[1],s*(178+p[2])]),30);
      add('base_garupa'+s,'fundido_liso',J(placa([[236,434,1],[254,416,1],[230,387,1],[208,408,1]],150,176,{ch:3}),cil([214,398,163],[246,428,163],6,18)).move(p=>[p[0],p[1],s*p[2]]))}
    /* pedal de freio: chapa que passa por fora do cano, com a pisadeira na ponta */
    { const lado=[[384,286,1],[392,268],[466,236,1],[574,243,1],[668,296],[700,300,1],[698,309,1],[664,309],[576,262],[474,257],[438,281],[420,288,1]],zp=curva([[384,192],[470,193],[574,203],[640,214],[700,220]]);
      add('pedal_freio','preto',J(placa(contorno(lado,5),-3.5,3.5,{passo:7,ch:1.4}).move(p=>[p[0],p[1],p[2]+zp(p[0])]),placa(contorno([[652,204,1],[700,206],[706,214],[706,240],[698,246,1],[654,244,1]],4),303,311,{passo:8,ch:2}).move(p=>[p[0],p[2]+(p[0]-680)*.1,p[1]]),cil([400,276,120],[400,276,192],9,20),cil([400,276,190],[400,276,197],9.5,24)),34);
      add('arame_pedaleira','preto',tubo([[556,298,200],[566,322,199],[612,356,197],[624,350,197],[626,340,197],[596,300,198],[572,290,200]],2.6,{lados:8,passo:5}))}
    descanso()}
  /* ---------- Descanso lateral, aberto: posição e inclinação lidas na foto C, com o pé levado até o chão ---------- */
  function descanso(){
    const P=[540,226,-98],Q=[588,9,-196],d=uni(sub(Q,P)),L=Math.hypot(...sub(Q,P)),e=uni([-Zd[0]+d[0]*d[2],d[1]*d[2],-1+d[2]*d[2]]),t0=cruz(d,e),t=t0[0]<0?t0:t0.map(x=>-x);
    /* k ao longo da haste, a para trás, b para fora */const M=(k,a,b)=>[0,1,2].map(i=>P[i]+d[i]*k+t[i]*a+e[i]*b),prende=m=>m.move(p=>M(p[0],p[1],p[2]));
    const garfo=contorno([[-16,-9],[-9,-16],[6,-16,1],[30,-14,1],[44,-9,1],[44,9,1],[30,14,1],[6,16,1],[-9,16],[-16,9]],3),furo=circulo(0,0,5.4,20);
    /* haste: tubo com sulco no comprimento, achatado e dobrado para fora na ponta, virando a sapata */
    const h=uni([d[0],0,d[2]]),lado=uni(cruz([0,1,0],h)),k0=30/L,cam=[...[k0,.3,.6,.86].map(k=>soma(P,d,L*k)),soma(P,d,L*.965),[Q[0]+h[0]*12,5.5,Q[2]+h[2]*12],[Q[0]+h[0]*34,4,Q[2]+h[2]*34],[Q[0]+h[0]*58,5,Q[2]+h[2]*58]],u=[0,.25,.5,.72,.82,.88,.94,1],pt=[0,1,2].map(i=>curva(cam.map((p,j)=>[u[j],p[i]])));
    const larg=curva([[0,10.5],[.72,10.5],[.82,13],[.9,18],[1,20]]),alt=curva([[0,10.5],[.72,10.5],[.82,8],[.9,4],[1,3.4]]);
    const eixo=q=>uni(sub(pt.map(f=>f(Math.min(1,q+.01))),pt.map(f=>f(Math.max(0,q-.01))))),haste=grade((q,g)=>{const c=pt.map(f=>f(q)),v=eixo(q),w=uni(sub(lado,v.map(x=>x*(lado[0]*v[0]+lado[1]*v[1]+lado[2]*v[2])))),n=cruz(v,w),a=g*TAU,qd=suave(.8,.92,q),co=Math.cos(a),si=Math.sin(a),pw=x=>Math.sign(x)*Math.abs(x)**mix(1,.55,qd),su=1-.3*(1-suave(.7,.82,q))*Math.exp(-(((a-Math.PI/2)/.3)**2));
      return soma(soma(c,w,pw(co)*larg(q)*su),n,pw(si)*alt(q)*su)},110,48);
    const tampa=grade((s,g)=>{const c=pt.map(f=>f(1)),v=eixo(1),w=lado,n=cruz(v,w),a=g*TAU,pw=x=>Math.sign(x)*Math.abs(x)**.55;return soma(soma(c,w,pw(Math.cos(a))*larg(1)*(1-s)),n,pw(Math.sin(a))*alt(1)*(1-s))},1,48);
    const gancho=placa(contorno([[L*.4,6,1],[L*.5,6,1],[L*.505,22],[L*.485,31],[L*.462,31],[L*.462,25],[L*.474,23],[L*.468,18],[L*.445,20],[L*.41,18]],2.5),-2.2,2.2,{passo:5,ch:.8});
    add('cavalete','preto_brilho',J(...[-12.5,8.5].map(z=>prende(placa(garfo,z,z+4,{passo:5,ch:.8}))),prende(caixa([39,0,0],[9,22,20],2)),haste,tampa,prende(gancho),prende(placa(contorno([[L*.74,8,1],[L*.86,8,1],[L*.86,26],[L*.84,29],[L*.76,29],[L*.74,26]],3),-3,0,{passo:6,ch:.8}))),36);
    /* borracha em bloco, presa por um parafuso na chapinha de trás */
    add('paraf_batente','zinco',prende(parafuso([L*.8,19,0],[0,0,1],6.5,4.5)));
    add('batente_cavalete','borracha',prende(placa([[L*.77,13,1],[L*.86,12,1],[L*.925,22],[L*.95,33],[L*.935,41],[L*.88,43],[L*.78,35,1]],-17,-3,{passo:4,ch:3})),30);
    /* suporte soldado no quadro, com a orelha que segura a articulação e o pino da mola */
    const sup=placa(contorno([[-52,-34,1],[-52,24,1],[-20,30],[8,30],[15,8],[15,-8],[6,-16],[-18,-26]],4),-6,6,{passo:8,ch:1.4});
    add('suporte_cavalete','preto_brilho',J(prende(sup),tubo([M(-44,-4,-2),[508,262,-78],[500,262,-60]],13,{lados:18}),prende(cil([0,22,0],[0,22,20],4,14))),36);
    add('paraf_cavalete','zinco',J(parafuso(M(0,0,12.5),e,7.6,6),parafuso(M(0,0,-12.5),e.map(x=>-x),7,6)));
    /* mola: espiras juntas e dois ganchos */
    const m0=[4,24,17],m1=[L*.466,24,2],mv=sub(m1,m0),mL=Math.hypot(...mv),md=uni(mv),mx=uni(cruz(md,[0,0,1])),my=cruz(md,mx),W=(k,a,b)=>soma(soma(soma(m0,md,k),mx,a),my,b),R=6.4,a0=mL*.14,a1=mL*.8,vt=20,fio=[W(-3,3,0),W(-5,-1,0),W(0,-5,0),W(a0*.6,-4,0)];for(let i=0;i<=vt*14;i++){const k=i/(vt*14);fio.push(W(mix(a0,a1,k),R*Math.cos(k*vt*TAU+Math.PI),R*Math.sin(k*vt*TAU)))}fio.push(W(a1+5,-3,0),W(mL-4,-4,0),W(mL+4,-1,0),W(mL+3,4,0));
    add('mola_cavalete','zinco',tubo(fio.map(p=>M(...p)),1.5,{lados:7,passo:99}));
  }

  /* ---------- Banco ---------- */
  return out;
}
