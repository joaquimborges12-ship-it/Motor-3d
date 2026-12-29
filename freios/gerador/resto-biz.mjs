// Relação, suspensões, direção e rodas da Biz 125. Parte do resto-pop: a bengala, a caixa de direção e a balança em tubo são da mesma família.
// Ordem das peças: manual da Biz 125 de 2009, 13-19, 13-28, 13-35, 14-2 e 14-9. Por fora, as medidas da área Carenagens; por dentro, aproximado.
import {rolamento} from './rolamentos.mjs';
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,allen,caixa,soma,sub,uni,mix,cruz} from '../../carenagens/gerador/geo.mjs';
import {roda as rodaRaiada} from '../../carenagens/gerador/resto-pop.mjs';
import {TAU,LD,Zd,Ze,J,anel,oring,PASSO} from './comum.mjs';
import {fabrica} from './relacao.mjs';
import {direcao} from './direcao.mjs';
import {certo,giro} from './tambor.mjs';
import {doisAmortecedores} from './resto-pop.mjs';
import {CUBOS,FORRO,cuboBiz} from './cubos-biz.mjs';
import {fatia} from './pneu-fatia.mjs';
import {face,dens,ANG} from './corte.mjs';
/* ---------- Garfo: t desce pela bengala, o vai para a frente ---------- */
export const fd=[.4463,-.8949,0],cima=[-.4463,.8949,0],fn=[.8949,.4463,0];
const F0=[1026.1,670.8],T1=212;
export const F=(t,o=0,z=0)=>[F0[0]+fd[0]*t+fn[0]*o,F0[1]+fd[1]*t+fn[1]*o,z];
export const COL=h=>[998.6+cima[0]*h,665.4+cima[1]*h,0];/* eixo da coluna */
const ACHA=(p)=>{const d=[p[0]-F0[0],p[1]-F0[1]];return [d[0]*fd[0]+d[1]*fd[1],d[0]*fn[0]+d[1]*fn[1]]};
export const PNEUS={diant:{R:274.5,w:33,aro:222,passo:27,k:.52,largo:5.5,fundo:-4,alto:5,barra:2.2,grosso:6},tras:{R:257.5,w:42,aro:184,passo:30,k:.72,largo:6.5,fundo:-4.5,alto:5.5,barra:2.4,grosso:7}};
export const LZ=80;/* bengalas */
export function restoBiz(c){
  const {D,T,CZ,DC,DP,ELOS,PIN,pivo,amort,ZB=84,disco=false,raios=true}=c,out=[],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]);
  /* ================= Relação ================= */
  const g4=i=>i/4*TAU+.4,pr=(r,g,z)=>[T[0]+r*Math.cos(g),T[1]+r*Math.sin(g),z];
  const rel=fabrica({CT:T,PIN,CZ,DC,DP,ELOS,folga:26,trava:1,furos:()=>[circulo(...T.slice(0,2),29,72),...[0,1,2,3].flatMap(i=>[circulo(...pr(46,g4(i),0).slice(0,2),5.2,20),circulo(...pr(47,g4(i)+TAU/8,0).slice(0,2),9,28)])],
    parafusos:ad=>{ad('prisioneiro_coroa','zinco',J([0,1,2,3].map(i=>J(cil(pr(46,g4(i),-49),pr(46,g4(i),CZ-10.5),4,16),torno(pr(46,g4(i),CZ-10.5),Ze,[[4,0],[3.2,1],[0,1]],16)))),34);
      ad('porca_coroa','zinco',J([0,1,2,3].map(i=>J(torno(pr(46,g4(i),CZ-3.2),Ze,[[4.1,0],[9.4,0],[9.4,1.2],[7.6,1.9]],26),torno(pr(46,g4(i),CZ-3.2),Ze,[[7.6,1.2],[7.6,5.6],[6.6,6.6],[4.1,6.6]],6)))),34)}});
  for(const p of rel.relacao())out.push(p);
  console.log('corrente:',rel.caminho().elos.toFixed(2),'elos do desenho para',ELOS);
  /* ================= Suspensão dianteira ================= */
  for(const q of LD){const z=LZ*q,l=q>0?'_d':'_e',em=t=>F(t,0,z),ad=(id,mat,m,a)=>add(id+l,mat,m,a);
    ad('tubo_bengala','cromado',torno(em(0),fd,[[10.6,0],[12.6,0],[13,.6],[13,398],[12.2,400],[10.6,400],[10.6,0]],40),30);
    ad('bujao_bengala','zinco',torno(em(5.6),cima,[[0,-15],[8,-15],[8,-9],[10.4,-8.6],[10.4,-6.6],[9.3,-6.2],[9.3,-3.8],[10.4,-3.4],[10.4,0],[6,0],[5,-2.4],[0,-2.4]],36));
    ad('anel_bujao','borracha',oring(em(10.6),cima,9.6,.95,40));
    ad('trava_bujao','mola_aco',(()=>{const p=[];for(let i=0;i<=44;i++){const g=.35+i/44*(TAU-.7),e=em(4.6);p.push([e[0]+fn[0]*10.4*Math.cos(g),e[1]+fn[1]*10.4*Math.cos(g),z+10.4*Math.sin(g)])}return tubo(p,.8,{lados:8,passo:99})})(),50);
    /* mola: a ponta cônica fica para baixo */
    {const p=[],n=44;for(let i=0;i<=n*12;i++){const k=i/(n*12),g=k*n*TAU,s=k<.7?k/.7*.8:.8+(k-.7)/.3*.2,t=mix(21,337,s),r=k>.955?mix(8.6,6.4,(k-.955)/.045):8.6,e=em(t);p.push([e[0]+fn[0]*r*Math.cos(g),e[1]+fn[1]*r*Math.cos(g),z+r*Math.sin(g)])}ad('mola_bengala','mola_aco',tubo(p,1.65,{lados:7,passo:400}),60)}
    ad('pistao_bengala','aco_escovado',J(torno(em(332),fd,[[4,0],[10.3,0],[10.3,3],[9.5,3.4],[9.5,6.2],[10.3,6.6],[10.3,12],[7,14],[5.4,16],[5.4,166],[7.4,167],[7.4,173],[0,173]],32),torno(em(332),fd,[[4,0],[4,26],[0,26]],20)),30);
    ad('anel_pistao_bengala','preto_brilho',anel(em(336.8),fd,9.6,10.55,-1.3,1.3,.2,40));
    {const p=[];for(let i=0;i<=84;i++){const k=i/84,g=k*7*TAU,e=em(mix(349,378,k)),b=7.6*Math.cos(g);p.push([e[0]+fn[0]*b,e[1]+fn[1]*b,z+7.6*Math.sin(g)])}ad('mola_retorno','mola_aco',tubo(p,1.2,{lados:6,passo:400}),60)}
    /* canela oca, com a orelha do eixo na frente e a nervura que sobe dela */
    const o=em(T1),[ta,oa]=ACHA(D),H=a=>T1-a,cn=J(torno(o,cima,[[4.6,-296],[4.6,-306],[12,-306],[17,-304],[19.6,-299],[20.6,-286],[20.6,-240],[20,-214],[18.6,-190],[18.2,-120],[18.6,-52],[20.4,-40],[22.6,-34],[23,-30],[23,-3],[22.2,-1.6],[18.4,-1.6],[18.4,-24],[14.2,-26],[14.2,-294],[4.6,-296]],52));
    cn.junta(torno([D[0],D[1],z],[0,0,q],[[6.3,-20],[14,-20],[15.4,-18.4],[15.4,17.4],[14,19],[6.3,19],[6.3,-20]],40));
    const nav=(pts,a,b,ch=1.4)=>placa(contorno(pts,3),Math.min(a,b),Math.max(a,b),{ch}).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],p[2]]});
    /* na foto a nervura é grossa, com um rebaixo comprido na face de fora */
    cn.junta(nav([[ta-104,12],[ta-86,17],[ta-14,oa+13],[ta+4,oa+15],[ta+15,oa+4],[ta+22,8]],z-9,z+9,2.4)).junta(nav([[ta-17,6],[ta-14,oa+6],[ta+14,oa+6],[ta+20,6]],z-14,z+14,3));
    {const fo=contorno([[ta-100,11],[ta-84,16.4],[ta-12,oa+12.4],[ta+2,oa+11],[ta+12,8]],3),fu=contorno([[ta-74,14],[ta-26,oa+4],[ta-22,oa-4],[ta-30,14]],3);cn.junta(chapa(fo,[fu],z-13,z+13).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],p[2]]}))}
    if(q<0&&disco){/* orelhas da pinça, atrás: a de baixo é comprida */
      for(const [t,b,larg,des] of c.orelhas){cn.junta(torno([...F(t,b).slice(0,2),0],Zd,[[4.3,-LZ+3],[9,-LZ+3],[9.6,-LZ+4],[9.6,-LZ+19],[9,-LZ+20],[4.3,-LZ+20],[4.3,-LZ+3]],28)).junta(des?(()=>{/* 2018: orelha comprida em triângulo, com um rebaixo no meio */const fo=contorno([[t+des-larg,-13],[t+des+larg,-13],[t+8,b+4],[t-8,b+2]],3),fu=contorno([[t+des-larg+9,-20],[t+des+larg-8,-20],[t+5,b+19],[t-3,b+18]],2.4);return J(chapa(fo,[fu],-LZ+5,-LZ+18),placa(fo,-LZ+9,-LZ+13,{ch:.4})).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],p[2]]})})():nav([[t-7,b+2],[t-larg,-13],[t+larg,-13],[t+7,b+2]],-LZ+5,-LZ+18,2.2))}}
    else if(q<0){/* encaixe do espelho, por dentro, e as duas orelhas da guia do cabo, atrás */
      const e=[D[0]+54*Math.cos(116*TAU/360),D[1]+54*Math.sin(116*TAU/360)],[te,oe]=ACHA(e);cn.junta(nav([[te-7,oe-7],[te+7,oe-7],[te+7,oe+7],[te-7,oe+7]],-66,-52,1.4));
      for(const t of [T1+62,T1+104])cn.junta(torno(F(t,-27,z),Zd,[[3,-4],[7,-4],[7.4,-3.4],[7.4,3.4],[7,4],[3,4],[3,-4]],24)).junta(nav([[t-6,-22],[t-9,-12],[t+9,-12],[t+6,-22]],z-3.4,z+3.4,1))}
    ad('canela',c.corCanela||'canela_pop',cn,34);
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
    m.junta(nx([[-31,-12],[-24,-24],[-6,-34],[8,-52],[ub-19,-62],[ub-14,-80],[ub+14,-80],[ub+15,-58],[ub+3,-46],[ub-8,-28],[ub-12,0],[ub-8,28],[ub+3,46],[ub+15,58],[ub+14,80],[ub-14,80],[ub-19,62],[8,52],[-6,34],[-24,24],[-31,12]],-21,0,4));
    m.junta(giro([0,0,0],[[17.4,-40],[26,-40],[27.4,-37],[30,-8],[30,1],[28,2.4],[17.4,2.4]],56).move(([u,z,h])=>L(u,h0+h,z)));
    for(const q of LD){m.junta(giro([0,0,0],[[13.2,-58],[20.4,-58],[21.6,-56.8],[21.6,-11.2],[20.4,-10],[13.2,-10],[13.2,-58]],48).move(([u,z,h])=>L(ub+u,h+hb+6,LZ*q+z)));
      /* fenda da luva, atrás, com as duas abas */m.junta(J([-1,1].map(s=>placa(contorno([[-26,-52],[-14,-54],[-14,-14],[-26,-16]],3),s>0?1.4:-9,s>0?9:-1.4,{ch:1.6}).move(([u,h,z])=>L(ub+u*.98,h+hb+6,LZ*q+z)))));
      m.junta(cil(L(ub-4,h0-28,30*q),L(ub-4,h0-2,30*q),6,20))}
    m.junta(dir.dentes);add('mesa_baixo','preto',certo(m),36);
    add('paraf_mesa_baixo','zinco',J(LD.flatMap(q=>[-20,-44].map(h=>J(parafuso(L(ub-20.5,h+hb+6,LZ*q+9.4*q),[0,0,q],5.4,5),cil(L(ub-20.5,h+hb+6,LZ*q+9*q),L(ub-20.5,h+hb+6,LZ*q-10*q),3,12))))),34)}
  /* ================= Suspensão traseira ================= */
  {const m=J(),[px,py]=pivo,zt=ZB+12,rt=15,ya=T[1],y=x=>mix(ya+4,py,(x-60)/(px-60));
    for(const s of LD){m.junta(tubo([[62,y(62),zt*s],[(px+62)/2,y((px+62)/2),zt*s],[px-12,y(px-12),zt*s]],rt,{lados:36,passo:99}));
      /* olhal do pivô */m.junta(giro([px,py,(zt)*s],[[15.2,-17],[19.4,-17],[20,-16.2],[20,16.2],[19.4,17],[15.2,17],[15.2,-17]],44));
      /* chapa da ponta, com o rasgo do eixo e a ponta dobrada do esticador */
      const za=ZB*s,ras=contorno([[-26,-6.6],[18,-6.6],[21,0],[18,6.6],[-26,6.6],[-29,0]],3).map(([a,b])=>[T[0]+a,T[1]+b]);
      m.junta(chapa(contorno([[-52,15],[-40,20],[-14,21],[-2,46],[4,70],[14,77],[27,77],[37,69],[46,40],[84,26],[140,22],[146,8],[128,-10],[84,-17],[42,-19],[30,-28],[14,-31],[2,-24],[-12,-17],[-40,-15],[-52,-11]],4).map(([a,b])=>[T[0]+a,T[1]+b+(a>40?(a-40)*.06:0)]),[ras],Math.min(za-2.4*s,za+2.4*s),Math.max(za-2.4*s,za+2.4*s)));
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
  const tipoD=disco?'disco':'tambor',CAM={},gomo=(n,o,l,R,A)=>{/* 36 raios e niples; aro de aço cromado */
    const ri=[J(),J()],ni=J(),pf=[[R+3,-l+2],[R+4,-l],[R+3,-l-1.6],[R,-l-1.4],[R-4,-l+1],[R-8,-l+2.5],[R-11,-l+6],[R-12,-l+10],[R-15,-l+14],[R-17,-5],[R-17,5],[R-15,l-14],[R-12,l-10],[R-11,l-6],[R-8,l-2.5],[R-4,l-1],[R,l+1.4],[R+3,l+1.6],[R+4,l],[R+3,l-2],[R-3,l-5],[R-7,l-11],[R-12,0],[R-7,-l+11],[R-3,-l+5]];
    add('aro_'+n,'polido',giro(o,pf,150),40);
    for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*TAU/9,h=[o[0]+A.rf*Math.cos(ga),o[1]+A.rf*Math.sin(ga),A.zf[la]+(la?1:-1)*(cr>0?3.4:-3.4)],r=[o[0]+(R-16)*Math.cos(g),o[1]+(R-16)*Math.sin(g),(la?1:-1)*3],d=uni(sub(r,h)),m=ri[cr>0?0:1];
      m.junta(cil(h,r,1.6,8)).junta(torno(h,[0,0,(la?1:-1)*cr],[[0,2.8],[3,1.7],[3.6,-.4]],8));ni.junta(cil(soma(r,d,-13),soma(r,d,0),2.7,8)).junta(torno(soma(r,d,-3),d,[[2.7,0],[4.7,2],[4.7,5]],10))}
    add('raios_fora_'+n,'inox',ri[0],70);add('raios_dentro_'+n,'inox',ri[1],70);add('niples_'+n,'zinco',ni,40);return pf};
  const ROD={diant:[D,24,221,CUBOS[tipoD],tipoD],tras:[T,28,183,CUBOS[c.tipoT||'tras'],c.tipoT||'tras']},FACE={};
  for(const n of ['diant','tras']){const [o,l,R,q,t]=ROD[n],{R:RP,w}=PNEUS[n];
    if(raios){FACE[n]=gomo(n,o,l,R,q.aba);add('cubo_'+n,'aluminio_cubo',cuboBiz(t,o,true),34);add('fita_'+n,'borracha',giro(o,[[R-10.4,-7],[R-9.2,-7],[R-9.2,7],[R-10.4,7],[R-10.4,-7]],100),34);
      const v=-1.5,p=r=>[o[0]+r*Math.cos(v),o[1]+r*Math.sin(v),0],u=[-Math.cos(v),-Math.sin(v),0];add('valvula_'+n,'metal',J(torno(p(R-7),u,[[0,-2],[4.2,-2],[4.2,40],[3.4,41],[3.4,45],[0,45]],18),torno(p(R-18),u,[[4.2,0],[7.4,0],[7.4,4],[4.2,4]],6)),34)}
    const rc=(RP-10+R-9)/2,kr=(RP-10-(R-9))/2-1,kz=w-6;CAM[n]=[rc,kr,kz];if(c.camara!==false)add('camara_'+n,'camara',giro(o,Array.from({length:37},(_,i)=>[rc+kr*Math.cos(i/36*TAU),kz*Math.sin(i/36*TAU)]),110),34)}
  /* roda da frente: 6301 dos dois lados. A tambor, retentor e bucha só na direita; a disco, dos dois lados */
  rolamento(add,'diant_d',D,6301,36,1);rolamento(add,'diant_e',D,6301,disco?-33:-6.2,-1);
  add('retentor_diant_d','borracha',sela(D,10.2,18.4,36.4,41.2),34);if(disco)add('retentor_diant_e','borracha',sela(D,10.2,18.4,-39.2,-33.4),34);
  add('espacador_diant','zinco',giro(D,oco(6.3,disco?-21:5.8,24,9),30),34);
  add('bucha_diant_d','zinco',giro(D,[[6.3,36.4],[10,36.4],[10,46],[13,46],[13,LZ-19.4],[6.3,LZ-19.4],[6.3,36.4]],36),34);if(disco)add('bucha_diant_e','zinco',giro(D,[[6.3,-33.4],[10,-33.4],[10,-44],[13,-44],[13,19.4-LZ],[6.3,19.4-LZ],[6.3,-33.4]],36),34);
  add('eixo_diant','zinco',J(cil([D[0],D[1],-LZ-20],[D[0],D[1],LZ+34],6,24),parafuso([D[0],D[1],-LZ-19.4],Ze,10,8)),34);add('porca_eixo_diant','zinco',J(torno([D[0],D[1],LZ+19.4],Zd,[[6.1,0],[13,0],[13,1.6],[10,2.2]],28),torno([D[0],D[1],LZ+19.4],Zd,[[10,1.6],[10,10],[8.8,11.2],[6.1,11.2]],6)),34);
  if(c.porcaEsq)for(const p of out)if(/^r_(porca_)?eixo_diant$/.test(p[0])){p[2].move(([x,y,z])=>[x,y,-z]);p[2].t=p[2].t.map(([a,b,k])=>[a,k,b])}
  /* roda de trás: dois 6301 no cubo e o 6203 no suporte da coroa, que empurra o cubo pelos coxins */
  rolamento(add,'tras_d',T,6301,15.6,1);rolamento(add,'tras_d2',T,6301,-30,-1);rolamento(add,'tras_e',T,6203,-66,-1);
  add('espacador_tras','zinco',giro(T,oco(6.3,-18,3.6,9),30),34);
  add('bucha_suporte_coroa','zinco',giro(T,[[6.3,-30.4],[10.4,-30.4],[10.4,-53.4],[8.4,-53.8],[8.4,-66],[6.3,-66],[6.3,-30.4]],40),34);
  add('anel_cubo_tras','borracha',oring([T[0],T[1],-31.6],Zd,24.4,1.5,60),40);
  add('retentor_tras','borracha',sela(T,10.6,20,-71,-66.4),34);
  {const m=giro(T,[[20.1,-54],[17,-54],[17,-50],[24,-48],[24.6,-46],[24.6,-38],[26.4,-37],[28.4,-38],[29,-45],[58.4,-46],[60.4,-47.4],[60.4,-53],[58.4,-54.6],[40,-56.6],[29,-56.8],[28,-58],[28,-70],[27,-71],[20.1,-71]],110);
    for(let i=0;i<4;i++){const g=g4(i),cs=Math.cos(g),sn=Math.sin(g);m.junta(placa(contorno([[27,-5.4],[57,-6.2],[57,6.2],[27,5.4]],4),-48,-21,{ch:1.6}).move(([x,y,z])=>[T[0]+x*cs-y*sn,T[1]+x*sn+y*cs,z])).junta(giro([T[0]+46*cs,T[1]+46*sn,0],[[0,-50],[9.6,-50],[9.6,-56.2],[8.8,-57],[0,-57]],28))}add('suporte_coroa','aluminio_cubo',certo(m),34)}
  {const m=J();for(let i=0;i<4;i++){const g=g4(i)+TAU/8,q=(r,a)=>[T[0]+r*Math.cos(g+a),T[1]+r*Math.sin(g+a)],l=[q(28,-.5),q(42,-.61),q(54,-.63),q(59,-.55),q(60,-.3),q(58,-.13),q(58,.13),q(60,.3),q(59,.55),q(54,.63),q(42,.61),q(28,.5),q(27,.2),q(35,.13),q(47,.09),q(48.4,0),q(47,-.09),q(35,-.13),q(27,-.2)];m.junta(placa(contorno(l,2.6),-43,-19,{ch:3}))}add('coxim_coroa','borracha',m,40)}
  add('colar_tras_e','zinco',giro(T,oco(6.3,-ZB+2.6,-66.2,10.4),32),34);add('colar_tras_d','zinco',giro(T,oco(6.3,62.3,ZB-2.6,10.4),32),34);
  add('eixo_tras','zinco',J(cil([T[0],T[1],-ZB-18],[T[0],T[1],ZB+28],6,24),parafuso([T[0],T[1],-ZB-8],Ze,10.4,8)),34);add('porca_eixo_tras','zinco',J(torno([T[0],T[1],ZB+7.6],Zd,[[6.1,0],[13.4,0],[13.4,1.6],[10.4,2.2]],28),torno([T[0],T[1],ZB+7.6],Zd,[[10.4,1.6],[10.4,11],[9,12.2],[6.1,12.2]],6)),34);
  const aponta={};/* faces do corte: pneu, câmara, aro, cubo e tambor */
  for(const [n,o,q] of [['diant',D,-1],['tras',T,1]]){const {R,w,aro}=PNEUS[n],h=R-aro,[l,RA]=n==='diant'?[24,221]:[28,183],ad=(id,mat,b,f)=>add(id+'_'+n+'__corte',mat,J(ANG.map(g=>face(o,g,dens(b,2),f?.map(k=>dens(k,2))))),40);
    const fo=[[R-2.4,0],[R-4,w*.35],[R-9,w*.66],[R-h*.36,w*.88],[R-h*.56,w*.985],[aro+h*.34,w],[aro+h*.2,w*.95],[aro+h*.09,w*.84],[aro+2,w*.72],[aro-4,w*.66]],[cr,kr,kz]=CAM[n],de=Array.from({length:15},(_,i)=>{const a=mix(Math.PI*.80,0,i/14);return [cr+(kr+.8)*Math.cos(a),(kz+.8)*Math.sin(a)]}),neg=k=>k.map(([r,z])=>[r,-z]);
    ad('pneu','borracha',[...fo,...de,...neg([...de].reverse()).slice(1),...neg([...fo].reverse()).slice(0,-1)]);
    const el=k=>Array.from({length:36},(_,i)=>[cr+(kr-k)*Math.cos(i/36*TAU),(kz-k)*Math.sin(i/36*TAU)]);if(c.camara!==false)ad('camara','camara',el(0),[el(2.2)]);
    if(raios)ad('aro','polido',FACE[n]);else{const e=n==='diant'?218:180,k=n==='diant'?25:29,p=[[e+2,-k+3],[e+4,-k+1.5],[e+4,-k-.6],[e+1,-k-1.2],[e-5,-k+1],[e-9,-k+4],[e-12,-k+8],[e-15,-k+12],[e-17,-6],[e-18,0]];ad('aro',c.corRoda||'roda',[...p,...neg([...p].slice(0,-1).reverse()),...neg([[e-4,-k+6],[e-8,-k+11],[e-12,-6],[e-13,0]]),...[[e-12,-6],[e-8,-k+11],[e-4,-k+6]]])}
    const pc=n==='diant'?tipoD:c.tipoT||'tras';ad('cubo',raios?'aluminio_cubo':c.corRoda||'roda',CUBOS[pc].face.map(([r,z])=>[raios||!CUBOS[pc].aba?r:Math.min(r,CUBOS[pc].aba.dentro+2),z]));if(FORRO[pc])ad('tambor','aco_escovado',FORRO[pc]);
    for(const g of [false,true]){const f=fatia(n,g,{c:o,...PNEUS[n]}),x=g?'_gasta':'';add('pneu_'+n+'__fatia'+x,'pneu',f.pneu,34);add('twi_'+n+'__fatia'+x,'borracha',f.barra,34);if(g)aponta[n]=f.aponta}}
  const f1=p=>p.map(x=>+x.toFixed(4)),n1=p=>p.map(x=>Math.round(x*10)/10);
  const [a,b]=amort;return {pecas:out,dir,rel,F,T1,CAM,aponta,v:{PIN,CZ,pivo,amort,Lam:Math.hypot(...sub(b,a)),capa:c.capa||'para_barro_ex',anel:out.some(p=>p[0]==='r_anel_coluna')}};
}

