// Honda CG 160 Start de 2016 a 2021. Gera ../cg160-start-2016.js
// Medidas em mm, tiradas do cruzamento das fotos da Honda (fotocg.mjs). Só as carenagens e o tanque se tocam na tela.
import {nova,grava} from './base.mjs';
import {restoCG} from './resto-cg.mjs';
import {Malha,allen,placa} from './geo.mjs';
import {painel160} from './plasticos-titan160.mjs';
import {plasticosFan160,restoFan160} from './plasticos-fan160.mjs';
import {FURO,aranha16,bolha16,fundoFarol16,lateralFarol16} from './plasticos-fan160-2016.mjs';
import {tanqueStart,tampaStart,caixaStart,freiosTambor,quadroStart} from './plasticos-start160.mjs';
const J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
/* pisca de lente laranja na foto de 2016 e transparente na de 2018 em diante */
const piscas=p=>/^r_pisca_lente/.test(p.id)?[{...p,id:p.id+'_a1617',mat:'lente_ambar'},{...p,id:p.id+'_a1821'}]:[p];
const {pecas,poe,par,solta}=nova();
/* tanque da Start de 2022, frente da Fan de 2016, rodas raiadas com tambor; só a rabeta muda de cor com o ano */
const doFan=f=>(id,...r)=>/^(bolha|lateral_farol|aranha|tanque|aro_tanque|tampa_tanque|aba|aba_interna|tampa_lateral|paraf_lateral)$/.test(id)?null:f(id,...r);
plasticosFan160({poe:doFan(poe),par:doFan(par)});
const tq=tanqueStart();poe('tanque','tanque',tq.corpo,60);poe('aro_tanque','metal',tq.tampa.aro,34);poe('tampa_tanque','grafite',tq.tampa.tampa,34);
const tp=tampaStart();par('tampa_lateral','lateral',tp.face,30);par('tampa_tras','preto',tp.tras,34);par('tampa_sulco','furo',tp.sulco);par('paraf_lateral','inox',allen([453,440,168],[0,0,1],7));
pecas.push(...restoCG({poe:solta,sem:/^(quadro|cabos|capa_quadro|cachimbo_vela|caixa_ar|janela_ar|roda_.*|cubo_.*|valvula_.*|disco_diant|miolo_disco|paraf_disco|pinca|suporte_pinca|paraf_pinca|mangueira|presilha_mangueira|espelho_freio|braco_freio)$/,troca:{protetor_escape:'preto',bengala1:'cromo','bengala-1':'cromo'}}).map(p=>p.mat==='motor_escuro'?{...p,mat:'fundido_liso'}:p.mat==='faixa_cg_tras'?{...p,mat:'faixa_start_tras'}:p),
  ...restoFan160(solta,{banco:.12,vidro:m=>m,furo:FURO,sobeBanco:7,painel:q=>painel160(q,{bolha:bolha16(),forma:'duas'})}).filter(p=>!/caixa_ar|janela_ar/.test(p.id)).flatMap(piscas));
const add=(id,...r)=>pecas.push(solta('r_'+id,...r));add('aviso_tanque','placa',tq.aviso.papel,30);add('aviso_linhas','preto',tq.aviso.linhas,30);poe('bolha','fosco',J(bolha16(),fundoFarol16()),22);poe('aranha','fosco',aranha16(),36);par('lateral_farol','bico',lateralFarol16(),38);freiosTambor(add);quadroStart(add);const cx=caixaStart();add('caixa_ar','preto',cx.corpo,8);add('letras_caixa','furo',cx.letras);
/* fundo preto entre o banco, o tanque e a tampa lateral */
for(const s of [1,-1])add('fundo_tampa'+s,'preto_fosco',placa([[250,664],[330,664],[440,640],[480,652],[470,700],[440,735],[400,742],[330,742],[262,746],[205,752],[205,706],[238,690]],s*108-2,s*108+2,{ch:1}),30);
await grava('cg160-start-2016',pecas,/^tampa_lateral_[de]$|^paralama_dianteiro$/,true);
