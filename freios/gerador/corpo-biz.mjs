// Moto branca das Biz 125: o corpo é o da área Carenagens. Sai o que foi refeito aqui (freios, relação, suspensão, rodas) e a versão que não é a do quadro.
// O 2006 a 2017 tem duas versões no mesmo arquivo: _es (tambor na frente, raios) e _ex (disco, liga). No 2018, _es e _ex são os dois desenhos de roda.
export const SAI=/^r_(cubo_|disco_|miolo_disco|paraf_disco|pinca|suporte_pinca|mangueira(_ex)?$|espelho_freio|braco_freio|pedal_freio|aro_|raios_|niples_|valvula_|roda_|bengala|canela|guarda_po|paraf_garfo|mesa_baixo|coluna$|eixo_diant|eixo_tras|balanca$|mola-?1$|amortecedor|haste_amort|topo_amort|paraf_amort|coroa$|corrente$|capa_corrente|guarda_corrente|motor_pinhao_saida|motor_placa_pinhao|motor_eixo_secundario|faixa_pneu)/;
/* continuam com a malha das Carenagens e são destacadas na tela */
export const FICA=/^r_(pneu_diant|pneu_tras|manete1?)$/;
/* vira com o guidão: capa do farol, painel, espelhos e o para-lama com a parte de dentro */
export const VIRA=/^(capa_farol|capa_tras|farol|teclas|visor|aro_visor|aro_janelas|janelas_painel|seta_painel|reservatorio|freio_dentro|paraf_freio|espelho_|selo_painel|molduras_guidao|teclas_guidao|furos_capa|parafusos_capa|botoes_painel|etiqueta_freio|relevo_v|paralama_dianteiro|paralama_dentro|selo_combi|paraf_painel_guidao)|^r_(farol|manete|manopla|guidao|comando|botoes|haste-?1|espelho|reservatorio|miolo_farol|punho|abracadeira|interruptor|eixo_manete|mangueiras|porca_mangueira|moldura_tecla|cabos|suporte_manete)/;
export function filtra(id,pecas){const ks=/-(ks|es)$/.test(id),ano=+id.slice(7,11),fora=ano===2018?/^nunca$/:ks?/_ex$/:/_es$/,r=pecas.filter(p=>!SAI.test(p.id)&&!FICA.test(p.id)&&!fora.test(p.id));
  return {base:r.filter(p=>!VIRA.test(p.id)),gira:r.filter(p=>VIRA.test(p.id))}}
