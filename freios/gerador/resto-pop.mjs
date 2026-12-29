// Relação, suspensões, direção e rodas das Pop. Formas das fotos de peças soltas; medidas de fora iguais às da área Carenagens; as de dentro da bengala são aproximadas.
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,allen,caixa,soma,sub,uni,mix,cruz} from '../../carenagens/gerador/geo.mjs';
import {roda as rodaRaiada} from '../../carenagens/gerador/resto-pop.mjs';
import {TAU,LD,Zd,Ze,J,anel,oring,PASSO} from './comum.mjs';
import {fabrica} from './relacao.mjs';
import {direcao} from './direcao.mjs';
import {certo,giro} from './tambor.mjs';
import {PERFIL} from './cubos-pop.mjs';
import {fatia} from './pneu-fatia.mjs';
import {face,dens,ANG} from './corte.mjs';
/* ---------- Garfo: t desce pela bengala, o vai para a frente ---------- */
export const fd=[.4463,-.8949,0],cima=[-.4463,.8949,0],fn=[.8949,.4463,0];
const RECUO=12,F0=[1226-390*.4986-fn[0]*RECUO,668-fn[1]*RECUO],T1=212;
export const F=(t,o=0,z=0)=>[F0[0]+fd[0]*t+fn[0]*o,F0[1]+fd[1]*t+fn[1]*o,z];
export const COL=h=>[979+cima[0]*h,650+cima[1]*h,0];/* eixo da coluna */
const ACHA=(p)=>{const d=[p[0]-F0[0],p[1]-F0[1]];return [d[0]*fd[0]+d[1]*fd[1],d[0]*fn[0]+d[1]*fn[1]]};
export const PNEUS={diant:{R:276,w:32,aro:220,passo:27,k:.52,largo:5.5,fundo:-4,alto:5,barra:2.2,grosso:6},tras:{R:259,w:43,aro:181,passo:30,k:.72,largo:6.5,fundo:-4.5,alto:5.5,barra:2.4,grosso:7}};
export function restoPop(c){
  const {D,T,CZ,DC,DP,ELOS,PIN,pivo,amort,ZB=88}=c,out=[],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]);
  /* ================= Relação ================= */
  const g4=i=>i/4*TAU+.4,pr=(r,g,z)=>[T[0]+r*Math.cos(g),T[1]+r*Math.sin(g),z];
  const rel=fabrica({CT:T,PIN,CZ,DC,DP,ELOS,folga:26,trava:1,furos:()=>[circulo(...T.slice(0,2),34.5,72),...[0,1,2,3].map(i=>circulo(...pr(54,g4(i),0).slice(0,2),5.2,20))],
    parafusos:ad=>{ad('prisioneiro_coroa','zinco',J([0,1,2,3].map(i=>J(cil(pr(54,g4(i),-40),pr(54,g4(i),CZ-10.5),4,16),torno(pr(54,g4(i),CZ-10.5),Ze,[[4,0],[3.2,1],[0,1]],16)))),34);
      ad('porca_coroa','zinco',J([0,1,2,3].map(i=>J(torno(pr(54,g4(i),CZ-3.2),Ze,[[4.1,0],[9.4,0],[9.4,1.2],[7.6,1.9]],26),torno(pr(54,g4(i),CZ-3.2),Ze,[[7.6,1.2],[7.6,5.6],[6.6,6.6],[4.1,6.6]],6)))),34)}});
  for(const p of rel.relacao())out.push(p);
  console.log('corrente:',rel.caminho().elos.toFixed(2),'elos do desenho para',ELOS);
  /* ================= Suspensão dianteira ================= */
  for(const q of LD){const z=78*q,l=q>0?'_d':'_e',em=t=>F(t,0,z),ad=(id,mat,m,a)=>add(id+l,mat,m,a);
    ad('tubo_bengala','cromado',torno(em(0),fd,[[10.6,0],[12.6,0],[13,.6],[13,398],[12.2,400],[10.6,400],[10.6,0]],40),30);
    ad('bujao_bengala','zinco',J(torno(em(0),cima,[[0,-13],[10,-13],[10,-8],[9,-7.6],[9,-5],[10.2,-4.6],[10.2,-.4],[13,-.4],[13,2],[12,2.6],[9.6,2.6]],32),torno(em(0),cima,[[9.6,2.4],[9.6,8],[8.6,9],[0,9]],6)));
    ad('anel_bujao','borracha',oring(em(6.3),cima,9.5,.95,40));
    /* mola: a ponta cônica fica para baixo */
    {const p=[],n=44;for(let i=0;i<=n*12;i++){const k=i/(n*12),g=k*n*TAU,s=k<.7?k/.7*.8:.8+(k-.7)/.3*.2,t=mix(15,331,s),r=k>.955?mix(8.6,6.4,(k-.955)/.045):8.6,e=em(t);p.push([e[0]+fn[0]*r*Math.cos(g),e[1]+fn[1]*r*Math.cos(g),z+r*Math.sin(g)])}ad('mola_bengala','mola_aco',tubo(p,1.65,{lados:7,passo:400}),60)}
    ad('pistao_bengala','aco_escovado',J(torno(em(332),fd,[[4,0],[10.3,0],[10.3,3],[9.5,3.4],[9.5,6.2],[10.3,6.6],[10.3,12],[7,14],[5.4,16],[5.4,166],[7.4,167],[7.4,173],[0,173]],32),torno(em(332),fd,[[4,0],[4,26],[0,26]],20)),30);
    ad('anel_pistao_bengala','preto_brilho',anel(em(336.8),fd,9.6,10.55,-1.3,1.3,.2,40));
    {const p=[];for(let i=0;i<=84;i++){const k=i/84,g=k*7*TAU,e=em(mix(349,378,k)),b=7.6*Math.cos(g);p.push([e[0]+fn[0]*b,e[1]+fn[1]*b,z+7.6*Math.sin(g)])}ad('mola_retorno','mola_aco',tubo(p,1.2,{lados:6,passo:400}),60)}
    /* canela oca, com a orelha do eixo na frente e a nervura que sobe dela */
    const o=em(T1),[ta,oa]=ACHA(D),H=a=>T1-a,cn=J(torno(o,cima,[[4.6,-296],[4.6,-306],[12,-306],[17,-304],[19.6,-299],[20.6,-286],[20.6,-240],[20,-214],[18.6,-190],[18.2,-120],[18.6,-52],[20.4,-40],[22.6,-34],[23,-30],[23,-3],[22.2,-1.6],[18.4,-1.6],[18.4,-24],[14.2,-26],[14.2,-294],[4.6,-296]],52));
    cn.junta(torno([D[0],D[1],z],[0,0,q],[[6.3,-20],[14,-20],[15.4,-18.4],[15.4,17.4],[14,19],[6.3,19],[6.3,-20]],40));
    const nav=(pts,a,b,ch=1.4)=>placa(contorno(pts,3),Math.min(a,b),Math.max(a,b),{ch}).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],p[2]]});
    cn.junta(nav([[ta-104,12],[ta-86,17],[ta-14,oa+13],[ta+4,oa+15],[ta+15,oa+4],[ta+22,8]],z-4,z+4,1.6)).junta(nav([[ta-17,6],[ta-14,oa+6],[ta+14,oa+6],[ta+20,6]],z-14,z+14,3));
    if(q<0){/* encaixe do espelho, por dentro, e as duas orelhas da guia do cabo, atrás */
      const e=[D[0]+54*Math.cos(116*TAU/360),D[1]+54*Math.sin(116*TAU/360)],[te,oe]=ACHA(e);cn.junta(nav([[te-7,oe-7],[te+7,oe-7],[te+7,oe+7],[te-7,oe+7]],-68,-50,1.4));
      for(const t of [T1+62,T1+104])cn.junta(torno(F(t,-27,z),Zd,[[3,-4],[7,-4],[7.4,-3.4],[7.4,3.4],[7,4],[3,4],[3,-4]],24)).junta(nav([[t-6,-22],[t-9,-12],[t+9,-12],[t+6,-22]],z-3.4,z+3.4,1))}
    ad('canela','canela_pop',cn,34);
    /* guarda-pó: cone de borracha preto, como o original solto */
    ad('guarda_po','borracha',torno(o,cima,[[23.2,-22],[25.2,-22],[25.6,-21],[25.6,0],[25,2.4],[17,12.4],[15.4,13],[13.1,13],[13.1,8],[15.6,6],[21.6,0],[23.2,-3],[23.2,-22]],48));
    ad('trava_retentor','aco_escuro',anel(em(T1+4.6),cima,15.4,18.9,-.8,.8,.2,40));
    ad('retentor','borracha',J(anel(em(T1+11),cima,13.9,18.3,-4.8,4.8,.8,40),torno(em(T1+11),cima,[[14.2,4.2],[13.1,5.4],[13.2,2],[14.1,0]],40)));
    ad('arruela_retentor','zinco',anel(em(T1+18),cima,13.2,18.2,-1.1,1.1,.2,40));
    ad('paraf_fundo_bengala','zinco',torno(em(T1+306),fd,[[0,-24],[3.4,-24],[3.4,1],[6.4,1],[6.4,7.4],[5.8,8.2],[3.6,8.2],[3.6,3],[0,3]],24));
    ad('arruela_fundo_bengala','polido',anel(em(T1+306.5),fd,3.6,6.8,-.6,.6,.2,28))}
  /* ================= Direção: sem mesa superior, esferas soltas e um guarda-pó só, embaixo ================= */
  const Lq=c.tuboDir||112,oq=COL(Lq+16),dir=direcao({o:oq,cima,frente:fn,L:Lq,esferas:[23,29],rp:[17.9,22.4],rb:2.38,mesaCima:null,mesaBaixo:-Lq-13,fim:-Lq-52,topo:62,po:[0,1],batente:c.batente||42,colunaBaixo:17,anel:c.anel===undefined?33:c.anel,matQuadro:'preto_brilho'});
  for(const p of dir.pecas)out.push(p);
  /* mesa de baixo com a coluna: centro alto, braços que descem até as duas luvas, orelhas do para-lama e parafusos */
  {const h0=-13+16,L=(u,h,z)=>{const p=COL(h);return [p[0]+fn[0]*u,p[1]+fn[1]*u,z]},ub=(F(0)[0]-COL(0)[0])*fn[0]+(F(0)[1]-COL(0)[1])*fn[1],hb=(F(0)[0]-COL(0)[0])*cima[0]+(F(0)[1]-COL(0)[1])*cima[1],m=J();
    const cai=(u,z)=>-15*Math.min(1,Math.max(0,(Math.abs(z)-22)/40)),nx=(pts,a,b,ch,fu)=>placa(contorno(pts,3.4),a,b,{ch,passo:7,furos:fu}).move(([u,z,h])=>L(u,h0+h+cai(u,z),z));
    m.junta(nx([[-31,-12],[-24,-24],[-6,-34],[8,-52],[ub-19,-62],[ub-14,-78],[ub+14,-78],[ub+15,-58],[ub+3,-46],[ub-8,-28],[ub-12,0],[ub-8,28],[ub+3,46],[ub+15,58],[ub+14,78],[ub-14,78],[ub-19,62],[8,52],[-6,34],[-24,24],[-31,12]],-21,0,4));
    m.junta(giro([0,0,0],[[17.4,-40],[26,-40],[27.4,-37],[30,-8],[30,1],[28,2.4],[17.4,2.4]],56).move(([u,z,h])=>L(u,h0+h,z)));
    for(const q of LD){m.junta(giro([0,0,0],[[13.2,-58],[20.4,-58],[21.6,-56.8],[21.6,-11.2],[20.4,-10],[13.2,-10],[13.2,-58]],48).move(([u,z,h])=>L(ub+u,h+hb+6,78*q+z)));
      /* fenda da luva, atrás, com as duas abas */m.junta(J([-1,1].map(s=>placa(contorno([[-26,-52],[-14,-54],[-14,-14],[-26,-16]],3),s>0?1.4:-9,s>0?9:-1.4,{ch:1.6}).move(([u,h,z])=>L(ub+u*.98,h+hb+6,(78-0)*q+z)))));
      m.junta(cil(L(ub-4,h0-28,30*q),L(ub-4,h0-2,30*q),6,20))}
    m.junta(dir.dentes);add('mesa_baixo','preto',certo(m),36);
    add('paraf_mesa_baixo','zinco',J(LD.flatMap(q=>[-20,-44].map(h=>J(parafuso(L(ub-20.5,h+hb+6,78*q+9.4*q),[0,0,q],5.4,5),cil(L(ub-20.5,h+hb+6,78*q+9*q),L(ub-20.5,h+hb+6,78*q-10*q),3,12))))),34)}
  /* ================= Suspensão traseira ================= */
  {const m=J(),[px,py]=pivo,zt=ZB+12,rt=15,ya=T[1],y=x=>mix(ya+4,py,(x-60)/(px-60));
    for(const s of LD){m.junta(tubo([[62,y(62),zt*s],[(px+62)/2,y((px+62)/2),zt*s],[px-12,y(px-12),zt*s]],rt,{lados:36,passo:99}));
      /* olhal do pivô */m.junta(giro([px,py,(zt)*s],[[15.2,-17],[19.4,-17],[20,-16.2],[20,16.2],[19.4,17],[15.2,17],[15.2,-17]],44));
      /* chapa da ponta, com o rasgo do eixo e a ponta dobrada do esticador */
      const za=ZB*s,ras=contorno([[-26,-6.6],[18,-6.6],[21,0],[18,6.6],[-26,6.6],[-29,0]],3).map(([a,b])=>[T[0]+a,T[1]+b]);
      m.junta(chapa(contorno([[-52,15],[-40,20],[-14,21],[0,38],[18,43],[40,34],[84,26],[140,22],[146,8],[128,-10],[84,-17],[42,-19],[30,-28],[14,-31],[2,-24],[-12,-17],[-40,-15],[-52,-11]],4).map(([a,b])=>[T[0]+a,T[1]+b+(a>40?(a-40)*.06:0)]),[ras],Math.min(za-2.4*s,za+2.4*s),Math.max(za-2.4*s,za+2.4*s)));
      m.junta(placa(contorno([[-10.5,-11],[-10.5,15],[2.5,15],[2.5,-11]],2),-1.8,1.8,{ch:.6}).move(([w,b,a])=>[T[0]-52+a,T[1]+b,za+(w+3)*s]));
      /* pino do amortecedor */m.junta(cil([amort[1][0],amort[1][1],za],[amort[1][0],amort[1][1],(amort[1][2]+22)*s],7,22))}
    const xa=c.travessa||[px-128,px-66];m.junta(placa(contorno([[xa[0],-zt+8],[xa[0]+8,-zt+3],[xa[1]-6,-zt+3],[xa[1],-zt+8],[xa[1],zt-8],[xa[1]-6,zt-3],[xa[0]+8,zt-3],[xa[0],zt-8]],5),-2,2,{ch:.8}).move(([x,z,h])=>[x,y(x)+9+h,z]));
    for(const x of xa)m.junta(placa([[-zt+6,-9,1],[zt-6,-9,1],[zt-6,9,1],[-zt+6,9,1]],-2,2,{ch:.7}).move(([z,h,w])=>[x+w,y(x)+h,z]));
    /* suporte do braço limitador, lado direito: duas abas que descem do tubo */
    for(const z of [55,66.6])m.junta(placa(contorno([[276,y(296)-4],[318,y(296)-4],[312,196],[296,190],[282,196]],4),z,z+3.4,{ch:.8}));m.junta(placa([[278,y(296)-9,1],[316,y(296)-9,1],[316,y(296)-5,1],[278,y(296)-5,1]],55,zt-8,{ch:.6}));
    add('balanca','preto',m,36);
    add('paraf_limitador_frente','zinco',J(parafuso([296,204,55],Ze,6,5),cil([296,204,54],[296,204,80],4.6,16),parafuso([296,204,70.4],Zd,6,6)),34);
    for(const s of LD){const l=s>0?'_d':'_e';add('bucha_balanca'+l,'borracha',giro([px,py,zt*s],[[10,-19.5],[13.4,-19.5],[15,-18],[15,18],[13.4,19.5],[10,19.5],[10,-19.5]],40),34);add('tubo_bucha_balanca'+l,'zinco',giro([px,py,zt*s],[[6.3,-21],[9.9,-21],[9.9,21],[6.3,21],[6.3,-21]],32),34)}
    add('eixo_balanca','zinco',J(cil([px,py,-zt-24],[px,py,zt+34],6,20),parafuso([px,py,-zt-23],Ze,10,8)),34);add('porca_balanca','zinco',J(torno([px,py,zt+22],Zd,[[6.1,0],[12.4,0],[12.4,1.4],[10,2]],28),torno([px,py,zt+22],Zd,[[10,1.4],[10,10],[8.8,11.2],[6.1,11.2]],6)),34);
    for(const s of LD){const l=s>0?'_d':'_e',za=ZB*s;add('esticador'+l,'zinco',J(giro([T[0],T[1],za+5.2*s],[[6.4,-2],[13,-2],[13,2],[6.4,2],[6.4,-2]],36),placa(contorno([[-36,-5],[-8,-9],[-8,9],[-36,5]],2.4),za+3.2*s-(s<0?4:0),za+3.2*s+(s>0?4:0),{ch:.8}).move(([a,b,z])=>[T[0]+a,T[1]+b,z]),cil([T[0]-34,T[1],za+5.2*s],[T[0]-78,T[1],za+5.2*s],3,14)),34);
      add('porca_esticador'+l,'zinco',J([-54.2,-62].map((x,i)=>torno([T[0]+x,T[1],za+5.2*s],[-1,0,0],[[3.1,0],[6.2,0],[6.4,.6],[6.4,i?5:6],[3.1,i?5:6]],6))),34)}}
  doisAmortecedores(add,amort,c);
  /* ================= Rodas ================= */
  const oco=(ri,a,b,re)=>[[ri,a],[re,a],[re,b],[ri,b],[ri,a]],sela=(o,ri,re,a,b)=>giro(o,[[ri,a+.4],[ri+.4,a],[re-.6,a],[re,a+.6],[re,b-.6],[re-.6,b],[ri+.4,b],[ri,b-.4],[ri,a+.4]],44);
  const rolamento=(id,o,ri,re,a,b)=>{add('rolamento_'+id,'metal',J(sela(o,re-3.6,re,a,b),sela(o,ri,ri+3.6,a,b)),34);add('rolamento_tampa_'+id,'preto_fosco',sela(o,ri+3.5,re-3.5,a+.7,b-.7),34)};
  const rad=(o,n,cfg,valv)=>rodaRaiada((id,mat,m,a)=>add(id,mat,m,a),n,o,cfg.l,cfg.R,cfg.rf,cfg.zf,valv);
  rad(D,'diant',{l:20,R:219,rf:69,zf:[-26,30]},-1.52);rad(T,'tras',{l:24,R:180,rf:80,zf:[-28,30]},-1.4);
  const CAM={};for(const [n,o,q] of [['diant',D,-1],['tras',T,1]]){const {R,w,aro}=PNEUS[n],rc=(aro-10+R-10)/2,kr=(R-10-(aro-10))/2-1,kz=w-6;CAM[n]=[rc,kr,kz];
    add('camara_'+n,'camara',giro(o,Array.from({length:36},(_,i)=>[rc+kr*Math.cos(i/36*TAU),kz*Math.sin(i/36*TAU)]),110),34);
    const rf=aro===220?208.6:169.6;add('fita_'+n,'borracha',giro(o,[[rf,-7],[rf+1.2,-7],[rf+1.2,7],[rf,7],[rf,-7]],100),34)}
  rolamento('diant_d',D,6.1,16,44,54);rolamento('diant_e',D,6.1,16,-12.2,-2.2);
  add('retentor_diant','borracha',sela(D,9.6,16.1,54.3,58),34);add('espacador_diant','zinco',giro(D,oco(6.3,-2,43.8,8.6),30),34);add('bucha_diant','zinco',giro(D,[[6.3,54.4],[9.4,54.4],[9.4,58.2],[11.6,58.2],[11.6,59.4],[6.3,59.4],[6.3,54.4]],32),34);
  add('eixo_diant','zinco',J(cil([D[0],D[1],-98],[D[0],D[1],112],6,24),parafuso([D[0],D[1],-97],Ze,10,8)),34);add('porca_eixo_diant','zinco',J(torno([D[0],D[1],97.4],Zd,[[6.1,0],[13,0],[13,1.6],[10,2.2]],28),torno([D[0],D[1],97.4],Zd,[[10,1.6],[10,10],[8.8,11.2],[6.1,11.2]],6)),34);
  rolamento('tras_d',T,6.1,16,5.6,15.6);rolamento('tras_d2',T,6.1,16,-5.4,4.6);rolamento('tras_e',T,6.1,18.4,-75+1,-62.2);
  add('retentor_tras','borracha',sela(T,10.6,18.4,-79.6,-75),34);add('espacador_tras','zinco',giro(T,oco(6.3,-62,-5.6,9),30),34);
  add('colar_tras_e','zinco',giro(T,oco(6.3,-ZB+2.6,-74.2,10.4),32),34);add('colar_tras_d','zinco',giro(T,oco(6.3,62.3,ZB-2.6,10.4),32),34);
  add('eixo_tras','zinco',J(cil([T[0],T[1],-ZB-18],[T[0],T[1],ZB+28],6,24),parafuso([T[0],T[1],-ZB-8],Ze,10.4,8)),34);add('porca_eixo_tras','zinco',J(torno([T[0],T[1],ZB+7.6],Zd,[[6.1,0],[13.4,0],[13.4,1.6],[10.4,2.2]],28),torno([T[0],T[1],ZB+7.6],Zd,[[10.4,1.6],[10.4,11],[9,12.2],[6.1,12.2]],6)),34);
  const aponta={};/* faces do corte: pneu, câmara, aro, cubo e tambor */
  for(const [n,o,q] of [['diant',D,-1],['tras',T,1]]){const {R,w,aro}=PNEUS[n],h=R-aro,[l,RA]=n==='diant'?[20,219]:[24,180],ad=(id,mat,b,f)=>add(id+'_'+n+'__corte',mat,J(ANG.map(g=>face(o,g,dens(b,2),f?.map(k=>dens(k,2))))),40);
    const fo=[[R-2.4,0],[R-4,w*.35],[R-9,w*.66],[R-h*.36,w*.88],[R-h*.56,w*.985],[aro+h*.34,w],[aro+h*.2,w*.95],[aro+h*.09,w*.84],[aro+2,w*.72],[aro-4,w*.66]],[cr,kr,kz]=CAM[n],de=Array.from({length:15},(_,i)=>{const a=mix(Math.PI*.80,0,i/14);return [cr+(kr+.8)*Math.cos(a),(kz+.8)*Math.sin(a)]}),neg=k=>k.map(([r,z])=>[r,-z]);
    ad('pneu','borracha',[...fo,...de,...neg([...de].reverse()).slice(1),...neg([...fo].reverse()).slice(0,-1)]);
    const el=k=>Array.from({length:36},(_,i)=>[cr+(kr-k)*Math.cos(i/36*TAU),(kz-k)*Math.sin(i/36*TAU)]);ad('camara','camara',el(0),[el(2.2)]);
    ad('aro','polido',[[RA+3,-l+2],[RA+4,-l],[RA+3,-l-1.6],[RA,-l-1.4],[RA-4,-l+1],[RA-8,-l+2.5],[RA-11,-l+6],[RA-12,-l+10],[RA-15,-l+14],[RA-17,-5],[RA-17,5],[RA-15,l-14],[RA-12,l-10],[RA-11,l-6],[RA-8,l-2.5],[RA-4,l-1],[RA,l+1.4],[RA+3,l+1.6],[RA+4,l],[RA+3,l-2],[RA-3,l-5],[RA-11,0],[RA-3,-l+5]]);
    ad('cubo','aluminio_cubo',PERFIL[n].map(([r,k])=>[r,q*k]));ad('tambor','aco_escovado',(n==='tras'?[[55,-3.5],[58.6,-4.6],[58.6,33],[56.6,34.4],[55,33]]:[[55,-2.6],[58.6,-3.6],[58.6,29.2],[56.6,30.4],[55,29.4]]).map(([r,k])=>[r,q*k]));
    for(const g of [false,true]){const f=fatia(n,g,{c:o,...PNEUS[n]}),x=g?'_gasta':'';add('pneu_'+n+'__fatia'+x,'pneu',f.pneu,34);add('twi_'+n+'__fatia'+x,'borracha',f.barra,34);if(g)aponta[n]=f.aponta}}
  const f1=p=>p.map(x=>+x.toFixed(4)),n1=p=>p.map(x=>Math.round(x*10)/10);
  const [a,b]=amort;return {pecas:out,dir,rel,F,T1,CAM,aponta,v:{PIN,CZ,pivo,amort,Lam:Math.hypot(...sub(b,a)),capa:c.capa||'para_barro_ex',anel:out.some(p=>p[0]==='r_anel_coluna')}};
}

/* Par de amortecedores de trás: serve para as Pop e para as CG. c.boca, c.fimMola, c.corMola, c.corCorpo, c.corTopo, c.arame, c.raio, c.voltas */
export function doisAmortecedores(add,amort,c={}){
  /* amortecedores: mola que abre para baixo, corpo cromado embaixo, haste e batente, olhais com bucha de borracha */
  for(const s of LD){const l=s>0?'_d':'_e',a=[amort[0][0],amort[0][1],amort[0][2]*s],b=[amort[1][0],amort[1][1],amort[1][2]*s],d=uni(sub(b,a)),L=Math.hypot(...sub(b,a)),x=uni(cruz(d,Zd)),yy=cruz(d,x),E=(id,mat,m,q)=>add(id+l,mat,m,q);
    const olh=(o,v)=>J(giro(o,[[11.2,-12],[15,-12],[16,-11],[16,11],[15,12],[11.2,12],[11.2,-12]],40),torno(o,v,[[0,12],[12,13.5],[11,20],[12,24]],28)),bu=o=>J(giro(o,[[8,-13],[10.4,-13],[11.1,-12],[11.1,12],[10.4,13],[8,13],[8,-13]],36)),tb=o=>giro(o,[[5.4,-13.6],[7.9,-13.6],[7.9,13.6],[5.4,13.6],[5.4,-13.6]],28);
    E('amortecedor',c.corTopo||'aluminio_cubo',J(olh(a,d),torno(a,d,[[12,23],[22,25],[25.4,28],[25.4,33],[22,35],[8,36],[5.2,37]],44)),36);
    E('haste_amortecedor','cromado',cil(soma(a,d,34),soma(a,d,L-96),5,26),34);
    E('batente_amortecedor','borracha',torno(a,d,[[5.2,40],[11,40],[12.6,43],[12.6,50],[10,53],[12,57],[11,64],[8,70],[5.2,70]],32),34);
    {const p=[],n=c.voltas||15.5;for(let i=0;i<=n*22;i++){const k=i/(n*22),g=k*n*TAU,u=k<.5?k*.62:.31+(k-.5)*1.38;p.push(soma(soma(soma(a,d,mix(39,c.fimMola||L-92,u)),x,(c.raio||21.4)*Math.cos(g)),yy,(c.raio||21.4)*Math.sin(g)))}E('mola_amortecedor',c.corMola||'mola_amarela',tubo(p,c.arame||3.9,{lados:10,passo:30}),50)}
    E('corpo_amortecedor',c.corCorpo||'cromado',J(torno(a,d,[[14.4,c.boca||L-190],[15.4,(c.boca||L-190)+.6],[15.4,L-90],[25.4,L-88],[26,L-86],[26,L-78],[19,L-74],[18.4,L-70],[18.4,L-26],[17,L-21],[11,L-17],[0,L-16]],48),torno(a,d,[[5.4,c.boca||L-190],[14.4,c.boca||L-190]],40),olh(b,d.map(q=>-q))),38);
    E('bucha_amortecedor','borracha',J(bu(a),bu(b)),36);E('tubo_bucha_amortecedor','zinco',J(tb(a),tb(b)),36);
const porca=(o,st)=>J(st?cil(soma(o,Zd,-30*s),soma(o,Zd,14*s),5.2,18):J(),torno(soma(o,Zd,13.8*s),[0,0,s],[[5.4,0],[12,0],[12,2],[5.4,2]],28),torno(soma(o,Zd,15.8*s),[0,0,s],[[0,12],[5,11],[8,8.6],[9,7],[9,0]],6)),paraf=o=>J(cil(soma(o,Zd,-30*s),soma(o,Zd,16*s),5.2,18),parafuso(soma(o,Zd,14*s),[0,0,s],9,9));
    /* cega: porca-cega em cima e parafuso embaixo (CG 150 carburada) */
    add('paraf_amort_cima'+l,'zinco',c.cega?porca(a,1):paraf(a),34);add('paraf_amort_baixo'+l,'zinco',c.cega===true?paraf(b):porca(b),34)}
}
