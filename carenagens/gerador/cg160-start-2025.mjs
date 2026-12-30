// Honda CG 160 Start de 2025 e 2026. Gera ../cg160-start-2025.js
// Medidas em mm, do cruzamento das fotos da Honda (fotocg.mjs). Traseira, banco, escapamento e para-lama são os da Titan de 2025; farol e painel, os da Fan. Só as carenagens e as capas do tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {naFoto} from './fotocg.mjs';
import {parafuso} from './geo.mjs';
import {restoCG} from './resto-cg.mjs';
import {painel160} from './plasticos-titan160.mjs';
import {plasticosFan160,restoFan160} from './plasticos-fan160.mjs';
import {bocal,SUPORTE,plasticosTitan2025,restoTitan2025} from './plasticos-titan160-2025.mjs';
import {frenteStart,quadroStart} from './plasticos-start160.mjs';
import {abaInternaStart,abaStart,bolhaStart25,caixaStart25,capaCentralStart,fundoTanque,capaTanqueStart,tampaStart25,rasgosTampa25} from './plasticos-start160-2025.mjs';
const {pecas,poe,par,solta}=nova(),so=(re,f)=>(id,...r)=>re.test(id)?f(id,...r):null,add=(id,...r)=>pecas.push(solta('r_'+id,...r));
plasticosTitan2025({poe:so(/^(rabeta_central|paralama_dianteiro|paralama_extensao)$/,poe),par:so(/^(rabeta|tampa_lateral_b)$/,(id,mat,m)=>par(id,mat==='textura_cg'?'lateral':mat,m,16))});
par('capa_tanque','tanque',capaTanqueStart(),14);poe('capa_central','fosco',capaCentralStart(),20);
par('aba','lateral',abaStart(),15);par('aba_interna','lateral',abaInternaStart(),20);par('tampa_lateral','lateral',tampaStart25(),16);
const sai=/^r_(farol|painel|\w+_painel|aro_visor|pisca_\w*diant|caixa|rasgo_caixa|bocal|reservatorio)/;
pecas.push(...restoTitan2025(solta,true).filter(p=>!sai.test(p.id)),...restoFan160(solta,{painel:q=>painel160(q,{bolha:bolhaStart25(),forma:'largo',centro:[1001,1020]})}).filter(p=>/^r_(farol|painel|\w+_painel|aro_visor|pisca_\w*diant)/.test(p.id)),
  ...restoCG({poe:solta,suporte:SUPORTE,sem:/^(quadro|cabos|caixa_ar|janela_ar|capa_quadro|escape|ponteira|boca_escape|escape_curva|flange_escape|junta_escape|porcas_escape|capa_sensor_o2|fio_sensor_o2|\w+_protetor|protetor_escape|paraf_paralama-?1)$/,troca:{canela1:'preto','canela-1':'preto',mola1:'mola_preta','mola-1':'mola_preta'}}));
frenteStart({poe,par,add,bolha:bolhaStart25()});bocal((id,mat,m,a)=>add(id,mat,m.move(([x,y,z])=>[x,y+12.5,z]),a)); // a capa do meio da Start é mais alta no bocal
{const g=rasgosTampa25();add('rasgo_tampa1','furo',g);add('rasgo_tampa-1','furo',g.espelhada())}
quadroStart(add);add('fundo_tanque','preto_fosco',fundoTanque(),30);
{const b=naFoto('D',1643,730,86);for(const s of [1,-1])add('paraf_capa'+s,'inox',parafuso([b[0],b[1],s*(b[2]-3)],[.35,0,s*.93],7,6))}
const cx=caixaStart25();for(const s of [1,-1]){add('caixa'+s,'lateral',s>0?cx.corpo:cx.corpo.espelhada(),40);add('rasgo_caixa'+s,'furo',s>0?cx.rasgo:cx.rasgo.espelhada())}
await grava('cg160-start-2025',pecas,/^aba_[de]$|^tampa_lateral_[de]$|^capa_tanque_[de]$|^paralama_dianteiro$/,true);
