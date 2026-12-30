// Escapamento da Bros 160: silencioso, ponteira, tubo, protetores e fixação. Formas medidas em cima da foto lateral oficial (u, v em px); larguras pela foto de trás e pela peça solta.
import {tubo,cil,torno,placa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,curva,soma,sub,uni,cruz,norma,dot} from './geo.mjs';
import {casco} from './casco.mjs';
const TAU=2*Math.PI,LD=[1,-1],Zd=[0,0,1];export const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m};
export const anel=(o,d,ri,re,a,b,ch=.6,n=40)=>torno(o,d,[[ri,a+ch],[ri+ch,a],[re-ch,a],[re,a+ch],[re,b-ch],[re-ch,b],[ri+ch,b],[ri,b-ch],[ri,a+ch]],n);
/* Tubo de grossura variável: cada ponto é [x, y, z, raio] */
export function varre(pts,{lados=48,passo=7}={}){
  const c=[],n=pts.length;for(let i=0;i<n-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2,k=Math.max(2,Math.ceil(norma(sub(p2,p1))/passo));
    for(let j=0;j<k;j++){const t=j/k,t2=t*t,t3=t2*t;c.push([0,1,2,3].map(e=>.5*(2*p1[e]+(p2[e]-p0[e])*t+(2*p0[e]-5*p1[e]+4*p2[e]-p3[e])*t2+(3*p1[e]-p0[e]-3*p2[e]+p3[e])*t3)))}}
  c.push(pts[n-1]);let a=[0,0,1];const q=c.map((p,i)=>{const d=uni(sub(c[Math.min(i+1,c.length-1)].slice(0,3),c[Math.max(i-1,0)].slice(0,3)));a=uni(soma(a,d,-dot(a,d)));return [p,a,cruz(d,a)]});
  return grade((s,t)=>{const [p,x,y]=q[Math.round(s*(c.length-1))],g=t*TAU;return soma(soma(p.slice(0,3),x,p[3]*Math.cos(g)),y,p[3]*Math.sin(g))},c.length-1,lados,{tampa:true});
}
/* onde o tubo entra no silencioso, em mm */
export const EMENDA=[328,568,114];
/* meia volta por fora de um prisioneiro [altura, lado], em (z, y) */
const orelha=([y,z],r=8.6)=>{const g=Math.atan2(y,z);return [-1.45,-.8,0,.8,1.45].map(k=>[z+r*Math.cos(g+k),y+r*Math.sin(g+k)])};
export function escape160(p3,{sobe=false}={}){ // sobe: na 2025 o tubo sobe atrás do protetor e desce para dentro do quadro
  const K=2.262,out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]);
  /* ---------- Eixo do silencioso: do encaixe da ponteira até onde o corpo começa a afinar ---------- */
  const a0=[153.3,273],e0=p3(...a0,117),e1=p3(262,336.7,126),ed=uni(sub(e1,e0)),en=uni([-ed[1],ed[0],0]),ez=cruz(ed,en)[2]>0?cruz(ed,en):cruz(en,ed),EE=(t,g,r)=>soma(soma(soma(e0,ed,t),en,r*Math.sin(g)),ez,r*Math.cos(g));
  const RB=46.5,L=278;
  /* Em mm: passa por dentro do pé do quadro e por cima da chapa que prende o motor, e só depois abre para fora, por cima do suporte da garupa */
  const volta=[[618,541,98],[590,547,74],[560,551,61],[530,553,60.5],[500,555,71],[468,557.5,89],[435,560,104],[395,563.5,112],[355,567,115]];
  /* Saída do cabeçote, medida no motor: centro da junta, para onde ela olha (15 graus para baixo) e os dois prisioneiros [altura, lado]. S(n,y,z): n para fora do motor */
  const so=[857.4,549.2,0],sd=[Math.cos(Math.PI/12),-Math.sin(Math.PI/12),0],S=(n,y=0,z=0)=>[so[0]+sd[0]*n-sd[1]*y,so[1]+sd[1]*n+sd[0]*y,z],PRIS=[[14.55,19.95],[-7.96,-21.05]];
  const frente=[S(1.4),[864,546.6,1],[870,541,9],[876,536.5,20.5],[884,533.5,34],[891,532,50],[899,531,67],[901,529.5,84],...(sobe?[[889,528,100],[866,531,111],[828,547,117],[784,571,118],[735,586,117],[682,586,111],[632,572,97],[592,557,76],...volta.slice(2)]:[[889,527,100],[866,524,111],p3(575,396.5,117),p3(545,392.5,121),p3(500,389.5,119),...volta])];
  /* corpo: chapa enrolada, com a costura da frente, o cone e o tubo de entrada que desce */
  const corpo=varre([[...EE(2,0,0),RB],[...EE(90,0,0),RB],[...EE(180,0,0),RB],[...EE(L-30,0,0),RB],[...EE(L-6,0,0),RB-.4],[...EE(L+12,0,0),RB-7],[...p3(284,358,128),29],[...p3(299,371,129),20.5],[224,562,130,19.5],[262,566.5,124,19.5],[298,568,117,19.5],[...EMENDA,19.5]],{lados:64});
  add('escape','preto',J(corpo),40);
  /* ponteira de alumínio: ombro redondo, boca funda com o lábio virado para dentro */
  add('ponteira','aco_escovado',torno(e0,ed,[[RB-1,5],[RB+1.4,4.4],[RB+1.6,2],[RB+1.6,-5],[RB+.8,-11],[44.6,-19],[41.4,-28],[37,-36.5],[32,-43],[28,-46.4],[25,-47.4],[22.6,-46.8],[20.8,-44.6],[20,-41],[20,-26]],84),34);
  add('boca_escape','furo',J(torno(e0,ed,[[20,-34],[19.4,-10],[0,-10]],48),torno(e0,ed,[[10,-12],[10,-33],[11.4,-34.4],[13,-33],[13,-12]],40),anel(e0,ed,15.4,19.6,-26,-23,.8,48)),36);
  add('rebites','zinco',J(...[1.7,-1.45,3.2].map(g=>torno(EE(-3,g,RB+.6),uni(sub(EE(-3,g,60),EE(-3,g,50))),[[5,0],[5,1.6],[3.6,3],[2.4,3],[2.4,1.6],[0,1.6]],20))));
  /* cordões de solda, duas orelhas do suporte e os apoios do protetor */
  {const cord=(o,d,r,w=2.4)=>torno(o,d,Array.from({length:7},(_,i)=>[r-.6+2*Math.sin(i/6*Math.PI),mix(-w,w,i/6)]),64),m=J(cord(EE(L-4,0,0),ed,RB-.6),cord([240,563,125],uni([38,3.5,-8]),19.6,2));
    m.junta(J(...LD.map(q=>placa([[-24,RB-10,1],[24,RB-10,1],[9,70],[-9,70]],q*8-1.5,q*8+1.5,{ch:.5}).move(p=>soma(soma(soma(soma(e0,ed,150),ed,p[0]),en,p[1]),ez,-24+p[2])))));
    for(const [t,g] of [[62,1],[215,.5]])m.junta(torno(EE(t,g,RB-2),uni(sub(EE(t,g,60),EE(t,g,50))),[[9,0],[9,6],[7,7],[0,7]],24));
    add('escape_solda','preto',m,40);
    const c=soma(soma(soma(e0,ed,150),en,61),ez,-24);add('coxim_escape','borracha',J(anel(c,Zd,6,13,-6.2,6.2,1.4,32),anel(c,Zd,6,9.5,-10.5,10.5,1,32)));
    add('paraf_escape','zinco',J(anel(c,Zd,4.4,6,-13.5,13.5,.4,24),parafuso([c[0],c[1],c[2]+13.5],Zd,5.5,6),cil([c[0],c[1],c[2]-13.2],[c[0],c[1],c[2]+14],4,14)),36)}
  /* Protetor feito de faixas ao comprido: cada fila é um vinco da foto, cada coluna uma posição; `vao` diz onde a chapa é aberta */
  const faixas=(filas,z,{vao=()=>false,vincos,cantos,aba=12})=>{const v={},f=[],n=filas.length,m=filas[0].length,k=(i,j)=>'p'+i+'_'+j;
    filas.forEach((l,i)=>l.forEach((q,j)=>v[k(i,j)]=p3(q[0],q[1],q[2]??z(i,j,q))));for(let i=0;i<n-1;i++)for(let j=0;j<m-1;j++)if(!vao(i,j))f.push([k(i,j),k(i,j+1),k(i+1,j+1),k(i+1,j)]);
    const usadas=new Set(f.flatMap(x=>x.map((a,i)=>[a,x[(i+1)%4]].sort().join())));
    return casco({pontos:v,faces:f,nivel:3,aba,fio:.8,fora:()=>[0,.15,1],cantos:Object.fromEntries(Object.entries(cantos).map(([a,w])=>[k(...a.split(',').map(Number)),w])),
      vincos:vincos.flatMap(([i,w])=>Array.from({length:m-1},(_,j)=>[[k(i,j),k(i,j+1)],w])).filter(([a])=>usadas.has([...a].sort().join()))})};
  /* ---------- Protetor do silencioso: aba de cima inclinada, face quase em pé e dois rasgos perto da borda de baixo ---------- */
  {const T=[[165,243.6],[190,252.6],[212,266],[228,276],[246,287],[258,294],[272,302],[292,317.5],[316,336.5],[340,355.5],[354,370],[367,385]],R=[[165.5,247.5],[185,258],[205,272],[222,284],[240,297],[251,305],[265,313],[287,328],[311,345],[334,361],[350,374],[365.5,386]],
      M=[[165,255],[186,273],[203,285.6],[211,286.6],[233.5,307.5],[239.5,320],[251,321.3],[280,347],[303,358],[326,368.5],[345,379.5],[364,387]],N=[[165,258.5],[184,275.5],[203.5,287.6],[214,296.6],[228,309],[241,322.6],[251,331.5],[272,348.6],[297,364.5],[321,374.5],[343,382.4],[362.5,387.8]],B=[[165,261.5],[182,278],[199,290],[209.5,298],[222,309],[234,320.5],[244.5,332.5],[262,354],[288,370.2],[317,378.2],[341,384],[361,388.5]];
    const zR=[163,166,170,173,175,175,175,172,166,157,146,136];
    const m=faixas([T,R,M,N,B],(i,j)=>zR[j]+(i===0?-22+j*1.3:i===1?0:i===2?6-j*.35:i===3?(j>1&&j<8?3:5-j*.3):-1+j*.1),{vao:(i,j)=>i===2&&(j===2||j===3||j===5||j===6),vincos:[[1,1.8],[2,1.3],[3,.8]],cantos:{'0,0':2,'4,0':1.5,'0,11':1,'4,11':1,'2,2':1,'2,4':1.6,'2,5':1,'2,7':1.6,'3,4':1,'3,7':1,'2,3':1,'2,6':1}});
    add('protetor_escape','plastico_preto',m,32);
    const w=p3(327,361,158.5);add('paraf_protetor','zinco',J(allen(w,Zd,6.5),anel([w[0],w[1],w[2]-1.5],Zd,6,11,-1,1,.4,30)))}
  /* protetor de dentro: calha rente ao corpo, por baixo, do lado do pneu */
  {const P=(s,t,k)=>{const x=mix(196,268,s),b=Math.min(1,Math.min(s,1-s)*9),e=.1*(1-b),g=mix(-3.3+e,-2-e,t);return EE(x,g,RB+.9+k)},m=J(grade((s,t)=>P(s,t,1.8),20,26),grade((s,t)=>P(s,t,0),20,26));
    for(const t of [0,1])m.junta(grade((s,k)=>P(s,t,k*1.8),20,1));for(const s of [0,1])m.junta(grade((t,k)=>P(s,t,k*1.8),26,1));add('protetor_frente','preto',m,40);
    add('paraf_protetor_frente','zinco',J(...[[208,-2.6],[256,-2.6]].map(([t,g])=>allen(EE(t,g,RB+2.6),uni(sub(EE(t,g,60),EE(t,g,50))),4.5))))}
  /* ---------- Tubo que sai do cabeçote, dá a volta pela frente e passa ao lado do motor ---------- */
  const curvaPt=[...frente,EMENDA];
  {const m=J(varre(curvaPt.map((p,i)=>[...p,[14.3,14.3,14.6,14.8,15.2,15.8,16.8,17.4,17.8][i]||(i<14?19:17.4)]),{lados:36,passo:6}));
    /* flange: chapa em volta do tubo com uma orelha em cada prisioneiro, e o colarinho que aperta a junta. Desenhada em (z, y) */
    const fl=contorno([...orelha(PRIS[0]),[0,19.5],[-12,15.5],...orelha(PRIS[1]),[0,-19.5],[12,-15.5]],2.5);
    m.junta(chapa(fl,[circulo(0,0,14.6,40),...PRIS.map(q=>circulo(q[1],q[0],4.5,18))],3.4,9).move(p=>S(p[2],p[1],p[0]))).junta(anel(so,sd,14.4,16.6,1.4,4,.5,44));
    for(const a of sobe?[[776,576,119],[690,588,113]]:[p3(492,388,119),p3(570,393,118)]){const z=a[2];m.junta(cil([a[0],a[1],z+8],[a[0],a[1],z+20],7,20))}
    add('escape_curva','preto',m,48);
    add('junta_escape','metal',anel(so,sd,13.6,16.5,-1.4,1.4,.5,44));
    /* arruela e porca em cada prisioneiro do motor, com a ponta da rosca para fora */
    add('porcas_escape','zinco',J(...PRIS.map(([y,z])=>J(anel(S(0,y,z),sd,4,7.4,10,11.4,.4,24),torno(S(0,y,z),sd,[[3.9,11.4],[6.9,11.4],[6.9,18],[6,19],[3.9,19]],6)))),36);
    const a=[355,567,115],b=EMENDA,e=uni(sub(a,b)),c=soma(b,e,6);
    add('vedante_escape','grafite',anel(c,e,17.4,19.4,-11,11,.4,36));
    const lado=uni(cruz(e,Zd));add('abracadeira','preto',J(anel(c,e,19.6,22,-9,9,.6,44),...LD.map(q=>placa([[20,-8,1],[34,-8,1],[34,8,1],[20,8,1]],q*5-1.3,q*5+1.3,{ch:.4}).move(p=>soma(soma(soma(c,lado,p[0]),e,p[1]),cruz(e,lado),p[2])))),36);
    add('paraf_abracadeira','zinco',J(parafuso(soma(soma(c,lado,28),cruz(e,lado),6.5),cruz(e,lado),5,5),cil(soma(soma(c,lado,28),cruz(e,lado),-14),soma(soma(c,lado,28),cruz(e,lado),8),3,12)),36)}
  /* protetor da curva: topo inclinado, vinco comprido e ponta que fecha no tubo */
  {const F=[[[481.5,377,131],[500,375.2,131],[530,374.8,131],[553,376,131],[567,380.3,130],[582,388.6,127],[603,398.4,123]],[[480,381,142],[500,380,143],[530,380,143],[549,384,143],[561,390,142],[578,396.6,136],[603.3,401,125]],[[478,392.5,149],[500,393.6,151],[530,393,151],[550,395.4,150],[564,399.6,147],[581,402.6,138],[603.4,404,125]],[[476.6,401,142],[500,400.4,144],[530,399.6,144],[553,401,143],[570,404.4,139],[586,406.6,131],[603.3,406.6,122]]];
    add('protetor_curva','plastico_preto',faixas(F,()=>0,{vincos:[[1,1.8],[2,.9]],cantos:{'0,0':1.6,'3,0':1.6,'0,6':1.4,'3,6':1.4,'1,0':1},aba:14}),32);
    const w=p3(570,393,143.6);add('paraf_curva','zinco',J(allen(w,Zd,6.5),anel([w[0],w[1],w[2]-1.5],Zd,6,11,-1,1,.4,30)))}
  return out;
}
/* Peças do escapamento comum que saem para dar lugar a estas */
export const TROCA_ESC=/^r_(escape|ponteira|boca_escape|rebites|protetor_escape|paraf_protetor|protetor_curva|paraf_curva|escape_curva)$/;
