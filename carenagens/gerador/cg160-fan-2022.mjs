// Honda CG 160 Fan de 2022 a 2024. Gera ../cg160-fan-2022.js
// Medidas em mm, tiradas do cruzamento das fotos oficiais (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {plasticosFan160,restoFan160} from './plasticos-fan160.mjs';
const {pecas,poe,par,solta}=nova();
plasticosFan160({poe,par});
/* o motor da Fan é todo de alumínio claro, sem as tampas pretas da Titan */
pecas.push(...restoCG({poe:solta,sem:/^(cachimbo_vela|caixa_ar|janela_ar)$/}).map(p=>p.mat==='motor_escuro'?{...p,mat:'fundido_liso'}:p),...restoFan160(solta));
await grava('cg160-fan-2022',pecas,/^tampa_lateral_[de]$|^paralama_dianteiro$/,true);
