/* As Bros e as carenagens de cada grupo de anos: cores, nomes, textos e códigos.
   Códigos do catálogo de peças Honda (moto-pecas-honda.com), vistos em 25/12/2026, sem o final da cor (ZA, ZB...). */
(()=>{'use strict';
/* ---------- Nome e explicação de cada peça. Cada moto troca só o que for diferente nela ---------- */
const P={
 bico:{grupo:'Frente',nome:'Carenagem do farol',outros:'bico, máscara do farol',cor:1,malhas:['bico'],texto:'A peça pintada que contorna o farol. Encaixa por cima da moldura preta.'},
 moldura:{grupo:'Frente',nome:'Moldura do farol com para-brisa',outros:'visor, bolha',malhas:['moldura'],texto:'Peça preta que segura o farol. O para-brisa, em cima, e o queixo, embaixo, fazem parte dela.'},
 farol:{grupo:'Frente',nome:'Farol',outros:'bloco óptico',malhas:['farol_lente','farol_refletor','farol_lampada'],texto:'Farol com uma lâmpada só, HS1 de 35/35 W. Não é carenagem, mas costuma quebrar junto.'},
 tras_farol:{grupo:'Frente',nome:'Tampa de trás do farol',outros:'contra-capa do farol',malhas:['tras_farol','paraf_tras_farol'],texto:'Fecha o farol por trás e prende o conjunto na moto.'},
 paralama_dianteiro:{grupo:'Frente',nome:'Para-lama dianteiro',outros:'bico de pato',cor:1,malhas:['paralama_dianteiro'],texto:'Peça única, da ponta até a aba atrás das bengalas. Presa por quatro parafusos.'},
 aba:{grupo:'Meio',nome:'Aba do tanque',outros:'asa do tanque, tomada de ar',cor:1,par:1,malhas:['aba'],texto:'A parte pintada na lateral do tanque. Vem com o adesivo aplicado, por isso o código muda com a cor e o ano.'},
 aba_inferior:{grupo:'Meio',nome:'Aba inferior do tanque',outros:'defletor preto, complemento da aba',par:1,malhas:['aba_inferior'],texto:'Plástico preto sem pintura, embaixo da aba pintada. O braço vai para trás até a tampa lateral.'},
 tampa_lateral:{grupo:'Meio',nome:'Tampa lateral',outros:'lateral, carenagem lateral',cor:1,par:1,malhas:['tampa_lateral','paraf_lateral'],texto:'Fica embaixo do banco e cobre o filtro de ar e a bateria. Também vem com adesivo aplicado.'},
 rabeta:{grupo:'Traseira',nome:'Rabeta',outros:'carenagem traseira',cor:1,malhas:['rabeta'],texto:'Peça única: a parte de cima, atrás do banco, e os dois braços pintados que descem embaixo das alças.'},
 coxim:{grupo:'Traseira',nome:'Borracha da rabeta',outros:'coxim do bagageiro',par:1,malhas:['coxim'],texto:'Apoios de borracha em cima da rabeta, um de cada lado.'},
 alca:{grupo:'Traseira',nome:'Alça traseira',outros:'alça do garupa, pega-mão',par:1,malhas:['alca'],texto:'Alça para o garupa segurar, uma de cada lado, aparafusada no quadro.'},
 tampa_lanterna:{grupo:'Traseira',nome:'Tampa de manutenção da lanterna',outros:'tampa de baixo da rabeta',cor:1,malhas:['tampa_lanterna'],texto:'Fica por baixo da rabeta. Sai para trocar a lâmpada da lanterna.'},
 lanterna:{grupo:'Traseira',nome:'Lanterna traseira',outros:'luz de freio',malhas:['lanterna_lente','lanterna_fundo'],texto:'Lanterna em forma de V, encaixada entre a rabeta e o para-lama traseiro.'},
 paralama_traseiro:{grupo:'Traseira',nome:'Para-lama traseiro',outros:'suporte da placa',malhas:['paralama_traseiro'],texto:'Contorna a lanterna e segura a placa, a luz da placa e o refletor.'},
 tanque:{grupo:'Tanque e banco',nome:'Tanque de combustível',outros:'',cor:1,malhas:['tanque','tampa_tanque'],texto:'Tanque de 12 litros. É de aço, fica por baixo das abas.'},
 banco:{grupo:'Tanque e banco',nome:'Banco',outros:'assento',malhas:['banco'],texto:'Banco de uma peça só, em dois níveis.'}};
/* lista: 'id' como está acima, ou ['id',{o que muda}] */
const lista=(...l)=>l.map(x=>typeof x==='string'?{id:x,...P[x]}:{id:x[0],...P[x[0]],...x[1]});
/* Um código por lado: lados({anos:'83500-..'}) */
const lados=(d,e,l)=>[['d',d],['e',e]].flatMap(([lado,c])=>l.map(([anos,...fim])=>({lado,anos,codigo:fim.map(f=>c+'-'+f).join('<br>')})));
const um=(...l)=>l.map(([anos,...c])=>({anos,codigo:c.join('<br>')}));
const faixa=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const PRETO='#0c0c0e',GRAFITE='#2a2b2c',ALCA='#333435',ASSENTO='#151617';
window.MODELOS=[
{id:'bros160-2015',titulo:'Bros 160, 2015 a 2021',anos:{160:faixa(2015,2021)},
 muda:['Carenagem do farol inteira, em volta da lente.','Aba do tanque estreita, com um braço preto que vai até a tampa lateral.','Tampa lateral com uma janela atrás e o nome 160 BROS.','2020 e 2021: a tampa lateral e a aba têm código e adesivo novos.'],
 pecas:lista('bico','moldura','farol','tras_farol','paralama_dianteiro','aba','aba_inferior','tampa_lateral','rabeta','coxim','alca','tampa_lanterna','lanterna','paralama_traseiro','tanque','banco'),
 cores:[
  {id:'vermelha',nome:'Vermelha',bola:'#c8101b',pintura:'#c30b17',pintura2:'#c30b17',bico:'#c30b17',rabeta:'#c30b17',lateral:GRAFITE,tanque:'#0b0b0c',alca:ALCA,banco:ASSENTO,letra:'#e8eaeb'},
  {id:'preta',nome:'Preta',bola:'#141416',pintura:PRETO,pintura2:PRETO,bico:PRETO,rabeta:PRETO,lateral:GRAFITE,tanque:'#0b0b0c',alca:ALCA,banco:ASSENTO,letra:'#e8eaeb'},
  {id:'branca',nome:'Branca',bola:'#f4f4f2',pintura:'#eeeeec',pintura2:'#eeeeec',bico:'#eeeeec',rabeta:'#eeeeec',lateral:GRAFITE,tanque:'#0b0b0c',alca:ALCA,banco:ASSENTO,letra:'#e8eaeb'},
  {id:'laranja',nome:'Laranja e branca',bola:'#ee6a12',bola2:'#f4f4f2',pintura:'#eeeeec',pintura2:'#ec640c',bico:'#eeeeec',rabeta:'#ec640c',lateral:'#ec640c',tanque:'#eeeeec',alca:'#eeeeec',banco:ASSENTO,letra:'#f6f6f4',risco:'#1b1c1e',lateralPintada:1,balanca:'preta'}],
 codigos:{
  bico:um(['2015 a 2019','61301-KRE-G00'],['2020 e 2021','61320-K1S-B00','61320-K1S-B10']),moldura:um(['2015 a 2021','61300-KRE-G00']),farol:um(['2019','33120-KRE-G01']),
  tras_farol:um(['2015 a 2017','61310-KRE-G00'],['2018 a 2021','61310-KRE-K00']),paralama_dianteiro:um(['2015 a 2017','61100-KRE-E30'],['2018 a 2021','61100-KRE-K00']),
  aba:lados('19100','19200',[['2015 e 2016','KRE-G00'],['2017','KRE-J50'],['2018','KRE-K00'],['2019','KRE-K10'],['2020 e 2021','K1S-B00','K1S-B10']]),aba_inferior:[{lado:'d',anos:'2015 a 2021',codigo:'19055-KRE-G00'},{lado:'e',anos:'2015 a 2021',codigo:'19065-KRE-G00'}],
  tampa_lateral:lados('83500','83600',[['2015 e 2016','KRE-G00'],['2017','KRE-J50'],['2018','KRE-K00'],['2019','KRE-K00','KRE-K10'],['2020 e 2021','K1S-B00','K1S-B10']]),
  rabeta:um(['2015 a 2021','80200-KRE-G00']),tampa_lanterna:um(['2015 a 2021','80201-KRE-G00']),coxim:lados('81301','81302',[['2015 a 2021','KRE-B00']]),alca:lados('50315','50325',[['2015 a 2021','KRE-G00']]),
  lanterna:um(['2019','33702-KRE-G01']),tanque:um(['2019','06170-KRE-K10']),banco:um(['2019','77200-KRE-G00']),paralama_traseiro:um(['2015 a 2021','84701-KRE-G00'])}},
{id:'bros160-2022',titulo:'Bros 160, 2022 a 2024',anos:{160:faixa(2022,2024)},
 muda:['Carenagem do farol em duas peças pintadas, uma de cada lado. Dá para trocar só um lado.','Aba do tanque grande, com a perna que desce na frente do motor.','Tampa lateral lisa, sem a janela da 2015 a 2021.','Bengalas com sanfona de borracha.','2024: aba e tampa lateral com códigos novos, por causa do adesivo.','Rabeta, alças, lanterna e para-lama traseiro são os mesmos da 2015 a 2021.'],
 sai:{bico:[.16,.1,.3],aba:[.1,.03,.4]},
 pecas:lista(['bico',{par:1,outros:'aplique do farol, lateral da máscara',texto:'São duas peças pintadas, uma de cada lado do farol. Cada lado tem o seu código.'}],['moldura',{texto:'A carenagem preta do meio: o para-brisa, a testa em cima da lente e as laterais de baixo são uma peça só.'}],'farol','tras_farol',['paralama_dianteiro',{texto:'Peça única, mais larga e com vincos mais altos que a da 2015 a 2021. O código é outro.'}],
  ['aba',{texto:'Peça pintada grande: a asa com o nome BROS e a perna com o 160. Vem com o adesivo aplicado.'}],['aba_inferior',{texto:'Plástico preto sem pintura, entre o tanque e a aba. O respiro da frente faz parte dele.'}],'tampa_lateral','rabeta','coxim','alca','tampa_lanterna','lanterna','paralama_traseiro',['tanque',{texto:'Tanque de aço, de 12 litros. Aqui a lateral dele aparece e é pintada.'}],'banco'),
 cores:[
  {id:'vermelha',nome:'Vermelha e cinza, 2022',bola:'#d3101b',bola2:'#77797b',pintura:'#cf0c18',pintura2:'#cf0c18',bico:'#cf0c18',rabeta:'#cf0c18',lateral:'#cf0c18',lateralPintada:1,tanque:'#6f7173',alca:ALCA,banco:ASSENTO,balanca:'preta',letra:'#0f1011',contorno:'#e6e6ec',letra160:'#f3f3f5',faixa1:'#94969a',faixa2:'#0f1011',faixaLat:'#a5a7aa',riscoLat:'#0f1011'},
  {id:'vermelha-preta',nome:'Vermelha e preta, 2024',bola:'#d3101b',bola2:'#111113',pintura:'#cf0c18',pintura2:'#cf0c18',bico:'#cf0c18',rabeta:'#cf0c18',lateral:PRETO,lateralPintada:1,tanque:PRETO,alca:ALCA,banco:'#a3141b',balanca:'preta',letra:'#f3f3f5',contorno:'#0f1011',letra160:'#f3f3f5',faixa1:'#0f1011',faixa2:'#b9bbbf',metade:'#cf0c18',faixaLat:'#0f1011'},
  {id:'branca',nome:'Branca e azul, 2024',bola:'#f4f4f2',bola2:'#16306f',pintura:'#eeeeec',pintura2:'#eeeeec',bico:'#eeeeec',rabeta:'#eeeeec',lateral:'#eeeeec',lateralPintada:1,tanque:'#142a66',alca:ALCA,banco:'#1d2b57',balanca:'preta',letra:'#f3f3f5',contorno:'#142a66',letra160:'#ea6d10',faixa1:'#142a66',faixa2:'#ea6d10',faixaLat:'#142a66',riscoLat:'#ea6d10'},
  {id:'preta',nome:'Preta e azul, 2024',bola:'#141416',bola2:'#16306f',pintura:PRETO,pintura2:PRETO,bico:PRETO,rabeta:PRETO,lateral:PRETO,lateralPintada:1,tanque:'#122a68',alca:ALCA,banco:ASSENTO,balanca:'preta',letra:'#1c46a0',contorno:'#eceef2',letra160:'#f0f1f3',faixa1:'#c9cbcf',faixa2:'#1c46a0',faixaLat:'#d4d6da',riscoLat:'#1c46a0'}],
 codigos:{
  bico:lados('61331','61341',[['2022 a 2024','K1S-B30']]),moldura:um(['2022 a 2024','61320-K1S-B30']),tras_farol:um(['2022','61310-K1S-B30'],['2024','61310-K1S-B31']),paralama_dianteiro:um(['2022 a 2024','61100-K1S-B30']),
  aba:lados('19100','19200',[['2022','K1S-B30'],['2024','K1S-BA0']]),aba_inferior:lados('19055','19065',[['2022 a 2024','K1S-B30']]),tampa_lateral:lados('83500','83600',[['2022','K1S-B30'],['2024','K1S-BA0']]),tanque:um(['2022','06170-K1S-B30']),
  rabeta:um(['2022 a 2024','80200-KRE-G00']),tampa_lanterna:um(['2022 a 2024','80201-KRE-G00']),coxim:lados('81301','81302',[['2022 a 2024','KRE-B00']]),alca:lados('50315','50325',[['2022 a 2024','KRE-G00']]),paralama_traseiro:um(['2022 a 2024','84701-KRE-G00'])}}
];
})();
