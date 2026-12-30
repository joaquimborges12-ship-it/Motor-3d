// Monta o arquivo da área "Freios e rodas" da Bros 160: as peças em detalhe e o resto da moto numa malha só (base).
// Uso: node monta.mjs bros160 (com CBS, 2018 em diante) ou bros160-2015-semcbs (disco nas duas rodas, sem CBS) ou bros160-2015-esd (disco na frente e tambor atrás).   RAIOS=0 pula a luz (rápido); RAIOS=48 é o final.
// Precisa de `npm install` nesta pasta e em ../../carenagens/gerador.
import {fatia} from './pneu-fatia.mjs';
import {parafuso,acabamento,caixa,chapa,contorno,circulo,soma} from '../../carenagens/gerador/geo.mjs';
import {ocluir} from '../../carenagens/gerador/sombra.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {frente160} from '../../carenagens/gerador/frente160.mjs';
import {tras160} from '../../carenagens/gerador/tras160.mjs';
import {laterais160} from '../../carenagens/gerador/laterais160.mjs';
import {mkdirSync,writeFileSync} from 'fs';
import {MeshoptSimplifier} from 'meshoptimizer';
import {J,TAU,roda,CD,CT,alisaPista} from './comum.mjs';
import {le} from './le.mjs';
import {freioDianteiro} from './freio-dianteiro.mjs';
import {freiosDisco} from './freios-bros150.mjs';
import {gravaSemCbs,gravaEsd,LISTA_SEM} from './fichas-semcbs160.mjs';
import {relacao} from './relacao.mjs';
import {encaixa,estreita} from './encaixe160.mjs';
import {freioTraseiro,PINO_HASTE} from './freio-traseiro.mjs';
import {gravaPastilhas,gravaLista} from './pastilhas-soltas.mjs';
import {suspensao} from './suspensao.mjs';
import {cortes,face,dens,ANG} from './corte.mjs';
import {traseira150,CUBO} from './traseira-bros150.mjs';
import {direcao} from './direcao.mjs';
import {mesas160} from './mesas.mjs';
import {F,cima,fn,LD} from './comum.mjs';
import {rolamento} from './rolamentos.mjs';
import {grava as gravaFichas} from './fichas.mjs';
const ID=process.argv[2],ESD=ID==='bros160-2015-esd',SEM=ESD||ID==='bros160-2015-semcbs';if(!SEM&&ID!=='bros160')throw new Error('moto? '+ID);
const antigo=le(new URL('../../carenagens/bros160-2015.js',import.meta.url));
/* Direção: o eixo é o da coluna das Carenagens (34 mm atrás das bengalas); o tubo do quadro vai de uma mesa até perto da outra */
const TUBO=5,dir=direcao({o:F(TUBO,-34),cima,frente:fn,L:97.6,esferas:[15,15],gaiola:true,chapaPo:true,rp:[18.6,18.6],mesaCima:[18,38],mesaBaixo:-107,fim:-137.8,topo:51.5,bujao:true,po:[1,1],batente:40});
/* sem CBS: a pinça da frente é a de dois êmbolos da Bros 150 (mesma pastilha KHA-942), sem o cabo do velocímetro, que na 160 é eletrônico */
const fd=SEM?freiosDisco({cabo:false}):freioDianteiro(),ft=ESD?traseira150({v160:true}):freioTraseiro({cbs:!SEM}),novas=[...fd.pecas,...(ESD?[]:relacao()),...ft.pecas,...suspensao().filter(p=>!ESD||!/^r_balanca/.test(p[0])),...cortes(),...dir.pecas];
if(ESD){for(const p of novas)if(p[0]==='r_cubo_tras__corte'){p[1]='aluminio_cubo';p[2]=J(ANG.map(g=>face(CT,g,dens(CUBO,2))))}novas.push(['r_tambor_tras__corte','aco_escovado',J(ANG.map(g=>face(CT,g,dens([[55,4],[58.6,3],[58.6,38.3],[56.6,38.3],[55,37]],2)))),40])}
/* Do desenho das Carenagens ficam as peças que não foram refeitas aqui */
const DISCO_TRAS=/^r_(disco_tras|miolo_disco_tras|paraf_disco_tras|suporte_pinca_tras|pinca_tras|pinos_pinca_tras|sangrador_tras|pastilha_tras|flexivel_tras|mestre_tras|fole|paraf_mestre_tras|haste_mestre|reservatorio|tampa_reservatorio|paraf_reservatorio|mangueira|abracadeira_mang|mola_freio|vedador_pedal|retentor_tras_d|raios_tras|niples_tras|cubo_tras)/;
const DAQUI=/^r_(aro_|raios|niples|cubo|rolamento_diant|rolamento_tras|rolamento_tampa|retentor|bucha_diant|espacador|eixo_diant|eixo_tras|porca_eixo|arruela_eixo|camara|valvula|fita|colar|tubo_bengala|bujao_bengala|mola_bengala|canela|guarda_po|mesa|paraf_mesa|manete_freio|pedal_freio|mola_freio|vedador_pedal|trava_pedal|interruptor_freio|mola_interruptor|pivo_manete_d|disco_tras|miolo_disco_tras|paraf_disco_tras|suporte_pinca_tras|pinca_tras|pinos_pinca_tras|sangrador_tras|pastilha_tras|flexivel_tras|mestre_tras|fole|paraf_mestre_tras|haste_mestre|reservatorio|tampa_reservatorio|paraf_reservatorio|mangueira|abracadeira_mang|capa_corrente|paraf_capa_corrente|guia_corrente|paraf_guia|deslizador|paraf_deslizador|rolete|paraf_rolete|balanca|eixo_balanca|porca_balanca|bucha_balanca|rolamento_balanca|vedador_balanca|esticador|tampa_balanca|porca_esticador|amortecedor|mola$|coxim_amort|rolamento_amort|vedador_amort|paraf_amort)/;
{const ad=(id,mat,m,a)=>novas.push(['r_'+id,mat,m,a]),D=[1356,321,0],T=[0,310,0];rolamento(ad,'diant_d',D,6301,34.5,1,'rolamento_tampa_d');rolamento(ad,'diant_e',D,6301,-40.5,-1,'rolamento_tampa_e');if(!ESD){rolamento(ad,'tras_d',T,6303,41,1,'rolamento_tras_tampa_d');rolamento(ad,'tras_e',T,6303,-41,-1,'rolamento_tras_tampa_e')}}
const nomes=new Set(novas.map(p=>p[0]));
for(const p of [...frente160(),...laterais160(),...tras160()])if(DAQUI.test(p[0])&&!nomes.has(p[0])&&!(ESD&&DISCO_TRAS.test(p[0]))){
  /* ponta de trás do pedal: entra no garfo da haste, com o furo do pino (S18 22-18 e 22-43) */
  if(p[0]==='r_pedal_freio'){const [x,y]=PINO_HASTE,o=[];for(let i=0;i<=12;i++){const g=Math.PI*(.5+i/12);o.push([x+7.2*Math.cos(g),y+7.2*Math.sin(g)])}
    p[2].junta(chapa(contorno([...o,[x+12,y-7.2],[x+24,y-8.4],[x+27,y-3],[x+27,y+4],[x+24,y+8.4],[x+12,y+7.6]],3),[circulo(x,y,3.7,20)],108.7,115.3))}
  /* orelhas do lado do disco um pouco menores, para não encostar na pastilha; flange da coroa em estrela de seis pontas, como no cubo original */
  if(p[0]==='r_cubo_tras')p[2]=p[2].move(([x,y,z])=>{const r=Math.hypot(x,y-310),k=z>27&&r>70?70/r:1;return [x*k,310+(y-310)*k,z]}).junta(chapa(contorno(Array.from({length:6},(_,i)=>[[-.13,78],[0,81],[.13,78],[.3,62],[TAU/12,57],[TAU/6-.3,62]].map(([a,r])=>{const g=.35+i/6*TAU+a;return [r*Math.cos(g),310+r*Math.sin(g)]})).flat(),2.5),[circulo(0,310,30,48),...Array.from({length:6},(_,i)=>circulo(70*Math.cos(.35+i/6*TAU),310+70*Math.sin(.35+i/6*TAU),4.1,14))],-56.5,-50));
  if(p[0]==='r_mesa_cima')p[2]=mesas160().cima;
  if(p[0]==='r_mesa_baixo')p[2]=J(mesas160().baixo,dir.dentes);
  if(p[0]==='r_paraf_mesa_cima')p[2]=J(LD.map(q=>parafuso(F(-23,24,116*q),[fn[0],fn[1],0],6,7)));
  novas.push(p)}
/* encaixe na moto inteira (a ESD, com a relação da Bros 150, fica como estava) */
if(!ESD){novas.forEach(encaixa);
/* chapinha que prende o reservatório no parafuso do suporte do garupa, como na foto de 2016 */
const [a,b]=[[315.4,512],[359,519.3]];novas.push(['r_suporte_reservatorio_tras','preto',chapa(contorno([[a[0]-8,a[1]-3],[a[0]-4,a[1]-8],[a[0]+4,a[1]-8],[b[0]+3,b[1]-9],[b[0]+9,b[1]],[b[0]+3,b[1]+9],[a[0]+2,a[1]+8],[a[0]-6,a[1]+6]],3),[circulo(...b,4.4,18),circulo(...a,2.6,14)],97.4,100.6),34])}
mkdirSync(new URL(`../${ID}/`,import.meta.url),{recursive:true});
/* 2015 a 2017, pelas fotos de fábrica: balança prata (preta só na 2017), miolo do disco de trás da cor do metal (o da frente é preto) e presilha preta na mangueira de trás */
if(SEM)for(const p of novas){if(/^r_(balanca|balanca_rasgo)$/.test(p[0]))p[1]=p[0]==='r_balanca'?'prata':p[1];if(/^r_miolo_disco_tras$/.test(p[0]))p[1]='disco';if(p[0]==='r_presilha_tras')p[1]='borracha'}
if(!process.env.SO_FICHAS&&!process.env.SOLTAS)await (SEM?gravaLista(ID,ESD?LISTA_SEM.slice(0,1):LISTA_SEM,antigo.chao):gravaPastilhas(antigo.chao));
const FORA_BASE=/^r_motor_(eixo_primario|junta|retentor|bujao|arruela|oring|tb_|bi_|isolador|sensor_tem|pressao|medidor)|^r_(bateria|caixa_bat|cinta|paraf_cinta|rele|borracha_rele|fusivel|cabo_(positivo|partida|terra)|capa_terminal|chicote|regulador|paraf_reg|modulo|bobina|paraf_bob|cachimbo|caixa_fus|sensor_inc|miolo|duto_ar|flexivel|capa_manete_d|faixa_pneu|pneu|pinca|sangrador|pinos_pinca|suporte_pinca|paraf_pinca|pastilha|disco|miolo_disco|rebites_disco|paraf_disco|pinhao|placa_pinhao|coroa|paraf_coroa|corrente|emenda|cilindro_mestre|tampa_mestre|paraf_mestre)|^(placa$|lanterna_fundo|farol_lamp|farol_refl)/;
const pneus=antigo.pecas.filter(p=>/^r_(faixa_)?pneu/.test(p.id)).map(estreita);
/* Pneu bom e gasto em fatia cortada, só para "Quando trocar" */
for(const s of ['diant','tras'])for(const g of ['','_gasta']){const f=fatia(s,!!g);novas.push(['r_pneu_'+s+'__fatia'+g,'pneu',f.pneu,34],['r_twi_'+s+'__fatia'+g,'borracha',f.barra,34])}
/* Do chassi sai o tubo da direção, que agora é peça separada */
{const q=antigo.pecas.find(p=>p.id==='r_chassi'),o=F(0,-34),d=i=>{const v=[0,1,2].map(k=>q.pos[i*3+k]-o[k]),h=v[0]*cima[0]+v[1]*cima[1];return Math.hypot(v[0]-cima[0]*h,v[1]-cima[1]*h,v[2])<29.2&&h<34&&h>-114},I=[];for(let i=0;i<q.idx.length;i+=3){const t=q.idx.slice(i,i+3);if(!t.every(d))I.push(...t)}console.log('chassi sem o tubo da direção',q.idx.length/3,'->',I.length/3);q.idx=I}
/* A caixa da chave fica na frente e à direita da coluna, como na mesa original */
for(const p of antigo.pecas)if(/^r_chave/.test(p.id)){const [a,b]=[F(0,40),F(0,32)];for(let i=0;i<p.pos.length;i+=3){p.pos[i]+=a[0]-b[0];p.pos[i+1]+=a[1]-b[1];p.pos[i+2]+=47}}
/* O que vira com o guidão fica numa malha branca à parte */
const VIRA=/^(bico|moldura|farol|tras_farol|paraf_tras_farol|paralama_dianteiro|furos_paralama)|^r_(haste_[de]$|espelho|pisca_.*_f_|guidao|fixador_guidao|paraf_guidao|manopla|interruptor_([de]|botao|fio)|suporte_manete|regulagem_cabo|manete_embreagem|pivo_manete|capa_manete|painel|visor_painel|abas_painel|tampas_painel|fundo_painel|suporte_painel|chave)/;
const base=antigo.pecas.filter(p=>!(ESD&&/^r_presilha_tras/.test(p.id))&&!FORA_BASE.test(p.id)&&!nomes.has(p.id)&&!DAQUI.test(p.id));
/* Base: cada peça emagrece até 0,8 mm de erro; os pontos que sobram guardam a normal e a luz que já tinham */
await MeshoptSimplifier.ready;
const junta=(id,lista)=>{const B={id,mat:'fosco',pos:[],nor:[],uv:[],ao:[],idx:[]};let antes=0;
for(const p of lista){if(!p.idx.length)continue;const P=new Float32Array(p.pos),I=new Uint32Array(p.idx);antes+=I.length/3;
  const [r]=MeshoptSimplifier.simplifyWithAttributes(I,P,3,new Float32Array(p.nor),3,[.4,.4,.4],null,0,.9,['ErrorAbsolute','Prune']),m=new Map();
  for(const i of r){if(!m.has(i)){m.set(i,B.pos.length/3);B.pos.push(...p.pos.slice(i*3,i*3+3));B.nor.push(...p.nor.slice(i*3,i*3+3));B.uv.push(0,0);B.ao.push(p.ao[i])}B.idx.push(m.get(i))}}
console.log(id,lista.length,'peças',antes,'->',B.idx.length/3);return B};
if(process.env.LISTA)console.log(base.map(p=>p.id).join(' '));
const bases=[junta('base',base.filter(p=>!VIRA.test(p.id))),junta('base_gira',base.filter(p=>VIRA.test(p.id)))];
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...pneus];
alisaPista(feitas.find(p=>p.id==='r_disco_diant__gasta'),CD,88.6,116.5);if(!ESD)alisaPista(feitas.find(p=>p.id==='r_disco_tras__gasta'),CT,75,107);
/* Luz: a peça vai aparecer montada e sozinha. Vale mais a dela sozinha; a da moto montada entra pela metade para não virar mancha. */
const gasta=/__(gasta|fatia|fatia_gasta)$|(direcao|quadro).*__corte$/,semLuz=/^nunca$/,luz=async()=>{
  const m=feitas.filter(p=>!gasta.test(p.id)),q=await ocluir([...m,...bases],semLuz,/^(?!base)/);
  const so=await ocluir(feitas.map((p,i)=>({...p,pos:p.pos.map((x,k)=>k%3===0?x+(i%16)*2500:k%3===1?x+20000:x+Math.floor(i/16)*2500)})),semLuz);
  let k=0;return [feitas.map((p,i)=>{const s=so.ao[i],j=gasta.test(p.id)?null:q.ao[k++];return Array.from(s,(x,v)=>Math.round(j?x*.62+Math.max(j[v],x*.45)*.38:x))}),antigo.chao]};
/* SO_FICHAS=1: muda só textos e movimento, sem refazer o modelo */
const fichas=()=>(ESD?gravaEsd:SEM?gravaSemCbs:gravaFichas)(new Set(feitas.map(p=>p.id)),{fd,ft,dir},feitas);
if(process.env.SO_FICHAS){fichas();process.exit()}
if(process.env.SOLTAS){writeFileSync(process.env.SOLTAS,JSON.stringify([...feitas,...bases].filter(p=>process.env.TUDO||!/__/.test(p.id)).map(p=>({id:p.id,mat:p.mat,pos:[...p.pos],nor:[...p.nor],idx:[...p.idx]}))));process.exit()}
const [ao]=await luz(),aoB=bases.map(B=>{const a=B.ao;delete B.ao;return a});
empacota(ID+'-freios',[...feitas,...bases],[...ao,...aoB],antigo.chao,/^nunca$/,/^r_disco_.*__gasta$/,new URL(`../${ID}/modelo.js`,import.meta.url));
fichas();
