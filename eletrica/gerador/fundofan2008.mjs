// A CG 125 Fan 2008 transparente, tirada da área Carenagens. O motor é silhueta estimada até o 3D do motor de vareta dela ficar pronto.
import {fundoBros} from './fundobros.mjs';
export const ARQ='carenagens/cg125-fan-2008.js',SOME=/^r_(farol_(refletor|lente|lampada)|lanterna|mostrador|ponteiro|punho_e|botoes|cabos|furo|fenda|rasgo|etiqueta|refletor|espelho_[de]$|boca|borracha_tampa|fundo_tampa|suporte_painel|motor_acionador|motor_suporte)|^aro_tanque/;
export const fundofan2008=()=>fundoBros(ARQ,SOME);
