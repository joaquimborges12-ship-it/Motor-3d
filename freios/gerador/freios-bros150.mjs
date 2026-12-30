// Freios da frente da Bros 150 (2003 a 2014): disco com pinça de dois êmbolos (ESD) e tambor de 130 mm puxado por cabo (KS e ES). Os dois ficam no lado ESQUERDO.
// Formas: fotos das peças de reposição, fotos das motos e manual 2009-11, páginas 13-28, 15-7, 15-15 e 15-16. Por dentro é aproximado.
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {J,TAU,Zd,CD,CT,F,cima,fn,dg,olhal,linhaDoMeio} from './comum.mjs';
import {freioDianteiro,FIXA} from './freio-dianteiro.mjs';
import {pinca,quadro} from './titan25-freios.mjs';
import {rodasRaio} from './rodas-raio.mjs';
import {certo,giro} from './tambor.mjs';
import {rolamento} from './rolamentos.mjs';
import {Malha} from '../../carenagens/gerador/geo.mjs';
import {freiosTitanKS} from './tambor-dianteiro-titan.mjs';
import {velocimetro} from './titan-resto.mjs';
export const r1=p=>p.map(x=>Math.round(x*10)/10);
/* espelho no plano da moto: o que foi desenhado do lado direito passa para o esquerdo */
export const zE=m=>{m.move(([x,y,z])=>[x,y,-z]);m.t=m.t.map(([a,b,c])=>[a,c,b]);return m};
const E=p=>[p[0],p[1],-p[2]];
const TROCA=/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_(chapa|massa)\d(__gasta)?|paraf_oco_diant|arruela_oco_diant|suporte_pinca|paraf_pinca_diant|flexivel_.*)$/;
/* ---------- ESD: disco e pinça ---------- */
export function freiosDisco({cabo=true}={}){
  const base=freioDianteiro({forma:'sem'}),out=base.pecas.filter(p=>!TROCA.test(p[0])),add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]);
  const A=quadro(CD,3.32,54),{K,na}=A,emb=[[104,-15.5,13.5],[104,14.5,13.5]],pin=[122,41],g2=[118,-54],g1=[74,-1];
  const c=pinca(A,{cor:'fundido',emb,pin,g1,g2,rd:120,lona:3.7,chapa:3.8,fundo:36,forma:'sem',saida:[.8,0,.6],banjo:[127,-3,25],dSang:[.7,-.62,.2],sang:[130,-33,25],coifa:[[g1,19,42],[g2,18.6,21]],barril:[g2,21,58]});
  const nome={pinca:'pinca_diant',embolo1:'embolo_pinca1',embolo2:'embolo_pinca2',vedador1:'vedador_embolo1',vedador2:'vedador_embolo2',guarda_po1:'guarda_po_embolo1',guarda_po2:'guarda_po_embolo2',mola:'mola_pastilha',pino:'pino_pastilha',anel_pino:'anel_pino_pastilha',coifa:'coifa_pinca',sangrador:'sangrador',tampa_sangrador:'tampa_sangrador',paraf_oco:'paraf_oco_diant',arruela_oco:'arruela_oco_diant'};
  for(const [id,mat,m,a] of c.P)add(nome[id]||'pastilha_'+id,mat,zE(m),a);
  /* suporte: chapa fundida da cor da pinça, com os dois pinos-guia */
  const [f1,f2]=FIXA;
  add('suporte_pinca','fundido',zE(J(na(chapa(contorno([[f1[0]-9,f1[1]+3],[f1[0]-9,f1[1]-7],[f1[0],f1[1]-11],[f1[0]+9,f1[1]-8],[f1[0]+15,f1[1]],[128,-59],[129,-46],[112,-42],[96,-34],[86,-20],[84,-6],[83,12],[80,30],[82,48],[78,62],[70,60],[f2[0]+3,f2[1]+11],[f2[0]-7,f2[1]+8],[f2[0]-10,f2[1]],[f2[0]-6,f2[1]-10],[62,14],[66,-10],[72,-34],[80,-56]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20)],12,18)),
    na(torno([...g2,0],Zd,[[2.6,-13.4],[2.6,-14.6],[5,-14.6],[5.8,-13.8],[5.8,12.4],[0,12.4]],32)),...[[g1,39],[g2,50]].map(([p,z])=>na(torno([...p,0],Zd,[[7,10.4],[7,12.4],[7,18.4],[4,18.8],[4,z],[3,z+1],[0,z+1]],24))))),36);
  add('paraf_pinca_diant','zinco',zE(J(FIXA.map(([r,q])=>J(parafuso(K(r,q,37),Zd,6.5,7),cil(K(r,q,37),K(r,q,8),4,16))))));
  /* mangueira única: sai da pinça para fora e sobe por trás da bengala esquerda, passa na frente do painel e chega no cilindro mestre */
  const ex=E(c.ex),ob=E(c.ob),mz=base.mz,s1=(()=>{const u=[-.18,1,-.05],k=u.reduce((a,x,i)=>a+x*ex[i],0);return uni(soma(u,ex,-k))})();
  /* da pinça ela sobe com folga, faz a volta e só então encosta na bengala (fotos de 2006, 2007 e 2009) */
  const c1=[soma(ob,s1,34),soma(ob,[-30,72,-4],1),soma(ob,[-46,112,-5],1),soma(ob,[-46,152,-4],1),F(505,-46,-116),F(420,-50,-122),F(330,-42,-126),F(150,-34,-130),F(20,-14,-134),[1004,1085,-126],[1006,1166,-84],[1004,1200,-10],[985,1194,80],[945,1164,150],soma(mz,[28,22,-2])];
  add('flexivel_diant','borracha',tubo(c1,5.2,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(ob,ex,s1,24),olhal(mz,dg.map(x=>-x),[1,.85,0],20)));
  /* braçadeira da mangueira na bengala esquerda */
  {/* cinta preta em volta da canela, com o olhal da mangueira */const o=F(505,-46,-116);add('presilha_mangueira','borracha',J(torno(F(505,0,-95),cima,[[22.9,-8],[25.6,-8],[25.6,8],[22.9,8],[22.9,-8]],48),torno(o,uni(sub(c1[5],c1[3])),[[5.1,-8],[8,-8],[8,8],[5.1,8],[5.1,-8]],24),placa([[-7,-44,1],[7,-44,1],[7,-20,1],[-7,-20,1]],-113,-101,{ch:.6}).move(([a,b,w])=>{const p=F(505+a,b);return [p[0],p[1],w]})),36)}
  if(cabo){
  /* velocímetro com cabo: é o da Titan, espelhado para o lado direito */
  velocimetro((id,mat,m,a)=>add(id,mat,zE(m),a),-78.6,{D:CD,cima,fn,cam:[F(610,-62,-68),F(560,-48,-66),F(530,-35,-66),F(470,-38,-68),F(360,-46,-74),F(240,-46,-72),F(130,-44,-62),F(60,-30,-40),[1000,1010,-20],[1002,1050,10]]});
  /* cinta preta que segura o cabo na bengala direita */
  add('presilha_veloc','borracha',J(torno(F(530,0,95),cima,[[22.9,-8],[25.6,-8],[25.6,8],[22.9,8],[22.9,-8]],48),torno(F(530,-35,66),uni([-.5,1,0]),[[3.3,-8],[6.2,-8],[6.2,8],[3.3,8],[3.3,-8]],24),placa([[-7,-34,1],[7,-34,1],[7,-22,1],[-7,-22,1]],64,86,{ch:.6}).move(([a,b,w])=>{const p=F(530+a,b);return [p[0],p[1],w]})),36);
  }
  const dentro=emb.map(([r,k,e])=>({so:'manete',raio:e-.6,pontos:[30,25,20,14].map(w=>r1(E(K(r,k,w))))}));
  return {...base,pecas:out,A,c,ex,linhas:{c1:[mz,...[...c1].reverse(),ob]},
    dentroPinca:[...dentro,{so:'manete',raio:3.2,pontos:[K(127,-3,25),K(118,-6,28),K(110,-12,29),K(104,-15.5,27)].map(E).map(r1)},{so:'manete',raio:3.2,pontos:[K(104,-15.5,29),K(104,-5,29),K(104,5,29),K(104,14.5,29)].map(E).map(r1)}]};
}
/* ---------- KS e ES: tambor. O espelho é o da Titan virado em volta da linha da bengala: came atrás e cabo chegando pela frente ---------- */
const AT=117.4*Math.PI/180,U=[Math.cos(AT),Math.sin(AT)];
export const vira=p=>{const x=p[0]-CD[0],y=p[1]-CD[1],k=2*(x*U[0]+y*U[1]);return [CD[0]+k*U[0]-x,CD[1]+k*U[1]-y,p[2]]},viraD=d=>{const k=2*(d[0]*U[0]+d[1]*U[1]);return [k*U[0]-d[0],k*U[1]-d[1],d[2]]};
const DO_TAMBOR=/^r_((sapata\d|lona\d|molas_sapata|came|feltro|mola_retorno|placa_indicadora|braco_freio|paraf_braco_freio|pino_conexao|espelho_freio|tambor|ponta_cabo|mola_cabo|porca_regulagem|terminal_cabo|cabo)_diant|terminal_cabo_manete|engrenagem_veloc|arruela_veloc|retentor_espelho|cabo_veloc)(__gasta)?$/;
export const MAOS={pivo:[898,1114,217],entra:[902,1118,190]};
export function freiosTambor(){
  const caminho=[F(560,46,-104),F(470,44,-108),F(360,38,-112),F(230,34,-114),F(110,32,-116),F(20,30,-116),[1032,1080,-104],[1030,1150,-50],[1016,1178,20],[990,1172,90],[955,1146,140],[928,1130,168]];
  const veloc=[[1452,462,-62],[1440,512,-66],[1398,562,-70],[1330,612,-70],F(400,56,-68),F(330,26,-60),F(200,30,-50),F(90,32,-40),[1010,1000,-20],[1004,1050,10]];
  const f=freiosTitanKS({D:CD,T:CT,F,fixa:[[573,-27],[656,-41]],pino:[46,-80],bat:[-29,-55],des:0,maos:{pivo:MAOS.pivo,entra:vira(MAOS.entra)},caminho:caminho.map(vira),veloc:veloc.map(vira)});
  const out=f.pecas.filter(p=>DO_TAMBOR.test(p[0])).map(([id,mat,m,a])=>{m.move(vira);m.t=m.t.map(([p,q,r])=>[p,r,q]);return [id,mat,m,a]}),g=f.freioD,vp=p=>r1(vira(p));
  return {...f,pecas:out,caminho:f.caminho.map(vp),veloc,
    freioD:{...g,came:{...g.came,pivo:vp(g.came.pivo),graus:-g.came.graus},sapatas:g.sapatas.map(s=>({...s,pivo:vp(s.pivo),graus:-s.graus}))},
    manete:{...f.manete,cabo:{...f.manete.cabo,anda:viraD(f.manete.cabo.anda).map(x=>+x.toFixed(2))}}};
}
/* Roda da frente da KS e ES: o cubo com o tambor de 130 dentro (o da Titan, foto de vídeo do cubo da Bros), com os raios indo até o aro de 19 */
export function rodaTambor(){const out=[],add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]),o=CD,R=247,rf=86.6,zf=[-30.3,25.3];
  add('cubo_diant','aluminio_cubo',rodasRaio({D:CD,T:CT,PN:{diant:{R:321,w:46},tras:{R:315,w:56}},tamborD:true}).find(p=>p[0]==='r_cubo_diant_raios')[2]);
  const ra=[new Malha(),new Malha()],ni=[new Malha(),new Malha()];
  for(let i=0;i<36;i++){const g=(i+.5)/36*TAU,la=i%2,cr=i%4<2?1:-1,ga=g+cr*TAU/9,h=[o[0]+rf*Math.cos(ga),o[1]+rf*Math.sin(ga),zf[la]+(la?1:-1)*(cr>0?3.6:-3.6)],r=[o[0]+(R-15)*Math.cos(g),o[1]+(R-15)*Math.sin(g),(la?1:-1)*4],d=uni(sub(r,h)),k=cr>0?0:1;
    ra[k].junta(cil(h,r,1.75,8)).junta(torno(h,[0,0,(la?1:-1)*cr],[[0,3],[3.2,1.8],[3.8,-.4]],8));ni[k].junta(cil(soma(r,d,-13),soma(r,d,-1),3,8)).junta(torno(soma(r,d,-3),d,[[3,0],[5,2],[5,5]],10))}
  ['fora','dentro'].forEach((n,i)=>{add('raios_'+n,'inox',ra[i],70);add('niples_'+n,'zinco',ni[i],40)});
  rolamento(add,'diant_d',CD,6301,50,1,'rolamento_tampa_d');rolamento(add,'diant_e',CD,6301,-22.4,-1,'rolamento_tampa_e');
  const oco=(ri,a,b,re)=>[[ri,a],[re,a],[re,b],[ri,b],[ri,a]];
  add('retentor_diant_d','borracha',giro(CD,[[10.2,50.8],[10.6,50.4],[17.8,50.4],[18.4,51],[18.4,54.8],[17.8,55.4],[10.6,55.4],[10.2,55],[10.2,50.8]],44));
  add('espacador_diant','zinco',giro(CD,oco(6.3,-10,38,9),30));add('bucha_diant_d','zinco',giro(CD,oco(6.3,50.4,78.7,10),32));
  return out}
/* ressalto da canela esquerda que entra no encaixe do espelho e não deixa ele girar */
export function travaCanela(){const P=(a,b,w)=>[CD[0]+cima[0]*a+fn[0]*b,CD[1]+cima[1]*a+fn[1]*b,w];
  return J(certo(placa(contorno([[26,-30],[44,-30],[44,6],[26,6]],3),-93,-76,{ch:2}).move(p=>P(...p))),certo(placa(contorno([[28,-4.6],[42,-5.2],[42,5.2],[28,4.6]],3),-80,-60,{ch:1.2}).move(p=>P(...p))))}
