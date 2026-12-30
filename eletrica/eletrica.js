/* Tela Elétrica: a lista de circuitos, o caminho da corrente, os testes e os conectores. Todo texto vem de <moto>/dados.json; aqui só há o que é da tela.
   O endereço diz o que está aberto, e a volta do navegador fecha uma camada por vez:
     #carga              o circuito          #carga/f_bateria    um fio ou peça dele      #carga/testes/t_x   um teste
     #modulo  #con_x     um conector         #con_x/3            um pino dele
     #ver/bateria        uma peça ou fio, fora de circuito       #ver/f_a,f_b             vários fios juntos */
(()=>{'use strict';
const $=s=>document.querySelector(s),painel=$('#painel'),palco=$('#palco'),pequena=matchMedia('(max-width:860px) and (min-height:481px),(max-width:559px)');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const moto=MOTOS_ELETRICA.find(m=>m.id===new URLSearchParams(location.search).get('moto'))||MOTOS_ELETRICA[0];
document.title='Elétrica da '+moto.nome;$('#nome-moto').textContent='Elétrica da '+moto.nome+', '+moto.anos;$('#moto-aberta').textContent=moto.nome+', '+moto.anos;
/* Com mais de uma moto, o nome em cima vira o botão de troca, como nas Carenagens */
if(MOTOS_ELETRICA.length>1){const b=document.createElement('button'),janela=$('#troca');b.type='button';b.className='trocar';const nome=document.createElement('span'),parte=(tag,t,c)=>{const e=document.createElement(tag);e.textContent=t;if(c)e.className=c;nome.append(e)};b.append(nome);
  /* no celular, o nome sem a versão, e os anos embaixo */
  parte('em',moto.nome,'longo');parte('em',moto.topo||modeloDaEletrica(moto),'curto');parte('i',', ');parte('small',moto.anos);b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','Trocar moto, agora '+moto.nome+', '+moto.anos);$('#moto-aberta').replaceWith(b);
  const motos=$('#troca .passos');cartoesDaEletrica(motos,{titulo:$('#troca-titulo'),atual:moto});
  b.onclick=()=>{janela.showModal();motos.mostraAtual()};$('#troca-fecha').onclick=()=>janela.close();janela.onclick=e=>{if(e.target===janela||e.target.closest('[aria-current]')&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();janela.close()}}}

let D,peca,con,fio,emenda,circuitos,cena,nomes,versaoVista=null;
const NOME_COR={azul_claro:'azul claro',verde_claro:'verde claro'},nomeCor=c=>NOME_COR[c]||c,maiuscula=t=>t[0].toUpperCase()+t.slice(1);
/* Quando o manual não diz a cor (cor_estimada), a tela não inventa uma: mostra o que o fio é */
const semCor=f=>f.grosso?'Cabo grosso':'Fio sem cor no manual',corDoFio=f=>f.cor_estimada?semCor(f):maiuscula(nomeCor(f.cores[0]))+(f.cores[1]?' com listra '+nomeCor(f.cores[1]).replace(/o$/,'a'):'');
const fioCom=f=>(f.cor_estimada?'':'fio ')+corDoFio(f).toLowerCase(),mesmaCor=(a,b)=>corDoFio(a)===corDoFio(b);
const tinta=f=>`style="--a:${cena.CORES[f.cores[0]]};--b:${cena.CORES[f.cores[1]||f.cores[0]]}"`;
/* "o relé de partida", "a bateria", "os terminais do freio": o artigo sai da primeira palavra do nome */
const comArtigo=t=>(/^(Bateria|Bobina|Vela|Bomba|Luz|Iluminação|Lanterna|Lâmpada|Seta|Buzina|Unidade|Válvula|Caixa|Chave|Tomada)\b/.test(t)?'a ':/^(Terminais|Interruptores|Fusíveis|Conectores)\b/.test(t)?'os ':'o ')+t[0].toLowerCase()+t.slice(1);
const semParenteses=t=>t.replace(/ \(.*\)/,'');
/* "bateria.mais" → "Bateria, positivo"; "ecm.12" → "Módulo, pino 12, fio amarelo". Quando a numeração do conector não é a do manual (nota), vale só a cor do fio */
const PINO={mais:'positivo',menos:'negativo',terra:'terra',sinal:'sinal',comando:'comando',entrada:'entrada',saida:'saída'};
function ponta(t,comCor,qual){if(emenda.has(t))return emenda.get(t).nome;const [a,b]=t.split('.'),k=con.get(a),c=peca.get(a);if(!k&&!c)return t;
  const f=comCor&&(fio.get(qual)||fio.get(k?.pinos?.find(p=>+p.n===+b)?.fio)||D.fios.find(f=>f.de===t||f.para===t));
  const n=k?(k.nota&&f?'':'pino '+b):/^\d+$/.test(b)?'pino '+b:c.pinos.length>1&&PINO[b]||'';
  return [semParenteses((k||c).nome).replace(/, \d+ vias?$/,''),a==='terra_chassi'?'':n,f&&a!=='bateria'&&a!=='terra_chassi'?fioCom(f):''].filter(Boolean).join(', ')}
/* O conector e o número por onde um fio entra numa peça */
function encaixe(t,f){const [a,b]=t.split('.');if(con.has(a))return {k:con.get(a),n:b};for(const k of D.conectores)if(k.componente===a){const p=k.pinos?.find(p=>p.pino===t||p.fio===f.id);if(p)return {k,n:p.n}}}

/* ---------- Pedaços da tela ---------- */
const DESENHOS={partida:'<path d="M12 3v9M6.5 6.5a8 8 0 1 0 11 0"/>',carga:'<path d="M4 8h16v11H4zM7 8V5h3v3M14 8V5h3v3M8 13h3M14.5 11.5v3M13 13h3"/>',ignicao:'<path d="M13 2 5 14h6l-1 8 8-12h-6z"/>',injecao:'<path d="M9 3h6v6l-2 3v3h-2v-3L9 9zM8 20l1-2M12 21v-2M16 20l-1-2"/>',farol:'<path d="M9 5a7 7 0 1 0 0 14c3 0 4-3 4-7s-1-7-4-7zM17 7l4-1M17 12h4M17 17l4 1"/>',setas:'<path d="M10 6 3 12l7 6v-4h11v-4H10z"/>',buzina:'<path d="M4 10v4h4l6 5V5l-6 5zM18 9q2 3 0 6"/>',freio:'<path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v5M12 16v.5"/>',modulo:'<path d="M5 6h14v12H5zM8 18v3M12 18v3M16 18v3M8 3v3M12 3v3M16 3v3"/>',outro:'<path d="M4 12h5l2-5 3 10 2-5h4"/>'};
const desenho=id=>`<svg viewBox="0 0 24 24" aria-hidden="true">${DESENHOS[id]||DESENHOS[Object.keys(DESENHOS).find(k=>id.startsWith(k))]||DESENHOS.outro}</svg>`;
const volta=t=>`<button type="button" class="volta" data-volta><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>${t}</button>`;
const linhaDe=(vai,des,nome,sub)=>`<li><a href="#${vai}">${des}<span><strong>${esc(nome)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</span><i class="seta" aria-hidden="true"></i></a></li>`;
const amostra=f=>`<span class="amostra" ${tinta(f)}></span>`;
/* "Módulo" na injetada, "Módulo de ignição" na carburada */
const nomeDoModulo=()=>semParenteses(peca.get(D.modulo.componente)?.nome||'Módulo');
const temModulo=()=>D.modulo?.pinos?.length;
const aviso=()=>D.exemplo?'<p class="exemplo">Dados de exemplo, só para montar a tela. Não use na moto.</p>':'';
function detalheFio(f){const passa=(f.passa||[]).map(k=>`<a href="#${k}">${esc(con.get(k).nome)}</a>`).join(', ');
  const lado=t=>{const e=encaixe(t,f);return esc(ponta(t))+(e?` <a href="#${e.k.id}/${e.n}">Ver no conector</a>`:'')};
  return `${f.funcao?`<p>${esc(f.funcao)}</p>`:''}<dl><dt>De</dt><dd>${lado(f.de)}</dd><dt>Para</dt><dd>${lado(f.para)}</dd>${passa?`<dt>Passa por</dt><dd>${passa}</dd>`:''}</dl>`}
function detalhePeca(c){let ks=D.conectores.filter(k=>k.componente===c.id);
  /* sem conector próprio: os que ficam no cabo dela */
  if(!ks.length){const nela=D.fios.filter(f=>[f.de,f.para].some(t=>t.split('.')[0]===c.id)),n=new Set(nela.flatMap(f=>[...(f.passa||[]),f.de.split('.')[0],f.para.split('.')[0]]));ks=D.conectores.filter(k=>n.has(k.id)).slice(0,2)}
  return `<p>${esc(c.texto)}</p>${c.onde?`<dl><dt>Onde fica</dt><dd>${esc(c.onde)}</dd></dl>`:''}${ks.map(k=>`<p><a href="#${k.id}">${ks.length>1?esc(k.nome):'Ver o conector'}</a></p>`).join('')}`}

/* ---------- O caminho da corrente: peça, fio, peça... montado a partir dos passos do circuito ----------
   Trechos seguidos da mesma cor, que só se encontram numa emenda, viram uma linha só. O que já apareceu no circuito não se repete. */
const dono=t=>{const a=t.split('.')[0];return con.get(a)?.componente||a};
function caminho(c){if(c.lista)return c.lista;const l=[],usados=new Set(),numero=new Map();
  for(const p of c.passos){let nota=p.texto,resta=(p.fios||[]).filter(f=>!usados.has(f.id)).map(x=>{const f=fio.get(x.id);return {...x,f,sai:x.sentido<0?f.para:f.de,chega:x.sentido<0?f.de:f.para}});
    const poe=x=>{if(nota)x.nota=nota;nota='';l.push(x)},tira=x=>resta.splice(resta.indexOf(x),1);
    const no=a=>{if(!numero.has(a))numero.set(a,numero.size+1);poe({peca:a,n:numero.get(a)})};
    /* um trecho inteiro, a partir do fio x, até a próxima peça ou emenda de outra cor */
    const trecho=x=>{const de=dono(x.sai);if(!emenda.has(x.sai)&&l.findLast(q=>q.peca)?.peca!==de&&!l.some(q=>q.ids?.length&&q.chega===x.sai&&q===l.at(-1)))no(de);
      const g={...x,fio:x.id,ids:[x.id],ate:x.chega};tira(x);
      for(let y;emenda.has(g.ate)&&(y=resta.find(q=>q.sai===g.ate&&mesmaCor(q.f,x.f)));){g.ids.push(y.id);g.ate=y.chega;tira(y)}
      g.ids.forEach(i=>usados.add(i));poe(g);if(emenda.has(g.ate))segue(g.ate)};
    const segue=de=>{let x;while((x=resta.find(q=>q.sai===de||dono(q.sai)===de)))trecho(x)};
    /* fio que chega na peça vindo de fora do passo (de uma emenda, por exemplo) entra antes dela */
    const chegaEm=(x,a)=>{let ate=x.chega;for(let y,n=0;dono(ate)!==a&&!p.acende.includes(dono(ate))&&n<9&&(y=resta.find(q=>dono(q.sai)===dono(ate)));n++)ate=y.chega;return dono(ate)===a};
    /* a peça que fechou o passo anterior não se repete: a frase nova entra nela */
    for(const a of p.acende||[]){for(let x;(x=resta.find(q=>!p.acende.includes(dono(q.sai))&&!resta.some(y=>dono(y.chega)===dono(q.sai))&&chegaEm(q,a)));)trecho(x);const fim=l.at(-1);if(fim?.peca===a){fim.nota=[fim.nota,nota].filter(Boolean).join(' ');nota=''}else if(nota||l.findLast(x=>x.peca)?.peca!==a)no(a);segue(a)}
    while(resta.length){const x=resta[0];segue(x.sai)}
  }
  /* diz as pontas quando o fio não liga as duas peças vizinhas na lista */
  const nome=t=>{const a=dono(t);return emenda.has(t)?'':semParenteses((peca.get(a)||con.get(a)).nome).replace(/, \d+ vias?$/,'')};
  l.forEach((x,i)=>{if(!x.fio)return;const a=nome(x.sai),b=nome(x.ate),antes=l.slice(0,i).findLast(q=>q.peca)?.peca,depois=l[i+1]?.peca;if(!x.nota&&b&&depois!==dono(x.ate))x.nota=antes===dono(x.sai)||!a?'Até '+comArtigo(b):'D'+comArtigo(a)+' até '+comArtigo(b)});
  return c.lista=l}
/* Os conectores por onde um fio passa e o da peça em cada ponta: acesos junto com ele, para o fio não parecer solto */
const conectoresDe=f=>f?[...(f.passa||[]),...D.conectores.filter(k=>[f.de,f.para].some(t=>[k.id,k.componente].includes(dono(t)))&&(dono(f.de)===k.id||dono(f.para)===k.id||(k.pinos||[]).some(p=>p.fio===f.id))).map(k=>k.id)]:[];
const aceso=c=>{const fios=new Map(c.passos.flatMap(p=>p.fios||[]).map(x=>[x.id,x]));return {pecas:new Set([...caminho(c).filter(x=>x.peca).map(x=>x.peca),...[...fios.keys()].flatMap(id=>conectoresDe(fio.get(id)))]),fios}};
/* O item da lista que tem esta peça ou este fio */
const itemDe=(c,id)=>caminho(c).find(x=>x.peca===id||x.ids?.includes(id));
/* A letra grande é para número com unidade; frase fica menor */
const ehNumero=t=>/\d/.test(t)&&t.length<=22;
const testesDe=c=>D.testes.filter(t=>t.circuito===c.id);

/* ---------- Telas do painel ---------- */
function telaLista(){painel.innerHTML=`${aviso()}<h2>Elétrica da ${esc(moto.nome)}</h2><p>Escolha um circuito para ver por onde a corrente passa.</p><ul class="lista">${circuitos.map(c=>linhaDe(c.id,desenho(c.id),c.nome,c.resumo)).join('')}${temModulo()?linhaDe('modulo',desenho('modulo'),nomeDoModulo(),'O que chega e o que sai, pino por pino'):''}</ul>${D.moto.nota?`<p class="fraco">${esc(D.moto.nota)}</p>`:''}`;
  cena.pinta(null,null);nomes.poe([])}
/* O passo da lista debaixo do mouse. No toque, o passo aberto já fica destacado */
let destaca=null,passo=null,solta=0;
const passa=id=>{clearTimeout(solta);if(id===passo||!destaca)return;if(id){passo=id;destaca(id)}else solta=setTimeout(()=>{passo=null;destaca?.(null)},80)};
painel.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')passa(e.target.closest('.caminho [data-item]')?.dataset.item||null)});
painel.addEventListener('pointerleave',()=>passa(null));
function telaCircuito(c,aba,item){const testes=testesDe(c),L=caminho(c),emTeste=aba==='testes'&&testes.length;let corpo;const luz=aceso(c);
  if(emTeste){const t=testes.find(t=>t.id===item)||testes[0];
    corpo=`<div class="testes">${testes.map(x=>`<section class="teste"><h3><button type="button" data-teste="${x.id}" aria-expanded="${x===t}">${esc(x.nome)}<i aria-hidden="true"></i></button></h3>${x===t?`<div>${x.aviso?`<p class="cuidado">${esc(x.aviso)}</p>`:''}<p class="valor${ehNumero(x.esperado)?'':' frase'}">${esc(x.esperado)}</p><ul class="onde"><li class="vermelha">Ponta vermelha: ${esc(ponta(x.vermelha,1,x.fio_vermelha))}</li><li class="preta">Ponta preta: ${esc(ponta(x.preta,1,x.fio_preta))}</li></ul>${x.escala?`<p>Multímetro em ${esc(x.escala[0].toLowerCase()+x.escala.slice(1))}.</p>`:''}${x.preparo?.length?`<ul class="antes">${x.preparo.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}${x.porque?`<p class="fraco">${esc(x.porque)}</p>`:''}</div>`:''}</section>`).join('')}</div>`;
    /* medindo, a corrente não anda: muitos testes são com a chave desligada */for(const [k,v] of luz.fios)luz.fios.set(k,{...v,parado:true});cena.pinta(luz,null);nomes.poe([]);mostraPontas(t)}
  else{const it=item&&itemDe(c,item);corpo=`<ol class="caminho">${L.map((x,i)=>{const id=x.peca||x.fio,eu=x===it,o=x.peca?peca.get(id)||con.get(id):fio.get(id);
      return x.peca?`<li class="peca${eu?' este':''}"><button type="button" data-item="${id}" aria-expanded="${eu}"><i>${x.n}</i><strong>${esc(semParenteses(o.nome))}</strong>${x.nota?`<small>${esc(x.nota)}</small>`:''}</button>${eu?`<div class="mais">${detalhePeca(o)}</div>`:''}</li>`
        :`<li class="fio${eu?' este':''}" ${tinta(o)}><button type="button" data-item="${id}" aria-expanded="${eu}"><strong>${corDoFio(o)}</strong>${x.nota?`<small>${esc(x.nota)}</small>`:''}</button>${eu?`<div class="mais">${detalheFio({...o,de:x.sai,para:x.ate})}</div>`:''}</li>`}).join('')}</ol>`;
    const foco=it&&new Set(it.ids||D.fios.filter(f=>dono(f.de)===it.peca||dono(f.para)===it.peca).map(f=>f.id));const sel=it?.ids||item||null;cena.pinta(luz,sel,foco);const vistos=new Set();nomes.poe(L.filter(x=>x.peca&&!vistos.has(x.peca)&&vistos.add(x.peca)).map(x=>({id:x.peca,nome:semParenteses((peca.get(x.peca)||con.get(x.peca)).nome).replace(/, \d+ vias?$/,'')})));
    const pontas=x=>x?x.peca?[x.peca]:[dono(x.sai),dono(x.ate)]:[],base=pontas(it);nomes.destaca(base);
    destaca=id=>{const x=id&&itemDe(c,id);cena.pinta(luz,x?[].concat(sel||[],x.ids||x.peca||x.fio):sel,foco);nomes.destaca(x?pontas(x):base)}}
  painel.innerHTML=`${volta('Todos os circuitos')}${aviso()}<h2>${esc(c.nome)}</h2><p>${esc(c.resumo)}</p>${testes.length?`<div class="vistas" role="group" aria-label="O que ver do circuito"><button type="button" data-aba="" aria-pressed="${!emTeste}">Caminho</button><button type="button" data-aba="testes" aria-pressed="${!!emTeste}">Testes</button></div>`:''}${corpo}`}
function telaConector(id,n){const mod=id==='modulo',k=mod?{...con.get(D.modulo.conector||D.modulo.pinos[0].conector),...D.modulo,nome:nomeDoModulo()}:con.get(id),info=new Map((k.pinos||[]).map(p=>[+p.n,p])),vias=k.vias||Math.max(...info.keys());
  if(D.modulo&&id===D.modulo.conector)for(const p of D.modulo.pinos)info.set(+p.n,p);
  /* linhas: os números na posição que o manual mostra. Sem isso, em ordem, em até três fileiras */
  const porLinha=Math.ceil(vias/(vias>20?3:vias>3?2:1)),linhas=k.linhas||Array.from({length:Math.ceil(vias/porLinha)},(_,l)=>Array.from({length:Math.min(porLinha,vias-l*porLinha)},(_,i)=>l*porLinha+i+1)),p=info.get(+n),f=p&&fio.get(p.fio),vazios=linhas.flat().filter(q=>q&&!info.get(q)?.fio),nota=con.get(k.id)?.nota;
  painel.innerHTML=`${volta('Voltar')}${aviso()}<h2>${esc(k.nome)}</h2><p>${k.vista?esc(maiuscula(semParenteses(k.vista)))+'. ':''}Toque em um pino para ver o fio na moto.</p><div class="pinos" style="--n:${Math.max(...linhas.map(l=>l.length))}">${linhas.map(l=>`<div>${l.map(q=>{if(!q)return '<span></span>';const w=fio.get(info.get(q)?.fio);return w?`<button type="button" data-pino="${q}" aria-pressed="${q===+n}" aria-label="Pino ${q}, ${corDoFio(w).toLowerCase()}" ${tinta(w)}>${q}</button>`:`<button type="button" disabled aria-label="Pino ${q}, sem fio">${q}</button>`}).join('')}</div>`).join('')}</div>${f?`<section class="pino"><h3>Pino ${n}${p.nome?`: ${esc(p.nome)}`:''}</h3><p class="cor">${amostra(f)}<strong>${corDoFio(f)}</strong></p>${p.texto?`<p>${esc(p.texto)}</p>`:''}${detalheFio(p.texto?{...f,funcao:''}:f)}</section>`:`${k.onde?`<dl><dt>Onde fica</dt><dd>${esc(k.onde)}</dd></dl>`:''}`}${nota?`<p class="fraco">${esc(nota)}.</p>`:''}${vazios.length&&vazios.length<vias?`<p class="fraco">Sem fio: ${vazios.length>1?'pinos':'pino'} ${vazios.join(', ').replace(/, (\d+)$/,' e $1')}.</p>`:''}`;
  const dono=mod?D.modulo.componente:k.id;
  cena.pinta({pecas:new Set([dono,k.id,k.componente]),/* sem pino escolhido, os fios ficam apagados: vistos de frente, eles tampam o conector */fios:new Map(f?[[f.id,{parado:true}]]:[])},f?.id||[dono,k.id]);nomes.poe([])}
function telaVer(ids){const l=ids.map(i=>fio.get(i)||peca.get(i)).filter(Boolean),o=l[0],um=l.length===1;if(!o)return telaLista();const usa=circuitos.filter(c=>itemDe(c,o.id));
  painel.innerHTML=volta('Voltar')+aviso()+(um?`<h2>${esc(o.cores?maiuscula(fioCom(o)):o.nome)}</h2>${o.cores&&!o.cor_estimada?`<p class="cor">${amostra(o)}${o.sigla?`<span class="fraco">No manual: ${esc(o.sigla)}</span>`:''}</p>`:''}${o.cores?detalheFio(o):detalhePeca(o)}${usa.length?`<h3>${usa.length>1?'Circuitos':'Circuito'}</h3><ul class="lista">${usa.map(c=>linhaDe(c.id+'/'+o.id,desenho(c.id),c.nome,'')).join('')}</ul>`:''}`
    :`<h2>Fios neste ponto</h2><p>Escolha pela cor.</p><ul class="lista">${l.map(f=>linhaDe('ver/'+f.id,amostra(f),corDoFio(f),ponta(f.de)+' até '+ponta(f.para))).join('')}</ul>`);
  cena.pinta(um?{pecas:new Set(o.cores?[o.de.split('.')[0],o.para.split('.')[0],...conectoresDe(o)]:[o.id,...D.fios.filter(f=>[f.de,f.para].some(t=>dono(t)===o.id)).flatMap(conectoresDe)]),fios:new Map(o.cores?[]:D.fios.filter(f=>[f.de,f.para].some(t=>t.split('.')[0]===o.id)).map(f=>[f.id,{parado:true}]))}:{pecas:new Set(),fios:new Map(l.map(f=>[f.id,{parado:true}]))},um?o.id:null);nomes.poe([])}

/* ---------- Pontas do multímetro em cima do 3D ---------- */
let teste=null;const mostraPontas=t=>{teste=t;posicionaPontas()};
function posicionaPontas(){for(const [q,lado] of [['vermelha',1],['preta',-1]]){const e=$('#ponta-'+q),p=teste&&cena.pinos.get(teste[q]);e.toggleAttribute('hidden',!p);if(!p)continue;const o=cena.naTela(p);e.style.transform=`translate(${o.x-14}px,${o.y-84}px) rotate(${lado*18}deg)`;e.style.visibility=o.z<1?'':'hidden'}}

/* ---------- Endereço → tela ---------- */
const alvoDe=()=>decodeURIComponent(location.hash.slice(1)).split('/');
function mostra(){const [a,b,c]=alvoDe(),circ=circuitos.find(x=>x.id===a),mesma=versaoVista===a+(b==='testes'?'/t':'');teste=destaca=passo=null;cena.quaseSo=!circ&&(a==='modulo'||con.has(a));
  let alvo=null,dir=null;const foco=document.activeElement?.closest?.('#painel [data-item],#painel [data-teste],#painel [data-pino],#painel [data-aba]'),chave=foco&&Object.entries(foco.dataset)[0];
  if(circ){telaCircuito(circ,b,b==='testes'?c:b);const x=aceso(circ),t=teste;alvo=t?{pontas:[t.vermelha,t.preta],nomes:[]}:b&&fio.has(b)?{ids:itemDe(circ,b)?.ids||[b]}:b&&(peca.has(b)||con.has(b))?{nomes:[b]}:{nomes:[...x.pecas],ids:[...x.fios.keys()]}}
  else if(a==='modulo'&&temModulo()||con.has(a)){telaConector(a,b);const k=a==='modulo'?null:con.get(a),f=b&&fio.get(((a==='modulo'||a===D.modulo?.conector?D.modulo.pinos:k.pinos)||[]).find(p=>+p.n===+b)?.fio);const K=a==='modulo'?con.get(D.modulo.conector||D.modulo.pinos[0].conector):k;dir=cena.frenteDe(K.id,K.componente);alvo=f?{ids:[f.id],nomes:[K.id]}:{nomes:a==='modulo'?[K.id,K.componente]:[K.id],longe:true}}
  else if(a==='ver'&&b){const ids=b.split(',');telaVer(ids);alvo=ids.length===1&&!fio.has(ids[0])?{nomes:ids}:ids.length===1?{ids}:null;if(ids.length>1)alvo=undefined}
  else telaLista();
  if(alvo!==undefined)cena.enquadra(alvo,{dir,min:dir?.062:alvo?.nomes&&!alvo.ids?.length?.11:.06,folga:folga(alvo)});ultimo=alvo;ultimoLado=dir;
  if(chave)painel.querySelector(`[data-${chave[0]}="${chave[1]}"]`)?.focus({preventScroll:true});
  /* outra camada abre do começo; a lista de circuitos volta para onde estava */
  if(!mesma){const y=a?0:lugarLista;painel.scrollTop=y;if(pequena.matches&&versaoVista!==null)scrollTo(0,y)}
  if(b)aVista();
  versaoVista=a+(b==='testes'?'/t':'')}
/* O item aberto muda de lugar quando o de cima fecha: traz para a vista, sem passar por baixo do 3D, que no celular fica preso no alto */
let lugarLista=0;
function aVista(){const e=painel.querySelector('.este,.pinos [aria-pressed=true]')||painel.querySelector('[data-teste][aria-expanded=true]')?.closest('.teste');if(!e)return;const r=e.getBoundingClientRect(),cel=pequena.matches,alto=(cel?palco:painel).getBoundingClientRect()[cel?'bottom':'top']+10,baixo=cel?innerHeight:painel.getBoundingClientRect().bottom,anda=r.top<alto?r.top-alto:Math.max(0,Math.min(r.top-alto,r.bottom+12-baixo));
  if(anda)(cel?window:painel).scrollBy(0,anda)}
/* No computador sobra espaço dos lados para os nomes */
const folga=a=>!a?1.06:a.longe?1.45:a.nomes?.length>1&&!pequena.matches?1.7:1.25;
let ultimo=null,ultimoLado=null,fundos=0;
/* Trocar de item na mesma camada não cria mais um passo para a volta do navegador */
function vai(h,troca){if('#'+h===location.hash)return;if(!alvoDe()[0])lugarLista=pequena.matches?scrollY:painel.scrollTop;if(troca)history.replaceState(history.state,'','#'+h);else{history.pushState({n:++fundos},'','#'+h)}mostra()}
addEventListener('popstate',()=>{fundos=history.state?.n||0;if(cena)mostra()});
painel.addEventListener('click',e=>{const b=e.target.closest('button,a[href^="#"]');if(!b)return;const [a,x]=alvoDe();
  if(b.matches('a')){if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();return vai(b.hash.slice(1))}
  const d=b.dataset;if('volta' in d){const topo=circuitos.some(c=>c.id===a);if(fundos&&!(topo&&x&&x!=='testes'&&history.state?.dentro))history.back();else vai('',true);return}
  if('item' in d)vai(x===d.item?a:a+'/'+d.item,true);
  if('aba' in d)vai(d.aba?a+'/'+d.aba:a,true);
  if('teste' in d)vai(a+'/testes/'+d.teste,true);
  if('pino' in d)vai(a+'/'+d.pino,true)});
/* Toque no 3D: dentro do circuito, abre o item na lista; fora, abre a peça ou o fio */
function tocou(t){const [a,b]=alvoDe(),c=circuitos.find(x=>x.id===a);
  if(!t){if(c&&b&&b!=='testes')vai(a,true);return}
  const id=t.peca||t.fios[0];
  if(c){const it=itemDe(c,id);if(it)return vai(a+'/'+(it.peca||it.fio),true);if(con.has(id))return vai(id);return}
  if(con.has(id)||id===D.modulo?.componente&&temModulo())return vai(con.has(id)?id:'modulo');
  vai('ver/'+(t.fios?t.fios.slice(0,12).join(','):id),a==='ver')}
$('#fundo').onclick=e=>{const b=e.target.closest('button');if(!b)return;for(const x of e.currentTarget.children)x.setAttribute('aria-pressed',x===b);cena.mostraFundo(b.dataset.fundo==='1')};
$('#recentrar').onclick=()=>cena.enquadra(ultimo?.pontas?ultimo:circuitos.some(c=>c.id===alvoDe()[0])?ultimo:null,{dir:DE_LADO,folga:folga(ultimo),min:.11});
const DE_LADO=[.55,.22,.85];

/* ---------- Abertura ---------- */
const pega=s=>new Promise((ok,erro)=>{const e=document.createElement('script');e.src=s;e.onload=ok;e.onerror=erro;document.head.append(e)});
const pronta=(async()=>{
  try{await Promise.all([pega(moto.id+'/modelo.js?v='+moto.v),pega(moto.id+'/dados.js?v='+moto.vd)])}catch{$('#espera').textContent='Não carregou. Confira a internet e abra a página de novo.';return}
  const {dados,traco}=window.ELETRICA[moto.id];D={conectores:[],emendas:[],testes:[],...dados};const mapa=l=>new Map(l.map(x=>[x.id,x]));
  peca=mapa(D.componentes);con=mapa(D.conectores);fio=mapa(D.fios);emenda=mapa(D.emendas);circuitos=D.circuitos.filter(c=>c.passos?.length&&!c.escondido);
  cena=criaCena({tela:$('#tela'),palco,aoTocar:tocou});cena.monta(window.CARENAGENS[moto.id+'-eletrica'],traco,D.fios);
  nomes=criaNomesEletrica({caixa:$('#nomes'),palco,cena,aoTocar:id=>tocou({peca:id})});
  cena.aoDesenhar=()=>{nomes.atualiza();posicionaPontas()};cena.aoMudarTamanho=()=>cena.enquadra(ultimo,{rapido:true,folga:folga(ultimo),dir:ultimoLado,min:ultimoLado?.062:.08});
  cena.enquadra(null,{dir:DE_LADO,rapido:true});$('#espera').hidden=true;mostra();cena.enquadra(ultimo,{rapido:true,folga:folga(ultimo),dir:ultimoLado,min:ultimoLado?.062:.08})})();
window.eletrica={get cena(){return cena},pronta,vai};
})();
