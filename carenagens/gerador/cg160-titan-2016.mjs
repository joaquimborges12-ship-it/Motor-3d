// Honda CG 160 Titan de 2016 a 2021. Gera ../cg160-titan-2016.js
// Medidas em mm, tiradas do cruzamento das fotos oficiais de 2016 e de 2019 (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {plasticosTitan2016,restoTitan2016} from './plasticos-titan160-2016.mjs';
const {pecas,poe,par,solta}=nova();
plasticosTitan2016({poe,par});
pecas.push(...restoCG({poe:solta,sem:/^(caixa_ar|janela_ar|capa_quadro)$/}),...restoTitan2016(solta));
await grava('cg160-titan-2016',pecas,/^aba_[de]$|^tampa_lateral_[de]$|^rabeta_[de]$|^tanque$|^paralama_dianteiro$/,true); // true: normais em 16 bits, para o brilho não sair serrilhado nas chapas lisas
