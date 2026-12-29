// Freio a tambor da frente da Titan KS e ES (150 de 2004 a 2010 e 125 KS): espelho no lado esquerdo, tambor de 130 mm, cabo que vem por trás e por baixo.
// Forma do espelho e do cubo: fotos das peças de reposição e da roda montada. Diâmetro do tambor e ordem das peças: manuais. O resto por dentro é aproximado.
// Tudo é desenhado do centro da roda: x para a frente, y para cima e w para fora da moto, no lado esquerdo (w = -z).
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,soma,sub,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {TAU,J,Zd,linhaDoMeio} from './comum.mjs';
import {tambor,certo,giro,setor} from './tambor.mjs';
import {freiosTitan,mola} from './titan-freios.mjs';
import {FACE_KS} from './rodas-raio.mjs';
const G=Math.PI/180,K=65/55,DW=13,CAMG=15;const DOIS=23;let PINO=[84,-58],BAT=[-27,-72];
const rm=(m,g)=>{const c=Math.cos(g),s=Math.sin(g);return m.move(([x,y,w])=>[x*c-y*s,x*s+y*c,w])};
const FRENTE=/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_|paraf_oco_diant|arruela_oco_diant|suporte_pinca|paraf_pinca_diant|flexivel_|presilha_mangueira|miolo_disco_diant|disco_diant|paraf_disco_diant|.*_mestre$|manete_freio|pivo_manete_d)/;
/* espelho de alumínio. cam: centro do came; furo: raio do furo dele; topo: altura do pescoço */
function espelho(cam,anc,F0,topo,wp,marca,{semVeloc,dois}={}){
  const m=giro([0,0,0],[[6.4,77.4],[14.6,77.4],[15.6,76.4],[16.6,63],[19,60.4],[26,58.8],[42,56.8],[58,54.4],[67,52.4],[72.4,50.6],[73.2,49.6],[73.2,48],[63.9,48],[63.2,45.4],[61.4,45.4],[60,48.6],[55,51],[38,52.6],[35.4,50.6],[34.4,40.6],[33.4,36.4],[29.4,36.4],[29.2,41.6],[25.4,41.6],[25.4,54.8],[6.4,54.8]],110);
  /* pescoço do came, com o degrau e o furinho da mola, e pino de ancoragem */
  m.junta(giro([...cam,0],[[8.35,43],[13.6,43],[15,50],[15.2,topo-1.4],[14.4,topo],[12.7,topo],[12.7,topo-4.4],[8.35,topo-4.4]],48)).junta(giro([...anc,0],[[0,15.4],[5.6,15.4],[6.5,16.4],[6.5,42.6],[10.6,43.8],[11.8,50],[11.8,54],[0,54]],36));
  {const g=Math.atan2(cam[1],cam[0])+TAU/2+.5,c=[cam[0]+15.4*Math.cos(g),cam[1]+15.4*Math.sin(g)];m.junta(certo(chapa(contorno([...Array.from({length:9},(_,i)=>{const q=g+mix(-.75,.75,i/8);return [cam[0]+19.4*Math.cos(q),cam[1]+19.4*Math.sin(q)]}),[cam[0]+13*Math.cos(g+1.1),cam[1]+13*Math.sin(g+1.1)],[cam[0]+13*Math.cos(g-1.1),cam[1]+13*Math.sin(g-1.1)]],1.6),[circulo(cam[0]+16.6*Math.cos(g),cam[1]+16.6*Math.sin(g),1.5,14)],54,61)))}
  /* nervuras de dentro, em estrela */
  for(let i=0;i<8;i++)m.junta(rm(placa([[34.6,-1.8,1],[61,-1.8,1],[61,1.8,1],[34.6,1.8,1]],46.4,53.6,{ch:.7}),F0+.39+i/8*TAU));
  /* encaixe da bengala: dois trilhos que saem do cubo do espelho, com o vão no meio e o ressalto do fundo */
  {const g=117.4*G,trilho=q=>placa(contorno([[4,q*7,1],[63,q*7,1],[63,q*15.5,1],[4,q*14.4,1]],4),52,71.6,{ch:1.5}),fundo=placa([[14,-7.4,1],[36,-7.4,1],[36,7.4,1],[14,7.4,1]],54,63,{ch:1});
    for(const q of [-1,1]){m.junta(rm(trilho(q),g));/* rampa por fora de cada trilho */m.junta(rm(placa(contorno([[16,q*14,1],[64,q*15,1],[66,q*23,1],[30,q*17,1]],4),51,58.6,{ch:2.2}),g))}m.junta(rm(fundo,g))}
  /* saída do cabo do velocímetro: tubo deitado, com a ponta quadrada para trás */
  if(!semVeloc){const a=[8,-19.6,60],b=[-50,-17.2,60],d=uni(sub(b,a));m.junta(certo(torno(a,d,[[0,-2],[6.6,-2],[8,-.6],[8.4,50],[8.4,60],[0,60]],36))).junta(certo(torno(b,d,[[4.2,-4],[9.4,-4],[10,-3],[10,20],[9.2,21],[4.2,21],[4.2,-4]],36)));
    const bl=placa([[-70,-26.4,1],[-52,-27,1],[-52,-7.4,1],[-70,-6.8,1]],50,69,{ch:1.6,furos:[contorno([[-66,-20],[-58,-20],[-58,-13.4],[-66,-13.4]],2)]});m.junta(bl)}
  /* reforço de baixo, em degrau, e a orelha onde a capa do cabo do freio encosta */
  m.junta(setor(54,74.4,49,56,266,334,3)).junta(setor(56,78,49,59.6,238,262,3));
  {const [x,y]=BAT;m.junta(placa(contorno([[x-8,y-9],[x+8,y-9],[x+9,y+14],[x-9,y+14]],3),50,wp,{ch:1.4})).junta(certo(torno([x-9,y,wp],[1,0,0],[[3.4,0],[8,0],[8.8,.8],[8.8,17.2],[8,18],[3.4,18],[3.4,0]],34)))}
  /* freio combinado: a segunda orelha, com o segundo cabo por baixo do primeiro */
  if(dois){const [x,y]=BAT;m.junta(placa(contorno([[x-8,y-DOIS-9],[x+8,y-DOIS-9],[x+8,y-6],[x-8,y-6]],3),wp-9,wp+6,{ch:1.4})).junta(certo(torno([x-9,y-DOIS,wp],[1,0,0],[[3.4,0],[8,0],[8.8,.8],[8.8,17.2],[8,18],[3.4,18],[3.4,0]],34)))}
  /* triângulo do limite de desgaste */
  {const u=[Math.cos(marca),Math.sin(marca)],n=[-u[1],u[0]];m.junta(placa([[21.6,0],[26.4,-3],[26.4,3]].map(([k,q])=>[cam[0]+u[0]*k+n[0]*q,cam[1]+u[1]*k+n[1]*q,1]),48,56.2,{ch:.4}))}
  return m}
/* maos: {pivo do manete, entra: ponto onde o cabo entra no suporte, sai: direção de saída}; caminho: por onde o cabo sobe, da orelha do espelho ao guidão */
export function freiosTitanKS({D,T,F,fixa,maos,caminho,veloc,chapa125=false,des=0,pino,bat,semVeloc=false,dois,equaliza=false}){
  if(pino)PINO=pino;if(bat)BAT=bat;/* des: quanto o conjunto chega mais para fora, em mm (Biz: negativo, porque a bengala é mais para dentro) */
  const base=freiosTitan({D,T,F,fixa,cbs:equaliza?'cabo':false,c125:chapa125}),out=base.pecas.filter(p=>!FRENTE.test(p[0])),r1=p=>p.map(x=>Math.round(x*10)/10);
  const P=([x,y,w])=>[D[0]+x,D[1]+y,-w-des],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]),addW=(id,mat,m,a)=>{m.move(P);m.t=m.t.map(([p,q,r])=>[p,r,q]);add(id,mat,m,a)};
  const SETA=80,GR=-10.2,td=tambor({centro:[0,0,0],s:-1,id:'diant',a:CAMG,hw:52.4,wCentro:57.6,garfo:-9,pino:PINO.map(x=>x/K),graus:GR,retorno:true,seta:SETA,frente:true,encaixe:116,veloc:[[-20,20,45],[-46,14,50]],batenteCabo:[-36,-74]}),poe=p=>[D[0]+p[0]*K,D[1]+p[1]*K,p[2]-DW-des];
  for(const [id,mat,m,a] of td.pecas)if(id!=='r_espelho_freio_diant')out.push([id,mat,m.move(poe),a]);
  const cam=td.cam.map(x=>x*K),anc=td.anc.map(x=>x*K),wp=td.wp+DW;
  addW('espelho_freio_diant','fundido',espelho(cam,anc,(CAMG-90)*G,52.4-6.4+DW,wp,(SETA-26)*G,{semVeloc,dois}));
  addW('tambor_diant','aco_escovado',giro([0,0,0],[[65,9],[69.4,8],[69.4,46],[67,47.4],[65,46]],130));
  addW('tambor_diant__gasta','aco_escovado',giro([0,0,0],[[66.2,16],[65,15],[65,9],[69.4,8],[69.4,46],[67,47.4],[65,46],[65,44],[66.2,43]],130));
  /* ---------- Cabo do freio: ponta com rosca, mola, porca de regulagem, capa e ponta de cima ---------- */
  const pc=P([...PINO,wp]),bc=P([...BAT,wp]),X=uni(sub(pc,bc)),porca=(o,x)=>{const m=certo(torno(o,x,[[3.1,0],[7.2,0],[7.4,.6],[7.4,8.6],[6,10],[3.1,10],[3.1,0]],28));for(const s of [-1,1])m.junta(placa(contorno([[2,5.4],[9,6],[12,9],[12,14],[9,15],[2,11]],3),-2,2,{ch:.8}).move(([a,b,c])=>[o[0]+x[0]*a-x[1]*s*b,o[1]+x[1]*a+x[0]*s*b,o[2]+c]));return m};
  add('ponta_cabo_diant','aco_escovado',J(cil(soma(bc,X,-10),soma(pc,X,-26),1.3,10),cil(soma(pc,X,-28),soma(pc,X,32),2.9,16),...Array.from({length:13},(_,i)=>torno(soma(pc,X,8+i*1.8),X,[[2.7,0],[3.25,.9],[2.7,1.8]],14))),40);
  add('mola_cabo_diant','zinco',mola(soma(bc,X,11),soma(pc,X,-9),4.8,.85,18),60);
  add('porca_regulagem_diant','zinco',porca(soma(pc,X,6.4),X));
  add('terminal_cabo_diant','zinco',torno(soma(bc,X,-9.8),X.map(x=>-x),[[1.5,0],[6.4,0],[6.8,.6],[6.8,7],[5.6,8],[5.6,26],[1.5,26],[1.5,0]],28));
  const l=[soma(bc,X,-32),...caminho];add('cabo_diant','borracha',tubo(l,4.2,{lados:14,passo:6}),60);
  add('terminal_cabo_manete','zinco',(()=>{const f=l.at(-1),d=uni(sub(maos.entra,f));return J(torno(f,d,[[0,-14],[5.6,-14],[6,-13],[6,0],[4.4,1.4],[4.4,12],[0,12]],26),torno(soma(f,d,4),d,[[4.4,0],[8,0],[8,5],[4.4,5]],6))})());
  /* ---------- Segundo cabo (freio combinado por cabo): prende mais abaixo no mesmo braço, com pino, mola e porca próprios (S18 7-29) ---------- */
  let cabo2;if(dois){const g=Math.atan2(PINO[1]-cam[1],PINO[0]-cam[0]),P2=[BAT[0]+(PINO[0]-BAT[0])+Math.cos(g)*DOIS/-Math.sin(g),PINO[1]-DOIS],p2=P([...P2,wp]),b2=P([BAT[0],BAT[1]-DOIS,wp]),x=uni(sub(p2,b2)),L=Math.hypot(P2[0]-cam[0],P2[1]-cam[1]),L1=Math.hypot(PINO[0]-cam[0],PINO[1]-cam[1]),hw=52.4+DW;
    const extra=gi=>{const c=Math.cos(g),s=Math.sin(g),q=([a,b])=>[cam[0]+c*a-s*b,cam[1]+s*a+c*b],fo=contorno([[L1-6,-9.4],[L1+6,-8.8],[(L1+L)/2,-6.6],[L-5,-9],[L+6,-8.6],[L+10,0],[L+6,8.6],[L-5,9],[(L1+L)/2,6.6],[L1+6,8.8],[L1-6,9.4],[L1+6.6,3.6],[L1+6.6,-3.6]],2.4).map(q),m=J(...[[hw+.4,hw+3.4],[hw-9,hw-6.2]].map(([a,b])=>certo(chapa(fo,[circulo(...q([L,0]),6.3,24)],a,b))),placa(contorno([[(L1+L)/2-2,-6.4],[(L1+L)/2+2,-6.4],[(L1+L)/2+2,6.4],[(L1+L)/2-2,6.4]],2).map(q),hw-9,hw+3.4,{ch:.5}));
      if(gi){const C=Math.cos(gi),S=Math.sin(gi);m.move(([a,b,w])=>{const X0=a-cam[0],Y0=b-cam[1];return [cam[0]+X0*C-Y0*S,cam[1]+X0*S+Y0*C,w]})}m.move(P);m.t=m.t.map(([a,b,k])=>[a,k,b]);return m};
    const gf=26*Math.sign(GR)*G;for(const p of out){if(p[0]==='r_braco_freio_diant')p[2].junta(extra(0));if(p[0]==='r_braco_freio_diant__gasta')p[2].junta(extra(gf))}
    addW('pino_conexao_cbs_diant','aco_escovado',certo(torno([...P2,wp],Zd,[[0,-11.4],[5.4,-11.4],[6,-10.8],[6,10.8],[5.4,11.4],[0,11.4]],28)));
    add('ponta_cabo_cbs_diant','aco_escovado',J(cil(soma(b2,x,-10),soma(p2,x,-26),1.3,10),cil(soma(p2,x,-28),soma(p2,x,32),2.9,16),...Array.from({length:13},(_,i)=>torno(soma(p2,x,8+i*1.8),x,[[2.7,0],[3.25,.9],[2.7,1.8]],14))),40);
    add('mola_cabo_cbs_diant','zinco',mola(soma(b2,x,11),soma(p2,x,-9),4.8,.85,18),60);add('porca_regulagem_cbs_diant','zinco',porca(soma(p2,x,6.4),x));
    add('terminal_cabo_cbs_diant','zinco',torno(soma(b2,x,-9.8),x.map(k=>-k),[[1.5,0],[6.4,0],[6.8,.6],[6.8,7],[5.6,8],[5.6,26],[1.5,26],[1.5,0]],28));
    const l2=[soma(b2,x,-32),...dois];add('cabo_cbs_diant','borracha',tubo(l2,4.2,{lados:14,passo:6}),60);
    cabo2={caminho:linhaDoMeio([soma(p2,x,-2),b2,...l2]),malhas:['r_ponta_cabo_cbs_diant','r_porca_regulagem_cbs_diant','r_pino_conexao_cbs_diant'],anda:x.map(k=>+(-L*Math.sin(-GR*G)*k).toFixed(2))}}
  /* ---------- Cabo do velocímetro ---------- */
  if(!semVeloc){const a=P([-70,-16.6,60]),d=uni(sub(a,P([-50,-17.2,60])));add('cabo_veloc','borracha',J(torno(a,d,[[0,-14],[4,-14],[4,0],[7.6,0],[7.6,12],[6.4,14],[6.4,24],[5,28],[4,40],[0,40]],28),tubo([soma(a,d,34),soma(a,d,54),...veloc],3.1,{lados:14,passo:12})),40)}
  const r=Math.hypot(PINO[0]-cam[0],PINO[1]-cam[1]),andaC=r*Math.sin(-GR*G),mov={...td.mov,came:{...td.mov.came,pivo:r1(poe(td.mov.came.pivo))},sapatas:td.mov.sapatas.map(s=>({...s,pivo:r1(poe(s.pivo))}))};
  return {...base,pecas:semVeloc?out.filter(p=>!/^r_(engrenagem|arruela)_veloc/.test(p[0])):out,cabo2,td:{...td,cam,wp},semCbs:true,tamborD:true,ex:[0,0,-1],caminho:linhaDoMeio([soma(pc,X,-2),bc,...l]),dentroPinca:undefined,cubo:FACE_KS,
    freioD:td.mov&&mov,manete:{malhas:['r_manete_d'],pivo:r1(maos.pivo),eixo:[0,1,0],graus:-12,cabo:{malhas:['r_ponta_cabo_diant','r_porca_regulagem_diant','r_pino_conexao_diant'],anda:X.map(x=>+(-andaC*x).toFixed(2))}}};
}
