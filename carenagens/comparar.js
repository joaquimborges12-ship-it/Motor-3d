/* A tela de comparar duas motos: os nomes, o painel com o que mudou e o endereço. O 3D fica em comparar3d.js, e a regra do que mudou em diferencas.js.
   Endereço: comparar.html?a=bros160-2015&b=bros160-2022, e &peca=aba para abrir uma peça */
(()=>{'use strict';
const $=s=>document.querySelector(s),celular=matchMedia('(max-width:860px)'),painel=$('aside');
const grupo=id=>GRUPOS_BROS.find(g=>g.id===id&&g.pronta),modelo=id=>MODELOS.find(m=>m.id===id);
const ESTADOS={mudou:'Mudou',adesivo:'Mesma forma, outro código',so:'Só tem em uma',depende:'Depende do ano',serve:'Serve nas duas','nao-conferido':'Falta conferir'};
let motos=[],pecas=[],semPar=false,aberta=null,soMudou=false,lugar=0,cena=null;
const titulo=k=>semPar&&k==='mudou'?'Outro código':ESTADOS[k];
const nota=(tag,pai,texto,classe)=>{const e=document.createElement(tag);if(texto)e.textContent=texto;if(classe)e.className=classe;pai.append(e);return e};
const conta=(n,um,varios)=>n+' '+(n===1?um:varios),endereco=(a,b,peca)=>`comparar.html?a=${a}&b=${b}${peca?'&peca='+peca:''}`;

/* ---------- Dados ---------- */
const anosDe=t=>{const n=t.match(/\d{4}/g).map(Number);return / a /.test(t)?Array.from({length:n[1]-n[0]+1},(_,i)=>n[0]+i):n};
/* "em 2009 e 2013", "de 2015 a 2024" */
function conferido(p){const anos=[...new Set([...p.a,...p.b].flatMap(c=>anosDe(c.anos)))].sort(),faixas=[];for(const x of anos){const f=faixas.at(-1);if(f&&f[1]===x-1)f[1]=x;else faixas.push([x,x])}
  return 'Mesmo código, conferido '+faixas.map(([x,y])=>y-x>1?`de ${x} a ${y}`:y>x?`em ${x} e ${y}`:'em '+x).join(', ').replace(/, ([^,]*)$/,' e $1').replace(/^(em \d{4}) e em (\d{4})$/,'$1 e $2')+'.'}
/* Em qual das duas a peça existe, pelo período; se o período não basta, com o nome */
const soNa=p=>{const [a,b]=motos.map(grupo),g=p.estado==='so-a'?a:b;return `Só na ${a.nome===b.nome?'de ':g.nome+', '}${g.periodo}.`};
const frases=p=>[p.estado.startsWith('so-')&&soNa(p),p.estado==='serve'&&conferido(p),p.frase].filter(Boolean);
const doEstado=k=>pecas.filter(p=>k==='so'?p.estado.startsWith('so-'):p.estado===k);

/* ---------- Painel ---------- */
function botoesDeModo(){for(const caixa of document.querySelectorAll('.modo')){caixa.replaceChildren();for(const [t,v] of [['Moto inteira',false],[semPar?'Só as diferentes':'Só o que mudou',true]]){const b=nota('button',caixa,t);b.type='button';b.setAttribute('aria-pressed',soMudou===v);b.onclick=()=>{soMudou=v;document.querySelectorAll('.modo').forEach(m=>[...m.children].forEach((x,i)=>x.setAttribute('aria-pressed',!!i===v)));pintaModo()}}}}
function pintaModo(){cena?.destaca(soMudou?pecas.filter(p=>/^(mudou|adesivo|so-)/.test(p.estado)).map(p=>p.id):null)}
function lista(){painel.replaceChildren();
  const [mudou,serve,falta,so]=['mudou','serve','nao-conferido','so'].map(k=>doEstado(k).length),servem=conta(serve,'peça serve','peças servem')+' nas duas motos';
  /* Par que o mecânico não conferiu: podem ser motos bem diferentes, e o código sozinho não conta o que mudou */
  if(semPar){nota('h2',painel,serve?servem:'Nenhuma peça igual confirmada').tabIndex=-1;const t=[mudou&&conta(mudou,'tem outro código.','têm outro código.'),falta&&`Falta conferir ${falta}.`].filter(Boolean).join(' ');if(t)nota('p',painel,t,'fraco')}
  else{nota('h2',painel,mudou?conta(mudou,'peça mudou','peças mudaram'):so?conta(so,'peça só tem','peças só têm')+' em uma':falta?serve?servem:'Nada confirmado ainda':'Nenhuma peça mudou').tabIndex=-1;
  if(serve&&(mudou||so||!falta))nota('p',painel,servem+'.','fraco');else if(falta)nota('p',painel,falta===1?'Falta conferir 1 peça.':`Falta conferir ${falta} peças.`,'fraco')}
  const modo=nota('div',painel,'','modo');modo.setAttribute('role','group');modo.setAttribute('aria-label','O que aparece em cor');botoesDeModo();
  for(const k of Object.keys(ESTADOS)){const l=doEstado(k);if(!l.length)continue;const h=nota('h3',painel,titulo(k));nota('span',h,String(l.length));
    for(const p of l){const b=nota('button',painel,'','linha seta-vai'),s=nota('span',b);b.type='button';b.dataset.peca=p.id;nota('strong',s,p.nome);const f=frases(p).join(' ');if(f)nota('small',s,f);b.onclick=()=>abre(p.id)}}}
const SETA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
function ficha(p){painel.replaceChildren();const v=nota('button',painel,'','volta');v.type='button';v.innerHTML=SETA+'Todas as peças';v.onclick=fecha;
  nota('p',painel,titulo(p.estado.startsWith('so-')?'so':p.estado),'estado');nota('h2',painel,p.nome).tabIndex=-1;for(const f of frases(p))nota('p',painel,f);
  /* Os códigos em duas colunas, na ordem das motos, e cada lado da peça na mesma altura */
  const caixa=nota('div',painel,'','codigos'),lados=['','d','e'].filter(l=>[...p.a,...p.b].some(c=>c.lado===l));
  motos.forEach(id=>{const g=grupo(id),h=nota('h4',caixa,g.nome);nota('small',h,g.periodo)});
  for(const l of lados.length?lados:[''])[p.a,p.b].forEach((codigos,i)=>{const d=nota('div',caixa),dela=codigos.filter(c=>c.lado===l);if(l)nota('h5',d,l==='d'?'Direita':'Esquerda');
    if(p.estado===(i?'so-a':'so-b')){nota('p',d,'Não tem esta peça','fraco');return}
    if(!dela.length)nota('p',d,'Código não conferido','fraco');
    for(const c of dela){const e=nota('p',d);c.codigos.forEach((k,n)=>{if(n)e.append(' ou',document.createElement('br'));e.append(k)});
      /* parte dos códigos é da Bros 125, que usa a mesma carenagem */
      nota('small',e,[c.moto==='125'&&'Bros 125',c.freio&&'freio a '+c.freio,c.anos].filter(Boolean).join(', '))}})}
/* No celular o alto do painel fica logo embaixo das motos presas */
const rolado=()=>celular.matches?scrollY:painel.scrollTop,rola=y=>celular.matches?scrollTo(0,y):painel.scrollTop=y;
function mostra(id,lado){const p=pecas.find(x=>x.id===id),antes=aberta;if(p&&!antes)lugar=rolado();aberta=p?p.id:null;
  if(p){ficha(p);rola(celular.matches?Math.min(scrollY,painel.offsetTop-$('.duplo').offsetHeight):0);painel.querySelector('h2').focus({preventScroll:true})}
  else if(antes||!painel.children.length){lista();if(antes){rola(lugar);painel.querySelector(`[data-peca="${antes}"]`)?.focus({preventScroll:true})}}
  if(p||antes)cena?.escolhe(aberta,lado);marcaVista(p||antes?null:undefined)}
/* A ficha entra no histórico: o voltar do navegador fecha a peça e volta para a lista */
function abre(id,lado){if(id===aberta){cena?.escolhe(id,lado);return}history[aberta?'replaceState':'pushState']({ficha:1},'',endereco(...motos,id));mostra(id,lado)}
function fecha(){if(!aberta)return;if(history.state?.ficha)history.back();else{history.replaceState(null,'',endereco(...motos));mostra(null)}}

/* ---------- As motos ---------- */
function nomes(){const caixa=$('.nomes');caixa.replaceChildren();motos.forEach((id,i)=>{const g=grupo(id),b=nota('button',caixa,'','nome');b.type='button';b.setAttribute('aria-haspopup','dialog');b.setAttribute('aria-label',`Trocar a ${i?'segunda':'primeira'} moto, agora ${g.nome}, ${g.periodo}`);nota('strong',b,g.nome);nota('small',b,g.periodo);b.onclick=()=>escolheMoto(i)});
  document.title='Comparar '+motos.map(id=>grupo(id).nome+', '+grupo(id).periodo).join(' com ')}
/* As duas abrem na mesma cor, de preferência vermelha: o par de cores mais parecido */
function cores(){const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),longe=(x,y)=>Math.hypot(...rgb(x).map((v,i)=>v-rgb(y)[i])),[A,B]=motos.map(id=>modelo(id).cores.filter(c=>/^#[0-9a-f]{6}$/i.test(c.bola)));let melhor=1/0,par=[];
  for(const x of A)for(const y of B){const n=longe(x.bola,y.bola)+.25*(longe(x.bola,'#c30b17')+longe(y.bola,'#c30b17'))+(!!x.bola2!==!!y.bola2?20:0);if(n<melhor){melhor=n;par=[x.id,y.id]}}return par}
const janela=$('#troca');$('#troca-fecha').onclick=()=>janela.close();
function escolheMoto(i){const outra=motos[1-i];$('#troca-titulo').textContent=i?'Trocar a segunda moto':'Trocar a primeira moto';
  cartoesDeMotos(janela.querySelector('.familias'),{atual:motos[i],travada:outra,marca:outra,antes:motos[i],endereco:id=>i?endereco(outra,id):endereco(id,outra)});
  janela.onclick=e=>{const a=e.target.closest('a[href]');if(e.target===janela)janela.close();else if(a&&!(e.ctrlKey||e.metaKey||e.shiftKey)){e.preventDefault();janela.close();if(a.dataset.moto===motos[i])return;history.pushState(null,'',a.getAttribute('href'));doEndereco()}};
  janela.showModal();janela.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})}

/* ---------- Endereço ---------- */
function doEndereco(){const q=new URLSearchParams(location.search),[a,b]=['a','b'].map(k=>grupo(q.get(k))?.id);
  if(!a||!b||a===b||!mesmaLinha(a,b)){location.replace('../index.html?area=carenagens&comparar'+(a||b?'='+(a||b):''));return false}
  if(a!==motos[0]||b!==motos[1]){const eram=motos;motos=[a,b];semPar=!DIFERENCAS[a+'|'+b]&&!DIFERENCAS[b+'|'+a];pecas=comparaPecas(modelo(a),modelo(b));aberta=null;lugar=0;painel.replaceChildren();nomes();lista();rola(0);pintaModo();
    if(cena){cena.escolhe(null);motos.forEach((id,i)=>id!==eram[i]&&cena.troca(i,id));cena.cores(cores())}}
  mostra(q.get('peca'));return true}
addEventListener('popstate',doEndereco);

/* ---------- 3D ---------- */
const marcaVista=nome=>{if(nome!==undefined)document.querySelectorAll('[data-vista]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.vista===nome))};
$('.vistas').onclick=e=>{const v=e.target.closest('button')?.dataset.vista;if(v&&cena){cena.vista(v);marcaVista(v)}};
function espera(i,como){const l=document.querySelectorAll('.lado')[i];l.replaceChildren();if(como==='carregando')nota('span',l,'Carregando a moto…');
  if(como==='falhou'){nota('span',l,'Não carregou.');const b=nota('button',l,'Tentar de novo');b.type='button';b.onclick=()=>cena.troca(i,motos[i])}}
if(!doEndereco())return;
/* A lista já aparece antes do 3D, que é pesado */
espera(0,'carregando');espera(1,'carregando');
addEventListener('DOMContentLoaded',()=>requestAnimationFrame(()=>setTimeout(()=>{try{cena=comparar3D($('#tela'),{motos,cores:cores(),espera,girou:()=>marcaVista(null),toca:p=>{if(!p)fecha();else if(pecas.some(x=>x.id===p.id))abre(p.id,p.lado)}});pintaModo();if(aberta)cena.escolhe(aberta)}
  catch(e){for(const l of document.querySelectorAll('.lado'))l.textContent='O 3D não abriu neste aparelho.';throw e}})));
})();
