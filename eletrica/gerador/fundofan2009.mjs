// A CG 125 Fan 2009 ES transparente, tirada da área Carenagens, com o motor dela, da área Motor.
import {fundoBros} from './fundobros.mjs';
import {abreMotor} from './comum.mjs';
import {leve} from './pronta.mjs';
import {Malha} from '../../carenagens/gerador/geo.mjs';
export const ARQ='carenagens/cg125-fan-2009.js',motor=abreMotor('motor-modelo-2009.js',[690,351]);
const SOME=/^r_(buzina|chapa_(abertura|beirada)|motor_|farol_(refletor|lente|lampada)|lanterna(?!_moldura)|mostrador|ponteiro|punho_e|botoes|cabos|furo|fenda|rasgo|etiqueta|refletor|espelho_[de]$|boca|borracha_tampa|fundo_tampa|suporte_painel)|^aro_tanque/;
const DENTRO=['carcaca_dir','carcaca_esq','tampa_dir','cilindro','cabecote','tampa_cabecote','carburador','cuba','tampa_carb','tampa_pinhao','isolador'];
/* solda os pontos iguais, para poder tirar peso */
export const solda=p=>{const m=new Malha(),k=new Map(),id=[];for(let i=0;i<p.pos.length;i+=3){const q=p.pos.slice(i,i+3),c=q.map(x=>x.toFixed(2)).join();if(!k.has(c))k.set(c,m.ponto(q));id.push(k.get(c))}for(let i=0;i<p.idx.length;i+=3){const f=[id[p.idx[i]],id[p.idx[i+1]],id[p.idx[i+2]]];if(f[0]!==f[1]&&f[1]!==f[2]&&f[0]!==f[2])m.t.push(f)}return m};
export const fundofan2009=()=>{const f=fundoBros(ARQ,SOME);
  for(const p of motor(Object.fromEntries(DENTRO.map(i=>[i,['f_motor_'+i,'preto']]))))f.pecas.push([p.id,'preto',leve(solda(p),.8),40]);return f};
