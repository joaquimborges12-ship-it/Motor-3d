// Honda Biz 125, carenagem de 2025 e 2026. Gera ../biz125-2025.js
import {nova,grava} from './base.mjs';
import {restoBiz} from './resto-biz.mjs';
import * as B from './plasticos-biz25.mjs';
const {pecas,poe,par,solta}=nova();
par('tampa_lateral','lateral',B.lateral(),40);
poe('bico','bico',B.bico(),40);
par('painel_frente','pintura',B.painel(),40);
par('pisca_lente','vidro',B.pisca(),50);
par('pisca_fundo','cromo',B.pisca(16,-6),24);
poe('capa_farol','pintura',B.capaFarol(),40);
poe('farol_lente','vidro',B.lenteFarol(),50);
poe('farol_refletor','cromo',B.lenteFarol(28),24);
poe('capa_tras','escudo',B.capaTras(),40);
poe('visor','visor',B.vidroPainel(),50);
poe('paralama_dianteiro','pintura2',B.paralamaD(),40);
pecas.push(...restoBiz({poe:solta,sem:/^(pisca_|guidao_x)/}));
await grava('biz125-2025',pecas,/^tampa_lateral/,true);
