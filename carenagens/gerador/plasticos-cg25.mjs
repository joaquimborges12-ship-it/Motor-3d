// Carenagens refeitas da CG 160 Titan e Fan de 2025 e 2026: capas do tanque, asa e boca de ar. Medidas em mm na moto montada.
// Os pontos vêm de gaiolas-cg25.mjs, medidos nas fotos da moto e das peças soltas ao mesmo tempo.
import {casco} from './casco.mjs';
import {naFoto} from './fotocg.mjs';
import {curva,Malha,mix,norma,placa,sub,tubo} from './geo.mjs';
import {linhas,naChapa,seq,uvLado} from './plasticos-titan160.mjs';
import * as V from './plasticos-titan160-2025.mjs';
import * as G from './gaiolas-cg25.mjs';
import {tampaLateralA,tampaLateralB} from './tampa-lateral-cg25.mjs';
import * as T25 from './traseira-cg25.mjs';
import {gaiola,pontos} from './monta-gaiola.mjs';
import {farol,lateralFarol,piscasFrente,visor} from './frente-cg25.mjs';
/* linha lisa por pontos da gaiola, por comprimento */
const fio=L=>{const s=[0];for(let i=1;i<L.length;i++)s.push(s[i-1]+norma(sub(L[i],L[i-1])));const c=[0,1,2].map(k=>curva(L.map((p,i)=>[s[i]/s.at(-1),p[k]])));return t=>c.map(f=>f(t))};
const T=pontos(G.TANQUE.pontos),A=pontos(G.ABA.pontos);

/* ---------- Capas do tanque ---------- */
export const capaTanque=()=>gaiola(G.TANQUE,{nivel:4,aba:5,fora:p=>[p[0]-670,p[1]-790,p[2]],uv:V.uvTanque});
/* Capa do meio: topo reto, dobra comprida dos dois lados e a saia que desce na frente junto com as capas pintadas */
export function capaCentral(){
  const f=fio(['sn','t1','t2','pk','t4','fk'].map(k=>T[k])),b=[0,.12,.25,.4,.54,.68,.84,1].map(f),fr=[[T.y1[0]+2,T.y1[1],T.y1[2]],[T.lt[0]+2,T.lt[1],T.lt[2]]];
  const B=[...b,...fr].map(([x,y,z],i)=>[x+(i>7?2:0),y-1.2,z-1.2]),alt=[-1,3,6,9,9,9,8,7],Z=[.86,.8,.74,.68,.64,.62,.62,.6];
  const a=B.map((p,i)=>i<8?[p[0]+(i>6?6:0),p[1]+alt[i],Math.max(16,p[2]*Z[i])]:[p[0]+(i===8?9:12),p[1]+2,p[2]*.62]),c=a.map((p,i)=>[p[0]+(i>7?4:i>6?2:0),p[1]+(i<8?1:1),0]);
  const d=B.map((p,i)=>i<8?[p[0],p[1]-9,p[2]+7]:[p[0]-6,p[1]-1,p[2]+7]); // continua por baixo da capa pintada, para não abrir fresta
  return casco({...linhas({c,a,b:B,d}),vincos:[[seq('a',0,9),2],[['c7','a7','b7'],2.4]],cantos:{b0:9,b9:9,b7:2,d0:9,d9:9},nivel:4,espelha:true,aba:7,fora:p=>[p[0]-670,p[1]-790,0]});
}

/* ---------- Asa: uma lâmina só, com a haste em cima, a dobra que vai até a ponta e a face de baixo ---------- */
const longe=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z];
export function abaExterna(){
  const m=gaiola(G.ABA,{nivel:4,aba:7,fio:.6,fora:()=>[.15,.1,1],uv:uvLado});
  /* rabo da asa: chapa um pouco mais funda, entre a capa do tanque e o braço preto */
  const W=A.W,X=A.X,tl=[697,734,145],e=(t,a,b,z)=>[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)+z],cx=[X[0]+6,X[1]+5,X[2]-8],wx=[W[0]+8,W[1]-1,W[2]-8];
  const P={tl,a:e(.45,tl,wx,1),b:e(.78,tl,wx,1),W:wx,c:e(.45,tl,cx,2),d:e(.8,tl,cx,1),X:cx};
  return m.junta(casco({pontos:P,faces:[['tl','a','c'],['a','b','d','c'],['b','W','X','d']],vincos:[[['b','d'],3]],cantos:{tl:9,W:9,X:9,a:2,b:3,c:2,d:3},nivel:3,aba:5,fio:.4,fora:()=>[0,0,1],uv:uvLado}));
}
/* Boca de ar da frente da asa: bolso preto com três aletas e a barra comprida na beira */
export function bocaAba(){
  const f=fio([A.n1,A.g,A.n3]),b=fio([A.n2,[mix(A.n2[0],A.n3[0],.5)+3,mix(A.n2[1],A.n3[1],.5),mix(A.n2[2],A.n3[2],.5)+2],longe(A.n3,5,0,0)]),t=[.02,.35,.68,.98];
  const e=t.map(q=>longe(f(q),-1,0,-2)),h=t.map(q=>b(q)),fd=t.map((q,i)=>[mix(e[i][0],h[i][0],.55),mix(e[i][1],h[i][1],.5),Math.min(e[i][2],h[i][2])-24+8*q]);
  const g=linhas({e,f:fd,l:h.map(p=>longe(p,-5,-1,-3)),h:h.map(p=>longe(p,-5,0,1.5)),k:h.map(p=>longe(p,2,0,0)),i:h.map(p=>longe(p,-5,0,-13))});
  const m=casco({...g,vincos:['f','l','h','k'].map(c=>[seq(c,0,3),3]),cantos:Object.fromEntries([...'eflhki'].flatMap(c=>[[c+0,9],[c+3,9]])),nivel:3,aba:0,fio:0,fora:()=>[.6,.2,1]});
  for(const q of [.24,.5,.76]){const a=longe(f(q),1,0,-6),c=longe(b(Math.min(1,q+.06)),-7,0,-7);m.junta(tubo([a,[mix(a[0],c[0],.5),mix(a[1],c[1],.5)-1,mix(a[2],c[2],.5)-5],c],3.6,{lados:4,passo:4}))}
  /* parede preta entre a haste e a capa do tanque, que se vê pela frente */
  const q=pontos(G.TANQUE.pontos);
  m.junta(casco({pontos:{a:longe(A.u1,0,-3,-3),b:longe(A.o,-3,-4,-4),c:longe(A.n2,-6,-2,-8),d:longe(q.lc,4,-4,-4),e:[930,800,150],f:[1000,745,140]},faces:[['a','b','d'],['b','c','f','e'],['b','e','d']],cantos:{a:9,b:9,c:9,d:9,f:9},nivel:2,aba:3,fora:()=>[1,.4,0]}));
  return m;
}
/* Braço preto e caixa embaixo da asa: aba por trás que fecha o encontro com a capa do tanque, e a grade em pé da caixa */
export function abaInterna(){
  const L=['l4','l5','e6','vb'].map(k=>T[k]),f=fio(L),t=[0,.2,.4,.6,.8,1],c=t.map(f);
  return V.abaInterna().junta(casco({...linhas({a:c.map(p=>longe(p,0,-20,-1)),b:c.map(p=>longe(p,0,10,-12))}),cantos:{a0:9,a5:9,b0:9,b5:9},nivel:2,aba:0,fio:0,fora:()=>[0,0,1]}));
}
const GRADE=[[1969,960],[1977,964],[1925,1046],[1919,1047]].map(([u,v])=>naFoto('U',u,v,165).slice(0,2));
export function gradeAba(add){
  const m=V.abaInterna(),z=p=>[p[0],p[1],naChapa(m,p)],[a,b,c,d]=GRADE,f=placa(GRADE.map(p=>[...p,1]),0,.8,{passo:3,ch:0}).move(p=>[p[0],p[1],naChapa(m,p)+.4+p[2]]),r=new Malha();
  for(let i=1;i<5;i++){const e=(p,q)=>[mix(p[0],q[0],i/5),mix(p[1],q[1],i/5)],p=z(e(a,d)),q=z(e(b,c));r.junta(tubo([longe(p,0,0,1.2),longe(q,0,0,1.6)],1.1,{lados:4,passo:4}))}
  for(const s of [1,-1]){add('grade_aba'+s,'furo',s>0?f:f.espelhada());add('grade_aba_frisos'+s,'preto_fosco',s>0?r:r.espelhada())}
}
/* Troca as peças antigas pelas novas e deixa passar as que continuam */
export function plasticosCG25({poe,par}){
  const velhas=/^(capa_tanque|capa_central|aba|aba_boca|aba_interna|lateral_farol|bolha|tampa_lateral|tampa_lateral_b|rabeta|rabeta_central)$/,so=f=>(id,...r)=>velhas.test(id)?null:f(id,...r);
  V.plasticosTitan2025({poe:so(poe),par:so(par)});
  par('capa_tanque','tanque',capaTanque(),14);poe('capa_central','fosco',capaCentral(),40);
  par('aba','pintura',abaExterna(),40);par('aba_interna','fosco',abaInterna(),50);par('aba_boca','fosco',bocaAba(),30);
  par('lateral_farol','bico',lateralFarol(),27);poe('bolha','fosco',visor(),12);
  par('tampa_lateral','lateral',tampaLateralA(),16);par('tampa_lateral_b','textura_cg',tampaLateralB(),16);
  par('rabeta','rabeta',T25.rabeta(),34);poe('rabeta_central','fosco',T25.rabetaCentral(),34);par('fundo_bolso','fosco',T25.fundoBolso(),34);
}
/* O que não se toca na tela, em cima do que já vinha pronto */
export function restoCG25(solta,fan){
  const o=[],add=(id,mat,q,a)=>o.push(solta('r_'+id,mat,q,a));
  gradeAba(add);
  /* fecha o vão entre o bico do banco e o tanque, que deixava ver o outro lado */
  add('fundo_banco','preto_fosco',placa([[374,692],[458,800],[486,806],[500,780],[420,680]],-44,44,{passo:14,ch:6}),40);
  const semRasgo=(id,...r)=>/rasgo_lateral/.test(id)?null:solta(id,...r); // o rasgo agora é fundo de verdade na própria tampa
  return [...V.restoTitan2025(semRasgo,fan,{frente:farol,visor:visor(),setas:a=>{piscasFrente(a);T25.piscasTras(a)},
    rabeira:a=>{V.traseira((id,...r)=>{if(!/^(lanterna_|moldura_lanterna|luz_placa_vidro)/.test(id))a(id,...r)},true);T25.lanterna(a);T25.suportePlaca(a)},alca:T25.alca,ponta:T25.pontaBanco}).filter(Boolean),...o];
}
