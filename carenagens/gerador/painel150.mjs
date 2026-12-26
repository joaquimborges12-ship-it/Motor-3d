// Painéis das Bros 150, medidos nas peças soltas (fotos-reais/bros150-2009/pecas/painel-1 e 2, bros150-2003/pecas/painel-1 e 5) e postos no lugar pelas fotos de cima.
// 2009 a 2014: velocímetro redondo com aro prata e, colada nele, a janela em cunha do combustível e das luzes.
// 2003 a 2005: mostrador quadrado com a régua de luzes. 2006 a 2008: mostrador redondo com a régua em ponta.
import {tubo,torno,placa,grade,chapa,contorno,circulo,curva,mix,lim,Malha,cil,caixa} from './geo.mjs';
const J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},G=Math.PI/180;
/* plano do painel: z para a direita de quem pilota, b para cima, h para fora */
const plano=([x,y],graus)=>{const u=[Math.cos(graus*G),Math.sin(graus*G)],n=[-u[1],u[0]];return {P:(z,b,h=0)=>[x+u[0]*b+n[0]*h,y+u[1]*b+n[1]*h,z],N:[...n,0]}};
/* chapa lisa com o desenho: a textura usa os mesmos milímetros do plano */
/* em anéis: com pontos só na beira, que fica na sombra do aro, a sombra calculada escurecia o mostrador inteiro */
const fundo=(P,borda,h,[z0,b0]=[0,0])=>{const m=new Malha(),n=borda.length,c=borda.reduce((s,p)=>[s[0]+p[0]/n,s[1]+p[1]/n],[0,0]),uv=(z,b)=>[z-z0,b0-b],A=[.3,.6,.8,.9,.96,1],k=m.ponto(P(...c,h),uv(...c));
  for(const a of A)borda.forEach(p=>{const q=[mix(c[0],p[0],a),mix(c[1],p[1],a)];m.ponto(P(...q,h),uv(...q))});
  const s=borda.reduce((s,p,i)=>{const q=borda[(i+1)%n];return s+p[0]*q[1]-q[0]*p[1]},0)>0,tri=(a,b,d)=>m.t.push(s?[a,b,d]:[a,d,b]);
  for(let i=0;i<n;i++){const e=(i+1)%n;tri(k,k+1+i,k+1+e);for(let r=1;r<A.length;r++){const a=k+1+(r-1)*n,b=a+n;tri(a+i,b+i,b+e);tri(a+i,b+e,a+e)}}return m};
const canto=(l,passo=3)=>contorno(l,passo);
/* corpo: frente com os furos, quina arredondada e a caixa para trás */
function caixaPainel(poe,suf,P,fora,furos,alt=36){
  poe('painel'+suf,'preto',J(chapa(fora,furos,-7,0).move(q=>P(...q)),placa(fora,-11,-7.5,{passo:7,ch:4}).move(q=>P(...q)),placa(fora.map(p=>[p[0]*.72-6,p[1]*.6-8]),-alt,-10,{passo:7,ch:4}).move(q=>P(...q))),34);
}
function ponteiro(poe,suf,{P,N},[z,b],ang,r,h,cor='vermelho'){
  const d=[Math.cos(ang*G),Math.sin(ang*G)];
  poe('ponteiro'+suf,cor,tubo([-r*.25,r].map(k=>P(z+d[0]*k,b+d[1]*k,h)),q=>mix(1.5,.8,q),{lados:8}),40);
  poe('ponteiro_cubo'+suf,'preto',torno(P(z,b,h-2.4),N,[[5.6,0],[5.6,3],[4.6,4],[0,4]],28),34);
}
/* botão de zerar o parcial, do lado esquerdo */
const botao=(poe,suf,P,[z,b])=>poe('painel_botao'+suf,'preto_fosco',J(cil(P(z+8,b,-14),P(z-6,b,-14),3,16),cil(P(z-4,b,-14),P(z-14,b,-14),5.6,14)),30);

export function painel2009(poe,{centro,graus=57}){
  const pl=plano(centro,graus),{P,N}=pl,D=[-42,0],R=41.5;
  const fora=canto([...Array.from({length:17},(_,i)=>{const g=(118+i*200/16)*G;return [D[0]+46*Math.cos(g),D[1]+46*Math.sin(g)]}),[-4,-23],[6,-14],[22,-6],[52,-4],[74,-1,1],[86,24,1],[83,29],[42,49],[14,57],[-10,56],[-34,51]],3);
  const jan=canto([[-3,43],[4,46],[16,42],[74,23,1],[69,2,1],[22,0],[14,4],[11,20],[4,34]],2.5),dial=circulo(...D,R-3,64);
  caixaPainel(poe,'',P,fora,[dial,jan]);
  /* beira levantada em volta da janela */
  poe('painel_moldura','preto',tubo([...jan,jan[0]].map(p=>P(...p,-.4)),1.6,{lados:8,passo:4}),50);
  poe('mostrador','preto',J(fundo(P,circulo(...D,R-1,64),-2.4),fundo(P,jan,-2.6)),30);
  const o=P(...D,0);poe('aro_painel','prata',J(torno(o,N,[[36,-6],[36,1.6],[36.8,3.2],[38.6,4],[41,3.4],[42.4,1.4],[42.6,-3]],96),
    ...Array.from({length:8},(_,i)=>{const a=(i*45+12)*G;return grade((s,t)=>{const g=a+(s-.5)*.2,l=[[41,3.7],[44.6,2.6],[45.2,.6],[45.2,-3]][Math.round(t*3)];return P(D[0]+l[0]*Math.cos(g),D[1]+l[0]*Math.sin(g),l[1])},6,3)})),40);
  ponteiro(poe,'',pl,D,247,30,.6);
  poe('ponteiro_combustivel','vermelho',tubo([[9,22],[23,11.5]].map(p=>P(...p,-1.2)),.9,{lados:8}),40);
  botao(poe,'',P,[-88,-8]);
}
/* sufixo _es: 2003 a 2005; _ex: 2006 a 2008 */
export function painel2003(poe,{centro,graus=57}){
    { const s='_es',pl=plano([centro[0]-14,centro[1]+3],graus),{P,N}=pl,fora=canto([[-80,22],[-70,33],[70,33],[82,22],[83,1],[78,-4],[18,-4],[8,-8],[2,-15],[0,-30],[-5,-36],[-77,-36],[-82,-31]],3),v=canto([[-76,18],[-73,21],[-5,21],[-2,18],[-2,-28],[-6,-32],[-73,-32],[-76,-29]],2.5),l=canto([[6,20],[8,22],[78,22],[80,20],[80,2],[78,0],[8,0],[6,2]],2.5);
    caixaPainel(poe,s,P,fora,[v,l],58);poe('mostrador'+s,'preto',J(fundo(P,v,-2),fundo(P,l,-1)),30);poe('painel_moldura'+s,'preto_brilho',J(...[v,l].map(k=>tubo([...k,k[0]].map(p=>P(...p,0)),1.4,{lados:8,passo:3}))),50);
    ponteiro(poe,s,pl,[-39,-3],215,22,.8);botao(poe,s,P,[-83,-18]) }
  { const s='_ex',pl=plano([centro[0]-16,centro[1]-4],graus),{P,N}=pl,D=[-40,-2],fora=canto([...Array.from({length:19},(_,i)=>{const g=(75+i*245/18)*G;return [D[0]+43*Math.cos(g),43*Math.sin(g)+D[1]]}),[0,-11],[8,0],[18,6],[66,9],[76,18],[80,31,1],[77,35],[-10,39]],3),l=canto([[2,34],[73,31,1],[63,15],[52,12],[14,12],[6,18]],2.5);
    caixaPainel(poe,s,P,fora,[circulo(...D,36,64)],44);poe('mostrador'+s,'preto',J(fundo(P,circulo(...D,36.6,64),-2),fundo(P,l,.5)),30);
    poe('aro_painel'+s,'preto_brilho',torno(P(...D,0),N,[[35.4,-5],[35.4,1.4],[36.6,3.4],[39.4,4],[42,3],[43.4,0],[43.4,-4]],96),40);
    ponteiro(poe,s,pl,D,214,27,.8);botao(poe,s,P,[-83,-6]) }
}
/* Bandeja preta que fecha o vão entre a beira de dentro da carenagem e a caixa do painel.
   beira: pontos da borda de cima da carenagem do meio para a direita [x y z] */
export function bandeja(beira,{centro,graus=57,fundo=-26,quadrado}){
  const {P}=plano(centro,graus),Z=beira.map(p=>p[2]),fx=curva(Z.map((z,i)=>[z,beira[i][0]])),fy=curva(Z.map((z,i)=>[z,beira[i][1]])),zm=Z.at(-1);
  return grade((s,t)=>{const a=mix(-1,1,s),z=Math.abs(a)*zm,sg=Math.sign(a),meio=Math.max(0,1-z/40),r=quadrado?[fx(z)-5,fy(z)-7,z*.965*sg]:[fx(z)-2-6*meio,fy(z)-3-3*meio,z*.975*sg],q=P(mix(0,82,Math.abs(a))*sg,mix(30,-32,Math.abs(a)**2.2),fundo);if(!quadrado&&t<.04)return [r[0]+11-8*meio,r[1]-15,r[2]];return t<.12?r:[0,1,2].map(e=>mix(r[e],q[e],(t-.12)/.88)-(e===1?26*Math.sin(Math.PI*(t-.12)/.88):0))},44,quadrado?12:26);
}
/* Costas pretas do farol: fecham a vista do para-lama por baixo do painel */
export const fundoFarol=(x=1064,k=1)=>placa(contorno([[-96,1040],[-90,1066],[90,1066],[96,1040],...(k<1?[[84,975],[-84,975]]:[[93,945],[-93,945]])],6),-2,2,{passo:12,ch:1}).move(([z,y,h])=>[x+(1066-y)*.1+h,y,z*k]);
/* Chão preto entre a mesa e as costas do farol: sem ele o para-lama aparece por baixo do painel para quem olha de cima */
export const chaoFarol=()=>placa(contorno([[-94,996],[-92,1072],[92,1072],[94,996]],6),-1.5,1.5,{passo:12,ch:.8}).move(([z,x,h])=>[x,1012-(x-996)*.35+h,z]);
/* Chave: espelho prateado de seis lados na mesa de cima, à direita do meio, entre o painel e o guidão */
export function chave150(poe,[x,y,z0],graus=34){
  const pl=plano([x,y],graus),P=(z,b,h)=>pl.P(z+z0,b,h),N=pl.N,b=canto([[-33,-4,1],[-24,17,1],[12,20,1],[33,8,1],[31,-10,1],[12,-19,1],[-22,-19,1]],3);
  poe('chave_corpo','preto',J(placa(b.map(p=>[p[0]*1.07,p[1]*1.1]),-34,-3,{passo:6,ch:3}).move(q=>P(...q)),cil(P(0,0,-60),P(0,0,-30),17,28)),34);
  poe('chave_espelho','prata',placa(b,-4,1.5,{passo:6,ch:1.6}).move(q=>P(...q)),32);
  poe('chave_miolo','zinco',torno(P(14,-1,1),N,[[8.6,0],[8.6,1.6],[7.6,2.4],[0,2.4]],32),32);poe('chave_corte','furo',placa([[-.9,-4.6],[.9,-4.6],[.9,4.6],[-.9,4.6]],3.2,3.7,{passo:9,ch:.05}).move(q=>P(14+q[0],q[1]-1,q[2])),30);
  poe('chave','preto',placa(canto([[-22,-3],[-20,4],[-10,6],[0,4],[3,0],[0,-5],[-10,-7],[-20,-7]],2),1,9,{passo:4,ch:2}).move(q=>P(...q)),34);
}
