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
/* Regra do Joaquim (25/12/2026): a carenagem paralela de dois lados só vem em par, e a original é vendida por lado.
   Se alguma paralela for vendida solta, ponha aqui o nome dela, como em 'alca' */
window.PARALELA_POR_LADO=[];
