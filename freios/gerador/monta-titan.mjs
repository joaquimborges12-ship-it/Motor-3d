// Monta "Freios e rodas" da CG 160 Titan. Uso: node monta-titan.mjs cg160-titan-2016   RAIOS=0 pula a luz; RAIOS=24 é o final. SO_FICHAS=1 refaz só os textos.
import {mkdirSync,writeFileSync} from 'fs';
import {acabamento} from '../../carenagens/gerador/geo.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {le} from './le.mjs';
import {alisaPista} from './comum.mjs';
import {gravaLista} from './pastilhas-soltas.mjs';
import {junta,luz} from './montagem.mjs';
import {ocluir} from '../../carenagens/gerador/sombra.mjs';
import {freiosTitan} from './titan-freios.mjs';
import {restoTitan,D,T,F,FIXA,raiosDuplos,raiosSeis,raiosV,balanca25} from './titan-resto.mjs';
import {freiosTitan150} from './titan150-freios.mjs';
import {freiosTitan25,ZT} from './titan25-freios.mjs';
import {freiosTitan2004} from './pinca-um-embolo.mjs';
import {freiosFan25} from './fan25-freios.mjs';
import {LIMITA} from './titan-freios.mjs';
import {freiosTitanKS} from './tambor-dianteiro-titan.mjs';
const id=process.argv[2];
const CBS={PIN:[554,372.6],amort:[[203,685,134],[92,372,122]],sff:true};
const MOTOS={
 'cg160-titan-2016':{resto:CBS},
 'cg160-titan-2022':{resto:{...CBS,am:{corCorpo:'preto'}}}};
{/* 2025 e 2026: ABS na frente, disco atrás, bengala de 33 mm com mola nos dois lados, balança e rodas novas */
  const PIN=[554,372.6],amort=[[203,685,134],[92,372,124]],fixa=[[612.6,-44],[671.6,-36]];
  MOTOS['cg160-titan-2025']={novo:true,fixa,sai:/^r_(regulador_corrente|reservatorio|suporte_pedal_freio)/,resto:{PIN,amort,fixa,rt:16.5,ZG:102,dz:10,ZR:94,zr:53,corCanela:'preto',disco2:true,caracol:true,raios:raiosV,giros:[40.4,40.4],colarD:70.4,colarF:ZT+11,balanca:balanca25(466,370,88,94,amort),
    cuboD:[[18.6,-46],[25,-46],[28,-43],[31,-26],[43,-17],[47,-12],[47,12],[42,22],[40,44],[45,53],[48,56],[48,61.4],[27,61.4],[26.4,66],[18.6,66],[18.6,48],[10,47],[10,-28],[18.6,-29]],
    cuboT:[[18.6,71],[26,71],[27,65.8],[34,65.8],[46,58],[68,57.6],[69,56],[69,51],[66,49],[48,44],[45,30],[48,16],[60,4],[76,-3],[78,-10],[74,-14],[71.6,-40],[70,-43],[66.6,-43],[65.6,-41],[65.6,-16],[63,-14],[27,-14],[24.6,-16],[24.6,-32],[23,-34],[18.6,-34],[18.6,-22],[11,-21],[11,51],[18.6,52]],
    am:{corCorpo:'preto'}}}}
/* Titan 150: moto branca própria, desenhada em corpo-*.mjs */
{const d=[raiosDuplos(56),raiosDuplos(98)];MOTOS['cg150-titan-2015']={corpo:()=>import('./corpo-titan150-2014.mjs').then(m=>m.corpo150_2014()),fichas:'./fichas-titan150.mjs',freio:{forma:'f15',meio:.88},pneus:{tras:46/51},resto:{...CBS,rodasRaio:true,DC:43,DP:16,sff:false,lT:31,pneuT:{w:46},valvula:-2.09,giros:[60.2,60.2],raios:(o,g,r0,z,frente)=>d[frente?0:1](o,g,r0)}}}
MOTOS['cg150-titan-2011']={...MOTOS['cg150-titan-2015'],corpo:()=>import('./corpo-titan150-2011.mjs').then(m=>m.corpo150_2011()),freios:freiosTitan150,freio:{}};
{const {valvula,...r}=MOTOS['cg150-titan-2015'].resto;MOTOS['cg150-titan-2011'].resto={...r,veloc:true,giros:[5.7,5.7],raios:(o,g,r0)=>raiosSeis(o,g,r0)}}
MOTOS['cg150-titan-2004']={...MOTOS['cg150-titan-2011'],corpo:()=>import('./corpo-titan150-2004.mjs').then(m=>m.corpo150_2004()),freios:freiosTitan2004,resto:{...MOTOS['cg150-titan-2011'].resto,rodasRaio:'so',am:{cega:true}}};
/* KS e ES: tambor na frente, puxado por cabo. O manete é o da embreagem, espelhado */
MOTOS['cg150-titan-2004-ks']={...MOTOS['cg150-titan-2004'],corpo:()=>import('./corpo-titan150-2004.mjs').then(m=>m.corpo150_2004ks()),freios:freiosTitanKS,manetes:true,
  freio:{maos:{pivo:[889,1046,198],entra:[908,1050,204]},caminho:[[1236,232,-65],[1186,254,-72],[1142,318,-82],[1118,410,-88],[1106,520,-88],[1092,620,-86],[1066,712,-82],[1040,800,-76],[1024,880,-70],[1012,960,-50],[1000,1030,0],[986,1062,60],[966,1078,120],[942,1070,172]],
    veloc:[[1196,288,-66],[1158,312,-72],[1130,370,-78],[1116,460,-80],[1108,560,-80],[1084,680,-80],[1046,760,-74],[1012,830,-62],[1008,890,-54],[1010,930,-50],[1006,975,-46]]},
  resto:{...MOTOS['cg150-titan-2004'].resto,veloc:false,tamborD:true,semOrelhas:true,ks:true}};
/* Titan 125, 2000 a 2004: moto branca, pneus, relação, cubo de trás e limitador próprios. LIM: onde o limitador prende na balança */
{const LIM=[262,302],resto={...MOTOS['cg150-titan-2004'].resto,c125:true,DP:14,ELOS:116,PIN:[549,369.4],amort:[[222,652,134],[90,372,122]],am:{cega:'duas'},lD:23,lT:27,pneuD:{R:299,w:36},pneuT:{R:303,w:45},limita:[[LIMITA[0],303+LIMITA[1]],LIM]};
 const base={chaoProprio:true,fichas:'./fichas-titan125.mjs',pneus:{diant:36/41,tras:45/51},raioPneu:{diant:299},capaFan:true};
 MOTOS['cg125-titan-2000']={...base,corpo:()=>import('./corpo-titan125.mjs').then(m=>m.corpo125_es()),freios:freiosTitan2004,freio:{ang:158,chapa125:true,fixa:[[581,-27],[664,-41]]},resto:{...resto,fixa:[[581,-27],[664,-41]]}};
 MOTOS['cg125-titan-2000-ks']={...base,corpo:()=>import('./corpo-titan125.mjs').then(m=>m.corpo125_ks()),freios:freiosTitanKS,manetes:true,freio:{...MOTOS['cg150-titan-2004-ks'].freio,chapa125:true},resto:{...resto,veloc:false,tamborD:true,semOrelhas:true}};
 /* Fan 125: a de 2008 é a Titan KS; a de 2009 tem a frente da Titan 150 KS e traseira própria */
 const ks=MOTOS['cg125-titan-2000-ks'],{pneuD,...r9}=ks.resto;
 MOTOS['cg125-fan-2008']={...ks,fichas:'./fichas-fan125.mjs',corpo:()=>import('./corpo-titan125.mjs').then(m=>m.corpoFan_2008())};
 MOTOS['cg125-fan-2009']={...ks,fichas:'./fichas-fan125.mjs',raioPneu:undefined,pneus:{tras:45/51},corpo:()=>import('./corpo-titan125.mjs').then(m=>m.corpoFan_2009()),resto:{...r9,f09:true,ks:'pedal',DC:43,PIN:[549,369.4]}};}
/* CG 160 Fan e Start: a moto branca é a das Carenagens da mesma geração (casa); ano escolhe as peças que mudaram dentro dela */
{const T16=MOTOS['cg160-titan-2016'],T22=MOTOS['cg160-titan-2022'],fino={pneus:{tras:46/51}},r90={lT:31,pneuT:{w:46}},d=[raiosDuplos(56),raiosDuplos(98)],fichas='./fichas-fan-start.mjs';
 const cinco={raios:(o,g,r0,z,frente)=>d[frente?0:1](o,g,r0),giros:[60.2,60.2],valvula:-2.09};
 MOTOS['cg160-fan-2016-semcbs']={casa:'cg160-fan-2016',ano:2016,fichas,...fino,freios:freiosTitan150,resto:{...CBS,...r90,...cinco,sff:false}};
 MOTOS['cg160-fan-2016']={...T16,casa:'cg160-fan-2016',ano:2020,fichas,...fino,roda2:cinco/* a roda de 2018, para escolher na tela */,resto:{...T16.resto,...r90}};
 MOTOS['cg160-fan-2022']={...T22,casa:'cg160-fan-2022',ano:2022,fichas,...fino,resto:{...T22.resto,...r90}};
 /* Start: tambor na frente e rodas de raio; de 2018 em diante, o pedal puxa também um segundo cabo */
 const {veloc:_,...cabo}=MOTOS['cg150-titan-2004-ks'].freio,ks={fichas,...fino,freios:freiosTitanKS,manetes:true},rs={...CBS,...r90,rodasRaio:'so',tamborD:true,semOrelhas:true};
 const dois=[[1214,206,-65],[1164,228,-76],[1118,304,-94],[1092,410,-104],[1078,520,-104],[1060,610,-96],[1020,664,-70],[950,690,-30],[860,680,20],[760,664,66],[640,660,92],[520,640,108],[410,600,116],[326,540,118],[276,474,116],[272,424,114],[300,404,114],[316,405,114]];
 MOTOS['cg160-start-2016-semcbs']={...ks,casa:'cg160-start-2016',ano:2016,freio:{...cabo,semVeloc:true},resto:{...rs,sff:false}};
 MOTOS['cg160-start-2016']={...ks,casa:'cg160-start-2016',ano:2020,freio:{...cabo,semVeloc:true,dois,equaliza:true},resto:{...rs,sff:'d'}};
 MOTOS['cg160-start-2022']={...MOTOS['cg160-start-2016'],casa:'cg160-start-2022',ano:2022,resto:{...rs,sff:'d',am:{corCorpo:'preto'}}}}
/* Fan e Start de 2025 e 2026: disco com pinça de um êmbolo, tambor atrás, balança de perfil retangular e regulador em caracol */
{const amort=[[203,685,134],[92,372,122]],PIN=[554,372.6],m=c=>({casa:c,ano:2025,fichas:'./fichas-fan-start.mjs',freios:freiosFan25,sai:/^r_(reservatorio|suporte_pedal_freio)/,resto:{PIN,amort,corCanela:'preto',caracol:true,balanca:balanca25(466,370,88,88,amort,true)}});
 MOTOS['cg160-fan-2025']=m('cg160-fan-2025');MOTOS['cg160-start-2025']=m('cg160-start-2025')}
const M=MOTOS[id];if(!M)throw new Error('moto? '+Object.keys(MOTOS));
const antigo=le(new URL(`../../carenagens/${M.corpo?'cg160-titan-2016':M.casa||id}.js`,import.meta.url)),corpo=await M.corpo?.();
const fr=M.novo?freiosTitan25({D,T,F,fixa:M.fixa}):(M.freios||freiosTitan)({D,T,F,fixa:FIXA,...M.freio}),re=restoTitan(M.resto),novas=[...fr.pecas,...re.pecas,...(M.roda2?restoTitan({...M.resto,...M.roda2}).pecas.filter(p=>/^r_(roda|valvula)_(diant|tras)$/.test(p[0])).map(([k,...r])=>[k+'_raios',...r]):[])];
if(M.ano)antigo.pecas=antigo.pecas.filter(p=>{const m=p.id.match(/_a(\d\d)(\d\d)(?=_|$)/);if(!m)return true;p.id=p.id.replace(m[0],'');return M.ano%100>=+m[1]&&M.ano%100<=+m[2]});
/* manete e suporte do lado direito, espelho dos da esquerda */
if(M.manetes)for(const [de,para] of [['r_suporte_manete-1','r_suporte_manete_d'],['r_manete-1','r_manete_d']]){const p=(corpo?.vira||antigo.pecas).find(p=>p.id===de),idx=Array.from(p.idx);for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];M.manetes===true&&(M.manetes=[]);M.manetes.push({...p,id:para,pos:Array.from(p.pos,(x,i)=>i%3===2?-x:x),nor:Array.from(p.nor,(x,i)=>i%3===2?-x:x),idx})}
const SAI=/^r_(roda_|valvula_|cubo_|disco_|miolo_disco|paraf_disco|pinca|suporte_pinca|paraf_pinca|bengala|canela|guarda_po|paraf_garfo|eixo_|refletor_garfo|mesa_|coluna|porca_coluna|suporte_manete1$|manete1$|mangueira|presilha_mangueira|balanca|mola-?1|amortecedor|haste_amort|topo_amort|paraf_amort|espelho_freio|braco_freio|coroa|corrente|motor_pinhao_saida|motor_placa_pinhao|pedal_freio)/;
const FICA=/^r_(pneu_|faixa_pneu_|capa_corrente)/;
const SAI2=/^r_(aro_(diant|tras)|raios_|niples_|furos_cubo|espelho_diant|cabo_freio|guia_cabo)/;/* o que as Fan e Start têm a mais */
const VIRA=/^(paralama_dianteiro|aranha|bolha|lateral_farol)|^r_(guidao|fixa_guidao|paraf_guidao|manopla|comando|botoes|suporte_manete|manete|haste-?1|espelho|chave|miolo_chave|fenda_chave|farol|painel|visor_painel|rebaixo_botao|botao_painel|placa_painel|pisca_(fundo_|lente_|lamp_)?diant|copo_pisca|paraf_paralama)/;
const fica=antigo.pecas.filter(p=>FICA.test(p.id)),resto=antigo.pecas.filter(p=>!SAI.test(p.id)&&!(M.casa&&SAI2.test(p.id))&&!M.sai?.test(p.id)&&!FICA.test(p.id));
for(const p of fica)for(const l in M.pneus||{})if(new RegExp('^r_(faixa_)?pneu_'+l).test(p.id)){p.pos=Array.from(p.pos).map((x,i)=>i%3===2?x*M.pneus[l]:x);p.nor=Array.from(p.nor)}
/* pneu da frente mais baixo: encolhe só da borda do aro para fora e vai para o eixo desta moto */
for(const p of fica)for(const l in M.raioPneu||{})if(new RegExp('^r_(faixa_)?pneu_'+l).test(p.id)){const c=[1315,306],r1=M.raioPneu[l],P=p.pos;for(let i=0;i<P.length;i+=3){const x=P[i]-c[0],y=P[i+1]-c[1],r=Math.hypot(x,y),k=r>240?(240+(r-240)*(r1-240)/(c[1]-240))/r:1;P[i]=D[0]+x*k;P[i+1]=D[1]+y*k}}
if(M.capaFan){const {fan125}=await import('./corpo-titan125.mjs');fica.splice(0,fica.length,...fica.filter(p=>!/^r_capa_corrente/.test(p.id)),...fan125(id=>id==='r_capa_corrente'))}
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...fica,...(M.manetes||[])];
let chao=antigo.chao;/* sombra da 160; quem tem o pé lateral em outro lugar usa a própria */
if(corpo&&!process.env.SO_FICHAS){const cp=[...corpo.fixo,...corpo.vira],q=await ocluir([...cp.map((p,i)=>({...p,id:'corpo'+i,pos:Array.from(p.pos),nor:Array.from(p.nor)})),...feitas.filter(p=>!/__/.test(p.id))],/^$/,/^corpo/);cp.forEach((p,i)=>p.ao=q.ao[i]);if(M.chaoProprio)chao=q.chao}
const bases=process.env.SO_FICHAS?[]:corpo?[junta('base',corpo.fixo),junta('base_gira',corpo.vira)]:[junta('base',resto.filter(p=>!VIRA.test(p.id))),junta('base_gira',resto.filter(p=>VIRA.test(p.id)))];
{const g=feitas.find(p=>p.id==='r_disco_diant__gasta');if(g)alisaPista(g,D,88.6,116.5)}
{const g=feitas.find(p=>p.id==='r_disco_tras__gasta');if(g)alisaPista(g,T,75,107)}
for(const p of feitas)if(!p.idx?.length||Array.from(p.pos).some(x=>!isFinite(x)))console.log('CONFERIR peça vazia ou com ponto inválido:',p.id);
mkdirSync(new URL(`../${id}/`,import.meta.url),{recursive:true});
if(!process.env.SO_FICHAS){const ao=await luz(feitas,bases),aoB=bases.map(B=>{const a=B.ao.map(x=>Math.max(x,120));delete B.ao;return a});
  if(process.env.SOLTAS)writeFileSync(process.env.SOLTAS,JSON.stringify([...feitas,...bases].filter(p=>process.env.TUDO||!/__/.test(p.id)).map(p=>({id:p.id,mat:p.mat,pos:[...p.pos],nor:[...p.nor],idx:[...p.idx]}))));
  empacota(id+'-freios',[...feitas,...bases],[...ao,...aoB],chao,/^nunca$/,/^r_disco_.*__gasta$/,new URL(`../${id}/modelo.js`,import.meta.url))}
try{const {grava,listaPastilhas}=await import(M.fichas||(M.novo?'./fichas-titan25.mjs':'./fichas-titan.mjs'));if(!process.env.SO_FICHAS){const l=listaPastilhas(id);if(l.length)await gravaLista(id,l,antigo.chao)};grava(id,new Set(feitas.map(p=>p.id)),{fr,re,D,T,feitas})}catch(e){if(e.code!=='ERR_MODULE_NOT_FOUND')throw e;console.log('sem fichas ainda')}
