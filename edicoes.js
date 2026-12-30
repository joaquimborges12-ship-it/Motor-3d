/* Nomes e localizações mudados na aba Peças e na Moto completa. Ficam guardados só neste navegador.
   O nome original está em textos-pecas.js e a localização original em locais-pecas.js. */
(function(){
'use strict';
const CHAVE='motor3d-edicoes',moto=(window.COMPLETA||window.MOTO).id,locais=(window.LOCAIS||{})[moto]||{};
const objeto=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};
const le=()=>{try{return objeto(JSON.parse(localStorage.getItem(CHAVE)))}catch(e){return {}}};
const grava=t=>{try{localStorage.setItem(CHAVE,JSON.stringify(t));return true}catch(e){return false}};
const minha=x=>objeto(objeto(le()[moto])[x.id]),texto=v=>typeof v==='string';
window.EDICOES={
  nome(x){const e=minha(x);return texto(e.n)&&e.n||x.original},
  local(x){const e=minha(x);return texto(e.l)?e.l:locais[x.id]||''},
  mudou(x){return Object.keys(minha(x)).length>0},
  // Guarda só o que é diferente do original. Devolve false se o navegador não deixar guardar.
  salva(x,nome,local){const t=le(),m=t[moto]=objeto(t[moto]),e={};nome=nome.trim();local=local.trim();
    if(nome&&nome!==x.original)e.n=nome;if(local!==(locais[x.id]||''))e.l=local;
    if(Object.keys(e).length)m[x.id]=e;else delete m[x.id];return grava(t)},
  volta(x){const t=le();delete objeto(t[moto])[x.id];return grava(t)},
  copia(){return JSON.stringify({tipo:CHAVE,motos:le()},null,1)},
  // Junta a cópia com o que já existe aqui; na mesma peça vale a cópia. Devolve quantas peças entraram.
  abre(arquivo){const c=JSON.parse(arquivo);if(!c||c.tipo!==CHAVE)throw Error('outro arquivo');const t=le();let n=0;
    for(const m of Object.keys(objeto(c.motos)).filter(m=>/^[a-z0-9-]+$/.test(m))){const de=objeto(objeto(c.motos)[m]);for(const id of Object.keys(de)){const v=objeto(de[id]),e={};if(texto(v.n)&&v.n)e.n=v.n;if(texto(v.l))e.l=v.l;
      if(Object.keys(e).length){(t[m]=objeto(t[m]))[id]=e;n++}}}
    if(!grava(t))throw Error('sem espaço');return n}
};
})();
