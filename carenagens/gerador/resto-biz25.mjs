// O que muda na Biz 125 de 2025 em diante em relação a resto-biz.mjs: roda de liga com cinco raios em Y, corrente à mostra com guarda em cima, comandos dentro da capa do farol.
// Tudo em mm, medido nas fotos oficiais de fotobiz.mjs.
import {curva,tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,suave,soma,sub,uni,cruz,norma} from './geo.mjs';
import {EIXO_T,EIXO_D} from './resto-biz.mjs';
const Zd=[0,0,1],TAU=2*Math.PI,LD=[1,-1],J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
export const FORA=/^(comando|botao|botoes|manopla|guidao|manete|reservatorio_freio|roda_|capa_corrente|cubo_diant_ex|pisca_|paralama_interno|escape$|ponteira|boca_escape|escape_curva|protetor_escape|paraf_protetor|descanso_central|cavalete|paraf_cavalete|mola_cavalete)/;
function roda(c,e,l,giro,seis){
  const pf=[[e+2,-l+3],[e+4,-l+1.5],[e+4,-l-.6],[e+1,-l-1.2],[e-5,-l+1],[e-9,-l+4],[e-12,-l+8],[e-15,-l+12],[e-17,-6],[e-18,0],[e-17,6],[e-15,l-12],[e-12,l-8],[e-9,l-4],[e-5,l-1],[e+1,l+1.2],[e+4,l+.6],[e+4,l-1.5],[e+2,l-3]],m=J(torno(c,Zd,pf,144)),R=e-14;
  /* contorno de um raio, medido na foto da roda da frente: [raio, ângulo]; perto do aro ele abre em dois */
  const RAIO=[[34,72],[60,39],[81,27],[104,30,0],[130,38.5],[176,47.5],[196,52],[212,57.5,1],[212,50.5,1],[190,48],[172,43.5],[150,38],[137,35,1],[156,37.2],[183,39],[205,42],[212,45,1],[212,31,1],[180,29.5],[156,27.6],[128,22],[108,16],[84,3],[67,-11],[54,-29],[32,-40]],kr=v=>v<100?v:100+(v-100)*(R-100)/(204-100);
  if(seis){ /* seis raios retos e cheios, um pouco mais finos no meio, com uma nervura no centro */
    const fio=[[30,-15],[44,-12.5],[70,-10.5],[R*.6,-9.5],[R*.85,-10],[R-6,-13],[R+3,-19]],vira=(p,g)=>{const a=g*Math.PI/180;return [c[0]+p[0]*Math.cos(a)-p[1]*Math.sin(a),c[1]+p[0]*Math.sin(a)+p[1]*Math.cos(a)]};
    for(let i=0;i<6;i++){const g=giro+60*i,d=[...fio,...fio.map(([r,w])=>[r,-w]).reverse()];m.junta(placa(d.map(p=>vira(p,g)),-10,10,{passo:9,ch:4.5}));m.junta(placa([[34,-4],[R,-3.4],[R,3.4],[34,4]].map(p=>vira(p,g)),-13,13,{passo:12,ch:3}))}}
  else for(let i=0;i<5;i++)m.junta(placa(RAIO.map(([r,a,q])=>{const g=(a+giro+72*i)*Math.PI/180,p=[c[0]+kr(r)*Math.cos(g),c[1]+kr(r)*Math.sin(g)];return q?[...p,1]:p}),-10,10,{passo:9,ch:4}));
  return m.junta(torno(c,Zd,[[16,-34],[36,-33],[42,-24],[44,-10],[44,10],[42,24],[36,33],[30,35],[26,30],[16,30]],64));
}
export const rodaSeis=q=>q==='d'?roda(EIXO_D,218,25,0,1):roda(EIXO_T,180,29,8,1);
const valvula=(c,e)=>J(cil([c[0]-e*.94+10,c[1]+e*.3,0],[c[0]-e*.94+44,c[1]+e*.3-10,0],4.2,12,3.6));
/* Escapamento medido na foto do lado direito: o corpo sobe para trás e afina até a curva da frente. capa: a chapa de proteção de cada ano */
export const ESCAPE25=[[-128,297,190,43],[-112,295,190,46],[-50,286,190,47.5],[40,271,189,47],[160,254,187,42],[272,238,184,36],[360,226,180,29],[440,217,174,21],[510,207,167,15],[575,195,158,13]];
export function escapeBiz(add,capa,parafusos,ei=ESCAPE25,mat='preto_fosco'){
  const k=ei.length-1,[cx,cy,cz,rr]=[0,1,2,3].map(c=>curva(ei.map((p,i)=>[i/k,p[c]])));
  const EE=(s,g,f=0,ex=0)=>{const d=uni([cx(Math.min(1,s+.02))-cx(Math.max(0,s-.02)),cy(Math.min(1,s+.02))-cy(Math.max(0,s-.02)),0]),r=rr(s)+f;return [cx(s)+d[0]*ex-d[1]*r*Math.sin(g),cy(s)+d[1]*ex+d[0]*r*Math.sin(g),cz(s)+r*.94*Math.cos(g)]};
  add('escape',mat,J(grade((s,t)=>EE(s,t*TAU),70,56)),46);
  add('ponteira',mat,J(grade((s,t)=>EE(0,t*TAU,-10*s**2,-10*Math.sin(s*Math.PI/2)),8,56),grade((s,t)=>EE(0,t*TAU,mix(-10,-15,s),-10+4*s),4,56),grade((s,t)=>EE(0,t*TAU,mix(-15,-27,s),-6+1*s),4,56)),40);
  add('boca_escape','furo',J(grade((s,t)=>EE(0,t*TAU,mix(-24,-42.9,s),-4.6),1,56),torno([-130,299,192],uni([-1,.14,0]),[[12,-12],[12,9],[10,9],[10,-12]],28)));
  add('escape_curva','preto_fosco',tubo([[ei.at(-1)[0]-9,ei.at(-1)[1]+1,ei.at(-1)[2]+1],[ei.at(-1)[0]+15,ei.at(-1)[1]-1,ei.at(-1)[2]-6],[626,192,140],[668,193,130],[716,194,116],[750,191,100],[786,188,78],[812,196,56],[822,208,38],[812,224,24],[794,238,16]],13,{lados:24,passo:8}),60);
  add('protetor_escape',capa[1],capa[0],13);
  add('paraf_protetor','zinco',J(...parafusos.map(([c,n])=>torno(c,n,[[14,-6],[14,.4],[11.6,1.2],[10.6,-.4],[8.6,-.4],[8,2.6],[5,3.4],[4.4,1.6],[0,1.6]],28))),34);
}
/* Cavalete central aberto, com a travessa, as sapatas, a alavanca do pé e a mola; o descanso lateral fica recolhido */
export function descansosBiz(add){
  const pe=s=>[[438,152,46*s],[442,128,50*s],[446,96,56*s],[456,56,76*s],[469,12,101*s]];
  add('descanso_central','preto_brilho',J(...LD.map(s=>tubo(pe(s),11,{lados:20,passo:8})),cil([436,152,-72],[436,152,72],13,24),tubo([[446,97,-56],[446,97,56]],8,{lados:16}),
    ...LD.map(s=>placa(contorno([[448,0],[486,3],[500,15],[497,27],[488,25],[482,14],[452,11]],3),101*s-13,101*s+13,{ch:2})),tubo([[467,20,-101],[420,20,-108],[330,24,-124],[308,25,-128]],8.5,{lados:18,passo:8}),placa(contorno([[380,20],[462,20],[454,62],[446,60],[428,34]],3),-112,-106,{ch:1}).move(([x,y,z])=>[x,y,z+(y-20)*.55+(460-x)*-.05]),
    ...LD.map(s=>placa(contorno([[408,196],[470,196],[466,150],[450,134],[426,134],[412,152]],6),58*s-3,58*s+3,{ch:1.4}))),36);
  add('mola_central','mola_aco',J(tubo(Array.from({length:15*14+1},(_,i)=>{const t=i/(15*14),w=t*15*TAU;return [mix(428,447,t)+6.5*Math.cos(w),mix(168,98,t),80-4*t+6.5*Math.sin(w)]}),1.8,{lados:6,passo:99}),tubo([[452,82,62],[452,84,76],[447,92,76]],2.4,{lados:8})),60);
  const a=[520,148,-108],c=[322,132,-150],d=uni(sub(c,a)),q=t=>soma(a,d,t),L=norma(sub(c,a));
  add('cavalete','preto',J(placa(contorno([[506,164],[534,164],[534,132],[506,132]],5),-114,-98,{ch:2}),tubo([q(0),q(40),q(L-30),q(L)],w=>mix(10,7.6,w),{lados:20}),placa(contorno([[-24,-15],[0,-19],[22,-12],[26,0],[18,13],[0,17],[-22,11]],4),-3,3,{ch:1.2}).move(p=>[c[0]+p[2],c[1]+p[0]*.7,c[2]-4+p[1]])),36);
  add('paraf_cavalete','zinco',parafuso([520,148,-114],[0,0,-1],9,7));
}
export function restoBiz25({poe,troca={},capa,parafusos,ei,guidao}){
  const out=[],add=(id,mat,m,a)=>out.push(poe('r_'+id,troca[id]||mat,m,a)),cd=EIXO_D,ct=EIXO_T;
  escapeBiz(add,capa,parafusos,ei);descansosBiz(add);
  add('roda_diant_ex','roda',roda(cd,218,25,0),36);add('roda_tras_ex','roda',roda(ct,180,29,7),36);
  add('valvula_d_ex','borracha',valvula(cd,218));add('valvula_t_ex','borracha',valvula(ct,180));
  /* corrente à mostra, com a guarda por cima */
  const cz=-62,rc=34*12.7/TAU,rp=14*12.7/TAU,cy=ct[1],pn=[503,261],cor=[];for(let i=0;i<68;i++){const g=(i+.5)/68*TAU;cor.push([(rc+(i%2?4.5:-4))*Math.cos(g),cy+(rc+(i%2?4.5:-4))*Math.sin(g)])}
  add('coroa','inox',chapa(cor,[circulo(0,cy,30,36),...Array.from({length:4},(_,i)=>circulo(47*Math.cos(i/4*TAU+.4),cy+47*Math.sin(i/4*TAU+.4),8,18))],cz-3,cz+3));
  const D=Math.hypot(pn[0],pn[1]-cy),th=Math.atan2(pn[1]-cy,pn[0]),al=Math.acos((rc-rp)/D),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const g=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)])}};
  arco([0,cy],rc,th+al,th+TAU-al);arco(pn,rp,th-al,th+al);cam.push(cam[0]);const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));
  const tot=ac.at(-1),nl=Math.round(tot/12.7/2)*2,pt=k=>{const d=(k%nl)/nl*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]},co=new Malha();
  for(let i=0;i<nl;i++){const a=pt(i),b=pt(i+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),el=[];for(const [o,g0] of [[a,Math.PI/2],[b,-Math.PI/2]])for(let k=0;k<=4;k++){const w=g+g0+k/4*Math.PI;el.push([o[0]+5.2*Math.cos(w),o[1]+5.2*Math.sin(w)])}const z=i%2?6:4;co.junta(chapa(el,[],cz-z-1.4,cz-z)).junta(chapa(el,[],cz+z,cz+z+1.4)).junta(cil([a[0],a[1],cz-7.6],[a[0],a[1],cz+7.6],3.6,6))}
  add('corrente','aco_escuro',co,30);
  add('guarda_corrente','preto',J(placa(contorno([[-96,316],[-40,334],[40,340],[150,338],[300,326],[430,316],[430,296],[300,304],[150,312],[60,312],[0,306],[-50,300]],5),-86,-80,{passo:12,ch:2}),placa(contorno([[-40,334],[40,340],[150,338],[300,326],[430,316],[430,311],[300,320],[150,332],[40,334],[-40,328]],4),-82,-50,{passo:14,ch:1})),36);
  /* guidão: manopla, punho do acelerador, comandos e manete dentro da boca da capa do farol */
  for(const s of LD){
    const b=[829,1016,179*s],a=[772,1003,342*s],d=uni(sub(a,b)),N=norma(sub(a,b)),x=uni(cruz(d,[0,1,0])),y=cruz(d,x),at=(t,r,g)=>soma(soma(soma(b,d,t),x,r*Math.cos(g)),y,r*Math.sin(g)),t0=26,L=N-t0-12;
    add('manopla'+s,'borracha',J(grade((u,v)=>{const t=u*L,g=v*TAU;let r=15.6;if(t<5)r=17.4;else if(t>L-4)r=17;else{const w=((t+(Math.sin(g*2)>0?1:-1)*Math.abs(Math.sin(g))*7)/17)%1;r+=1.5*suave(.08,.2,Math.abs(w-.5))}return at(t0+t,r,g)},110,56),torno(soma(b,d,t0+L-1),d,[[15,0],[18.6,1],[19.4,4],[19,11],[15,15],[6,16.5],[0,16]],36)),40);
    add('punho'+s,'preto',J(torno(soma(b,d,4),d,[[0,8],[19,8],[21,10],[21,20],[18,24],[14,24]],40),cil(soma(b,d,-4),soma(b,d,12),11,20)),40);
    if(guidao){guidao(add,s);continue}
    add('comandos'+s,'preto',J(caixa([894,996,182*s],[26,38,16],5),caixa([900,968,180*s],[34,36,24],6),tubo([[878,970,196*s],[874,946,192*s],[882,930,166*s],[880,918,116*s],[882,908,74*s],[892,902,46*s]],5,{lados:12}),tubo([[892,975,198*s],[886,946,194*s],[894,922,160*s],[892,907,112*s],[892,898,72*s],[902,892,46*s]],4.4,{lados:12})),36);
    add('suporte_manete'+s,'fundido_liso',J(placa(contorno([[880,1006],[912,1000],[914,984],[896,976],[878,988]],4),s>0?192:-206,s>0?206:-192,{ch:2}),parafuso([898,1000,200*s],[0,1,0],6,5)),34);
    add('manete'+s,'preto_brilho',J(tubo([[898,990,204*s],[904,986,240*s],[896,981,290*s],[880,977,325*s],[873,974,338*s]],q=>mix(8,5.6,Math.min(1,q*1.4)),{lados:16,passo:5}),torno([875,975,332*s],[-.35,-.1,s*.9],[[4,0],[8,3],[10,8],[9.4,13],[5,17],[0,18]],24)),44);
/* as teclas ficam com a capa do guidão, em plasticos-biz25.mjs */
  }
  return out;
}
