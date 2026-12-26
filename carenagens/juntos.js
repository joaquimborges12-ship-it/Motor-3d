/* As peças vizinhas que costumam quebrar ou sair junto, por peça, no máximo três. É hábito de balcão, levantado pelo mecânico, e o Joaquim ainda vai conferir.
   Só aparece como sugestão depois que a peça entra no orçamento, nunca entra sozinha. Peça que a moto aberta não tem não aparece; nas que têm par, vale a do mesmo lado. */
window.JUNTOS={
 bico:['moldura','tras_farol','farol'],
 moldura:['bico','farol'],
 lateral_farol:['bolha','aranha'],
 bolha:['lateral_farol'],
 paralama_dianteiro:['bico'],
 aba:['aba_inferior','aba_interna','tampa_lateral'],
 aba_inferior:['aba'],
 aba_interna:['aba'],
 tampa_lateral:['aba','tampa_lateral_b'],
 rabeta:['alca','lanterna','rabeta_central'],
 alca:['coxim','rabeta'],
 paralama_traseiro:['lanterna'],
 cobertura_tanque:['cobertura_central','aba']
};
/* A Pop e a Biz têm outras peças, e a mesma palavra é outra peça nelas: a lista é só delas, pelo começo do id da moto */
window.JUNTOS_DA_FAMILIA={
 pop:{
  lateral:['visor','rabeta','paralama_dianteiro'],
  visor:['farol','lateral','paralama_dianteiro'],
  paralama_dianteiro:['visor'],
  rabeta:['lanterna','rabeta_central','paralama_traseiro','lateral'],
  rabeta_central:['rabeta','lanterna'],
  paralama_traseiro:['lanterna','rabeta']},
 /* A frente da Biz é uma peça só até 2017 (escudo) e de 2018 em diante são o bico e o painel da frente */
 biz:{
  bico:['capa_farol','paralama_dianteiro','painel_frente'],
  escudo:['capa_farol','paralama_dianteiro','protetor'],
  capa_farol:['capa_tras','bico','escudo'],
  capa_tras:['capa_farol'],
  paralama_dianteiro:['bico','escudo'],
  protetor:['bico','escudo','painel_frente','interna'],
  painel_frente:['bico','protetor'],
  interna:['protetor','tampa_lateral'],
  tampa_lateral:['paralama_traseiro','painel_frente'],
  paralama_traseiro:['tampa_lateral']}
};
window.juntosDe=(moto,peca)=>(JUNTOS_DA_FAMILIA[moto.match(/^[a-z]*/)[0]]||JUNTOS)[peca]||[];
/* Regra do Joaquim (25/12/2026): a carenagem paralela de dois lados só vem em par, e a original é vendida por lado.
   Se alguma paralela for vendida solta, ponha aqui o nome dela, como em 'alca' */
window.PARALELA_POR_LADO=[];
