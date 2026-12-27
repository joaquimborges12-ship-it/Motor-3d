// Pop 100, 2007 a 2012: o primeiro corpo. O visor, o farol, o painel, o para-lama, o banco e a traseira são os da Pop 100 de 2013.
import {nova,grava} from './base.mjs';
import {lanterna100} from './lanterna-pop100.mjs';
import {paralamaPop,porCima} from './paralama-pop.mjs';
import {visor,queixo,farol,setas,paralamaTras,banco} from './plasticos-pop100.mjs';
import {lateral,tampaBanco,tubosQuadro,etiquetaQuadro,capaCorrente,inclinaTubo,furoPescoco} from './plasticos-pop100-2007.mjs';
import {painel100,fechaVao100,cabosGuidao100} from './painel-pop100.mjs';
import {suporteGuidao} from './painel-pop110.mjs';
import {restoPop} from './resto-pop.mjs';
import {pop100} from './resto-pop100.mjs';
const {pecas,poe,par}=nova();
const lat=lateral();par('lateral','pintura',lat,14);poe('r_furo_pescoco','furo',furoPescoco(lat),30);poe('visor','bico',visor(),40);painel100((id,...a)=>poe('r_'+id,...a),{mat:'bico'});poe('r_fecha_vao','preto_fosco',fechaVao100([40,108],2.2),60);{const s=suporteGuidao([891,811]);poe('r_suporte_guidao','preto',s.corpo,34);poe('r_paraf_guidao','preto_brilho',s.paraf,34)}poe('r_queixo','preto',porCima('p100',queixo()),40);farol(poe);poe('paralama_dianteiro','pintura2',paralamaPop('p100'),36);
poe('r_tampa_banco','preto',tampaBanco(),30);poe('r_tubos_quadro','preto_brilho',tubosQuadro(),50);poe('r_etiqueta_quadro','prata',etiquetaQuadro(),50);paralamaTras(poe);lanterna100(poe);setas(poe);
/* peças que mudam com o ano: _es é 2007 e 2008, _ex é 2009 em diante */
const ANO={r_capa_corrente:'_es',r_para_barro:'_ex'},porAno=(id,mat,m,a)=>poe(id+(ANO[id]||''),mat,id==='r_quadro'?inclinaTubo(m):m,a);
const r=pop100();r.troca.capa_corrente=['preto',capaCorrente(),36];r.troca.banco=['banco',banco(),44];r.troca.cabos=['borracha',cabosGuidao100(),70];r.medida.topoMiolo=[[700,560],[840,680],[1000,730]];r.medida.caboFim=[[965,720,-50],[930,745,-40]];
r.medida.matMotor=id=>id==='cilindro'?'preto_fosco':null; /* nas fotos de 2007 o cilindro é pintado de preto; em 2013 já é prateado */
pecas.push(...restoPop({poe:porAno,...r}));
await grava('pop100-2007',pecas,/^lateral|^paralama_d|^visor|^r_banco|^r_mostrador$|^r_painel_etiqueta$|^r_lanterna_(meio|ponta)/);
