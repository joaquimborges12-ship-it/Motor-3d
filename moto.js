/* Qual moto o site mostra: Bros 150 ou Bros 160.
   Aqui ficam os números e os textos que mudam de uma moto para a outra. As peças ficam em:
     Bros 150: motor-modelo.js,     textos-pecas.js,     textos-injecao.js     e pasta fotos/
     Bros 160: motor-modelo-160.js, textos-pecas-160.js, textos-injecao-160.js e pasta fotos160/
   Só os arquivos da moto escolhida são baixados. */
(function(){
'use strict';
const MOTOS={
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
