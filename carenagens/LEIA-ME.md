# Carenagens em 3D

Os seis grupos da Bros por ano. Entra pelo botão Carenagens da página inicial do site; `grupos.js` diz quais já estão liberados.

- `gerador/bros<moto>-<ano>.mjs`: um arquivo por grupo, com as carenagens. O que se repete: `traseira160.mjs`, `traseira150.mjs` (peças comuns), `plasticos150.mjs`, `plasticos160-2022.mjs`, `plasticos160-2025.mjs`, `frente-plastico160.mjs` e `lados-plastico160.mjs` (plásticos, em malhas grossas suavizadas por `casco.mjs`), `resto.mjs` (resto da moto), `motor.mjs` (motor da área Motor), `sombra.mjs` (sombra calculada por raios; `RAIOS=0` pula, `RAIOS=48` é o final), `base.mjs` e `geo.mjs` (ferramentas).
- Refazer o modelo: `cd carenagens/gerador && npm install && npm run gera`.
- `gerador/frente160.mjs`: a frente da Bros 160 de 2015 a 2021 peça por peça (guidão, suspensão, roda e freio), no lugar da frente comum do `resto.mjs`. O que fica dentro do cubo e da bengala é estimado.
- `gerador/tras160.mjs`: a traseira da mesma moto peça por peça (roda, freio a disco, balança, amortecedor, corrente, coroa e pinhão). Os lados de fora vêm de foto; o que fica dentro do cubo e da balança é estimado.
- `gerador/baixo160.mjs`: chassi, bateria com a partida, chicote e parte elétrica da mesma moto. O que se vê do chassi por fora vem de foto; o que fica debaixo do tanque e do banco é estimado.
- `gerador/laterais160.mjs`: pedaleiras, pedais, cavalete lateral e escapamento da mesma moto. O que o motor e os protetores escondem é estimado.
- `gerador/resto150.mjs`: o resto das Bros 150. Junta a frente e as laterais da 160 (o conjunto rolante é igual) com o quadro, a tampa do motor, o freio a tambor e os cabos da 150. `gerador/escape150.mjs`: escapamento e os dois protetores. `gerador/farol150.mjs`: farol. As meias larguras das abas foram medidas cruzando a foto lateral com fotos de três quartos e de cima, com erro de uns 15 mm. `escape150` tem um formato próprio para a 2003 (`modelo:"2003"`). Em `adesivos.js`, `faixaLetras` deita as letras traçadas (BROS13, N150, NXR, KS) numa faixa entre duas beiradas.
- Peça fora das carenagens: em `modelos.js`, um grupo com `conjunto` ganha o botão de ver desmontado; `sai` diz para onde a peça vai e `dentro` marca a que fica escondida.
- `modelos.js` tem as motos, cores, nomes, textos e códigos Honda por ano; `adesivos.js`, os adesivos.
- Para refazer uma só: `RAIOS=48 node bros150-2009.mjs`.
- Bros 125 e 150 de 2003 a 2008: não achei foto de frente; a parte da carenagem abaixo do farol é estimada.
- O resto da moto foi medido em foto lateral de estúdio da 2022, que usa as mesmas rodas, motor, escapamento e banco. Contornos das carenagens vistos de lado: medidos na foto lateral oficial, escala pela distância entre eixos (1.356 mm). Larguras: a olho, por fotos de frente e de cima. Divisão das peças: desenhos do catálogo.
- Fotos e desenhos usados na pesquisa não entram aqui, porque são de terceiros. Os logotipos da Honda também ficaram de fora.

- `grupos.js`: as motos da tela "Qual é a moto?". Para liberar uma moto no site, ponha `pronta:1` nela e a foto de lado em `fotos/<id>.webp`.
- `orcamento.js` e `orcamento.css`: a aba Orçamento do painel. Vários orçamentos, cada um com cliente, ano e cor da moto e preço de venda, guardados só no aparelho (`motor3d-orcamentos` no localStorage; o primeiro da lista é o aberto). Uma mensagem vai ao distribuidor, com código e lado, e outra ao cliente, com preço e sem código.
- O código Honda não fica guardado no orçamento: vem sempre de `modelos.js`, pelo ano escolhido. Corrigiu um código lá, os orçamentos guardados mudam juntos.
- `juntos.js`: as sugestões de "Confira também", por peça. Só hábito de balcão, sem ligação com o catálogo. No mesmo arquivo, `PARALELA_POR_LADO` guarda as exceções à regra do par.
- Original ou paralela: a original entra por lado; a paralela de dois lados entra como par, numa linha e com um preço só (`lado:'par'`, com os dois lados em `lados`).

## CG 160

- `cg160-titan-2022` (Titan 160 de 2022 a 2024) está no site. Só carenagens, para-lama e tanque são clicáveis.
- `gerador/plasticos-titan160.mjs`: carenagens, tanque, farol, banco e alças. `gerador/resto-cg.mjs`: o resto da moto, comum às CG 160.
- `gerador/fotocg.mjs`: a posição da câmera de cada foto usada como medida. `gerador/olha.mjs`: põe o modelo ao lado da foto, visto do mesmo ponto.
- Prova rápida: `RAIOS=0 node cg160-titan-2022.mjs`. Versão final: `RAIOS=48`.
- `cg160-titan-2016` (Titan 160 de 2016 a 2021): `gerador/cg160-titan-2016.mjs` e `gerador/plasticos-titan160-2016.mjs`. Dez cores; o desenho dos adesivos muda com o ano (`c.ano` em `modelos.js`, letras a, b, c e d em `adesivos.js`).
- O tanque e o para-lama dela têm os adesivos num desenho aberto: a altura 500 é o meio de cima, e cresce para o lado direito.
- Mexeu em `resto-cg.mjs`? Gere de novo todas as CG 160 e confira cada uma.
- Estimado: o que fica atrás do motor do lado esquerdo, as larguras da rabeta e do topo do tanque, e o tom das cores.

## Pop

- `pop110-2016`, `pop100-2013` e `pop100-2007` estão no site. Cada uma tem o seu `gerador/<id>.mjs`.
- `gerador/plasticos-pop110.mjs`, `plasticos-pop100.mjs` e `plasticos-pop100-2007.mjs`: carenagens. `painel-pop110.mjs` e `painel-pop100.mjs`: painel. `motor-pop.mjs`, `resto-pop.mjs` e `resto-pop100.mjs`: o resto da moto.
- Peça com nome terminado em `_es` ou `_ex` só aparece nas cores com aquela `versao` em `modelos.js`.
- A lateral de 2013 a 2015 fica sem código: o GFP-B20 é da peça de 2007 a 2012, que não serve nela.
- Não conferido por falta de foto: os rasgos do protetor do escape de 2008 e a seta do adesivo na roxa de 2011.

## Painel das Bros 150

- `gerador/painel150.mjs`: `painel2009` serve de 2009 a 2014; `painel2003` tem o mostrador quadrado (`_es`, até 2005) e o redondo (`_ex`, de 2006 a 2008). Os números são desenhados em `adesivos.js`, em milímetros.

## Pop e Biz: o que muda no orçamento
- Uma moto sem `pronta:1` em `grupos.js` não aparece. Para liberar: o modelo em `modelos.js`, o arquivo `<id>.js`, a foto `fotos/<id>.webp` e `pronta:1` na linha dela. O texto da entrada muda sozinho.
- `anos`: use o nome inteiro, como `'Pop 110i'`, `'Pop 100'`, `'Biz 125'`.
- `deLoja:1` no modelo: a ficha avisa que o código foi visto em loja, e não no catálogo Honda.
- `freio:{capa_farol:[anos]}` no modelo: nesses anos o orçamento pergunta o freio da frente. Nos códigos: `{anos:'2011 a 2017',freio:'tambor',codigo:'...'}` e outro com `freio:'disco'`.
- `avisos:{protetor:[{anos:'2009 e 2010',texto:'modelo com rasgo fino, sem janela triangular'}]}` no modelo: vai na linha da peça e na mensagem ao distribuidor.
- Nos códigos, `cor:['Azul','Cinza'],diz:'só na moto azul ou cinza'` é o código só daquelas cores, e `menos:'Vermelha Special Edition'` é o de todas as cores menos ela. O nome é o da cor em `cores`, sem os anos.
- `versao:'ES e ESD'` num código: ele só vale nessas versões. O texto "só na versão ..." sai na ficha, no comparar e no pedido.
- `coresSem3D:['Prata']` no modelo: a cor aparece no orçamento, mas não nos botões de cor, porque ainda não tem desenho (falta foto da moto inteira).
- Código só entra nos anos em que foi visto. Nos outros o orçamento escreve "Não conferido para este ano".
- Nomes das peças para as sugestões (`JUNTOS_DA_FAMILIA`, em `juntos.js`). Pop: lateral, visor, farol, paralama_dianteiro, rabeta, lanterna, paralama_traseiro. Biz: bico, escudo, capa_farol, capa_tras, painel_frente, paralama_dianteiro, protetor, interna, tampa_lateral, paralama_traseiro.
- Peça pintada vai sem o final da cor no código: `61405-K62-B00`, e não `61405-K62-B00ZA`. O orçamento já pede o final ao distribuidor.

## Comparar duas motos (comparar.html)
- `comparar.html?a=bros160-2015&b=bros160-2022&peca=aba`. `comparar.js` é a tela, `comparar3d.js` o 3D e `diferencas.js` a regra do que mudou e as frases do mecânico, por par.
- `carenagens.js` é uma função, `abreMoto(op)`. A página da moto abre uma; a de comparar abre duas com o mesmo desenhador. O que for mudado ali vale para as duas páginas: teste as duas.
- Moto nova com `pronta:1` em `grupos.js` já entra na comparação pela regra dos códigos. As frases e o "Só tem em uma" só saem de `diferencas.js`.
