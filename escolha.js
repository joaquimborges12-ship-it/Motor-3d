/* A escolha de moto separada por modelo, com atalhos por linha (CG, Bros, Pop, Biz), como nas Carenagens. Usada em Freios e rodas e na Elétrica, na tela "Qual é a moto?" e na janela Trocar moto.
   lista = as motos já em ordem; modelo(m) = o título do grupo; quadro(m) = [linha forte, segunda linha ou nada]; endereco(m) e foto(m); atual = a moto aberta. No celular os atalhos ficam presos no alto e o da linha à vista leva o risco vermelho. */
window.escolhaPorModelo=(caixa,{lista,modelo=m=>m.nome,quadro,endereco,foto,atual})=>{
  const cria=(tag,pai,texto,classe)=>{const e=document.createElement(tag);if(texto)e.textContent=texto;if(classe)e.className=classe;pai.append(e);return e},grupos=new Map(),linhas=new Map();let tocado=null,marca=()=>{};
  caixa.replaceChildren();caixa.classList.remove('fila','eletricas');caixa.classList.add('familias','por-modelo');
  const pular=cria('nav',caixa,null,'pular');pular.setAttribute('aria-label','Linhas');
  for(const m of lista){const nome=modelo(m),linha=m.nome.split(' ')[0];let fila=grupos.get(nome);
    if(!fila){const s=cria('section',caixa),t=cria('h3',s,nome);grupos.set(nome,fila=cria('div',s,null,'fila'));
      if(!linhas.has(linha)){t.tabIndex=-1;const b=cria('button',pular,linha);b.type='button';linhas.set(linha,{s,b});b.onclick=()=>{/* o toque manda no risco até a pessoa rolar: perto do fim da lista, duas linhas podem estar à vista */tocado=linhas.get(linha);marca();s.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});t.focus({preventScroll:true})}}}
    const a=cria('a',fila),i=cria('img',cria('span',a,null,'foto')),[forte,baixo]=quadro(m);a.href=endereco(m);i.src=foto(m);i.alt='';if(atual)i.loading='lazy';
    cria('strong',a,forte);if(baixo)cria('small',a,baixo);if(m===atual){a.setAttribute('aria-current','true');cria('small',a,'Aberta agora','aberta')}}
  if(linhas.size<2)return pular.remove();
  const janela=caixa.closest('dialog'),rola=janela?caixa:document.scrollingElement;marca=()=>{if(!caixa.offsetParent)return;/* na última tela da lista, a linha de leitura desce até o pé: assim as linhas do fim também ganham o risco */const alto=rola.clientHeight,falta=rola.scrollHeight-alto-rola.scrollTop,topo=pular.getBoundingClientRect().bottom+24+(rola.scrollTop>4?Math.max(0,1-falta/alto)*alto:0),l=[...linhas.values()],qual=tocado||l.filter(x=>x.s.getBoundingClientRect().top<=topo).pop()||l[0];for(const x of l)x.b.classList.toggle('aqui',x===qual)};
  (janela?caixa:window).addEventListener('scroll',marca,{passive:true});for(const e of ['wheel','touchmove','keydown'])(janela?caixa:window).addEventListener(e,()=>{tocado=null},{passive:true});marca();
  /* a janela abre rolada até o modelo da moto aberta */
  caixa.mostraAtual=()=>{tocado=null;const s=caixa.querySelector('[aria-current]')?.closest('section');if(s)s.scrollIntoView({block:'start'});marca()}};
