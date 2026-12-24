/* Qual moto o site mostra: Pop 100, Pop 110i, Bros 150 ou Bros 160.
   Aqui ficam os números e os textos que mudam de uma moto para a outra. As peças ficam em:
     Bros 150: motor-modelo.js,     textos-pecas.js,     textos-injecao.js     e pasta fotos/
     Bros 160: motor-modelo-160.js, textos-pecas-160.js, textos-injecao-160.js e pasta fotos160/
     Pop 100:  motor-modelo-100.js, textos-pecas-100.js, textos-injecao-100.js e pasta fotos100/
     Pop 110i: motor-modelo-110.js, textos-pecas-110.js, textos-injecao-110.js e pasta fotos110/
   Só os arquivos da moto escolhida são baixados. */
(function(){
'use strict';
const MOTOS={
100:{
  marchas:{1:[12,34],2:[17,29],3:[21,26],4:[24,23]},
  primaria:[17,69], pinhao:14, coroa:35, raioRoda:.25,
  molaValvula:26.6, escalaValvula:8, taxa:'8,8',
  bomba:-14/21, rotorBomba:-14/21*.8,
  sobe:0,
  fotos:'fotos100/',
  vistas:{tempos:{c:[0,-92,36],r:180},motor:{c:[0,-62,36],r:222},cambio:{c:[-10,55,-5],r:165}},
  // Câmbio de 4 marchas: onde cada garfo fica em N, 1, 2, 3 e 4, em mm, quem anda junto com ele e as engrenagens que giram soltas.
  cambio4:{garfos:{engate_m:[0,0,3.6,0,-3.6],engate_c:[0,3.6,0,-3.6,0]},deslizam:{desliza_motora3:'engate_m',desliza_movida2:'engate_c'},
    livres:{1:'movida',2:'motora',3:'movida',4:'motora'},
    kick:12/23,engata:2.1},
  casca:'parafusos_carcaca parafusos_tampa_dir parafusos_tampa_esq medidor_oleo oring_medidor suporte_cabo tampa_val_adm tampa_val_esc oring_val_adm oring_val_esc base_estator parafusos_base oring_base retentor_vira tampa_lateral oring_lateral tampa_lateral_dir junta_lateral_dir parafusos_lat_dir',
  fica:'',cambio:'',
  aba:{nome:'Carburador',curto:'Carburador',cartao:'Cuba, boia, agulha e giclês'},
  textos:{
    'ir-inicio':'MOTOR POP 100',
    'm-primaria':'17 e 69 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 35 dentes e o raio da roda estimado em 250 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado a partir de uma Pop 100 de 2009 a 2011, de 97,1 cc, com carburador. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D um motor de moto de 100 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem, quatro marchas e pedal de partida, o carburador por dentro e cada peça com o nome.'
},
110:{
  marchas:{1:[13,35],2:[18,28],3:[22,25],4:[24,22]},
  primaria:[17,69], pinhao:14, coroa:34, raioRoda:.25,
  molaValvula:26.6, escalaValvula:10, taxa:'9,3',
  bomba:-17/18, rotorBomba:-17/18*.8,
  sobe:0,
  fotos:'fotos110/',
  vistas:{tempos:{c:[0,-102,22],r:182},motor:{c:[0,-76,34],r:234},cambio:{c:[-10,55,-5],r:165}},
  cambio4:{garfos:{engate_m:[0,0,3.6,-3.6,0],engate_c:[0,-3.6,0,0,3.6]},deslizam:{desliza_motora4:'engate_m',desliza_movida3:'engate_c'},
    livres:{1:'movida',2:'motora',3:'motora',4:'movida'},
    kick:13/24,engata:-2.1},
  casca:'parafusos_carcaca parafusos_tampa_dir parafusos_tampa_esq medidor_oleo oring_medidor suporte_cabo tampa_pinhao tampao_30 oring_30 tampao_14 oring_14 parafuso_tampa1 borracha_tampa1 parafuso_tampa2 borracha_tampa2',
  fica:'',cambio:'',
  aba:{nome:'Injeção eletrônica',curto:'Injeção',cartao:'Corpo do acelerador, bico e sensores'},
  textos:{
    'ir-inicio':'MOTOR POP 110i',
    'm-primaria':'17 e 69 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 34 dentes e o raio da roda estimado em 250 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado a partir de uma Pop 110i de 2016, de 109,1 cc, com partida a pedal. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D um motor de moto de 110 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem, quatro marchas e pedal de partida, a injeção eletrônica e cada peça com o nome.'
},
150:{
  marchas:{1:[14,39],2:[16,30],3:[22,31],4:[25,28],5:[32,30]},   // dentes: eixo primário, eixo secundário
  primaria:[20,67], pinhao:17, coroa:49, raioRoda:.315,
  molaValvula:28.4,              // altura da mola montada, em mm
  escalaValvula:8,               // topo do gráfico das válvulas, em mm
  bomba:-.625, rotorBomba:-.5,   // voltas da bomba de óleo para cada volta do motor
  partida:[-3.3,13.2],           // engrenagem intermediária e pinhão da partida, para cada volta da movida
  sobe:0,                        // quanto o cabeçote fica mais alto que o da 150, em mm
  fotos:'fotos/',
  vistas:{tempos:{c:[0,-4,97],r:186},motor:{c:[0,-10,63],r:240},cambio:{c:[-10,48,8],r:165}},
  casca:'',fica:'',cambio:''
},
160:{
  marchas:{1:[14,39],2:[16,30],3:[19,27],4:[22,25],5:[28,26]},
  primaria:[22,69], pinhao:16, coroa:48, raioRoda:.315,
  molaValvula:30.7, escalaValvula:10,
  bomba:-22/33, rotorBomba:-22/33*.8,
  partida:[-62/14,62/14*6],
  sobe:17.128,
  fotos:'fotos160/',
  vistas:{tempos:{c:[0,-6,106],r:200},motor:{c:[0,-12,71],r:252},cambio:{c:[-10,48,8],r:165}},
  // Peças que só existem na 160: as de fora, as que ficam com o virabrequim e as do câmbio.
  casca:'tampao_32 tampao_14 oring_32 oring_14 tampa_pinhao paraf_tampa_pinhao tampa_lateral oring_lateral parafuso_tampa parafuso_tampa_lat',
  fica:'contrapeso_a contrapeso_b arruela_bal_esq porca_bal_esq',
  cambio:'guia_pinhao mola_seletor pino_seletor receptor_embreagem arruela_embreagem mola_retorno_braco retentor_braco retentor_saida trava_varao_a trava_varao_b mola_posicionador interruptor_marcha contato_marcha porca_embreagem',
  textos:{   // troca os textos do index.html, que são os da 150
    'ir-inicio':'MOTOR BROS 160',
    'm-primaria':'22 e 69 dentes',
    'm-nota-vel':'Os números de dentes vêm do manual de serviço. A velocidade usa uma coroa de 48 dentes e o raio da roda estimado em 315 mm.',
    'm-rodape':'Projeto educativo independente, sem ligação com a Honda. O motor foi modelado a partir de uma Bros 160 CBS/ABS, de 162,7 cc. Várias formas e medidas são aproximadas: serve para estudar, não para fabricar peças.'
  },
  resumo:'Explore em 3D um motor de moto de 160 cilindradas: os quatro tempos em corte, o motor funcionando com embreagem e cinco marchas, o corpo do acelerador com os sensores e o bico e cada peça com o nome.'
}};

// A escolha fica no endereço (?moto=160) e guardada no navegador. Sem escolha, abre a 150.
const guarda=v=>{try{if(v)localStorage.setItem('moto',v);return localStorage.getItem('moto')}catch(e){return null}};
const pedida=(/[?&]moto=(\d+)/.exec(location.search)||[])[1];
const id=MOTOS[pedida]?pedida:MOTOS[guarda()]?guarda():'150';
if(MOTOS[pedida])guarda(pedida);
window.MOTO=Object.assign({id},MOTOS[id]);

// Troca de moto: guarda a escolha e abre a página de novo na mesma tela.
window.MOTO.troca=novo=>{if(novo===id||!MOTOS[novo])return;guarda(novo);
  const q=location.search.replace(/([?&])moto=\d*&?/,'$1').replace(/[?&]$/,'');
  location.href=location.pathname+q+(q?'&':'?')+'moto='+novo+location.hash};
})();
