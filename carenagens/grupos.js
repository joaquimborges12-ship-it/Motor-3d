/* As motos com a mesma carenagem, por ano. A lista das Bros é do Joaquim; "pronta:1" libera a moto no site: na tela "Qual é a moto?" (index.html do site) e na janela "Trocar moto".
   A família é o começo do nome ("CG 160") e a versão é o resto ("Titan"): moto nova entra sozinha na família dela.
   As duas Pop ficam juntas: com "familia", o nome inteiro aparece embaixo dos anos. */
window.GRUPOS_BROS=[
 {id:'cg160-titan-2025',nome:'CG 160 Titan',periodo:'2025 e 2026',pronta:1},
 {id:'cg160-fan-2025',nome:'CG 160 Fan',periodo:'2025 e 2026',pronta:1},
 {id:'cg160-titan-2022',nome:'CG 160 Titan',periodo:'2022 a 2024',pronta:1},
 {id:'cg160-titan-2016',nome:'CG 160 Titan',periodo:'2016 a 2021',pronta:1},
 {id:'cg160-fan-2016',nome:'CG 160 Fan',periodo:'2016 a 2021',pronta:1},
 {id:'cg160-fan-2022',nome:'CG 160 Fan',periodo:'2022 a 2024',pronta:1},
 {id:'cg160-start-2025',nome:'CG 160 Start',periodo:'2025 e 2026',pronta:1},
 {id:'cg160-start-2022',nome:'CG 160 Start',periodo:'2022 a 2024',pronta:1},
 {id:'cg160-start-2016',nome:'CG 160 Start',periodo:'2016 a 2021',pronta:1},
 {id:'bros160-2025',nome:'Bros 160',periodo:'2025 e 2026',pronta:1},
 {id:'bros160-2022',nome:'Bros 160',periodo:'2022 a 2024',pronta:1},
 {id:'bros160-2015',nome:'Bros 160',periodo:'2015 a 2021',pronta:1},
 {id:'bros150-2013',nome:'Bros 150',periodo:'2013 e 2014',pronta:1},
 {id:'bros150-2009',nome:'Bros 150',periodo:'2009 a 2012',tambem:'Serve também na Bros 125 de 2013 a 2015',pronta:1},
 {id:'bros150-2003',nome:'Bros 150',periodo:'2003 a 2008',tambem:'Serve também na Bros 125 de 2003 a 2005',pronta:1},
 {id:'pop110-2016',nome:'Pop 110i',periodo:'2016 a 2025',familia:'Pop',pronta:1},
 {id:'pop100-2013',nome:'Pop 100',periodo:'2013 a 2015',familia:'Pop',pronta:1},
 {id:'pop100-2007',nome:'Pop 100',periodo:'2007 a 2012',familia:'Pop',pronta:1},
 {id:'biz125-2025',nome:'Biz 125',periodo:'2025 e 2026',pronta:1},
 {id:'biz125-2018',nome:'Biz 125',periodo:'2018 a 2024',tambem:'Serve também na Biz 110i de 2018 em diante',pronta:1},
 {id:'biz125-2011',nome:'Biz 125',periodo:'2011 a 2017',tambem:'Serve também na Biz 100 de 2013 a 2015 e na Biz 110i de 2016 e 2017',pronta:1},
 {id:'biz125-2006',nome:'Biz 125',periodo:'2006 a 2010',pronta:1}
];
/* Só se comparam motos da mesma linha: entre linhas, peças de mesmo nome nunca foram a mesma peça */
window.mesmaLinha=(a,b)=>{const linha=id=>GRUPOS_BROS.find(g=>g.id===id)?.nome.split(' ')[0];return linha(a)===linha(b)};
/* Os cartões com foto, separados por família, na ordem da lista. raiz = caminho até a pasta carenagens; atual = a moto aberta. A moto sem pronta:1 não aparece */
/* sem = moto que não aparece; travada = aparece, mas não dá para escolher; marca = só as da mesma linha desta moto (Bros com Bros, CG com CG); antes = moto cuja família vem primeiro; endereco = para onde o cartão leva */
window.cartoesDeMotos=(caixa,{raiz='',atual,sem,travada,marca,antes,endereco=id=>raiz+'index.html?moto='+id})=>{
  const cria=(tag,pai,texto,classe)=>{const e=document.createElement(tag);if(texto)e.textContent=texto;if(classe)e.className=classe;pai.append(e);return e},filas={};caixa.replaceChildren();
  /* No celular a página é comprida: os nomes das famílias levam até cada uma */
  const pular=raiz&&cria('nav',caixa,null,'pular');pular&&pular.setAttribute('aria-label','Famílias');
  const familiaDe=g=>g.familia||g.nome.match(/^\S+ \d+/)?.[0]||g.nome,primeira=antes&&familiaDe(GRUPOS_BROS.find(g=>g.id===antes)),naFrente=g=>familiaDe(g)===primeira;
  for(const g of [...GRUPOS_BROS.filter(naFrente),...GRUPOS_BROS.filter(g=>!naFrente(g))]){if(!g.pronta||g.id===sem||marca&&!mesmaLinha(g.id,marca))continue;const familia=familiaDe(g),versao=g.familia?g.nome:g.nome.slice(familia.length).trim();
    if(!filas[familia]){const s=cria('section',caixa);const t=cria('h3',s,familia);if(pular){t.tabIndex=-1;const b=cria('button',pular,familia);b.type='button';b.onclick=()=>{s.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});t.focus({preventScroll:true})}}
      filas[familia]=cria('div',s,null,'fila')}
    const a=cria('a',filas[familia]),f=cria('span',a,'','foto'),i=cria('img',f);
    if(g.id===travada){a.setAttribute('aria-disabled','true');a.setAttribute('role','link')}else{a.href=endereco(g.id);a.dataset.moto=g.id}i.src=raiz+'fotos/'+g.id+'.webp';i.alt='';if(g.id===atual)a.setAttribute('aria-current','true');
    cria('strong',a,g.periodo);if(versao||g.tambem)cria('small',a,[versao,g.tambem].filter(Boolean).join('. '))}};
/* "CG, Bros e Pop": as famílias que já estão no site, para o texto da entrada */
window.familiasProntas=()=>{const l=[...new Set(GRUPOS_BROS.filter(g=>g.pronta).map(g=>g.nome.split(' ')[0]))];return l.length<2?l.join(''):l.slice(0,-1).join(', ')+' e '+l[l.length-1]};
