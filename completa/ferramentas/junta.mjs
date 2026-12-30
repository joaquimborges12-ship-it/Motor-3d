// Junta tudo o que o site já tem sobre a Bros 160 de 2015 a 2017 na lista da Moto completa.
// Uso, na pasta do site: node completa/ferramentas/junta.mjs     Grava pecas.js e extras.js em completa/bros160-2015.
// Lê: carenagens/modelos.js, textos-pecas-160.js, freios/bros160-2015-semcbs/pecas.json, eletrica/bros160_2015 (nomes, em eletrica.json aqui do lado) e motor.js (motor.mjs).
// O que é só desta tela (sistemas, resumos, peças que faltavam, textos trocados) está em ajustes.mjs.
import {readFileSync,writeFileSync,existsSync} from 'node:fs';import {inflateRawSync,deflateRawSync} from 'node:zlib';
import A from './ajustes.mjs';
const FREIO='bros160-2015-semcbs',le=f=>readFileSync(f,'utf8'),janela=f=>{const w={};new Function('window',le(f))(w);return w};
const bloco=f=>Object.values(janela(f).CARENAGENS)[0],CAR=janela('carenagens/modelos.js').MODELOS.find(m=>m.id==='bros160-2015'),MOTOR=janela('completa/bros160-2015/motor.js').COMPLETA_MOTOR,PF=JSON.parse(le(`freios/${FREIO}/pecas.json`)),EL=JSON.parse(le('completa/ferramentas/eletrica.json'));
const nC=new Set(bloco('carenagens/bros160-2015.js').pecas.map(p=>p.id)),nF=new Set(bloco(`freios/${FREIO}/modelo.js`).pecas.map(p=>p.id).filter(n=>!/^base|__/.test(n))),nM=new Map(MOTOR.pecas.map(p=>[p.id,p]));
/* para onde cada carenagem sai: a mesma lista de carenagens.js */
const SAI=new Function('return '+le('carenagens/carenagens.js').match(/const SAI=(\{.*?\});/s)[1])();
const mm=s=>s.map(v=>Math.round(v*1000)),soma=(a,b)=>a.map((v,i)=>v+b[i]),lado=(s,l)=>l==='e'?[s[0],s[1],-s[2]]:s,falta=[];
const pecas=[],noAr=u=>{const [,a,id]=(u||'').match(/(freios|eletrica)\/index\.html\?moto=([\w-]+)/)||[];if(!a)return true;const l=le(a+'/motos.js').match(new RegExp("\\{id:'"+id+"'[^\\n]*"));return !!l&&!/previa/.test(l[0])},sis=Object.fromEntries(A.sistemas.map(s=>[s.id,{...s,...(!noAr(s.url)?{area:undefined,url:undefined}:{}),grupos:[]}]));
function poe(sistema,grupo,p){const S=sis[sistema];let g=S.grupos.find(g=>g.nome===grupo);if(!g)S.grupos.push(g={nome:grupo,pecas:[]});p.sis=sistema;p.id=sistema+'/'+p.id;const t=A.textos[p.id];if(t===null)return;if(A.dobraEstimada.includes(p.id))p.texto+=' O formato da dobra é estimado.';Object.assign(p,A.nomes[p.id]?{nome:A.nomes[p.id]}:{},t);
  for(const k in p)if(p[k]===undefined||p[k]==='')delete p[k];if(!Object.keys(p.malhas).length)falta.push('sem malha '+p.id);if(!p.texto)falta.push('sem texto '+p.id);if(pecas.some(q=>q.id===p.id))throw Error('repetida '+p.id);pecas.push(p);g.pecas.push(p.id)}
/* ---------- Códigos: só os anos de 2015 a 2017; o que muda com a cor fica na área Carenagens ---------- */
const anosDe=t=>{const n=t.match(/\d{4}/g).map(Number);return / a /.test(t)?[2015,2016,2017].filter(a=>a>=n[0]&&a<=n[1]):n.filter(a=>a>=2015&&a<=2017)},escreve=a=>a.length===3?'':a.length===2?(a[1]-a[0]===1?a.join(' e '):a.join(' e ')):a[0]+'';
const codigosDe=(l,lados)=>{l=(l||[]).filter(c=>anosDe(c.anos).length);if(!l.length||l.some(c=>c.cor))return undefined;return l.map(c=>[c.codigo,[lados&&c.lado?(c.lado==='d'?'direito':'esquerdo'):'',escreve(anosDe(c.anos))].filter(Boolean).join(', ')].filter(Boolean))};
/* ---------- Carenagens e o que elas mostram do resto da moto ---------- */
const nomesDe=p=>p.malhas.flatMap(n=>p.par?[n+'_d',n+'_e']:[n]).filter(n=>nC.has(n));
for(const p of [...CAR.pecas,...A.novas]){const onde=A.grupos[p.id]||A.grupos[p.grupo];if(!onde)continue;const [s,g,mais]=onde,base=mm((CAR.sai||{})[p.id]||p.sai||SAI[p.id]||[0,0,0]),malhas={};if(p.junto){const j=MOTOR.pecas.find(q=>q.x===p.junto).sai;base.forEach((v,i)=>base[i]=v+j[i])}
  for(const n of [...nomesDe(p),...(A.junto[p.id]||[])]){if(!nC.has(n)){falta.push('não há '+n);continue}malhas[n]=soma(lado(base,p.par&&n.endsWith('_e')?'e':''),mais||[0,0,0])}
  poe(s,g||p.grupo,{id:p.id,nome:p.nome,outros:p.outros,texto:p.texto,codigos:codigosDe(CAR.codigos[p.id],p.par),malhas,olha:p.dentro?1:undefined})}
/* ---------- Freios, relação, rodas, suspensão e direção: o 3D detalhado, sem freio combinado ---------- */
for(const q of PF.partes)for(const p of q.pecas){const [s,g]=A.partes[q.id],malhas={};for(const n of p.malhas)malhas[n]=(Array.isArray(p.sai)?p.sai:p.sai?.[n]||[0,0,0]).map(Math.round);
  /* a bengala esquerda é igual à direita: a mesma peça */if(q.id==='suspensao_dianteira')for(const n of p.malhas){const e=n.replace(/_d$/,'_e');if(nF.has(e))malhas[e]=malhas[n]}
  poe(s,g||q.nome,{id:(A.partes[q.id][2]||'')+p.id,nome:p.nome,outros:p.outros,texto:p.texto,dado:p.dado,codigos:p.codigo?[[p.codigo.replace(/ \(.*/,''),(p.codigo.match(/\((.*)\)/)||[])[1]].filter(Boolean)]:undefined,malhas,caminho:p.caminho})}
/* a mangueira vai com as duas peças em que prende */
for(const [id,[a,b]] of Object.entries(A.mangueiras)){const p=pecas.find(p=>p.id===id),de=x=>{const m=x&&pecas.find(p=>p.id===x).malhas;return m?Object.values(m)[0]:[0,0,0]};if(!p?.caminho){falta.push('sem caminho '+id);continue}p.pontas=[de(a),de(b)]}
/* ---------- Motor ---------- */
const limpa=t=>t.replace(/ ?(Aperto do (manual|parafuso): [\d,]+ N\.m\.|Solta, mede [\d,]+ mm\.|Novo, tem [^.]*mm\.|Medida( da rosca)?: [^.]*?mm\.)/g,'').replace(', com aperto de 14,5 N.m','').trim();
for(const c of janela('textos-pecas-160.js').PECAS)for(const i of c.itens){const x=i.ids.split(' ')[0],malhas={};for(const p of MOTOR.pecas)if(p.x===x||(x==='tb_corpo'&&p.id.startsWith('m_tb_batente')))malhas[p.id]=p.sai;
  const troca=A.doChassi[x];if(troca){const s=Object.values(malhas)[0];for(const k in malhas)delete malhas[k];for(const n of troca)malhas[n]=s}
  poe('motor',c.conjunto,{id:x,nome:i.n.replace(/^(5ª .*?) \(\d+ dentes\)/,'$1'),outros:i.outros,texto:/^rol_/.test(x)?i.t:limpa(i.t),malhas})}
/* ---------- Elétrica: ELETRICA=pasta de eletrica/bros160_2015, se ela não estiver no site ---------- */
const PE=process.env.ELETRICA||'eletrica/bros160_2015',EM=Object.values(janela(PE+'/modelo.js').CARENAGENS)[0],dadosE=Object.values(janela(PE+'/dados.js').ELETRICA)[0],eDaqui=n=>/^[cx]_/.test(n)&&!A.foraDaEletrica.test(n),nE=new Set([...EM.pecas.map(p=>p.id).filter(eDaqui),'fios','cabo_vela',...A.rabichos.map((_,i)=>'rabo'+i)]),usa=new Set();
for(const [g,l] of A.eletrica)for(const [id,malhas,sai,extra] of l){const c=EL.find(c=>c.id===id)||{},o={};for(const n0 of malhas)for(const n of n0.endsWith('*')?[...nE].filter(n=>n===n0.slice(0,-1)||n.startsWith(n0.slice(0,-1).replace(/_$/,'')+(n0.endsWith('_*')?'_':'__'))):[n0]){if(nE.has(n)){usa.add(n);o['e_'+n]=sai}else if(nC.has(n))o[n]=sai;else falta.push('elétrica: não há '+n)}
  const k=A.codigoEletrica[id];poe('eletrica',g,{id,nome:c.nome,texto:c.texto,onde:c.onde,codigos:k?codigosDe(CAR.codigos[k]):undefined,malhas:o,...extra})}
for(const n of nE)if(!usa.has(n))falta.push('elétrica sem dono: '+n);
/* extras.js: as peças da elétrica no formato das Carenagens, e cada fio como [cores, raio, pontos em décimos de mm] */
{const bin=inflateRawSync(Buffer.from(EM.bin,'base64')),blocos=[];let onde=0;const leva=(de,q)=>{blocos.push(bin.subarray(de,de+q));const e=onde;onde+=q;return e};
  /* o fio fora das capas, do lado da peça que sai com a carenagem, vira um pedaço à parte, para sumir com ela */
  const T0=dadosE.traco,perto=(q,c)=>c.pontos.some((b,i)=>{if(!i)return false;const a=c.pontos[i-1],d=b.map((v,e)=>v-a[e]),t=Math.max(0,Math.min(1,d.reduce((x,v,e)=>x+v*(q[e]-a[e]),0)/(d.reduce((x,v)=>x+v*v,0)||1)));return Math.hypot(...d.map((v,e)=>a[e]+v*t-q[e]))<c.raio+3}),dentro=q=>T0.capas.some(c=>perto(q,c));
  const corta=f=>{let l=T0.fios[f.id].pontos;const out=[];for(const lado of ['de','para']){const k=A.rabichos.findIndex(r=>r[0].test(f[lado]));if(k<0)continue;const q=lado==='de'?[...l].reverse():l;let i=q.length-1;while(i>0&&!dentro(q[i]))i--;if(i>=q.length-2)continue;out.push(['e_rabo'+k,q.slice(i)]);l=q.slice(0,i+1);if(lado==='de')l.reverse()}if(l.length>1)out.push([f.id==='f_cabo_vela'?'e_cabo_vela':'e_fios',l]);return out};
  const L=EM.pecas.filter(p=>usa.has(p.id)).map(p=>({...p,id:'e_'+p.id,p:leva(p.p,p.n*6),q:leva(p.q,p.n*3*(p.nf?2:1)),a:leva(p.a,p.n),...(p.u!==undefined?{u:leva(p.u,p.n*4)}:{}),i:leva(p.i,p.t*p.w)})),dez=l=>l.flat().map(x=>Math.round(x*10)),T=dadosE.traco;
  writeFileSync('completa/bros160-2015/extras.js','window.COMPLETA_EXTRAS='+JSON.stringify({pecas:L,fios:dadosE.dados.fios.filter(f=>T.fios[f.id]).flatMap(f=>corta(f).map(([n,l])=>[n,f.cores,T.fios[f.id].raio,dez(l)])),capas:T.capas.map(c=>[c.raio,dez(c.pontos)]),bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})+';\n')}
/* ---------- O motor por fora (r_motor_*, das Carenagens) aponta para a peça do motor inteiro ---------- */
const casca={...A.casca};for(const n of nC)if(/^r_motor_/.test(n)&&!casca[n]){const b=n.slice(8),m=[...nM.values()].find(p=>[b,b+'.0',b+'#0',b.replace(/(\d)$/,'.$1')].includes(p.id.slice(2)));if(m?.x)casca[n]='motor/'+m.x;else if(!/batente/.test(b))falta.push('casca sem dono '+n)}casca.r_motor_tb_batente='motor/tb_corpo';
const donos=new Set(pecas.flatMap(p=>Object.keys(p.malhas)));for(const n of [...nC,...nF])if(!donos.has(n)&&!casca[n]&&!A.semDono.includes(n)&&!A.saem.test(n))falta.push('ninguém é dono de '+n);
for(const p of pecas){for(const k of ['texto','nome','outros'])if(/CBS|combinad|2018|2019|202\d|LED|N\.m/.test(p[k]||''))falta.push('conferir '+p.id+': '+p[k]);delete p.caminho0}
const ordem=A.sistemas.map(s=>sis[s.id]);
writeFileSync('completa/bros160-2015/pecas.js','window.COMPLETA='+JSON.stringify({nome:'Bros 160',anos:'2015 a 2017',versao:'ESDD',cor:A.cor,freio:FREIO,escondeComMotor:A.escondeComMotor,repetidas:A.repetidas,encaixe:A.encaixe,saem:A.saem.source,rabichos:Object.fromEntries(A.rabichos.flatMap(([,c,m],i)=>[['e_rabo'+i,m],...[...nE].filter(n=>n===c||n.startsWith(c+'__')).map(n=>['e_'+n,m])])),soEletrica:[...nE].filter(n=>A.soEletrica.test(n)).map(n=>'e_'+n),casca,sistemas:ordem,pecas})+';\n');
console.log(ordem.map(s=>s.nome+' '+s.grupos.reduce((a,g)=>a+g.pecas.length,0)).join(', '));console.log(falta.join('\n'));
