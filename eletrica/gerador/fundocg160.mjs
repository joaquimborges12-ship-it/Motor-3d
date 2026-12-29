// As CG 160 de 2016 a 2021 transparentes, tiradas da área Carenagens, com o motor da 160, da área Motor.
import {fundoBros} from './fundobros.mjs';
import {abreMotor} from './comum.mjs';
export const motor=abreMotor('motor-modelo-160.js',[659,370]);
const SOME=/^(aranha|aba_interna|r_(farol|painel|copo_pisca|botoes|comando|cabos|mangueira|presilha|visor|rebaixo|botao|bocal|furo|rasgo|fundo|boca|gancho|janela|moldura|lanterna|refletor|base_pedaleira|chapa_garupa|arame|batente|mola_cavalete|fixa_guidao|miolo_disco|guarda_po|flange|suporte_placa_f|cachimbo|motor_(sensor|porca|parafuso|tampa_lateral|suporte|acionador|medidor|tampao))|tampa_tanque)/;
const PLASTICO=/^(tampa_lateral|rabeta|paralama|tanque|aba_|bolha|lateral_farol|r_protetor_e|r_banco$|r_alca|r_suporte_placa)/;
export const fundocg160=arq=>fundoBros(`carenagens/${arq}.js`,SOME,PLASTICO);
