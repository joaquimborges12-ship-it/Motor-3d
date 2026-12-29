// Freios da CG 160 Titan de 2016 a 2024: disco com pinça de três êmbolos na frente, tambor de 130 mm atrás e freio combinado (CBS).
// A pinça e o cilindro do guidão são da mesma família dos da Bros 160, a pinça espelhada: aqui eles são virados e postos no lugar da Titan.
// Freio combinado: Manual Básico Honda 2017, páginas 4-52 e 4-53 (tipo 4). Pedal: foto do 46500-KVS-J20. Medidas de dentro aproximadas.
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,allen,soma,sub,uni,mix,cruz,Malha} from '../../carenagens/gerador/geo.mjs';
import {frente160} from '../../carenagens/gerador/frente160.mjs';
import {TAU,J,Zd,Ze,CD as CB,er,es,lm,dg,olhal,sangrador,tampaSangrador,linhaDoMeio,anel} from './comum.mjs';
import {freioDianteiro,GUIA1,GUIA2} from './freio-dianteiro.mjs';
import {tambor,certo,giro} from './tambor.mjs';
import {cupilha} from './freios-pop.mjs';
const vira=m=>{m.t=m.t.map(([a,b,c])=>[a,c,b]);return m};
export const mola=(a,b,r,f,n)=>{const d=uni(sub(b,a)),x=uni(Math.abs(d[2])>.9?[1,0,0]:[-d[1],d[0],0]),y=cruz(d,x),l=[];for(let i=0;i<=n*16;i++){const t=i/(n*16),g=t*n*TAU;l.push([0,1,2].map(k=>mix(a[k],b[k],t)+r*(x[k]*Math.cos(g)+y[k]*Math.sin(g))))}return tubo(l,f,{lados:7,passo:300})};
/* barra chata que segue uma linha: larg na vertical, esp de lado */
export function barra(pts,larg,esp){const l=linhaDoMeio(pts,46),m=new Malha(),n=8;l.forEach((p,i)=>{const d=uni(sub(l[Math.min(i+1,l.length-1)],l[Math.max(i-1,0)])),lado=uni(cruz(d,[0,1,0])),c=cruz(lado,d),w=typeof larg==='function'?larg(i/(l.length-1)):larg,h=w/2,e=esp/2,k=1.4;
    for(const [a,b] of [[-h+k,-e],[h-k,-e],[h,-e+k],[h,e-k],[h-k,e],[-h+k,e],[-h,e-k],[-h,-e+k]])m.ponto(soma(soma(p,c,a),lado,b))});
  for(let i=0;i<l.length-1;i++)for(let j=0;j<n;j++){const a=i*n+j,b=i*n+(j+1)%n;m.t.push([a,b,b+n],[a,b+n,a+n])}for(const [o,s] of [[0,1],[(l.length-1)*n,-1]])for(let j=1;j<n-1;j++)m.t.push(s>0?[o,o+j+1,o+j]:[o,o+j,o+j+1]);return certo(m)}
export const LIMITA=[19.7,-92.9];/* furo da orelha do espelho da 125, a partir do eixo */
export const ZD=56;/* meio do disco */
const CBSX=/cbs|equalizador|mola_retardo/;
/* cbs:'cabo' = o equalizador puxa um cabo em vez de empurrar o cilindro (Start de 2018 a 2024). cbs:false = o pedal só puxa a vareta do tambor, sem equalizador nem cilindro */
export function freiosTitan({D,T,F,ap=2.845,fixa,forma,meio:menor,cbs=true,c125=false}){
  const out=[],add=(id,mat,m,a)=>{if(cbs===true||!CBSX.test(id)||(cbs==='cabo'&&/equalizador|mola_retardo|cabo_cbs/.test(id)))out.push(['r_'+id,mat,m,a])};
  /* ---------- Pinça: da posição da Bros (esquerda) para a da Titan (direita) ---------- */
  const e1=[Math.cos(ap),Math.sin(ap),0],e2=[-e1[1],e1[0],0],K=(r,q,z)=>[D[0]+e1[0]*r+e2[0]*q,D[1]+e1[1]*r+e2[1]*q,ZD-54-z],X=p=>{const x=p[0]-CB[0],y=p[1]-CB[1];return K(x*er[0]+y*er[1],x*es[0]+y*es[1],p[2])},naK=m=>vira(m.move(p=>K(...p))),V=(r,q,z)=>uni(sub(K(r,q,z),K(0,0,0)));
  const B=freioDianteiro({forma,meio:menor}),M0=lm([0,0,0]),OFF=sub([886,1055,184],M0),G=p=>soma(p,OFF,1);
  for(const [id,mat,m,a] of B.pecas){
    if(/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_(chapa|massa)\d(__gasta)?|paraf_oco_diant|arruela_oco_diant)$/.test(id))out.push([id,id==='r_pinca_diant'?'preto':mat,vira(m.move(X)),a]);
    else if(/_mestre$/.test(id))out.push([id,mat,m.move(G),a])}
  for(const p of frente160())if(/^r_(manete_freio|pivo_manete_d)$/.test(p[0]))out.push([p[0],p[1],p[2].move(G),p[3]]);
  /* suporte preto da pinça, com os dois pinos-guia; os dois parafusos prendem nas orelhas da canela */
  const [f1,f2]=fixa.map(([t,o])=>{const p=F(t,o),d=[p[0]-D[0],p[1]-D[1]];return [d[0]*e1[0]+d[1]*e1[1],d[0]*e2[0]+d[1]*e2[1]]});
  add('suporte_pinca','preto',J(naK(chapa(contorno([[f1[0]-10,f1[1]-6],[f1[0]-3,f1[1]-12],[f1[0]+8,f1[1]-9],[131,-62],[132,-52],[126,-46],[112,-46],[96,-44],[86,-36],[80,-20],[78,6],[78,26],[70,32],[60,30],[55,14],[f2[0]-10,f2[1]+4],[f2[0]-10,f2[1]-6],[f2[0]-2,f2[1]-12],[f2[0]+8,f2[1]-14],[80,-34],[92,-52]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20)],-72,-66)),
    naK(torno([...GUIA2,0],Ze,[[2.6,41],[2.6,39.4],[5,39.4],[5.8,40.2],[5.8,66],[0,66]],32)),...[[GUIA1,91],[GUIA2,99]].map(([p,z])=>naK(torno([...p,0],Ze,[[7,64],[7,66],[7,73],[4,74],[4,z],[3,z+1],[0,z+1]],24)))),36);
  add('paraf_pinca_diant','zinco',J([f1,f2].map(([r,q])=>J(parafuso(K(r,q,-91),Zd,6.5,7),cil(K(r,q,-91),K(r,q,-62),4,16)))),34);
  /* ---------- Disco: pista furada e centro preto, com cinco parafusos ---------- */
  const pol=(r,g)=>[D[0]+r*Math.cos(g),D[1]+r*Math.sin(g)],furos=()=>Array.from({length:12},(_,i)=>[[113,0],[104,.33],[94,.66]].map(([r,o])=>circulo(...pol(r,(i+o)/12*TAU),3.5,14))).flat(),gp=i=>i/5*TAU+.2;
  add('disco_diant','disco',chapa(circulo(D[0],D[1],120,140),[circulo(D[0],D[1],83,110),...furos()],ZD-2,ZD+2),30);
  {const g=B.pecas.find(p=>p[0]==='r_disco_diant__gasta');/* a pista gasta é a mesma da Bros */out.push([g[0],g[1],vira(g[2].move(p=>[p[0]-CB[0]+D[0],p[1]-CB[1]+D[1],ZD-54-p[2]])),g[3]])}
  const rasgo=(g,r0,r1,w)=>{const u=[Math.cos(g),Math.sin(g)],n=[-u[1],u[0]],l=[];for(let j=0;j<18;j++){const q=j/18*TAU,c=Math.cos(q),r=c>0?r1-w:r0+w;l.push([D[0]+u[0]*(r+w*c)+n[0]*w*Math.sin(q),D[1]+u[1]*(r+w*c)+n[1]*w*Math.sin(q)])}return l},
    janela=(g)=>{const l=[[79,-.19],[79,-.1],[79,0],[79,.1],[79,.19],[75,.235],[66,.21],[56,.12],[51.5,0],[56,-.12],[66,-.21],[75,-.235]].map(([r,a])=>pol(r,g+a));return contorno(l,2)};
  add('miolo_disco_diant','preto',chapa(circulo(D[0],D[1],86,110),[circulo(D[0],D[1],27,48),...Array.from({length:5},(_,i)=>[circulo(...pol(39,gp(i)),4.2,16),rasgo(gp(i)-.3,53,78,3.6),rasgo(gp(i)-.13,53,78,3.6),janela(gp(i)+.42),]).flat()],ZD-4.4,ZD+.8),30);
  add('paraf_disco_diant','zinco',J(Array.from({length:5},(_,i)=>{const p=pol(39,gp(i));return J(c125?J(torno([...p,ZD+.8],Zd,[[3.9,0],[7.2,0],[7.2,5.6],[6.4,6.4],[3.9,6.4]],6),cil([...p,ZD],[...p,ZD+10],3.9,16)):allen([...p,ZD+.8],Zd,6.6),cil([...p,ZD+1],[...p,ZD-20],3.9,14))})),34);
  /* ---------- Mangueiras da frente: a do manete e a do freio combinado ---------- */
  const ex=V(.72,0,-.7),o1=X(B.o1),o2=X(B.o2),mz=G(B.mz),para=k=>{const u=[-.12+k,1,-.05],c=u.reduce((a,x,i)=>a+x*ex[i],0);return uni(soma(u,ex,-c))},s1=para(0),s2=para(-.16);
  const c1=[soma(o1,s1,34),[1130,520,116],[1078,610,104],[1016,706,84],[972,804,76],[950,900,80],[945,985,98],[936,1062,132],soma(mz,[24,20,-4],1)],
    c2=[soma(o2,s2,34),[1112,512,112],[1060,606,100],[1000,704,80],[958,790,72],[936,836,66],[912,846,62]];
  add('flexivel_diant','borracha',tubo(c1,5.2,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(o1,ex,s1,24),olhal(mz,dg.map(x=>-x),[1,.85,0],20)),34);
  add('flexivel_cbs','borracha',tubo(c2,5.2,{lados:12}),70);add('flexivel_cbs_ponta','zinco',J(olhal(o2,ex,s2,24),cil([918,843,63],[902,848,61],7,16)),34);
  /* presilha: segura as duas mangueiras juntas */
  add('presilha_mangueira','borracha',J([[c1[1],c1[2]],[c2[1],c2[2]]].map(([a,b])=>{const d=uni(sub(b,a));return cil(soma(a,d,-9),soma(a,d,9),8.4,18)}),cil(c1[1],c2[1],5,12)),40);
  /* ---------- Tambor de trás: 130 mm, came atrás, braço para baixo ---------- */
  const k=65/55,CAMG=c125?164:188,PINO=c125?[-56,-88]:[-42,-112],tt=tambor({centro:[0,0,0],s:1,id:'tras',a:CAMG,hw:55,wCentro:62,garfo:-9,pino:PINO.map(x=>x/k),graus:10.2,seta:c125?71:96,...(c125?{orelha:LIMITA.map(x=>x/k)}:{canal:{g:8.2,L:126}})}),poe=p=>[T[0]+p[0]*k,T[1]+p[1]*k,p[2]];
  for(const [id,mat,m,a] of tt.pecas)out.push([id,mat,m.move(poe),a]);
  const r1=p=>p.map(x=>Math.round(x*10)/10),mov={...tt.mov,came:{...tt.mov.came,pivo:r1(poe(tt.mov.came.pivo))},sapatas:tt.mov.sapatas.map(s=>({...s,pivo:r1(poe(s.pivo))}))};
  add('tambor_tras','aco_escovado',giro(T,[[65,-4],[69.4,-5],[69.4,33],[67,34.4],[65,33]],130),34);
  add('tambor_tras__gasta','aco_escovado',giro(T,[[66.2,3],[65,2],[65,-4],[69.4,-5],[69.4,33],[67,34.4],[65,33],[65,31],[66.2,30]],130),34);
  /* ---------- Pedal, equalizador e cilindro mestre do freio combinado, atrás do apoio de pé direito ---------- */
  const Vp=[430,300],S=[428,402],R0=[428,342],E=cbs?[424,372]:R0,zp=113,ze=121,u=uni([.75,.66,0]);
  {const nx=(p,q,L=Math.hypot(q[0]-p[0],q[1]-p[1]))=>{const a=[(q[0]-p[0])/L,(q[1]-p[1])/L];return ([x,y])=>[p[0]+a[0]*x-a[1]*y,p[1]+a[1]*x+a[0]*y]},L=Math.hypot(E[0]-Vp[0],E[1]-Vp[1]),f=nx(Vp,E);
    add('pedal_freio','preto',J(certo(torno([...Vp,0],Zd,[[9,104],[14.4,104],[15,105],[15,133],[14.4,134],[9,134],[9,104]],40)),certo(chapa(contorno([[-13,-6],[-13,6],[0,14],[L*.5,10],[L,9],[L+9,0],[L,-9],[L*.5,-10],[0,-14]],3).map(f),[circulo(...Vp,9.2,28)],zp-3,zp+3)),cil([...E,zp],[...E,ze+8],5,20),
      /* orelha da mola */certo(chapa(contorno([[416,296],[404,284],[396,276],[401,270],[410,275],[426,288]],3),[circulo(401.6,275.6,2.6,12)],zp-2,zp+2)),
      barra([[432,293,120],[440,280,124],[456,269,130],[486,264,138],[540,264,150],[592,268,168],[636,284,190],[654,297,203],[668,300.4,212],[690,301.4,222]],x=>x<.1?20:x<.8?17:14,6.4),
      placa(contorno([[652,204,1],[700,206],[706,214],[706,240],[698,246,1],[654,244,1]],4),303,310,{passo:8,ch:2,furos:[0,1,2].map(i=>contorno([[662+i*13,212],[668+i*13,212],[668+i*13,238],[662+i*13,238]],2))}).move(p=>[p[0],p[2]+(p[0]-680)*.1,p[1]])),40);
    add('trava_pedal','zinco',J(certo(torno([...Vp,0],Zd,[[8.4,134.4],[14,134.4],[14,136],[8.4,136],[8.4,134.4]],32))),40);
    add('eixo_pedal','preto',cil([...Vp,96],[...Vp,140],8.6,28),34);
    add('mola_pedal','zinco',J(mola([330,262,zp],[392,273,zp],5.6,1.2,14),tubo([[392,273,zp],[397,274,zp],[401.6,275.6,zp],[401.6,278,zp]],1.2,{lados:7}),tubo([[330,262,zp],[322,260,zp],[318,264,zp]],1.2,{lados:7})),60);
    /* equalizador: gira no pino do braço do pedal; embaixo puxa a vareta, em cima empurra a haste do cilindro */
    const g=nx(R0,S),Lq=Math.hypot(S[0]-R0[0],S[1]-R0[1]);add('equalizador','zinco',certo(chapa(contorno([[-8.6,0],[-6,-6.6],[2,-8.6],[Lq*.5,-10.6],[Lq-2,-8.6],[Lq+6,-6.6],[Lq+8.6,0],[Lq+6,6.6],[Lq-2,8.6],[Lq*.5,10.6],[2,8.6],[-6,6.6]],3).map(g),[circulo(...E,5.3,22),circulo(...S,4.1,18),circulo(...R0,4.1,18)],ze-2.6,ze+2.6)),34);
    add('cupilha_equalizador','zinco',cupilha([...E,ze+5.6],[0,1,0],11),60);
    add('mola_retardo','mola_aco',J(mola([346,410,ze+6],[412,403,ze+6],5.4,1.3,13),tubo([[412,403,ze+6],[420,402,ze+6],[428,402,ze+5],[432,402,ze+4]],1.3,{lados:7}),tubo([[346,410,ze+6],[337,411,ze+6],[332,415,ze+5]],1.3,{lados:7})),60)}
  if(cbs==='cabo'){/* ponta do cabo do freio combinado: olhal no pino de cima do equalizador, puxado para trás; a capa apoia numa aba do suporte do pedal (suplemento 2018, 7-28) */
    const a=[S[0],S[1],ze-7],b=[352,407,ze-7],x=uni(sub(a,b));add('ponta_cabo_cbs_pedal','aco_escovado',J(certo(torno([...S,ze-10.4],Zd,[[4.2,0],[8,0],[8,5.6],[4.2,5.6],[4.2,0]],28)),cil([...S,ze-11],[...S,ze+6],4,18),cil(soma(a,x,-7),soma(a,x,-30),3,16),cil(soma(a,x,-30),soma(b,x,-12),1.3,10)),40);
    add('cupilha_cabo_cbs','zinco',cupilha([...S,ze-9],[0,1,0],10),60);
    add('apoio_cabo_cbs','fundido_liso',J(certo(torno(soma(b,x,-8),x,[[5.6,0],[9.4,0],[9.4,9],[5.6,9],[5.6,0]],32)),placa(contorno([[b[0]-10,b[1]+6],[b[0]+3,b[1]+6],[b[0]+4,b[1]+16],[b[0]-11,b[1]+16]],3),b[2]-5,b[2]+5,{ch:1.6}),placa(contorno([[b[0]-11,b[1]+13],[b[0]+4,b[1]+13],[b[0]+6,b[1]+25],[b[0]-13,b[1]+25]],3),b[2]-5,b[2]+30,{ch:1.6})),34);
    add('terminal_cabo_cbs_pedal','zinco',torno(soma(b,x,10),x.map(q=>-q),[[1.6,0],[5,0],[5.4,.6],[5.4,20],[7.4,20.6],[7.4,26],[5.8,27],[5.8,44],[1.6,44],[1.6,0]],28),34)}
  /* vareta: rosca e porca atrás, ponta dobrada presa no equalizador */
  const pr=[T[0]+PINO[0],T[1]+PINO[1],tt.wp],fr=[...R0,ze-7],d=uni(sub(fr,pr));
  add('vareta','zinco',J(cil(soma(pr,d,-32),soma(fr,d,-12),3.1,16),...Array.from({length:14},(_,i)=>torno(soma(pr,d,-32+i*1.8),d,[[2.9,0],[3.5,.9],[2.9,1.8]],14)),torno(soma(pr,d,92),d,[[3.1,0],[5.4,.4],[5.4,2],[3.1,2.4]],20),tubo([soma(fr,d,-14),soma(fr,d,-6),[fr[0]-1,fr[1],fr[2]+2],[...R0,fr[2]+7],[...R0,ze+12]],3.5,{lados:16,passo:2})),40);
  add('mola_vareta','zinco',mola(soma(pr,d,8),soma(pr,d,91),5,1,19),60);
  add('porca_regulagem_tras','zinco',(()=>{const x=d.map(q=>-q),o=soma(pr,d,-6.4),m=certo(torno(o,x,[[3.2,0],[7.6,0],[7.8,.6],[7.8,9],[6,11],[3.2,11],[3.2,0]],28));for(const s of [-1,1])m.junta(placa(contorno([[2,5.6],[9,6.4],[12,9.4],[12,15],[9,16],[2,12]],3),-2,2,{ch:.8}).move(([a,b,c])=>[o[0]+x[0]*a,o[1]+s*b+x[1]*a,o[2]+c]));return m})(),34);
  add('cupilha_vareta','zinco',cupilha([...R0,ze+8.6],[0,1,0],10),60);
  /* cilindro mestre do pedal */
  const s0=[...S,ze-7],em=t=>soma(s0,u,t),A=30,Z1=94;
  {const up=[-u[1],u[0],0];
    add('mestre_cbs','preto',J(torno(em(A),u,[[8.2,0],[11.4,0],[12.4,1.2],[12.4,Z1-A-12],[11,Z1-A-6],[9,Z1-A],[0,Z1-A],[0,Z1-A-6],[5.7,Z1-A-8],[5.7,8],[8.2,7],[8.2,0]],40),
      /* chapa com os dois parafusos que prendem no apoio de pé */certo(placa(contorno([[A+10,-22],[A+22,-22],[A+30,-10],[A+34,10],[A+30,24],[A+18,24],[A+12,10],[A+8,-8]],3),4,11,{ch:1.4}).move(([a,b,z])=>[...soma(soma(s0,u,a),up,b).slice(0,2),s0[2]+z])),
      torno(soma(em(A+22),up,9),up,[[7,0],[7,8],[4.6,9],[4.6,20],[5.4,21],[4.4,24],[2.6,24]],26)),34);
    add('paraf_mestre_cbs','zinco',J([[A+16,-16],[A+25,17]].map(([a,b])=>{const p=soma(soma(s0,u,a),up,b);return J(allen([p[0],p[1],s0[2]+11.4],Zd,5),cil([p[0],p[1],s0[2]+11],[p[0],p[1],s0[2]+24],3,12))})),34);
    add('haste_mestre_cbs','zinco',J(cil(em(9),em(A+9),3.2,16),placa(contorno([[-7,-7],[4,-7],[10,-3.4],[10,3.4],[4,7],[-7,7]],2.4),-2.4,2.4,{ch:.6}).move(([a,b,z])=>[...soma(em(a),up,b).slice(0,2),s0[2]+z]),cil([...S,s0[2]-3],[...S,ze+5],4,18)),34);
    add('embolo_mestre_cbs','aco_escovado',torno(em(A+8),u,[[0,2],[5.4,0],[5.4,4],[3.6,4],[3.6,18],[5.4,18],[5.4,20.4],[3,20.4],[3,24],[0,24]],32),30);
    add('copo_mestre_cbs','borracha',J([5,20.6].map(q=>torno(em(A+8),u,[[3.1,q],[4,q],[5.6,q+2.4],[4.4,q+3],[3.1,q+3],[3.1,q]],32))),34);
    add('mola_mestre_cbs','mola_aco',mola(em(A+32),em(Z1-9),4,.7,6),60);
    add('trava_mestre_cbs','aco_escuro',torno(em(A+5.4),u,[[4.4,0],[8,0],[8,1],[4.4,1],[4.4,0]],28),34);
    add('coifa_mestre_cbs','borracha',torno(em(A-9),u,[[3.2,0],[5.6,1],[5,3.4],[7,5],[6.4,7.4],[8.2,9],[8.2,13],[6.6,13],[3.2,3],[3.2,0]],32),40)}
  /* reservatório próprio, com a mangueira que desce para o cilindro */
  const rr=[572,496,110];
  add('reservatorio_cbs','leitoso',J(torno(rr,[0,1,0],[[0,0],[15,0],[17,2],[17.6,30],[17.6,34],[15.6,34],[15.2,3],[0,2.4]],44),torno(rr,[0,-1,0],[[4.4,0],[4.4,12],[5.2,13],[4,16],[2.4,16]],22)),36);
  add('tampa_reservatorio_cbs','preto_fosco',J(torno(soma(rr,[0,34,0],1),[0,1,0],[[15,-1],[20,-1],[20.6,0],[20.6,9],[19,11],[0,11.6]],44),...Array.from({length:16},(_,i)=>{const g=i/16*TAU;return cil([rr[0]+20.4*Math.cos(g),rr[1]+34,rr[2]+20.4*Math.sin(g)],[rr[0]+20.4*Math.cos(g),rr[1]+42,rr[2]+20.4*Math.sin(g)],1.3,8)})),36);
  add('diafragma_cbs','borracha',torno(soma(rr,[0,30,0],1),[0,1,0],[[0,-6],[9,-6],[11,3],[17.4,4],[17.4,6],[0,6]],40),34);
  const no=soma(soma(em(A+22),[-u[1],u[0],0],27),[0,0,0],1),alim=[no,soma(no,[-u[1],u[0],0],14),[462,494,115],[498,502,113],[540,484,111],[564,470,110],soma(rr,[0,-9,0],1)];
  add('mangueira_reservatorio_cbs','borracha',tubo(alim,6.4,{lados:14,passo:5}),60);
  /* mangueira de trás e tubo de aço, que levam o fluido até a mangueira da frente */
  const oc=em(Z1+6),sm=uni([-.5,.86,0]),ca=[soma(oc,sm,30),[486,560,112],[520,620,106],[566,664,98]],tb=[[574,672,96],[610,700,84],[680,734,64],[770,772,52],[850,812,52],[902,848,61]];
  add('flexivel_cbs_tras','borracha',tubo(ca,5.2,{lados:12}),70);add('flexivel_cbs_tras_ponta','zinco',J(olhal(oc,u,sm,22),cil([560,658,99],[578,675,95],6.6,16)),34);
  add('tubo_cbs','aco_escuro',tubo(tb,2.6,{lados:12,passo:6}),60);
  add('paraf_oco_cbs','zinco',J(torno(soma(oc,u,-13),u,[[0,0],[4.4,0],[4.8,1],[4.8,19]],20),parafuso(soma(oc,u,7),u,6,7)),34);add('arruela_oco_cbs','polido',J([-6,6].map(q=>anel(soma(oc,u,q),u,5.2,8,-.8,.8,.2,28))),34);
  /* fluido dentro da pinça: os mesmos caminhos da Bros, no lugar da Titan */
  const dentroPinca=[{so:'manete',raio:3.2,pontos:[[1220,328,-93],[1230,330,-93],[1240,330,-93],[1250.5,329,-92]]},{so:'manete',raio:3.2,pontos:[[1220,328,-93],[1229,310,-95],[1240,288,-95],[1259.5,276.5,-92]]},{so:'pedal',raio:3.2,pontos:[[1227,289,-93],[1234,294,-93],[1243,299,-93],[1251.5,302,-92]]},...[['manete',1250.5,329],['pedal',1251.5,302],['manete',1259.5,276.5]].map(([so,x,y])=>({so,raio:10.5,pontos:[[x,y,-94],[x,y,-92],[x,y,-89],[x,y,-87.5]]}))].map(b=>({...b,pontos:b.pontos.map(p=>r1(X(p)))}));
  const anda=Math.hypot(PINO[0]-tt.cam[0]*k,PINO[1]-tt.cam[1]*k)*Math.sin(10.2*Math.PI/180),sobe=7,Lp=Math.hypot(E[0]-Vp[0],E[1]-Vp[1]),meio=cbs?(anda+sobe)/2:anda;
  const f2x=p=>p.map(x=>+x.toFixed(2));
  return {pecas:out,tt,mov,dentroPinca,X,K,V,ex,D,T,OFF,Vp,E,S,R0,u,em,up:[-u[1],u[0],0],o1,o2,mz,
    linhas:{manete:[[mz,...[...c1].reverse(),o1]],pedal:[[oc,...ca,...tb,...[...c2].reverse(),o2]],alim,c1:[mz,...[...c1].reverse(),o1],c2:[...[...c2].reverse(),o2],ca:[oc,...ca],tb},
    pinos:{pivo:r1(G(lm([40,-9,4]))),dg},
    pedal:{malhas:['r_pedal_freio','r_trava_pedal'],pivo:r1([...Vp,zp]),eixo:[0,0,1],graus:+(-Math.asin(meio/Lp)*180/Math.PI).toFixed(1),
      haste:{malhas:['r_vareta','r_mola_vareta','r_porca_regulagem_tras','r_cupilha_vareta','r_pino_conexao_tras'],anda:f2x([anda*d[0],anda*d[1],0])},...(cbs?{
      equalizador:{malhas:['r_equalizador','r_cupilha_equalizador'],pivo:r1([...E,ze]),eixo:[0,0,1],graus:+(Math.asin((anda-sobe)/Math.hypot(S[0]-R0[0],S[1]-R0[1]))*180/Math.PI).toFixed(1),anda:f2x([meio,0,0])},
      ...(cbs==='cabo'?{cabo:{malhas:['r_ponta_cabo_cbs_pedal','r_cupilha_cabo_cbs'],anda:[sobe,0,0]}}:{mestre:{malhas:['r_haste_mestre_cbs','r_embolo_mestre_cbs','r_copo_mestre_cbs'],anda:f2x(u.map(x=>x*sobe))}})}:{})}};
}
