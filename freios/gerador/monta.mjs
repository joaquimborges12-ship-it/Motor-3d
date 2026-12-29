// Monta o arquivo da área "Freios e rodas" da Bros 160: as peças em detalhe e o resto da moto numa malha só (base).
// Uso: node monta.mjs            RAIOS=0 pula a luz (rápido); RAIOS=48 é o final.
// Precisa de `npm install` nesta pasta e em ../../carenagens/gerador.
import {acabamento,caixa,chapa,contorno,circulo,soma} from '../../carenagens/gerador/geo.mjs';
import {ocluir} from '../../carenagens/gerador/sombra.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {frente160} from '../../carenagens/gerador/frente160.mjs';
import {tras160} from '../../carenagens/gerador/tras160.mjs';
import {laterais160} from '../../carenagens/gerador/laterais160.mjs';
import {MeshoptSimplifier} from 'meshoptimizer';
import {J,TAU,roda,CD,CT,alisaPista} from './comum.mjs';
import {le} from './le.mjs';
import {freioDianteiro} from './freio-dianteiro.mjs';
import {relacao} from './relacao.mjs';
import {freioTraseiro,PINO_HASTE} from './freio-traseiro.mjs';
import {gravaPastilhas} from './pastilhas-soltas.mjs';
import {suspensao} from './suspensao.mjs';
import {cortes} from './corte.mjs';
import {grava as gravaFichas} from './fichas.mjs';
const antigo=le(new URL('../../carenagens/bros160-2015.js',import.meta.url));
const fd=freioDianteiro(),ft=freioTraseiro(),novas=[...fd.pecas,...relacao(),...ft.pecas,...suspensao(),...cortes()];
/* Do desenho das Carenagens ficam as peças que não foram refeitas aqui */
const DAQUI=/^r_(aro_|raios|niples|cubo|rolamento_diant|rolamento_tras|rolamento_tampa|retentor|bucha_diant|espacador|eixo_diant|eixo_tras|porca_eixo|arruela_eixo|camara|valvula|fita|colar|tubo_bengala|bujao_bengala|mola_bengala|canela|guarda_po|mesa|coluna|paraf_mesa|rolamento_coluna|manete_freio|pedal_freio|mola_freio|vedador_pedal|trava_pedal|interruptor_freio|mola_interruptor|pivo_manete_d|disco_tras|miolo_disco_tras|paraf_disco_tras|suporte_pinca_tras|pinca_tras|pinos_pinca_tras|sangrador_tras|pastilha_tras|flexivel_tras|mestre_tras|fole|paraf_mestre_tras|haste_mestre|reservatorio|tampa_reservatorio|paraf_reservatorio|mangueira|abracadeira_mang|capa_corrente|paraf_capa_corrente|guia_corrente|paraf_guia|deslizador|paraf_deslizador|rolete|paraf_rolete|balanca|eixo_balanca|porca_balanca|bucha_balanca|rolamento_balanca|vedador_balanca|esticador|tampa_balanca|porca_esticador|amortecedor|mola$|coxim_amort|rolamento_amort|vedador_amort|paraf_amort)/;
const nomes=new Set(novas.map(p=>p[0]));
for(const p of [...frente160(),...laterais160(),...tras160()])if(DAQUI.test(p[0])&&!nomes.has(p[0])){
  /* ponta de trás do pedal: entra no garfo da haste, com o furo do pino (S18 22-18 e 22-43) */
  if(p[0]==='r_pedal_freio'){const [x,y]=PINO_HASTE,o=[];for(let i=0;i<=12;i++){const g=Math.PI*(.5+i/12);o.push([x+7.2*Math.cos(g),y+7.2*Math.sin(g)])}
    p[2].junta(chapa(contorno([...o,[x+12,y-7.2],[x+24,y-8.4],[x+27,y-3],[x+27,y+4],[x+24,y+8.4],[x+12,y+7.6]],3),[circulo(x,y,3.7,20)],104.6,111.2))}
  /* orelhas do lado do disco um pouco menores, para não encostar na pastilha; flange da coroa em estrela de seis pontas, como no cubo original */
  if(p[0]==='r_cubo_tras')p[2]=p[2].move(([x,y,z])=>{const r=Math.hypot(x,y-310),k=z>27&&r>70?70/r:1;return [x*k,310+(y-310)*k,z]}).junta(chapa(contorno(Array.from({length:6},(_,i)=>[[-.13,78],[0,81],[.13,78],[.3,62],[TAU/12,57],[TAU/6-.3,62]].map(([a,r])=>{const g=.35+i/6*TAU+a;return [r*Math.cos(g),310+r*Math.sin(g)]})).flat(),2.5),[circulo(0,310,30,48),...Array.from({length:6},(_,i)=>circulo(70*Math.cos(.35+i/6*TAU),310+70*Math.sin(.35+i/6*TAU),4.1,14))],-56.5,-50));
  novas.push(p)}
if(!process.env.SO_FICHAS)await gravaPastilhas(antigo.chao);
const FORA_BASE=/^r_motor_(eixo_primario|junta|retentor|bujao|arruela|oring|tb_|bi_|isolador|sensor_tem|pressao|medidor)|^r_(bateria|caixa_bat|cinta|paraf_cinta|rele|borracha_rele|fusivel|cabo_(positivo|partida|terra)|capa_terminal|chicote|regulador|paraf_reg|modulo|bobina|paraf_bob|cachimbo|caixa_fus|sensor_inc|miolo|duto_ar|flexivel|capa_manete_d|faixa_pneu|pneu|pinca|sangrador|pinos_pinca|suporte_pinca|paraf_pinca|pastilha|disco|miolo_disco|rebites_disco|paraf_disco|pinhao|placa_pinhao|coroa|paraf_coroa|corrente|emenda|cilindro_mestre|tampa_mestre|paraf_mestre)|^(placa$|lanterna_fundo|farol_lamp|farol_refl)/;
const pneus=antigo.pecas.filter(p=>/^r_(faixa_)?pneu/.test(p.id));
/* Pneu gasto: os gomos baixam até sobrar 1,5 mm e a banda fica reta no meio */
for(const [s,c,R] of [['diant',[1356,321],321.5],['tras',[0,310],315]]){const p=pneus.find(p=>p.id==='r_pneu_'+s),pos=[...p.pos];
  for(let i=0;i<pos.length;i+=3){const x=pos[i]-c[0],y=pos[i+1]-c[1],r=Math.hypot(x,y),lim=R-5.6-(pos[i+2]/60)**2*7;if(r>lim){const k=lim/r;pos[i]=c[0]+x*k;pos[i+1]=c[1]+y*k}}pneus.push({...p,id:p.id+'__gasta',pos});
  /* indicador de desgaste (TWI): seis barrinhas no fundo dos sulcos, já na altura da borracha */
  const m=J(Array.from({length:6},(_,i)=>{const a=(15+i*60)/360*TAU;return caixa([R-7.6,0,0],[4.2,11,34],.6).move(q=>roda(c,a,q))}));novas.push(['r_twi_'+s+'__gasta','borracha',m,34])}
const base=antigo.pecas.filter(p=>!FORA_BASE.test(p.id)&&!nomes.has(p.id)&&!DAQUI.test(p.id));
/* Base: cada peça emagrece até 0,8 mm de erro; os pontos que sobram guardam a normal e a luz que já tinham */
await MeshoptSimplifier.ready;
const B={id:'base',mat:'fosco',pos:[],nor:[],uv:[],ao:[],idx:[]};let antes=0;
for(const p of base){const P=new Float32Array(p.pos),I=new Uint32Array(p.idx);antes+=I.length/3;
  const [r]=MeshoptSimplifier.simplifyWithAttributes(I,P,3,new Float32Array(p.nor),3,[.4,.4,.4],null,0,.9,['ErrorAbsolute','Prune']),m=new Map();
  for(const i of r){if(!m.has(i)){m.set(i,B.pos.length/3);B.pos.push(...p.pos.slice(i*3,i*3+3));B.nor.push(...p.nor.slice(i*3,i*3+3));B.uv.push(0,0);B.ao.push(p.ao[i])}B.idx.push(m.get(i))}}
console.log('base',base.length,'peças',antes,'->',B.idx.length/3);
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...pneus];
alisaPista(feitas.find(p=>p.id==='r_disco_diant__gasta'),CD,88.6,116.5);alisaPista(feitas.find(p=>p.id==='r_disco_tras__gasta'),CT,75,107);
/* Luz: a peça vai aparecer montada e sozinha. Vale mais a dela sozinha; a da moto montada entra pela metade para não virar mancha. */
const gasta=/__gasta$/,semLuz=/^nunca$/,luz=async()=>{
  const m=feitas.filter(p=>!gasta.test(p.id)),q=await ocluir([...m,B],semLuz,/^(?!base$)/);
  const so=await ocluir(feitas.map((p,i)=>({...p,pos:p.pos.map((x,k)=>k%3===0?x+(i%16)*2500:k%3===1?x+20000:x+Math.floor(i/16)*2500)})),semLuz);
  let k=0;return [feitas.map((p,i)=>{const s=so.ao[i],j=gasta.test(p.id)?null:q.ao[k++];return Array.from(s,(x,v)=>Math.round(j?x*.62+Math.max(j[v],x*.45)*.38:x))}),antigo.chao]};
/* SO_FICHAS=1: muda só textos e movimento, sem refazer o modelo */
if(process.env.SO_FICHAS){gravaFichas(new Set(feitas.map(p=>p.id)),{fd,ft},feitas);process.exit()}
const [ao]=await luz(),aoB=B.ao;delete B.ao;
empacota('bros160-freios',[...feitas,B],[...ao,aoB],antigo.chao,/^nunca$/,/^r_disco_.*__gasta$/,new URL('../bros160/modelo.js',import.meta.url));
gravaFichas(new Set([...feitas.map(p=>p.id)]),{fd,ft},feitas);
