// Pop 100, 2013 a 2015: uma forma só, mudam a cor e o adesivo.
import {nova,grava} from './base.mjs';
import {lanterna100} from './lanterna-pop100.mjs';
import {paralamaPop,porCima} from './paralama-pop.mjs';
import {lateral13,furos13} from './lateral-pop100-2013.mjs';
import {visor100,farol100} from './frente-pop100.mjs';
import {queixo,setas,paralamaTras,banco} from './plasticos-pop100.mjs';
import {painel100,fechaVao100,cabosGuidao100} from './painel-pop100.mjs';
import {suporteGuidao} from './painel-pop110.mjs';
import {restoPop} from './resto-pop.mjs';
import {pop100} from './resto-pop100.mjs';
const {pecas,poe,par}=nova();
const lat=lateral13();par('lateral','pintura',lat,11);poe('r_furo_pescoco','furo',furos13(lat),30);poe('visor','fume',visor100(),24);painel100((id,...a)=>poe('r_'+id,...a));poe('r_fecha_vao','preto_fosco',fechaVao100(),60);{const s=suporteGuidao([891,811]);poe('r_suporte_guidao','preto',s.corpo,34);poe('r_paraf_guidao','preto_brilho',s.paraf,34)}poe('r_queixo','preto',porCima('p100',queixo()),40);farol100(poe);poe('paralama_dianteiro','pintura2',paralamaPop('p100'),36);
paralamaTras(poe);lanterna100(poe);setas(poe);
const r=pop100();r.troca.banco=['banco',banco(),44];r.troca.cabos=['borracha',cabosGuidao100(),70];r.medida.topoMiolo=[[700,560],[840,680],[1000,730]];r.medida.caboFim=[[965,720,-50],[930,745,-40]];
pecas.push(...restoPop({poe,...r}));
await grava('pop100-2013',pecas,/^lateral|^paralama_d|^visor|^r_banco|^r_mostrador$|^r_painel_etiqueta$|^r_lanterna_(meio|ponta)/);
