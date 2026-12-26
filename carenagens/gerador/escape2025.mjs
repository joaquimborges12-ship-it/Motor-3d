// Escapamento da Bros 160 de 2025 e 2026: silencioso mais em pé, tampa preta facetada na ponta, protetor em placa com degrau e três rasgos, protetor da curva com três janelas. Medidas em mm.
import {painel,tubo,cil,torno,placa,grade,contorno,allen,parafuso,Malha,mix,lim,suave,soma,sub,uni,cruz,norma} from './geo.mjs';
import {casco} from './casco.mjs';
import {J,anel,escape160,varre} from './escape160.mjs';
const Zd=[0,0,1],L=s=>s.split(',').map(f=>f.trim().split(' ')),K=(s,f)=>[s.split(' '),f];
const pts=s=>Object.fromEntries(s.trim().split(/\s*;\s*/).filter(Boolean).map(x=>{const [n,...q]=x.split(/[\s,]+/);return [n,q.map(Number)]}));
export function escape2025(p3){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]);
  /* o tubo da frente, as porcas, a junta e a braçadeira são os mesmos da 2015 */
  for(const p of escape160(p3))if(/^r_(escape_curva|junta_escape|porcas_escape|vedante_escape|abracadeira|paraf_abracadeira)$/.test(p[0]))out.push(p);
  /* eixo do silencioso: e = para a frente e para baixo, n = para cima, z = para fora */
  const o=[-140,806,118],e=uni([.815,-.58,.035]),n=uni([.58,.815,0]),z=cruz(e,n)[2]>0?cruz(e,n):cruz(n,e),P=(t,a,b)=>soma(soma(soma(o,e,t),n,a),z,b),EE=(t,g,r)=>P(t,r*Math.sin(g),r*Math.cos(g));
  const R=47.5;
  add('escape','preto',varre([...[62,120,220,300,336].map(t=>[...P(t,0,0),R]),[...P(356,-1,0),R-5],[...P(385,-3,1),32],[...P(404,-4,1),21],[268,566,121,19.5],[308,551,116,19.5],p3(347,387,113).concat(19.5),p3(360,390,110).concat(19.5)],{lados:64}),40);
  {const cord=(a,d,r,w=2.4)=>torno(a,d,Array.from({length:7},(_,i)=>[r-.6+2*Math.sin(i/6*Math.PI),mix(-w,w,i/6)]),64),m=J(cord(P(338,0,0),e,R-.4),cord(P(404,-4,1),e,21,2));
    m.junta(J(...[1,-1].map(q=>placa([[-24,R-3,1],[24,R-3,1],[9,72],[-9,72]],q*10-1.5,q*10+1.5,{ch:.5}).move(p=>P(210+p[0],p[1],-38+p[2])))));add('escape_solda','preto',m,40);
    const c=P(210,62,-38);add('coxim_escape','borracha',J(anel(c,Zd,6,13,-9,9,1.6,32),anel(c,Zd,6,9.5,-13,13,1,32)));
    add('paraf_escape','zinco',J(parafuso([c[0],c[1],c[2]+13.5],Zd,5.5,6),cil([c[0],c[1],c[2]-22],[c[0],c[1],c[2]+14],4,14)),36)}
  /* ---------- Tampa da ponta, já na posição final: face de trás estreita e alta com a boca, lados que abrem até um friso e a aba que encosta no protetor ---------- */
  {const v=pts(`a0 -138,861,118;a1 -138,861,140;a2 -140,846,159;a3 -145,800,160;a4 -140,751,140;a5 -138,745,116;a6 -146,780,98;a7 -143,830,98;
      b0 -57,858,135;b1 -57,856,172;b2 -73,824,200;b3 -112,768,211;b4 -125,739,190;b5 -118,730,140;b6 -100,770,112;b7 -70,830,112;
      c0 -5,836,140;c1 -5,831,176;c2 -47,807,203;c3 -89,752,215;c4 -104,728,194;c5 -98,723,142;c6 -70,765,112;c7 -30,815,112;
      d0 -137,843,122;d1 -137,843,134;d2 -139,832,145;d3 -142,790,145;d4 -141,767,134;d5 -141,767,122;d6 -143,785,111;d7 -141,830,111;
      e0 -116,830,122;e1 -116,830,134;e2 -118,820,144;e3 -121,780,144;e4 -119,757,133;e5 -119,757,122;e6 -121,775,112;e7 -119,819,112`),f=[];
    for(let k=0;k<8;k++)for(const [a,b] of ['ed','da','ab','bc'])f.push([a+k,a+(k+1)%8,b+(k+1)%8,b+k]);
    const volta=q=>Array.from({length:9},(_,k)=>q+k%8);
    add('ponteira','plastico_preto',casco({pontos:v,faces:f,vincos:[[volta('a'),2.6],[volta('b'),3],[volta('d'),2.4],...['1','2','3','4'].map(k=>[['a'+k,'b'+k,'c'+k],2.4])],cantos:{a1:1,a2:1.4,b2:1.6,b3:1.4,b1:1.2,c2:1.6},nivel:4,aba:5,fio:.6,fora:p=>sub(p,[-70,795,155])}),30);
    const c=[-141,822,128];add('boca_escape','preto',anel(c,e,10.4,12.6,-2,50,.7,40),36);add('fundo_boca','furo',torno([-112,800,128],e,[[34,6],[0,6]],24));
    const pf=(c,d)=>allen(c,uni(d),5.2);add('paraf_ponteira','zinco',J(pf([-86,851,158],[-.1,.95,.35]),pf([-138,755,150],[-.8,-.3,.6])));
    const li=(r,...l)=>tubo(l,r,{lados:8});add('rasgo_ponteira','furo',J(li(1.6,[-121,828,176],[-107,822,187],[-93,816,194]),li(2.6,[-93,816,194],[-106,793,201],[-119,771,202]),li(1.6,[-142,801,163],[-130,785,186],[-119,771,202])));
  }
  /* ---------- Protetor: colunas ao longo do silencioso; a parte de trás é uma placa e a da frente fica mais alta, com o degrau no meio ---------- */
  const C=[ /* cada coluna: beirada de cima, dobra, meio, beirada de baixo */
    [[-6,832,98],[-62,815,160],[-82,776,170],[-103,734,161]],[[38,816,94],[10,765,176],[-12,722,180],[-40,693,166]],[[66,802,92],[80,714,186],[60,668,188],[18,656,170]],[[80,791,92],[145,679,192],[121,635,190],[70,633,175]]],
    F=[[[78,791,87],[144,681,186],[120,637,185],[68,635,169]],[[98,784,93],[158,667,196],[136,626,196],[79,618,178]],[[103,780,91],[163,661,191],[142,619,191],[83,612,174]],[[112,773,92],[170,651,190],[152,604,188],[90,602,171]],[[206,704,104],[210,630,192],[180,586,192],[146,562,175]],[[272,622,124],[254,592,186],[232,566,184],[204,545,168]],[[284,578,152],[279,567,158],[266,551,158],[248,539,150]]];
  const chapa=(cols,vi,cantos)=>{const v={},f=[];cols.forEach((l,i)=>l.forEach((q,j)=>v['p'+i+j]=q));for(let i=0;i<cols.length-1;i++)for(let j=0;j<3;j++)f.push(['p'+i+j,'p'+(i+1)+j,'p'+(i+1)+(j+1),'p'+i+(j+1)]);
    return casco({pontos:v,faces:f,vincos:[[cols.map((_,i)=>'p'+i+1),2.4],...vi],cantos,nivel:4,aba:9,fio:.8,fora:()=>[.1,.2,1]})};
  add('protetor_escape','plastico_preto',J(chapa(C,[],{p00:2.5,p01:2.5,p02:1.4,p03:2.5,p31:3,p32:2.6,p33:2.4,p30:2}),chapa(F,[[['p10','p11','p12','p13'],3],[['p20','p21','p22','p23'],2]],{p01:3,p02:3,p03:2.5,p00:2,p11:2.6,p12:2.6,p21:1.5,p22:1.5,p60:1.5,p63:1.5})),30);
  /* três rasgos em V na dobra, o comprido perto do degrau e o curto junto do parafuso */
  const na=(cols,i,j,k=1.2)=>{const a=Math.min(cols.length-2,Math.floor(i)),b=Math.min(2,Math.floor(j)),q=(x,y)=>cols[x][y],s=i-a,t=j-b,p=[0,1,2].map(c=>mix(mix(q(a,b)[c],q(a+1,b)[c],s),mix(q(a,b+1)[c],q(a+1,b+1)[c],s),t));const du=sub(q(a+1,b),q(a,b)),dv=sub(q(a,b+1),q(a,b)),nn=uni(cruz(du,dv));return soma(p,nn[2]<0?nn.map(x=>-x):nn,k)};
  const fita=(cols,l,w,k)=>grade((s,t)=>{const x=s*(l.length-1),a=Math.min(l.length-2,Math.floor(x+1e-9)),u=x-a,i=mix(l[a][0],l[a+1][0],u)+(t-.5)*w*Math.min(1,.15+4*s*(1-s)*2),j=mix(l[a][1],l[a+1][1],u);return na(cols,i,j,k)},(l.length-1)*10,4);
  /* os três rasgos: um braço deitado em cima da dobra e outro que desce pelo lado, com cantos vivos */
  const noLado=(x,y)=>{let i=1,j=1;for(let k=0;k<14;k++){const p=na(C,lim(i,0,2.99),lim(j,0,2.99),0),a=na(C,lim(i+.05,0,2.99),j,0),b=na(C,i,lim(j+.05,0,2.99),0),A=(a[0]-p[0])/.05,B=(b[0]-p[0])/.05,D=(a[1]-p[1])/.05,E=(b[1]-p[1])/.05,q=A*E-B*D||1,ex=x-p[0],ey=y-p[1];i=lim(i+(ex*E-ey*B)/q,0,2.9);j=lim(j+(ey*A-ex*D)/q,0,2.9)}return na(C,i,j,3)};
  const ra=new Malha();for(let k=0;k<3;k++)ra.junta(painel({borda:[[-53,801,1],[-13,802,1],[0,792,1],[-31,791],[-49,768,1],[-64,778,1]].map(([x,y,q])=>[x+20*k,-y+14*k,q]),P:(u,v)=>noLado(u,-v),h:4,dobra:.6,mm:1,aba:3}));
  ra.junta(fita(F,[[.5,.35],[.5,.62],[.5,.88]],.42,.8)).junta(fita(F,[[3.62,1.12],[3.85,1.5],[3.98,1.9]],.13,2)).junta(fita(C,[[.05,.06],[.05,1],[.05,2],[.05,2.95]],.08,1.5));add('rasgos_protetor','furo',ra);
  {const w=[231,586,188];add('paraf_protetor','zinco',J(allen(w,Zd,7)));add('poco_protetor','furo',anel([w[0],w[1],w[2]-1],Zd,8.6,13.6,-3,1,.6,36))}
  /* protetor de dentro, rente ao corpo, do lado do pneu */
  add('protetor_frente','preto',J(...[1.8,0].map(k=>grade((s,t)=>EE(mix(240,320,s),mix(-3.3,-2,t),R+4.5+k),20,26))),40);
  /* ---------- Protetor da curva: placa larga com três janelas em pé e o parafuso num poço ---------- */
  {const v=pts(`a0 578,561,132;a1 648,611,132;a2 756,623,132;a3 773,616,130;a4 818,576,124;b1 794,551,132;b2 724,556,135;b3 602,551,133;m0 600,565,146;m1 655,597,153;m2 757,610,154;m3 800,577,147;n1 655,566,153;n2 742,571,154`);
    add('protetor_curva','plastico_preto',casco({pontos:v,faces:L('a0 a1 m1 m0,a1 a2 m2 m1,a2 a3 a4 m3 m2,m1 m2 n2 n1,m0 m1 n1,m0 n1 b3 a0,n1 n2 b2 b3,m2 m3 n2,n2 m3 b1 b2,m3 a4 b1'),vincos:[K('m0 m1 m2 m3',2.2),K('n1 n2',1)],cantos:{a0:2,a1:1.6,a2:1.4,a4:2.2,b1:1.6,b3:1.5,m1:1.5,m2:1.5,m3:1},nivel:4,aba:12,fio:.8,fora:()=>[0,.1,1]}),32);
    const jan=new Malha();for(const x of [664,701,737])jan.junta(placa([[x-13,574,1],[x-5,569.5,1],[x+14,597,1],[x+11,601,1],[x+2,599,1]],150,155.2,{ch:.4,passo:6}));add('janelas_curva','furo',jan);
    const w=[776,588,151.5];add('paraf_curva','zinco',allen(w,Zd,6.8));add('poco_curva','furo',anel([w[0],w[1],w[2]-1],Zd,8.4,13,-3,1.2,.6,36))}
  /* visto de trás, o silencioso abre para fora: até 45 mm na boca */
  for(const p of out)if(!/curva|junta_escape|porcas|vedante|ponteira|boca/.test(p[0]))p[2]=p[2].move(([x,y,z])=>[x,y,z+45*lim((240-x)/380,0,1.05)*suave(330,200,x)]);
  return out;
}
