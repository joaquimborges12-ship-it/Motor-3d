// Freios da CG 160 Titan de 2025 e 2026: disco de 240 com ABS e pinça de dois êmbolos na frente, disco de 220 com pinça de um êmbolo atrás.
// Formas: fotos da Honda, da Motonline e das peças de reposição. Não há manual desta moto: por dentro é aproximado, e nenhum número daqui vai para a tela.
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,allen,caixa,soma,sub,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {frente160} from '../../carenagens/gerador/frente160.mjs';
import {TAU,J,Zd,Ze,CD as CB,CT as CTB,LD,lm,dg,olhal,sangrador,tampaSangrador,anel,oring} from './comum.mjs';
import {freioDianteiro} from './freio-dianteiro.mjs';
import {freioTraseiro,PINO_HASTE} from './freio-traseiro.mjs';
import {pastilha} from './pastilha.mjs';
import {certo,giro} from './tambor.mjs';
import {barra,mola} from './titan-freios.mjs';
export const ZF=66,ZT=72;/* meio dos dois discos */
/* quadro da pinça: r se afasta do eixo da roda, q anda ao longo da pastilha, w sai do disco para fora da moto */
export const quadro=(o,ap,z0)=>{const e1=[Math.cos(ap),Math.sin(ap),0],e2=[-e1[1],e1[0],0],K=(r,q,w=0)=>[o[0]+e1[0]*r+e2[0]*q,o[1]+e1[1]*r+e2[1]*q,z0+w];
  return {K,na:m=>m.move(p=>K(...p)),V:(r,q,w)=>uni([e1[0]*r+e2[0]*q,e1[1]*r+e2[1]*q,w]),de:p=>{const d=[p[0]-o[0],p[1]-o[1]];return [d[0]*e1[0]+d[1]*e1[1],d[0]*e2[0]+d[1]*e2[1]]}}};
const oco=(o,d)=>J(torno(soma(o,d,-13),d,[[0,0],[4.4,0],[4.8,1],[4.8,19]],20),parafuso(soma(o,d,7),d,6,7)),arr=(o,d)=>J([-6,6].map(k=>anel(soma(o,d,k),d,5.2,8,-.8,.8,.2,28)));
/* corpo deslizante: cilindros do lado de fora, ponte por cima do disco e a parede de dentro. c.emb = [r,q,raio] de cada êmbolo */
export function pinca({K,na,V},c){
  const {emb,pin,g1,g2,rd,cor='preto'}=c,P=[],ad=(id,mat,m,a=34)=>P.push([id,mat,m,a]),mr=emb[0][0],rm=emb[0][2],q0=Math.min(...emb.map(e=>e[1]-e[2])),q1=Math.max(...emb.map(e=>e[1]+e[2])),bo=c.fundo;
  const fora=contorno([[mr-rm-5,q0+4],[mr-rm-3,q0-5],[mr-4,q0-8],[pin[0]+4,q0-9],[pin[0]+15,q0-2],[pin[0]+17,q0+12],[pin[0]+17,q1-4],[pin[0]+12,q1+4],[pin[0]+10,pin[1]+4],[pin[0],pin[1]+9.6],[pin[0]-9,pin[1]+5],[pin[0]-13,q1+5],[mr-6,q1+6],[mr-rm-3,q1+1],[mr-rm-5,q1-8]],3);
  const cam=emb.map(([r,q,e])=>circulo(r,q,e+.8,48)),pf=circulo(...pin,3.6,18),b0=c.lona+c.chapa+3.6;
  const m=J(na(chapa(fora,[...cam,pf],b0,bo-5)),na(placa(fora,bo-7,bo,{ch:3.4})),...emb.map(([r,q,e])=>na(torno([r,q,0],Zd,[[e+.8,bo-5.4],[0,bo-5.4]],40))));
  /* tampa em relevo: um círculo por êmbolo, com cintura no meio quando são dois */
  {const l=[],R=rm+2.6;if(emb.length===2){const [a,b]=[emb[0][1],emb[1][1]],n=16;for(let i=0;i<=n;i++){const g=mix(-.62,Math.PI+.62,i/n);l.push([mr+R*Math.cos(g),b+R*Math.sin(g)])}for(let i=0;i<=n;i++){const g=mix(Math.PI-.62,TAU+.62,i/n);l.push([mr+R*Math.cos(g),a+R*Math.sin(g)])}}else l.push(...circulo(mr,emb[0][1],R,44));
    m.junta(na(placa(contorno(l,2.4),bo-3,bo+5.4,{ch:2.2})))}
  /* orelhas dos dois pinos-guia e o ressalto do pino das pastilhas */
  for(const [g,w0,w1] of [[g1,20,37],[g2,20,37]]){const d=[g[0]-mr,g[1]-(g[1]>0?q1-6:q0+6)],n=Math.hypot(...d),u=[d[0]/n,d[1]/n],t=[-u[1],u[0]],s=(a,b)=>[g[0]+u[0]*a+t[0]*b,g[1]+u[1]*a+t[1]*b],l=[];for(let i=0;i<=10;i++){const a=mix(-Math.PI/2,Math.PI/2,i/10);l.push(s(9.6*Math.cos(a),9.6*Math.sin(a)))}l.push(s(-n*.7,13),s(-n*.7,-13));m.junta(na(chapa(contorno(l,3),[circulo(...g,6.2,24)],24,33))).junta(na(torno([...g,0],Zd,[[6.2,w0],[9,w0],[9.8,w0+.8],[9.8,w1-.8],[9,w1],[6.2,w1]],36)))}
  m.junta(na(torno([...pin,0],Zd,[[3.6,b0-1.4],[7.6,b0-1.4],[8.4,b0-.6],[8.4,bo+1],[7.6,bo+2],[3.6,bo+2]],30)));
  /* ponte: acompanha a beirada do disco */
  const arco=(R,k)=>{const l=[];for(let i=0;i<=12;i++){const q=mix(q0-7,q1+3,k?1-i/12:i/12);l.push([Math.sqrt(R*R-q*q),q])}return l},wi=-(c.lona+c.chapa)-1.2;
  m.junta(na(placa([...arco(rd+13),...arco(rd+3.4,1)].map(p=>[...p,1]),wi-8,b0+6,{ch:2.4,passo:1e4})));
  for(const q of [q0+4,(q0+q1)/2,q1-7]){const rr=Math.sqrt((rd+12)**2-q*q);m.junta(na(placa([[rr-4,q-5,1],[rr+3.4,q-4,1],[rr+3.4,q+4,1],[rr-4,q+5,1]],wi-6,b0+4,{ch:1.6,passo:1e4})))}
  /* parede do lado da roda, com um vão na frente de cada êmbolo */
  {const l=[[Math.sqrt((rd+12)**2-(q0-6)**2),q0-6]];for(let i=1;i<9;i++){const q=mix(q0-6,q1+3,i/9);l.push([Math.sqrt((rd+12.6)**2-q*q),q])}l.push([Math.sqrt((rd+12)**2-(q1+3)**2),q1+3],[pin[0]+9,pin[1]+4],[pin[0],pin[1]+9],[pin[0]-10,pin[1]+5],[mr-8,q1+3],[mr-rm+1,q1-2]);
    for(const [r,q,e] of [...emb].reverse()){const h=e*.74;for(let k=0;k<=10;k++){const g=mix(TAU/4,-TAU/4,k/10);l.push([r+1+h*Math.cos(g),q+h*Math.sin(g)])}l.push([r-e+1,q-h-.8],[r-e+1,q-e+.4])}
    l.push([mr-6,q0-6]);m.junta(na(chapa(contorno(l,2.6),[pf],wi-8,wi)))}
  /* entrada da mangueira e assento do sangrador */
  const ex=V(...c.saida),ob=soma(K(...c.banjo),ex,16.4),ds=V(...c.dSang),os=K(...c.sang);m.junta(torno(K(...c.banjo),ex,[[12.4,-10],[11.4,0],[11,9],[10,11],[4,11]],32)).junta(torno(os,ds,[[9,-12],[8,-3],[7.4,-.6],[4.4,0],[4.4,-6],[0,-6]],28));
  if(c.barril){const [g,a,b]=c.barril;m.junta(na(torno([...g,0],Zd,[[6.2,a],[9,a],[9.6,a+.8],[9.6,b-1.6],[8,b],[0,b],[0,b-5],[6.2,b-5]],36)))}/* luva fechada do pino-guia */
  ad('pinca',cor,m);
  emb.forEach(([r,q,e],i)=>{const o=K(r,q,0),w=c.lona+c.chapa+.2,s=emb.length>1?''+(i+1):'';
    ad('embolo'+s,'inox',torno(o,Zd,[[e-3.4,w+1],[e-3.4,w+16],[0,w+16],[0,bo-9],[e-.8,bo-9],[e,bo-9.8],[e,w+.8],[e-.7,w],[e-2.8,w],[e-3.4,w+1]],52),30);
    ad('vedador'+s,'borracha',torno(o,Zd,[[e+.05,b0+9.4],[e+2,b0+9.4],[e+2,b0+11.8],[e+.05,b0+11.8],[e+.05,b0+9.4]],52));
    ad('guarda_po'+s,'borracha',torno(o,Zd,[[e+.05,b0+1.6],[e+2,b0+1.6],[e+2,b0+4],[e+1.2,b0+4],[e+.9,b0+3],[e+.05,b0+3],[e+.05,b0+1.6]],52))});
  /* mola das pastilhas, debaixo da ponte */
  {const q=(q0+q1)/2,R=rd+2.4,h=k=>Math.sqrt(R*R-k*k);ad('mola','inox',J(na(placa([[h(q0+3),q0+3,1],[R,q,1],[h(q1-3),q1-3,1],[h(q1-3)-.8,q1-3,1],[R-.8,q,1],[h(q0+3)-.8,q0+3,1]],-7.4,7.4,{ch:.15,passo:1e4})),...LD.map(s=>na(placa([[R-1,q-9,1],[R-1,q+9,1],[R-6,q+7,1],[R-6,q-7,1]],s*8-.5,s*8+.5,{ch:.15})))),30)}
  const wf=bo+2;ad('pino','inox',J(na(torno([...pin,0],Zd,[[0,wi-9],[2.4,wi-9],[3.1,wi-7],[3.1,wf-4],[3.5,wf-3],[3.5,wf],[4.8,wf]],22)),na(torno([...pin,0],Zd,[[5.6,wf],[5.6,wf+4.4],[4.8,wf+5.4],[2.6,wf+5.4],[2.6,wf+2],[0,wf+2]],6))),34);
  ad('anel_pino','borracha',na(oring([...pin,wf-6],Zd,3.3,.8,24)));
  /* coifas dos pinos-guia: a comprida, sanfonada, fica em cima, como na foto */
  const coifa=(g,w0,w1)=>{const l=[[4.2,w0],[7.6,w0]],n=Math.round((w1-w0)/4);for(let i=0;i<n;i++){const w=mix(w0+1,w1-6,i/n);l.push([8.4,w+.6],[8.4,w+2],[6.7,w+3])}l.push([6.4,w1-5],[7.4,w1-3],[7,w1-.6],[4,w1],[0,w1]);return na(torno([...g,0],Zd,l,30))};
  ad('coifa','borracha',J(...c.coifa.map(([g,a,b])=>coifa(g,a,b))));
  ad('sangrador','zinco',sangrador(os,ds));ad('tampa_sangrador','borracha',tampaSangrador(os,ds));
  ad('paraf_oco','zinco',oco(ob,ex));ad('arruela_oco','polido',arr(ob,ex));
  /* pastilhas: a de garfo fica do lado da roda e abraça o guia; a outra fica do lado do êmbolo */
  for(const [n,id,f] of [['1',c.forma+'_ponta',([x,y,z])=>K(pin[0]+y,pin[1]+x,c.lona+c.chapa-z)],['2',c.forma+'_garfo',([x,y,z])=>K(pin[0]+y,pin[1]-x,-(c.lona+c.chapa)+z)]]){const p=pastilha(id);ad('chapa'+n,'preto',p.chapa.move(f),30);ad('massa'+n,'pastilha',p.lona.move(f),30);ad('massa'+n+'__gasta','pastilha',p.gasta.move(f),30)}
  return {P,ob,ex,wi,wf}}
export function freiosTitan25({D,T,F,fixa}){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]),r1=p=>p.map(x=>Math.round(x*10)/10);
  /* ================= Frente: pinça de dois êmbolos, logo atrás do eixo ================= */
  const A=quadro(D,175*Math.PI/180,ZF),{K,V,na}=A,pin=[117,45],g2=[117,-51.5],g1=[70,15],emb=[[104,-14.5,13.2],[104,16.5,13.2]];
  const cf=pinca(A,{emb,pin,g1,g2,rd:120,lona:6.9,chapa:3,fundo:38,forma:'kpp',saida:[.86,-.35,.4],banjo:[126,-13,26],dSang:[.95,.2,.25],sang:[137,14,26],coifa:[[g1,19,44],[g2,19,58]]});
  const nomeF={pinca:'pinca_diant',embolo1:'embolo_pinca1',embolo2:'embolo_pinca2',vedador1:'vedador_embolo1',vedador2:'vedador_embolo2',guarda_po1:'guarda_po_embolo1',guarda_po2:'guarda_po_embolo2',mola:'mola_pastilha',pino:'pino_pastilha',anel_pino:'anel_pino_pastilha',coifa:'coifa_pinca',sangrador:'sangrador',tampa_sangrador:'tampa_sangrador',paraf_oco:'paraf_oco_diant',arruela_oco:'arruela_oco_diant'};
  for(const [id,mat,m,a] of cf.P)add(nomeF[id]||'pastilha_'+id,mat,m,a);
  const [f1,f2]=fixa.map(([t,o])=>A.de(F(t,o)));
  add('suporte_pinca','preto',J(na(chapa(contorno([[f1[0]-10,f1[1]+2],[f1[0]-7,f1[1]-10],[f1[0]+4,f1[1]-11],[110,-63],[122,-62],[128,-52],[124,-42],[112,-41],[94,-40],[84,-30],[79,-14],[79,8],[78,22],[70,25],[61,20],[56,6],[f2[0]-4,f2[1]+10],[f2[0]-11,f2[1]+4],[f2[0]-9,f2[1]-8],[f2[0]+4,f2[1]-13],[70,-26],[78,-40]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20)],12,18)),
    /* o guia de cima atravessa e segura o garfo da pastilha de dentro */na(torno([...g2,0],Zd,[[2.6,-13.4],[2.6,-14.6],[5,-14.6],[5.8,-13.8],[5.8,12.4],[0,12.4]],32)),...[[g1,41],[g2,55]].map(([p,z])=>na(torno([...p,0],Zd,[[7,10.4],[7,12.4],[7,19],[4,20],[4,z],[3,z+1],[0,z+1]],24)))),36);
  add('paraf_pinca_diant','zinco',J([f1,f2].map(([r,q])=>J(parafuso(K(r,q,37),Zd,6.5,7),cil(K(r,q,37),K(r,q,8),4,16)))),34);
  /* disco, centro preto com cinco janelas e o anel furado do ABS por fora */
  const pol=(o,r,g)=>[o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)],gp=i=>i/5*TAU+.32,jan=(o,g,r0,r1,h0,h1)=>{const l=[];for(let k=0;k<=8;k++)l.push(pol(o,r1,g+mix(-h1,h1,k/8)));for(let k=1;k<4;k++)l.push(pol(o,mix(r1,r0,k/4),g+mix(h1,h0,k/4)));for(let k=0;k<=5;k++)l.push(pol(o,r0,g+mix(h0,-h0,k/5)));for(let k=1;k<4;k++)l.push(pol(o,mix(r0,r1,k/4),g-mix(h0,h1,k/4)));return contorno(l,2.4)};
  const furosD=(o,n,R)=>Array.from({length:n},(_,i)=>R.map(([r,k])=>circulo(...pol(o,r,(i+k)/n*TAU),3.7,14))).flat();
  add('disco_diant','disco',chapa(circulo(D[0],D[1],120,140),[circulo(D[0],D[1],83,110),...furosD(D,14,[[113,0],[104,.34],[94,.68]])],ZF-2,ZF+2),30);
  const B=freioDianteiro();{const g=B.pecas.find(p=>p[0]==='r_disco_diant__gasta'),m=g[2].move(p=>[p[0]-CB[0]+D[0],p[1]-CB[1]+D[1],ZF-54-p[2]]);m.t=m.t.map(([a,b,c])=>[a,c,b]);out.push([g[0],g[1],m,g[3]])}
  add('miolo_disco_diant','preto',chapa(circulo(D[0],D[1],86,110),[circulo(D[0],D[1],27,48),...Array.from({length:5},(_,i)=>[circulo(...pol(D,38,gp(i)),4.2,16),jan(D,gp(i)+TAU/10,60,79,.33,.42)]).flat()],ZF-4.4,ZF+.8),30);
  add('paraf_disco_diant','zinco',J(Array.from({length:5},(_,i)=>{const p=pol(D,38,gp(i));return J(allen([...p,ZF+.8],Zd,6.6),cil([...p,ZF+1],[...p,ZF-20],3.9,14))})),34);
  const ga=i=>gp(i)+TAU/10,ZA=ZF+7;
  add('anel_abs','preto',J(chapa(circulo(D[0],D[1],59,120),[circulo(D[0],D[1],45.4,80),...Array.from({length:44},(_,i)=>{const g=i/44*TAU,h=.036;return [[49.6,-1],[52,-1],[54.4,-1],[56.4,-1],[56.4,0],[56.4,1],[54.4,1],[52,1],[49.6,1],[49.6,0]].map(([a,b])=>pol(D,a,g+b*h))})],ZA-1.2,ZA+1.2),
    ...Array.from({length:5},(_,i)=>{const g=ga(i);return certo(chapa(contorno([pol(D,47,g-.26),pol(D,47,g+.26),pol(D,37,g+.24),pol(D,30.6,g+.1),pol(D,30.6,g-.1),pol(D,37,g-.24)],2),[circulo(...pol(D,38,g),3.1,16)],ZA-5.4,ZA-3))}),giro(D,[[45.4,ZA-1.2],[47.4,ZA-1.2],[47.4,ZA-5.4],[45.4,ZA-5.4],[45.4,ZA-1.2]],100)),30);
  add('paraf_anel_abs','zinco',J(Array.from({length:5},(_,i)=>{const p=pol(D,38,ga(i));return J(allen([...p,ZA-3],Zd,5),cil([...p,ZA-3],[...p,ZF-14],2.9,12))})),34);
  /* sensor: olha os furos do anel sem encostar nele, preso no suporte da pinça */
  const qs=-31,rs=Math.sqrt(53**2-qs*qs),os=K(rs,qs,0),sz=w=>[os[0],os[1],ZF+w];
  add('sensor_abs','preto_fosco',J(torno(sz(9.6),Zd,[[0,0],[5.4,0],[6,.6],[6,9],[8,9.6],[8,14],[6.4,15],[6.4,22],[5,24],[0,24]],32),na(placa(contorno([[rs-6,qs-8],[rs+4,qs-9],[rs+17,qs-9],[rs+22,qs-3],[rs+18,qs+5],[rs+4,qs+8],[rs-6,qs+6]],3),18.4,22,{ch:.8}))),34);
  add('paraf_sensor_abs','zinco',na(J(parafuso([rs+14,qs-2,22],Zd,4,5),cil([rs+14,qs-2,22],[rs+14,qs-2,12.4],2.9,12))),34);
  /* cilindro do guidão e manete: da mesma família dos da Titan de antes */
  const OFF=sub([886,1055,184],lm([0,0,0])),G=p=>soma(p,OFF,1),mz=G(B.mz);
  for(const [id,mat,m,a] of B.pecas)if(/_mestre$/.test(id))out.push([id,mat,m.move(G),a]);
  for(const p of frente160())if(/^r_(manete_freio|pivo_manete_d)$/.test(p[0]))out.push([p[0],p[1],p[2].move(G),p[3]]);
  /* mangueiras: guidão até o módulo, dentro do quadro, e do módulo até a pinça. O lugar do módulo não tem foto: as pontas somem no quadro */
  const s1=(()=>{const u=[-.1,1,.12],c=u.reduce((a,x,i)=>a+x*cf.ex[i],0);return uni(soma(u,cf.ex,-c))})();
  const c1=[[912,846,62],[935,838,66],[962,795,72],[1006,704,84],[1066,606,100],[1118,515,110],[1150,455,106],soma(cf.ob,s1,34)],c0=[soma(mz,[24,20,-4],1),[936,1062,132],[948,985,98],[946,905,80],[928,862,66],[906,852,48]];
  add('flexivel_diant','borracha',tubo(c1,5.2,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(cf.ob,cf.ex,s1,24),cil([922,844,63],[902,849,60],7,16)),34);
  add('flexivel_mestre','borracha',tubo(c0,5.2,{lados:12}),70);add('flexivel_mestre_ponta','zinco',J(olhal(mz,dg.map(x=>-x),[1,.85,0],20),cil([914,856,54],[898,847,44],7,16)),34);
  const cs=[sz(33),[os[0]-3,os[1]+8,ZF+40],[1206,402,110],[1168,460,112],[1131,524,118],[1080,614,107],[1020,712,90],[974,800,77],[944,848,70],[916,858,62]];
  add('cabo_sensor_abs','borracha',tubo(cs,2.7,{lados:10}),70);
  /* presilha preta presa no apoio do para-lama, atrás da bengala */
  {const a=[1118,515,110],d=uni(sub(c1[6],c1[4])),b=[1131,524,118],pr=F(424,-46);add('presilha_mangueira','preto',J(cil(soma(a,d,-8),soma(a,d,8),8.4,20),cil(soma(b,d,-7),soma(b,d,7),5.4,16),cil(a,b,4,12),barra([[1121,523,114],[1130,538,112],[mix(1130,pr[0],.6),mix(538,pr[1],.6),109],[pr[0],pr[1],108]],13,3)),40)}
  /* ================= Trás: disco de 220 e pinça de um êmbolo por cima do eixo ================= */
  const E=quadro(T,118*Math.PI/180,ZT),pt=[105,46],t2=[104,-50.5],t1=[60,18],ct=pinca(E,{emb:[[89,1.5,17]],pin:pt,g1:t1,g2:t2,rd:110,lona:7.4,chapa:3.4,fundo:39,forma:'k07',saida:[.5,-.86,.2],banjo:[112,-30,27],dSang:[.9,.35,.1],sang:[124,8,26],coifa:[[t1,19,45],[t2,19,46]]});
  const nomeT={pinca:'pinca_tras',embolo:'embolo_pinca_tras',vedador:'vedador_embolo_tras',guarda_po:'guarda_po_embolo_tras',mola:'mola_pastilha_tras',pino:'pino_pastilha_tras',anel_pino:'anel_pino_tras',coifa:'pinos_pinca_tras',sangrador:'sangrador_tras',tampa_sangrador:'tampa_sangrador_tras',paraf_oco:'paraf_oco_pinca_tras',arruela_oco:'arruela_oco_pinca_tras'};
  for(const [id,mat,m,a] of ct.P)add(nomeT[id]||'pastilha_tras_'+id,mat,m,a);
  /* suporte de alumínio: abraça o eixo entre a roda e a balança */
  const lug=E.de([T[0]+24,T[1]+51]),su=J(E.na(chapa(contorno([[-23,-4],[-20,-14],[-6,-24],[10,-34],[lug[0]-10,lug[1]-6],[lug[0]-2,lug[1]-12],[lug[0]+9,lug[1]-9],[54,-54],[92,-62],[106,-62],[115,-53],[113,-42],[100,-36],[82,-30],[70,-14],[69,4],[71,18],[66,28],[56,29],[48,20],[36,20],[12,24],[-8,24],[-21,12]],4),[circulo(0,0,7.4,32),circulo(...lug,4.3,18),contorno([[34,-26],[62,-38],[74,-38],[64,-24],[58,-8],[42,2],[32,-8]],4)],12,17.4)));
  const nerv=(l,w=5)=>{const c=contorno(l,8,false),lado=k=>c.map((p,i)=>{const a=c[Math.max(0,i-1)],b=c[Math.min(c.length-1,i+1)],n=Math.hypot(b[0]-a[0],b[1]-a[1]);return [p[0]-(b[1]-a[1])/n*k,p[1]+(b[0]-a[0])/n*k,1]});return E.na(certo(placa([...lado(w/2),...lado(-w/2).reverse()],16.6,18.8,{ch:.9,passo:1e4})))};
  su.junta(E.na(torno([0,0,0],Zd,[[7.4,11.4],[19,11.4],[20,12.2],[20,18.4],[19,19.2],[7.4,19.2],[7.4,11.4]],44))).junta(nerv([[18,16],[42,13],[60,8]])).junta(nerv([[12,-19],[26,-34],[50,-46],[86,-54]])).junta(E.na(torno([...lug,0],Zd,[[4.3,11],[9,11],[9.6,12],[9.6,18.6],[9,19.2],[4.3,19.2],[4.3,11]],30)))
    .junta(E.na(torno([...t2,0],Zd,[[2.6,-14],[2.6,-15.2],[5,-15.2],[5.8,-14.4],[5.8,12.4],[0,12.4]],32)));for(const p of [t1,t2])su.junta(E.na(torno([...p,0],Zd,[[0,10.6],[9,10.6],[9.8,11.4],[9.8,18.4],[7,19],[4,20],[4,42],[3,43],[0,43]],28)));
  add('suporte_pinca_tras','fundido',su,32);
  {const p=E.K(...lug,25.4);add('paraf_suporte_tras','zinco',J(parafuso(p,Zd,6.2,6.6),cil(p,E.K(...lug,9),4,16)),34)}
  add('disco_tras','disco',chapa(circulo(T[0],T[1],110,140),[circulo(T[0],T[1],71,100),...furosD(T,13,[[103,0],[94,.36],[84,.7]])],ZT-2,ZT+2),30);
  const BT=freioTraseiro();{const g=BT.pecas.find(p=>p[0]==='r_disco_tras__gasta');out.push([g[0],g[1],g[2].move(p=>[p[0]-CTB[0]+T[0],p[1]-CTB[1]+T[1],p[2]-60+ZT]),g[3]])}
  const g4=i=>i/4*TAU-.28;add('miolo_disco_tras','preto',J(chapa(circulo(T[0],T[1],74,110),[circulo(T[0],T[1],52,80),...[0,1,2,3].map(i=>circulo(...pol(T,62,g4(i)),4.4,16))],ZT-6,ZT-1.4),giro(T,[[27,ZT-16],[48,ZT-16],[52.4,ZT-6],[52.4,ZT-1.4],[50,ZT-1.6],[46,ZT-12.4],[27,ZT-12.4],[27,ZT-16]],80)),30);
  add('paraf_disco_tras','zinco',J([0,1,2,3].map(i=>{const p=pol(T,62,g4(i));return J(allen([...p,ZT-1.4],Zd,7),cil([...p,ZT-1],[...p,ZT-22],4,14))})),34);
  /* ---------- Pedal e cilindro mestre, atrás do apoio de pé direito ---------- */
  const Vp=[399,326],Q=[350,338],zp=122;
  add('pedal_freio','preto',J(certo(torno([...Vp,0],Zd,[[8.6,106],[13.6,106],[14.4,107],[14.4,133],[13.6,134],[8.6,134],[8.6,106]],40)),
    ...LD.map(s=>certo(chapa(contorno([[Vp[0]+4,Vp[1]+13],[Vp[0]+13,Vp[1]],[Vp[0]+4,Vp[1]-13],[Vp[0]-14,Vp[1]-7],[Q[0]-4,Q[1]-8.6],[Q[0]-9,Q[1]],[Q[0]-4,Q[1]+8.6],[Vp[0]-14,Vp[1]+12]],3),[circulo(...Vp,8.8,28),circulo(...Q,3.6,16)],zp+s*9-1.6,zp+s*9+1.6))),
    barra([[404,314,122],[418,296,124],[440,278,126],[474,266,132],[530,262,146],[592,268,168],[636,284,190],[654,297,203],[668,300.4,212],[690,301.4,222]],x=>x<.1?20:x<.8?17:14,6.4),
    placa(contorno([[652,204,1],[700,206],[706,214],[706,240],[698,246,1],[654,244,1]],4),303,310,{passo:8,ch:2,furos:[0,1,2].map(i=>contorno([[662+i*13,212],[668+i*13,212],[668+i*13,238],[662+i*13,238]],2))}).move(p=>[p[0],p[2]+(p[0]-680)*.1,p[1]])),40);
  add('trava_pedal','zinco',certo(torno([...Vp,0],Zd,[[8,134.4],[13.4,134.4],[13.4,136],[8,136],[8,134.4]],32)),40);add('eixo_pedal','preto',cil([...Vp,98],[...Vp,140],8.2,28),34);
  add('mola_pedal','zinco',J(mola([330,298,108],[392,306,108],5,1.2,13),tubo([[392,306,108],[398,307,108],[403,311,108],[403,315,109]],1.2,{lados:7}),tubo([[330,298,108],[323,297,108],[319,301,108]],1.2,{lados:7})),60);
  /* o cilindro vem da Bros, virado de frente para trás: a mangueira do reservatório entra pela frente */
  const ph=[...PINO_HASTE],M=p=>[Q[0]-(p[0]-ph[0]),Q[1]+p[1]-ph[1],zp+p[2]-ph[2]];
  const [pe,yp]=(()=>{const k=BT.pecas.find(p=>p[0]==='r_mestre_tras')[2].v,x0=Math.min(...k.map(p=>p[0])),l=k.filter(p=>p[0]<x0+1.2),q=M([x0,l.reduce((a,p)=>a+p[1],0)/l.length,0]);return [q[0],q[1]]})();/* ponta onde entra a mangueira do reservatório */
  for(const [id,mat,m,a] of BT.pecas)if(/^r_(mestre_tras|mola_mestre_tras|copo2?_mestre_tras|embolo_mestre_tras|trava_mestre_tras|fole_mestre_tras|haste_mestre_tras|pino_haste_tras)$/.test(id)){const n=m.move(M);n.t=n.t.map(([a,b,c])=>[a,c,b]);out.push([id,mat,n,a])}
  const topo=M(BT.camMP[0]),alt=y=>[Q[0],Q[1]+y,zp];/* conexão de cima */
  add('paraf_mestre_tras','zinco',J([62,104].map(y=>J(allen([Q[0]+17,Q[1]+y,zp+.6],Zd,4.6),cil([Q[0]+17,Q[1]+y,zp],[Q[0]+17,Q[1]+y,zp+16],2.9,12)))),34);
  const rr=[594,498,128];
  add('reservatorio_tras','leitoso',J(torno(rr,[0,1,0],[[0,0],[15,0],[17,2],[17.6,30],[17.6,34],[15.6,34],[15.2,3],[0,2.4]],44),torno(rr,[0,-1,0],[[4.4,0],[4.4,12],[5.2,13],[4,16],[2.4,16]],22)),36);
  add('tampa_reservatorio_tras','preto_fosco',J(torno(soma(rr,[0,34,0],1),[0,1,0],[[15,-1],[20,-1],[20.6,0],[20.6,9],[19,11],[0,11.6]],44),...Array.from({length:16},(_,i)=>{const g=i/16*TAU;return cil([rr[0]+20.4*Math.cos(g),rr[1]+34,rr[2]+20.4*Math.sin(g)],[rr[0]+20.4*Math.cos(g),rr[1]+42,rr[2]+20.4*Math.sin(g)],1.3,8)})),36);
  add('diafragma_tras','borracha',torno(soma(rr,[0,30,0],1),[0,1,0],[[0,-6],[9,-6],[11,3],[17.4,4],[17.4,6],[0,6]],40),34);
  console.log('entrada do cilindro',pe,yp);const alim=[[pe-9,yp,zp],[pe+6,yp,zp],[pe+30,yp-3,zp-3],[440,yp-2,112],[500,yp+4,108],[556,454,114],[586,470,125],soma(rr,[0,-9,0],1)];
  add('mangueira_reservatorio','borracha',tubo(alim,6.4,{lados:14,passo:5}),60);
  /* uma mangueira só, do cilindro até a pinça, por cima da balança: aqui não há ABS */
  const dM=uni([-.62,.4,-.45]),dT=(()=>{const u=[.8,.5,-.2],c=u.reduce((a,x,i)=>a+x*ct.ex[i],0);return uni(soma(u,ct.ex,-c))})();
  const c2=[soma(topo,dM,32),[300,500,96],[240,476,86],[170,452,82],[112,440,82],soma(ct.ob,dT,34)];
  add('flexivel_tras','borracha',tubo(c2,5.2,{lados:12}),70);add('flexivel_tras_ponta','zinco',J(olhal(topo,[0,1,0],dM,22),olhal(ct.ob,ct.ex,dT,24)),34);
  add('paraf_oco_tras','zinco',oco(topo,[0,1,0]),34);add('arruela_oco_tras','polido',arr(topo,[0,1,0]));
  {const p=[200,464,84];add('presilha_tras','preto',J(cil([190,460,83.4],[210,467,84.4],8.2,20),barra([[200,456,84],[200,440,86],[202,404,88]],12,3)),40)}
  const dentro=(q,c,e,so)=>e.map(([r,k])=>({so,raio:e[0][2]-.6,pontos:[30,25,20,16].map(w=>r1(q.K(r,k,w)))}));
  const X=(o,l,...m)=>[[o,...l],...m],vai=l=>l.map(r1);
  return {pecas:out,zt:ZT,K,V,E,cf,ct,D,T,Vp,Q,mz,topo,rr,alim,c0:[mz,...c0],c1:[...c1,cf.ob],cs,c2:[topo,...c2,ct.ob],zp,
    pinos:{pivo:r1(G(lm([40,-9,4]))),dg},pinP:K(100,0,-8),pinT:E.K(88,0,8),
    dentroPinca:[...dentro(A,cf,emb,'manete'),{so:'manete',raio:3.2,pontos:[K(126,-13,26),K(118,-13.4,30),K(108,-14.5,31),K(104,-14.5,28)].map(r1)},{so:'manete',raio:3.2,pontos:[K(104,-14.5,31),K(104,-4,31),K(104,8,31),K(104,16.5,31)].map(r1)}],
    dentroTras:[...dentro(E,ct,[[89,1.5,17]],'pedal'),{so:'pedal',raio:3.2,pontos:[E.K(112,-30,27),E.K(106,-20,30),E.K(98,-9,31),E.K(89,1.5,30)].map(r1)}],
    pedal:{malhas:['r_pedal_freio','r_trava_pedal'],pivo:r1([...Vp,zp]),eixo:[0,0,1],graus:-7,haste:{malhas:['r_haste_mestre_tras','r_pino_haste_tras','r_embolo_mestre_tras','r_copo_mestre_tras','r_copo2_mestre_tras'],anda:[0,+((Vp[0]-Q[0])*Math.sin(7*Math.PI/180)).toFixed(2),0]}}};
}
