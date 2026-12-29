// Pinça preta de um êmbolo da Titan 150 ESD de 2004 a 2008 (a da Titan 125 com disco é a mesma, com outro suporte). Forma: fotos da peça de reposição; diâmetro do êmbolo: manual.
// Quadro K(r,q,w): r se afasta do eixo da roda, q anda ao longo da pastilha (para baixo é positivo), w sai do disco para fora da moto.
import {cil,torno,placa,chapa,contorno,circulo,parafuso,tubo,soma,uni,mix} from '../../carenagens/gerador/geo.mjs';
import {TAU,J,Zd,Ze,LD,dg,olhal,sangrador,tampaSangrador,anel,oring} from './comum.mjs';
import {pastilha} from './pastilha.mjs';
import {quadro} from './titan25-freios.mjs';
import {freiosTitan,ZD} from './titan-freios.mjs';
const FRENTE=/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_(chapa|massa)\d(__gasta)?|paraf_oco_diant|arruela_oco_diant|suporte_pinca|paraf_pinca_diant|flexivel_diant|flexivel_ponta|presilha_mangueira|miolo_disco_diant)$/;
const RD=120,L=10.7,E=16,C0=[101,0],PIN=[126,15.5],GU=[[90,-30],[90,30]],BO=40;
/* add(id,material,malha,ângulo): desenha a pinça inteira no quadro dado */
export function pincaUm({K,na,V},add){
  const p2=(r,q)=>[r,q,1],W=-(L+.7),arco=(R,a,b)=>Array.from({length:11},(_,i)=>{const q=mix(a,b,i/10);return [Math.sqrt(R*R-q*q),q]});
  /* bloco do cilindro, com a ponte por cima do disco */
  const bloco=contorno([p2(80,-14),p2(84,-23),p2(104,-27),p2(134,-27),p2(134,27),p2(104,27),p2(84,23),p2(80,14)],3),m=J(
    na(chapa(bloco,[circulo(...C0,E+.7,48)],L+2.6,30)),na(placa(contorno([p2(82,-13),p2(86,-22),p2(105,-25),p2(130,-25),p2(130,25),p2(105,25),p2(86,22),p2(82,13)],3),29,33.4,{ch:2.2})),
    na(torno([...C0,0],Zd,[[E+.7,28],[22.4,28],[22.4,BO-1.6],[20.8,BO],[19.6,BO],[19,BO-1],[0,BO-1],[0,BO-6],[E+.7,BO-6]],56)),
    na(placa([...arco(RD+16.5,-27,27),...arco(RD+3.4,27,-27)].map(p=>[...p,1]),W-9,32,{ch:2.4,passo:1e4})),
    /* dois ressaltos compridos no alto, com o vale no meio */
    ...LD.map(s=>na(placa(contorno([p2(RD+12,s*8),p2(RD+20.5,s*9.5),p2(RD+19,s*24),p2(RD+10,s*25)],4),W-10,24,{ch:2}))),...LD.map(s=>na(placa(contorno([p2(RD+14,s*11),p2(RD+22.5,s*11.5),p2(RD+21,s*22),p2(RD+13,s*22.5)],4),-6,18,{ch:1.6}))));
  /* parede do lado da roda: garfo aberto para o eixo, com os dois pinos embaixo da ponte */
  {const l=[p2(RD+15,-27),p2(RD+15,27),p2(114,27),p2(88,23.4),p2(85,20,1),p2(85,15.4,1)];for(let i=0;i<=12;i++){const g=mix(TAU/4+.12,-TAU/4-.12,i/12);l.push([C0[0]+15.4*Math.cos(g),15.4*Math.sin(g)])}l.push(p2(85,-15.4,1),p2(85,-20,1),p2(88,-23.4),p2(114,-27));
    m.junta(na(chapa(contorno(l,2.6),LD.map(s=>circulo(PIN[0],s*PIN[1],4.6,20)),W-8,W)))}
  /* luvas compridas dos dois pinos-guia, ligadas ao bloco */
  for(const [r,q] of GU){const s=Math.sign(q);m.junta(na(torno([r,q,0],Zd,[[6.4,22],[8,22],[8.8,22.8],[8.8,55],[8.2,56],[6.9,56],[6.9,47],[6.4,47],[6.4,22]],36))).junta(na(placa(contorno([p2(r-6,q),p2(r-5,s*18),p2(r+14,s*18),p2(r+7.4,q)],3),23,34,{ch:1.4})))}
  /* entrada da mangueira e assento do sangrador, lado a lado no alto */
  const ex=V(.86,0,.5),bj=K(127,4,31),ob=soma(bj,ex,15),ds=V(.8,-.5,.42),os=K(131,-14,38);
  m.junta(torno(bj,ex,[[11.4,-9],[10.8,2],[10.4,8.4],[9.6,9.4],[4,9.4]],32)).junta(torno(os,ds,[[8.4,-14],[7.6,-3],[7,-.6],[4.4,0],[4.4,-6],[0,-6]],28));
  add('pinca_diant','preto',m);
  const o=K(...C0,0),w=L+.2;
  add('embolo_pinca1','inox',torno(o,Zd,[[E-3.6,w+1],[E-3.6,w+17],[0,w+17],[0,BO-8],[E-.8,BO-8],[E,BO-8.8],[E,w+.8],[E-.7,w],[E-3,w],[E-3.6,w+1]],60),30);
  add('vedador_embolo1','borracha',torno(o,Zd,[[E+.05,24],[E+2,24],[E+2,26.4],[E+.05,26.4],[E+.05,24]],60));
  add('guarda_po_embolo1','borracha',torno(o,Zd,[[E+.05,14.6],[E+2,14.6],[E+2,17],[E+1.2,17],[E+.9,16],[E+.05,16],[E+.05,14.6]],60));
  /* mola debaixo da ponte: chapa fina com duas abas */
  {const h=R=>[...arco(R,-20,20),...arco(R-.8,20,-20)].map(p=>[...p,1]);add('mola_pastilha','inox',J(na(placa(h(RD+16.4-13.2),-8,8,{ch:.15,passo:1e4})),...LD.map(s=>na(placa([p2(RD+2.4,s*12-5),p2(RD+2.4,s*12+5),p2(RD-3,s*12+4),p2(RD-3,s*12-4)],s*8-.4,s*8+.4,{ch:.15})))),30)}
  /* dois pinos das pastilhas, com cabeça para chave Allen no lado da roda */
  add('pino_pastilha','inox',J(LD.map(s=>na(torno([PIN[0],s*PIN[1],0],Ze,[[0,-(L+13)],[2.8,-(L+13)],[3.3,-(L+12)],[3.3,-W],[4.4,-W],[4.4,-W+8],[4,-W+8.4],[2.5,-W+8.4],[2.5,-W+3.6],[0,-W+3.6]],24)))),34);
/* pinos deslizantes: entram pelo lado do êmbolo e rosqueiam no suporte, com arruela junto dele e bujão na ponta (manual da carburada, 14-15) */
  add('pino_deslizante','zinco',J(GU.map(([r,q])=>na(torno([r,q,0],Zd,[[0,11],[3.9,11],[3.9,18.4],[5.2,18.6],[5.2,44.6],[6.3,45],[6.3,49],[3,49],[3,46],[0,46]],30)))));
  add('arruela_pino_deslizante','polido',J(GU.map(([r,q])=>na(anel([r,q,17.7],Zd,4,7.4,-.6,.6,.2,30)))));
  add('anel_pino_deslizante','borracha',na(oring([...GU[0],47],Zd,6.3,.6,30)));
  add('bujao_pino_deslizante','borracha',J(GU.map(([r,q])=>na(torno([r,q,0],Zd,[[0,50],[6.8,50],[6.8,56.2],[7.8,56.4],[7.8,58],[6.6,59.2],[0,59.2]],30)))));
  add('coifa_pinca','borracha',J(GU.map(([r,q])=>na(torno([r,q,0],Zd,[[5.3,18.6],[7.2,18.6],[7.9,19.2],[7.9,20],[6.8,20.6],[7.8,21.2],[7.8,21.9],[6.3,22],[6.3,30],[5.3,30],[5.3,18.6]],30)))));
  add('sangrador','zinco',sangrador(os,ds));add('tampa_sangrador','borracha',tampaSangrador(os,ds));
  add('paraf_oco_diant','zinco',J(torno(soma(ob,ex,-13),ex,[[0,0],[4.4,0],[4.8,1],[4.8,19]],20),parafuso(soma(ob,ex,7),ex,6,7)));
  add('arruela_oco_diant','polido',J([-6,6].map(k=>anel(soma(ob,ex,k),ex,5.2,8,-.8,.8,.2,28))));
  /* pastilhas quadradas, iguais: a 1 fica do lado do êmbolo, a 2 do lado da roda */
  for(const [n,f] of [['1',([x,y,z])=>K(PIN[0]+y,x-PIN[1],L-z)],['2',([x,y,z])=>K(PIN[0]+y,PIN[1]-x,z-L)]]){const p=pastilha('n906');add('pastilha_chapa'+n,'preto',p.chapa.move(f),30);add('pastilha_massa'+n,'pastilha',p.lona.move(f),30);add('pastilha_massa'+n+'__gasta','pastilha',p.gasta.move(f),30)}
  return {ex,ob};
}
/* centro claro do disco, com dez raios que alargam para o meio */
export function miolo2004(D,gp,z0,z1){const pol=(r,g)=>[D[0]+r*Math.cos(g),D[1]+r*Math.sin(g)],jan=g=>{const l=[];for(let i=0;i<=10;i++)l.push(pol(78.6,g+mix(-.205,.205,i/10)));l.push(pol(74,g+.222));for(let i=0;i<=8;i++)l.push(pol(54,g+mix(.12,-.12,i/8)));l.push(pol(74,g-.222));return l};
  return chapa(circulo(D[0],D[1],86,110),[circulo(D[0],D[1],27.2,48),...Array.from({length:5},(_,i)=>circulo(...pol(39,gp(i)),4.2,16)),...Array.from({length:10},(_,i)=>jan((i+.5)/10*TAU+gp(0)))],z0,z1)}
/* 2004 a 2008: disco de 240 com centro claro, pinça de um êmbolo na frente e tambor de 130 atrás */
export function freiosTitan2004({D,T,F,fixa,ang=169,chapa125=false}){
  const base=freiosTitan({D,T,F,fixa,cbs:false,c125:chapa125}),out=base.pecas.filter(p=>!FRENTE.test(p[0])),add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]),r1=p=>p.map(x=>Math.round(x*10)/10);
  const A=quadro(D,ang*Math.PI/180,ZD),{K,V,na}=A,{ex,ob}=pincaUm(A,add);
  add('miolo_disco_diant','aluminio_cubo',miolo2004(D,i=>i/5*TAU+.2,ZD-4.4,ZD+.8),30);
  /* suporte: chapa preta larga que prende na canela e leva os dois pinos-guia; a ponta de trás é a aba da foto */
  const [f1,f2]=fixa.map(([t,o])=>A.de(F(t,o))),[a,b]=GU;
  if(chapa125)/* chapa prateada, quase um triângulo, com os furos da bengala e dos pinos */add('suporte_pinca','zinco',na(placa(contorno([[a[0]-10,a[1]+6],[a[0]-9,a[1]-8],[f1[0]+8,f1[1]-9],[f1[0]-4,f1[1]-10],[f1[0]-10,f1[1]],[f2[0]-10,f2[1]-4],[f2[0]-7,f2[1]+8],[b[0]-10,b[1]+8],[b[0]+3,b[1]+10],[b[0]+10,b[1]],[b[0]+7,b[1]-12],[88,0],[a[0]+7,a[1]+12],[a[0]+10,a[1]]],4),12,17,{ch:.8,passo:1e4,furos:[circulo(...f1,4.3,20),circulo(...f2,4.3,20),circulo(...a,3.9,18),circulo(...b,3.9,18)]})),36);
  else add('suporte_pinca','preto',J(na(chapa(contorno([[f1[0]-9,f1[1]+4],[f1[0]-9,f1[1]-7],[f1[0],f1[1]-11],[f1[0]+9,f1[1]-8],[f1[0]+11,f1[1]+2],[102,-46],[103,-32],[99,-22],[84,-21],[77,-12],[76,0],[77,12],[84,21],[99,22],[106,34],[124,48],[128,54],[122,58],[98,50],[82,41],[70,26],[f2[0]+4,f2[1]+12],[f2[0]-7,f2[1]+8],[f2[0]-10,f2[1]],[f2[0]-7,f2[1]-9],[f2[0]+4,f2[1]-13],[72,-38]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20),circulo(...a,3.9,18),circulo(...b,3.9,18)],12,17))),36);
  add('paraf_pinca_diant','zinco',J([f1,f2].map(([r,q])=>J(parafuso(K(r,q,37),Zd,6.5,7),cil(K(r,q,37),K(r,q,8),4,16)))));
  const mz=base.mz,s1=(()=>{const u=[-.04,1,-.05],k=u.reduce((a,x,i)=>a+x*ex[i],0);return uni(soma(u,ex,-k))})(),c1=[soma(ob,s1,34),[1150,470,112],[1122,540,112],[1074,618,102],[1014,708,84],[972,804,76],[950,900,80],[945,985,98],[936,1062,132],soma(mz,[24,20,-4],1)];
  add('flexivel_diant','borracha',tubo(c1,5.2,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(ob,ex,s1,24),olhal(mz,dg.map(x=>-x),[1,.85,0],20)));
  add('presilha_mangueira','borracha',J([2,6].map(i=>{const d=uni([0,1,2].map(k=>c1[i+1][k]-c1[i-1][k]));return cil(soma(c1[i],d,-9),soma(c1[i],d,9),8.4,18)})),40);
  return {...base,pecas:out,K:(r,q,z)=>K(r,q,-54-z),V,ex,semCbs:true,umEmbolo:true,linhas:{c1:[mz,...[...c1].reverse(),ob]},
    dentroPinca:[{so:'manete',raio:E-.6,pontos:[34,30,26,22].map(w=>r1(K(...C0,w)))},{so:'manete',raio:3.2,pontos:[ob,K(127,4,31),K(116,2,33),K(101,0,33)].map(r1)}]};
}
