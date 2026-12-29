'use strict';
/* Área Freios e rodas: a lista das partes, a parte aberta com as peças e a ficha de cada uma. O 3D fica em cena.js.
   Endereços: #parte, #parte/peca, #parte/funcionando e #parte/quando-trocar/peca. */
(()=>{
const $=s=>document.querySelector(s),id=new URLSearchParams(location.search).get('moto'),moto=MOTOS_FREIOS.find(m=>m.id===id);
if(!moto)return location.replace('../index.html?area=freios');
const painel=$('#painel'),palco=$('#palco'),regua=$('#regua'),puxa=regua.querySelector('input'),numeros=$('#numeros'),riscos=numeros.querySelector('svg'),pequena=matchMedia('(max-width:860px) and (min-height:481px),(max-width:559px)');
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
$('#nome-moto').textContent='Freios e rodas da '+moto.nome+', '+moto.anos;document.title='Freios e rodas da '+moto.nome;
{const e=$('#moto-aberta'),n=document.createElement('span'),v=document.createElement('i'),a=document.createElement('small');v.textContent=', ';a.textContent=moto.anos;n.append(moto.nome,v,a);
/* Com mais de uma moto, o nome em cima vira o botão de troca, como nas outras áreas */
if(freiosEmOrdem().length<2)e.append(n);else{const b=document.createElement('button'),janela=$('#troca');b.type='button';b.className='trocar';b.append(n);b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label','Trocar moto, agora '+moto.nome+', '+moto.anos);e.replaceWith(b);cartoesDosFreios($('#troca .fila'),{atual:moto});
  b.onclick=()=>janela.showModal();$('#troca-fecha').onclick=()=>janela.close();janela.onclick=e=>{if(e.target===janela||e.target.closest('[aria-current]')&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();janela.close()}}}}
const cena=criaCena({tela:$('#tela'),palco,aoTocar:k=>{const [p,q]=alvo();if(!k||cena.est.modo!=='pecas')return;vai(p?p+(q===k?'':'/'+k):daRoda(k))},aoMexer:parou=>{poeSinal();if(cena.mov.est?.mostra!=null){const g=comandos.querySelector('.guidao input');if(g)g.value=cena.mov.est.vira*1000}parou?poeNumeros():numeros.classList.add('some')}});
window.freios=cena;
let D=null,aro='liga',anterior=null,daFicha=false;
const alvo=()=>decodeURIComponent(location.hash.slice(1)).split('/'),parteDe=k=>D.partes.find(p=>p.id===k);
/* Moto que teve duas rodas: cada roda é uma parte, com -raios no fim do endereço. Vale a escolhida por último, nas duas rodas e na moto inteira */
const semRaios=k=>k.replace(/-raios$/,''),ehRaios=p=>/-raios$/.test(p.id),daRoda=k=>parteDe(k)?.roda?semRaios(k)+(aro==='raios'?'-raios':''):k,escolheRoda=p=>{const q=ehRaios(p)?'raios':'liga';if(p.roda&&q!==aro){aro=q;cena.versao(D.rodas[aro])}};
const rodas=p=>p.roda?`<nav class="rodas" aria-label="Qual roda">${D.partes.filter(x=>semRaios(x.id)===semRaios(p.id)).map(x=>`<button type="button" data-roda="${x.id}" aria-pressed="${x===p}">${esc(x.roda)}</button>`).join('')}</nav>`:'';
function vai(h){if('#'+h===location.hash)return;/* escolher outra peça da mesma parte não enche o botão de voltar do navegador */const troca=alvo()[1]&&h.includes('/')&&(!/funcionando|quando|pastilhas/.test(h+alvo()[1])||/quando.*quando/.test(h+alvo()[1]));history[troca?'replaceState':'pushState'](null,'',h?'#'+h:location.pathname+location.search);tela()}

/* ---------- O painel ---------- */
const trocas=p=>D.troca.filter(t=>t.parte===p.id),apelido=t=>t.nome.toLowerCase().normalize('NFD').replace(/[^a-z]+/g,'');
const ABAS=[['pecas','Peças'],['funcionando','Funcionando'],['quando-trocar','Quando trocar']],temAba=(p,a)=>a==='pecas'||a==='funcionando'&&!!p.funciona||a==='quando-trocar'&&trocas(p).length>0;
const abas=(p,esta)=>{const l=ABAS.filter(([a])=>temAba(p,a));return l.length<2?'':`<nav class="vistas" aria-label="O que ver">${l.map(([a,n])=>`<button type="button" data-aba="${a}" aria-pressed="${a===esta}">${n}</button>`).join('')}</nav>`};
/* Quando trocar: a boa e a gasta no 3D; aqui o limite, como medir e o que o cliente percebe */
const CONTA=[['limite','Limite'],['medir','Como ver'],['cliente','O que o cliente percebe']];
function telaTroca(p,t){const l=trocas(p);painel.innerHTML=`${cabeca(p,'quando-trocar')}${l.length>1?`<nav class="quais" aria-label="Peça">${l.map(x=>`<button type="button" data-troca="${apelido(x)}" aria-pressed="${x===t}">${esc(x.nome)}</button>`).join('')}</nav>`:`<h3>${esc(t.nome)}</h3>`}<dl class="conta">${CONTA.map(([k,n])=>`<dt>${n}</dt><dd>${esc(t[k])}${k==='limite'&&D.nota&&RegExp(D.nota_se||'2025').test(t.fonte)&&/\d/.test(t.limite)?`<small>${esc(D.nota)}</small>`:''}</dd>`).join('')}</dl>${t.nota?`<p class="seguranca">${esc(t.nota)}</p>`:''}${t.junto.length?`<h3>Troque junto</h3><ul class="junto">${t.junto.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${/^freio/.test(p.id)?`<p class="seguranca">${esc(D.seguranca)}</p>`:''}`}
const lados=$('#lados');
function poeLados(t){const m=t?.modelos&&t.lista;lados.hidden=!t?.gasta&&!m&&!t?.regua;if(lados.hidden)return;lados.classList.toggle('uma',m?.length===1||!!t.regua);lados.querySelector('b').hidden=!!m||!!t.regua;lados.querySelector('b').textContent=t.sinal||'';lados.querySelectorAll('span').forEach((s,i)=>{const q=m?.[i];s.hidden=!!t.regua||!!m&&!q;s.innerHTML=m?q?`${esc(q.nome)}<small>${esc(q.anos)}</small>`:'':/^(Tambor|Disco|Pinhão|Pneu|Guarda-pó|Amortecedor)/.test(t?.nome)?i?'Gasto':'Bom':i?'Gasta':'Boa'})}
/* Modelos de pastilha: os desenhos lado a lado no 3D, e aqui como reconhecer cada um. O arquivo dos desenhos só vem quando a pessoa abre */
const modelosDe=p=>(D.modelos||[]).filter(m=>m.parte===p.id),pares=new Map();let vem=null;
const parModelos=p=>{if(!pares.has(p.id)){const lista=modelosDe(p).filter(m=>m.malhas);pares.set(p.id,{lista,modelos:lista.map(m=>m.malhas),olha:[.3,.22,1]})}return pares.get(p.id)};
const buscaModelos=()=>vem||=pega('pastilhas',moto.vm).then(()=>{cena.montaModelos(CARENAGENS[moto.id+'-pastilhas']);delete CARENAGENS[moto.id+'-pastilhas']}).catch(e=>{vem=null;throw e});
function telaModelos(p,de){const l=modelosDe(p);painel.innerHTML=`${cabeca(p,'pecas',p.pecas.find(x=>x.id===de)||p.pecas.find(x=>/^pastilha/.test(x.id)))}<h3>${l.length>1?'Modelos de pastilha':'Pastilha'}</h3>${l.map(m=>`<section class="modelo"><h4>${esc(m.nome)}</h4><p class="outros">${esc(m.versao)}, ${esc(m.anos)}</p><p>${esc(m.diferenca)}</p><dl>${[['Medida',m.medida.replace(/\. /g,'\n')],['Código Honda',m.codigos.map(c=>c.codigo+(m.codigos.length>1?', '+c.anos:'')).join('\n')],['Paralelas',m.paralelas?.replace(/, /g,'\n')]].filter(x=>x[1]).map(([n,v])=>`<dt>${n}</dt><dd>${esc(v).replace(/\n/g,'<br>')}</dd>`).join('')}</dl></section>`).join('')}`}
function poeSinal(){const r=!lados.hidden&&cena.medida();if(r)return poeRegua(r);const t=!lados.hidden&&cena.aponta(),b=lados.querySelector('b'),g=lados.querySelector('svg');g.innerHTML='';const tr=!lados.hidden&&cena.trena(),linhas=tr?tr.map(({a,b,texto})=>`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>${[a,b].map(q=>`<line x1="${q.x}" y1="${q.y-8}" x2="${q.x}" y2="${q.y+8}"/>`).join('')}<text class="trena" x="${(a.x+b.x)/2}" y="${a.y+19}">${esc(texto)}</text>`).join(''):'';if(!t){g.innerHTML=linhas;return}const x=b.offsetLeft+b.offsetWidth/2,y=b.offsetTop+b.offsetHeight+4;g.innerHTML=linhas+`<line x1="${x}" y1="${y}" x2="${t.x}" y2="${t.mede?t.mede[0].y:t.y}"/>${t.mede?/* a folga, da corrente esticada à frouxa */`<line x1="${t.x}" y1="${t.mede[0].y}" x2="${t.x}" y2="${t.mede[1].y}"/>${t.mede.map(q=>`<line x1="${q.x-9}" y1="${q.y}" x2="${q.x+9}" y2="${q.y}"/>`).join('')}`:`<circle cx="${t.x}" cy="${t.y}" r="4"/>`}`}
/* A linha de medida, ao lado da peça */
function poeRegua({a,b,textos}){const L=Math.hypot(b.x-a.x,b.y-a.y)||1,s=b.x>a.x===b.y>a.y?1:-1,n={x:Math.abs(b.y-a.y)/L,y:-s*Math.abs(b.x-a.x)/L},em=(p,d)=>`${p.x+n.x*d},${p.y+n.y*d}`,m={x:(a.x+b.x)/2+n.x*42,y:(a.y+b.y)/2+n.y*42};
  lados.querySelector('svg').innerHTML=[a,b].map(p=>`<polyline points="${em(p,14)} ${em(p,34)}"/>`).join('')+`<polyline points="${em(a,28)} ${em(b,28)}"/>`+textos.map((t,i)=>`<text x="${m.x}" y="${m.y+i*20}">${esc(t)}</text>`).join('')}
/* Funcionando: o que acontece, em ordem */
function telaFunciona(p){const t=D.funcionando?.[p.id]||{};painel.innerHTML=`${cabeca(p,'funcionando')}${t.frase?`<p>${esc(t.frase)}</p>`:''}${t.passos?`<ol class="passos">${poePassos(passosDe(t))}</ol>`:''}${t.aviso?`<p class="seguranca">${esc(t.aviso)}</p>`:''}${/^freio/.test(p.id)&&D.seguranca?`<p class="seguranca">${esc(D.seguranca)}</p>`:''}`}
const cabeca=(p,esta,de)=>`<button type="button" class="volta"${de?` data-ficha="${de.id}"`:''}>${SETA}${esc(de?.nome||'Moto inteira')}</button><h2>${esc(p.nome)}</h2>${rodas(p)}${(D.versao_em?D.versao_em.includes(p.id):/^freio/.test(p.id))?versao(true):''}${abas(p,esta)}`;
const comandos=$('#comandos'),NOMES={manete:'Manete',pedal:'Pedal',leve:'Pedal leve',forte:'Pedal forte'},
/* os passos do comando apertado: uma lista inteira dele, ou só as frases que mudam */passosDe=t=>{const x=t[cena.mov.est?.qual];return x?.so||t.passos.map((p,i)=>x?.[i]||p)},poePassos=l=>l.map((x,i)=>`<li><i>${i+1}</i><span>${esc(x)}</span></li>`).join('');
function poeComandos(p){comandos.hidden=!p;comandos.classList.remove('perto');if(!p)return;const f=p.funciona;
  comandos.innerHTML=f.tipo==='freio'?`<span${f.comandos.length>1&&f.comandos.includes('leve')?' class="cede"':''}>Apertar</span>${f.comandos.map(c=>`<button type="button" data-cmd="${c}" aria-pressed="${cena.mov.est.qual===c}">${NOMES[c]}</button>`).join('')}`:f.tipo==='buraco'?'<button type="button" class="principal" data-cmd="buraco">Passar no buraco</button>':f.tipo==='direcao'?`<label class="guidao"><span aria-hidden="true">Esquerda</span><input type="range" min="-1000" max="1000" value="${Math.round((cena.mov.est.vira||0)*1000)}" aria-label="Virar o guidão"><span aria-hidden="true">Direita</span></label>`:`<button type="button" class="principal" data-cmd="gira">${cena.mov.est.quer?'Parar':'Girar'}</button>`}
/* perto do meio, o guidão volta ao meio */
comandos.oninput=e=>{const v=+e.target.value;cena.mov.vira(Math.abs(v)<70?0:v/1000)};comandos.onchange=e=>{if(Math.abs(+e.target.value)<70)e.target.value=0};
comandos.onclick=e=>{const b=e.target.closest('[data-cmd]');if(!b)return;const c=b.dataset.cmd;const p=parteDe(alvo()[0]);cena.mov.comanda(c);poeComandos(p);comandos.classList.toggle('perto',!!cena.mov.est.qual);
  /* apertou: a câmera chega perto da pinça; soltou: volta a mostrar tudo */if(p.funciona.tipo==='freio'){const t=D.funcionando?.[p.id];painel.querySelector('.passos').innerHTML=poePassos(passosDe(t));cena.enquadra({margens:margens(p),so:cena.mov.est.qual?[...p.funciona.perto,...p.funciona.pertoDe?.[cena.mov.est.qual]||[]]:undefined,ate:p.funciona.ate})}comandos.querySelector(`[data-cmd="${c}"]`)?.focus({preventScroll:true})};
const SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
const FATOS=[['medida','Medida'],['limite','Limite'],['aperto','Aperto'],['fluido','Fluido'],['qtd','Quantidade'],['codigo','Código Honda']];
/* Valor com * no fim: só existe no manual de outro ano. A nota fica embaixo do último número marcado */
/* Um código só, que vale em menos anos que os outros da moto: o ano sai do lado dele e entra na frase de baixo */
const anoDoCodigo=x=>x.codigo?.match(/^([^;]+) \((\d{4}[^)]*)\)$/),fraseDoCodigo=x=>{const m=anoDoCodigo(x);return m?D.dos_codigos.replace(/para motos de [^.]+/,'para motos de '+m[2]):D.dos_codigos};
const ficha=x=>{const l=FATOS.filter(([k])=>x[k]&&!(k==='qtd'&&x[k]<2)),ult=l.findLast(([k])=>/\*$/.test(x[k]));return `<div class="ficha">${x.outros?`<p class="outros">Também: ${esc(x.outros)}</p>`:''}${x.texto?`<p>${esc(x.texto)}</p>`:''}${l.length?`<dl>${l.map(f=>`<dt>${f[1]}</dt><dd>${esc(f[0]==='codigo'&&anoDoCodigo(x)?.[1]||x[f[0]]).replace(/\*$/,'')}${f===ult?`<small>${esc(D.nota)}</small>`:''}</dd>`).join('')}</dl>`:''}${x.codigo&&D.dos_codigos?`<p class="outros">${esc(fraseDoCodigo(x))}</p>`:''}${/^pastilha/.test(x.id)&&modelosDe(parteDe(alvo()[0])).length?`<button type="button" class="seta-vai" data-modelos>${modelosDe(parteDe(alvo()[0])).length>1?'Comparar os modelos':'Ver a pastilha e as medidas'}</button>`:''}${orcar(x)}</div>`};
/* ---------- Orçamento: o mesmo da área Carenagens, guardado só neste aparelho. Lá ele é aberto, com os preços e as mensagens ---------- */
const noSite=moto.carenagem||moto.id,GUARDA='motor3d-orcamentos',todos=()=>{try{const l=JSON.parse(localStorage.getItem(GUARDA));if(Array.isArray(l)&&l.length)return l}catch(e){}return [{id:Date.now(),cliente:'',prazo:'',tipo:'original',motos:{},itens:[]}]};
/* As duas pastilhas são um jogo só: venda é o nome com que a peça entra */
const venda=(x,p=parteDe(alvo()[0]))=>({mec:/* a peça que serve nas duas rodas é uma só no orçamento */(p.roda&&parteDe(semRaios(p.id)).pecas.some(y=>y.id===x.id)?semRaios(p.id):p.id)+'/'+(x.jogo||x.id),peca:x.venda||x.nome+', '+p.nome.toLowerCase()});
const noOrc=x=>todos()[0].itens.find(i=>i.moto===noSite&&i.mec===venda(x).mec);
function orcar(x){return noOrc(x)?`<p class="colocada"><strong>Está no orçamento</strong><a href="../carenagens/index.html?moto=${noSite}#orcamento">Abrir</a><button type="button" data-orc="tira">Tirar</button></p>`:`<button type="button" class="principal" data-orc="poe">Colocar no orçamento</button>`}
function mudaOrc(x,poe){const l=todos(),o=l[0],v=venda(x);if(poe){(o.motos||={})[noSite]||=moto.carenagem?{ano:'',cor:''}:/* sem carenagem no site: o orçamento só sabe o nome e os anos que vão daqui */{nome:moto.nome,anos:moto.anos,ano:/^\d{4}$/.test(moto.anos)?'|'+moto.anos:'',cor:''};o.itens.push({moto:noSite,...v,tipo:o.tipo||'original',...(x.codigo?{codigo:x.codigo,anos:D.anos_codigos}:{}),...(/^freio/.test(v.mec)&&D.confirmar?{aviso:D.confirmar}:{}),q:1,preco:''});delete o.pedido;delete o.enviado}else o.itens=o.itens.filter(i=>!(i.moto===noSite&&i.mec===v.mec));
  try{localStorage.setItem(GUARDA,JSON.stringify(l))}catch(e){}tela()}
/* Um código corrigido aqui corrige também os orçamentos guardados */
function confereCodigos(){const l=todos();let mudou=false;for(const o of l)for(const i of o.itens)if(i.mec&&i.moto===noSite){const [p,q]=i.mec.split('/'),c=parteDe(p)?.pecas.find(x=>x.id===q||x.jogo===q)?.codigo;if(c!==i.codigo){if(c)i.codigo=c;else delete i.codigo;mudou=true}}if(mudou)try{localStorage.setItem(GUARDA,JSON.stringify(l))}catch(e){}}
const versao=abre=>!D.versao?'':abre&&D.outras?`<details class="versao"><summary>${esc(aro==='raios'&&D.versao_raios||D.versao)}</summary>${D.outras.map(t=>`<p>${esc(t)}</p>`).join('')}</details>`:`<p class="versao">${esc(aro==='raios'&&D.versao_raios||D.versao)}</p>`;
function telaMoto(){painel.innerHTML=`<h2>Freios e rodas da ${esc(moto.nome)}</h2>${versao()}<p>Escolha uma parte, ou toque nela na moto.</p><nav class="partes" aria-label="Partes">${D.partes.filter(p=>!p.roda||ehRaios(p)===(aro==='raios')).map(p=>`<a href="#${p.id}" class="seta-vai"><span><strong>${esc(p.nome)}</strong><small>${esc(p.resumo)}</small></span></a>`).join('')}</nav>`}
function telaParte(p,peca){painel.innerHTML=`${cabeca(p,'pecas')}<ol class="pecas">${p.pecas.map((x,i)=>{const este=x.id===peca;return `${x.grupo&&x.grupo!==p.pecas[i-1]?.grupo?`<li class="grupo">${esc(x.grupo)}</li>`:''}<li${este?' class="este"':''}><button type="button" data-peca="${x.id}" aria-expanded="${este}"><i>${i+1}</i><strong>${esc(x.nome)}</strong>${x.dado?`<small>${esc(x.dado)}</small>`:''}</button>${este?ficha(x):''}</li>`}).join('')}</ol>${/^freio/.test(p.id)&&D.seguranca?`<p class="seguranca">${esc(D.seguranca)}</p>`:''}`}

/* ---------- Números ---------- */
/* Peça grande leva o número em cima dela. Na pequena ele cobriria a peça: fica ao lado, com uma linha curta, onde não tapa nenhuma outra */
const R=12;
function lugares(l,W,H){const cabe=(x,y)=>x>R+4&&x<W-R-4&&y>R+4&&y<H-60&&!(pequena.matches&&y<62&&(x<150||x>W-62)),postos=[],bate=(n,x,y)=>{let c=cabe(x,y)?0:60;for(const p of postos)c+=Math.max(0,2*R+5-Math.hypot(p.X-x,p.Y-y))*3;for(const o of l){let k=0;for(const q of o.todos)if(Math.abs(q.x-x)<R+3&&Math.abs(q.y-y)<R+3)k++;c+=Math.min(6,k)*(o===n?.5:1)}return c};
  /* lado = a peça são duas pequenas, longe uma da outra: o número fica ao lado de uma delas */const grande=n=>!n.lado&&Math.min(n.x1-n.x0,n.y1-n.y0)>=48;
  for(const n of [...l].sort((a,b)=>grande(b)-grande(a))){if(grande(n)&&!postos.some(p=>Math.hypot(p.X-n.meio.x,p.Y-n.meio.y)<2*R+3)){n.x=n.X=n.meio.x;n.y=n.Y=n.meio.y}
    else if(n.entre){n.x=n.X=(n.x0+n.x1)/2;n.y=n.Y=(n.y0+n.y1)/2}
    else{const ponta=(k,s)=>n.pts.reduce((a,b)=>s*b[k]>s*a[k]?b:a),op=[];for(const d of [20,30,44])for(const [k,s,dx,dy] of [['y',-1,0,-d],['y',1,0,d],['x',1,d,0],['x',-1,-d,0],['y',-1,d*.7,-d*.7],['y',-1,-d*.7,-d*.7],['y',1,d*.7,d*.7],['y',1,-d*.7,d*.7]]){const p=ponta(k,s);op.push({x:p.x,y:p.y,X:p.x+dx,Y:p.y+dy,c:bate(n,p.x+dx,p.y+dy)+d*.08+(k==='x'?1:0)})}
      Object.assign(n,op.reduce((a,b)=>b.c<a.c?b:a))}
    postos.push(n)}return l}
function poeNumeros(){const parte=D&&parteDe(alvo()[0]);riscos.innerHTML='';numeros.querySelectorAll('button').forEach(b=>b.remove());if(!parte||cena.est.modo!=='pecas'||cena.est.abre<.98)return numeros.classList.add('some');
  const l=lugares(cena.numeros(),palco.clientWidth,palco.clientHeight);
  riscos.innerHTML=l.filter(n=>Math.hypot(n.X-n.x,n.Y-n.y)>R).map(n=>`<line x1="${n.x}" y1="${n.y}" x2="${n.X}" y2="${n.Y}"/>`).join('');
  for(const n of l){const b=document.createElement('button');b.type='button';b.tabIndex=-1;b.textContent=parte.pecas.findIndex(p=>p.id===n.id)+1;b.style.transform=`translate(${n.X-R}px,${n.Y-R}px)`;b.className=n.id===alvo()[1]?'forte':'';b.onclick=()=>vai(parte.id+(alvo()[1]===n.id?'':'/'+n.id));numeros.append(b)}
  numeros.classList.remove('some')}

/* ---------- Telas ---------- */
/* O que fica por cima do 3D: cima, direita, baixo, esquerda */
const margens=parte=>cena.est.modo==='modelos'?[24,16,70,16]:pequena.matches&&!comandos.hidden&&(comandos.querySelector('.principal,.guidao')||parte?.funciona?.tambor)?[20,20,76,20]:!lados.hidden&&!lados.classList.contains('uma')?(pequena.matches?[92,14,44,14]:[110,30,60,30]):pequena.matches?[parte?28:20,20,parte?56:14,20]:[parte?64:36,56,parte?92:40,56];
let lugar=0;
function tela(){const [a,b,c]=alvo(),p=parteDe(a);if(p)escolheRoda(p);const troca=p&&b==='quando-trocar'?trocas(p).find(t=>apelido(t)===c)||trocas(p)[0]:null,peca=p?.pecas.some(x=>x.id===b)?b:null,modo=p&&b==='funcionando'&&p.funciona?'funciona':troca?'troca':p&&b==='pastilhas'&&modelosDe(p).length?'modelos':'pecas',chave=p?p.id+modo+(troca?troca.nome:''):'',nova=anterior!==chave;
  if(nova&&anterior==='')lugar=pequena.matches?scrollY:painel.scrollTop;const foco=document.activeElement?.closest?.('[data-peca]')?.dataset.peca;
  p?troca?telaTroca(p,troca):modo==='modelos'?telaModelos(p,c):modo==='funciona'?telaFunciona(p):telaParte(p,peca):telaMoto();regua.hidden=!p||modo!=='pecas';const qual=modo==='modelos'?parModelos(p):troca;cena.mostra(p?.id||null,peca,modo,qual);poeLados(qual);
  if(modo==='modelos'&&!cena.temModelos){buscaModelos().then(tela,()=>{painel.querySelector('h3').insertAdjacentHTML('afterend','<p class="seguranca">O desenho não carregou. Confira a internet e abra outra vez.</p>')});return}poeComandos(modo==='funciona'?p:null);
  if(foco)painel.querySelector(`[data-peca="${foco}"]`)?.focus({preventScroll:true});
  if(nova){const primeira=anterior===null,antes=anterior;anterior=chave;const y=p?0:lugar,mesma=troca&&/troca/.test(antes||'');if(!mesma){painel.scrollTop=y;if(pequena.matches&&!primeira)scrollTo(0,y)}
    /* a Direção começa de longe, vira uma vez para cada lado e depois chega perto da caixa */const gira=modo==='funciona'&&p?.funciona?.tipo==='direcao'&&!cena.calmo;
    cena.enquadra({rapido:primeira||!!p,margens:margens(p),tudo:gira});if(gira)cena.mov.mostra(()=>{if(!cena.mov.est.viraAlvo)comandos.querySelector('input').value=0;cena.enquadra({margens:margens(p)})});if(p&&modo==='pecas'){puxa.value=0;cena.abre(1);segue()}}
  if(peca)aVista();poeNumeros()}
/* A peça escolhida fica à vista, sem passar por baixo do 3D, que no celular fica preso no alto */
function aVista(){const e=painel.querySelector('.este');if(!e)return;const r=e.getBoundingClientRect(),cel=pequena.matches,alto=(cel?palco.offsetHeight+44:painel.getBoundingClientRect().top)+8,baixo=cel?innerHeight:painel.getBoundingClientRect().bottom,anda=r.top<alto?r.top-alto:Math.max(0,Math.min(r.top-alto,r.bottom+12-baixo));if(anda)(cel?window:painel).scrollBy(0,anda)}
/* A bolinha da régua acompanha a parte enquanto ela abre sozinha */
function segue(){puxa.value=cena.est.abre*1000;if(cena.est.abre!==cena.est.alvo)requestAnimationFrame(segue)}
puxa.oninput=()=>cena.abre(puxa.value/1000,true);
painel.onclick=e=>{const v=e.target.closest('.volta');if(v){const f=v.dataset.ficha;/* veio da ficha: desfaz o passo, para o voltar do celular não dar voltas */if(f&&daFicha){daFicha=false;return history.back()}return vai(f?alvo()[0]+'/'+f:'')}if(e.target.closest('[data-modelos]')){const [p,q]=alvo();vai(p+'/pastilhas/'+q);daFicha=true;return}const aba=e.target.closest('[data-aba]');if(aba){vai(alvo()[0]+(aba.dataset.aba==='pecas'?'':'/'+aba.dataset.aba));return painel.querySelector('[data-aba][aria-pressed=true]')?.focus({preventScroll:true})}const ro=e.target.closest('[data-roda]');if(ro){const [,b,c]=alvo(),n=parteDe(ro.dataset.roda),fica=b&&(!/^(funcionando|quando-trocar)$/.test(b)?n.pecas.some(x=>x.id===b):temAba(n,b));history.replaceState(null,'','#'+[n.id,...fica?[b,c].filter(Boolean):[]].join('/'));tela();return painel.querySelector('[data-roda][aria-pressed=true]')?.focus({preventScroll:true})}const q=e.target.closest('[data-troca]');if(q){vai(alvo()[0]+'/quando-trocar/'+q.dataset.troca);return painel.querySelector('[data-troca][aria-pressed=true]')?.focus({preventScroll:true})}const o=e.target.closest('[data-orc]');if(o){const [p,q]=alvo();return mudaOrc(parteDe(p).pecas.find(x=>x.id===q),o.dataset.orc==='poe')}const b=e.target.closest('[data-peca]');if(b){const [p,q]=alvo();return vai(p+(q===b.dataset.peca?'':'/'+b.dataset.peca))}
  const a=e.target.closest('.partes a');if(a&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();vai(a.hash.slice(1))}};
if(matchMedia('(hover:hover)').matches){painel.onpointerover=e=>{if(!alvo()[0])cena.realca(e.target.closest('.partes a')?.hash.slice(1)||null)};painel.onpointerleave=()=>cena.realca(null)}
addEventListener('scroll',()=>document.body.classList.toggle('rolou',scrollY>56),{passive:true});
/* na Direção, volta para a vista de longe; outro toque chega perto da caixa */
$('#recentrar').onclick=()=>{const p=parteDe(alvo()[0]);cena.enquadra({margens:margens(p),tudo:cena.est.modo==='funciona'&&p?.funciona?.tipo==='direcao'&&!cena.longe})};
addEventListener('popstate',tela);addEventListener('hashchange',tela);
let largura=0;new ResizeObserver(()=>{if(D&&largura&&Math.abs(palco.clientWidth-largura)>2)cena.enquadra({rapido:true,margens:margens(parteDe(alvo()[0])),tudo:cena.longe});largura=palco.clientWidth}).observe(palco);

/* ---------- Carga ---------- */
const pega=(f,v)=>new Promise((ok,erro)=>{const s=document.createElement('script');s.src=`${moto.id}/${f}.js?v=${v}`;s.onload=ok;s.onerror=erro;document.head.append(s)});
Promise.all([pega('modelo',moto.v),pega('pecas',moto.vp)]).then(()=>{D=FREIOS[moto.id];confereCodigos();cena.monta(CARENAGENS[moto.id+'-freios'],D);delete CARENAGENS[moto.id+'-freios'];$('#espera').hidden=true;tela()}).catch(e=>{console.error(e);$('#espera').textContent='Não carregou. Confira a internet e abra a página outra vez.'});
})();
