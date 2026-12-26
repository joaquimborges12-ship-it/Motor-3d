// O que não é carenagem na CG 125 Fan de 2009. A frente, as rodas, a balança e o quadro são os da Fan 2008 (resto-cg125.mjs), 10 mm mais para a frente; o que mudou é feito aqui:
// motor de comando no cabeçote, escapamento preto com protetor cromado, banco, lanterna, alças de aço, piscas retangulares e para-barro. Nada daqui se toca na tela.
import {tubo,cil,torno,placa,caixa,grade,contorno,parafuso,allen,Malha,mix,lim,suave,curva,soma,sub,uni,cruz} from './geo.mjs';
import {casco} from './casco.mjs';
import {linhas,seq} from './plasticos-titan160.mjs';
import {resto125} from './resto-cg125.mjs';
import {RB09} from './plasticos-fan125-2009.mjs';
import {motor} from './motor.mjs';
const TAU=2*Math.PI,LD=[1,-1],J=(...l)=>{const m=new Malha();l.flat().forEach(x=>m.junta(x));return m},nome=s=>s>0?'_d':'_e';
const SAI=/^r_(motor_|escape|boca_escape|flange_escape|protetor_escape|fresta_escape|rasgo_protetor|paraf_protetor|suporte_escape|paraf_escape|banco|alca|lanterna|refletor_|para_barro|pisca_|fundo_|pedal_partida|chapa_eixo_e|paraf_chapa_eixo|suporte_garupa|pedaleira_garupa)/;
const FRENTE=/^r_(cabos|guidao|manopla|punho|botoes|suporte_manete|manete|haste_espelho|espelho)/;
const PAINEL=/^r_(painel_|mostrador|ponteiro|chave_|suporte_painel)/;
export function resto09({poe}){
  const out=resto125({poe}).filter(p=>!SAI.test(p.id)),add=(id,mat,m,a)=>out.push(poe('r_'+id,mat,m,a));
  /* farol de 2009: espelho de facetas em quadros, com friso só embaixo */
  {const i=out.findIndex(p=>p.id==='r_farol_refletor');if(i>=0)out.splice(i,1);add('farol_refletor','polido',grade((s,t)=>{const r=mix(15,81,s),g=t*TAU,z=r*Math.cos(g),y=r*Math.sin(g),l=Math.floor((y+91)/26),c=Math.floor((z+91)/20+(l%2)*.5),u=((z+91)/20+(l%2)*.5)%1-.5,v=((y+91)/26)%1-.5,b=suave(0,.15,s)*(1-suave(.95,1,s)),k=((c*7+l*3)%5-2)*3.2;return [1113+50*s**2+b*(k*u+9*u*u+((c+l)%2?7:-7)*v*.8),866+y,z]},44,240),14)}
  for(const p of out){let x=1e9;for(let i=0;i<p.pos.length;i+=3)x=Math.min(x,p.pos[i]);if(x>780||FRENTE.test(p.id))for(let i=0;i<p.pos.length;i+=3){p.pos[i]+=10;p.pos[i+1]+=6}
    const mao=/^r_(guidao|manopla|punho|botoes|suporte_manete|manete|haste_espelho)/;if(mao.test(p.id))for(let i=1;i<p.pos.length;i+=3)p.pos[i]+=20*suave(100,190,Math.abs(p.pos[i+1]))*(p.id.startsWith('r_haste')?1-suave(1050,1150,p.pos[i]):1);
    if(PAINEL.test(p.id))for(let i=1;i<p.pos.length;i+=3)p.pos[i]-=17;if(/^r_farol_/.test(p.id))for(let i=1;i<p.pos.length;i+=3)p.pos[i]-=9;if(/^r_pedaleira_[de]$/.test(p.id))for(let i=0;i<p.pos.length;i+=3)p.pos[i]+=16}
  out.push(...motor(690,345,'motor-modelo.js',/^(carburador)$/).filter(p=>!/pedal/.test(p.id)));
  /* buzina redonda no meio do garfo, com o suporte */
  for(const p of out)if(p.id==='r_coroa')p.mat='zinco';
  add('buzina','preto',J(torno([1112,730,0],[1,0,0],[[0,-22],[30,-22],[40,-14],[41,2],[38,6],[34,6],[32,1],[20,-1],[18,4],[0,5]],48),placa([[-14,0,2],[14,0,2],[14,60,2],[-14,60,2]],0,3,{ch:.6}).move(([z,y,x])=>[1090-x,735+y,z])),36);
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

/* ---------- Pisca: corpo preto e lente âmbar em caixa de cantos redondos ---------- */
function pisca(add,id,c,s,frente){
  const sq=g=>1/(Math.abs(Math.cos(g))**5+Math.abs(Math.sin(g))**5)**.2,F=(k,g,r)=>{const u=40*r*Math.cos(g)*sq(g);return [c[0]+frente*(k-u*.1),c[1]+(24*r*Math.sin(g))*sq(g)*(1-.08*u/40),c[2]+s*u]};
  const casca=(l,n=56)=>grade((u,t)=>{const k=l[Math.round(u*(l.length-1))];return F(k[0],t*TAU,k[1])},l.length-1,n);
  add('pisca_corpo_'+id,'preto',casca([[-24,0],[-24,.7],[-20,.86],[-6,.97],[3,1],[3,.95]]),40);
  add('pisca_lente_'+id,'lente_ambar',casca([[2,.96],[14,.96],[20,.92],[23,.84],[24,.6],[24.5,0]]),50);
  add('pisca_refletor_'+id,'refletor_pisca',casca([[-12,0],[-6,.45],[4,.9]]),50);add('pisca_fundo_'+id,'fundo_ambar',grade((u,t)=>{const g=t*TAU,q=F(0,g,.93*u);return [q[0]+frente*(-4+5*Math.abs((((q[2]-c[2])/9+20)%1)-.5)),q[1],q[2]]},10,64),24);add('pisca_lampada_'+id,'bulbo',torno([c[0]-8*frente,c[1],c[2]],[frente,0,0],[[5,0],[8,8],[7,15],[0,19]],20),40);
}

/* ---------- Escapamento: curva preta com protetor na frente, silencioso preto e chapa cromada comprida com dois rasgos ---------- */
function escape(add){
  const L=[[800,508,6],[826,501,18],[862,487,28],[888,456,34],[889,415,36],[876,365,34],[850,302,30],[823,246,34],[777,216,60],[707,212,94],[616,216,112],[524,230,118],[440,248,124],[330,268,131],[200,292,140],[60,322,150],[-70,347,157],[-190,371,163]],n=L.length-1,ac=[0];for(let i=1;i<=n;i++)ac.push(ac[i-1]+Math.hypot(...sub(L[i],L[i-1])));
  const C=[0,1,2].map(c=>curva(L.map((p,i)=>[ac[i],p[c]]))),em=t=>C.map(f=>f(t)),T=ac[n],i0=ac[12],rr=curva([[0,14.5],[i0-60,15],[i0,17],[ac[13],26],[ac[14],35],[ac[15],45],[ac[16],51],[T,54]]);
  const E=(t,g,f=0,r=rr(t))=>{const p=em(t),d=uni(sub(em(Math.min(T,t+4)),em(Math.max(0,t-4)))),l=uni(cruz(d,[0,1,0])),u=cruz(l,d),s=l[2]>0?1:-1;return soma(soma(p,l,s*(r+f)*Math.cos(g)),u,(r+f)*Math.sin(g))};
  add('escape_curva','preto_fosco',tubo(Array.from({length:120},(_,i)=>em(i/119*(i0+6))),q=>rr(q*(i0+6)),{lados:32,passo:99}),60);
  add('escape','preto_fosco',J(grade((s,t)=>E(mix(i0-4,T,s),t*TAU),60,56),grade((s,t)=>{const k=[[0,0],[5,-2],[7,-6],[6,-10],[-8,-13],[-8,-36],[-2,-39],[-2,-44],[-14,-44]][Math.round(s*8)];return soma(E(T,t*TAU,k[1]),uni(sub(em(T),em(T-6))),k[0])},8,56)),50);
  add('boca_escape','furo',grade((s,t)=>soma(em(T),sub(E(T-.1,t*TAU,-43),em(T-.1)).map(v=>v*s),-6),1,40),60);
  add('flange_escape','fundido',J(torno([804,507,8],uni([-27,10,-12]),[[25,-7],[28,-5],[28,2],[19,4]],32),parafuso([810,507,34],[.9,-.3,.3],6,8),parafuso([800,502,-18],[.9,-.3,.3],6,8)),34);
  /* protetor preto de calor na descida da curva, com a chapa cinza parafusada */
  const a0=ac[3]+6,a1=ac[8]-30,ar=s=>Math.sqrt(Math.max(0,1-(2*s-1)**14));
  add('guarda_curva','preto',J(grade((s,t)=>E(mix(a0,a1,s),mix(-1.9,2.5,t),mix(5,17,suave(0,.12,s)*(1-suave(.88,1,s)))),40,40),...[0,1].map(e=>grade((s,t)=>E(mix(a0,a1,e),mix(-1.9,2.5,t),mix(0,6,s)),2,40))),40);
  const chapa=(s,w,f)=>E(mix(ac[5]-4,ac[7]-6,s),.25+w*.62*ar(s),f);
  add('chapa_curva','grafite',J(grade((s,t)=>chapa(s,mix(-1,1,t),22.5),30,18),...[-1,1].map(e=>grade((s,t)=>chapa(s,e,mix(18,22.5,t)),30,2))),40);
  add('paraf_guarda','zinco',J(...[.22,.78].map(s=>{const o=chapa(s,0,22),d=uni(sub(chapa(s,0,30),o));return J(torno(o,d,[[8,0],[8,2],[6,3]],20),allen(soma(o,d,2),d,4))})),34);
  /* chapa cromada por fora do silencioso, do começo do corpo até quase a ponta, cortada em diagonal atrás */
  const s0=ac[11]+10,s1=T-12,cima=s=>mix(1.25,1.62,suave(0,.8,s)),baixo=s=>mix(-1.05,-.35,suave(.1,.9,s)),ponta=s=>Math.min(1,Math.sqrt(Math.max(0,s/.05)));
  const X=(s,q,f)=>{const m=(cima(s)+baixo(s))/2,h=(cima(s)-baixo(s))/2*ponta(s),t=mix(s0,s1-44*lim((q+1)/2,0,1)*0-70*lim((1-q)/2,0,1)**1.4,s);return E(t,m+h*q,f+3*Math.exp(-(((q-.3)/.13)**2)),Math.max(rr(t),18))};
  add('protetor_escape','cromado',J(grade((s,t)=>X(s,mix(-1,1,t),9),110,36),...[-1,1].map(e=>grade((s,t)=>X(s,e,mix(1,9,t)),110,2)),...[0,1].map(e=>grade((s,t)=>X(e,mix(-1,1,s),mix(1,9,t)),24,2))),40);
  const rasgo=(a,b)=>grade((s,t)=>{const k=mix(a,b,s),w=.085*Math.sqrt(Math.max(0,1-(2*s-1)**10));return X(k,-.14+mix(-w,w,t),9.8)},40,2);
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

/* ---------- Lanterna, alças de aço, para-barro ---------- */
function traseira(add){
  const P={},R=[['a',882,-327,-314,50],['b',862,-315,-286,58],['c',835,-299,-262,70],['d',813,-281,-237,79],['e',797,-264,-212,81]];
  for(const [k,y,x,xb,z] of R)[[0,0],[.42,.1],[.78,.48],[1,1]].forEach(([f,g],i)=>P[k+i]=[mix(x,xb,g),y,z*f]);
  P.f0=[-252,788,0];P.f1=[-249,787,34];P.f2=[-234,770,60];P.f3=[-208,776,72];
  const l=casco({pontos:P,faces:['ab','bc','cd','de','ef'].flatMap(([p,q])=>[0,1,2].map(i=>[p+i,p+(i+1),q+(i+1),q+i])),vincos:[[['a0','a1','a2','a3'],1.4]],cantos:{a3:1,f3:1,f2:.8},nivel:4,espelha:true,aba:14,fio:0,fora:()=>[-1,.1,.1]});
  add('lanterna','lente_rubi',l,50);add('lanterna_caixa','vermelho_escuro',l.move(([x,y,z])=>[x+11+20*Math.max(0,1-(z/60)**2),y,z*.985]),50);
  const em=(y,f,o)=>{let i=0;while(i<3&&R[i+1][1]>y)i++;const a=R[i],b=R[i+1],t=lim((a[1]-y)/(a[1]-b[1]),0,1),x=mix(a[2],b[2],t),xb=mix(a[3],b[3],t),z=mix(a[4],b[4],t),q=Math.abs(f);return [mix(x,xb,q<.42?q/.42*.1:q<.78?mix(.1,.48,(q-.42)/.36):mix(.48,1,(q-.78)/.22))+o,y,z*f]};
  /* fundo: faixa clara do meio com frisos deitados e os lados em facetas grandes */
  add('lanterna_refletor','fundo_vermelho',grade((s,t)=>{const f=mix(-.95,.95,t),q=Math.abs(f);return em(mix(876,794,s),f,10+(q<.6?6*Math.abs(((s*5)%1)-.5)+8*(1-(q/.6)**2):9*Math.abs(((q*7+s*2)%1)-.5)))},90,140),20);
  add('lanterna_sombra','vermelho_escuro',J(...[848,822].map(y=>grade((s,t)=>em(y-3*s,mix(-.6,.6,t),9),2,30)),...LD.map(e=>grade((s,t)=>em(mix(872,796,s),e*mix(.6,.64,t),9),30,2))),30);
  for(const s of LD)add('alca'+nome(s),'preto_brilho',J(tubo([[-166,862,84],[-160,871,116],[-154,874,140],[-146,872,166],[-140,869,176],[-130,865,183],[-120,860,186],[-92,845,187],[-80,838,185],[-72,832,179],[-64,826,166],[-52,816,140],[-40,807,116],[-32,798,92]].map(([x,y,z])=>[x,y,z*s]),8.5,{lados:18,passo:6}),parafuso([-154,866,128*s],[0,-1,0],6,8)),50);
  const O=[[60,668],[0,700],[-70,742],[-150,786],[-226,793],[-240,744],[-262,700],[-300,640],[-335,580],[-362,535],[-378,512]],I=[[70,640],[10,652],[-50,690],[-110,722],[-160,703],[-195,676],[-230,645],[-268,605],[-305,568],[-340,532],[-366,506]],w=[56,58,60,66,70,86,99,83,67,52,44];
  add('para_barro','preto_fosco',casco({...linhas({c:O.map(p=>[...p,0]),d:O.map((p,i)=>[p[0]+1,p[1]+1,w[i]*.6]),e:O.map((p,i)=>[p[0]+4,p[1]-3,w[i]*.94]),f:O.map((p,i)=>[mix(p[0],I[i][0],.45),mix(p[1],I[i][1],.45),w[i]]),g:I.map((p,i)=>[...p,w[i]-1])}),vincos:[[seq('e',0,10),2.4],[seq('f',4,10),1.5]],cantos:{c10:.5},nivel:3,espelha:true,aba:3,fio:0,fora:p=>[-.6,.6,p[2]*.02]}),36);
  /* saliência larga onde vai a placa */
  add('porta_placa','preto_fosco',J(J(placa([[-78,0,3],[78,0,3],[70,-15,3],[-70,-15,3]],0,7,{ch:2}),placa([[-50,-24,6],[50,-24,6],[44,-150,4],[-44,-150,4]],-3,2,{ch:1.6}),placa([[-4,-92,2],[4,-92,2],[4,-116,2],[-4,-116,2]],0,5,{ch:1})).move(([z,b,h])=>[-243-h*.86+b*.62,728+b*.84-h*.5,z])),34);
  /* forro escuro por dentro da rabeta */
  add('fundo_rabeta','furo',J(...LD.map(s=>grade((a,t)=>{const l=RB09.l,k=a*(l.length-2),i=Math.min(l.length-3,Math.floor(k)),q=[0,1,2].map(j=>mix(l[i][j],l[i+1][j],k-i));return [q[0]+4,mix(q[1]+7,q[1]+34,t),mix(q[2]-5,52,t)*s]},40,4))),30);
  /* gancho de amarrar carga, um de cada lado */
  for(const s of LD)add('gancho'+nome(s),'preto_brilho',tubo([[159,642,118*s],[159,644,136*s],[158,654,146*s],[157,662,158*s],[157,658,170*s],[157,646,175*s],[157,634,173*s]],3.4,{lados:10,passo:5}),50);
}
