// O que não é carenagem na CG 125 Fan de 2009. A frente, as rodas, a balança e o quadro são os da Fan 2008 (resto-cg125.mjs), 10 mm mais para a frente; o que mudou é feito aqui:
// motor de comando no cabeçote, escapamento preto com protetor cromado, banco, lanterna, alças de aço, piscas retangulares e para-barro. Nada daqui se toca na tela.
import {tubo,cil,torno,placa,caixa,grade,contorno,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq} from './plasticos-titan160.mjs';
import {resto125} from './resto-cg125.mjs';
import {RB09,vira} from './plasticos-fan125-2009.mjs';
import {motor} from './motor.mjs';
const TAU=2*Math.PI,LD=[1,-1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},nome=s=>s>0?'_d':'_e';
const SAI=/^r_(motor_|escape|boca_escape|flange_escape|protetor_escape|fresta_escape|rasgo_protetor|paraf_protetor|suporte_escape|paraf_escape|banco|alca|lanterna|refletor_|para_barro|pisca_|fundo_|pedal_partida|suporte_motor|chapa_eixo_e|paraf_chapa_eixo|suporte_garupa|pedaleira_garupa|haste_espelho|espelho|cabos)/;
const FRENTE=/^r_(cabos|guidao|manopla|punho|botoes|suporte_manete|manete|haste_espelho|espelho)/;
const PAINEL=/^r_(painel_|mostrador|ponteiro|chave_|suporte_painel)/;
/* o guidão de 2009 dobra mais perto do painel e tem o punho mais comprido: leva a largura da peça da 2008 para a dela */
const PUNHO=curva([[0,0],[60,60],[134,113],[180,150],[226,188],[288,244],[373,370],[420,417]]);
export function resto09({poe}){
  const out=resto125({poe}).filter(p=>!SAI.test(p.id)),add=(id,mat,m,a)=>out.push(poe('r_'+id,mat,m,a));
  /* farol de 2009: espelho de facetas em quadros, com friso só embaixo */
  {const i=out.findIndex(p=>p.id==='r_farol_refletor');if(i>=0)out.splice(i,1);add('farol_refletor','polido',grade((s,t)=>{const r=mix(15,81,s),g=t*TAU,z=r*Math.cos(g),y=r*Math.sin(g),l=Math.floor((y+91)/26),c=Math.floor((z+91)/20+(l%2)*.5),u=((z+91)/20+(l%2)*.5)%1-.5,v=((y+91)/26)%1-.5,b=suave(0,.15,s)*(1-suave(.95,1,s)),k=((c*7+l*3)%5-2)*3.2;return [1113+50*s**2+b*(k*u+9*u*u+((c+l)%2?7:-7)*v*.8),866+y,z]},44,240),14)}
  espelhos(add);cabos(add);
  for(const p of out){let x=1e9;for(let i=0;i<p.pos.length;i+=3)x=Math.min(x,p.pos[i]);if(x>780||FRENTE.test(p.id))for(let i=0;i<p.pos.length;i+=3){p.pos[i]+=10;p.pos[i+1]+=6}
    const mao=/^r_(guidao|manopla|punho|botoes|suporte_manete|manete|cabos)/;if(mao.test(p.id))for(let i=1;i<p.pos.length;i+=3){const z=p.pos[i+1];p.pos[i]+=20*suave(100,190,Math.abs(z));p.pos[i+1]=Math.sign(z)*PUNHO(Math.abs(z))}
    /* a chapa do quadro passa mais à frente do cabeçote que na 2008: deixa o cano do escape sair (medido na foto oficial) */
    if(p.id==='r_quadro')for(let i=0;i<p.pos.length;i+=3){const y=p.pos[i+1],x=p.pos[i];if(y>410&&y<700&&x>780){const at=curva([[410,804],[455,817],[500,832],[549,839],[600,838],[650,822],[700,812]])(y),fr=curva([[410,855],[455,878],[500,900],[549,926],[600,950],[650,976],[700,995]])(y);p.pos[i]+=18*suave(410,455,y)*(1-suave(640,700,y))*lim((fr-x)/(fr-at),0,1.1);if(p.pos[i+2]>0)p.pos[i+2]*=1-.8*suave(425,465,y)*(1-suave(500,540,y))}}
    /* a chapa da coluna acaba dentro da boca do tanque, sem furar a borda dele */
    if(p.id==='r_quadro')for(let i=0;i<p.pos.length;i+=3)if(p.pos[i]>860&&p.pos[i+1]>742&&Math.abs(p.pos[i+2])>20)p.pos[i+1]=742+(p.pos[i+1]-742)*.12;
    if(PAINEL.test(p.id))for(let i=0;i<p.pos.length;i+=3){p.pos[i]=1053+(p.pos[i]-1053)*.82;p.pos[i+1]=1000+(p.pos[i+1]-1017)*.82;p.pos[i+2]*=.82}if(/^r_farol_/.test(p.id))for(let i=1;i<p.pos.length;i+=3)p.pos[i]-=9;if(/^r_pedaleira_[de]$/.test(p.id))for(let i=0;i<p.pos.length;i+=3)p.pos[i]+=16}
  out.push(...motor(690,345,'motor-modelo-2009.js',/^(carburador|tampa_carb|cuba|parafusos_cuba|parafuso_dreno_cuba|afogador|alavanca_afogador|placa_afogador|bracadeira|parafuso_lenta|tubo_ar|parafusos_tubo_ar|medidor_oleo|cachimbo|cabo_vela)$/).filter(p=>!/pedal/.test(p.id)).map(p=>/cachimbo|cabo_vela/.test(p.id)?{...p,mat:'borracha'}:/tampa_pinhao$/.test(p.id)?{...p,mat:'fundido'}:p));
  /* chapa que prende a frente do motor ao quadro: desce rente à carcaça e pega as duas orelhas dela, a de cima em (782,401) e a de baixo em (751,260), com um parafuso comprido em cada uma */
  for(const s of LD)add('suporte_motor'+nome(s),'preto',J(placa(contorno([[857,440],[834,444],[812,430],[792,417],[775,414],[767,402],[775,389],[796,387],[809,372],[813,345],[808,312],[795,289],[772,276],[747,274],[737,261],[745,247],[772,249],[802,264],[819,290],[826,325],[833,366],[846,396],[857,425]],5),s>0?34:-40,s>0?40:-34,{passo:12,ch:1.5}),...[[836,421],[818,380]].map(([x,y])=>parafuso([x,y,40*s],[0,0,s],8,6))),34);
  add('paraf_motor_quadro','zinco',J(...[[782,401,20],[751,260,26]].flatMap(([x,y,z])=>[cil([x,y,-40],[x,y,40],5,16),...LD.flatMap(s=>[cil([x,y,z*s],[x,y,34*s],9,20),parafuso([x,y,40*s],[0,0,s],9,7)])])),34);
  /* buzina redonda no meio do garfo, com o suporte */
  for(const p of out)if(p.id==='r_coroa')p.mat='zinco';
  add('buzina','preto',J(torno([1112,730,0],[1,0,0],[[0,-22],[30,-22],[40,-14],[41,2],[38,6],[34,6],[32,1],[20,-1],[18,4],[0,5]],48),placa([[-14,0,2],[14,0,2],[14,60,2],[-14,60,2]],0,3,{ch:.6}).move(([z,y,x])=>[1090-x,735+y,z])),36);
  /* abertura em U da chapa da coluna, com a beirada dobrada e o olhal no meio */
  for(const s of LD){const U=(k,w)=>[907+w*Math.cos(k),630+(k<0||k>Math.PI?w*1.25*Math.sin(k):w*.35*Math.sin(k)),44.5*s],g=t=>mix(Math.PI*.98,Math.PI*2.02,t);
    add('chapa_abertura'+nome(s),'furo',grade((u,t)=>{const p=U(t*TAU,31*u);return [p[0],p[1],43.6*s]},3,40),30);
    add('chapa_beirada'+nome(s),'preto_brilho',J(tubo(Array.from({length:24},(_,i)=>U(g(i/23),32)),3.4,{lados:10,passo:6}),tubo(Array.from({length:16},(_,i)=>U(g(i/15),15)),3,{lados:10,passo:6})),50)}
  escape(add);banco(add);traseira(add);
  for(const s of LD){pisca(add,'diant'+nome(s),[1159,846,177*s],s,1);pisca(add,'tras'+nome(s),[-192,739,167*s],s,-1);
    add('pisca_haste_diant'+nome(s),'preto',J(tubo([[1090,846,88*s],[1118,846,100*s],[1140,846,120*s],[1150,846,140*s]],11,{lados:18,passo:6}),torno([1090,846,90*s],[0,0,s],[[17,0],[17,6],[12,8]],24)),40);
    add('pisca_haste_tras'+nome(s),'preto',cil([-186,741,60*s],[-186,741,130*s],12,20),40)}
  /* suporte preto do pivô da balança e estribo da garupa: tubo que desce da mola até a pedaleira */
  add('chapa_eixo_e','preto',placa(contorno([[486,312],[494,340],[486,372],[466,388],[438,390],[418,360],[420,326],[440,314]],6),-108,-100,{passo:9,ch:3}),36);
  add('paraf_chapa_eixo','inox',parafuso([464,344,-108],[0,0,-1],15,9),34);
  for(const s of LD){add('suporte_garupa'+nome(s),'preto_brilho',tubo([[140,452,104*s],[180,420,112*s],[232,352,118*s],[250,318,122*s]],9,{lados:16,passo:6}),50);add('pedaleira_garupa'+nome(s),'borracha',J(torno([250,316,122*s],[0,0,s],[[0,0],[13,0],[15,4],[15,30],[13,32],[15,34],[15,64],[13,66],[15,68],[15,98],[12,104],[0,104]],24)),36)}
  return out;
}

/* ---------- Espelhos de 2009: caixa de cantos marcados, com o lado de fora mais alto, e haste reta que entra no canto de baixo ---------- */
function espelhos(add){
  for(const s of LD){const n=nome(s),V=16*Math.PI/180,O=[868,1209,264],liso=contorno([[0,-6],[1,6],[13,50],[20,63],[31,69],[146,71],[157,68],[161,57],[165,2],[161,-8],[149,-13],[46,-31],[30,-33],[11,-20]],3),N=liso.length,mc=[84,19];
    const E=(w,h,f)=>[O[0]-w*Math.sin(V)-f*Math.cos(V)+h*.08,O[1]+h,(O[2]+w*Math.cos(V)-f*Math.sin(V))*s],p0=[893,1052,186*s],q=v=>liso[Math.round(v*N)%N];
    add('haste_espelho'+n,'preto_brilho',J(tubo([[893,1056,186*s],[892,1078,181*s],[890,1106,183*s],[887,1124,193*s],[880,1150,228*s],E(5,-20,-9),E(16,-10,-9)],5,{lados:14,passo:6}),torno(p0,[0,1,0],[[10,-4],[12,-2],[12,12],[9,15],[8,30],[6,34]],20)),40);
    add('espelho_capa'+n,'preto',J(grade((u,v)=>{const p=q(v),k=u<.14?0:(u-.14)/.86,h=u<.14?u/.14*8:8+17*Math.sin(k*Math.PI/2)**.8,e=1-Math.cos(k*Math.PI/2);return E(mix(p[0],mc[0],e),mix(p[1],mc[1],e),-h)},16,N),grade((u,v)=>{const p=q(v),k=mix(1,.94,u);return E(mc[0]+(p[0]-mc[0])*k,mc[1]+(p[1]-mc[1])*k,u>.6?1.6:0)},3,N)),50);
    add('espelho'+n,'espelho',grade((u,v)=>{const p=q(v),k=.945*u;return E(mc[0]+(p[0]-mc[0])*k,mc[1]+(p[1]-mc[1])*k,1.4)},1,N))}
}
/* cabos: os da embreagem e do acelerador fazem um arco por cima do guidão e entram embaixo do painel, pelo meio */
function cabos(add){
  const c=(l,r)=>tubo(l,r,{lados:10,passo:8});
  add('cabos','borracha',J(...LD.map(s=>c([[899,1024,249],[918,1030,222],[940,1016,180],[952,990,134],[960,960,92],[966,926,52],[978,892,24],[1000,850,14],[1010,790,20],[980,730,34],[930,700,34]].map(([x,y,z])=>[x,y,z*s]),4.4)),
    c([[880,1004,240],[900,994,212],[936,978,188],[984,946,152],[1020,892,104],[1030,830,64],[1000,760,44],[950,712,36]],3.6),
    c([[898,1008,252],[914,1002,240],[946,984,212],[1010,956,166],[1064,900,96],[1078,830,30],[1062,720,-40],[1040,620,-78],[1030,500,-86],[1040,390,-80],[1080,300,-74],[1140,240,-74],[1210,214,-76],[1300,205,-76]],5),
    c([[1105,955,-59],[1086,900,-60],[1050,800,-66],[1052,680,-72],[1080,560,-70],[1120,440,-66],[1172,340,-68],[1232,284,-70],[1278,268,-70]],4)),70);
}

/* ---------- Pisca: corpo preto e lente âmbar em caixa de cantos redondos ---------- */
function pisca(add,id,c0,s,frente){
  const c=[c0[0],c0[1],c0[2]+5*s],sq=g=>1/(Math.abs(Math.cos(g))**5+Math.abs(Math.sin(g))**5)**.2,F=(k,g,r)=>{const u=46*r*Math.cos(g)*sq(g);return [c[0]+frente*(k-u*.16),c[1]+(25*r*Math.sin(g))*sq(g)*(1-.17*u/46),c[2]+s*u]};
  const casca=(l,n=56)=>grade((u,t)=>{const k=l[Math.round(u*(l.length-1))];return F(k[0],t*TAU,k[1])},l.length-1,n);
  add('pisca_corpo_'+id,'preto',casca([[-30,0],[-30,.52],[-25,.72],[-10,.93],[1,1],[3,1],[3,.95]]),40);
  add('pisca_lente_'+id,'lente_ambar',casca([[2,.97],[14,.96],[19,.92],[22,.85],[23.5,.6],[24.5,0]]),46);
  add('pisca_refletor_'+id,'refletor_pisca',casca([[-12,0],[-6,.45],[4,.9]]),50);
  /* frisos em pé por dentro da lente, com uma faixa lisa em cima */
  add('pisca_fundo_'+id,'fundo_ambar',grade((v,h)=>{const u=mix(-41,41,v),y=mix(-20,20,h)*(1-.17*u/46),fr=1-suave(.62,.72,h),d=Math.abs(((v*17)%1)-.5);return [c[0]+frente*(11-u*.16+fr*7*(d*2-1)),c[1]+y,c[2]+s*u]},170,16),18);
  add('pisca_lampada_'+id,'bulbo',torno([c[0]-8*frente,c[1],c[2]],[frente,0,0],[[5,0],[8,8],[7,12],[0,14]],20),40);
}

/* ---------- Escapamento: curva preta com protetor na frente, silencioso preto e chapa cromada comprida com dois rasgos ---------- */
function escape(add){
  const L=[[814,488,0],[826,485,5],[838,482,24],[850,480,40],[866,476,48],[882,464,48],[894,442,43],[892,414,39],[876,365,34],[850,302,30],[823,246,34],[777,216,60],[707,212,94],[616,216,112],[524,230,118],[440,248,124],[330,268,131],[200,292,140],[60,322,150],[-70,347,157],[-190,371,163]],n=L.length-1,ac=[0];for(let i=1;i<=n;i++)ac.push(ac[i-1]+Math.hypot(...sub(L[i],L[i-1])));
  const C=[0,1,2].map(c=>curva(L.map((p,i)=>[ac[i],p[c]]))),em=t=>C.map(f=>f(t)),T=ac[n],i0=ac[15],rr=curva([[0,14.5],[i0-60,15],[i0,17],[ac[16],26],[ac[17],35],[ac[18],45],[ac[19],51],[T,54]]);
  const E=(t,g,f=0,r=rr(t))=>{const p=em(t),d=uni(sub(em(Math.min(T,t+4)),em(Math.max(0,t-4)))),l=uni(cruz(d,[0,1,0])),u=cruz(l,d),s=l[2]>0?1:-1;return soma(soma(p,l,s*(r+f)*Math.cos(g)),u,(r+f)*Math.sin(g))};
  add('escape_curva','preto_fosco',tubo(Array.from({length:120},(_,i)=>em(i/119*(i0+6))),q=>rr(q*(i0+6)),{lados:32,passo:99}),60);
  const dT=uni(sub(em(T),em(T-6)));
  add('escape','preto_fosco',J(grade((s,t)=>E(mix(i0-4,T,s),t*TAU),60,56),grade((s,t)=>{const k=[[0,0],[3,-.6],[5,-3],[5,-6],[2,-8],[-2,-9]][Math.round(s*5)];return soma(E(T,t*TAU,k[1]),uni(sub(em(T),em(T-6))),k[0])},5,56),torno(em(T),dT,[[46,-2],[42,-3],[38,0],[35,2],[31,2],[28,-1],[24,-5],[17,-6],[13,-4],[11.5,0],[11,7],[9,8],[7.6,7],[7.6,-10]],56)),50);
  add('boca_escape','furo',torno(soma(em(T),dT,-9),dT,[[7.8,0],[0,.01]],24),60);
  /* capa preta do cabo da embreagem: sai do ajustador no motor, passa na frente do cilindro e some atrás da chapa do quadro */
  add('cabo_embreagem','borracha',tubo([[699,438.5,57.6],[724,440,57.6],[749,442,57.6],[772,445,57],[794,448,49],[814,450,31],[834,453,12],[858,458,0]],4.6,{lados:14,passo:5}),50);
  /* flange na saída do cabeçote, com as porcas nos dois prisioneiros: w ao longo da saída, u para cima, z para o lado */
  {const S=(z,u,w)=>[812.5+.966*w+.259*u,488.5-.259*w+.966*u,z],PR=[[20.5,14.7],[-21.5,-7.4]];
    const gira=(m)=>m.move(([z,u,w])=>S(z,u,w));
    add('flange_escape','fundido',J(gira(placa(contorno([[31,17],[27,25],[17,25],[4,22],[-14,18],[-23,9],[-32,-3],[-32,-13],[-25,-18],[-15,-18],[-4,-21],[13,-18],[22,-8]],5),7,13,{ch:1.2})),torno(S(0,0,13),[.966,-.259,0],[[21,0],[20,4],[15,6]],32),...PR.map(([z,u])=>parafuso(S(z,u,13),[.966,-.259,0],6.5,6))),34)}
  /* protetor preto de calor na descida da curva, com a chapa cinza parafusada */
  const a0=ac[7]-6,a1=ac[11]-30,ar=s=>Math.sqrt(Math.max(0,1-(2*s-1)**14));
  add('guarda_curva','preto',J(grade((s,t)=>E(mix(a0,a1,s),mix(-1.9,2.5,t),mix(5,17,suave(0,.12,s)*(1-suave(.88,1,s)))),40,40),...[0,1].map(e=>grade((s,t)=>E(mix(a0,a1,e),mix(-1.9,2.5,t),mix(0,6,s)),2,40))),40);
  const chapa=(s,w,f)=>E(mix(ac[8]-4,ac[10]-6,s),.25+w*.62*ar(s),f);
  add('chapa_curva','grafite',J(grade((s,t)=>chapa(s,mix(-1,1,t),22.5),30,18),...[-1,1].map(e=>grade((s,t)=>chapa(s,e,mix(18,22.5,t)),30,2))),40);
  add('paraf_guarda','zinco',J(...[.22,.78].map(s=>{const o=chapa(s,0,22),d=uni(sub(chapa(s,0,30),o));return J(torno(o,d,[[8,0],[8,2],[6,3]],20),allen(soma(o,d,2),d,4))})),34);
  /* chapa cromada por fora do silencioso, do começo do corpo até quase a ponta, cortada em diagonal atrás */
  const s0=ac[14]+10,s1=T-12,cima=s=>mix(1.25,1.62,suave(0,.8,s)),baixo=s=>mix(-1.05,-.35,suave(.1,.9,s)),ponta=s=>Math.min(1,Math.sqrt(Math.max(0,s/.05)));
  const X=(s,q,f)=>{const m=(cima(s)+baixo(s))/2,h=(cima(s)-baixo(s))/2*ponta(s),t=mix(s0,s1-44*lim((q+1)/2,0,1)*0-70*lim((1-q)/2,0,1)**1.4,s);return E(t,m+h*q,f+3*Math.exp(-(((q-.3)/.13)**2)),Math.max(rr(t),18))};
  add('protetor_escape','cromado',J(grade((s,t)=>X(s,mix(-1,1,t),9),110,36),...[-1,1].map(e=>grade((s,t)=>X(s,e,mix(1,9,t)),110,2)),...[0,1].map(e=>grade((s,t)=>X(e,mix(-1,1,s),mix(1,9,t)),24,2))),40);
  const rasgo=(a,b)=>grade((s,t)=>{const k=mix(a,b,s),w=.115*Math.sqrt(Math.max(0,1-(2*s-1)**10));return X(k,-.14+mix(-w,w,t),9.8)},40,2);
  add('rasgo_protetor','furo',J(rasgo(.2,.5),rasgo(.585,.84)),60);
  add('paraf_protetor','zinco',J(...[[.13,.02],[.54,.02]].map(([s,q])=>{const o=X(s,q,9),d=uni(sub(X(s,q,19),o));return J(torno(o,d,[[13,-1],[13,1.4],[10,2]],28),allen(soma(o,d,1.4),d,6))})),34);
  add('suporte_escape','preto_brilho',J(tubo([[462,320,104],[440,300,112],[424,284,122]],8,{lados:14,passo:6}),placa(contorno([[402,300],[446,296],[440,262],[408,266]],5),118,124,{ch:2})),36);
}

/* ---------- Banco: garupa alta com parede atrás, assento fundo e frente estreita que encosta no tanque ---------- */
function banco(add){
  const T=[[-213,882],[-196,899],[-170,905],[-110,894],[-41,883],[30,871],[88,861],[128,845],[180,816],[245,796],[330,781],[400,781],[448,797],[494,822]],
    B=[[-204,872,88],[-163,866,102],[-110,846,103],[-57,821,103],[10,791,107],[51,777,115],[104,754,128],[143,725,132],[180,692,126],[232,662,121],[300,659,125],[376,664,127],[436,679,119],[468,692,112]],H=[80,96,103,107,110,112,111,107,102,99,97,98,96,72],nn=T.length-1;
  const M={c:T.map(p=>[...p,0]),p:T.map(([x,y],i)=>[x+(i===nn?3:0),y-1.5,H[i]*.55]),h:T.map(([x,y],i)=>i===nn?[507,796,72]:[x+[8,8,4,0,0,0,0,0,0,0,0,2,14][i],y-[7,10,13,14,14,14,14,14,14,13,13,13,14][i],H[i]]),
    s:T.map(([x,y],i)=>i===nn?[496,742,101]:[mix(x,B[i][0],.55)+(i===12?12:0),mix(y,B[i][1],.55),Math.max(H[i]+6,B[i][2]+3)]),b:B};
  add('banco','banco',casco({...linhas(M),vincos:[[seq('b',0,nn),1],[seq('h',0,6),.8]],nivel:4,espelha:true,aba:2.5,fio:0,fora:p=>[(p[0]-180)*.3,p[1]-720,p[2]]}),50);
  const [v,w,z]=[0,1,2].map(c=>curva(B.map((p,i)=>[i/nn,p[c]])));
  add('banco_filete','preto',J(...LD.map(s=>tubo(Array.from({length:64},(_,i)=>{const t=i/63;return [v(t),w(t)-3,(z(t)-3)*s]}),4,{lados:8,passo:40}))),50);
  /* fundo escuro embaixo do banco */
  add('fundo_banco','furo',J(...LD.map(e=>grade((s,t)=>{const x=mix(-165,440,s),i=B.findIndex(p=>p[0]>x),k=(x-B[i-1][0])/(B[i][0]-B[i-1][0]),y=mix(B[i-1][1],B[i][1],k),zz=mix(B[i-1][2],B[i][2],k)-12;return [x,mix(y+9,y-40,t),zz*e]},90,3))),30);
}

const P3=(a,b,k)=>a.map((x,i)=>mix(x,b[i],k));
/* linha lisa por pontos 3D, de 0 a 1 */
const curvas=pts=>{const ac=[0];pts.slice(1).forEach((p,i)=>ac.push(ac[i]+Math.hypot(...p.map((x,e)=>x-pts[i][e]))));const f=[0,1,2].map(e=>curva(pts.map((p,i)=>[ac[i]/ac.at(-1),p[e]])));return t=>f.map(g=>g(t))};
/* ---------- Lanterna, alças de aço, para-barro ---------- */
function traseira(add){
  /* contorno da lente, da ponta de cima até o canto de baixo (traseira reta: y e z; lateral: x) e a linha do meio dela */
  const E=curvas([[-321,873,41],[-309,866,49],[-282,850,61],[-256,834,71],[-229,818,79],[-212,804,83],[-206,790,81.5],[-209,779,72],[-219,771,58]]),C=curvas([[-333,874,0],[-327,862,0],[-314,846,0],[-298,828,0],[-280,811,0],[-262,798,0],[-249,791,0],[-243,788,0]]);
  /* a face de trás é quase plana e os lados viram para a frente, com uma quina suave entre os dois */
  const lente=(o=0,k=1)=>vira(grade((s,t)=>{const v=2*t-1,q=Math.abs(v),c=C(s),e=E(s),h=q**2.6;return [mix(c[0],e[0],h)+o,mix(c[1],e[1],q**2),e[2]*v*k]},44,56));
  const l=lente(),meio=y=>{let i=0;while(i<60&&C(i/60)[1]>y)i++;return C(i/60)[0]},tinge=m=>{m.uv=m.v.map(([x,y,z])=>[Math.sign(z)*(Math.abs(z)+Math.max(0,x-meio(lim(y,789,873)))*.6),1100-y]);return m};
  /* a lente desce em dois pezinhos pela borda do para-barro: nascem dentro da borda de baixo dela, sem vão */
  const pes=(o,k)=>{const m=casco({...linhas({z:[[-228.5+o,784,43+k],[-219+o,784,62-k]],a:[[-236+o,776.5,44+k],[-230+o,776.5,60.5-k]],b:[[-235+o,770,46+k],[-230+o,770,59-k]],c:[[-234+o,764.5+k,49+k],[-230.5+o,764.5+k,56-k]],d:[[-228+o,763+k,49+k],[-226+o,763+k,56-k]]}),vincos:[],cantos:{z0:9,z1:9,d0:9,d1:9},nivel:3,aba:3,fora:()=>[-1,0,0]});return J(m,m.espelhada())};
  add('lanterna','lente_rubi_clara',J(l,pes(0,0)),50);
  /* logo atrás da lente vai um fundo com a mesma curva dela, onde se desenham os refletores, os frisos e os parafusos (adesivos.js) */
  {const f=tinge(lente(1,.994)),q=pes(1,.4);q.uv=q.v.map(([x,y,z])=>[z,1100-y]);add('lanterna_fundo','fundo_lente',J(f,q),50)}
  /* moldura preta: enche o vão entre a lente e a boca da rabeta, em volta e em cima */
  const topoB=t=>[mix(-329,-320,t*t)+2,mix(880,879,t),mix(0,52,t)],topoL=t=>{const v=t,c=C(0),e=E(0);return [mix(c[0],e[0],v**2.6)+1.5,mix(c[1],e[1],v*v),e[2]*v]};
  const mold=grade((s,t)=>{const p=E(s),q=RB09.o(s),d=[q[0]+3,q[1],q[2]-1.2];return [0,1,2].map(i=>mix(p[i]+(i===0?1.5:0),d[i],t)+(i===0?3*Math.sin(Math.PI*t):0))},44,6).junta(grade((s,t)=>[0,1,2].map(i=>mix(topoL(s)[i],topoB(s)[i],t)),20,4)).junta(grade((s,t)=>[0,1,2].map(i=>mix(topoL(1)[i],t<.5?mix(topoB(1)[i],RB09.o(0)[i],t*2):RB09.o(0)[i],s)),4,4));
  /* queixo preto embaixo da lente, que desce em V até o para-barro */
  const fim=t=>{const v=t,c=C(1),e=E(1);return [mix(c[0],e[0],v**2.6)+1.5,mix(c[1],e[1],v*v),e[2]*v]},V=t=>[mix(-243,-207,t**1.5),mix(749,790,t),92*t];
  mold.junta(grade((s,t)=>{const p=fim(s),q=V(s*.86);return [0,1,2].map(i=>mix(p[i],q[i],t)+(i===0?-2.5*Math.sin(Math.PI*t):0))},24,6)).junta(grade((s,t)=>{const p=s<.5?fim(1):P3(fim(1),RB09.o(1),(s-.5)*2),q=V(.86+.14*s);return P3(p,q,t)},6,6));
  add('lanterna_moldura','preto',J(mold,mold.espelhada()),40);
  for(const s of LD)add('alca'+nome(s),'preto_brilho',J(tubo([[-177,867,64],[-176,866,84],[-173,861,104],[-167,863,125],[-158,869,143],[-146,873,157],[-131,872,169],[-109,866,180],[-82,857,187],[-60,847,186],[-45,836,177],[-36,824,164],[-28,810,150],[-21,798,136],[-15,788,118],[-11,781,98]].map(([x,y,z])=>[x,y,z*s]),8.5,{lados:18,passo:6}),torno([-128,866,170*s],[0,-1,0],[[4,0],[4,14],[6,15],[6,20],[0,20]],16)),50);
  const O=[[60,668],[0,700],[-70,732],[-150,741],[-228,752],[-243,736],[-262,700],[-300,640],[-335,580],[-362,535],[-378,512]],I=[[70,640],[10,652],[-50,690],[-110,722],[-160,703],[-195,676],[-230,645],[-268,605],[-305,568],[-340,532],[-366,506]],w=[56,58,60,70,86,92,99,83,67,52,44];
  add('para_barro','preto_fosco',casco({...linhas({c:O.map(p=>[...p,0]),d:O.map((p,i)=>[p[0]+1,p[1]+1+(i===3?14:i===4?20:0),w[i]*.5]),e:O.map((p,i)=>[p[0]+4,p[1]-3+(i===3?30:i===4?36:0),w[i]*.94]),f:O.map((p,i)=>[mix(p[0],I[i][0],.45),mix(p[1],I[i][1],.45),w[i]]),g:I.map((p,i)=>[...p,w[i]-1])}),vincos:[[seq('e',0,10),2.4],[seq('f',4,10),1.5]],cantos:{c10:.5},nivel:3,espelha:true,aba:3,fio:0,fora:p=>[-.6,.6,p[2]*.02]}),36);
  /* saliência larga onde vai a placa */
  add('porta_placa','preto_fosco',J(J(placa([[-78,0,3],[78,0,3],[70,-15,3],[-70,-15,3]],0,7,{ch:2}),placa([[-50,-24,6],[50,-24,6],[44,-150,4],[-44,-150,4]],-3,2,{ch:1.6}),placa([[-4,-92,2],[4,-92,2],[4,-116,2],[-4,-116,2]],0,5,{ch:1})).move(([z,b,h])=>[-243-h*.86+b*.62,728+b*.84-h*.5,z])),34);
  /* forro escuro por dentro da rabeta */
  add('fundo_rabeta','furo',J(...LD.map(s=>grade((a,t)=>{const q=RB09.l(a*.9);return [q[0]+4,mix(q[1]+7,q[1]+34,t),mix(q[2]-5,52,t)*s]},40,4))),30);
  /* gancho de amarrar carga, um de cada lado */
  for(const s of LD)add('gancho'+nome(s),'preto_brilho',tubo([[159,642,118*s],[159,644,136*s],[158,654,146*s],[157,662,158*s],[157,658,170*s],[157,646,175*s],[157,634,173*s]],3.4,{lados:10,passo:5}),50);
}
