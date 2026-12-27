// As Bros transparentes atrás da parte elétrica, tiradas das motos que já estão na área Carenagens. É só cenário.
import {abreMoto,leve,quinas,tracos} from './pronta.mjs';
export const VIRA=[735,408]; // centro do virabrequim nas motos das Carenagens
/* Peças que não fazem falta numa moto transparente ou que a parte elétrica desenha no lugar */
const FORA=/^(forro_|r_faixa|r_niples|r_valvula|r_raios_dentro|coxim_|luz_placa|refletor|placa$|farol_|paraf_|lanterna_|r_pisca|r_espelho-?1$|r_visor|r_aro_painel|r_fundo_aba|r_miolo|r_paraf|r_rolamento|r_retentor|r_bucha|r_espacador|r_camara|r_fita|r_rebites|r_sangrador|r_pinos|r_pastilha|r_mola_bengala|r_mola_v|r_mola_p|r_mola_c|r_interruptor|r_pivo|r_capa_m|r_chave|r_motor_(isolador|motor_partida|tampa_esq|vela|paraf|sensor|bujao|tampao|eixo|pinhao|placa|braco)|r_cachimbo|r_pino|r_placa|r_olhal|r_borracha_c|r_junta|r_porca|r_vedante|r_coxim|r_trava|r_ponteira|r_escape_solda|r_regulagem|r_corpo_injecao|r_cabo_|r_painel|r_flexivel_ponta|r_eixo_c|r_mostrador|r_ponteiro|painel|visor_|nicho_|fundo_painel|r_motor_(tb_|bi_|junta|coxim|rotor|retentor|pressao|arruela|bracadeira|oring|prisioneiro|interruptor|carburador|cuba|pistonete|anel_tampa|tampa_carb|tampa_ar|afogador|alavanca))/;
const PLASTICO=/^(banco|tampa_|rabeta|alca_|paralama|tanque|aba_|bico|tras_farol|r_protetor_e|r_guarda|r_banco$)/;
/* mais: outras peças para tirar, só desta moto */
export function fundoBros(arquivo,mais=/^$/,plastico=PLASTICO,fora=FORA){
  const out=[],t1=tracos(1.3,8,70),t2=tracos(1,9,90),lista=abreMoto(arquivo).filter(p=>!fora.test(p.id)&&!mais.test(p.id)),usado={};
  const nome=id=>{const n='f_'+id.replace(/^r_/,'').replace(/-1$/,'_e').replace(/1$/,'_d');usado[n]=(usado[n]||0)+1;return usado[n]>1?n+'_'+usado[n]:n};
  const forte=[],fraco=[];
  for(const p of lista){const pl=plastico.test(p.id),roda=/pneu/.test(p.id),e=pl?.35:roda?1.2:/motor|manopla|corrente|quadro/.test(p.id)?.8:.5,m=leve(p.m,e);if(!m.t.length)continue;
    out.push([nome(p.id),/pneu/.test(p.id)?'pneu':'preto',m,pl?30:40]);
    if(pl&&!/tampa_tanque/.test(p.id)){const q=leve(p.m,.25);forte.push(...quinas(q,48,70));fraco.push(...quinas(q,24,110,48))}}
  const f=t1(forte);if(f)out.push(['f_linha_plasticos','preto',f,60]);const g=t2(fraco);if(g)out.push(['f_vinco_plasticos','preto',g,60]);
  return {pecas:out,motor:[]};
}
