// Freios da Titan 150 de 2009 a 2014, sem freio combinado: disco de 240 com pinça de alumínio de dois êmbolos na frente e tambor de 130 atrás.
// Pinça: fotos da peça de reposição e desenho da página 15-15 do manual de 2009. Lugar na bengala: foto da moto de 2013.
import {tubo,cil,torno,chapa,contorno,circulo,parafuso,soma,uni} from '../../carenagens/gerador/geo.mjs';
import {J,Zd,dg,olhal,anel} from './comum.mjs';
import {freiosTitan,ZD} from './titan-freios.mjs';
import {pinca,quadro} from './titan25-freios.mjs';
const FRENTE=/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_(chapa|massa)\d(__gasta)?|paraf_oco_diant|arruela_oco_diant|suporte_pinca|paraf_pinca_diant|flexivel_diant|flexivel_ponta|presilha_mangueira)$/;
export function freiosTitan150({D,T,F,fixa,ang=169,emb=[[104,-15.5,12.7],[104,14.5,12.7]],forma='kpp',lona=6.9,chapaP=3}){
  const base=freiosTitan({D,T,F,fixa,cbs:false}),out=base.pecas.filter(p=>!FRENTE.test(p[0])),add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]),r1=p=>p.map(x=>Math.round(x*10)/10);
  const A=quadro(D,ang*Math.PI/180,ZD),{K,V,na}=A,pin=[117,45],g2=[116,-53],g1=[74,-1];
  const c=pinca(A,{cor:'aluminio_cubo',emb,pin,g1,g2,rd:120,lona,chapa:chapaP,fundo:38,forma,saida:[.8,0,.6],banjo:[126,-3,27],dSang:[.86,-.45,.24],sang:[133,-34,27],coifa:[[g1,19,42],[g2,18.6,21]],barril:[g2,21,60]});
  const nome={pinca:'pinca_diant',embolo1:'embolo_pinca1',embolo2:'embolo_pinca2',vedador1:'vedador_embolo1',vedador2:'vedador_embolo2',guarda_po1:'guarda_po_embolo1',guarda_po2:'guarda_po_embolo2',mola:'mola_pastilha',pino:'pino_pastilha',anel_pino:'anel_pino_pastilha',coifa:'coifa_pinca',sangrador:'sangrador',tampa_sangrador:'tampa_sangrador',paraf_oco:'paraf_oco_diant',arruela_oco:'arruela_oco_diant'};
  for(const [id,mat,m,a] of c.P)add(nome[id]||'pastilha_'+id,mat,m,a);
  /* suporte preto em chapa, com os dois pinos-guia */
  const [f1,f2]=fixa.map(([t,o])=>A.de(F(t,o)));
  add('suporte_pinca','preto',J(na(chapa(contorno([[f1[0]-9,f1[1]+3],[f1[0]-9,f1[1]-7],[f1[0],f1[1]-11],[f1[0]+9,f1[1]-8],[f1[0]+11,f1[1]+2],[128,-58],[126,-44],[112,-42],[96,-34],[86,-20],[84,-6],[82,8],[72,11],[f2[0]+4,f2[1]+11],[f2[0]-7,f2[1]+8],[f2[0]-10,f2[1]],[f2[0]-7,f2[1]-9],[f2[0]+4,f2[1]-13],[72,-34],[84,-50]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20)],12,18)),
    na(torno([...g2,0],Zd,[[2.6,-13.4],[2.6,-14.6],[5,-14.6],[5.8,-13.8],[5.8,12.4],[0,12.4]],32)),...[[g1,39],[g2,52]].map(([p,z])=>na(torno([...p,0],Zd,[[7,10.4],[7,12.4],[7,18.4],[4,18.8],[4,z],[3,z+1],[0,z+1]],24)))),36);
  add('paraf_pinca_diant','zinco',J([f1,f2].map(([r,q])=>J(parafuso(K(r,q,37),Zd,6.5,7),cil(K(r,q,37),K(r,q,8),4,16)))));
  /* mangueira única, do manete até a pinça */
  const ex=c.ex,mz=base.mz,s1=(()=>{const u=[-.04,1,-.05],k=u.reduce((a,x,i)=>a+x*ex[i],0);return uni(soma(u,ex,-k))})();
  const c1=[soma(c.ob,s1,34),[1150,470,112],[1122,540,112],[1074,618,102],[1014,708,84],[972,804,76],[950,900,80],[945,985,98],[936,1062,132],soma(mz,[24,20,-4],1)];
  add('flexivel_diant','borracha',tubo(c1,5.2,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(c.ob,ex,s1,24),olhal(mz,dg.map(x=>-x),[1,.85,0],20)));
  add('presilha_mangueira','borracha',J([2,6].map(i=>{const d=uni([0,1,2].map(k=>c1[i+1][k]-c1[i-1][k]));return cil(soma(c1[i],d,-9),soma(c1[i],d,9),8.4,18)})),40);
  const dentro=emb.map(([r,k,e])=>({so:'manete',raio:e-.6,pontos:[30,25,20,16].map(w=>r1(K(r,k,w)))}));
  return {...base,pecas:out,K:(r,q,z)=>K(r,q,-54-z)/* mesma conta da de três êmbolos */,V,ex,semCbs:true,linhas:{c1:[mz,...[...c1].reverse(),c.ob]},c,
    dentroPinca:[...dentro,{so:'manete',raio:3.2,pontos:[K(126,-3,27),K(118,-6,30),K(110,-12,31),K(104,-15.5,28)].map(r1)},{so:'manete',raio:3.2,pontos:[K(104,-15.5,31),K(104,-5,31),K(104,5,31),K(104,14.5,31)].map(r1)}]};
}
