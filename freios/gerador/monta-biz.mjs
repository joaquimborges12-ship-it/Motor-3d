// Monta "Freios e rodas" da Biz 125. Uso: node monta-biz.mjs biz125-2006-ks   RAIOS=0 pula a luz (rápido); RAIOS=24 é o final. SO_FICHAS=1 refaz só os textos.
import {mkdirSync,writeFileSync} from 'fs';
import {acabamento} from '../../carenagens/gerador/geo.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {le} from './le.mjs';
import {junta,luz} from './montagem.mjs';
import {filtra} from './corpo-biz.mjs';
import {F,PNEUS,restoBiz} from './resto-biz.mjs';
import {FORRO,FORRO_GASTO} from './cubos-biz.mjs';
import {giro} from './tambor.mjs';
import {BOLT25,freiosBiz25ES,freiosBiz25EX} from './freios-biz25.mjs';
import {BOLT,BOLTC,freiosBizTambor,freiosBizDisco,freiosBizCBS} from './freios-biz.mjs';
const id=process.argv[2],D=[1261.5,274.5,0],T=[0,257.5,0];
const RESTO={D,T,CZ:-60,DC:34,DP:14,ELOS:106,PIN:[517,266],pivo:[433,264],amort:[[88,578,112],[20,320,107]],corMola:'mola_preta',corCorpo:'aluminio_cubo',corTopo:'preto',capa:'capa_corrente'};
const ACHA=p=>{const o=F(0),d=[p[0]-o[0],p[1]-o[1]],a=F(1),b=F(0,1),u=[a[0]-o[0],a[1]-o[1]],n=[b[0]-o[0],b[1]-o[1]];return [d[0]*u[0]+d[1]*u[1],d[0]*n[0]+d[1]*n[1]]};
const ORE=BOLT.map(([x,y],i)=>[...ACHA([D[0]+x,D[1]+y]),i?16:13]);
const OREC=BOLTC.map(([x,y],i)=>[...ACHA([D[0]+x,D[1]+y]),i?17:27,...(i?[]:[-13])]);/* a de cima é comprida e a base dela sobe */
const ORE25=BOLT25.map(([x,y])=>[...ACHA([D[0]+x,D[1]+y]),16]),R25={tipoT:'tras130',corCanela:'preto_brilho'};
const LIGA={disco:true,raios:false,orelhas:ORE};
export const MOTOS={
 'biz125-2006-ks':{freios:freiosBizTambor,resto:{}},'biz125-2006':{freios:freiosBizDisco,freio:{corManete:'aluminio_cubo'},resto:LIGA,roda:'_ex'},
 'biz125-2011-ks':{freios:freiosBizTambor,resto:{corTopo:'aluminio_cubo'}},'biz125-2011':{freios:freiosBizDisco,resto:{...LIGA,corTopo:'aluminio_cubo'},roda:'_ex'},
 'biz125-2018':{freios:freiosBizCBS,resto:{...LIGA,orelhas:OREC,corTopo:'aluminio_cubo',porcaEsq:true},roda:'_ex',roda2:'_es'},
 'biz125-2025-es':{freios:freiosBiz25ES,resto:R25},'biz125-2025':{freios:freiosBiz25EX,resto:{...LIGA,...R25,orelhas:ORE25,camara:false},roda:'_ex'}};
const M=MOTOS[id];if(!M)throw new Error('moto? '+Object.keys(MOTOS));
const antigo=le(new URL(`../../carenagens/${id.replace(/-(ks|es)$/,'')}.js`,import.meta.url)),{base,gira}=filtra(id,antigo.pecas);
const fr=M.freios({D,T,...M.freio}),re=restoBiz({...RESTO,...M.resto}),novas=[...fr.pecas,...re.pecas];
const pega=(n,novo)=>{const p=antigo.pecas.find(q=>q.id===n);if(!p)throw new Error('falta '+n);return {...p,id:novo||n}};
const feitas=[...novas.map(([id,mat,m,a])=>({id,mat,...acabamento(m,a)})),pega('r_pneu_diant'),pega('r_pneu_tras')];
for(const [n,f] of [['tambor_tras',FORRO],['tambor_tras__gasta',FORRO_GASTO]])feitas.push({id:'r_'+n,mat:'aco_escovado',...acabamento(giro(T,f[M.resto.tipoT||'tras'],130),34)});
if(/2025/.test(id)){feitas.push(pega('r_manete1',fr.tamborD?'r_manete_d':'r_manete_freio'),pega('r_manete-1','r_manete_e'),pega('r_abracadeira-1','r_suporte_manete_e'),pega('r_eixo_manete-1','r_pivo_manete_e'));if(fr.tamborD)feitas.push(pega('r_abracadeira1','r_suporte_manete_d'),pega('r_eixo_manete1','r_pivo_manete_d'));if(!fr.tamborD)feitas.push(pega('r_eixo_manete1','r_pivo_manete_d'))}
else if(fr.tamborD)feitas.push(pega(antigo.pecas.some(q=>q.id==='r_manete')?'r_manete':'r_manete1','r_manete_d'));
/* capa da corrente: a chapa comprida que cobre a corrente por cima, a mesma dos quatro modelos nas fotos */
{const g=le(new URL(`../../carenagens/${/2025/.test(id)?'biz125-2025':'biz125-2018'}.js`,import.meta.url),/^r_guarda_corrente$/).pecas[0];feitas.push({...g,id:'r_capa_corrente'})}
/* roda de liga: os raios e o aro das Carenagens, com o cubo daqui no meio */
if(M.roda){const {cuboBiz}=await import('./cubos-biz.mjs');for(const [suf,sai] of [[M.roda,''],...(M.roda2?[[M.roda2,'_raios']]:[])])for(const [n,o,t,r0] of [['diant',D,'disco',36],['tras',T,M.resto.tipoT||'tras',M.resto.tipoT?73:63]]){
  const a=pega(`r_roda_${n}${suf}`),pos=[...a.pos];for(let i=0;i<pos.length;i+=3){const x=pos[i]-o[0],y=pos[i+1]-o[1],r=Math.hypot(x,y);if(r<r0){pos[i]=o[0]+x*r0/r;pos[i+1]=o[1]+y*r0/r}}
  const c=acabamento(cuboBiz(t,o,false),34),k=pos.length/3;feitas.push({id:`r_roda_${n}${sai}`,mat:a.mat,pos:[...pos,...c.pos],nor:[...a.nor,...c.nor],uv:new Array((k+c.pos.length/3)*2).fill(0),idx:[...a.idx,...Array.from(c.idx,i=>i+k)]});
  const v=/2025/.test(id)?`r_valvula_${n[0]}`:`r_valvula_${n}`;feitas.push(pega(antigo.pecas.some(q=>q.id===v+suf)?v+suf:v,`r_valvula_${n}${sai}`))}}
const bases=[junta('base',base),junta('base_gira',gira)];
for(const p of feitas)if(!p.idx?.length||Array.from(p.pos).some(x=>!isFinite(x)))console.log('CONFERIR peça vazia ou com ponto inválido:',p.id);
{const v=new Set();for(const p of feitas){if(v.has(p.id))console.log('CONFERIR repetida',p.id);v.add(p.id)}}
if(process.env.SOLTAS)writeFileSync(process.env.SOLTAS,JSON.stringify([...feitas,...bases].filter(p=>!/__/.test(p.id)).map(p=>({id:p.id,mat:p.mat,pos:[...p.pos],nor:[...p.nor],idx:[...p.idx]}))));
else{mkdirSync(new URL(`../${id}/`,import.meta.url),{recursive:true});
if(!process.env.SO_FICHAS){const ao=await luz(feitas,bases),aoB=bases.map(B=>{const a=B.ao.map(x=>Math.max(x,120));delete B.ao;return a});
  empacota(id+'-freios',[...feitas,...bases],[...ao,...aoB],antigo.chao,/^nunca$/,/^nunca$/,new URL(`../${id}/modelo.js`,import.meta.url))}
const {grava,listaPastilhas}=await import('./fichas-biz.mjs');const l=listaPastilhas(id);if(l.length&&!process.env.SO_FICHAS){const {gravaLista}=await import('./pastilhas-soltas.mjs');await gravaLista(id,l,antigo.chao)}await grava(id,new Set(feitas.map(p=>p.id)),{fr,re,D,T,feitas})}
