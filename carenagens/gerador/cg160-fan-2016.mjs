// Honda CG 160 Fan de 2016 a 2021. Gera ../cg160-fan-2016.js
// Medidas em mm, tiradas do cruzamento das fotos da Honda (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {EIXO_D,EIXO_T,restoCG} from './resto-cg.mjs';
import {painelCom,restoFan160} from './plasticos-fan160.mjs';
import {quadroStart} from './plasticos-start160.mjs';
import {FURO,vidro16,bolha16,caixa16,plasticosFan16,roda16} from './plasticos-fan160-2016.mjs';
const {pecas,poe,par,solta}=nova();
plasticosFan16({poe,par});
/* o mostrador troca em 2018: estreito sem conta-giros antes, janela grande depois */
const painel=q=>{for(const [forma,anos] of [['duas','_a1617'],['quinas','_a1821']])painelCom((id,...r)=>q(id+anos,...r),{bolha:bolha16(),forma})};
/* A mesma moto com duas montagens: _a1618 aparece nas cores de 2016 a 2018 e _a1921 nas de 2019 a 2021; caixa, moldura e painel trocam em 2018 (campo ano da cor em modelos.js) */
const de2019=p=>/^r_roda_/.test(p.id)?{...p,id:p.id+'_a1921'}:/^r_(caixa_ar|janela_ar|janela_ar_parede)/.test(p.id)?{...p,id:p.id+'_a1821',...(p.id==='r_caixa_ar'?{mat:'preto'}:{})}:p;
/* a caixa daqui é mais estreita que a da Fan de 2022: termina antes das aletas do cilindro */
const estreita=(id,mat,m,a)=>solta(id,mat,/^r_(caixa_ar|janela_ar)/.test(id)?m.move(([x,y,z])=>[x>592?592+(x-592)*.62:x,y,z]):m,a);
pecas.push(...[...restoCG({poe:solta,sem:/^(quadro|cabos|capa_quadro|cachimbo_vela|caixa_ar|janela_ar)$/}).map(p=>p.mat==='motor_escuro'?{...p,mat:'fundido_liso'}:p),...restoFan160(estreita,{vidro:vidro16,furo:FURO,sobeBanco:7,banco:.16,painel})].map(de2019));
const add=(id,...r)=>pecas.push(solta('r_'+id,...r));quadroStart(add);roda16(add,'diant',EIXO_D,27,32.2);roda16(add,'tras',EIXO_T,34,32.5);add('caixa_ar_a1617','preto_fosco',caixa16(),16);
await grava('cg160-fan-2016',pecas,/^tampa_lateral_[de]$|^aba_[de]$|^paralama_dianteiro$/,true);
