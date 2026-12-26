// Escapamento da Bros 160 de 2025 e 2026: silencioso mais em pé, tampa preta facetada na ponta, protetor em placa com degrau e três rasgos, protetor da curva com três janelas. Medidas em mm.
import {tubo,cil,torno,placa,grade,contorno,allen,parafuso,Malha,mix,lim,suave,soma,sub,uni,cruz,norma} from './geo.mjs';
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
  /* ---------- Tampa da ponta: anéis de oito lados, da boca até a emenda com o protetor ---------- */
  {const oito=(t,al,la,ca,cl,inc=0,dy=0,dz=0)=>[[al,cl],[al,-cl],[ca,-la],[-ca,-la],[-al,-cl],[-al,cl],[-ca,la],[ca,la]].map(([a,b])=>P(t-a*inc,a+dy,b+dz));
    const aneis=[oito(9,24,15,14,8,.3,3),oito(-1,26,17,15,9,.3,3),oito(-1,41,29,22,16,.3),oito(5,50,38,29,22,.3),oito(46,58,56,32,27,.1),oito(84,54,55,32,28,0)],v={},f=[],vn=[];
    aneis.forEach((l,i)=>l.forEach((q,j)=>v['a'+i+j]=q));for(let i=0;i<aneis.length-1;i++)for(let j=0;j<8;j++)f.push(['a'+i+j,'a'+i+(j+1)%8,'a'+(i+1)+(j+1)%8,'a'+(i+1)+j]);
    for(const i of [2,4])vn.push([Array.from({length:9},(_,j)=>'a'+i+j%8),i===2?1.4:1.8]);for(let j=0;j<8;j++)vn.push([['a2'+j,'a3'+j,'a4'+j,'a5'+j],1.5]);
    const c0=P(40,0,0),m=casco({pontos:v,faces:f,vincos:vn,nivel:3,aba:5,fio:.6,fora:p=>{const d=sub(p,c0);return d}});
    add('ponteira','plastico_preto',m,30);
    /* boca: tubo de saída pequeno, no alto do rasgo, e o fundo escuro */
    add('boca_escape','preto',J(anel(P(0,8,0),e,10.4,12.6,4,60,.7,40)),36);
    add('fundo_boca','furo',torno(P(0,3,0),e,[[40,30],[0,30]],24));
    /* dois parafusos em poço e o rasgo em V do lado de fora */
    const pf=(t,a,b)=>{const c=P(t,a,b),d=uni(sub(c,P(t+26,0,0)));return J(allen(soma(c,d,-1),d,5.2))};
    add('paraf_ponteira','zinco',J(pf(30,49,22),pf(28,-49,18)));
    const li=l=>tubo(l.map(q=>P(...q)),1.5,{lados:8});
    add('rasgo_ponteira','furo',J(li([[22,20,46],[56,28,54.6],[60,20,55],[62,-14,54.8]]),li([[24,-4,47.6],[62,-14,54.8]])));
  }
  /* ---------- Protetor: colunas ao longo do silencioso; a parte de trás é uma placa e a da frente fica mais alta, com o degrau no meio ---------- */
  const C=[ /* cada coluna: beirada de cima, dobra, meio, beirada de baixo */
    [[-26,850,128],[-50,820,156],[-78,776,170],[-103,734,161]],[[32,822,134],[14,795,167],[-20,745,177],[-52,697,167]],[[92,782,142],[78,752,173],[46,700,182],[12,651,170]],[[150,722,150],[134,694,180],[104,652,184],[66,617,171]]],
    F=[[[158,722,156],[143,690,187],[111,646,191],[70,611,177]],[[176,710,160],[163,676,195],[126,628,197],[84,599,181]],[[222,652,166],[208,636,196],[178,592,194],[146,562,176]],[[262,606,164],[254,592,186],[232,566,184],[204,545,168]],[[284,578,152],[279,567,158],[266,551,158],[248,539,150]]];
  const chapa=(cols,vi,cantos)=>{const v={},f=[];cols.forEach((l,i)=>l.forEach((q,j)=>v['p'+i+j]=q));for(let i=0;i<cols.length-1;i++)for(let j=0;j<3;j++)f.push(['p'+i+j,'p'+(i+1)+j,'p'+(i+1)+(j+1),'p'+i+(j+1)]);
    return casco({pontos:v,faces:f,vincos:[[cols.map((_,i)=>'p'+i+1),2.4],...vi],cantos,nivel:4,aba:9,fio:.8,fora:()=>[.1,.2,1]})};
  add('protetor_escape','plastico_preto',J(chapa(C,[],{p00:2.5,p01:2.5,p02:1.4,p03:2.5,p31:2.4,p32:2,p33:2,p30:2}),chapa(F,[[['p10','p11','p12','p13'],2]],{p01:2.6,p02:2.2,p03:2.5,p00:2,p11:2,p12:1.6,p40:1.5,p43:1.5})),30);
  /* três rasgos em V na dobra, o comprido perto do degrau e o curto junto do parafuso */
  const na=(cols,i,j,k=1.2)=>{const a=Math.min(cols.length-2,Math.floor(i)),b=Math.min(2,Math.floor(j)),q=(x,y)=>cols[x][y],s=i-a,t=j-b,p=[0,1,2].map(c=>mix(mix(q(a,b)[c],q(a+1,b)[c],s),mix(q(a,b+1)[c],q(a+1,b+1)[c],s),t));const du=sub(q(a+1,b),q(a,b)),dv=sub(q(a,b+1),q(a,b)),nn=uni(cruz(du,dv));return soma(p,nn[2]<0?nn.map(x=>-x):nn,k)};
  const fita=(cols,l,w,k)=>grade((s,t)=>{const x=s*(l.length-1),a=Math.min(l.length-2,Math.floor(x+1e-9)),u=x-a,i=mix(l[a][0],l[a+1][0],u)+(t-.5)*w*Math.min(1,.15+4*s*(1-s)*2),j=mix(l[a][1],l[a+1][1],u);return na(cols,i,j,k)},(l.length-1)*10,4);
  const ra=new Malha();for(let k=0;k<3;k++){const b=.24+k*.34;ra.junta(fita(C,[[b+.5,.5],[b+.16,1],[b-.04,1.6]],.21,1.6))}
  ra.junta(fita(F,[[.32,.42],[.5,.62],[.95,.86]],.07,1.4)).junta(fita(F,[[2.32,1.05],[2.44,1.9]],.12,1.4));add('rasgos_protetor','furo',ra);
  {const w=[231,586,188];add('paraf_protetor','zinco',J(allen(w,Zd,7)));add('poco_protetor','furo',anel([w[0],w[1],w[2]-1],Zd,8.6,13.6,-3,1,.6,36))}
  /* protetor de dentro, rente ao corpo, do lado do pneu */
  add('protetor_frente','preto',J(...[1.8,0].map(k=>grade((s,t)=>EE(mix(240,320,s),mix(-3.3,-2,t),R+4.5+k),20,26))),40);
  /* ---------- Protetor da curva: placa larga com três janelas em pé e o parafuso num poço ---------- */
  {const v=pts(`a0 578,561,132;a1 648,611,132;a2 756,623,132;a3 773,616,130;a4 818,576,124;b1 794,551,132;b2 724,556,135;b3 602,551,133;m0 600,565,146;m1 655,597,153;m2 757,610,154;m3 800,577,147;n1 655,566,153;n2 742,571,154`);
    add('protetor_curva','plastico_preto',casco({pontos:v,faces:L('a0 a1 m1 m0,a1 a2 m2 m1,a2 a3 a4 m3 m2,m1 m2 n2 n1,m0 m1 n1,m0 n1 b3 a0,n1 n2 b2 b3,m2 m3 n2,n2 m3 b1 b2,m3 a4 b1'),vincos:[K('m0 m1 m2 m3',2.2),K('n1 n2',1)],cantos:{a0:2,a1:1.6,a2:1.4,a4:2.2,b1:1.6,b3:1.5,m1:1.5,m2:1.5,m3:1},nivel:4,aba:12,fio:.8,fora:()=>[0,.1,1]}),32);
    const jan=new Malha();for(const x of [664,701,737])jan.junta(placa([[x-13,574,1],[x-5,569.5,1],[x+14,597,1],[x+11,601,1],[x+2,599,1]],150,155.2,{ch:.4,passo:6}));add('janelas_curva','furo',jan);
    const w=[776,588,151.5];add('paraf_curva','zinco',allen(w,Zd,6.8));add('poco_curva','furo',anel([w[0],w[1],w[2]-1],Zd,8.4,13,-3,1.2,.6,36))}
  /* visto de trás, o silencioso abre para fora: até 45 mm na boca */
  for(const p of out)if(!/curva|junta_escape|porcas|vedante/.test(p[0]))p[2]=p[2].move(([x,y,z])=>[x,y,z+45*lim((240-x)/380,0,1.05)*suave(330,200,x)]);
  return out;
}
