// Painel das Pop 100: capa numa peça só, mostrador quadrado de cantos redondos à esquerda, plaquinha no meio e chave à direita, e a aba em arco que encosta no visor.
// Contorno medido na capa solta (painel/04-capa-e-visor-frente-e-avesso-2015) e o mostrador em 01-mostrador-2013. A inclinação vem da foto de lado.
import {curva,tubo,torno,placa,grade,chapa,contorno,circulo,parafuso,mix,lim,Malha,cil} from './geo.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},R2=Math.SQRT1_2,O=[967,879],N=[-R2,R2,0];
/* z para a direita de quem pilota, b para cima no plano do painel, h para fora */
const P=(z,b,h=0)=>[O[0]+(b-h)*R2,O[1]+(b+h)*R2,z];
const FORA=contorno([[0,40,1],[88,41],[108,38],[114,26],[112,2],[106,-34],[98,-52],[82,-61],[60,-62],[45,-61,1],[33,-53,1],[-33,-53,1],[-45,-61,1],[-60,-62],[-82,-61],[-98,-52],[-106,-34],[-112,2],[-114,26],[-108,38],[-88,41]].reverse(),5).reverse();
const MZ=-41,MB=-2;/* meio do mostrador */
const janela=(w,a,r,k=0)=>{const l=[];for(const [x,y,g] of [[w-r,-a+r,-90],[w-r,a-r,0],[-w+r+k,a-r,90],[-w+r+k*1.6,-a+r,180]])for(let i=0;i<=8;i++){const t=(g+i*90/8)*Math.PI/180;l.push([MZ+x+r*Math.cos(t),MB+y+r*Math.sin(t)])}return l};
const area=l=>l.reduce((s,p,i)=>{const q=l[(i+1)%l.length];return s+p[0]*q[1]-q[0]*p[1]},0);
const encolhe=(l,d)=>{const n=l.length,s=Math.sign(area(l));return l.map((p,i)=>{const a=l[(i-1+n)%n],c=l[(i+1)%n],t=[c[0]-a[0],c[1]-a[1]],L=Math.hypot(...t)||1;return [p[0]-t[1]/L*d*s,p[1]+t[0]/L*d*s]})};
const volta=(b,perfil,f=P)=>{const n=b.length;return grade((s,t)=>{const [d,h]=perfil[Math.round(s*(perfil.length-1))],q=encolhe(b,d)[Math.round(t*n)%n];return f(q[0],q[1],h)},perfil.length-1,n)};
export function painel100(poe,{mat='preto_brilho'}={}){
  const V=janela(53,38,13,3),K=[78,13],cz=circulo(...K,18,40);
  /* frente da capa com os dois furos, quina redonda e a beira descendo até a lateral, mais funda embaixo */
  const frente=chapa(encolhe(FORA,5),[encolhe(V,-6),cz],-1,0).move(q=>P(...q)),n=FORA.length;
  const beira=grade((s,t)=>{const i=Math.round(t*n)%n,g=s*7;if(g<=4){const a=g/4*Math.PI/2,q=encolhe(FORA,5-5*Math.sin(a))[i];return P(q[0],q[1],-5+5*Math.cos(a))}const q=FORA[i],k=(g-4)/3,f=mix(30,50,lim((36-q[1])/80));return P(q[0]*(1-.03*k),q[1],-5-k*f)},7,n);
  poe('painel_moldura',mat,J(frente,beira),30);
  /* aro alto em volta do mostrador e fundo com o desenho */
  poe('painel_aro',mat,volta(V,[[-6.5,-.4],[-6,1.6],[-4.6,3],[-2.4,3.6],[-.6,3],[0,1.4],[0,-7]]),50);
  const L=encolhe(V,.4),m=new Malha(),k=m.ponto(P(MZ,MB,-5),[0,0]);L.forEach(p=>m.ponto(P(p[0],p[1],-5),[p[0]-MZ,MB-p[1]]));L.forEach((_,i)=>m.t.push([k,k+1+i,k+1+(i+1)%L.length]));poe('mostrador','preto',m,30);
  poe('mostrador_filete','prata',volta(encolhe(V,2.2),[[0,-4.6],[.3,-3.6],[1,-3.6],[1.3,-4.6]]),40);
  const c=[MZ+1.6,MB-13],g=187*Math.PI/180,d=[Math.cos(g),Math.sin(g)];
  poe('ponteiro','vermelho',tubo([-10,34].map(r=>P(c[0]+d[0]*r,c[1]+d[1]*r,-2.6)),q=>mix(1.5,.9,q),{lados:8}),40);
  poe('ponteiro_cubo','preto',torno(P(...c,-4.8),N,[[5,0],[5,2.6],[4,3.4],[0,3.4]],24),34);
  /* chave dentro do furo */
  const o=P(...K,-1);poe('chave_copo','preto',torno(o,N,[[18.4,-8],[18.4,1.6],[17.4,2.8],[15.6,2.8],[14.4,.6],[0,.6]],48),32);poe('chave_miolo','zinco',torno(o,N,[[12,0],[12,3],[11.2,3.8],[0,3.8]],40),32);
  poe('chave_corte','furo',placa([[-1.3,-6.5],[1.3,-6.5],[1.3,6.5],[-1.3,6.5]],2.7,3,{passo:9,ch:.05}).move(q=>P(K[0]+q[0],K[1]+q[1],q[2])),30);
  poe('painel_plaquinha','aco_escuro',placa(contorno([[28,4,1],[49,4,1],[48.4,22,1],[28.6,22,1]],2),-.4,1.3,{passo:6,ch:.5}).move(q=>P(...q)),32);
  poe('painel_parafusos','preto',J(...[-62,62].map(z=>torno(P(z,-56,-1),N,[[5.5,0],[5.5,2.4],[4,3.4],[0,3.4]],20))),34);
  /* etiqueta de aviso colada na aba; o texto está em adesivos.js, em mm: u para a direita, v para baixo */
  const borda=[[106,38],[99,40],[88,41],[60,40.5],[30,40.2],[0,40]],vis=[[1001,938,99],[1002,951,90],[995,964,76],[990,975,60],[995,986,34],[998,990,0]];
  const suaviza=l=>{const c=[0,1,2].slice(0,l[0].length).map(e=>curva(l.map((p,i)=>[i/(l.length-1),p[e]])));return x=>c.map(k=>k(lim(x)))},cb=suaviza(borda),cv=suaviza(vis);
  const aba=(s,x,l,f=0)=>{const a=cb(x),A=P(a[0],a[1],-2.5),B=cv(x),y=Math.sin(Math.PI*s)*-5*x;return [mix(A[0],B[0],s)-f*.95,mix(A[1],B[1],s)+y+f*.3,l*mix(A[2],B[2],s)]};
  poe('painel_aba',mat,grade((s,t)=>aba(s,1-Math.abs(1-2*t),t<.5?-1:1),10,80),40);
  const et=grade((s,t)=>{const z=mix(-34,24,t);return aba(mix(.3,.52,s),1-Math.abs(z)/106,Math.sign(z)||1,.6)},4,30);et.uv=et.uv.map(([s,t])=>[t*58,(1-s)*14]);poe('painel_etiqueta','leitoso',et,40);
}
/* Fundo escuro embaixo do painel e em volta da coluna */
export function fechaVao100([w0,w1]=[58,110],k=4.5,fr=[100,66]){
  const A=t=>mix(-1,1,t);
  return J(grade((s,t)=>{const x=mix(862,1060,s),y=mix(766,800,s**1.4),w=mix(w0,w1,Math.min(1,s*k));return [x,y+14*Math.abs(A(t))**4,w*A(t)]},20,24),grade((s,t)=>[mix(1060,1040,s),mix(800,930,s),mix(fr[0],fr[1],s)*A(1-t)],10,20));
}
export function cabosGuidao100(){
  const l=[];for(const [s,n] of [[1,2],[-1,1]])for(let k=0;k<n;k++){const d=k*8.5;l.push(tubo([[818,978-d*.6,(218-d)*s],[852,962-d*.4,(176-d*.6)*s],[886+d*.3,926-d*.3,(126-d*.6)*s],[912+d*.3,880-d*.3,(84-d*.7)*s],[912+d*.3,842-d*.2,(56-d*.8)*s],[908,806,(36-d*.8)*s],[916,770,(24-d*.6)*s],[934,735,(18-d*.5)*s]],[4.4,3.6][k],{lados:12,passo:7}))}
  return J(...l);
}
