import {nova,grava} from './base.mjs';
import {fundo110} from '../../eletrica/gerador/fundo110.mjs';
const {pecas,poe}=nova(),f=fundo110();
const ID={f_carenagem_central:['carenagem','pintura'],f_paralama_diant:['paralama_dianteiro','pintura2'],f_parabrisa:['visor','preto_brilho'],f_traseira:['rabeta','preto'],f_paralama_tras:['paralama_traseiro','preto'],f_protetor_diant:['r_protetor_diant','pintura']};
for(const [id,mat,m,a] of f.pecas){if(/linha|vinco/.test(id))continue;const [i,t]=ID[id]||[id.replace('f_','r_'),mat==='couro'?'banco':mat==='branco'?'pintura':mat];poe(i,t,m,a)}
pecas.push(...f.motor.map(p=>({...p,id:p.id.replace('f_','r_')})));
await grava('pop110-2016',pecas,/^carenagem/);
