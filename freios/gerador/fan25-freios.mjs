// Freios da CG 160 Fan e Start de 2025 e 2026: disco de 240 com pinça preta de um êmbolo na frente, tambor de 130 atrás e o pedal ligado por cabo ao cilindro do manete.
// Formas: fotos da Honda das motos de 2025 e das peças de reposição (pinça, cilindro mestre e espelho) e desenho do catálogo da pastilha. Não há manual de serviços: por dentro é aproximado, e a ligação do cabo com o pedal não foi desenhada.
import {tubo,cil,torno,placa,chapa,contorno,circulo,parafuso,soma,sub,uni} from '../../carenagens/gerador/geo.mjs';
import {J,Zd,dg,olhal,linhaDoMeio} from './comum.mjs';
import {freiosTitan,ZD} from './titan-freios.mjs';
import {pinca,quadro} from './titan25-freios.mjs';
import {certo} from './tambor.mjs';
const FRENTE=/^r_(pinca_diant|sangrador2?|tampa_sangrador2?|embolo_pinca\d|vedador_embolo\d|guarda_po_embolo\d|mola_pastilha|pino_pastilha|anel_pino_pastilha|coifa_pinca|pastilha_(chapa|massa)\d(__gasta)?|paraf_oco_diant|arruela_oco_diant|suporte_pinca|paraf_pinca_diant|flexivel_diant|flexivel_ponta|presilha_mangueira)$/;
export function freiosFan25({D,T,F,fixa,ang=169}){
  const base=freiosTitan({D,T,F,fixa,cbs:false}),out=base.pecas.filter(p=>!FRENTE.test(p[0])),add=(id,mat,m,a=34)=>out.push(['r_'+id,mat,m,a]),r1=p=>p.map(x=>Math.round(x*10)/10);
  for(const p of out)if(p[0]==='r_espelho_freio_tras')p[1]='preto';
  /* pinça da família da Biz EX de 2025, com o disco maior: o lado é o contrário */
  const A=quadro(D,ang*Math.PI/180,ZD),{K,V,na}=A,g1=[74,20],g2=[120,-40],pin=[122,34],nome={pinca:'pinca_diant',embolo:'embolo_pinca1',vedador:'vedador_embolo1',guarda_po:'guarda_po_embolo1',mola:'mola_pastilha',pino:'pino_pastilha',anel_pino:'anel_pino_pastilha',coifa:'coifa_pinca',sangrador:'sangrador',tampa_sangrador:'tampa_sangrador',paraf_oco:'paraf_oco_diant',arruela_oco:'arruela_oco_diant'};
  const c=pinca(A,{emb:[[102,.5,17]],pin,g1,g2,rd:120,lona:6.2,chapa:3.2,fundo:39,forma:'kvb',saida:[.72,.1,.66],banjo:[123,10,27],dSang:[.45,-.62,.62],sang:[122,-24,34],barril:[g2,26,58],coifa:[[g1,19,46],[g2,18.6,29]]});
  for(const [id,mat,m,a] of c.P)add(nome[id]||'pastilha_'+id,mat,m,a);
  /* suporte: chapa preta quase triangular, com os dois furos da bengala e os dois pinos-guia */
  const [f1,f2]=fixa.map(([t,o])=>A.de(F(t,o)));
  add('suporte_pinca','preto',J(na(chapa(contorno([[f1[0]-10,f1[1]+3],[f1[0]-8,f1[1]-9],[f1[0]+4,f1[1]-11],[f1[0]+12,f1[1]-2],[127,-52],[131,-42],[125,-32],[111,-31],[97,-28],[87,-16],[84,0],[85,16],[82,27],[72,30],[64,22],[60,6],[f2[0]-10,f2[1]+3],[f2[0]-9,f2[1]-8],[f2[0]-1,f2[1]-13],[84,-48]],4),[circulo(...f1,4.3,20),circulo(...f2,4.3,20)],12,18)),
    na(torno([...g2,0],Zd,[[2.6,-12.6],[2.6,-13.8],[5,-13.8],[5.8,-13],[5.8,12.4],[0,12.4]],32)),...[[g1,42],[g2,52]].map(([p,z])=>na(torno([...p,0],Zd,[[7,10.4],[7,12.4],[7,19],[4,20],[4,z],[3,z+1],[0,z+1]],24)))),36);
  add('paraf_pinca_diant','zinco',J([f1,f2].map(([r,q])=>J(parafuso(K(r,q,37),Zd,6.5,7),cil(K(r,q,37),K(r,q,8),4,16)))));
  /* mangueira única, do manete até a pinça */
  const ex=c.ex,mz=base.mz,s1=(()=>{const u=[-.04,1,-.05],k=u.reduce((a,x,i)=>a+x*ex[i],0);return uni(soma(u,ex,-k))})();
  const c1=[soma(c.ob,s1,34),[1146,470,112],[1120,540,112],[1074,618,102],[1014,708,84],[972,804,76],[950,900,80],[945,985,98],[936,1062,132],soma(mz,[24,20,-4],1)];
  add('flexivel_diant','borracha',tubo(c1,5.2,{lados:12}),70);add('flexivel_ponta','zinco',J(olhal(c.ob,ex,s1,24),olhal(mz,dg.map(x=>-x),[1,.85,0],20)));
  add('presilha_mangueira','borracha',J([2,6].map(i=>{const d=uni([0,1,2].map(k=>c1[i+1][k]-c1[i-1][k]));return cil(soma(c1[i],d,-9),soma(c1[i],d,9),8.4,18)})),40);
  /* cilindro mestre: tubo por onde entra o cabo do pedal, do lado do manete, e a peça que aperta o êmbolo junto do pivô */
  const tb=[954,1046,150],P=k=>soma(tb,dg,k);
  add('entrada_cabo_mestre','preto',J(certo(torno(P(-20),dg,[[4.6,0],[8.6,0],[9.4,1],[9.4,13],[7.8,14.4],[7.8,52],[7,53],[4.6,53],[4.6,0]],34)),placa(contorno([[926,1040],[948,1036],[960,1040],[960,1052],[946,1055],[926,1056]],3),tb[2]-1,tb[2]+7,{ch:1.6})),36);
  {const a=P(34),b=[925,1031,189];add('acionador_mestre','preto_brilho',J(certo(torno([b[0],b[1]-3.4,b[2]],[0,1,0],[[4,-3],[9.4,-3],[9.4,1],[4,1],[4,-3]],32)),placa(contorno([[b[0]-6,-b[2]-7],[b[0]+4,-b[2]-8],[a[0]+8,-a[2]-7],[a[0]+9,-a[2]+5],[a[0]-7,-a[2]+6],[b[0]+3,-b[2]+8]],3),b[1]-6,b[1]-2.6,{ch:.8}).move(([x,y,z])=>[x,z,-y]),cil([a[0]+1,b[1]-6,a[2]+1],[a[0]+1,a[1]+5,a[2]+1],4,18)),36)}
  const cb=[P(-34),[958,1038,96],[964,1004,72],[960,930,62],[944,850,60],[908,770,62],[850,700,72],[760,664,84],[640,652,100],[520,630,112],[440,585,117],[386,530,117],[358,474,116],[352,424,115],[362,399,115],[378,392,115]];
  add('cabo_cbs','borracha',tubo(cb,4.2,{lados:14,passo:6}),60);
  add('terminal_cabo_cbs','zinco',J((()=>{const d=uni(sub(P(0),P(-34)));return torno(P(-40),d,[[0,0],[5.4,0],[5.8,.8],[5.8,14],[4.4,15],[4.4,22],[0,22]],26)})(),(()=>{const f=cb.at(-1),d=uni(sub(f,cb.at(-2)));return torno(soma(f,d,-12),d,[[0,0],[5.4,0],[5.8,.8],[5.8,16],[4,17],[4,26],[0,26]],26)})()));
  const dentroPinca=[{so:'manete',raio:16.4,pontos:[30,26,22,17].map(w=>r1(K(102,.5,w)))},{so:'manete',raio:3.2,pontos:[K(123,10,27),K(116,7,30),K(109,4,31),K(102,.5,31)].map(r1)}];
  return {...base,pecas:out,K:(r,q,z)=>K(r+4,q,-54-z),V,ex,semCbs:true,umEmbolo:true,c,linhas:{c1:[mz,...[...c1].reverse(),c.ob]},caminhoCbs:linhaDoMeio([...cb].reverse()),dentroPinca}}
