// Suspensão da frente (as duas bengalas por dentro) e amortecedor de trás.
// Divisão das peças de dentro da bengala: desenho da bengala no manual. Medidas de dentro: aproximadas; de fora: iguais às da área Carenagens.
import {tubo,cil,torno,placa,contorno,chapa,circulo,allen,soma,sub,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {G} from '../../carenagens/gerador/resto.mjs';
import {TAU,LD,Zd,Ze,J,anel,CD,F,fd,fn,cima,T1,Q,naQ,oring} from './comum.mjs';
import {FIXA} from './freio-dianteiro.mjs';
export const AM=[400,398,0],AMC=G(795,755);
export function suspensao({orelhas=true}={}){
  const out=[],add=(id,mat,m,a)=>out.push(['r_'+id,mat,m,a]);
  for(const q of LD){const z=95*q,l=q>0?'_d':'_e',o=F(T1,0,z),em=t=>F(t,0,z),ad=(id,mat,m,a)=>add(id+l,mat,m,a);
    ad('tubo_bengala','cromado',torno(em(-40),fd,[[13,0],[15.1,0],[15.5,.6],[15.5,690],[14.6,692],[13,692],[13,0]],40),30);
    ad('bujao_bengala','zinco',J(torno(em(-40),cima,[[0,-14],[12.4,-14],[12.4,-8],[11.4,-7.6],[11.4,-5],[12.6,-4.6],[12.6,-1],[15.5,-1],[15.5,2],[13,4],[11,4]],32),torno(em(-40),cima,[[11,3],[11,8],[10,9],[0,9]],6)));
    ad('anel_bujao','borracha',oring(em(-33.7),cima,11.9,1,40));
    /* mola: espiras juntas na ponta de baixo */
    {const p=[],n=46;for(let i=0;i<=n*12;i++){const k=i/(n*12),g=k*n*TAU,s=k<.72?k/.72*.82:.82+(k-.72)/.28*.18,t=mix(-25,T1+86,s),c=11*Math.cos(g),d=11*Math.sin(g),e=em(t);p.push([e[0]+fn[0]*c,e[1]+fn[1]*c,z+d])}ad('mola_bengala','mola_aco',tubo(p,1.9,{lados:7,passo:400}),60)}
    /* haste (pistão da bengala) presa no fundo da canela, com o anel, a mola de retorno e a peça de trava do óleo */
    ad('pistao_bengala','aco_escovado',J(torno(em(T1+88),fd,[[5,0],[12.6,0],[12.6,4],[11.7,4.4],[11.7,7.6],[12.6,8],[12.6,14],[8.4,16],[6.4,18],[6.4,249],[0,249]],32),torno(em(T1+88),fd,[[5,0],[5,30],[0,30]],20)),30);
    ad('anel_pistao_bengala','preto_brilho',anel(em(T1+94),fd,11.8,12.95,-1.5,1.5,.2,40));
    {const p=[];for(let i=0;i<=84;i++){const k=i/84,g=k*7*TAU,e=em(mix(T1+107,T1+139,k)),c=9*Math.cos(g);p.push([e[0]+fn[0]*c,e[1]+fn[1]*c,z+9*Math.sin(g)])}ad('mola_retorno','mola_aco',tubo(p,1.3,{lados:6,passo:400}),60)}
    ad('trava_oleo','aco_escovado',torno(em(T1+296),fd,[[6.6,0],[9,0],[13.6,14],[13.6,34],[15,36],[15,41],[6.6,41],[6.6,0]],32),30);
    /* canela oca */
    const cn=J(torno(o,cima,[[5.2,-338],[5.2,-346],[12,-346],[16,-344],[16,-338],[20,-334],[23,-322],[23.4,-292],[22.6,-262],[22.6,-120],[23.2,-54],[25,-40],[26.5,-34],[26.5,-6],[25.5,-4],[22.3,-4],[22.3,-28],[17,-30],[17,-337],[5.2,-338]],48));
    cn.junta(J(torno([CD[0],CD[1],z],[0,0,q],[[6.4,-16],[15,-16],[17.5,-14],[17.5,14],[16,16],[6.4,16],[6.4,-16]],32),placa(contorno([[T1+252,14],[T1+262,24],[T1+280,36],[T1+296,42],[T1+312,36],[T1+322,24],[T1+326,14]],5),-10,10,{ch:4}).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],z+p[2]]})));
    if(q<0){if(orelhas)/* duas orelhas atrás da canela, onde a pinça prende */for(const [r,s] of FIXA){const c=Q(r,s,0),t=(c[0]-F(0)[0])*fd[0]+(c[1]-F(0)[1])*fd[1],k=(c[0]-F(0)[0])*fn[0]+(c[1]-F(0)[1])*fn[1];
      cn.junta(torno(c,Ze,[[4.4,72.4],[9.6,72.4],[10,73],[10,90],[9.4,90.8],[4.4,90.8]],28)).junta(placa(contorno([[t-9,k+1],[t-17,-15],[t+17,-15],[t+9,k+1]],4),-89,-74,{ch:2.4}).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],p[2]]}))}}
    else cn.junta(allen(F(T1+300,-22,z+4),[-fn[0]*.2,-fn[1]*.2,1],3));
    ad('canela','fundido_liso',cn,34);
    ad('guarda_po','borracha',torno(o,cima,[[26.6,-5],[27.2,-3],[27.2,3],[25,7],[20,10],[17.5,14],[15.7,14.5],[15.7,8],[18,5],[24,1],[26.4,-5]],40));
    ad('trava_retentor','aco_escuro',anel(em(T1+7.5),cima,18.4,22.8,-.9,.9,.2,40));
    ad('retentor','borracha',J(anel(em(T1+14.5),cima,16.6,22.2,-5,5,.8,40),torno(em(T1+14.5),cima,[[17,4.6],[15.6,6],[15.7,2],[16.8,0]],40)));
    ad('arruela_retentor','zinco',anel(em(T1+22),cima,15.8,22.1,-1.2,1.2,.2,40));
    ad('paraf_fundo_bengala','zinco',J(torno(em(T1+346),fd,[[0,-28],[4,-28],[4,1],[7.4,1],[7.4,8],[6.8,8.8],[4,8.8],[4,3],[0,3]],24)));
    ad('arruela_fundo_bengala','polido',anel(em(T1+346.6),fd,4.2,7.6,-.7,.7,.2,28))}
  /* ---------- Amortecedor de trás ---------- */
  /* Balança: braços retangulares, janela aberta entre o tubo do eixo e a travessa, e as cantoneiras soldadas, como na peça original */
  {const pl=(l,z)=>l.map(p=>{const q=G(p[0],p[1],z);return p[2]?[q[0],q[1],1]:[q[0],q[1]]}),pv=G(835,937,106),m=J(),ras=contorno([[-20,302],[-12,301],[16,306],[20,312],[16,319],[-14,314],[-21,309]],4);
    const ba=pl([[374,998.5,1],[480,979.6],[600,958.3],[760,929.8],[812,920.5],[832,926],[836,946],[822,960],[760,969.8],[640,992],[520,1014.2],[383,1039.5,1]],100);
    for(const s of LD){const z=(a,b)=>s>0?[a,b]:[-b,-a];m.junta(placa(ba,...z(73,96),{ch:3.5})).junta(chapa(ba.map(p=>[230+(p[0]-230)*.985,360+(p[1]-360)*.955]),[ras],...z(95.8,97.4)));
      /* cantoneiras: abrem da travessa para o braço, dos dois lados */
      const deita=q=>q.move(([x,zz,y])=>[x,y+(x-360)*.176,zz*s]);
      for(const y of [366,397]){m.junta(deita(placa([[334,40,1],[334,77,1],[286,77,1],[300,62]].map(p=>p),y,y+3,{ch:.6}))).junta(deita(placa([[386,40,1],[400,58],[446,77,1],[386,77,1]],y,y+3,{ch:.6})))}}
    m.junta(anel([pv[0],pv[1],0],Zd,15.2,23,-82,82,1.2,40));
    /* travessa: caixa oca com a boca virada para o amortecedor */
    const inc=q=>q.move(p=>[p[0],p[1]+(p[0]-360)*.176,p[2]]);
    m.junta(inc(placa([[332,362,1],[388,362,1],[388,366,1],[332,366,1]],-76,76,{ch:1}))).junta(inc(placa([[332,362,1],[336,362,1],[336,400,1],[332,400,1]],-76,76,{ch:1}))).junta(inc(placa([[384,362,1],[388,362,1],[388,392,1],[384,392,1]],-76,76,{ch:1})));
    for(const s of LD)m.junta(inc(placa([[332,396,1],[388,396,1],[388,400,1],[332,400,1]],s>0?26:-76,s>0?76:-26,{ch:1}))).junta(placa(contorno([[352,362],[372,366],[388,392],[391,410],[400,416.5],[412,412],[417,400],[414,376]],4),s>0?19:-25,s>0?25:-19,{ch:1.2}));
    m.junta(torno([...G(493,1001,97).slice(0,2),97],Zd,[[15,-1],[14,1.4],[9,2.4],[8,1.2],[0,1.2]],26));
    add('balanca','preto',m,36);
    add('balanca_rasgo','preto',J(chapa(ras,[],95.95,96.3),chapa(ras.map(p=>[p[0],p[1]]),[],-96.3,-95.95)),36)}
  const A=AM,B=AMC,d=uni(sub(B,A)),T=Math.hypot(B[0]-A[0],B[1]-A[1]),x=[-d[1],d[0],0];
  add('amortecedor','fundido',J(anel(A,Zd,12.1,19,-17,17,1,36),torno(A,d,[[0,12],[13,14],[14,26],[12,30],[29,33],[30.5,36],[30.5,41],[27,43],[10,44],[8,46],[0,46]],40)),36);
  add('haste_amortecedor','cromado',cil(soma(A,d,44),soma(A,d,T-76),6,28));
  {const p=[];for(let i=0;i<=260;i++){const k=i/260,g=k*7.2*TAU;p.push(soma([A[0]+x[0]*26*Math.cos(g),A[1]+x[1]*26*Math.cos(g),26*Math.sin(g)],d,mix(45,T-62,k)))}add('mola','mola',tubo(p,5.4,{lados:10,passo:30}))}
  add('amortecedor_corpo','preto',J(torno(A,d,[[30,T-128],[33,T-126],[34,T-122],[34,T-60],[31,T-50],[24,T-44],[20,T-40],[19,T-22],[16,T-16],[0,T-14]],44),torno(A,d,[[6.2,T-128],[17.4,T-128],[18.4,T-126],[18.4,T-46],[16.8,T-46],[16.8,T-124],[6.2,T-124],[6.2,T-128]],36),anel(B,Zd,6,15,-15,15,1,32)),40);
  add('embolo_amortecedor','aco_escovado',J(torno(A,d,[[0,T-82],[12,T-82],[16.6,T-81],[16.6,T-71],[12,T-70],[6,T-70],[6,T-66],[0,T-66]],36),torno(A,d,[[16.65,T-79],[16.75,T-79],[16.75,T-73],[16.65,T-73]],36)),30);
  add('coxim_amortecedor','borracha',anel(B,Zd,5.6,9.5,-16.4,16.4,.5,28));
  return out;
}
