// Honda CG 160 Titan de 2022 a 2024. Gera ../cg160-titan-2022.js
// Medidas em mm, tiradas do cruzamento das fotos oficiais (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {plasticosTitan160,restoTitan160} from './plasticos-titan160.mjs';
const {pecas,poe,par,solta}=nova();
plasticosTitan160({poe,par});
pecas.push(...restoCG({poe:solta}),...restoTitan160(solta));
await grava('cg160-titan-2022',pecas,/^aba_[de]$|^tampa_lateral_[de]$/,true); // true: normais em 16 bits, para o brilho não sair serrilhado nas chapas lisas
