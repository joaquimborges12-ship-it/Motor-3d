// Prepara uma moto para a tela. Uso: node eletrica/ferramentas/junta.mjs pop110
// Lê <moto>/dados.json (textos, fios e testes) e <moto>/fios.json (as linhas dos fios) e grava <moto>/dados.js. Põe em motos.js o código de cada arquivo, para o navegador não usar um antigo guardado.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
const id=process.argv[2],pasta=new URL(`../${id}/`,import.meta.url),le=n=>readFileSync(new URL(n,pasta),'utf8'),dados=JSON.parse(le('dados.json')),t=JSON.parse(le('fios.json'));
const curto=p=>p.map(v=>Math.round(v*10)/10),cada=(o,f)=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,f(v)]));
const traco={fios:cada(t.fios,f=>({raio:f.raio,pontos:f.pontos.map(curto)})),emendas:cada(t.emendas,curto),pinos:cada(t.pinos,curto),capas:(t.capas||[]).map(c=>({raio:c.raio,pontos:c.pontos.map(curto)})),...(t.luvas?{luvas:t.luvas.map(c=>({fios:c.fios,raio:c.raio,pontos:c.pontos.map(curto)}))}:{})};
/* número e unidade não se separam no fim da linha: "10 A" */
const texto=JSON.stringify({dados,traco}).replace(/(\d) (A|Ah|V|W|Ω)(?![\wÀ-ú])/g,'$1\u00a0$2');
writeFileSync(new URL('dados.js',pasta),`(window.ELETRICA=window.ELETRICA||{})[${JSON.stringify(id)}]=${texto};\n`);
const h=n=>createHash('sha256').update(le(n)).digest('hex').slice(0,8),lista=new URL('../motos.js',import.meta.url);
/* troca só os dois códigos: os outros campos da moto são escritos à mão */
writeFileSync(lista,readFileSync(lista,'utf8').replace(new RegExp(`(\\{id:'${id}',[^}]*?)(?:,v:'[^']*')?(?:,vd:'[^']*')?\\}`),`$1,v:'${h('modelo.js')}',vd:'${h('dados.js')}'}`));
