// Moto branca da Titan 125 de 2000 a 2004: a mesma forma da Fan 125 de 2008 (pesquisa de carenagens), já conferida na área Carenagens. Só a forma.
import {placa,chapa,contorno,circulo,acabamento} from '../../carenagens/gerador/geo.mjs';
import {le} from './le.mjs';
import {corpo150_2014} from './corpo-titan150-2014.mjs';
import {corpo150_2004} from './corpo-titan150-2004.mjs';
/* ES: suporte de alumínio de cada lado, uma lâmina larga que sai do eixo da balança e termina na alça da pedaleira do garupa (foto lateral da ES, corrigida pela altura da câmera) */
const sv=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)};
function suporteES(s){const f=contorno([[512,438],[508,336],[494,318],[470,314],[380,338],[250,368],[214,388],[122,472],[118,486],[128,496],[148,494],[236,442],[380,438]],5),alca=contorno([[226,404],[140,480],[148,485],[240,426]],4),m=chapa(f,[circulo(466,370,17,40),alca],122,131);
  m.junta(placa(contorno([[494,356],[380,362],[262,388],[226,410],[262,408],[380,392],[494,396]],5),127,136,{ch:3,passo:9}));m.move(([x,y,z])=>[x,y,s*(z+34*sv((330-x)/130))]);if(s<0)m.t=m.t.map(([a,b,c])=>[a,c,b]);return {id:'r_suporte_pedal'+(s>0?'_d':'_e'),...acabamento(m,34)}}
/* da Fan para o quadro de medidas daqui: eixo da frente [1297,293] vai para [1318,299] e o de trás [0,305] para [0,303] */
/* o que falta em x entra só do motor para a frente: a distância do pinhão à coroa fica a de 116 elos */
const A=(x,y,z)=>[x+21.6*Math.max(0,x-560)/737,y-2+8*x/1297,z];
export const fan125=(re,f=A,ano=2008)=>le(new URL(`../../carenagens/cg125-fan-${ano}.js`,import.meta.url)).pecas.filter(p=>re(p.id)).map(p=>{const pos=Float32Array.from(p.pos);for(let i=0;i<pos.length;i+=3){const r=f(pos[i],pos[i+1],pos[i+2]);pos[i]=r[0];pos[i+1]=r[1];pos[i+2]=r[2]}return {...p,pos}});
/* peças coloridas daqui, mais o que nesta moto vem de outro lugar */
const COR=/^r_(pneu|aro|raios|niples|valvula|cubo|furos_cubo|espelho_diant|espelho_freio|braco_freio|guia_cabo|eixo_(diant|tras)|bengala|canela|guarda_po|paraf_garfo|mesa_|coluna|porca_coluna|paraf_mesa|balanca|mola_[de]|haste_amort|amortecedor|corpo_amort|topo_amort|paraf_amort|coroa|corrente|capa_corrente|chapa_eixo|paraf_chapa_eixo|motor_pinhao_saida|motor_placa_pinhao|pedal_freio|cabos)/;
const GUIDAO=/^r_(guidao|fixa_guidao|paraf_guidao|manopla|punho|botoes|suporte_manete|manete)/;
const FRENTE=/^paralama_dianteiro|^r_(farol|suporte_farol|pisca_\w+_diant|painel|mostrador|ponteiro|chave|suporte_painel|haste_espelho|espelho)/;
/* fundos e recheios que não aparecem na moto toda branca */
const DENTRO=/^r_(farol_(refletor|lampada)|pisca_(refletor|lampada)|lanterna_(refletor|sombra|lampada|caixa)|ponteiro|painel_vidro|refletor_moldura|fenda_trava|furo_tampa)/;
/* o guidão é o mesmo da 150, 30 mm acima do da Fan: painel e espelhos sobem com ele */
const sobe=(dx,dy)=>(x,y,z)=>{const q=A(x,y,z);return [q[0]+dx,q[1]+dy,z]};
export function corpo125_es(){
  const f=id=>!COR.test(id)&&!DENTRO.test(id),alto=/^r_(painel|mostrador|chave)/,esp=/^r_(haste_espelho|espelho)/;
  const fixo=fan125(id=>f(id)&&!GUIDAO.test(id)&&!FRENTE.test(id)&&!/^r_(pedal_partida|suporte_garupa)/.test(id));
  const vira=[...fan125(id=>f(id)&&FRENTE.test(id)&&!alto.test(id)&&!esp.test(id)),...fan125(id=>f(id)&&alto.test(id),sobe(-2,22)),...fan125(id=>f(id)&&esp.test(id),sobe(0,25))];
  const B=corpo150_2014(),C=corpo150_2004();
  fixo.push(...C.fixo.filter(p=>/^r_motor_motor_partida/.test(p.id)),suporteES(1),suporteES(-1));
  vira.push(...B.vira.filter(p=>GUIDAO.test(p.id)||/^r_comando/.test(p.id)));
  /* o pé lateral da Fan para 9 mm acima do chão nas medidas daqui: estica a ponta até encostar */
  for(const p of fixo)if(p.id==='r_descanso')for(let i=1;i<p.pos.length;i+=3)p.pos[i]-=9.1*sv((200-p.pos[i])/190);
  return {fixo,vira}}
/* KS: pedal de partida, sem motor de partida e sem os suportes de alumínio */
export function corpo125_ks(){const c=corpo125_es();return {vira:c.vira,fixo:[...c.fixo.filter(p=>!/^r_(suporte_pedal|motor_motor_partida|pedaleira_garupa)/.test(p.id)),...fan125(id=>id==='r_pedal_partida')]}}

/* Fan 125 de 2008: a mesma moto da Titan KS, com o apoio das pedaleiras do garupa que a Carenagens mostra */
export function corpoFan_2008(){const c=corpo125_ks();return {vira:c.vira,fixo:[...c.fixo,...fan125(id=>/^r_(suporte|pedaleira)_garupa/.test(id)&&!c.fixo.some(p=>p.id===id))]}}
/* Fan 125 de 2009: corpo da Carenagens. O eixo da frente vai de [1307,305] para [1315,306]; o motor recua até o pinhão cair nos 116 elos com coroa de 43 */
const A9=(x,y,z)=>[x+11.6*Math.max(0,Math.min(1,(x-560)/747)),y-2+8*Math.min(x,1297)/1297-6*Math.max(0,Math.min(1,(x-560)/747)),z];
export function corpoFan_2009(){
  const f=id=>!COR.test(id)&&!DENTRO.test(id)&&!/garupa/.test(id),alto=/^r_(painel|mostrador|chave)/,esp=/^r_(haste_espelho|espelho)/,V=(re,m)=>fan125(re,m||A9,2009),mot=/^r_motor_/;
  const sobe=(dx,dy)=>(x,y,z)=>{const q=A9(x,y,z);return [q[0]+dx,q[1]+dy,z]};
  const fixo=[...V(id=>f(id)&&!mot.test(id)&&!GUIDAO.test(id)&&!FRENTE.test(id)&&!/^r_buzina/.test(id)),...V(id=>f(id)&&mot.test(id),sobe(-19,15))];
  const vira=[...V(id=>f(id)&&(FRENTE.test(id)||/^r_buzina/.test(id))&&!alto.test(id)&&!esp.test(id)),...V(id=>f(id)&&alto.test(id),sobe(-2,22)),...V(id=>f(id)&&esp.test(id),sobe(0,-1)),...corpo150_2014().vira.filter(p=>GUIDAO.test(p.id)||/^r_comando/.test(p.id))];
  for(const p of fixo)if(p.id==='r_descanso')for(let i=1;i<p.pos.length;i+=3)p.pos[i]-=9.1*sv((200-p.pos[i])/190);
  return {fixo,vira}}
