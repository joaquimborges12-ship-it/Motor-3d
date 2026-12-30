// Traseira da Bros 150 (2003 a 2014): tambor de 110 mm com vareta por cima da balança, cubo de estrela com a coroa parafusada direto, balança prata e amortecedor com capa na mola.
// Formas: fotos do cubo original H4260-KPS-900, do espelho de reposição, da balança 52200-KRE-A70 e dos amortecedores originais; ordem das peças no manual 2009-11, páginas 14-9, 14-13 e 14-22. Por dentro é aproximado.
import {Malha,tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,soma,sub,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {tras160} from '../../carenagens/gerador/tras160.mjs';
import {G as Gb} from '../../carenagens/gerador/resto.mjs';
import {freio150} from '../../carenagens/gerador/resto150.mjs';
import {G09} from '../../carenagens/gerador/traseira150.mjs';
import {TAU,J,LD,Zd,Ze,CT,anel,PASSO} from './comum.mjs';
import {tambor,certo,giro} from './tambor.mjs';
import {mola} from './titan-freios.mjs';
import {cupilha} from './freios-pop.mjs';
import {fabrica} from './relacao.mjs';
import {suspensao,AM,AMC} from './suspensao.mjs';
import {rolamento,TAM} from './rolamentos.mjs';
const T=CT,G=Math.PI/180,DZ=8,r1=p=>p.map(x=>Math.round(x*10)/10),pol=(r,g,z)=>[T[0]+r*Math.cos(g),T[1]+r*Math.sin(g),z];
export const CZ=-60.4,DC=49,DP=17,ELOS=128,g6=i=>.35+i/6*TAU;
/* contorno inteiro do cubo, sem a estrela: [raio, z] */
export const CUBO=[[58.7,3],[58.7,38.4],[67.4,38.4],[67.6,41],[69,42],[77,42],[78.8,40.6],[78.8,38.4],[73.4,27],[70,21.4],[66,19],[65,16],[66.6,15],[66.6,13],[65,12],[65,8],[66.6,7],[66.6,5],[65,4],[65,0],[63,-5],[56,-9],[40,-11.6],[31,-16],[27.6,-23],[28.6,-31],[34,-38],[44,-42.6],[55,-46],[62,-48.4],[62,-57],[58,-57],[52,-51],[40,-47],[32,-45.6],[29.6,-48],[29.6,-58],[28.4,-59],[23.6,-59],[23.6,-38],[14,-37],[14,6],[20.1,7],[20.1,19.4],[24.6,19.4],[26,15],[27,1],[54,0]];
/* v160: a mesma traseira a tambor na Bros 160 ESD de 2015 a 2017, com a relação de 48 e 16, o pedal preto e o amortecedor da 160 (que vem de fora) */
export function traseira150({v160=false}={}){const DC=v160?48:49,DP=v160?16:17;
  const out=[],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]),fora=/^r_(coroa|pinhao|placa_pinhao|paraf_coroa|corrente|emenda|cubo_tras|raios_tras|niples_tras|rolamento_tras|retentor_tras|colar_tras|espacador_tras|balanca|mola$|amortecedor|coxim_amort|disco|miolo_disco|paraf_disco|suporte_pinca|pinca|pinos_pinca|sangrador|pastilha|flexivel|presilha|mestre|fole|paraf_mestre|haste_mestre|reservatorio|tampa_reservatorio|paraf_reservatorio|mangueira|abracadeira)/;
  for(const p of tras160())if(!fora.test(p[0]))out.push(p);
  /* ---------- Relação: 17 e 49 dentes; a distância entre centros fecha com 128 elos ---------- */
  const dir=uni([598.6,405.7-T[1],0]);let PIN,a=560,b=640;const fz=p=>fabrica({CT:T,PIN:p,CZ,DC,DP,ELOS}).caminho().elos;for(let i=0;i<24;i++){const m=(a+b)/2;PIN=[dir[0]*m,T[1]+dir[1]*m];fz(PIN)>ELOS?b=m:a=m}
  if(v160)PIN=[598.6,405.7];
  const rasgo=i=>{const g=g6(i)+TAU/12,l=[],q=(r,e)=>l.push(pol(r,g+e,0).slice(0,2));for(let k=0;k<=10;k++)q(86.4,mix(-.27,.27,k/10));for(let k=1;k<4;k++)q(81+5.4*Math.cos(k/4*Math.PI),.27+.066*Math.sin(k/4*Math.PI));for(let k=0;k<=10;k++)q(75.6,mix(.27,-.27,k/10));for(let k=1;k<4;k++)q(81-5.4*Math.cos(k/4*Math.PI),-.27-.066*Math.sin(k/4*Math.PI));return l};
  const rel=fabrica({CT:T,PIN,CZ,DC,DP,ELOS,...(v160?{}:{folga:30,trava:1}),furos:()=>[circulo(T[0],T[1],62.4,96),...Array.from({length:6},(_,i)=>rasgo(i)),...Array.from({length:6},(_,i)=>circulo(...pol(81,g6(i),0).slice(0,2),4.3,18))],
    parafusos:ad=>{ad('paraf_coroa','zinco',J(Array.from({length:6},(_,i)=>J(parafuso(pol(81,g6(i),CZ-3.2),Ze,6.4,5.4),cil(pol(81,g6(i),CZ-3.2),pol(81,g6(i),-37.5),4,16)))),34);
      ad('porca_coroa','zinco',J(Array.from({length:6},(_,i)=>J(torno(pol(81,g6(i),-47.8),Zd,[[4.1,0],[8.6,0],[8.6,1.2],[7,1.9]],24),torno(pol(81,g6(i),-47.8),Zd,[[7,1.2],[7,7],[6,8.2],[4.1,8.2]],6)))),34)}});
  out.push(...rel.relacao());console.log('corrente:',rel.caminho().elos.toFixed(2),'elos; pinhão em',PIN.map(x=>x.toFixed(1)).join(','));
  /* ---------- Cubo, raios e rolamentos ---------- */
  {const est=[];for(let i=0;i<6;i++)for(const [o,r] of [[-.105,86],[-.05,89],[.05,89],[.105,86],[.2,72],[.34,63.4],[TAU/6-.34,63.4],[TAU/6-.2,72]])est.push(pol(r,g6(i)+o,0).slice(0,2));
    const m=J(giro(T,CUBO,120),certo(chapa(contorno(est,2.5),[circulo(T[0],T[1],61,90),...Array.from({length:6},(_,i)=>circulo(...pol(81,g6(i),0).slice(0,2),4.2,16))],-57.2,-48)));
    /* nervuras da estrela e do pescoço, e anel dos bicos dos raios */
    for(let i=0;i<6;i++){const g=g6(i),cs=Math.cos(g),sn=Math.sin(g);m.junta(certo(placa(contorno([[27,-24],[27,-12],[50,-9.6],[64,-4],[64,14],[67.6,14],[67.6,-7],[52,-13],[36,-17]],3),-2,2,{ch:.8})).move(([r,z,w])=>[T[0]+r*cs-w*sn,T[1]+r*sn+w*cs,z]))}
    add('cubo_tras','aluminio_cubo',certo(m),34);
    /* pista de aço do tambor */
    add('tambor_tras','aco_escovado',giro(T,[[55,4],[58.6,3],[58.6,38.3],[56.6,38.3],[55,37]],130));
    add('tambor_tras__gasta','aco_escovado',giro(T,[[56,11],[55,10],[55,4],[58.6,3],[58.6,38.3],[56.6,38.3],[55,37],[55,34],[56,33]],130));
    const s=new Malha(),nip=new Malha(),R=222;for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*(la?.52:1.02),h=la?pol(74.6,ga,32.5-cr*2.4):pol(44,ga,-41.4-cr*2),r=pol(R-15,g,(la?1:-1)*4),d=uni(sub(r,h));
      s.junta(cil(h,r,1.75,8)).junta(torno(h,d,[[0,-3.6],[2.2,-3.2],[3.4,-1.6],[3.4,0],[1.7,.6]],10));nip.junta(cil(soma(r,d,-13),soma(r,d,-1),3,8)).junta(torno(soma(r,d,-3),d,[[3,0],[5,2],[5,5]],10))}
    add('raios_tras','inox',s,70);add('niples_tras','zinco',nip,40)}
  rolamento(add,'tras_d',T,6203,19,1,'rolamento_tras_tampa_d');rolamento(add,'tras_e',T,6303,-52,-1,'rolamento_tras_tampa_e');
  add('retentor_tras_e','borracha',J(anel([T[0],T[1],-55.8],Zd,17,23.5,-3.2,3.2),torno([T[0],T[1],-55.8],Ze,[[23.4,2.6],[15,3.2],[13,4.6],[12.6,3.4],[14.4,1.4]],48)));
  add('espacador_tras','zinco',anel(T,Zd,8.6,12,-37.6,6.6,.5,36));
  add('colar_tras_e','aco_escovado',torno(T,Ze,[[8.6,52.2],[12.5,52.2],[12.5,60],[16,61.4],[16,71],[15,72.8],[8.6,72.8]],44));
  add('colar_tras_d','aco_escovado',torno(T,Zd,[[8.6,19.2],[12.2,19.2],[12.2,33.6],[8.6,33.6]],44));
  /* ---------- Tambor: came para trás, braço para cima ---------- */
  const PINO=[-62,94],GA=10.2,tt=tambor({centro:T,s:1,id:'tras',a:183,hw:55,wCentro:65,garfo:-9,pino:PINO,graus:-GA,seta:62,canal:{g:GA,L:126},furo:8.7}),so=m=>m.move(([x,y,z])=>[x,y,z+DZ]);
  for(const [id,mat,m,a2] of tt.pecas)out.push([id,mat,so(m),a2]);
  const z8=p=>r1([p[0],p[1],p[2]+DZ]),mov={...tt.mov,came:{...tt.mov.came,pivo:z8(tt.mov.came.pivo)},sapatas:tt.mov.sapatas.map(s=>({...s,pivo:z8(s.pivo)}))};
  /* ---------- Vareta por cima da balança, mola, porca e pedal ---------- */
  const pr=[T[0]+PINO[0],T[1]+PINO[1],tt.wp+DZ],lv=G09(304,352.5,104),pv=G09(317,378,112),fr=[lv[0],lv[1],lv[2]-3],d=uni(sub(fr,pr));
  add('vareta','zinco',J(cil(soma(pr,d,-34),soma(fr,d,-20),3.1,16),...Array.from({length:15},(_,i)=>torno(soma(pr,d,-34+i*1.8),d,[[2.9,0],[3.5,.9],[2.9,1.8]],14)),torno(soma(pr,d,84),d,[[3.1,0],[5.6,.4],[5.6,2],[3.1,2.4]],20),
    tubo([soma(fr,d,-22),soma(fr,d,-8),soma(soma(fr,d,-2.4),Zd,2.2),[fr[0],fr[1],fr[2]+9],[fr[0],fr[1],fr[2]+30]],3.4,{lados:16,passo:2})),40);
  add('mola_vareta','zinco',mola(soma(pr,d,8),soma(pr,d,83),5,1.05,16),60);
  add('porca_regulagem_tras','zinco',(()=>{const x=d.map(q=>-q),o=soma(pr,d,-6.4),m=certo(torno(o,x,[[3.2,0],[7.6,0],[7.8,.6],[7.8,9],[6,11],[3.2,11],[3.2,0]],28));for(const s of [-1,1])m.junta(placa(contorno([[2,5.6],[9,6.4],[12,9.4],[12,15],[9,16],[2,12]],3),-2,2,{ch:.8}).move(([a,b,c])=>[o[0]+x[0]*a,o[1]+s*b+x[1]*a,o[2]+c]));return m})());
  {const ped=[];freio150((id,mat,m,a2)=>ped.push([id,mat,m,a2]));const m=ped.find(p=>p[0]==='pedal_freio')[2];if(v160)m.junta(placa(contorno([[542,338],[556,338],[555,362],[552,365],[546,365],[543,362]],3),107.4,111,{ch:.6}));/* orelha da mola do interruptor */out.push(['r_pedal_freio',v160?'preto':'prata',m,34])}
  add('cupilha_vareta','zinco',cupilha([lv[0],lv[1],lv[2]+23],[0,1,0],11),60);
  add('trava_pedal','zinco',J(torno([pv[0],pv[1],122.6],Zd,[[6.2,0],[12,0],[12,1.6],[6.2,1.6],[6.2,0]],32),cupilha([pv[0],pv[1],126.4],[0,1,0],17)),50);
  add('eixo_pedal','preto',cil([pv[0],pv[1],84],[pv[0],pv[1],129],6,28));
  add('mola_pedal','zinco',J(mola([pv[0]-104,pv[1]+52,97],[pv[0]-42,pv[1]+38,99],5.6,1.2,14),tubo([[pv[0]-42,pv[1]+38,99],[pv[0]-30,pv[1]+34,100],[lv[0]+4,lv[1]-6,101]],1.2,{lados:7}),tubo([[pv[0]-104,pv[1]+52,97],[pv[0]-114,pv[1]+54,96],[pv[0]-118,pv[1]+59,95]],1.2,{lados:7})),60);
  /* ---------- Balança prata: a mesma forma, com o ressalto que trava o espelho e o furo redondo do braço direito ---------- */
  for(const p of suspensao().filter(p=>/^r_balanca/.test(p[0]))){if(p[0]==='r_balanca'){p[1]='balanca';const c=Math.cos(GA*G),s=Math.sin(GA*G),q=(a,b)=>[T[0]+a*c-b*s,T[1]+a*s+b*c];
      p[2].junta(placa(contorno([[94,-8.2],[120,-8.2],[122,-6.4],[122,6.4],[120,8.2],[94,8.2],[92,6.4],[92,-6.4]].map(k=>q(...k)),3),50,76,{ch:1.6}))}
    else p[2].junta(chapa(circulo(...Gb(493,1001,97).slice(0,2),7.4,28),[],98,99.7));/* furo redondo do braço direito */out.push(p)}
  /* ---------- Amortecedor: olhal e corpo cromado embaixo, capa preta na metade de baixo da mola, tampa prata em cima ---------- */
  if(!v160){const A=AM,B=AMC,u=uni(sub(B,A)),L=Math.hypot(B[0]-A[0],B[1]-A[1]),x=[-u[1],u[0],0];
    add('amortecedor','fundido_liso',J(anel(A,Zd,12.1,19.4,-17,17,1,40),torno(A,u,[[0,13],[14,15],[17.4,20],[17.8,30],[17.8,L*.5],[16.6,L*.5+2],[6.4,L*.5+2],[6.4,L*.5-6],[14.6,L*.5-6],[14.6,26],[0,24]],48),torno(A,u,[[17.8,34],[30,36],[31,37.4],[31,41],[30,42],[17.8,42]],48)),36);
    add('capa_mola','preto',torno(A,u,[[31.4,37],[34.6,37],[35.4,38],[35.4,L*.55],[34.6,L*.55+1.2],[33,L*.55+1.2],[33,43],[31.4,43],[31.4,37]],56),36);
    add('haste_amortecedor','cromado',cil(soma(A,u,L*.3),soma(A,u,L-20),6,28));
    const p=[];for(let i=0;i<=300;i++){const k=i/300,g=k*8.4*TAU;p.push(soma([A[0]+x[0]*25.6*Math.cos(g),A[1]+x[1]*25.6*Math.cos(g),25.6*Math.sin(g)],u,mix(48,L-40,k)))}add('mola','mola_preta',tubo(p,5,{lados:10,passo:30}));
    add('batente_amortecedor','borracha',torno(A,u,[[6.3,L-70],[11,L-70],[13.6,L-66],[12,L-60],[14,L-55],[12.4,L-49],[14.4,L-42],[14.4,L-36],[6.3,L-36],[6.3,L-70]],36),40);
    add('amortecedor_corpo','fundido_liso',J(torno(A,u,[[6.2,L-35],[31,L-35],[32,L-34],[32,L-29],[30,L-26.6],[22,L-24],[17,L-20],[15,L-14],[0,L-12]],48),anel(B,Zd,9.6,16.4,-15,15,1,36)),38);
    add('embolo_amortecedor','aco_escovado',J(torno(A,u,[[0,L*.3-6],[9,L*.3-6],[14.4,L*.3-5],[14.4,L*.3+5],[9,L*.3+6],[0,L*.3+6]],36)),30);
    add('coxim_amortecedor','borracha',anel(B,Zd,5.6,9.5,-16.4,16.4,.5,28))}
  const cam=[T[0]+tt.cam[0],T[1]+tt.cam[1]],anda=Math.hypot(pr[0]-cam[0],pr[1]-cam[1])*Math.sin(GA*G),Lp=Math.hypot(lv[0]-pv[0],lv[1]-pv[1]);
  /* o braço do pedal fica acima do eixo dele: para a vareta ir para a frente, gira no sentido do relógio */
  return {pecas:out,tt,mov,PIN,rel,lv,pv,pedal:{malhas:['r_pedal_freio'],pivo:r1(pv),eixo:[0,0,1],graus:+(-Math.asin(Math.min(1,anda/Lp))*180/Math.PI).toFixed(1),haste:{malhas:['r_vareta','r_mola_vareta','r_porca_regulagem_tras','r_cupilha_vareta','r_pino_conexao_tras'],anda:[+(anda*d[0]).toFixed(2),+(anda*d[1]).toFixed(2),0]}}};
}
