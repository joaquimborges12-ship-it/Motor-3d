// Honda CG 160 Start de 2025 e 2026. Gera ../cg160-start-2025.js
// Medidas em mm, do cruzamento das fotos da Honda (fotocg.mjs). Traseira, banco, escapamento e para-lama são os da Titan de 2025; farol e painel, os da Fan. Só as carenagens e as capas do tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {plasticosFan160,restoFan160} from './plasticos-fan160.mjs';
import {SUPORTE,plasticosTitan2025,restoTitan2025} from './plasticos-titan160-2025.mjs';
import {frenteStart,quadroStart} from './plasticos-start160.mjs';
import {abaInternaStart,abaStart,capaCentralStart,capaTanqueStart,tampaStart25} from './plasticos-start160-2025.mjs';
const {pecas,poe,par,solta}=nova(),so=(re,f)=>(id,...r)=>re.test(id)?f(id,...r):null,add=(id,...r)=>pecas.push(solta('r_'+id,...r));
plasticosTitan2025({poe:so(/^(rabeta_central|paralama_dianteiro|paralama_extensao)$/,poe),par:so(/^(rabeta|tampa_lateral_b)$/,par)});
par('capa_tanque','tanque',capaTanqueStart(),34);poe('capa_central','fosco',capaCentralStart(),40);
par('aba','textura_cg',abaStart(),30);par('aba_interna','fosco',abaInternaStart(),30);par('tampa_lateral','lateral',tampaStart25(),28);
const daFrente=/^r_(farol|foco|lente_farol|cristal_farol|painel|mostrador|visor|pisca)/;
pecas.push(...restoTitan2025(solta,true).filter(p=>!daFrente.test(p.id)),...restoFan160(solta).filter(p=>/^r_(farol|painel|pisca|foco|lente_farol|mostrador|visor)/.test(p.id)&&!/_tras/.test(p.id)),
  ...restoCG({poe:solta,suporte:SUPORTE,sem:/^(quadro|cabos|caixa_ar|janela_ar|capa_quadro|escape|ponteira|boca_escape|escape_curva|flange_escape|\w+_protetor|protetor_escape|paraf_paralama-?1)$/,troca:{canela1:'preto','canela-1':'preto'}}));
frenteStart({poe,par,add});quadroStart(add);
await grava('cg160-start-2025',pecas,/^aba_[de]$|^tampa_lateral_[de]$|^capa_tanque_[de]$|^paralama_dianteiro$/,true);
