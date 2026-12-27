// A Pop 110i transparente atrás da parte elétrica, tirada da moto que já está na área Carenagens. É só cenário.
import {fundoBros} from './fundobros.mjs';
/* O que não faz falta numa moto transparente, o motor de 2025 e o que a parte elétrica desenha no lugar */
const FORA=/(_v25$|^farol_|^r_(lanterna_l|pisca|placa|refletor|painel|mostrador|ponteiro|chave|comando|botoes|fecha_vao|fiacao|cabos|buzina|chapa_buzina|tira_visor|paraf|niples|valvula|raios_dentro|furos_cubo|bracadeira|fundo_frente|trava|miolo_trava|fenda|gancho|pino_mola|motor_(paraf|arruela|vela|cachimbo|cabo_vela|gerador|pino|retentor|sensor|injetor|junta|bujao|tampao|mola|protetor|abracadeira|medidor|suporte_cabo|placa|pinhao)))/;
export const fundo110=()=>fundoBros('carenagens/pop110-2016.js',/^$/,/^(lateral|visor|queixo|paralama|rabeta|r_banco$|r_alca|r_tanque|r_fundo_banco|r_para_barro)/,FORA);
