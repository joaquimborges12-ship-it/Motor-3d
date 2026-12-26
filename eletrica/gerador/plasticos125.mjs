// Plásticos, farol e banco da Biz 125 ES de 2009 e 2010 (protetor de pernas com o rasgo fino). Pontos marcados na foto lateral com S(u,v,z); larguras cruzadas com as outras três.
import {tubo,placa,caixa,cil,grade,curva,painel,mix,soma,contorno} from '../../carenagens/gerador/geo.mjs';
import {casco} from '../../carenagens/gerador/casco.mjs';
import {S} from './foto125.mjs';
import {J,LD,trilho,risca,riscos} from './comum.mjs';
const pecaDupla=(q,f,vincos,cantos)=>casco({pontos:q,faces:f,vincos,cantos,nivel:3,espelha:true,aba:3});
/* Cantos que a parte elétrica também usa: lentes das setas e do farol */
export const CANTO={seta:[S(931,236,121),S(1013,318,93),S(981,296,141)],setaTras:[S(126,229,46),S(233,275,124),S(206,289,114),S(176,282,72)],ponta:[S(116,219,22),S(126,229,46),S(150,258,62),S(176,282,72)],pontaMeio:[S(112,219,0),S(118,234,0),S(150,266,0),S(192,304,0)],
  farol:{l1:[942,1060,0],lc:[948,1028,122],lb:[990,918,88],l3:[1036,922,0]}};
export function plasticos125(add){
  /* ---------- Tampa dianteira: N meio, I vinco de cima da seta, V vinco de fora, O emenda com o protetor, K borda de baixo ---------- */
  const O={o0:S(890,212,66),o1:S(912,245,108),o2:S(938,285,140),o3:S(955,325,162),f0:S(949,362,170)};
  const p={n0:S(917,199,0),n1:S(945,227,0),n2:S(986,270,0),n3:S(1017,306,0),n4:S(1026,327,0),n5:S(1013,350,0),
    i0:S(903,203,40),i1:S(931,236,118),i2:S(975,280,108),i3:S(1013,318,90),i4:S(1023,331,48),
    v0:S(897,208,58),v1:S(925,257,136),v2:S(957,300,156),v3:S(984,320,142),v4:S(1017,341,66),
    k1:S(1009,371,86),k2:S(960,447,126),k3:S(925,488,134),...O};
  add('tampa_dianteira','branco',pecaDupla(p,[['n0','i0','i1','n1'],['n1','i1','i2','n2'],['n2','i2','i3','n3'],['n3','i3','i4','n4'],['i0','v0','v1','i1'],['i1','v1','v2','i2'],['i2','v2','v3','i3'],['i3','v3','v4','i4'],
    ['v0','o0','o1','v1'],['v1','o1','o2','v2'],['v2','o2','o3'],['v2','o3','f0'],['v2','f0','k2','v3'],['v3','k2','k1','v4'],['f0','k3','k2'],['n4','i4','v4','n5'],['v4','k1','n5']],
    [[['v0','v1','v2','v3','v4'],3],[['i0','i1','i2','i3','i4'],2.4]],{n0:9,i0:9,v0:9,o0:9,f0:3,k3:9,n4:3,i4:3}),34);
  add('linha_tampa_dianteira','preto',riscos([['n0','i0','v0','o0'],['o0','o1','o2','o3','f0','k3'],['k3','k2','k1','n5']].map(l=>risca(p,l,{n0:9,i0:9,v0:9,o0:9,f0:3,k3:9}))),50);
  add('vinco_tampa_dianteira','preto',riscos([['v0','v1','v2','v3','v4','n5'],['i0','i1','i2','i3','i4','n4']].map(l=>risca(p,l,{v0:9,i0:9,n4:3,i4:3}))),50);
  /* ---------- Protetor de pernas: C meio, R quina do túnel, lado, rasgo, F dobra da asa, E aba de dentro ---------- */
  const q={...O,c0:S(828,232,0),c1:S(832,262,0),c2:S(848,300,0),c3:S(844,332,0),c4:S(798,367,0),c5:S(735,418,0),c6:S(690,437,0),
    r0:S(858,224,54),r1:S(862,262,64),r2:S(880,302,82),r3:S(898,352,116),r4:S(800,392,62),r5:S(738,425,52),r6:S(687,441,62),
    s3:S(861,435,142),s4:S(832,449,116),s5:S(771,481,98),s6:S(712,463,106),g3:S(838,470,140),g4:S(805,496,120),
    f1:S(922,402,170),f2:S(873,473,168),f3:S(814,563,162),t:S(818,632,160),e1:S(925,489,134),e2:S(880,560,128),e3:S(848,606,132),
    h0:S(718,506,107),h1:S(752,575,128),h2:S(778,601,142)};
  const cq={o0:9,c0:9,r0:9,t:9,e1:9,h0:9,s5:3,s3:2,g4:2,c6:9,r6:9,s6:9,f0:3};
  add('protetor_pernas','preto',pecaDupla(q,[['c0','r0','r1','c1'],['c1','r1','r2','c2'],['c2','r2','r3','c3'],['c3','r3','r4','c4'],['c4','r4','r5','c5'],['c5','r5','r6','c6'],
    ['r0','o0','o1','r1'],['r1','o1','o2','r2'],['r2','o2','o3','r3'],['r3','o3','f0'],['r3','f0','f1','s3'],['r3','s3','s4','r4'],['r4','s4','s5','r5'],['r5','s5','s6','r6'],
    ['s3','f1','f2','g3'],['g3','f2','f3','g4'],['s5','g4','h1','h0'],['g4','f3','h2','h1'],['f3','t','h2'],['s5','h0','s6'],['f0','e1','f1'],['f1','e1','e2','f2'],['f2','e2','e3','f3'],['f3','e3','t']],
    [[['r2','r3','r4','r5','r6'],1.6],[['f0','f1','f2','f3','t'],3],[['s6','s5','g4','g3'],2],[['s3','s4','s5'],2]],cq),34);
  add('linha_protetor','preto',riscos([['c0','r0','o0'],['e1','e2','e3','t','h2','h1','h0','s6','r6','c6'],['s3','s4','s5','g4','g3','s3']].map(l=>risca(q,l,cq))),50);
  add('vinco_protetor','preto',riscos([['f0','f1','f2','f3','t'],['r2','r3','r4','r5','r6'],['s6','s5']].map(l=>risca(q,l,cq))),50);
  /* ---------- Carenagem pintada: U borda do banco, V vinco de cima, B barriga, L borda de baixo ---------- */
  const w={u0:S(116,219,22),u1:S(150,216,42),u2:S(190,224,74),u3:S(242,241,100),u4:S(308,262,110),u5:S(355,276,113),u6:S(440,310,112),u7:S(540,347,106),u8:S(588,374,98),u9:S(627,404,88),
    a1:S(126,229,46),a2:S(197,253,104),a3:S(247,277,126),a4:S(308,303,137),a5:S(355,322,140),a6:S(457,357,137),a7:S(540,382,130),a8:S(607,408,121),a9:S(657,437,112),
    d2:S(233,275,124),d3:S(206,289,114),d4:S(290,327,134),d5:S(355,357,138),d6:S(455,392,134),d7:S(540,411,127),d8:S(607,428,119),
    l1:S(176,282,72),l2:S(204,307,86),l3:S(288,362,120),l4:S(322,369,128),l5:S(354,397,129),l6:S(402,422,125),l7:S(500,424,125),l8:S(585,432,117),t:S(686,440,96)};
  const cw={u0:9,u9:3,t:9,l1:9,a1:9,d2:9,l2:3,l6:3};
  const curvo=(l,k=cw)=>risca(w,l,k);
  add('carenagem_lateral','branco',pecaDupla(w,[['u0','u1','a1'],['u1','u2','a2','a1'],['u2','u3','a3','a2'],['u3','u4','a4','a3'],['u4','u5','a5','a4'],['u5','u6','a6','a5'],['u6','u7','a7','a6'],['u7','u8','a8','a7'],['u8','u9','a9','a8'],['u9','t','a9'],
    ['a2','a3','d2'],['a1','a2','d2'],['a3','a4','d4','d2'],['a4','a5','d5','d4'],['a5','a6','d6','d5'],['a6','a7','d7','d6'],['a7','a8','d8','d7'],['a8','a9','d8'],['d2','d4','d3'],['l1','d3','l2'],['d3','d4','l3','l2'],['d4','d5','l5','l4'],['d4','l4','l3'],
    ['d5','d6','l6','l5'],['d6','d7','l7','l6'],['d7','d8','l8','l7'],['d8','a9','t','l8']],
    [[['a2','a3','a4','a5','a6','a7','a8','a9'],2.2],[['a1','a2'],1.5]],cw),34);
  add('linha_carenagem','preto',riscos([['a1','u0','u1','u2','u3','u4','u5','u6','u7','u8','u9','t'],['l1','l2','l3','l4','l5','l6','l7','l8','t'],['a1','d2','d3','l1']].map(l=>curvo(l))),50);
  add('vinco_carenagem','preto',riscos([['a2','a3','a4','a5','a6','a7','a8','a9']].map(l=>curvo(l))),50);
  /* ---------- Tampa lateral preta ---------- */
  const b={l6:w.l6,l7:w.l7,l8:w.l8,t:w.t,m0:S(425,440,118),m1:S(434,460,110),m2:S(473,487,104),m3:S(500,503,101),m4:S(560,512,100),m5:S(620,506,101),m6:S(690,500,104),h0:q.h0,s6:q.s6,n1:S(470,455,122),n2:S(560,470,118),n3:S(640,470,113)},cb={l6:9,h0:9,t:9,s6:9,m6:3};
  add('tampa_lateral','preto',pecaDupla(b,[['l6','l7','n1','m0'],['m0','n1','m2','m1'],['l7','l8','n2','n1'],['n1','n2','m4','m3'],['n1','m3','m2'],['l8','t','n3','n2'],['n2','n3','m5','m4'],['n3','s6','m6','m5'],['t','s6','n3'],['s6','h0','m6']],[],cb),34);
  add('linha_tampa_lateral','preto',riscos([['l6','m0','m1','m2','m3','m4','m5','m6','h0','s6','t']].map(l=>risca(b,l,cb))),50);
  add('parafusos_plasticos','zinco',J(LD.flatMap(s=>[S(700,482,109),S(779,587,140),S(886,331,96)].map(([x,y,z])=>cil([x,y,(z-2)*s],[x,y,(z+3)*s],8,16)))),36);
  /* Parede pintada debaixo da ponta do banco, que é a frente do porta-objetos */
  {const alto=trilho([S(540,344,104),S(600,366,92),S(655,372,66),S(676,357,0)]),baixo=trilho([w.u7,w.u8,w.u9,S(648,402,0)]);
   add('frente_porta_objetos','branco',grade((s,t)=>{const a=mix(-1,1,t),k=1-Math.abs(a),A=alto(k),B=baixo(k);return [mix(A[0],B[0],s),mix(A[1],B[1],s),mix(A[2],B[2],s)*Math.sign(a||1)]},6,40),36)}
  /* ---------- Banco ---------- */
  {const L=(l,z)=>{const m=l.map(([u,v])=>S(u,v,z));return curva(m.map(q=>[q[0],q[1]]).sort((a,b)=>a[0]-b[0]))},T=L([[189,207],[200,198],[217,194],[273,200],[340,214],[387,227],[425,243],[457,255],[490,260],[523,261],[570,262],[607,265],[630,273],[647,283],[673,311],[693,337]],0),
     B=L([[189,212],[240,238],[340,271],[440,302],[540,339],[600,361],[640,371],[665,362],[693,339]],95),x0=S(189,207,0)[0],x1=S(693,337,0)[0],W=curva([[x0,60],[x0+45,92],[x0+140,106],[x0+300,122],[x0+420,124],[x0+560,112],[x1-60,84],[x1-15,56],[x1,34]]),po=(v,k)=>Math.sign(v)*Math.abs(v)**k;
   add('banco','couro',grade((s,t)=>{const x=mix(x0,x1,.5-.5*Math.cos(s*Math.PI)),a=t*2*Math.PI,c=Math.cos(a),n=Math.sin(a),lo=Math.min(B(x),T(x)-3),y=mix(lo,T(x),.5+.5*po(n,.62));return [x,y,W(x)*po(c,.5)*(n>0?1-.12*n:1)]},60,44,{tampa:true}),44);
   const sup=n=>s=>{const x=mix(x0+2,x1,s);return [x,mix(Math.min(B(x),T(x)-3),T(x),.5+.5*po(n,.62)),W(x)*po(Math.sqrt(1-n*n),.5)*(n>0?1-.12*n:1)]};
   const l=n=>Array.from({length:41},(_,i)=>sup(n)(i/40));add('linha_banco','preto',J(riscos([l(-.9)]),tubo(Array.from({length:41},(_,i)=>{const x=mix(x0,x1,i/40);return [x,T(x)+.4,0]}),1.3,{lados:5,passo:400})),50);add('vinco_banco','preto',riscos([l(.72)]),50)}
  /* ---------- Alças ---------- */
  add('alcas','preto',J(LD.map(s=>tubo([S(323,280,136),S(320,277,154),S(312,266,162),S(298,250,164),S(272,235,158),S(240,226,142),S(222,225,124),S(216,238,108),S(215,241,92)].map(p=>[p[0],p[1],p[2]*s]),8,{lados:12,passo:10}))),40);
  /* ---------- Para-lama de trás com o para-barro ---------- */
  {const f=trilho([S(184,327,0),S(168,345,0),S(145,382,0),S(107,440,0),S(58,484,0)]),t=trilho([S(290,364,0),S(228,361,0),S(174,407,0),S(124,453,0),S(62,485,0)]);
   const pt=(s,t0)=>{const a=mix(-1,1,t0),b=Math.abs(a),k=b<.72?0:(b-.72)/.28,p=f(s),q=t(s),w=curva([[0,86],[.3,84],[.7,72],[1,34]])(s);return [mix(p[0],q[0],k),mix(p[1],q[1],k),Math.sign(a)*w*(b<.72?b/.72*.88:.88+.12*Math.sqrt(k))]};
   add('para_lama_tras','preto_fosco',grade(pt,30,34),36);const l=k=>Array.from({length:25},(_,i)=>pt(i/24,.5+.5*k));add('linha_para_lama_tras','preto',riscos([l(1),l(.72)]),50);
   /* capa da roda, por dentro */
   add('capa_roda','preto_fosco',grade((s,t0)=>{const g=mix(.2,1.75,s),a=mix(-1,1,t0),b=Math.abs(a);return [290*Math.cos(g)-(b>.7?0:0),253+(290-(b>.7?(b-.7)*160:0))*Math.sin(g),Math.sign(a)*Math.min(1,b/.7)*62]},24,20),36)}
  /* ---------- Para-lama da frente: capa por cima, botas das bengalas e aba de trás ---------- */
  {const top=trilho([[1426,549,0],[1345,612,0],[1275,645,0],[1210,661,0],[1140,660,0],[1092,640,0]]),bor=trilho([[1415,550,0],[1345,572,0],[1286,566,0],[1200,572,0],[1160,560,0],[1100,570,0]]),w=curva([[0,12],[.12,30],[.35,47],[.6,58],[1,66]]);
   const pt=(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),p=top(s),q=bor(s),k=b<.55?.06*(b/.55)**2:.06+.94*((b-.55)/.45)**1.4;return [mix(p[0],q[0],k),mix(p[1],q[1],k),Math.sign(a)*w(s)*Math.min(1,.98*Math.sin(Math.min(1,b*1.25)*Math.PI/2)+.04*b)]};
   add('paralama_diant','branco',grade(pt,30,36),40);
   /* bota: meia casca em volta da bengala, fechando em cima debaixo da capa */
   const eb=y=>1248-(y-271)*.4986,bt=(s,t)=>{const y=mix(650,494,s),a=mix(-.35,1.35,t)*Math.PI,R=mix(36,30,s);return [eb(y)+R*1.25*Math.cos(a),y+R*.5*Math.cos(a),84+Math.max(-14,R*Math.sin(a))]};
   add('paralama_diant_botas','branco',J(LD.map(s=>grade((a,b)=>{const q=bt(a,b);return [q[0],q[1],q[2]*s]},10,22))),36);
   const ab=trilho([[1092,640,0],[1062,556,0],[1020,455,0],[972,330,0],[930,215,0]]),pa=(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),p=ab(s);return [p[0]+(b>.7?(b-.7)/.3*28:0),p[1]-(b>.7?(b-.7)/.3*8:0),Math.sign(a)*Math.min(1,b/.75)*mix(62,44,s)]};
   add('paralama_diant_aba','preto_fosco',grade(pa,20,24),36);
   const l=(f,k)=>Array.from({length:25},(_,i)=>f(i/24,.5+.5*k));add('linha_paralama_diant','preto',riscos([l(pt,1),l(pt,.02),l(pa,1)]),50);
   const lb=(f)=>Array.from({length:21},(_,i)=>f(i/20));add('linha_paralama_diant_botas','preto',riscos([lb(k=>bt(1,k)),lb(k=>bt(k,0)),lb(k=>bt(k,1))]),50)}
  /* ---------- Tampas do guidão, de frente e de trás ---------- */
  const g={t1:[912,1075,0],l1:CANTO.farol.l1,l3:CANTO.farol.l3,y1:[1002,892,0],n1:[962,864,0],x1:[776,1003,0],z1:[800,925,0],z2:[838,836,0],
    t2:[893,1060,98],lc:CANTO.farol.lc,lb:CANTO.farol.lb,y2:[966,888,72],n2:[936,858,52],s:[884,850,56],x2:[790,1002,100],z3:[814,930,74],z4:[850,838,38],
    ot:[872,1030,192],of:[906,992,192],ob:[858,956,188],or:[812,990,192]};
  const cg={ot:3,of:3,ob:3,or:3,n1:9,z2:9,n2:3,s:3,z4:3,lc:9};
  add('capa_guidao','branco',pecaDupla(g,[['t1','l1','lc','t2'],['t2','lc','of','ot'],['l3','lb','y2','y1'],['lb','lc','of'],['lb','of','ob'],['y2','lb','ob'],['y1','y2','n2','n1'],['y2','s','n2'],['y2','ob','s'],['ob','or','z3'],['or','x2','z3'],['x2','x1','z1','z3'],['z3','z1','z2','z4'],['z3','z4','s'],['ob','z3','s'],['t2','ot','or','x2']],
    [[['t1','t2','x2','x1'],2.4],[['l1','lc','lb','l3'],3],[['t2','ot'],1.4]],cg),34);
  add('linha_guidao','preto',riscos([['l1','lc','lb','l3'],['n1','n2','s','z4','z2'],['t1','t2','x2','x1'],['ot','of','ob','or','ot']].map(l=>risca(g,l,cg))),50);
  add('vinco_guidao','preto',riscos([['lc','of'],['t2','ot']].map(l=>risca(g,l,cg))),50);
}
