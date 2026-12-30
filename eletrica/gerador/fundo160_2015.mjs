// A Bros 160 ESD e ESDD de 2015 a 2017 transparente, com a carenagem dela (Carenagens, bros160-2015)
import {fundoBros,VIRA} from './fundobros.mjs';
import {abreMotor} from './comum.mjs';
/* Saem as peças elétricas das Carenagens (a parte elétrica desenha todas, no lugar do manual) e o que é pequeno demais para uma moto de vidro */
const FORA=/^(r_(avesso|fundo|interruptor|suporte_painel|tampas_painel|abas_painel|bateria|caixa_bateria|cinta_bateria|rele_|fusivel|caixa_fusivel|cabo_|capa_terminal|chicote|bobina|cachimbo|regulador|modulo|buzina|sensor_inclinacao|borracha_(rele|tanque)|colar|esticador|tampa_balanca|vedador|presilha|abracadeira|suporte_pinca|motor_(sensor|porca|parafuso|tampa_lateral|suporte|acionador|medidor|tampao|vela)|valvula|haste_mestre|fole|coluna|emenda|deslizador|rolete|guia_|mola_(freio|interruptor|pedaleira|cavalete|bengala)|tampa_mestre|manete_x)|furos_|paraf_|tampa_tanque_meio|tampa_lanterna)/;
export const motor=abreMotor('motor-modelo-160.js',VIRA),fundo160_2015=()=>fundoBros('carenagens/bros160-2015.js',FORA);
