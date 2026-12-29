// Monta "Freios e rodas" da Bros 150. Uso: node monta-bros150.mjs bros150-2003-ks   RAIOS=0 pula a luz (rápido); RAIOS=24 é o final. SO_FICHAS=1 refaz só os textos.
// ESD = disco na frente; -ks e -es = tambor na frente. Atrás é sempre tambor. A moto branca é a das Carenagens do mesmo ano.
import {mkdirSync,writeFileSync} from 'fs';
import {parafuso,acabamento,caixa,torno} from '../../carenagens/gerador/geo.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {frente160} from '../../carenagens/gerador/frente160.mjs';
import {J,LD,CD,CT,F,cima,fn,alisaPista} from './comum.mjs';
import {le} from './le.mjs';
import {junta,luz} from './montagem.mjs';
import {freiosDisco,freiosTambor,rodaTambor,travaCanela} from './freios-bros150.mjs';
import {traseira150,CUBO} from './traseira-bros150.mjs';
import {FACE_KS} from './rodas-raio.mjs';
import {suspensao} from './suspensao.mjs';
import {direcao} from './direcao.mjs';
import {mesas160} from './mesas.mjs';
import {rolamento} from './rolamentos.mjs';
import {cortes,face,dens,ANG} from './corte.mjs';
import {fatia} from './pneu-fatia.mjs';
const id=process.argv[2],ano=+id?.slice(8,12),tambor=/-(ks|es)$/.test(id);if(![2003,2009,2013].includes(ano))throw new Error('moto? '+id);
const antigo=le(new URL(`../../carenagens/bros150-${ano}.js`,import.meta.url));
const dir=direcao({o:F(5,-34),cima,frente:fn,L:97.6,esferas:[15,15],gaiola:true,chapaPo:true,rp:[18.6,18.6],mesaCima:[18,38],mesaBaixo:-107,fim:-137.8,topo:51.5,bujao:true,po:[1,1],batente:40});
const fr=tambor?freiosTambor():freiosDisco(),tr=traseira150(),novas=[...fr.pecas,...tr.pecas,...dir.pecas,...suspensao({orelhas:!tambor}).filter(p=>!/^r_(balanca|amortecedor|haste_amort|mola$|embolo_amort|coxim_amort)/.test(p[0]))];
if(tambor){novas.push(...rodaTambor());novas.find(p=>p[0]==='r_canela_e')[2].junta(travaCanela())}
/* pista de aço do tambor já vem com o freio; na frente, a do disco fica com o cubo das Carenagens */
{const ad=(i,mat,m,a)=>novas.push(['r_'+i,mat,m,a]);if(!tambor){rolamento(ad,'diant_d',CD,6301,34.5,1,'rolamento_tampa_d');rolamento(ad,'diant_e',CD,6301,-40.5,-1,'rolamento_tampa_e')}}
/* faces do corte: o cubo de trás e o da frente com tambor são os desta moto */
for(const p of cortes()){const c=/^r_cubo_(diant|tras)__corte$/.exec(p[0]);if(c&&(c[1]==='tras'||tambor)){const t=c[1]==='tras';p[1]='aluminio_cubo';p[2]=J(ANG.map(g=>face(t?CT:CD,g,dens(t?CUBO:FACE_KS,2))))}novas.push(p)}
{const an=(n,o,b)=>novas.push(['r_tambor_'+n+'__corte','aco_escovado',J(ANG.map(g=>face(o,g,dens(b,2)))),40]);an('tras',CT,[[55,4],[58.6,3],[58.6,38.3],[56.6,38.3],[55,37]]);if(tambor)an('diant',CD,[[65,-9],[69.4,-8],[69.4,-46],[67,-47.4],[65,-46]].reverse())}
const DAQUI=/^r_(aro_|raios_(fora|dentro)|niples_(fora|dentro)|cubo_diant|retentor_diant|bucha_diant|espacador_diant|eixo_diant|porca_eixo$|camara_diant|valvula_tampa$|fita_diant|colar|mesa|paraf_mesa|manete_freio|pivo_manete_d)/,nomes=new Set(novas.map(p=>p[0]));
/* 2003 a 2008: mesa superior e inferior pretas; de 2009 em diante, prata */
const COR=ano===2003?'preto':'prata';
for(const p of frente160()){if(!DAQUI.test(p[0])||nomes.has(p[0])||(tambor?/^r_(retentor_diant_e|bucha_diant_e|manete_freio|pivo_manete_d)$/:/^r_(retentor_diant_d|bucha_diant_d)$/).test(p[0]))continue;
  if(p[0]==='r_mesa_cima')p[1]=COR,p[2]=mesas160().cima;if(p[0]==='r_mesa_baixo')p[1]=COR,p[2]=J(mesas160().baixo,dir.dentes);
  if(p[0]==='r_paraf_mesa_cima')p[2]=J(LD.map(q=>parafuso(F(-23,24,116*q),[fn[0],fn[1],0],6,7)));novas.push(p);nomes.add(p[0])}
for(const s of ['diant','tras'])for(const g of ['','_gasta']){const f=fatia(s,!!g);novas.push(['r_pneu_'+s+'__fatia'+g,'pneu',f.pneu,34],['r_twi_'+s+'__fatia'+g,'borracha',f.barra,34])}
const vazia=novas.filter(p=>!p[2]?.t?.length);if(vazia.length)console.log('CONFERIR vazia',vazia.map(p=>p[0]).join(' '));
/* ---------- Moto branca ---------- */
const FORA=/^r_motor_(eixo_primario|eixo_pedal|junta|retentor|bujao|arruela|oring|tb_|bi_|isolador|sensor|pressao|medidor|pinhao|placa_pinhao)|^r_(faixa_pneu|pneu|roda|aro_(diant|tras)|raios|niples|valvula|cubo|rolamento|retentor|bucha|espacador|eixo$|eixo_diant|porca_eixo|camara|fita|disco|miolo_disco|rebites_disco|paraf_disco|pinca|sangrador|pinos_pinca|suporte_pinca|paraf_pinca|pastilha|flexivel|tubo_bengala|bujao_bengala|mola|canela|guarda_po|mesa|paraf_mesa|coluna|manete_freio|pivo_manete_d|capa_manete_d|cilindro_mestre|tampa_mestre|paraf_mestre|balanca|amortecedor|coroa|paraf_coroa|corrente|guarda_corrente|pinhao|tambor|braco_freio|pedal_freio|trava_pedal|duto_ar|miolo$|cachimbo|painel_.*_es$)|_es$|^(placa$|lanterna_fundo|farol_lamp|farol_refl)/;
const FICAM=/^r_mola_(pedaleira|cavalete)/;
const VIRA=/^(bico|moldura|farol|tras_farol|paraf_tras_farol|paralama_dianteiro|furos_paralama|r_paraf_bico)|^r_(haste-?1|espelho|pisca_.*_f-?1|guidao|fixador_guidao|paraf_guidao|manopla|interruptor_([de]|botao|fio)|suporte_manete|regulagem_cabo|manete_embreagem|pivo_manete|capa_manete|painel|mostrador|ponteiro|aro_painel|visor_painel|bandeja|chave)/;
{const q=antigo.pecas.find(p=>p.id==='r_quadro'),o=F(0,-34),d=i=>{const v=[0,1,2].map(k=>q.pos[i*3+k]-o[k]),h=v[0]*cima[0]+v[1]*cima[1];return Math.hypot(v[0]-cima[0]*h,v[1]-cima[1]*h,v[2])<29.2&&h<34&&h>-114},I=[];for(let i=0;i<q.idx.length;i+=3){const t=q.idx.slice(i,i+3);if(!t.every(d))I.push(...t)}console.log('quadro sem o tubo da direção',q.idx.length/3,'->',I.length/3);q.idx=I}
const branca=antigo.pecas.filter(p=>(!FORA.test(p.id)||FICAM.test(p.id))&&!nomes.has(p.id)),bases=[junta('base',branca.filter(p=>!VIRA.test(p.id))),junta('base_gira',branca.filter(p=>VIRA.test(p.id)))];
if(process.env.LISTA)console.log(branca.map(p=>(VIRA.test(p.id)?'*':'')+p.id).join(' '));
/* ---------- Peças ---------- */
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),...antigo.pecas.filter(p=>/^r_(faixa_)?pneu/.test(p.id))];
/* KS e ES: o manete da frente é o da embreagem, espelhado */
if(tambor)for(const [de,para] of [['r_suporte_manete_e','r_suporte_manete_d'],['r_regulagem_cabo_e','r_regulagem_cabo_d'],['r_manete_embreagem','r_manete_d'],['r_pivo_manete_e','r_pivo_manete_d']]){const p=antigo.pecas.find(p=>p.id===de),idx=Array.from(p.idx);for(let i=0;i<idx.length;i+=3)[idx[i+1],idx[i+2]]=[idx[i+2],idx[i+1]];feitas.push({...p,id:para,pos:Array.from(p.pos,(x,i)=>i%3===2?-x:x),nor:Array.from(p.nor,(x,i)=>i%3===2?-x:x),idx})}
{const g=feitas.find(p=>p.id==='r_disco_diant__gasta');if(g)alisaPista(g,CD,88.6,116.5)}
{const v=new Set();for(const p of feitas){if(v.has(p.id))console.log('CONFERIR repetida',p.id);v.add(p.id);if(!p.idx?.length||Array.from(p.pos).some(x=>!isFinite(x)))console.log('CONFERIR peça vazia ou com ponto inválido:',p.id)}}
if(process.env.SOLTAS)writeFileSync(process.env.SOLTAS,JSON.stringify([...feitas,...bases].filter(p=>process.env.TUDO||!/__/.test(p.id)).map(p=>({id:p.id,mat:p.mat,pos:[...p.pos],nor:[...p.nor],idx:[...p.idx]}))));
else{mkdirSync(new URL(`../${id}/`,import.meta.url),{recursive:true});
  if(!process.env.SO_FICHAS){const ao=await luz(feitas,bases),aoB=bases.map(B=>{const a=B.ao.map(x=>Math.max(x,120));delete B.ao;return a});
    empacota(id+'-freios',[...feitas,...bases],[...ao,...aoB],antigo.chao,/^nunca$/,/^r_disco_.*__gasta$/,new URL(`../${id}/modelo.js`,import.meta.url))}
  const {grava,listaPastilhas}=await import('./fichas-bros150.mjs');const l=listaPastilhas(id);if(l.length&&!process.env.SO_FICHAS){const {gravaLista}=await import('./pastilhas-soltas.mjs');await gravaLista(id,l,antigo.chao)}await grava(id,new Set(feitas.map(p=>p.id)),{fr,tr,dir,feitas})}
