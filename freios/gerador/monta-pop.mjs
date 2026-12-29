// Monta "Freios e rodas" das Pop. Uso: node monta-pop.mjs pop100-2007   RAIOS=0 pula a luz (rápido); RAIOS=24 é o final. SO_FICHAS=1 refaz só os textos.
import {mkdirSync} from 'fs';
import {acabamento,tubo,placa,contorno} from '../../carenagens/gerador/geo.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {J} from './comum.mjs';
import {le} from './le.mjs';
import {junta,luz} from './montagem.mjs';
import {freiosPop} from './freios-pop.mjs';
import {restoPop} from './resto-pop.mjs';
import {grava as gravaFichas} from './fichas-pop.mjs';
const id=process.argv[2],D=[1234,278,0],T=[0,259,0];
const CABO=[[1140,206,-52],[1092,246,-70],[1034,320,-80],[1012,430,-78],[1012,560,-74],[1008,680,-62],[975,725,-48],[930,765,-30],[893,820,10],[872,880,75],[862,935,135],[853,972,178]];
/* o pedal, com a sapata de ferro ranhurada; dx e dy levam para o lugar dele em cada moto */
const pedal=(dx=0,dy=0)=>{const p=(x,y,...r)=>[x+dx,y+dy,...r];return {pivo:p(566,150),ponta:z=>[tubo([p(566,150,z+22),p(584,140,z+48),p(604,134,z+70),p(630,142,z+88),p(642,176,z+100),p(650,212,z+102),p(652,232,z+102)],q=>q<.3?9:10,{lados:18,passo:5}),placa(contorno([p(628,232),p(694,238),p(692,247),p(628,242)],3),z+84,z+122,{ch:2}),...Array.from({length:5},(_,i)=>placa([p(634+i*12,241.4+i*.9,1),p(638+i*12,241.7+i*.9,1),p(638+i*12,245+i*.9,1),p(634+i*12,244.7+i*.9,1)],z+88,z+118,{ch:.6}))]}};
const POP100={maos:{pivo:[841.4,1002,213],entra:[848,992,205]},vareta:[556,220,52],cabo:CABO,pedal:pedal(),resto:{CZ:-74.5,DC:35,DP:14,ELOS:106,PIN:[515.6,281.8],pivo:[433,298],amort:[[108,612,118],[14,296,106]]}};
const MOTOS={
 'pop100-2007':POP100,
 'pop100-2013':{...POP100,resto:{...POP100.resto,corMola:'mola_preta',corCorpo:'canela_pop',capa:'para_barro'}},
 'pop110-2016':{maos:{pivo:[858.4,990,217],entra:[865,980,209]},vareta:[527,251,52],pedal:pedal(-29,31),fendas:true,cabo:CABO.map(([x,y,z],i)=>i<8?[x,y,z]:[x+17*(i-7)/4,y-12*(i-7)/4,z+(i-7)]),
   resto:{CZ:-74.5,DC:34,DP:14,ELOS:104,PIN:[506,282.8],pivo:[448,285],amort:[[103,617,130],[8,298,108]],corMola:'mola_preta',corCorpo:'canela_pop',capa:'capa_corrente para_barro',tuboDir:130,anel:null}}
};
const M=MOTOS[id];if(!M)throw new Error('moto? '+Object.keys(MOTOS));
const antigo=le(new URL(`../../carenagens/${id}.js`,import.meta.url));antigo.pecas=antigo.pecas.filter(p=>!/_v25$/.test(p.id));/* só um ano na moto branca */
const fr=freiosPop({D,T,...M});
const re=restoPop({D,T,...M.resto}),novas=[...fr.pecas,...re.pecas];
/* Peças das Carenagens que foram refeitas aqui: saem da moto branca */
const SAI=/^r_(cubo_|furos_cubo|espelho_diant|braco_freio|guia_cabo|cabos_freio|espelho_freio|sanfona_freio|paraf_sanfona|pedal_freio|aro_|raios_|niples_|valvula_|bengala_|canela_|guarda_po_|paraf_eixo_|trava_canela|mesa$|coluna$|eixo_diant|eixo_tras|balanca$|mola_[de]$|amortecedor_|corpo_amort|topo_amort|paraf_amort|coroa$|corrente$|capa_corrente|motor_pinhao_saida|motor_placa_pinhao)/;
/* As que não mudam, mas são destacadas na tela, continuam com a malha das Carenagens */
const FICA=/^r_(manete_d|suporte_manete_d|pneu_diant|pneu_tras|para_barro(_ex)?)$/;
const VIRA=/^(visor|farol|paralama_dianteiro|bico)|^r_(guidao|manopla|comando|botoes|suporte_manete|manete|espelho_[de]_|vidro_|paraf_paralama|painel|mostrador|ponteiro|chave|suporte_guidao|paraf_guidao|pisca_f|queixo)/;
const fica=antigo.pecas.filter(p=>FICA.test(p.id)||id==='pop110-2016'&&p.id==='r_capa_corrente'),resto=antigo.pecas.filter(p=>!SAI.test(p.id)&&!FICA.test(p.id));
const bases=[junta('base',resto.filter(p=>!VIRA.test(p.id))),junta('base_gira',resto.filter(p=>VIRA.test(p.id)))];
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...fica];
for(const p of feitas)if(!p.idx?.length||Array.from(p.pos).some(x=>!isFinite(x)))console.log('CONFERIR peça vazia ou com ponto inválido:',p.id);
mkdirSync(new URL(`../${id}/`,import.meta.url),{recursive:true});
if(!process.env.SO_FICHAS){const ao=await luz(feitas,bases),aoB=bases.map(B=>{const a=B.ao.map(x=>Math.max(x,120));delete B.ao;return a});
  empacota(id+'-freios',[...feitas,...bases],[...ao,...aoB],antigo.chao,/^nunca$/,/^nunca$/,new URL(`../${id}/modelo.js`,import.meta.url))}
gravaFichas(id,new Set(feitas.map(p=>p.id)),{fr,re,D,T,feitas});
