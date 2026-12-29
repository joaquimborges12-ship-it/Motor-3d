// Direção: caixa de direção (pistas e esferas), guarda-pós, porcas e coluna, com o tubo do quadro cortado. Serve para qualquer moto do site.
// Ordem das peças: Bros 160, manual 2025 página 3-23; Pop 100, manual página 12-32; Pop 110i, manual página 3-19.
// Medidas de dentro aproximadas, tiradas das ferramentas do manual (pista de fora 47 mm na Bros). h corre pelo eixo da coluna: 0 na boca de cima do tubo do quadro, negativo para baixo.
import {Malha,soma,cruz,sub,dot,mix,dentro} from '../../carenagens/gerador/geo.mjs';
import Delaunator from '../../carenagens/gerador/node_modules/delaunator/index.js';
import {TAU,J} from './comum.mjs';
const G=Math.PI/180;
/* c = {o: centro da boca de cima do tubo, cima, frente (vetores), L: comprimento do tubo, esferas:[n em cima, n embaixo], rp:[raio das fileiras], rb: raio da esfera,
   mesaCima:[h de baixo, h de cima] ou null, mesaBaixo: h da face de cima, fim: h onde a coluna acaba embaixo, po:[em cima?, embaixo?], batente: graus} */
export function direcao(c){
  const {o,cima,frente,L,rb=3.175}=c,lado=cruz(frente,cima).map((x,i)=>x)/* z da moto */,Z=lado[2]<0?lado.map(x=>-x):lado,P=(r,g,h)=>soma(soma(soma(o,frente,r*Math.cos(g)),Z,r*Math.sin(g)),cima,h);
  const out=[],add=(id,mat,m,a)=>{/* faces sempre viradas para fora */let v=0;for(const t of m.t){const [p,q,r]=t.map(i=>sub(m.v[i],o));v+=dot(p,cruz(q,r))}if(v<0)m.t=m.t.map(([x,y,z])=>[x,z,y]);out.push(['r_'+id,mat,m,a])};
  /* perfil fechado [r,h,(quem empurra: nr,nh)] girado de g0 a g1; torce(g,k) muda o ângulo e funda(g,k) afunda o ponto */
  function gira(pf,g0=0,g1=TAU,n=96,{funda,torce}={}){const m=new Malha(),cheio=g1-g0>TAU-1e-6,k=pf.length,N=cheio?n:n+1;
    for(let i=0;i<N;i++){const s=i/n;for(let j=0;j<k;j++){const [r,h,nr=0,nh=0]=pf[j],g=torce?torce(s,j,r):mix(g0,g1,s),f=nr||nh?(funda?.(g,j)||0):0;m.ponto(P(r+nr*f,g,h+nh*f))}}
    for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*k+j,b=i*k+(j+1)%k,c2=((i+1)%N)*k+(j+1)%k,d=((i+1)%N)*k+j;m.t.push([a,b,c2],[a,c2,d])}
    if(!cheio){const pts=pf.map(p=>[p[0],p[1]]),T=Delaunator.from(pts).triangles,area=pts.reduce((a,p,i)=>{const q=pts[(i+1)%k];return a+p[0]*q[1]-q[0]*p[1]},0);
      for(const [u,s] of [[0,1],[N-1,-1]]){const b=pf.map((_,j)=>m.ponto(m.v[u*k+j]));for(let i=0;i<T.length;i+=3){const t=[T[i],T[i+1],T[i+2]],w=[0,1].map(e=>t.reduce((x,y)=>x+pts[y][e],0)/3);if(!dentro(w,pts))continue;const sg=((pts[t[1]][0]-pts[t[0]][0])*(pts[t[2]][1]-pts[t[0]][1])-(pts[t[1]][1]-pts[t[0]][1])*(pts[t[2]][0]-pts[t[0]][0]))*s*area>0?1:-1;m.t.push(sg>0?[b[t[0]],b[t[2]],b[t[1]]]:[b[t[0]],b[t[1]],b[t[2]]])}}}
    return m}
  const ABRE=(c.abre||[62,175]).map(x=>x*G),cort=pf=>gira(pf,ABRE[1],ABRE[0]+TAU,72);
  const [pc,pb]=c.rp,[nc,nb]=c.esferas,rq=rb+.22,arco=(p,h,a0,a1,n=12)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n)*G;return [p+rq*Math.cos(a),h+rq*Math.sin(a),Math.cos(a),Math.sin(a)]});
  const po2=p=>re(p)+2.4;
  /* fileira de cima: s=1; a de baixo é o espelho dela na boca de baixo do tubo */
  const vira=(s,l)=>s>0?l:l.map(([r,h,a,b])=>[r,-L-h,...(a===undefined?[]:[a,-b])]),re=p=>p+4.9,hb=1.5;
  const fora=p=>[...arco(p,hb,8,-82),[p+.5,-9],[re(p),-9],[re(p),0],[re(p)+2.6,0],[re(p)+2.6,3.6],[re(p)+2.2,4.1],[p+rq+.2,4.1]],
    dentroP=(p,ri)=>[...arco(p,hb,98,188),[ri,hb-rq*.1],[ri,8],[p+.9,8],[p+.9,hb+rq+.3]];
  const RC=13,rs=[RC+.1,(c.colunaBaixo||14)+.1];
  add('pista_quadro_cima','metal',gira(vira(1,fora(pc))),34);add('pista_quadro_baixo','metal',gira(vira(-1,fora(pb))),34);
  add('pista_quadro_cima__corte','metal',cort(vira(1,fora(pc))),34);add('pista_quadro_baixo__corte','metal',cort(vira(-1,fora(pb))),34);
  add('pista_coluna_cima','metal',gira(vira(1,dentroP(pc,rs[0]))),34);add('pista_coluna_baixo','metal',gira(vira(-1,dentroP(pb,rs[1]))),34);
  /* pistas marcadas: um rebaixo onde cada esfera bateu, mais fundo do que na peça real para dar para ver */
  const marca=(p,n)=>(g,j)=>{const d=((g*n/TAU+.5)%1-.5)/n*TAU*p,a=(j/12-.5)*rq*1.57;return 1.15*Math.exp(-((d/1.35)**2)-((a/1.7)**2))};
  add('pista_quadro_baixo__gasta','metal',gira(vira(-1,fora(pb)),0,TAU,nb*16,{funda:marca(pb,nb)}),40);add('pista_quadro_cima__gasta','metal',gira(vira(1,fora(pc)),0,TAU,nc*16,{funda:marca(pc,nc)}),40);
  add('pista_coluna_cima__gasta','metal',gira(vira(1,dentroP(pc,rs[0])),0,TAU,nc*16,{funda:(g,j)=>-marca(pc,nc)(g,j)*-1}),40);
  /* esferas: a primeira de cada fileira fica sozinha, para ganhar a marca vermelha */
  for(const [id,p,n,h] of [['cima',pc,nc,hb],['baixo',pb,nb,-L-hb]]){const uma=i=>{const m=new Malha(),q=P(p,i/n*TAU,h),A=12,B=20;for(let u=0;u<=A;u++)for(let v=0;v<B;v++){const a=u/A*Math.PI,b=v/B*TAU;m.ponto([q[0]+rb*Math.sin(a)*Math.cos(b),q[1]+rb*Math.cos(a),q[2]+rb*Math.sin(a)*Math.sin(b)])}for(let u=0;u<A;u++)for(let v=0;v<B;v++){const x=u*B+v,y=u*B+(v+1)%B;m.t.push([x,y,y+B],[x,y+B,x+B])}return m};
    const k=c.marca?.[id]??Math.round(n*(ABRE[0]+ABRE[1])/2/TAU);add('esfera_marca_'+id,'cromado',uma(k),60);add('esferas_'+id,'cromado',J(Array.from({length:n},(_,i)=>i).filter(i=>i!==k).map(uma)),60)}
  /* gaiola: anel preto entre as esferas, que anda com elas (caixa original da Bros) */
  if(c.gaiola)for(const [id,s,p] of [['cima',1,pc],['baixo',-1,pb]])add('gaiola_direcao_'+id,'preto_fosco',gira(vira(s,[[p-2.6,hb-1.2],[p-3,hb-.6],[p-3,hb+1.3],[p-2.4,hb+1.9],[p+2.2,hb+1.9],[p+3.2,hb+2.3],[p+3.2,hb+1],[p+2.4,hb-1.2]])),34);
  /* guarda-pós: aba que cobre a pista do quadro por fora */
  const po=(p,ri)=>[[ri,8],[ri-.5,8.6],[ri,9.4],[re(p)+.6,9.4],[re(p)+3.4,8.2],[re(p)+4.6,5.6],[re(p)+5,2.2],[re(p)+4.2,1],[re(p)+3.4,1.7],[re(p)+3.2,5],[re(p)+1.6,7.2],[re(p)-1,8]];
  const racha=(pf,trincas)=>{/* cada pedaço vai de uma trinca à outra; a trinca abre para fora, com a borda torta */const r0=Math.min(...pf.map(p=>p[0])),r1=Math.max(...pf.map(p=>p[0])),torto=j=>.035*Math.sin(j*2.1+1);
    return J(trincas.map(([g,w],i)=>{const [g2,w2]=trincas[(i+1)%trincas.length],fim=g2+(i===trincas.length-1?TAU:0),u=r=>((r-r0)/(r1-r0))**1.1;return gira(pf,0,1,Math.max(6,Math.round((fim-g)*15)),{torce:(s,j,r)=>mix(g+w*u(r)+torto(j)*u(r),fim-w2*u(r)+torto(j)*u(r),s)})}))};
  for(const [id,s,p,ri,tem] of [['cima',1,pc,rs[0],c.po[0]],['baixo',-1,pb,rs[1],c.po[1]]])if(tem){const q=vira(s,po(p,ri));add('guarda_po_direcao_'+id,'borracha',gira(q),34);add('guarda_po_direcao_'+id+'__corte','borracha',cort(q),34);
    if(c.chapaPo){const z=vira(s,[[ri+.4,7.2],[re(p)-.6,7.2],[re(p)+.6,6.6],[re(p)+2.6,4.4],[re(p)+2.9,4.9],[re(p)+1,7.6],[re(p)-.4,8.05],[ri+.4,8.05]]);add('chapa_po_direcao_'+id,'zinco_amarelo',gira(z),34);add('chapa_po_direcao_'+id+'__corte','zinco_amarelo',cort(z),34)}
    add('guarda_po_direcao_'+id+'__gasta','borracha',racha(q,[[.5,.05],[1.25,.09],[2.2,.045],[3.9,.07],[5.3,.05]]),34)}
  /* tubo do quadro: parede grossa, colar nas duas bocas e a chapa do batente na frente, embaixo */
  const ra=re(pc),rA=re(pb),R=Math.max(ra,rA)+3.4,tb=[[ra,0],[ra,-9.2],[ra-2.6,-10.5],[rA-2.6,-L+10.5],[rA,-L+9.2],[rA,-L],[R+1.5,-L],[R+2.2,-L+1],[R+2.2,-L+11],[R,-L+14],[R,-14],[R+2.2,-11],[R+2.2,-1],[R+1.5,0]];
  const bat=c.batente??40,mb=c.mesaBaixo,ch=()=>gira([[R-1,-L+15],[R+14,-L+13],[R+14,-L-3],[R+3,-L-3],[R-1,-L+2]],-8*G,8*G,6);
  add('caixa_quadro',c.matQuadro||'preto',J(gira(tb),ch()),34);add('caixa_quadro__corte',c.matQuadro||'preto',J(cort(tb),ch()),34);
  /* coluna: tubo com rosca em cima e assento alargado embaixo */
  const topo=c.topo,hc=c.po[0]?9.4:8,rosca=(a,b)=>{const l=[];for(let h=a;h<b-.1;h+=1.5)l.push([RC-.05,h],[RC-.7,h+.75]);return l};
  const rb2=c.colunaBaixo||14,co=[[RC-3.6,c.fim],[rb2,c.fim],[rb2,-L+22],[RC,-L+34],[RC,-12],...rosca(hc,hc+(c.rosca||10)),[RC-.7,hc+(c.rosca||10)+.8],...(c.mesaCima?[[RC-.7,c.mesaCima[1]],...rosca(c.mesaCima[1]+1,topo-1)]:rosca(hc+(c.rosca||10)+1.5,c.fimRosca||topo-1)),[RC-1,topo],[RC-3.6,topo]];
  add('coluna_direcao','aco_escuro',gira(co),34);
  /* batente: dois dentes na mesa de baixo, um de cada lado da chapa do quadro (quem monta junta na mesa) */
  const dentes=J([-1,1].map(s=>gira([[R+4.5,mb-2],[R+13,mb-2],[R+13,-L+8],[R+4.5,-L+8]],(s*(bat+14)-6)*G,(s*(bat+14)+6)*G,5)));
  /* porca de ajuste: redonda, com quatro rasgos para a chave de unhas */
  {const e=c.ajuste||{r:22.5,h:8},m=[];for(let i=0;i<4;i++){const a=i/4*TAU+.4,w=3/e.r;m.push(gira([[RC-.2,hc],[e.r,hc],[e.r,hc+e.h-.8],[e.r-.8,hc+e.h],[RC+.6,hc+e.h],[RC-.2,hc+e.h-.8]],a+w,a+TAU/4-w,14),gira([[RC-.2,hc],[e.r-3.4,hc],[e.r-3.4,hc+e.h],[RC+.6,hc+e.h],[RC-.2,hc+e.h-.8]],a-w,a+w,3))}add('porca_ajuste','zinco',J(m),30)}
  /* em cima: arruela, porca e bujão de plástico (na Pop, anel de vedação) */
  const h0=c.mesaCima?c.mesaCima[1]:hc+(c.ajuste?.h||8);add('arruela_coluna','zinco',gira([[RC+.2,h0],[19.4,h0],[19.8,h0+.4],[19.8,h0+2],[19.4,h0+2.4],[RC+.2,h0+2.4]]),34);
  {const a=h0+2.4,b=a+(c.porca||9),hx=[],r=17.3,m=new Malha(),n=96;/* sextavado com quinas de cima arredondadas */for(let i=0;i<n;i++){const g=i/n*TAU,q=((g%(TAU/6))+TAU/6)%(TAU/6)-TAU/12,s=r*Math.cos(TAU/12)/Math.cos(q),ch=Math.max(0,s-r*.9)*.55;for(const [x,h] of [[RC-.2,a],[Math.min(s,16.2),a],[s,a+.8*ch+.2],[s,b-ch-.2],[Math.min(s,15.6),b],[RC+.5,b],[RC-.2,b-.7]])m.ponto(P(x,g,h))}for(let i=0;i<n;i++)for(let j=0;j<7;j++){const A=i*7+j,B=i*7+(j+1)%7,C=((i+1)%n)*7+(j+1)%7,D=((i+1)%n)*7+j;m.t.push([A,B,C],[A,C,D])}add('porca_coluna','zinco',m,28)}
  if(c.bujao)add('bujao_coluna','preto_fosco',gira([[0.01,topo-16],[RC-4,topo-16],[RC-3.7,topo-1],[RC-3.7,topo+.1],[RC+2.4,topo+.1],[RC+3,topo+.9],[RC+2.4,topo+2.4],[RC-2,topo+3.6],[.01,topo+3.8]],0,TAU,56),34);
  if(c.anel){const h=c.anel;add('anel_coluna','borracha',gira(Array.from({length:10},(_,i)=>[RC+.6+1.4*Math.cos(i/10*TAU),h+1.4*Math.sin(i/10*TAU)]),0,TAU,48),40)}
  const pt=h=>soma(o,cima,h).map(x=>Math.round(x*10)/10);
  return {pecas:out,eixo:[pt(-L),pt(0)],graus:bat,P,cima,R,dentes}}
