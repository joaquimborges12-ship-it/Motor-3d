// Monta "Freios e rodas" da CG 160 Titan. Uso: node monta-titan.mjs cg160-titan-2016   RAIOS=0 pula a luz; RAIOS=24 é o final. SO_FICHAS=1 refaz só os textos.
import {mkdirSync} from 'fs';
import {acabamento} from '../../carenagens/gerador/geo.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {le} from './le.mjs';
import {alisaPista} from './comum.mjs';
import {gravaLista} from './pastilhas-soltas.mjs';
import {junta,luz} from './montagem.mjs';
import {freiosTitan} from './titan-freios.mjs';
import {restoTitan,D,T,F,FIXA,raiosV,balanca25} from './titan-resto.mjs';
import {freiosTitan25,ZT} from './titan25-freios.mjs';
const id=process.argv[2];
const CBS={PIN:[554,372.6],amort:[[203,685,134],[92,372,122]],sff:true};
const MOTOS={
 'cg160-titan-2016':{resto:CBS},
 'cg160-titan-2022':{resto:{...CBS,am:{corCorpo:'preto'}}}};
{/* 2025 e 2026: ABS na frente, disco atrás, bengala de 33 mm com mola nos dois lados, balança e rodas novas */
  const PIN=[554,372.6],amort=[[203,685,134],[92,372,124]],fixa=[[612.6,-44],[671.6,-36]];
  MOTOS['cg160-titan-2025']={novo:true,fixa,sai:/^r_(regulador_corrente|reservatorio|suporte_pedal_freio)/,resto:{PIN,amort,fixa,rt:16.5,ZG:102,dz:10,ZR:94,zr:53,corCanela:'preto',disco2:true,caracol:true,raios:raiosV,giros:[0,5],colarD:70.4,colarF:ZT+11,balanca:balanca25(466,370,88,94,amort),
    cuboD:[[18.6,-46],[25,-46],[28,-43],[31,-26],[43,-17],[47,-12],[47,12],[42,22],[40,44],[45,53],[48,56],[48,61.4],[27,61.4],[26.4,66],[18.6,66],[18.6,48],[10,47],[10,-28],[18.6,-29]],
    cuboT:[[18.6,71],[26,71],[27,65.8],[34,65.8],[46,58],[68,57.6],[69,56],[69,51],[66,49],[48,44],[45,30],[48,16],[60,4],[76,-3],[78,-10],[74,-14],[71.6,-40],[70,-43],[66.6,-43],[65.6,-41],[65.6,-16],[63,-14],[27,-14],[24.6,-16],[24.6,-32],[23,-34],[18.6,-34],[18.6,-22],[11,-21],[11,51],[18.6,52]],
    am:{corCorpo:'preto'}}}}
const M=MOTOS[id];if(!M)throw new Error('moto? '+Object.keys(MOTOS));
const antigo=le(new URL(`../../carenagens/${id}.js`,import.meta.url));
const fr=M.novo?freiosTitan25({D,T,F,fixa:M.fixa}):freiosTitan({D,T,F,fixa:FIXA}),re=restoTitan(M.resto),novas=[...fr.pecas,...re.pecas];
const SAI=/^r_(roda_|valvula_|cubo_|disco_|miolo_disco|paraf_disco|pinca|suporte_pinca|paraf_pinca|bengala|canela|guarda_po|paraf_garfo|eixo_|refletor_garfo|mesa_|coluna|porca_coluna|suporte_manete1$|manete1$|mangueira|presilha_mangueira|balanca|mola-?1|amortecedor|haste_amort|topo_amort|paraf_amort|espelho_freio|braco_freio|coroa|corrente|motor_pinhao_saida|motor_placa_pinhao|pedal_freio)/;
const FICA=/^r_(pneu_|faixa_pneu_|capa_corrente)/;
const VIRA=/^(paralama_dianteiro|aranha|bolha|lateral_farol)|^r_(guidao|fixa_guidao|paraf_guidao|manopla|comando|botoes|suporte_manete|manete|haste-?1|espelho|chave|miolo_chave|fenda_chave|farol|painel|visor_painel|rebaixo_botao|botao_painel|placa_painel|pisca_(fundo_|lente_|lamp_)?diant|copo_pisca|paraf_paralama)/;
const fica=antigo.pecas.filter(p=>FICA.test(p.id)),resto=antigo.pecas.filter(p=>!SAI.test(p.id)&&!M.sai?.test(p.id)&&!FICA.test(p.id));
const bases=[junta('base',resto.filter(p=>!VIRA.test(p.id))),junta('base_gira',resto.filter(p=>VIRA.test(p.id)))];
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...fica];
{const g=feitas.find(p=>p.id==='r_disco_diant__gasta');if(g)alisaPista(g,D,88.6,116.5)}
{const g=feitas.find(p=>p.id==='r_disco_tras__gasta');if(g)alisaPista(g,T,75,107)}
mkdirSync(new URL(`../${id}/`,import.meta.url),{recursive:true});
if(!process.env.SO_FICHAS){const ao=await luz(feitas,bases),aoB=bases.map(B=>{const a=B.ao.map(x=>Math.max(x,120));delete B.ao;return a});
  empacota(id+'-freios',[...feitas,...bases],[...ao,...aoB],antigo.chao,/^nunca$/,/^r_disco_.*__gasta$/,new URL(`../${id}/modelo.js`,import.meta.url))}
try{const {grava,listaPastilhas}=await import(M.novo?'./fichas-titan25.mjs':'./fichas-titan.mjs');if(!process.env.SO_FICHAS)await gravaLista(id,listaPastilhas(id),antigo.chao);grava(id,new Set(feitas.map(p=>p.id)),{fr,re,D,T,feitas})}catch(e){if(e.code!=='ERR_MODULE_NOT_FOUND')throw e;console.log('sem fichas ainda')}
