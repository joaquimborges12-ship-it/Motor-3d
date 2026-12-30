/* Comparar duas motos: o que o mecânico conferiu em cada par, da moto mais antiga para a mais nova (e Titan antes da Fan).
   peça:[estado, frase]. Estados: mudou, adesivo (mesma forma, outro código), so-a, so-b, nao-conferido. Estado vazio: vale a regra dos códigos, e só a frase entra.
   "Só tem numa" nunca sai da regra: muitas peças existem nas duas motos e só foram desenhadas numa */
window.DIFERENCAS={
 'bros160-2015|bros160-2022':{
  bico:["mudou","Era uma peça só em volta do farol. Na 2022 são duas, uma de cada lado."],
  moldura:["mudou","Na 2022 o para-brisa, a testa e as laterais de baixo são uma peça só."],
  tras_farol:["nao-conferido","O código da 2015 a 2021 ainda não tem confirmação."],
  paralama_dianteiro:["mudou","Mais largo e com vincos mais altos na 2022."],
  aba:["mudou","Na 2022 é maior e tem uma perna que desce na frente do motor."],
  aba_inferior:["mudou","Na 2015 tem um braço que vai até a tampa lateral. Na 2022, não."],
  tampa_lateral:["mudou","Contorno novo. A da 2015 encaixa no braço preto da aba inferior."],
  tanque:["nao-conferido","O código da 2022 ainda não tem confirmação."]
 },
 'bros160-2022|bros160-2025':{
  bico:["mudou","Eram duas peças, uma de cada lado. Na 2025 volta a ser uma peça só."],
  farol:["mudou","Na 2025 o farol é novo, dividido em duas partes, uma em cima da outra."],
  aba:["mudou","Na 2025 é toda preta. A parte pintada passou para a cobertura do tanque."],
  aba_inferior:["so-a"],
  tampa_lateral:["mudou","Na 2025 a lateral tem três peças. Só a de trás é pintada."],
  tampa_dianteira:["so-b","Na 2022 a lateral é uma peça só. Na 2025 são três."],
  tampa_meio:["so-b","Na 2022 a lateral é uma peça só. Na 2025 são três."],
  cobertura_tanque:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  cobertura_central:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  tanque:["mudou","Na 2025 ele fica escondido embaixo das coberturas de plástico."],
  tampa_lanterna:["nao-conferido","Não aparece separada na 2025."]
 },
 'bros150-2003|bros150-2009':{
  bico:["mudou","Na 2003 a peça fecha embaixo da lente. Na 2009 é aberta embaixo."],
  paralama_dianteiro:["mudou","Arredondado na 2003, com vincos na 2009."],
  aba:["mudou","Na 2003 a beira de baixo é reta, com dois parafusos à vista."],
  rabeta:["mudou","Na 2003 ela é comprida e forma a ponta de trás da moto."],
  alca:["mudou","Na 2003 os dois lados são uma peça só. Na 2009 é uma de cada lado."],
  coxim:["nao-conferido","Não aparece na 2003."]
 },
 'bros150-2009|bros150-2013':{
  bico:["mudou","Na 2013 o topo tem um V mais fundo. As lojas vendem separado."],
  paralama_dianteiro:["mudou","Na 2013 os vincos são mais altos e a ponta é mais fina."],
  aba:["mudou","Na 2013 a ponta de baixo desce num bico e os vincos são outros."],
  tampa_dianteira:["nao-conferido","Cinza na 2009 a 2012, preta na 2013. O código da direita é outro. Falta conferir o da esquerda."],
  tampa_lateral:["adesivo","Mesma forma nas fotos da peça. O código muda com o ano e a versão."],
  alca:["nao-conferido","Falta confirmar o código."]
 },
 'bros150-2013|bros160-2015':{
  bico:["mudou","Na 150 o para-brisa pintado faz parte da peça. Na 160 é separado."],
  paralama_dianteiro:["nao-conferido","Falta confirmar o código da 150."],
  moldura:["so-b","Na 150 não há moldura: a carenagem do farol é uma peça só."],
  aba_inferior:["so-b"],
  tampa_dianteira:["so-a","Na 160 a lateral é uma peça só."],
  tampa_lateral:["mudou","Na 150 a lateral tem duas peças. Na 160 é uma só."],
  tampa_lanterna:["nao-conferido","Não aparece separada na 150."]
 },
 'cg160-titan-2016|cg160-titan-2022':{
  paralama_dianteiro:["","Mesma forma nas fotos da peça. O código muda com o ano, e o final dele com a cor."]
 },
 'cg160-titan-2022|cg160-titan-2025':{
  tanque:["mudou","Na 2025 ele fica escondido embaixo das capas de plástico."],
  capa_tanque:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  capa_central:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  paralama_extensao:["nao-conferido"]
 },
 'cg160-fan-2016|cg160-fan-2022':{
  tampa_lateral:["nao-conferido","Código Honda diferente. Há loja que vende a mesma de 2018 a 2024."],
  rabeta:["","O código da direita é o mesmo. Falta conferir o da esquerda."]
 },
 'cg160-fan-2022|cg160-fan-2025':{
  tanque:["mudou","Na 2025 ele fica escondido embaixo das capas de plástico."],
  capa_tanque:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  capa_central:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  tampa_lateral_b:["so-b"],
  paralama_extensao:["nao-conferido"]
 },
 'cg160-start-2016|cg160-start-2022':{},
 'cg160-start-2022|cg160-start-2025':{
  tanque:["nao-conferido","Na 2025 ele fica embaixo das capas. Falta o código para comparar."],
  capa_tanque:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  capa_central:["so-b","Na 2022 o tanque de aço fica à mostra e é pintado."],
  aba:["so-b","A Start de 2022 a 2024 não tem aba."],
  aba_interna:["so-b","A Start de 2022 a 2024 não tem aba."],
  tampa_lateral_b:["so-b"],
  paralama_extensao:["nao-conferido"]
 },
 'cg160-titan-2016|cg160-fan-2016':{
  paralama_dianteiro:["","Mesma forma nas fotos da peça. O código muda com o ano, e o final dele com a cor."],
  tampa_lateral_b:["so-a","Na Fan a tampa lateral é uma peça só."]
 },
 'cg160-titan-2022|cg160-fan-2022':{
  paralama_dianteiro:["","Mesma forma nas fotos da peça. O código muda com o ano, e o final dele com a cor."],
  tampa_lateral_b:["so-a","Na Fan a tampa lateral é uma peça só."]
 },
 'cg160-titan-2025|cg160-fan-2025':{
  aba:["adesivo","Mesma forma nas fotos da peça. Vem com o adesivo de cada moto."],
  tampa_lateral_b:["adesivo","Vem com o adesivo de cada moto."],
  paralama_dianteiro:["adesivo","Vem com a cor e o adesivo de cada moto."]
 },
 'cg160-titan-2016|cg160-fan-2022':{
  paralama_dianteiro:["","Mesma forma nas fotos da peça. O código muda com o ano, e o final dele com a cor."]
 },
 'cg160-fan-2016|cg160-titan-2022':{
  paralama_dianteiro:["","Mesma forma nas fotos da peça. O código muda com o ano, e o final dele com a cor."]
 },
 'biz125-2011|biz125-2025':{
  capa_farol:["mudou","Os códigos conferidos são outros. Na 2025 a ES é tambor e a EX é disco."],
  paralama_dianteiro:["mudou","Formas diferentes nas fotos, e o código é outro."],
  escudo:["so-a","Na 2025 a frente tem três peças: o bico e um painel de cada lado."],
  bico:["so-b","Na 2011 a frente é uma peça só, o escudo."],
  painel_frente:["so-b","Na 2011 a frente é uma peça só, o escudo."]
 },
 'biz125-2006|biz125-2011':{
  capa_farol:["nao-conferido","Falta o código da 2006. Nas duas, a peça muda com o freio da frente."],
  escudo:["mudou","Na 2006 o pisca é em triângulo. Na 2011 é comprido."],
  paralama_dianteiro:["nao-conferido","Parecidos nas fotos. Falta o código da 2006."],
  protetor:["mudou","Na Biz de 2006 a 2010 ele muda em 2009. Pergunte sempre o ano."],
  rabeta:["nao-conferido"],
  tampa_rabeta:["nao-conferido"],
  interna:["nao-conferido"],
  tampa_inferior:["nao-conferido"],
  capa_quadro:["nao-conferido"]
 },
 'biz125-2011|biz125-2018':{
  capa_farol:["mudou","A de 2011 a 2017 muda com o freio. A de 2018 a 2024 é só disco."],
  escudo:["so-a","Na 2018 ele virou três peças: o bico e um painel de cada lado."],
  bico:["so-b","Na 2011 a frente é uma peça só, o escudo."],
  painel_frente:["so-b","Na 2011 a frente é uma peça só, o escudo."],
  paralama_dianteiro:["mudou","Na 2018 tem um vinco marcado do lado."],
  paralama_dentro:["","O mesmo código de 2017 a 2022."],
  paralama_traseiro:["nao-conferido","Há loja que vende o mesmo de 2011 a 2018. Confirme o código."],
  tampa_lateral:["mudou","Os códigos conferidos são outros."],
  capa_quadro:["nao-conferido"],
  tampa_inferior:["nao-conferido"],
  lateral_dentro:["nao-conferido"],
  carcaca_lanterna:["nao-conferido"]
 },
 'biz125-2018|biz125-2025':{
  tampa_lateral:["mudou","Os códigos conferidos são outros."],
  painel_frente:["mudou","Os códigos conferidos são outros."],
  lateral_dentro:["nao-conferido","Não aparece separada na 2025."]
 },
 'pop100-2007|pop100-2013':{
  lateral:["mudou","A de 2013 é maior, tem vincos e chega até o farol."],
  visor:["","Código visto de 2011 em diante. De 2007 a 2010 falta conferir."]
 },
 'pop100-2013|pop110-2016':{
  paralama_dianteiro:["","Na moto branca o código é o mesmo. Nas outras cores falta conferir."],
  lateral:["mudou","As lojas vendem cada uma para a sua moto."],
  rabeta:["so-b"],
  rabeta_central:["so-b"]
 },
 'cg125-fan-2008|cg125-fan-2009':{
  paralama_dianteiro:["","Vale para a azul e a preta de 2009. Na vermelha falta conferir."]
 }
};
/* Compara as peças de duas motos. anoA e anoB são opcionais: sem o ano, só diz que serve se o código for o mesmo em todos os anos conferidos.
   Devolve [{id,nome,grupo,par,estado,frase,a,b}]: a e b são os códigos de cada moto, [{lado,freio,anos,codigos}] */
window.comparaPecas=(A,B,anoA,anoB)=>{'use strict';
  const anosDe=t=>{const n=t.match(/\d{4}/g).map(Number);return / a /.test(t)?Array.from({length:n[1]-n[0]+1},(_,i)=>n[0]+i):n};
  /* A Bros 150 divide a carenagem com a 125, e alguns códigos são só de uma delas: vale o da moto que dá nome ao par */
  const codigos=(m,id,ano)=>(m.codigos[id]||[]).filter(c=>!ano||anosDe(c.anos).includes(ano)).map(c=>({lado:c.lado||'',freio:c.freio||'',moto:c.moto||'',diz:[c.diz,c.versao&&(c.versao.includes(' e ')?'só nas versões ':'só na versão ')+c.versao].filter(Boolean).join(', '),anos:c.anos,codigos:c.codigo.split(/<br>| ou /)}));
  const pelaRegra=(a,b)=>{if(!a.length||!b.length)return 'nao-conferido';
    const chave=c=>c.lado+'|'+c.freio,cada=[...new Set([...a,...b].map(chave))].map(k=>{const x=a.filter(c=>chave(c)===k),y=b.filter(c=>chave(c)===k);if(!x.length||!y.length)return 'falta';
      const igual=new Set([...x,...y].map(c=>[...c.codigos].sort().join())).size===1,algum=x.some(c=>y.some(d=>c.codigos.some(z=>d.codigos.includes(z))));return igual?'serve':algum?'depende':'mudou'});
    /* Um lado diferente já basta para dizer que mudou. Um lado igual não prova o outro */
    const s=new Set(cada),um=l=>[...a,...b].some(c=>c.lado===l);if(um('d')!==um('e'))s.add('falta');return s.has('depende')?'depende':s.has('serve')&&s.size>1||!s.has('serve')&&!s.has('mudou')?'nao-conferido':s.has('mudou')?'mudou':'serve'};
  const direto=DIFERENCAS[A.id+'|'+B.id],par=direto||DIFERENCAS[B.id+'|'+A.id]||{},vira={'so-a':'so-b','so-b':'so-a'};
  const da=new Map(A.pecas.map(p=>[p.id,p])),db=new Map(B.pecas.map(p=>[p.id,p]));
  return [...new Map([...A.pecas,...B.pecas].map(p=>[p.id,p])).values()].flatMap(p=>{const [e,frase='']=par[p.id]||[''],estado0=direto?e:vira[e]||e;
    if(!(da.has(p.id)&&db.has(p.id))&&!estado0)return [];
    const a=codigos(A,p.id,anoA),b=codigos(B,p.id,anoB);return [{id:p.id,nome:p.nome,grupo:p.grupo,par:!!p.par,estado:estado0||pelaRegra(a,b),frase,a,b}]})};
