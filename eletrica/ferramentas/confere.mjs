// Confere nomes, cores, fontes e pontos de uma moto da área Elétrica. Uso: node eletrica/ferramentas/confere.mjs pop110
import {readFileSync,existsSync} from 'node:fs';
const p=new URL('../'+process.argv[2]+'/',import.meta.url),j=n=>existsSync(new URL(n,p))?JSON.parse(readFileSync(new URL(n,p),'utf8')):null;
const d=j('dados.json'),g=j('fios.json');let erros=0;const e=t=>{erros++;console.log('-',t)};
if(!d){console.log('Falta dados.json');process.exit(1)}
const mapa=(l,t)=>{const m=new Map();for(const x of l||[]){if(!/^[a-z0-9_]+$/.test(x.id))e(`${t}: id fora da regra: ${x.id}`);if(m.has(x.id))e(`${t}: id repetido: ${x.id}`);m.set(x.id,x)}return m};
const C=mapa(d.componentes,'componente'),K=mapa(d.conectores,'conector'),E=mapa(d.emendas,'emenda'),F=mapa(d.fios,'fio');mapa(d.circuitos,'circuito');mapa(d.testes,'teste');
const CORES=new Set('preto branco vermelho verde azul azul_claro verde_claro amarelo laranja marrom rosa cinza violeta'.split(' '));
const ponta=(t,onde)=>{if(E.has(t))return;const [a,b]=String(t).split('.'),c=C.get(a),k=K.get(a);if(!c&&!k)return e(`${onde}: ponta desconhecida "${t}"`);if(!b)return e(`${onde}: falta o pino em "${t}"`);if(c&&!(c.pinos||[]).map(String).includes(b))e(`${onde}: ${a} não tem o pino "${b}"`);if(k&&!(+b>=1&&+b<=k.vias))e(`${onde}: ${a} não tem a via ${b}`)};
for(const f of F.values()){ponta(f.de,f.id);ponta(f.para,f.id);for(const c of f.cores||[])if(!CORES.has(c))e(`${f.id}: cor "${c}" fora da lista`);if(!f.cores?.length)e(`${f.id}: sem cor`);for(const k of f.passa||[])if(!K.has(k))e(`${f.id}: passa por conector desconhecido ${k}`);if(!f.fonte&&!f.estimado)e(`${f.id}: sem fonte`)}
for(const k of K.values()){if(k.componente&&!C.has(k.componente))e(`${k.id}: componente desconhecido`);for(const x of k.pinos||[])if(x.fio&&!F.has(x.fio))e(`${k.id}: fio desconhecido ${x.fio}`)}
for(const c of d.circuitos||[])for(const [i,s] of c.passos.entries()){for(const a of s.acende||[])if(!C.has(a)&&!K.has(a))e(`${c.id} passo ${i+1}: componente desconhecido ${a}`);for(const f of s.fios||[]){if(!F.has(f.id))e(`${c.id} passo ${i+1}: fio desconhecido ${f.id}`);if(!f.sinal&&!f.alternada&&![1,-1].includes(f.sentido))e(`${c.id} passo ${i+1}: ${f.id} sem sentido`)}}
for(const m of d.modulo?.pinos||[])if(m.fio&&!F.has(m.fio))e(`módulo pino ${m.n}: fio desconhecido ${m.fio}`);
for(const t of d.testes||[]){ponta(t.vermelha,t.id);ponta(t.preta,t.id);if(!t.esperado)e(`${t.id}: sem valor esperado`);if(!t.fonte&&!t.estimado)e(`${t.id}: sem fonte`)}
if(g){for(const id of F.keys())if(!g.fios?.[id])e(`3D: falta a linha do fio ${id}`);for(const [id,f] of Object.entries(g.fios||{})){if(!F.has(id))e(`3D: fio que não está nos dados: ${id}`);if(!(f.pontos?.length>1))e(`3D: ${id} sem pontos`);if(f.pontos?.flat().some(v=>!Number.isFinite(v)))e(`3D: ${id} com número inválido`)}
  for(const t of d.testes||[])for(const x of [t.vermelha,t.preta])if(!g.pinos?.[x]&&!g.emendas?.[x])e(`3D: falta o ponto do pino ${x} (${t.id})`)}
if(existsSync(new URL('modelo.js',p))){const ids=new Set([...readFileSync(new URL('modelo.js',p),'utf8').matchAll(/"id":"([cx]_[a-z0-9_]+?)(?:__[a-z0-9_]+)?"/g)].map(m=>m[1]));for(const c of C.keys())if(!ids.has('c_'+c))e(`3D: falta a peça c_${c}`);for(const k of K.keys())if(!ids.has('x_'+k))e(`3D: falta a peça x_${k}`)}
console.log(`${C.size} componentes, ${K.size} conectores, ${F.size} fios, ${(d.circuitos||[]).length} circuitos, ${(d.testes||[]).length} testes. ${erros?erros+' problemas':'Tudo certo'}`);process.exit(erros?1:0);
