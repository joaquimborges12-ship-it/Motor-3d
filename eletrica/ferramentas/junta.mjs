// Junta os arquivos de uma moto para o site. Uso: node junta.mjs PASTA_DOS_DADOS (a que tem dados.json, fios.json e modelo.js)
// Grava eletrica/<id>.js (o 3D, sem mudança) e eletrica/<id>-dados.js (textos e linhas dos fios), e põe em motos.js o código de cada um, para o navegador não usar arquivo velho.
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {join} from 'node:path';
const pasta=process.argv[2],site=new URL('../',import.meta.url),le=n=>readFileSync(join(pasta,n),'utf8'),dados=JSON.parse(le('dados.json')),t=JSON.parse(le('fios.json')),id=dados.moto.id;
const curto=p=>p.map(v=>Math.round(v*10)/10),cada=(o,f)=>Object.fromEntries(Object.entries(o||{}).map(([k,v])=>[k,f(v)]));
const traco={fios:cada(t.fios,f=>({raio:f.raio,pontos:f.pontos.map(curto)})),emendas:cada(t.emendas,curto),pinos:cada(t.pinos,curto),capas:(t.capas||[]).map(c=>({raio:c.raio,pontos:c.pontos.map(curto)}))};
const saida={[id+'.js']:le('modelo.js'),[id+'-dados.js']:'(window.ELETRICA=window.ELETRICA||{})['+JSON.stringify(id)+']='+JSON.stringify({dados,traco})+';\n'};
for(const [n,s] of Object.entries(saida))writeFileSync(new URL(n,site),s);
const h=n=>createHash('sha256').update(saida[n]).digest('hex').slice(0,8),lista=new URL('motos.js',site);
writeFileSync(lista,readFileSync(lista,'utf8').replace(new RegExp(`(\\{id:'${id}',nome:'[^']*')[^}]*\\}`),`$1,v:'${h(id+'.js')}',vd:'${h(id+'-dados.js')}'}`));
console.log(id,Object.entries(saida).map(([n,s])=>n+' '+(s.length/1e6).toFixed(2)+' MB').join(', '));
