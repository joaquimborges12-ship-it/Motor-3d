// Honda CG 160 Start de 2022 a 2024. Gera ../cg160-start-2022.js
// Medidas em mm, tiradas do cruzamento das fotos da Honda (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {allen} from './geo.mjs';
import {painel160} from './plasticos-titan160.mjs';
import {bolhaFan,plasticosFan160,restoFan160} from './plasticos-fan160.mjs';
import {tanqueStart,tampaStart,caixaStart,freiosTambor,quadroStart,frenteStart} from './plasticos-start160.mjs';
const {pecas,poe,par,solta}=nova();
/* frente, para-lama e rabeta têm a mesma forma da Fan de 2022, todos pretos */
const doFan=f=>(id,...r)=>/^(bolha|lateral_farol|aranha|tanque|aro_tanque|tampa_tanque|aba|aba_interna|tampa_lateral|paraf_lateral)$/.test(id)?null:f(id,...r);
plasticosFan160({poe:doFan(poe),par:doFan(par)});
const tq=tanqueStart();poe('tanque','tanque',tq.corpo,60);poe('aro_tanque','metal',tq.tampa.aro,34);poe('tampa_tanque','grafite',tq.tampa.tampa,34);
const tp=tampaStart();par('tampa_lateral','lateral',tp.face,30);par('tampa_tras','preto',tp.tras,34);par('tampa_sulco','furo',tp.sulco);par('paraf_lateral','inox',allen([453,440,168],[0,0,1],7));
pecas.push(...restoCG({poe:solta,sem:/^(quadro|cabos|capa_quadro|cachimbo_vela|caixa_ar|janela_ar|roda_.*|cubo_.*|valvula_.*|disco_diant|miolo_disco|paraf_disco|pinca|suporte_pinca|paraf_pinca|mangueira|presilha_mangueira|espelho_freio|braco_freio)$/,troca:{protetor_escape:'preto',bengala1:'cromo','bengala-1':'cromo'}}).map(p=>p.mat==='motor_escuro'?{...p,mat:'fundido_liso'}:p.mat==='faixa_cg_tras'?{...p,mat:'faixa_start_tras'}:p),
  ...restoFan160(solta,{banco:.12,painel:q=>painel160(q,{bolha:bolhaFan(),forma:'duas'})}).filter(p=>!/caixa_ar|janela_ar/.test(p.id)));
const add=(id,...r)=>pecas.push(solta('r_'+id,...r));add('aviso_tanque','placa',tq.aviso.papel,30);add('aviso_linhas','preto',tq.aviso.linhas,30);frenteStart({poe,par,add});freiosTambor(add);const cx=caixaStart();quadroStart(add);add('caixa_ar','preto',cx.corpo,8);add('letras_caixa','furo',cx.letras);
await grava('cg160-start-2022',pecas,/^tampa_lateral_[de]$|^paralama_dianteiro$/,true);
