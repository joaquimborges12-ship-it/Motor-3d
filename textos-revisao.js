/* Tela "Revisão por km": as tabelas de manutenção dos manuais de serviço das cinco motos.
   Cada linha da tabela é [item, o que fazer, a cada quantos km, 1 se também se faz aos 1.000 km, versões].
   O que fazer: trocar, limpar, lubrificar, verificar ou ajustar. Sem versões, a linha vale para todas.
   Quando o item vai ser trocado, a limpeza ou a verificação dele não aparece na mesma revisão, como nas tabelas.
   REV_ITENS tem os nomes e as observações. "medidas" são os valores de cada moto; 'oleo/2011' vale só para aquela versão.
   Onde aparece {vela} ou {valvulas}, o valor sai de DIAG_NUM (textos-diagnostico.js). */
window.REV_ITENS={
diagnostico:{n:'Diagnóstico Honda',verificar:'Verificar se há código de falha'},
linha:{n:'Mangueira de combustível',verificar:'Verificar se está ressecada ou vazando'},
telacomb:{n:'Tela do filtro de combustível'},
filtrocomb:{n:'Filtro de combustível'},
acelerador:{n:'Acelerador',verificar:'Verificar a folga e se volta sozinho'},
filtroar:{n:'Filtro de ar',o:'Antes, se a moto roda em muita poeira ou umidade.'},
respiro:{n:'Respiro do motor',o:'Antes, se roda na chuva ou com o acelerador no máximo.'},
drenoar:{n:'Dreno do filtro de ar',o:'Antes, se roda na chuva ou com o acelerador no máximo.'},
vela:{n:'Vela de ignição',peca:'vela'},
valvulas:{n:'Folga das válvulas',verificar:'Verificar e ajustar',servico:'valvulas'},
oleo:{n:'Óleo do motor',o:'Antes, se a moto roda em muita poeira.',servico:'oleo'},
telaoleo:{n:'Tela do filtro de óleo',servico:'oleo',peca:'tela_oleo'},
centrifugo:{n:'Filtro centrífugo de óleo',servico:'oleo',peca:'tampa_filtro'},
lenta:{n:'Marcha lenta'},
escapamento:{n:'Escapamento',verificar:'Verificar vazamentos e fixação'},
pair:{n:'Ar secundário (PAIR)',verificar:'Verificar as mangueiras'},
filtropair:{n:'Filtro de ar do PAIR'},
evap:{n:'Sistema EVAP',verificar:'Verificar o cânister e as mangueiras'},
corrente:{n:'Corrente de transmissão',verificar:'Verificar a folga, ajustar e lubrificar',o:'Antes, em uso severo, com muita poeira ou lama.'},
deslizador:{n:'Deslizador da corrente',verificar:'Verificar o desgaste'},
fluido:{n:'Fluido de freio',verificar:'Verificar o nível'},
sapatas:{n:'Sapatas de freio',verificar:'Verificar o desgaste',o:'Antes, se roda em estrada de terra, molhada ou com muita poeira.'},
pastilhas:{n:'Pastilhas de freio',verificar:'Verificar o desgaste',o:'Antes, se roda em estrada de terra, molhada ou com muita poeira.'},
freio:{n:'Sistema de freio',verificar:'Verificar o funcionamento e as folgas'},
luzfreio:{n:'Interruptor da luz de freio'},
luzes:{n:'Luzes, painel e interruptores'},
farol:{n:'Farol',ajustar:'Ajustar o facho'},
embreagem:{n:'Embreagem',verificar:'Verificar e ajustar a folga'},
cavalete:{n:'Cavalete lateral'},
suspensao:{n:'Suspensão dianteira e traseira'},
porcas:{n:'Porcas, parafusos e fixações',verificar:'Verificar o aperto'},
rodas:{n:'Rodas',verificar:'Verificar a folga dos rolamentos e os raios'},
rodasliga:{n:'Rodas',verificar:'Verificar a folga dos rolamentos'},
pneus:{n:'Pneus',verificar:'Verificar e calibrar, com o pneu frio'},
direcao:{n:'Coluna de direção',verificar:'Verificar a folga'},
coxins:{n:'Amortecedores e coxins'},
coxinsescape:{n:'Coxins do protetor do escapamento'},
guardapo:{n:'Guarda-pó do cabo da embreagem'},
fluidogarfo:{n:'Fluido da suspensão dianteira'},
eixogarfo:{n:'Eixo e buchas do garfo traseiro'},
travas:{n:'Conjunto de travas',verificar:'Verificar e lubrificar, se precisar'}
};

(function(){
// A tabela da Pop 100, da Biz 125 e da Bros 150 tem quase as mesmas linhas, com revisão a cada 4.000 km.
const FREIOS=[['freio','verificar',4000,1],['luzfreio','verificar',4000]];
const FIM=[['farol','ajustar',4000],['embreagem','verificar',4000,1],['cavalete','verificar',4000],['suspensao','verificar',4000],['porcas','verificar',8000,1]];
const VELA=[['vela','verificar',4000],['vela','trocar',8000]];
const OLEO=[['valvulas','verificar',4000,1],['oleo','trocar',4000,1],['telaoleo','limpar',12000],['centrifugo','limpar',12000],['lenta','verificar',4000,1],['escapamento','verificar',4000]];
const PNEUS=['pneus','verificar',1000,1];
const ANO='Óleo do motor: troque uma vez por ano, mesmo que a moto não chegue ao km.', NIVEL='Nível do óleo: confira todo dia, antes de rodar.', CALIBRA='Pneus: confira e calibre toda semana ou a cada 1.000 km.', DOIS='Fluido de freio: troque a cada 2 anos.';

window.REVISAO={
100:{passo:4000,opcoes:[{n:'Ano da moto',l:[['2010','2007 a 2010'],['2011','2011']]}],
  fonte:{2010:'página 3-4',2011:'página 20-15, do suplemento de 2011'},
  tabela:[['linha','verificar',4000],['telacomb','limpar',4000],['acelerador','verificar',4000],['filtroar','limpar',4000,0,'2010'],['filtroar','trocar',12000],['respiro','limpar',4000],...VELA,...OLEO,
    ['pair','verificar',12000],['filtropair','trocar',24000],['corrente','verificar',1000,1],['sapatas','verificar',4000],...FREIOS,['luzes','verificar',4000,1],...FIM,['rodas','verificar',4000,1],PNEUS,['direcao','verificar',12000,1]],
  medidas:{oleo:'0,7 litro, SAE 20W-50','oleo/2011':'0,7 litro, SAE 10W-30',vela:'{vela}',valvulas:'{valvulas}, com o motor frio',lenta:'1.400 rpm (± 100)',corrente:'Folga de 20 a 30 mm',freio:'Alavanca e pedal: 10 a 30 mm','freio/2011':'Alavanca: 10 a 20 mm. Pedal: 10 a 30 mm',embreagem:'Alavanca: 10 a 20 mm',pneus:'Dianteiro 25 psi. Traseiro 29 psi, ou 36 com garupa'},
  notas:{telacomb:'A partir do modelo 2009, limpe também o filtro do carburador.','filtroar/2011':'O filtro de 2011 é viscoso: não limpe nem passe ar, só troque. Antes, em muita poeira ou umidade.'},
  sempre:[NIVEL,CALIBRA,'Corrente: verifique e lubrifique a cada 1.000 km.',ANO,'Filtro de ar do PAIR: troque a cada 3 anos ou 24.000 km.']},

110:{passo:6000,opcoes:[],fonte:'página 1-21',
  tabela:[['linha','verificar',6000],['acelerador','verificar',6000],['filtroar','trocar',18000],['respiro','limpar',6000],['vela','verificar',6000],['vela','trocar',12000],['valvulas','verificar',6000],['oleo','trocar',6000,1],['telaoleo','limpar',12000],['centrifugo','limpar',12000],['lenta','verificar',6000,1],
    ['corrente','verificar',1000,1],['sapatas','verificar',6000],['freio','verificar',6000,1],['luzfreio','verificar',6000],['farol','ajustar',6000],['embreagem','verificar',6000,1],['cavalete','verificar',6000],['suspensao','verificar',6000],['porcas','verificar',12000,1],['rodas','verificar',6000,1],PNEUS,
    ['direcao','verificar',6000],['direcao','lubrificar',12000],['coxins','verificar',12000],['coxinsescape','verificar',12000],['guardapo','verificar',12000],['fluidogarfo','trocar',18000],['eixogarfo','lubrificar',18000],['travas','verificar',12000]],
  medidas:{oleo:'0,8 litro, SAE 10W-30',vela:'{vela}',valvulas:'{valvulas}, com o motor frio',lenta:'1.400 rpm (± 100)',acelerador:'Folga de 2 a 6 mm',corrente:'Folga de 30 a 40 mm',freio:'Alavanca: 10 a 20 mm. Pedal: 20 a 30 mm',embreagem:'Alavanca: 10 a 20 mm',pneus:'Dianteiro 25 psi. Traseiro 29 psi, ou 36 com garupa',fluidogarfo:'58 cm³ por bengala, óleo 10W'},
  notas:{filtroar:'Filtro viscoso, já vem úmido: só se troca. Antes, em muita poeira, lama ou umidade.',sapatas:'Antes, em muita poeira, lama ou umidade.',oleo:'','direcao:lubrificar':'Troque também o retentor.',fluidogarfo:'Antes, em muita poeira, lama ou umidade.',eixogarfo:'Antes, em muita poeira, lama ou umidade.',travas:'Antes, em muita poeira, lama ou umidade.'},
  sempre:[NIVEL,CALIBRA,'Corrente: verifique e lubrifique a cada 1.000 km.',ANO]},

125:{passo:4000,opcoes:[{n:'Versão',l:[['ks','KS ou ES'],['mais','+ (freio a disco)']]}],fonte:'página 4-4',
  tabela:[['linha','verificar',4000],['acelerador','verificar',4000],['filtroar','limpar',4000],['filtroar','trocar',12000],['drenoar','limpar',4000],...VELA,...OLEO,
    ['corrente','verificar',1000,1],['fluido','verificar',4000,0,'mais'],['pastilhas','verificar',4000,0,'mais'],['sapatas','verificar',4000],...FREIOS,...FIM,['rodas','verificar',4000,1,'ks'],['rodasliga','verificar',4000,0,'mais'],PNEUS,['direcao','verificar',12000,1],['direcao','lubrificar',12000]],
  medidas:{oleo:'0,7 litro, SAE 20W-50',vela:'{vela}',valvulas:'{valvulas}, com o motor frio',lenta:'1.400 rpm (± 100)',acelerador:'Folga de 2 a 6 mm',corrente:'Folga de 25 a 35 mm',fluido:'DOT 3 ou DOT 4','freio/ks':'Alavanca: 10 a 20 mm. Pedal: 20 a 30 mm','freio/mais':'Pedal: 20 a 30 mm',pneus:'Dianteiro 25 psi. Traseiro 33 psi, ou 41 com garupa',embreagem:'Do ponto em que o parafuso encosta, volte 1/8 de volta'},
  notas:{'sapatas/mais':'Só na roda traseira. Antes, se roda em estrada de terra, molhada ou com muita poeira.'},
  sempre:[NIVEL,CALIBRA,'Corrente: verifique e lubrifique a cada 1.000 km.',ANO,[DOIS,'mais']]},

150:{passo:4000,opcoes:[{n:'Modelo',l:[['gasolina','2009 e 2010 a gasolina'],['mix','2010 Mix'],['2011','2011']]},{n:'Freio dianteiro',l:[['tambor','Tambor (KS, ES)'],['disco','Disco (ESD)']]}],
  fonte:{gasolina:'página 4-4',mix:'página 22-27, do suplemento da Mix',2011:'página 24-31, do suplemento de 2011'},
  tabela:[['linha','verificar',4000],['acelerador','verificar',4000],['filtrocomb','trocar',12000,0,'mix 2011'],['filtroar','limpar',4000,0,'gasolina mix'],['filtroar','trocar',12000],['respiro','limpar',4000],...VELA,...OLEO,
    ['corrente','verificar',1000,1],['deslizador','verificar',4000],['fluido','verificar',4000,0,'disco'],['pastilhas','verificar',4000,0,'disco'],['sapatas','verificar',4000],...FREIOS,...FIM,['rodas','verificar',4000,1],PNEUS,['direcao','verificar',12000,1],['direcao','lubrificar',12000]],
  medidas:{oleo:'1,0 litro, SAE 20W-50',vela:'{vela}',valvulas:'{valvulas}, com o motor frio',lenta:'1.400 rpm (± 100)',acelerador:'Folga de 2 a 6 mm',corrente:'Folga de 20 a 30 mm',fluido:'DOT 3 ou DOT 4','freio/tambor':'Alavanca: 20 a 30 mm. Pedal: 15 a 25 mm','freio/disco':'Pedal: 15 a 25 mm',embreagem:'Alavanca: 10 a 20 mm',pneus:'Dianteiro 22 psi. Traseiro 22 psi, ou 29 com garupa'},
  notas:{'filtroar/2011':'O filtro de 2011 é viscoso: não limpe nem passe ar, só troque. Antes, em muita poeira ou umidade.','sapatas/disco':'Só na roda traseira. Antes, se roda em estrada de terra, molhada ou com muita poeira.',porcas:'Antes, se roda fora de estrada.',rodas:'Antes, se roda fora de estrada.'},
  sempre:[NIVEL,CALIBRA,'Corrente: verifique e lubrifique a cada 1.000 km.',ANO,[DOIS,'disco']]},

160:{passo:6000,opcoes:[],fonte:'página 1-39',
  tabela:[['diagnostico','verificar',6000,1],['linha','verificar',6000],['acelerador','verificar',6000],['filtroar','trocar',18000],['drenoar','limpar',6000],['vela','verificar',6000],['vela','trocar',12000],['valvulas','verificar',6000],['oleo','trocar',6000,1],['telaoleo','limpar',12000],['centrifugo','limpar',12000],['lenta','verificar',6000],['evap','verificar',18000],
    ['corrente','verificar',500,1],['deslizador','verificar',6000],['fluido','verificar',6000],['pastilhas','verificar',6000],['freio','verificar',6000,1],['luzfreio','verificar',6000],['farol','ajustar',6000],['embreagem','verificar',6000,1],['cavalete','verificar',6000],['suspensao','verificar',6000],['porcas','verificar',12000,1],['rodas','verificar',6000],PNEUS,['direcao','verificar',12000]],
  medidas:{oleo:'1,0 litro, SAE 10W-30',vela:'{vela}',valvulas:'{valvulas}, com o motor frio',lenta:'1.400 rpm (± 100)',acelerador:'Folga de 2 a 6 mm',corrente:'Folga de 20 a 30 mm',fluido:'DOT 4',embreagem:'Alavanca: 10 a 20 mm',pneus:'Dianteiro 22 psi. Traseiro 22 psi, ou 29 com garupa'},
  // A tabela da página 1-39 diz "verificar" o filtro de ar, mas a página 2-8 manda descartar o elemento nesse mesmo intervalo.
  notas:{filtroar:'Troque antes se estiver muito sujo ou danificado.',drenoar:'Antes, em muita poeira, lama ou umidade.',oleo:'Antes, em muita poeira, lama ou umidade.',pastilhas:'Antes, em muita poeira, lama ou umidade.',corrente:'Antes, em uso severo, na chuva ou fora de estrada.',deslizador:'Antes, se roda fora de estrada.',porcas:'Antes, se roda fora de estrada.',rodas:'Antes, se roda fora de estrada.'},
  sempre:[NIVEL,'Luzes e buzina: confira antes de rodar.',CALIBRA,'Corrente: verifique e lubrifique a cada 500 km.',ANO,DOIS]}
};
})();
