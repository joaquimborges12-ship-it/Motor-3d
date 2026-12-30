// Painel das Bros 160, medido nas fotos de quem pilota e do mostrador solto. Dois mostradores: o de 2015 a 2024 e o de 2025 em diante.
// Medidas no plano do mostrador, em mm: z para a direita da moto, y para cima da rampa, h na direção de quem pilota.
import {Malha,tubo,torno,placa,caixa,chapa,grade,contorno,curva,mix,suave,allen,distancia,dentro} from './geo.mjs';
const J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
const rampa=(c,q)=>(z,y,h=0)=>[c[0]-h*Math.cos(q)-y*Math.sin(q),c[1]-h*Math.sin(q)+y*Math.cos(q),z];
const naRampa=P=>m=>m.move(p=>P(p[0],p[1],p[2]));
const px=(l,k=.288,c=[322,245])=>l.map(([u,v,q])=>[(u-c[0])*k,(c[1]-v)*k,...(q?[1]:[])]).reverse();
/* Distância do centro até a borda em cada ângulo: serve para emendar dois contornos parecidos */
const raio=l=>{const n=360,r=[];for(let i=0;i<=n;i++){const g=i/n*2*Math.PI,dx=Math.cos(g),dy=Math.sin(g);let m=0;for(let j=0;j<l.length;j++){const a=l[j],b=l[(j+1)%l.length],ex=b[0]-a[0],ey=b[1]-a[1],D=dx*ey-dy*ex;if(Math.abs(D)<1e-9)continue;const s=(a[0]*ey-a[1]*ex)/D,u=(a[0]*dy-a[1]*dx)/D;if(s>0&&u>=-1e-6&&u<=1+1e-6)m=Math.max(m,s)}r.push(m)}return t=>{const x=t*n,i=Math.min(n-1,Math.floor(x));return mix(r[i],r[i+1],x-i)}};
/* Peça em anéis: cada anel é [contorno, altura, escala] */
const aneis=(l,sub=4)=>{const A=l.map(([c,h,e=1])=>[raio(c),h,e]);return grade((s,t)=>{const x=s*(A.length-1),i=Math.min(A.length-2,Math.floor(x)),f=x-i,g=t*2*Math.PI,r=mix(A[i][0](t)*A[i][2],A[i+1][0](t)*A[i+1][2],f),H=a=>typeof a==='function'?a(g):a;return [r*Math.cos(g),r*Math.sin(g),mix(H(A[i][1]),H(A[i+1][1]),f)]},(l.length-1)*sub,240)};

/* ---------- 2015 a 2024 ---------- */
export function painelKre({centro,inclina=-.8,aba='redonda',fundo=0,semBaixo=false}){ // semBaixo: a chapa de trás para antes da chave
  const P=rampa(centro,inclina),de=naRampa(P),out=[],add=(id,mat,m,a)=>out.push([id,mat,m,a]);
  const borda=contorno(px([[40,190],[60,164],[88,112],[150,80],[230,63],[312,57],[400,63],[490,84],[560,114],[584,158],[606,198],[606,238],[588,306],[562,335],[484,343],[432,386],[402,406],[290,424],[238,424],[112,392],[86,370],[40,222]].map(p=>[...p,1])),4);
  const J1=contorno(px([[134,176],[512,186],[508,293],[140,288]].map(p=>[...p,1])),4),JE=contorno(px([[64,184],[80,178],[112,180],[118,188],[118,286],[108,291],[88,288],[80,276]].map(p=>[...p,1])),4),JD=contorno(px([[534,187],[564,184],[586,190],[582,240],[570,284],[558,292],[534,290]].map(p=>[...p,1])),4);
  /* caixa, frente com as três janelas e a aba que sobra por cima do mostrador */
  const caixaP=placa(borda.map(p=>[p[0]*.985,p[1]*.985]),-36,-1,{ch:4,passo:9}),frente=chapa(borda.map(p=>[p[0]*.985,p[1]*.985]),[J1,JE,JD],-3,1.2);
  const topo=px([[60,166],[88,112],[150,80],[230,63],[312,57],[400,63],[490,84],[560,114],[584,160]]).reverse(),T=s=>{const n=topo.length-1,x=s*n,i=Math.min(n-1,Math.floor(x));return [0,1].map(c=>mix(topo[i][c],topo[i+1][c],x-i))},ALT=s=>27*suave(0,.16,s)*suave(1,.84,s)+1;
  const pe=s=>{const p=T(s);return [p[0]*.965,Math.min(p[1]-3,(245-166)*.288+1.5)]};
  const abaT=J(grade((s,t)=>{const p=T(t),q=pe(t),k=s;return [mix(p[0]*.985,q[0],k),mix(p[1]-1.6,q[1],k),1+(ALT(t)-1)*(1-k)**1.5]},12,90),grade((s,t)=>{const p=T(t);return [p[0]*mix(1,.985,s),p[1]-1.6*s,ALT(t)]},2,90),grade((s,t)=>{const p=T(t);return [p[0]*mix(1.012,1,s),p[1]+mix(1,0,s),mix(-34,ALT(t),s)]},4,90));
  /* degrau em volta dos botões e do selo */
  const base=placa(px([[92,318],[250,318],[272,306],[372,306],[384,320],[424,320],[424,378],[398,398],[292,416],[242,416],[118,386]].map(p=>[...p,1])),0,4,{ch:1.6});
  add('painel','preto',de(J(caixaP,frente,abaT,base)),36);
  add('painel_botoes','botao',de(J(placa(px([[104,324],[166,326],[166,355],[108,350]].map(p=>[...p,1])),3,6,{ch:1}),placa(px([[171,326],[234,327],[232,357],[171,355]].map(p=>[...p,1])),3,6,{ch:1}))),36);
  add('painel_selo','aco_escuro',de(placa(px([[288,323],[357,323],[357,383],[288,383]].map(p=>[...p,1])),3,6,{ch:.8})),36);
  const v=new Malha();for(const j of [J1,JE,JD])v.junta(chapa(contorno(j.map(p=>p),4),[],-2,-.6));v.uv=v.v.map(p=>[(p[0]/.288+322-37)/570,1-(245-p[1]/.288-57)/368]);
  add('visor_painel','visor_kre',de(v),40);
  /* peças pretas dos lados, do mostrador até a carenagem, com a tampa do parafuso */
  const ab=J(),tp=J();for(const s of [1,-1]){const e=m=>s>0?m:m.espelhada().move(p=>[-p[0],p[1],-p[2]]);
    const w=[[76,24],[100,30],[122,22],[130,4],[124,-22],[104,-40],[84,-38],[70,-20]].map(p=>[...p,1]);
    ab.junta(e(placa(w,aba==='redonda'?-38:-58,-14,{ch:5,passo:9}).move(p=>[p[0],p[1],p[2]-(p[0]-76)*.22])));
    tp.junta(e((aba==='redonda'?torno([107,6,-20],[-.1,0,1],[[13,-3],[13,1.6],[11.5,3],[0,3]],32):placa([[94,16],[118,14],[119,-6],[96,-10]].map(p=>[...p,1]),-24,-17,{ch:1.6,passo:6}))))}
  add('abas_painel','fosco',de(ab),34);add('tampas_painel','preto',de(tp),36);
  /* chapa escura atrás: de cima não se vê o farol nem o para-lama */
  if(fundo)add('fundo_painel','preto_fosco',de(grade((s,t)=>{const a=mix(-1,1,t),y=mix(semBaixo?-24:-44,fundo,s);return [a*mix(104,86,suave(.5,1,s)),y,-44-10*(1-a*a)-suave(.62,1,s)*8]},14,24).junta(semBaixo?new Malha():grade((s,t)=>{const a=mix(-1,1,t);return [a*104,-44-10*s*(1-a*a),mix(-44,-14,s)]},3,24))),40);
  return out}

/* ---------- 2025 em diante: retângulo largo de cantos cortados, numa capa preta que fecha tudo ---------- */
export function painelK1s({centro,inclina=-.8}){
  const P=rampa(centro,inclina),de=naRampa(P),out=[],add=(id,mat,m,a)=>out.push([id,mat,m,a]),q=l=>contorno(l.map(p=>[...p,1]),3);
  const oct=k=>[[-86-k,-14],[-86-k,20],[-68-k*.6,37+k],[68+k*.6,37+k],[86+k,20+k*.4],[86+k,-18-k*.4],[70+k*.6,-36-k],[-62-k*.6,-36-k]].reverse();
  const vidro=q(oct(0)),b1=q(oct(5)),b2=q(oct(15)),fora=q([[-62,62],[62,62],[96,46],[112,34],[140,26],[143,2],[126,-26],[104,-46],[74,-60],[42,-62],[32,-44],[-32,-44],[-42,-62],[-74,-60],[-104,-46],[-126,-26],[-143,2],[-140,26],[-112,34],[-96,46]].reverse());
  add('painel','fosco',de(aneis([[vidro,-3],[vidro,2,1.01],[b1,6],[b2,5],[fora,g=>-6-16*Math.abs(Math.cos(g))**2,.93],[fora,g=>-12-20*Math.abs(Math.cos(g))**2],[fora,-74,.97]],5)),32);
  /* rebaixo da chave: um nicho com fundo, na parte de baixo */
  add('nicho_chave','preto_fosco',de(grade((s,t)=>{const a=mix(-1,1,t);return [a*mix(34,30,s),mix(-43,-70,s),mix(-8,-60,s)]},6,12)),40);
  add('fundo_painel','preto_fosco',de(grade((s,t)=>{const a=mix(-1,1,t);return [a*mix(100,78,s),mix(52,79,s)-7*a*a,mix(-18,-46,s)]},6,20)),40);
  const v=chapa(vidro.map(p=>[p[0]*1.01,p[1]*1.01]),[],-4,-2.4);v.uv=v.v.map(p=>[(p[0]+88)/176,(p[1]+39)/78]);add('visor_painel','visor_k1s',de(v),40);
  add('visor_friso','cromado',de(tubo([...vidro,vidro[0]].map(p=>[p[0]*.992,p[1]*.985,-1.2]),1,{lados:6,passo:4})),50);
  add('painel_botoes','botao',de(J(placa([[-79,-1],[-79,13],[-74,18],[-65,18],[-60,13],[-60,-1]].map(p=>[...p,1]),-3,2.4,{ch:1.2,passo:5}),placa([[-79,-3],[-60,-3],[-60,-17],[-65,-22],[-74,-22],[-79,-17]].map(p=>[...p,1]),-3,2.4,{ch:1.2,passo:5}))),36);
  const pf=J();for(const s of [1,-1])pf.junta(torno([116*s,16,-18],[s*.25,.1,1],[[8,-4],[8,1.5],[6.5,2.8],[3.4,2.8],[3,1],[0,1]],28));add('paraf_painel','aco_escuro',de(pf),34);
  return out}
