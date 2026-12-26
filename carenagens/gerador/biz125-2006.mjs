// Honda Biz 125, carenagem de 2006 a 2010. Gera ../biz125-2006.js
import {caixa} from './geo.mjs';
import {nova,grava} from './base.mjs';
import {restoBiz} from './resto-biz.mjs';
import {paralamaDentro,teclas} from './plasticos-biz.mjs';
import * as B from './plasticos-biz2006.mjs';
const {pecas,poe,par,solta}=nova();
par('tampa_lateral','lateral',B.lateral(),30);poe('rabeta','rabeta',B.rabeta(),40);par('porta_objetos','rabeta',B.porta(),40);
poe('escudo','pintura',B.bico(),30);
par('r_pisca_lente','vidro',B.pisca(),50);par('r_pisca_fundo','refletor_pisca',B.fundoPisca(),18);par('r_pisca_lampada','ambar',B.lampadaPisca(),30);par('r_pisca_borda','preto',B.bordaPisca(),50);
for(const v of ['pa','pb'])poe('protetor_'+v,'plastico_cor',B.protetor(v),30);
poe('chave','aluminio_claro',B.chaveBiz(),34);poe('furo_chave','furo',B.furoChave(),34);poe('gancho','plastico_cor',B.gancho(),40);poe('paraf_protetor','preto',B.parafProtetor(),34);
par('tampa_inferior','plastico_cor',B.tampaInferior(),30);
poe('capa_farol_es','bico',B.capaFarol(),30);poe('capa_farol_ex','bico',B.capaFarol(true),30);
poe('r_farol_lente','vidro',B.lenteFarol(),50);poe('r_farol_refletor','visor_farol',B.fundoFarol(),18);poe('r_farol_lampada','cromo',B.capaLampada(),30);poe('r_farol_borda','preto',B.bordaFarol(),50);
{const t=B.capaTras(),k=teclas(t,[998,176],true);poe('capa_tras','carbono',t,30);poe('teclas_moldura','preto',k.moldura,34);poe('teclas','preto_brilho',k.tecla,34)}
poe('teclas_seta','tecla_amarela',B.chaveSeta(),34);poe('r_manete','preto_brilho',B.manete(),44);
poe('visor_painel','visor_biz06',B.mostrador(),50);poe('visor_borda','cromado',B.bordaMostrador(),50);poe('visor_selo','preto_brilho',B.selo(),30);poe('paraf_painel','preto',B.parafPainel(),34);
poe('paralama_dianteiro','pintura2',B.paralamaD(),30);poe('paralama_dentro','fosco',paralamaDentro(),40);
poe('r_banco','banco',B.bancoBiz(),40);poe('r_alca','preto',B.alca(),50);
poe('r_lanterna_lente','lente_lanterna',B.lanterna(),40);poe('r_lanterna_fundo','lanterna_acesa',B.fundoLanterna(),14);
par('r_lanterna_pisca','vidro',B.piscaT(),50);par('r_lanterna_pisca_fundo','refletor_pisca',B.fundoPiscaT(),16);par('r_lanterna_pisca_lampada','ambar',B.lampadaT(),30);par('r_lanterna_pisca_borda','preto',B.bordaPiscaT(),50);
poe('paralama_traseiro','fosco',B.paralamaT(),30);poe('suporte_lanterna','fosco',B.suporteLanterna(),40);poe('r_refletor','vermelho_escuro',B.refletorT(),30);poe('r_placa','placa_moto',B.placaMoto());
pecas.push(solta('r_miolo_farol','preto_fosco',caixa([880,1000,0],[40,40,330],10),40),solta('r_miolo','preto_fosco',B.miolo(),40),solta('r_coluna','preto_fosco',B.coluna(),40),solta('r_fundo_rabeta','preto_fosco',B.fundoRabeta(),40),solta('r_fecho_frente','preto_fosco',B.fechoFrente(),40));
pecas.push(solta('r_fundo_janela','preto_fosco',B.fundoJanela(),40),solta('r_tubos_quadro','preto_brilho',B.tubosQuadro(),40));
const resto=restoBiz({poe:solta,sem:/^(pisca_|moldura_tecla|botao|botoes|manete|miolo$)/});
/* reservatório do freio a disco: a tampa aparece no recorte da capa */
for(const p of resto)if(/^r_reservatorio/.test(p.id)){p.mat='fosco';for(let i=0;i<p.pos.length;i+=3){p.pos[i]+=9;p.pos[i+1]+=17;p.pos[i+2]-=8}}
pecas.push(...resto);
await grava('biz125-2006',pecas,/^(tampa_lateral|escudo$)/,true);
