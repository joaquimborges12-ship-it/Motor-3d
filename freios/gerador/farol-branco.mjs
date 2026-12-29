// Farol das motos brancas: lente, moldura com vinco em volta e carcaça fechada atrás. Só a forma.
import {Malha,contorno,painel,grade,tubo} from '../../carenagens/gerador/geo.mjs';
/* meia: contorno de meia lente [z,y,canto?] do meio de cima ao meio de baixo. X(z,y): frente da lente. fundo(y): até onde a carcaça vai sem tocar na bengala. */
export function farolBranco({meia,X,fundo,estreita=.96,vinco=()=>0,linhas=[]}){
  const n=meia.length,volta=[...meia,...meia.slice(1,n-1).reverse().map(([z,y,c])=>c?[-z,y,c]:[-z,y])],
    lente=painel({borda:volta.map(([z,y,c])=>c?[-z,y,c]:[-z,y]),P:(u,v)=>[X(-u,v)+vinco(-u,v),v,-u],fora:[1,0,0],h:6,dobra:3,mm:1.4,aba:14,linhas:linhas.flatMap(([l,w])=>[[l,w],[l.map(([a,b])=>[-a,b]),w]])});
  const C=contorno(volta,5),N=C.length,area=C.reduce((s,p,i)=>{const q=C[(i+1)%N];return s+p[0]*q[1]-q[0]*p[1]},0),g=Math.sign(area);
  const off=C.map((p,i)=>{const a=C[(i-3+N)%N],b=C[(i+3)%N],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [g*(b[1]-a[1])/L,-g*(b[0]-a[0])/L]});
  const perfil=[[2.5,-15],[2.5,-1],[3.5,.6],[8,.6],[10,-1.5],[10.5,-7],[10.5,-24]],nb=6,K=perfil.length;
  const moldura=grade((s,t)=>{const i=Math.round(t*N)%N,k=Math.round(s*(K-1+nb)),[z,y]=C[i],[a,b]=off[i],x0=X(z,y);
    if(k<K){const [d,h]=perfil[k];return [x0+h,y+b*d,z+a*d]}
    const f=(k-K+1)/nb,Y=y+b*10.5,xi=x0-24;return [xi+(Math.min(xi-2,fundo(Y))-xi)*f,Y,(z+a*10.5)*(1-(1-estreita)*f)]},K-1+nb,N,{tampa:true});
  if(g<0)moldura.t=moldura.t.map(([a,b,c])=>[a,c,b]);
  return {lente,moldura};
}
/* A haste do espelho da CG 160 acaba antes da capa: este pedaço liga as duas. */
export const ligaEspelho=()=>{const m=tubo([[838,1234,319],[834,1240,328],[842,1245,338],[856,1249,352]],6.2,{lados:12,passo:4});return new Malha().junta(m).junta(m,true)};
