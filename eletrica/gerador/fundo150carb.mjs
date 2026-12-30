// A Bros 150 ESD com carburador (2003 a 2005) transparente. O motor dela é outro e não temos o 3D: a silhueta é a da 150 da área Motor, com o carburador dela.
import {fundoBros} from './fundobros.mjs';
import {abreMotor} from './comum.mjs';
const VIRA=[718,430]; // centro do virabrequim nas Bros 150 das Carenagens
export const motor=abreMotor('motor-modelo.js',VIRA),fundo150carb=()=>({...fundoBros('carenagens/bros150-2003.js'),motor:motor({carburador:['f_carburador','preto'],cuba:['f_carburador_cuba','preto'],tampa_carb:['f_carburador_tampa','preto']})});
