// A Bros 150 ESD injetada (2009 e 2010) transparente
import {fundoBros,VIRA} from './fundobros.mjs';
import {abreMotor} from './comum.mjs';
export const motor=abreMotor('motor-modelo.js',VIRA),fundo150=()=>fundoBros('carenagens/bros150-2009.js');
