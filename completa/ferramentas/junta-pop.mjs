// Junta tudo o que o site já tem sobre a Pop 110i de 2024 na lista da Moto completa. Uso, na pasta do site: node completa/ferramentas/junta-pop.mjs     Grava pecas.js e extras.js em completa/pop110-2024.
// Antes, se o motor mudou: motor-pop.mjs. Se mudou uma malha só desta tela: python3 completa/ferramentas/pop110/novas.py. Depois: versao.mjs. O que é só desta moto está em ajustes-pop110-2024.mjs.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import A from './ajustes-pop110-2024.mjs';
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
for(const c of janela('textos-pecas-110.js').PECAS)for(const i of c.itens){const x=i.ids.split(' ')[0],malhas={},m=A.motor[x]||[];for(const p of MOTOR.pecas)if(p.x===x)malhas[p.id]=p.sai;poe('motor',c.conjunto,{id:x,nome:m[0]||A.nomes['motor/'+x]||i.n,outros:i.outros,texto:m[1]||limpa(i.t),codigos:A.codigosMotor[x]?[[A.codigosMotor[x]]]:undefined,malhas});feitos.add(x)}
for(const x of xs)if(!feitos.has(x))falta.push('motor sem texto '+x);
/* ---------- Freios, relação, rodas, suspensão e direção ---------- */
for(const q of PF.partes)for(const p of q.pecas){const [s,g,pre='']=A.partes[q.id],id0=s+'/'+pre+p.id,t=A.textos[id0];if(t===null)continue;const malhas={};for(const n0 of p.malhas){const n=A.troca[n0]||n0;if(!nF.has(n)&&!(n0 in A.troca&&nC.has(n))){if(!A.foraDosFreios.test(n))falta.push('freios: não há '+n);continue}malhas[n]=(Array.isArray(p.sai)?p.sai:p.sai?.[n0]||[0,0,0]).map(Math.round);
    /* a bengala e o amortecedor do outro lado: mesmas peças */if(/^suspensao/.test(q.id)&&/_d$/.test(n)){const e=n.replace(/_d$/,'_e');if(nF.has(e)&&!p.malhas.includes(e))malhas[e]=q.id==='suspensao_dianteira'?malhas[n]:espelha(malhas[n],'e')}}
  const cods=(p.codigo||'').split(';').map(c=>c.trim().replace(/ \(.*/,'')).filter(c=>A.valem.includes(c)).map(c=>[c]),b={nome:A.nomes[id0]||p.nome,outros:p.outros,texto:p.texto,dado:p.dado,codigos:cods.length?cods:undefined,...t};
  const un=A.porLado[id0];if(!un){poe(s,g,{id:pre+p.id,...b,malhas});continue}
  for(const d of ['d','e'])poe(s,g,{id:pre+p.id+'_'+d,...b,nome:un+LADO[d],malhas:Object.fromEntries(Object.entries(malhas).filter(([n])=>ladoDe(n)===d))})}
/* ---------- O motor por fora (r_motor_*, de novas.js) aponta para a peça do motor inteiro ---------- */
const casca={...A.casca},donos=new Set(pecas.flatMap(p=>Object.keys(p.malhas)));for(const n of nC)if(/^r_motor_/.test(n)&&!donos.has(n)){const b='m_'+n.slice(8).replace(/__.*|_v16$/g,'').replace('.','#'),m=MOTOR.pecas.find(p=>p.id===b||p.id.startsWith(b+'#'));if(m)casca[n]='motor/'+m.x;else falta.push('casca sem dono '+n)}
for(const [n,id] of Object.entries(casca)){if(!pecas.some(p=>p.id===id))falta.push('casca '+n+' aponta para '+id);if(!nC.has(n))falta.push('casca que não há '+n)}
for(const n of [...nC,...nF])if(!donos.has(n)&&!casca[n]&&!partidas.includes(n))falta.push('ninguém é dono de '+n);
/* o que o 3D detalhado dos freios substitui: sai quando ele chega */
const simples=Object.keys(A.casca).filter(n=>nC.has(n)&&!nF.has(n)&&!/_pedal_/.test(n));
for(const p of pecas)for(const k of ['texto','nome','outros'])if(/N\.m|Biz|\?/.test(p[k]||''))falta.push('conferir '+p.id+': '+p[k]);
const ordem=A.sistemas.map(s=>sis[s.id]).filter(s=>s.grupos.length);
writeFileSync(PASTA+'pecas.js','window.COMPLETA='+JSON.stringify({moto:'pop110-2016',id:'pop110-2024',nome:'Pop 110i',anos:'2024',cor:A.cor,freio:FREIO,fora:A.fora.source,foraDosFreios:A.foraDosFreios.source,desloca:A.desloca,partidas,simples,pintar:[],escondeComMotor:[],repetidas:A.repetidas,encaixe:[],saem:'^$',rabichos:{},soEletrica:[],casca,sistemas:ordem,pecas})+';\n');
console.log(ordem.map(s=>s.nome+' '+s.grupos.reduce((a,g)=>a+g.pecas.length,0)).join(', '));console.log(falta.join('\n'));
