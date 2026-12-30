// A Bros 150 ESD injetada (2009 e 2010) transparente
import {fundoBros} from './fundobros.mjs';
import {abreMotor} from './comum.mjs';
const VIRA=[718,430]; // centro do virabrequim nas Bros 150 das Carenagens
export const motor=abreMotor('motor-modelo.js',VIRA),fundo150=()=>fundoBros('carenagens/bros150-2009.js');
