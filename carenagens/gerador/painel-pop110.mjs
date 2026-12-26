// Painel da Pop 110i visto de quem pilota: moldura preta, mostrador de ponteiro, chave, suportes do guidão, fechamento do vão e cabos.
// Medido em moto/08-painel-2025 (foto de cima) com o mostrador solto (pecas/2016-painel-1) dando a escala: 155 mm de ponta a ponta.
import {tubo,torno,placa,caixa,grade,contorno,parafuso,mix,lim,soma,Malha,cil} from './geo.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},R2=Math.SQRT1_2;
/* z para a direita, b para cima no plano do painel, h para fora, na direção de quem pilota */
const O=[950,889];
export const noPainel=(z,b,h=0)=>[O[0]+(b-h)*R2+5,O[1]+(b+h)*R2-6,z];
const LENTE=[[-76,3],[-56,35],[71,40.5],[77,36],[65,24],[52,19.5],[47,14],[25,-34],[-20,-39],[-65,-28]],DZ=-27;
const FORA=[[121,8],[119,30],[93,55],[62,53],[57,47],[-57,47],[-62,53],[-93,55],[-119,30],[-121,8],[-100,-38],[-54,-50],[-42,-57],[42,-57],[54,-50],[100,-38]];
const poli=(b,h,u=()=>[0,0])=>{const m=new Malha(),c=[0,1].map(e=>b.reduce((s,p)=>s+p[e],0)/b.length),k=m.ponto(noPainel(...c,h),u(...c));b.forEach(p=>m.ponto(noPainel(...p,h),u(...p)));b.forEach((_,i)=>m.t.push([k,k+1+i,k+1+(i+1)%b.length]));return m};
const dentroDe=(b,d)=>{const n=b.length;return b.map((p,i)=>{const a=b[(i-1+n)%n],c=b[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[c[0]-p[0],c[1]-p[1]],lu=Math.hypot(...u),lv=Math.hypot(...v),n1=[-u[1]/lu,u[0]/lu],n2=[-v[1]/lv,v[0]/lv],k=1+n1[0]*n2[0]+n1[1]*n2[1];return [p[0]+(n1[0]+n2[0])/k*d,p[1]+(n1[1]+n2[1])/k*d]})};
export function painel110(poe){
  const L=LENTE.map(([a,b])=>[a+DZ,b]).reverse(),chapa=(b,h0,h1,ch=2)=>placa(contorno(b,6),h0,h1,{passo:7,ch}).move(q=>noPainel(q[0],q[1],q[2]));
  /* moldura em dois andares, com a borda descendo em volta para fechar o vão com as laterais */
  const saia=grade((s,t)=>{const n=FORA.length,g=t*n,i=Math.floor(g)%n,f=g-Math.floor(g),p=FORA[i],q=FORA[(i+1)%n],k=1-.05*s;return noPainel(mix(p[0],q[0],f)*k,mix(p[1],q[1],f)*k,-2-26*s)},3,160);
  poe('painel_moldura','textura_cg',J(chapa(FORA,-6,0),chapa(dentroDe(FORA,10),-2,2.4,1.6),saia),32);
  /* aba de cima: sai da moldura e encosta por dentro do visor */
  const borda=[[121,8],[119,30],[93,55],[62,53],[57,47],[0,47]],vis=[[962,884,124],[981,906,125],[981,936,110],[1003,948,80],[1009,948,64],[1029,945,34],[1036,943.5,0]];
  const pega=(l,x)=>{const n=l.length-1,g=lim(x)*n,i=Math.min(n-1,Math.floor(g)),f=g-i;return l[i].map((v,e)=>mix(v,l[i+1][e],f))};
  poe('painel_aba_friso','preto_brilho',tubo([...vis.map(p=>[...p]),...vis.slice(0,-1).reverse().map(p=>[p[0],p[1],-p[2]])],2.2,{lados:12,passo:6}),50);
  poe('painel_aba','textura_cg',grade((s,t)=>{const l=t<.5?1:-1,x=1-Math.abs(1-2*t),a=pega(borda,x),A=noPainel(a[0]*.985,a[1]-3,-1.2),B=pega(vis,x),y=Math.sin(Math.PI*s)*-6*x;return [mix(A[0],B[0],s),mix(A[1],B[1],s)+y,l*mix(A[2],B[2],s)]},10,80),40);
  /* mostrador: fundo desenhado, moldura da lente e vidro */
  const inv=l=>l;
  poe('mostrador','preto',poli(L,2.9,(z,b)=>[z-DZ,-b]),30);
  const lin=dentroDe(L,1.2).map(p=>noPainel(p[0],p[1],3.4)),fin=dentroDe(L,3.4).map(p=>noPainel(p[0],p[1],3.2));
  const volta=(l,r)=>J(l.map((p,i)=>cil(p,l[(i+1)%l.length],r,10)));
  poe('mostrador_borda','preto_brilho',volta(lin,2.2),30);poe('mostrador_filete','prata',volta(fin,.55),30);
  /* ponteiro laranja e o cubo dele */
  const c=[-19+DZ,-11],g=184*Math.PI/180,d=[Math.cos(g),Math.sin(g)];
  poe('ponteiro','ambar',tubo([-9,37].map(r=>noPainel(c[0]+d[0]*r,c[1]+d[1]*r,5.2)),q=>mix(1.7,1,q),{lados:8}),40);
  poe('ponteiro_cubo','preto',torno(noPainel(...c,2.8),[-R2,R2,0],[[5.5,0],[5.5,3],[4.5,3.8],[0,3.8]],24),34);
  /* chave: copo preto, miolo de metal e o corte */
  const k=[78,3],n=[-R2,R2,0],o=noPainel(...k,2);
  poe('chave_copo','preto_brilho',torno(o,n,[[20,-2],[20,5],[18.6,6.6],[15.6,6.6],[14.5,4.4],[0,4.4]],48),32);
  poe('chave_miolo','zinco',torno(o,n,[[14.4,4],[14.4,5.6],[13,6.4],[11,6.4],[10.6,5]],40),32);
  poe('chave_corte','preto',J(torno(o,n,[[10.6,4],[10.6,6.4],[9.8,7.2],[0,7.2]],36),placa(contorno([[-2.6,-10],[2.6,-10],[3.2,0],[2.6,10],[-2.6,10],[-3.2,0]],2),9,16,{passo:6,ch:1}).move(q=>noPainel(k[0]+q[0],k[1]+q[1],q[2]))),30);
  /* plaquinha lisa no lugar do emblema e o texto em relevo */
  poe('painel_plaquinha','aco_escuro',placa(contorno([[31,-8.5,1],[52,-8.5,1],[50,8.5,1],[29,8.5,1]],2),2,3.6,{passo:6,ch:.6}).move(q=>noPainel(...q)),32);
  /* PGM-FI em relevo: só as letras, no mesmo preto da moldura */
  const LET={P:[[[0,0],[0,1],[.8,1],[1,.85],[1,.6],[.8,.45],[0,.45]]],G:[[[1,.82],[.8,1],[.2,1],[0,.8],[0,.2],[.2,0],[1,0],[1,.48],[.55,.48]]],M:[[[0,0],[0,1],[.5,.35],[1,1],[1,0]]],'-':[[[.1,.48],[.9,.48]]],F:[[[0,0],[0,1],[1,1]],[[0,.52],[.8,.52]]],I:[[[.4,0],[.4,1]]]};
  let u=54;const letras=[];for(const ch of 'PGM-FI'){const w=ch==='M'?7:ch==='I'?2:ch==='-'?4:5.6;for(const l of LET[ch])for(let i=0;i+1<l.length;i++)letras.push(cil(...[l[i],l[i+1]].map(([x,y])=>noPainel(u+x*w+y*2,23+y*7.6,2.5)),.75,6));u+=w+2.2}
  poe('painel_texto','preto_brilho',J(...letras),40);
}
/* Fundo escuro embaixo do painel e entre as laterais: por cima não se vê o farol nem o chão */
export function fechaVao(){
  const A=t=>mix(-1,1,t);
  return J(grade((s,t)=>{const x=mix(826,1075,s),y=mix(752,800,s**2),w=mix(74,92,Math.min(1,s*1.6));return [x,y+14*Math.abs(A(t))**4,w*A(t)]},20,24),
    grade((s,t)=>[mix(1075,1062,s),mix(800,905,s),mix(92,62,s)*A(1-t)],10,20));
}
/* Suportes do guidão: duas abraçadeiras com dois parafusos, na mesa que vem da coluna */
export function suporteGuidao(bar=[883,830]){
  const q=[.55,-.835];/* direção da coluna, para baixo */
  const P=(a,b,z)=>[bar[0]+a*.835+b*.55,bar[1]+a*.55-b*.835,z];
  const corpo=J(...[1,-1].map(s=>J(caixa([0,0,0],[46,24,24],5).move(p=>P(p[0],14+p[1],40*s+p[2])),caixa([0,0,0],[46,15,24],5).move(p=>P(p[0],-11+p[1],40*s+p[2])))),caixa([0,0,0],[52,13,112],4).move(p=>P(p[0],32+p[1],p[2])),torno(P(0,38,0),[q[0],q[1],0],[[24,0],[26,3],[26,60],[20,64]],32));
  const paraf=J(...[1,-1].flatMap(s=>[-17,17].map(a=>parafuso(P(a,-19,40*s),[-q[0],-q[1],0],6.5,6))));
  return {corpo,paraf};
}
/* Cabos: saem dos punhos, juntam na frente do guidão e entram por baixo do painel */
export function cabosGuidao(){
  const l=[];for(const [s,n] of [[1,3],[-1,2]])for(let k=0;k<n;k++){const d=k*8.5;l.push(tubo([[826,968-d*.4,(226-d)*s],[858,962-d*.3,(186-d*.6)*s],[886+d*.3,934-d*.3,(136-d*.6)*s],[902+d*.4,897-d*.3,(94-d*.7)*s],[906+d*.3,866-d*.2,(62-d*.8)*s],[901+d*.4,838,(38-d*.8)*s],[908,790,(24-d*.6)*s],[930,750,(18-d*.5)*s]],[4.4,3.6,3][k],{lados:12,passo:7}))}
  return J(...l);
}
