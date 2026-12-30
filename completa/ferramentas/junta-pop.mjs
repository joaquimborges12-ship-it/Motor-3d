// Junta tudo o que o site já tem sobre a Pop 110i de 2024 na lista da Moto completa. Uso, na pasta do site: node completa/ferramentas/junta-pop.mjs     Grava pecas.js e extras.js em completa/pop110-2024.
// Antes, se o motor mudou: motor-pop.mjs. Se mudou uma malha só desta tela: python3 completa/ferramentas/pop110/novas.py. Depois: versao.mjs. O que é só desta moto está em ajustes-pop110-2024.mjs.
import {readFileSync,writeFileSync} from 'node:fs';
import A from './ajustes-pop110-2024.mjs';import {fazExtras} from './extras.mjs';
const PASTA='completa/pop110-2024/',FREIO='pop110-2016',le=f=>readFileSync(f,'utf8'),janela=f=>{const w={};new Function('window',le(f))(w);return w},malhasDe=f=>Object.values(Object.values(janela(f))[0])[0].pecas||Object.values(janela(f))[0].pecas,falta=[];
const NOVAS=janela(PASTA+'novas.js').COMPLETA_NOVAS.pecas.map(p=>p.id),CAR=Object.values(janela('carenagens/pop110-2016.js').CARENAGENS)[0].pecas.map(p=>p.id).filter(n=>!A.fora.test(n)),FRE=Object.values(janela(`freios/${FREIO}/modelo.js`).CARENAGENS)[0].pecas.map(p=>p.id).filter(n=>!/^base|__/.test(n)&&!A.foraDosFreios.test(n));
const nC=new Set([...CAR,...NOVAS]),nF=new Set(FRE),MOTOR=janela(PASTA+'motor.js').COMPLETA_MOTOR,PF=JSON.parse(le(`freios/${FREIO}/pecas.json`));
const pecas=[],sis=Object.fromEntries(A.sistemas.map(s=>[s.id,{...s,grupos:[]}])),ladoDe=n=>(n.match(/_([de])(_|$)/)||[])[1],LADO={d:', lado direito',e:', lado esquerdo'},espelha=(s,l)=>l==='e'?[s[0],s[1],-s[2]]:s;
function poe(sistema,grupo,p){const S=sis[sistema];let g=S.grupos.find(g=>g.nome===grupo);if(!g)S.grupos.push(g={nome:grupo,pecas:[]});p.sis=sistema;p.id=sistema+'/'+p.id;
  for(const k in p)if(p[k]===undefined||p[k]===''||p[k]===null)delete p[k];if(!Object.keys(p.malhas).length){falta.push('sem malha '+p.id);return}if(!p.texto)falta.push('sem texto '+p.id);if(pecas.some(q=>q.id===p.id))throw Error('repetida '+p.id);pecas.push(p);g.pecas.push(p.id)}
const acha=(l,onde)=>l.flatMap(n=>{const r=n.endsWith('*')?[...onde].filter(x=>x.startsWith(n.slice(0,-1))):onde.has(n)?[n]:[];if(!r.length)falta.push('não há '+n);return r});
/* ---------- Carenagens, direção, chassi, filtro de ar e freio combinado ---------- */
for(const [s,g,id,nome,malhas,sai,texto,m={}] of A.pecas){const l=acha(malhas,new Set([...nC,...nF])),{lados,parte,codigos,textos,...resto}=m;
  if(!lados){poe(s,g,{id,nome,texto,codigos,...resto,malhas:Object.fromEntries(l.map(n=>[n,sai]))});continue}
  /* parte: os dois lados vêm numa malha só; cena.js separa pelo z (o final _d ou _e do nome) */
  for(const d of ['d','e'])poe(s,g,{id:id+'_'+d,nome:nome+LADO[d],texto:textos?.[d]||texto,codigos:Array.isArray(codigos)?codigos:codigos?.[d],...resto,malhas:Object.fromEntries(l.filter(n=>parte||ladoDe(n)===d).map(n=>[parte?n+'_'+d:n,espelha(sai,d)]))})}
const partidas=A.pecas.filter(p=>p[7]?.parte).flatMap(p=>p[4]);
/* ---------- Motor: textos-pecas-110.js, sem os apertos (os do manual ficam na área Motor) ---------- */
const limpa=t=>t.split(/(?<=\.)\s+/).filter(f=>!/Aperto|N\.m|aba Inje/.test(f)).join(' '),xs=new Set(MOTOR.pecas.map(p=>p.x)),feitos=new Set();
for(const c of janela('textos-pecas-110.js').PECAS)for(const i of c.itens){const x=i.ids.split(' ')[0],malhas={},m=A.motor[x]||[];for(const p of MOTOR.pecas)if(p.x===x)malhas[p.id]=p.sai;if(A.motorTroca[x]){const sai=Object.values(malhas)[0];for(const n in malhas)delete malhas[n];for(const n of A.motorTroca[x])malhas[n]=sai}poe('motor',c.conjunto,{id:x,nome:m[0]||A.nomes['motor/'+x]||i.n,outros:i.outros,texto:m[1]||limpa(i.t),codigos:A.codigosMotor[x]?[[A.codigosMotor[x]]]:undefined,malhas});feitos.add(x)}
for(const x of xs)if(!feitos.has(x))falta.push('motor sem texto '+x);
/* ---------- Freios, relação, rodas, suspensão e direção ---------- */
for(const q of PF.partes)for(const p of q.pecas){const [s,g,pre='']=A.partes[q.id],id0=s+'/'+pre+p.id,t=A.textos[id0];if(t===null)continue;const malhas={};for(const n0 of p.malhas){const n=A.troca[n0]||n0;if(!nF.has(n)&&!(n0 in A.troca&&nC.has(n))){if(!A.foraDosFreios.test(n))falta.push('freios: não há '+n);continue}malhas[n]=(Array.isArray(p.sai)?p.sai:p.sai?.[n0]||[0,0,0]).map(Math.round);
    /* a bengala e o amortecedor do outro lado: mesmas peças */if(/^suspensao/.test(q.id)&&/_d$/.test(n)){const e=n.replace(/_d$/,'_e');if(nF.has(e)&&!p.malhas.includes(e))malhas[e]=q.id==='suspensao_dianteira'?malhas[n]:espelha(malhas[n],'e')}}
  for(const n of A.mais[id0]||[])malhas[n]=espelha(Object.values(malhas)[0],ladoDe(n));
  const cods=(p.codigo||'').split(';').map(c=>c.trim().replace(/ \(.*/,'')).filter(c=>A.valem.includes(c)).map(c=>[c]),b={nome:A.nomes[id0]||p.nome,outros:p.outros,texto:p.texto,dado:p.dado,codigos:cods.length?cods:undefined,...t};
  const un=A.porLado[id0];if(!un){poe(s,g,{id:pre+p.id,...b,malhas});continue}
  for(const d of ['d','e'])poe(s,g,{id:pre+p.id+'_'+d,...b,nome:un+LADO[d],malhas:Object.fromEntries(Object.entries(malhas).filter(([n])=>ladoDe(n)===d))})}
/* ---------- Elétrica: eletrica/pop110 ---------- */
const separadas=new Set(partidas.flatMap(n=>[n+'_d',n+'_e'])),EM=Object.values(janela('eletrica/pop110/modelo.js').CARENAGENS)[0],dadosE=Object.values(janela('eletrica/pop110/dados.js').ELETRICA)[0],comp=dadosE.dados.componentes,nE=new Set([...EM.pecas.map(p=>p.id).filter(n=>/^[cx]_/.test(n)&&!A.foraDaEletrica.test(n)),'fios','cabo_vela',...A.rabichos.map(r=>'rabo_'+r[0])]),usa=new Set();
for(const [g,l] of A.eletrica)for(const [id,ms,sai,extra] of l){const c=comp.find(c=>c.id===id)||{},o={};
  for(const n0 of ms){const base=n0.replace(/\*$/,''),e=[...nE].filter(n=>n===n0||n0.endsWith('*')&&(base.endsWith('_')?n.startsWith(base):n===base||n.startsWith(base+'__')));if(e.length){for(const n of e){usa.add(n);o['e_'+n]=sai}continue}const m=n0.endsWith('*')?[...nC].filter(n=>n.startsWith(base)&&!partidas.includes(n)):nC.has(n0)||nF.has(n0)||separadas.has(n0)?[n0]:[];if(!m.length)falta.push('elétrica: não há '+n0);for(const n of m)o[n]=sai}
  for(const r of A.rabichos)if(r[3]===id){usa.add('rabo_'+r[0]);o['e_rabo_'+r[0]]=Object.values(o)[0]||sai}
  poe('eletrica',g,{id,nome:c.nome,texto:c.texto||c.funcao,onde:c.onde||c.local,malhas:o,...extra})}
for(const n of nE)if(!usa.has(n))falta.push('elétrica sem dono: '+n);
fazExtras({PASTA,EM,dadosE,A,usa,falta,direto:{ecm:'ecm',regulador_retificador:'regulador',injetor:'injetor',sensor_tp:'tp',sensor_eot:'eot',sensor_inclinacao:'inclinacao',dlc:'dlc',bomba_combustivel:'bomba',sensor_nivel:'bomba',rele_setas:'rele_setas',farol:'farol'}});
/* ---------- O motor por fora (r_motor_*, de novas.js) aponta para a peça do motor inteiro ---------- */
const casca={...A.casca},donos=new Set(pecas.flatMap(p=>Object.keys(p.malhas)));for(const n of nC)if(/^r_motor_/.test(n)&&!donos.has(n)){const b='m_'+n.slice(8).replace(/__.*|_v16$/g,'').replace('.','#'),m=MOTOR.pecas.find(p=>p.id===b||p.id.startsWith(b+'#'));if(m)casca[n]='motor/'+m.x;else falta.push('casca sem dono '+n)}
for(const [n,id] of Object.entries(casca)){if(!pecas.some(p=>p.id===id))falta.push('casca '+n+' aponta para '+id);if(!nC.has(n))falta.push('casca que não há '+n)}
for(const n of [...nC,...nF])if(!donos.has(n)&&!casca[n]&&!partidas.includes(n))falta.push('ninguém é dono de '+n);
/* o que o 3D detalhado dos freios substitui: sai quando ele chega */
const simples=Object.keys(A.casca).filter(n=>nC.has(n)&&!nF.has(n)&&!/_pedal_/.test(n));
for(const p of pecas)for(const k of ['texto','nome','outros'])if(/N\.m|Biz|\?/.test(p[k]||''))falta.push('conferir '+p.id+': '+p[k]);
/* quem prende o quê, para o Desmontar */
for(const [s,l] of Object.entries(A.prende))for(const [a,b] of Object.entries(l)){const p=pecas.find(p=>p.id===s+'/'+a),q=b.split(' ').map(x=>x.includes('/')?x:s+'/'+x);for(const id of [s+'/'+a,...q])if(!pecas.some(p=>p.id===id))falta.push('prende: não há '+id);if(p)p.prende=q}
const ordem=A.sistemas.map(s=>sis[s.id]).filter(s=>s.grupos.length);
writeFileSync(PASTA+'pecas.js','window.COMPLETA='+JSON.stringify({moto:'pop110-2016',id:'pop110-2024',nome:'Pop 110i',anos:'2024',cor:A.cor,diz:A.diz,freio:FREIO,fora:A.fora.source,foraDosFreios:A.foraDosFreios.source,desloca:A.desloca,partidas,simples,pintar:A.pintar,clareia:A.clareia,estreita:A.estreita,recolhe:A.recolhe,avessos:A.avessos,escondeComMotor:[],repetidas:A.repetidas,encaixe:[],saem:A.saem.source,rabichos:Object.fromEntries(A.rabichos.map(r=>['e_rabo_'+r[0],r[4].replace('MOTOR:','m_')])),soEletrica:[...nE].filter(n=>A.soEletrica.test(n)).map(n=>'e_'+n),casca,sistemas:ordem,pecas})+';\n');
console.log(ordem.map(s=>s.nome+' '+s.grupos.reduce((a,g)=>a+g.pecas.length,0)).join(', '));console.log(falta.join('\n'));
