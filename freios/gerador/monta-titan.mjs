// Monta "Freios e rodas" da CG 160 Titan. Uso: node monta-titan.mjs cg160-titan-2016   RAIOS=0 pula a luz; RAIOS=24 é o final. SO_FICHAS=1 refaz só os textos.
import {mkdirSync} from 'fs';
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
MOTOS['cg150-titan-2004']={...MOTOS['cg150-titan-2011'],corpo:()=>import('./corpo-titan150-2004.mjs').then(m=>m.corpo150_2004()),freios:freiosTitan2004,resto:{...MOTOS['cg150-titan-2011'].resto,rodasRaio:'so'}};
const M=MOTOS[id];if(!M)throw new Error('moto? '+Object.keys(MOTOS));
const antigo=le(new URL(`../../carenagens/${M.corpo?'cg160-titan-2016':id}.js`,import.meta.url)),corpo=await M.corpo?.();
const fr=M.novo?freiosTitan25({D,T,F,fixa:M.fixa}):(M.freios||freiosTitan)({D,T,F,fixa:FIXA,...M.freio}),re=restoTitan(M.resto),novas=[...fr.pecas,...re.pecas];
const SAI=/^r_(roda_|valvula_|cubo_|disco_|miolo_disco|paraf_disco|pinca|suporte_pinca|paraf_pinca|bengala|canela|guarda_po|paraf_garfo|eixo_|refletor_garfo|mesa_|coluna|porca_coluna|suporte_manete1$|manete1$|mangueira|presilha_mangueira|balanca|mola-?1|amortecedor|haste_amort|topo_amort|paraf_amort|espelho_freio|braco_freio|coroa|corrente|motor_pinhao_saida|motor_placa_pinhao|pedal_freio)/;
const FICA=/^r_(pneu_|faixa_pneu_|capa_corrente)/;
const VIRA=/^(paralama_dianteiro|aranha|bolha|lateral_farol)|^r_(guidao|fixa_guidao|paraf_guidao|manopla|comando|botoes|suporte_manete|manete|haste-?1|espelho|chave|miolo_chave|fenda_chave|farol|painel|visor_painel|rebaixo_botao|botao_painel|placa_painel|pisca_(fundo_|lente_|lamp_)?diant|copo_pisca|paraf_paralama)/;
const fica=antigo.pecas.filter(p=>FICA.test(p.id)),resto=antigo.pecas.filter(p=>!SAI.test(p.id)&&!M.sai?.test(p.id)&&!FICA.test(p.id));
for(const p of fica)for(const l in M.pneus||{})if(new RegExp('^r_(faixa_)?pneu_'+l).test(p.id)){p.pos=Array.from(p.pos).map((x,i)=>i%3===2?x*M.pneus[l]:x);p.nor=Array.from(p.nor)}
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...fica];
if(corpo&&!process.env.SO_FICHAS){const cp=[...corpo.fixo,...corpo.vira],q=await ocluir([...cp.map((p,i)=>({...p,id:'corpo'+i,pos:Array.from(p.pos),nor:Array.from(p.nor)})),...feitas.filter(p=>!/__/.test(p.id))],/^$/,/^corpo/);cp.forEach((p,i)=>p.ao=q.ao[i])}
const bases=corpo?[junta('base',corpo.fixo),junta('base_gira',corpo.vira)]:[junta('base',resto.filter(p=>!VIRA.test(p.id))),junta('base_gira',resto.filter(p=>VIRA.test(p.id)))];
{const g=feitas.find(p=>p.id==='r_disco_diant__gasta');if(g)alisaPista(g,D,88.6,116.5)}
{const g=feitas.find(p=>p.id==='r_disco_tras__gasta');if(g)alisaPista(g,T,75,107)}
for(const p of feitas)if(!p.idx?.length||Array.from(p.pos).some(x=>!isFinite(x)))console.log('CONFERIR peça vazia ou com ponto inválido:',p.id);
mkdirSync(new URL(`../${id}/`,import.meta.url),{recursive:true});
if(!process.env.SO_FICHAS){const ao=await luz(feitas,bases),aoB=bases.map(B=>{const a=B.ao.map(x=>Math.max(x,120));delete B.ao;return a});
  empacota(id+'-freios',[...feitas,...bases],[...ao,...aoB],antigo.chao,/^nunca$/,/^r_disco_.*__gasta$/,new URL(`../${id}/modelo.js`,import.meta.url))}
try{const {grava,listaPastilhas}=await import(M.fichas||(M.novo?'./fichas-titan25.mjs':'./fichas-titan.mjs'));if(!process.env.SO_FICHAS)await gravaLista(id,listaPastilhas(id),antigo.chao);grava(id,new Set(feitas.map(p=>p.id)),{fr,re,D,T,feitas})}catch(e){if(e.code!=='ERR_MODULE_NOT_FOUND')throw e;console.log('sem fichas ainda')}
