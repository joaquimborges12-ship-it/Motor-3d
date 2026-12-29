// Monta "Freios e rodas" da CG 160 Titan. Uso: node monta-titan.mjs cg160-titan-2016   RAIOS=0 pula a luz; RAIOS=24 é o final. SO_FICHAS=1 refaz só os textos.
import {mkdirSync} from 'fs';
import {acabamento} from '../../carenagens/gerador/geo.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {le} from './le.mjs';
import {alisaPista} from './comum.mjs';
import {gravaLista} from './pastilhas-soltas.mjs';
import {junta,luz} from './montagem.mjs';
import {freiosTitan} from './titan-freios.mjs';
import {restoTitan,D,T,F,FIXA} from './titan-resto.mjs';
const id=process.argv[2];
const CBS={PIN:[554,372.6],amort:[[203,685,134],[92,372,122]],sff:true};
const MOTOS={
 'cg160-titan-2016':{resto:CBS},
 'cg160-titan-2022':{resto:{...CBS,am:{corCorpo:'preto'}}}};
const M=MOTOS[id];if(!M)throw new Error('moto? '+Object.keys(MOTOS));
const antigo=le(new URL(`../../carenagens/${id}.js`,import.meta.url));
const fr=freiosTitan({D,T,F,fixa:FIXA}),re=restoTitan(M.resto),novas=[...fr.pecas,...re.pecas];
const SAI=/^r_(roda_|valvula_|cubo_|disco_|miolo_disco|paraf_disco|pinca|suporte_pinca|paraf_pinca|bengala|canela|guarda_po|paraf_garfo|eixo_|refletor_garfo|mesa_|coluna|porca_coluna|suporte_manete1$|manete1$|mangueira|presilha_mangueira|balanca|mola-?1|amortecedor|haste_amort|topo_amort|paraf_amort|espelho_freio|braco_freio|coroa|corrente|motor_pinhao_saida|motor_placa_pinhao|pedal_freio)/;
const FICA=/^r_(pneu_|faixa_pneu_|capa_corrente)/;
const VIRA=/^(paralama_dianteiro|aranha|bolha|lateral_farol)|^r_(guidao|fixa_guidao|paraf_guidao|manopla|comando|botoes|suporte_manete|manete|haste-?1|espelho|chave|miolo_chave|fenda_chave|farol|painel|visor_painel|rebaixo_botao|botao_painel|placa_painel|pisca_(fundo_|lente_|lamp_)?diant|copo_pisca|paraf_paralama)/;
const fica=antigo.pecas.filter(p=>FICA.test(p.id)),resto=antigo.pecas.filter(p=>!SAI.test(p.id)&&!FICA.test(p.id));
const bases=[junta('base',resto.filter(p=>!VIRA.test(p.id))),junta('base_gira',resto.filter(p=>VIRA.test(p.id)))];
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...fica];
{const g=feitas.find(p=>p.id==='r_disco_diant__gasta');if(g)alisaPista(g,D,88.6,116.5)}
mkdirSync(new URL(`../${id}/`,import.meta.url),{recursive:true});
if(!process.env.SO_FICHAS){const ao=await luz(feitas,bases),aoB=bases.map(B=>{const a=B.ao.map(x=>Math.max(x,120));delete B.ao;return a});
  empacota(id+'-freios',[...feitas,...bases],[...ao,...aoB],antigo.chao,/^nunca$/,/^r_disco_.*__gasta$/,new URL(`../${id}/modelo.js`,import.meta.url))}
try{const {grava,listaPastilhas}=await import('./fichas-titan.mjs');if(!process.env.SO_FICHAS)await gravaLista(id,listaPastilhas(id),antigo.chao);grava(id,new Set(feitas.map(p=>p.id)),{fr,re,D,T,feitas})}catch(e){if(e.code!=='ERR_MODULE_NOT_FOUND')throw e;console.log('sem fichas ainda')}
