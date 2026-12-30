/* A escolha de moto em dois passos, em Freios e rodas e na Elétrica: primeiro a linha (CG, Bros, Pop, Biz), depois o modelo, nas abas, e o período. Usada na tela "Qual é a moto?" e na janela Trocar moto.
   lista = as motos já em ordem; modelo(m) = a aba; versao(m) = o texto do toque quando motos com anos em comum dividem o quadro; detalhe(m) = a linha embaixo dos anos quando o quadro é de uma moto só; junto(m) = o mesmo, quando ele é de várias; endereco(m) e foto(m); titulo = o h2, que muda com o passo; escolha = o endereço do passo 1, ao qual se junta &linha=bros; area = onde fica guardada a última aba usada; atual = a moto aberta, só na janela, que não mexe no histórico. */
window.escolhaPorModelo=(caixa,{lista,modelo=m=>m.nome,versao=()=>'',detalhe=()=>'',junto=()=>'',endereco,foto,titulo,escolha,area,atual})=>{
  const cria=(tag,pai,texto,classe)=>{const e=document.createElement(tag);if(texto)e.textContent=texto;if(classe)e.className=classe;pai.append(e);return e};
  const linhaDe=m=>m.nome.split(' ')[0],faixa=m=>{const a=m.anos.match(/\d{4}/g).map(Number);return [a[0],a[a.length-1]]},anos=(i,f)=>i===f?String(i):i+(f-i===1?' e ':' a ')+f;
  const linhas=new Map();for(const m of lista){const l=linhaDe(m),n=modelo(m);if(!linhas.has(l))linhas.set(l,new Map());const g=linhas.get(l);if(!g.has(n))g.set(n,[]);g.get(n).push(m)}
  const todas=l=>[...linhas.get(l).values()].flat(),comNovaAba=e=>e.ctrlKey||e.metaKey||e.shiftKey;
  /* a última aba usada em cada linha; na primeira vez, estas */
  const PRIMEIRAS=['CG 160 Titan','Bros 150'],chave='motor3d-modelo-'+area;let usadas={};try{usadas=JSON.parse(localStorage.getItem(chave))||{}}catch(e){}
  const guarda=(l,n)=>{usadas[l]=n;try{localStorage.setItem(chave,JSON.stringify(usadas))}catch(e){}};
  const abaDe=l=>{const n=[...linhas.get(l).keys()];return n.includes(usadas[l])?usadas[l]:n.find(x=>PRIMEIRAS.some(p=>x.startsWith(p)))||n[0]};
  /* motos do mesmo modelo com anos em comum dividem o quadro */
  const quadros=ms=>{const c=[];for(const m of ms){const [i,f]=faixa(m),j=c.find(x=>x.nome===m.nome&&x.i<=f&&i<=x.f);if(j){j.motos.push(m);j.i=Math.min(j.i,i);j.f=Math.max(j.f,f)}else c.push({nome:m.nome,i,f,motos:[m]})}return c};
  const retrato=(pai,m)=>{const i=cria('img',cria('span',pai,null,'foto'));i.alt='';if(atual)i.loading='lazy';i.src=foto(m)};
  /* a foto da linha: a mais nova dela, com freio a disco se houver duas */
  const maisNova=ms=>ms.reduce((a,b)=>{const d=faixa(b)[0]-faixa(a)[0];return d>0||!d&&a.frente==='tambor'&&b.frente!=='tambor'?b:a});
  let vai,volta=null;const troca=(texto)=>{caixa.replaceChildren();volta?.remove();volta=null;titulo.textContent=texto};
  const passo1=()=>{troca('Qual é a moto?');const q=cria('div',caixa,null,'linhas');
    for(const l of linhas.keys()){const ms=todas(l),so=ms.length===1,e=cria('a',q),cc=[...new Set(ms.map(m=>m.nome.split(' ')[1]))];retrato(e,maisNova(ms));cria('strong',e,l);
      cria('small',e,so?ms[0].nome.slice(l.length+1)+', '+ms[0].anos:cc.length>1?cc.slice(0,-1).join(', ')+' e '+cc[cc.length-1]:cc[0]);
      if(so){e.href=endereco(ms[0]);if(ms[0]===atual){e.setAttribute('aria-current','true');cria('small',e,'Aberta agora','aberta')}}
      else{e.href=escolha+'&linha='+l.toLowerCase();e.onclick=v=>{if(comNovaAba(v))return;v.preventDefault();vai(l)}}}};
  const passo2=l=>{const g=linhas.get(l),nomes=[...g.keys()];troca('Qual é a '+l+'?');
    volta=document.createElement('a');volta.className='volta-linhas';volta.textContent='Todas as motos';volta.href=escolha;titulo.before(volta);volta.onclick=v=>{if(comNovaAba(v))return;v.preventDefault();vai('')};
    const abas=nomes.length>1&&l!=='Pop'?cria('div',caixa,null,'modelos'+(nomes.length>4?' tres':'')):null,periodos=cria('div',caixa,null,'periodos');
    const mostra=n=>{periodos.replaceChildren();for(const b of abas?.children||[])b.setAttribute('aria-pressed',b.modelo===n);
      for(const c of quadros(abas?g.get(n):todas(l))){const [m]=c.motos,um=c.motos.length===1,e=cria(um?'a':'div',periodos,null,'periodo');retrato(e,m);const d=cria('div',e,null,'dizeres');cria('strong',d,anos(c.i,c.f));
        if(um){e.href=endereco(m);const t=detalhe(m);if(t)cria('small',d,t);if(m===atual){e.setAttribute('aria-current','true');cria('small',d,'Aberta agora','aberta')}}
        else{const t=junto(m);if(t)cria('small',d,t);for(const m of c.motos){const b=cria('a',d,null,'uma-versao'),s=cria('span',b,versao(m)),[i,f]=faixa(m);b.href=endereco(m);if(i!==c.i||f!==c.f)cria('small',s,anos(i,f));if(m===atual){b.setAttribute('aria-current','true');cria('small',s,'Aberta agora','aberta')}}}}};
    if(abas){abas.setAttribute('role','group');abas.setAttribute('aria-label','Modelo');for(const n of nomes){const b=cria('button',abas,n.slice(l.length+1));b.type='button';b.modelo=n;b.onclick=()=>{guarda(l,n);mostra(n)}}}
    mostra(abaDe(l))};
  const desenha=l=>l?passo2(l):passo1(),foca=()=>{titulo.tabIndex=-1;titulo.focus({preventScroll:true});for(let e=caixa;e;e=e.parentElement)e.scrollTop=0};
  if(atual){/* na janela: abre sempre na linha e na aba da moto aberta */const l=linhaDe(atual);guarda(l,modelo(atual));vai=x=>{desenha(x);foca()};
    caixa.mostraAtual=()=>{usadas[l]=modelo(atual);desenha(linhas.get(l).size>1||todas(l).length>1?l:'');caixa.querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})};caixa.mostraAtual();return}
  /* na página: cada passo tem endereço, e o voltar do navegador vai do segundo para o primeiro */
  const doEndereco=()=>{const x=new URLSearchParams(location.search).get('linha')?.toLowerCase();return [...linhas.keys()].find(l=>l.toLowerCase()===x&&todas(l).length>1)||''};
  vai=l=>{if(!l&&history.state?.passo)return history.back();history.pushState(l?{passo:1}:null,'',escolha+(l?'&linha='+l.toLowerCase():''));desenha(l);foca()};
  addEventListener('popstate',()=>{desenha(doEndereco());foca()});desenha(doEndereco())};
