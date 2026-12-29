// Os dois freios das Pop: tambor na frente com cabo e tambor atrás com vareta. Pop 100: manual, capítulos 12 e 13.
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,sub,uni,soma,mix} from '../../carenagens/gerador/geo.mjs';
import {TAU,J,Zd,linhaDoMeio} from './comum.mjs';
import {tambor,certo} from './tambor.mjs';
import {cubo} from './cubos-pop.mjs';
const mola=(a,b,r,f,n)=>{const d=uni(sub(b,a)),x=uni([-d[1],d[0],0]),y=[d[1]*x[2]-d[2]*x[1],d[2]*x[0]-d[0]*x[2],d[0]*x[1]-d[1]*x[0]],l=[];for(let i=0;i<=n*16;i++){const t=i/(n*16),g=t*n*TAU,o=[0,1,2].map(k=>mix(a[k],b[k],t)+r*(x[k]*Math.cos(g)+y[k]*Math.sin(g)));l.push(o)}return tubo(l,f,{lados:7,passo:300})};
/* cupilha: aro numa ponta e as duas pernas abertas na outra */
export const cupilha=(o,d,L=16)=>{const a=soma(o,d,-L/2),b=soma(o,d,L/2),v=[d[1],-d[0],0];return J(tubo([a,b],1.1,{lados:8}),tubo(Array.from({length:13},(_,i)=>{const g=i/12*TAU;return soma(soma(a,d,-3+3*Math.cos(g)),v,2.6*Math.sin(g))}),.9,{lados:7}),tubo([b,soma(soma(b,d,3),v,3),soma(soma(b,d,4),v,7)],.9,{lados:7}))};
export function freiosPop({D,T,maos,cabo,pedal,vareta,fendas,limita=[10,-78],lb=10.6}){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]);
  const td=tambor({centro:D,s:-1,id:'diant',a:52,hw:52.4,wCentro:57.6,garfo:-9,pino:[62,-74],graus:-10.2,retorno:true,seta:140,frente:true,encaixe:116,veloc:[[-20,20,45],[-46,14,50]],batenteCabo:[-36,-74]});
  const tt=tambor({centro:T,s:1,id:'tras',a:155,hw:55,wCentro:62,garfo:-9,pino:[-28,-58],graus:10.2,seta:62,orelha:[10,-78]});
  out.push(...td.pecas,...tt.pecas);
  for(const [id,c,s] of [['diant',D,-1],['tras',T,1]]){const q=cubo(id);for(const [n,mat,suf] of [['cubo','aluminio_cubo',''],['tambor','aco_escovado',''],['gasto','aco_escovado','__gasta']]){const m=q[n];m.move(p=>[c[0]+p[0],c[1]+p[1],s*p[2]]);if(s<0)m.t=m.t.map(([a,b,d])=>[a,d,b]);add((n==='gasto'?'tambor':n)+'_'+id+suf,mat,m,34)}}
  /* ---------- Cabo da frente: capa, ponta com rosca, mola e porca de regulagem ---------- */
  const pc=[D[0]+62,D[1]-74,-td.wp],bc=[D[0]-36,D[1]-74,-td.wp],X=[1,0,0];
  add('ponta_cabo_diant','aco_escovado',J(cil(soma(bc,X,-10),soma(pc,X,-22),1.3,10),cil(soma(pc,X,-24),soma(pc,X,32),2.9,16),...Array.from({length:13},(_,i)=>torno(soma(pc,X,8+i*1.8),X,[[2.7,0],[3.25,.9],[2.7,1.8]],14))),40);
  add('mola_cabo_diant','zinco',J(mola(soma(bc,X,10),soma(pc,X,-8),4.6,.8,15)),60);
  const porca=(o,x)=>{const m=certo(torno(o,x,[[3.1,0],[7.2,0],[7.4,.6],[7.4,8.6],[6,10],[3.1,10],[3.1,0]],28));for(const s of [-1,1])m.junta(placa(contorno([[2,5.4],[9,6],[12,9],[12,14],[9,15],[2,11]],3),-2,2,{ch:.8}).move(([a,b,c])=>[o[0]+x[0]*a,o[1]+s*b+x[1]*a,o[2]+c]));return m};
  add('porca_regulagem_diant','zinco',porca(soma(pc,X,6.4),X),34);
  add('terminal_cabo_diant','zinco',J(torno(soma(bc,X,-9.4),[-1,0,0],[[1.5,0],[6,0],[6.4,.6],[6.4,7],[5.4,8],[5.4,24],[1.5,24],[1.5,0]],28)),34);
  const l=[soma(bc,X,-30),...cabo];add('cabo_diant','borracha',tubo(l,4.2,{lados:14,passo:6}),60);
  add('terminal_cabo_manete','zinco',(()=>{const f=l.at(-1),d=uni(sub(maos.entra,f));return J(torno(f,d,[[0,-14],[5.6,-14],[6,-13],[6,0],[4.4,1.4],[4.4,12],[0,12]],26),torno(soma(f,d,4),d,[[4.4,0],[8,0],[8,5],[4.4,5]],6))})(),34);
  /* ---------- Vareta de trás, mola, porca, junção com cupilha e braço limitador ---------- */
  const pr=[T[0]-28,T[1]-58,tt.wp],fr=[vareta[0],vareta[1],vareta[2]-13],d=uni(sub(fr,pr));
  add('vareta','zinco',J(cil(soma(pr,d,-34),soma(fr,d,-22),2.9,16),...Array.from({length:14},(_,i)=>torno(soma(pr,d,-34+i*1.8),d,[[2.7,0],[3.25,.9],[2.7,1.8]],14)),torno(soma(pr,d,96),d,[[2.9,0],[5.2,.4],[5.2,2],[2.9,2.4]],20),
    /* ponta dobrada, que atravessa o braço do pedal (de 2009 em diante) */tubo([soma(fr,d,-24),soma(fr,d,-9),soma(soma(fr,d,-2.6),Zd,2.4),[fr[0],fr[1],fr[2]+9],[fr[0],fr[1],fr[2]+27]],3.4,{lados:16,passo:2})),40);
  add('mola_vareta','zinco',mola(soma(pr,d,8),soma(pr,d,95),4.8,.9,20),60);
  add('porca_regulagem_tras','zinco',porca(soma(pr,d,-6.4),d.map(x=>-x)),34);
  add('cupilha_vareta','zinco',cupilha([fr[0],fr[1],fr[2]+22],[0,1,0],10),60);
  const o=[T[0]+limita[0],T[1]+limita[1]],e=[296,204];
  {const L=Math.hypot(e[0]-o[0],e[1]-o[1]),u=[(e[0]-o[0])/L,(e[1]-o[1])/L];add('braco_limitador',fendas?'zinco':'preto',certo(chapa(contorno([[-11,0],[-8,-8.4],[0,-10.6],[L*(lb>11?.2:1),-lb],[L,-10.6],[L+8,-8.4],[L+11,0],[L+8,8.4],[L,10.6],[L*(lb>11?.2:1),lb],[0,10.6],[-8,8.4]],4),[circulo(0,0,5.2,20),circulo(L,0,5.2,20),...(fendas?[.12,.36,.62].map(k=>contorno([[k*L,-4.4],[k*L+44,-4.4],[k*L+48,0],[k*L+44,4.4],[k*L,4.4],[k*L-4,0]],2)):[])],60.5,64.5).move(([a,b,c])=>[o[0]+u[0]*a-u[1]*b,o[1]+u[1]*a+u[0]*b,c])),34)}
  add('paraf_limitador','zinco',J(parafuso([...o,32],[0,0,-1],6,5),cil([...o,31],[...o,76],4.6,18),parafuso([...o,67.4],Zd,6,6)),34);
  add('borracha_limitador','borracha',J(certo(torno([...o,0],Zd,[[4.8,46.8],[10.4,46.8],[10.8,47.6],[10.8,59.4],[10.4,60.2],[4.8,60.2],[4.8,46.8]],32))),34);
  add('cupilha_limitador','zinco',cupilha([o[0],o[1],74.6],[0,1,0],13),60);
  /* ---------- Pedal: eixo, braço que puxa a vareta e a alavanca até a sapata ---------- */
  {const {pivo:v,ponta}=pedal,ang=Math.atan2(fr[1]-v[1],fr[0]-v[0]),L=Math.hypot(fr[1]-v[1],fr[0]-v[0]),r=(a,b)=>[v[0]+Math.cos(ang)*a-Math.sin(ang)*b,v[1]+Math.sin(ang)*a+Math.cos(ang)*b],z=vareta[2];
    add('pedal_freio','fundido_liso',J(certo(torno([v[0],v[1],0],Zd,[[9.2,z-4],[14,z-4],[14.6,z-3.2],[14.6,z+32],[14,z+33],[9.2,z+33],[9.2,z-4]],40)),certo(chapa(contorno([[0,-13],[-11,-7],[-13,0],[-11,7],[0,13],[L*.6,8.4],[L,7.6],[L+7.6,0],[L,-7.6],[L*.6,-8.4]],3).map(p=>r(...p)),[circulo(v[0],v[1],9.4,28),circulo(fr[0],fr[1],3.8,18)],z-3.4,z+3.4)),...ponta(z)),40);
    add('trava_pedal','zinco',J(certo(torno([v[0],v[1],0],Zd,[[8.2,z+33.6],[14,z+33.6],[14,z+35.6],[8.2,z+35.6],[8.2,z+33.6]],32)),cupilha([v[0],v[1],z+39.4],[0,1,0],22)),50);
    add('eixo_pedal','preto',J(cil([v[0],v[1],z-30],[v[0],v[1],z+44],8.4,28)),34);
    add('mola_pedal','zinco',J(mola([v[0]-98,v[1]+34,z+14],[v[0]-34,v[1]+22,z+14],6,1.2,13),tubo([[v[0]-34,v[1]+22,z+14],[v[0]-12,v[1]+14,z+14],[v[0]-8,v[1]+13,z+12]],1.2,{lados:7}),tubo([[v[0]-98,v[1]+34,z+14],[v[0]-114,v[1]+37,z+14],[v[0]-116,v[1]+42,z+12]],1.2,{lados:7})),60)}
  const r1=p=>p.map(x=>Math.round(x*10)/10),pv=pedal.pivo,Lp=Math.hypot(fr[0]-pv[0],fr[1]-pv[1]),anda=Math.hypot(28,58)*0+Math.hypot(T[0]-28-(T[0]+tt.cam[0]),-58-tt.cam[1])*Math.sin(10.2*Math.PI/180),gp=-Math.asin(anda/Lp)*180/Math.PI;
  const andaC=Math.hypot(62-td.cam[0],-74-td.cam[1])*Math.sin(10.2*Math.PI/180);
  return {pecas:out,td,tt,caminho:linhaDoMeio([soma(pc,X,-2),bc,...l]),freio:{dianteiro:td.mov,traseiro:tt.mov,
    manete:{malhas:['r_manete_d'],pivo:r1(maos.pivo),eixo:[0,1,0],graus:-12,cabo:{malhas:['r_ponta_cabo_diant','r_porca_regulagem_diant','r_pino_conexao_diant'],anda:[+(-andaC).toFixed(2),0,0]}},
    pedal:{malhas:['r_pedal_freio'],pivo:r1([pv[0],pv[1],vareta[2]]),eixo:[0,0,1],graus:+gp.toFixed(1),haste:{malhas:['r_vareta','r_mola_vareta','r_porca_regulagem_tras','r_cupilha_vareta','r_pino_conexao_tras'],anda:[+(anda*d[0]).toFixed(2),+(anda*d[1]).toFixed(2),0]}}}}
}
