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
 biz:{
  bico:['capa_farol','paralama_dianteiro','lateral_frente','protetor'],
  capa_farol:['farol','capa_painel','bico'],
  capa_painel:['capa_farol'],
  paralama_dianteiro:['bico'],
  protetor:['bico','lateral_frente','tampa_central'],
  lateral_frente:['bico','protetor'],
  tampa_central:['protetor','tampa_lateral'],
  tampa_lateral:['lanterna','paralama_traseiro','lateral_frente'],
  paralama_traseiro:['lanterna','tampa_lateral']}
};
window.juntosDe=(moto,peca)=>(JUNTOS_DA_FAMILIA[moto.match(/^[a-z]*/)[0]]||JUNTOS)[peca]||[];
/* Regra do Joaquim (25/12/2026): a carenagem paralela de dois lados só vem em par, e a original é vendida por lado.
   Se alguma paralela for vendida solta, ponha aqui o nome dela, como em 'alca' */
window.PARALELA_POR_LADO=[];
