// A Biz 125 ES transparente atrás da parte elétrica, tirada da moto de 2006 a 2010 que já está na área Carenagens. É só cenário.
import {grade,mix,curva,cil} from '../../carenagens/gerador/geo.mjs';
import {J,TAU,abreMotor} from './comum.mjs';
import {fundoBros} from './fundobros.mjs';
/* Centro do virabrequim na moto das Carenagens */
export const VIRA=[615,266],motor=abreMotor('motor-modelo-125.js',VIRA);
/* O que não faz falta numa moto transparente, a versão com disco e roda de liga, e o que a parte elétrica desenha no lugar */
const FORA=/(_ex$|^chave|^furo_chave|^gancho|^paraf|^visor_selo|^suporte_lanterna|^r_(farol|pisca|lanterna|refletor|placa|paraf|niples|valvula|raios_dentro|faixa_pneu|miolo|fecho_frente|fundo_janela|fundo_rabeta|dobra|cabos|mola_cavalete|borracha|boca_escape|haste_amort|espelho1|espelho-1|motor_(paraf|motor_partida|sensor|vela|cachimbo|cabo_vela|porca|tampao|bujao|injetor|unidade|placa|pinhao|eixo_sec|eixo_pedal|suporte|tampa_valvula)))/;
export function fundo125(){
  const f=fundoBros('carenagens/biz125-2006.js',/^$/,/^(tampa_|rabeta|porta_objetos|escudo|protetor|capa_|visor_painel|paralama|r_banco|r_alca|r_paralama)/,FORA);
  /* tanque debaixo do banco, que a moto das Carenagens não tem: lugar e tamanho a olho, pela p. 6-9 do manual */
  const top=curva([[-90,706],[-40,712],[60,694],[150,684],[185,664]]),bx=curva([[-90,650],[-20,606],[60,600],[140,606],[185,640]]),w=x=>72*Math.min(1,Math.sqrt(Math.min(x+93,188-x)/30)),p=k=>Math.sign(k)*Math.abs(k)**.45;
  f.pecas.push(['f_tanque','preto',J(grade((s,t)=>{const x=mix(-92,186,s),a=t*TAU;return [x,mix(bx(x),top(x),.5+.5*p(Math.sin(a))),w(x)*p(Math.cos(a))]},24,24,{tampa:true}),cil([-20,706,0],[-22,730,0],30,28)),46]);
  return f;
}
