// A Bros 160 CBS de 2025 transparente
import {fundoBros,VIRA} from './fundobros.mjs';
import {abreMotor} from './comum.mjs';
const FORA=/^(r_fio_aba|r_avesso|r_comando|r_botoes|r_parede|r_fundo|r_interruptor_freio|r_mola_int|r_rasgo|r_poco|r_boca|r_janelas|r_visor|tampa_tanque_meio|r_cabos|r_vedador|r_mola_freio|r_bengala_mola|r_motor_(sensor|porca|tampa_lateral|limitador)|r_porca|r_sanfona)/;
export const motor=abreMotor('motor-modelo-160.js',VIRA),fundo160=()=>fundoBros('carenagens/bros160-2025.js',FORA);
