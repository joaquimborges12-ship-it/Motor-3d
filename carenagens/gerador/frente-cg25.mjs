// Frente refeita da CG 160 Titan e Fan de 2025 e 2026: visor, lateral pintada, moldura preta, queixo e farol de LED. Medidas em mm na moto montada.
// Os pontos vêm de gaiolas-cg25.mjs, medidos ao mesmo tempo em cinco fotos da moto e na peça solta.
import {casco} from './casco.mjs';
import {cil,curva,grade,lim,Malha,mix,norma,sub,tubo} from './geo.mjs';
import {gaiola,pontos} from './monta-gaiola.mjs';
import {pisca,uvLado} from './plasticos-titan160.mjs';
import * as G from './gaiolas-cg25.mjs';
const A=pontos(G.FRENTE),longe=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z],outro=p=>[p[0],p[1],-p[2]],L=t=>t.split(',').map(f=>f.trim().split(' '));

/* ---------- Lateral pintada do farol ---------- */
export const lateralFarol=()=>gaiola(G.LATFAROL,{nivel:4,aba:3,fora:()=>[.4,0,1],uv:uvLado});

/* ---------- Visor: corcova no meio, degrau e as duas abas; embaixo delas a moldura preta que segura o farol, e o queixo ---------- */
export function visor(){
  const m=gaiola(G.VISOR,{nivel:4,espelha:true,meio:.6,aba:6,fora:()=>[1,1,0]});
  /* moldura: sai de baixo da aba, passa por trás da lateral pintada e termina em ponta no recorte do farol */
  const F={a:longe(A.wa,3,-3,-3),b:longe(A.wb,-5,-6,-5),c:longe(A.i0,2,6,-2),d:A.i1,e:A.i2,f:A.i3,g:longe(A.p9,-7,2,-5),h:longe(A.p8,-7,2,-6),i:longe(A.p7,-6,2,-6),j:longe(A.p6,-6,2,-5),k:[1062,944,118]};
  m.junta(casco({pontos:F,faces:L('a b i j,a j k,b c d i,i d e h,h e f g'),vincos:[[['b','i'],1.2]],cantos:{a:9,k:9,c:9,d:3,e:2.4,f:9,g:9,h:1,i:2,j:2,b:3},nivel:4,espelha:true,aba:5,fora:()=>[.6,0,1]}));
  /* queixo: beira de cima embaixo do vidro, testa reta e as duas tiras que sobem por baixo da lateral pintada */
  const k5=longe(A.p5,1,-1,-1.5),Q={a0:[1236,762,0],a1:[k5[0]+1,k5[1]-1,k5[2]],a2:longe(A.p4,-1,0,-3),b0:[1231,747,0],b1:[1225,746,30],b2:longe(A.p4,-3,-11,-2),c0:[1200,732,0],c1:[1198,732,30],c2:[1190,734,42]},p3=pontos(G.LATFAROL.pontos).p3;
  Q.s1=longe(p3,3,-3,-8);Q.s2=longe(p3,-2,-19,-16);Q.r0=[1212,768,0];Q.r1=[1208,768,28];
  m.junta(casco({pontos:Q,faces:L('r0 r1 a1 a0,a0 a1 b1 b0,a1 a2 b2 b1,b0 b1 c1 c0,b1 b2 c2 c1,a2 s1 s2 b2,b2 s2 c2'),vincos:[[['a0','a1','a2','s1'],3],[['b0','b1','b2','s2'],2.4],[['a1','b1'],2]],cantos:{s1:9,s2:9,a2:2,a1:2,r1:9},nivel:3,espelha:true,aba:3,fora:p=>[1,-1,p[2]*.01]}));
  return m;
}

/* ---------- Farol ---------- */
/* frente do vidro na altura y e na largura z */
const cx=curva([A.c4,A.c3,A.c2,A.c1,A.c0].map(p=>[p[1],p[0]])),cai=curva([[780,.0108],[800,.0095],[826,.0081],[862,.0069],[905,.0053]]);
export const naLente=(y,z,d=0)=>[cx(y)-cai(y)*z*z-d,y,z];
/* meia volta do vidro, de cima para baixo */
const VOLTA=['ht','h2','h1','h3','h4','h5','h6','h7'];
export function lente(){
  const P={c0:[A.ht[0]+4,A.ht[1]-1,0],c1:[...naLente(866,0)],c2:naLente(836,0),c3:naLente(803,0),c4:[A.h7[0]+3,A.h7[1]-1,0]};for(const k of VOLTA)P[k]=A[k];
  P.a1=naLente(872,34);P.a2=naLente(840,27);P.a3=naLente(804,27);
  return casco({pontos:P,faces:L('c0 ht a1 c1,ht h2 h1 a1,a1 h1 h3 a2,a2 h3 h4,a2 h4 h5 a3,a3 h5 h6 h7,c1 a1 a2 c2,c2 a2 a3 c3,c3 a3 h7 c4'),cantos:{ht:1.5,h2:3,h1:4,h3:2.4,h4:4,h5:3,h6:3,h7:2},nivel:4,espelha:true,aba:3,fio:.5,fora:()=>[1,0,0]});
}
/* faixa entre duas linhas, com frisos finos atravessados */
const faixa=(f,g,n,fundo)=>grade((s,t)=>{const a=f(t),b=g(t),o=fundo*2*Math.abs((t*n)%1-.5);return [mix(a[0],b[0],s)-o,mix(a[1],b[1],s),mix(a[2],b[2],s)]},1,n*2);
/* concha do LED: funda no meio, com gomos em pé que acompanham a curva */
const concha=(y0,y1,z0,z1,d,f,n,N=naLente)=>grade((s,t)=>{const y=mix(y0(t),y1(t),s),z=mix(z0(s),z1(s),t),q=(1-(2*t-1)**2)*(1-(1.5*s-.6)**2),o=n?1.5*Math.abs(((t+.16*Math.sin(s*2.6))*n+9)%1-.5)*2:0;return N(y,z,d+f*q+o*Math.min(1,q*4))},16,Math.max(20,n*4));
const k=v=>()=>v;
export function farol(add){
  add('farol_lente','vidro_farol',lente(),50);
  /* beira do vidro e a borracha preta com nervuras entre ele e a moldura */
  const meia=VOLTA.map(n=>A[n]),volta=[...meia.slice().reverse().map(outro),...meia].map(p=>longe(p,.3,0,0)),bead=new Malha();
  for(let i=1;i<volta.length;i++)bead.junta(tubo([volta[i-1],volta[i]],.85,{lados:8,passo:200}));
  add('farol_beira','friso_vidro',bead,40);
  const fo=[[1194,903,16],longe(A.i0,0,3,0),A.i1,A.i2,A.i3,longe(A.p9,-6,-8,-5),longe(A.p95,-5,0,-3),longe(A.p5,-3,3,2),[1231,765,20]],b=new Malha(),de=[...meia.slice(0,6),A.h5.map((v,q)=>mix(v,A.h6[q],.4)),...meia.slice(6)];
  for(const s of [1,-1])for(let i=1;i<de.length;i++){const e=(l,j,x)=>{const p=l[j];return [p[0]+x,p[1],p[2]*s]},n=Math.max(4,Math.round(norma(sub(de[i],de[i-1]))/2.4)),m2=(a,c,t)=>a.map((v,q)=>mix(v,c[q],t));
    b.junta(faixa(t=>m2(e(de,i-1,-2),e(de,i,-2),t),t=>m2(e(fo,i-1,-3),e(fo,i,-3),t),n,1.1))}
  b.junta(grade((s,t)=>{const z=mix(-1,1,t);return [mix(A.ht[0],1194,s)-2,mix(A.ht[1],905,s),z*16]},1,4));b.junta(grade((s,t)=>{const z=mix(-1,1,t);return [mix(A.h7[0]-1,1228,s),mix(A.h7[1],762,s),z*mix(A.h7[2],24,s)]},1,4));
  add('farol_borracha','preto_brilho',b,30);
  /* fundo escuro */
  const larg=curva([[768,18],[786,36],[812,50],[826,53],[836,49],[862,76],[885,88],[910,80]]);
  add('farol_bandeja','prata',grade((s,t)=>{const y=mix(768,910,s),z=mix(-1,1,t)*larg(y),d=Math.max(Math.abs(2*t-1),Math.abs(2*s-1));const p=naLente(y,z,mix(34,7,lim((d-.86)/.14)));return p},30,40),40);
  const cr=new Malha(),esc=new Malha(),luz=new Malha();
  /* as peças de dentro são desenhadas num molde pequeno e abertas até perto da beira do vidro: em cima acompanham o V do topo, embaixo fecham com a ponta */
  const abre=(y,z)=>{if(y>836){const v=(y-849)/40,u=z/mix(51,62,v);return [mix(843,887+11*Math.abs(u),v),u*mix(51,79,Math.max(-.1,v))]}const v=(y-787)/35,u=z/mix(31,41,v);return [mix(779,828,v),u*mix(26,47,Math.min(1.02,v*1.15))]};
  const N=(y,z,d=0)=>naLente(...abre(y,z),d*.75),conchaN=(...a)=>concha(...a,N);
  /* andar de cima: prateleira riscada, duas conchas de cada lado com a fresta escura no meio, e o fio cromado embaixo */
  const topo=t=>{const z=mix(-62,62,t);return [889-(z/62)**2*3,z]};
  cr.junta(faixa(t=>{const [y,z]=topo(t);return N(y,z,13)},t=>{const [y,z]=topo(t);return N(y-9,z*.955,20)},58,.9));
  const base=t=>{const z=mix(-50,50,t);return N(849,z,15)};
  cr.junta(tubo([0,.25,.5,.75,1].map(base),.9,{lados:8}));
  for(const s of [1,-1]){
    cr.junta(faixa(t=>N(mix(886,849,t),s*mix(62,51,t),13),t=>N(mix(877,851,t),s*mix(58,47.5,t),20),12,.8));
    cr.junta(conchaN(k(878),k(851),v=>s*mix(34,31,v),v=>s*mix(58,47.5,v),20,17,7));
    cr.junta(conchaN(k(879.5),k(851),v=>s*mix(5,8,v),v=>s*mix(27,26,v),20,19,7));
    cr.junta(tubo([N(865,s*6,19),N(865,s*30,19),N(865,s*53,18)],.7,{lados:6}));
    for(const z of [4,28.5,33])cr.junta(tubo([N(879,s*z,19),N(851,s*(z*.93+1),19)],.6,{lados:6}));
    esc.junta(conchaN(k(879),k(851),v=>s*mix(27,26,v),v=>s*mix(34,31,v),23,10,0));
    /* andar de baixo */
    cr.junta(faixa(t=>N(mix(822,787,t),s*mix(41,31,t),13),t=>N(mix(812,789,t),s*mix(31,24,t),19),16,.8));
    cr.junta(conchaN(k(812),k(788),v=>s*mix(9,5,v),v=>s*mix(31,24,v),19,17,7));
    cr.junta(tubo([N(800,s*3,18),N(800,s*28,18)],.6,{lados:6}));cr.junta(tubo([N(812,s*9,18),N(788,s*5,18)],.6,{lados:6}));
    for(const [y,z,w] of [[877.5,46,7],[877.5,16,7],[811,20,6]])luz.junta(grade((a,c)=>N(y+a*2.4,s*(z+(c-.5)*2*w),21),1,6));
  }
  esc.junta(conchaN(k(879),k(851),k(-4.5),k(4.5),21,6,0));esc.junta(conchaN(k(812),k(788),v=>-mix(9,5,v),v=>mix(9,5,v),20,14,0));
  cr.junta(faixa(t=>{const z=mix(-41,41,t);return N(822+2*(1-(z/41)**2),z,13)},t=>{const z=mix(-31,31,t);return N(812+2*(1-(z/31)**2),z,19)},38,.9));
  cr.junta(tubo([N(787,-31,14),N(786,0,14),N(787,31,14)],.9,{lados:8}));
  add('farol_divisa','preto_fosco',grade((a,c)=>naLente(mix(842,829.5,a),mix(-50,50,c),9+8*Math.sin(a*Math.PI)),6,30),30);
  add('farol_refletor','cromo',cr,26);add('farol_escuro','preto_brilho',esc,40);add('farol_led','leitoso',luz,30);
}

/* Piscas da frente: anel encostado na moldura, haste fina e a lente em gota */
export function piscasFrente(add){
  const [x,y]=[1095.5,943],c=[1107,950,150];
  for(const s of [1,-1]){const p=pisca(c,s,1,1.06),e=c[0]-5;
    const b=cil([x,y,s*100],[x,y,s*121],24.5,40);b.junta(cil([x,y,s*121],[x+.5,y,s*125],24.5,40,21));b.junta(cil([x+.5,y,s*124],[x+3,y+2,s*140],19.5,36,17));b.junta(cil([x+3,y+2,s*138],[e,c[1],s*(c[2]+4)],16,36,16));b.junta(p.cor);
    add(`pisca_diant${s}`,'preto',b,44);add(`pisca_fundo_diant${s}`,'refletor_pisca',p.fundo,12);add(`pisca_lente_diant${s}`,'vidro',p.len,60);add(`pisca_lamp_diant${s}`,'bulbo',p.lamp)}
}
