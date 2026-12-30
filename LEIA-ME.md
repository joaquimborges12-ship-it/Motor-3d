# MOTORES EM 3D: Pop 100, Pop 110i, Biz 125, Bros 150 e Bros 160

Site educativo que mostra em 3D os motores da Pop 100, da Pop 110i, da Biz 125, da Bros 150 e da Bros 160, cada um com endereço próprio. O site abre na escolha do motor. Cada motor aparece, em quatro partes: os quatro tempos em corte, o motor em funcionamento, com embreagem e marchas (cinco nas Bros, quatro nas Pop e na Biz), a injeção eletrônica (ou o carburador, na Pop 100) e as peças, com foto e cada uma em 3D.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Textos e botões da página |
| `topo.css` | Cores, letra e a barra de cima, das duas áreas |
| `estilo.css` | O visual da área Motor; cada tela tem também o seu (`passo.css`, `treino.css`...) |
| `moto.js` | A escolha entre as cinco motos e os números de cada uma (dentes, molas, câmera) |
| `versoes-150.js` | As duas versões da Bros 150: ES e ESD de 2009 a 2011, com injeção e partida elétrica, e KS de 2006 a 2008, com carburador e partida a pedal (peças, códigos, apertos e passos que mudam) |
| `textos-injecao-ks.js` | Os textos da tela Ver o carburador da Bros 150 KS |
| `app.js` | Movimento do motor e controles |
| `queima.js` | A queima dentro do motor (ar, gasolina, faísca, chama e gases): com volume, no motor transparente de Ligar o motor, e no corte de Ver os 4 tempos. Os números de cada moto ficam em `moto.js`, no bloco `queima` |
| `realismo.js` | Materiais, luz e sombra das peças na aba Peças e, nas Pop e na Biz, no motor fechado |
| `comandos.js`, `comandos.css` | A barra da tela Ligar o motor: ligar e desligar, marcha, acelerador, velocidade e os dados da marcha |
| `treino.js`, `treino.css` | A tela Treinamento: achar a peça no motor e as trilhas do vendedor e do mecânico. O progresso fica guardado só no aparelho |
| `treino-conteudo.js` | As etapas e as perguntas do treinamento, com os valores dos manuais de cada moto |
| `treino-achar.js` | Quais peças dá para achar e tocar no 3D (arquivo gerado) |
| `diagnostico.js`, `diagnostico.css`, `textos-diagnostico.js` | Tela Diagnóstico: sintomas, códigos da luz da injeção e ordem dos testes. Para mudar um texto, mexa só no `textos-diagnostico.js` |
| `cliente.js`, `cliente.css` | A tela Mostrar ao cliente: a peça boa ao lado da gasta. O desgaste é desenhado na hora sobre a mesma peça |
| `trocas.js` | Os serviços: o que se troca junto, o que se confere e os textos de Mostrar ao cliente. É aqui que se muda a lista |
| `passo.js`, `passo.css` | A tela Passo a passo: desmontar e montar em 3D, com ferramentas e apertos |
| `passos-100.js`, `passos-110.js`, `passos-125.js`, `passos-150.js`, `passos-160.js` | A ordem, os textos e os apertos do passo a passo de cada moto. O formato está explicado em `passos-150.js` |
| `desmonta.js`, `desmonta.css` | A tela Desmontar: tocar em uma peça ou parafuso, pintar de vermelho e ocultar |
| `explode.js`, `explode.css` | A tela Vista explodida: o motor aberto, com régua, partes e toque na peça. A ordem das peças fica em FILAS, explicada no começo do arquivo. Peça nova no modelo precisa entrar em uma fila: as que faltam aparecem em `window.__explodeFalta` |
| `completa/` | A área Moto completa: a Bros 160 de 2015 a 2017 inteira. `completa.js` é a tela, `cena.js` é o 3D, que usa os modelos de `carenagens/` e `freios/` e, em `completa/bros160-2015/`, o motor por dentro (`motor.js`), a elétrica (`extras.js`) e a lista de peças (`pecas.js`). Esses três são gerados: mudou um texto, código ou modelo nas outras áreas, rode `node completa/ferramentas/junta.mjs` (e antes `motor.mjs`, se mudou o motor). O que é só desta tela fica em `completa/ferramentas/ajustes.mjs` |
| `som.js` | Som do motor, calculado na hora (não é gravação) |
| `textos-pecas.js` | Nomes e explicações da aba Peças |
| `locais-pecas.js` | Localização de cada peça no estoque, das quatro motos (copiada do ERP, não se atualiza sozinha) |
| `ficha-100.js`, `ficha-110.js`, `ficha-125.js`, `ficha-150.js`, `ficha-160.js` | Medidas, limites, apertos e códigos Honda das peças de cada moto. O começo de cada arquivo explica o formato |
| `index.html`, no bloco `funcoes` | O menu: um cartão para cada função. A lista ao lado (computador) e a janela "Tudo que dá para fazer" (celular) são cópias destes cartões |
| `ficha.js`, `ficha.css` | A ficha técnica na aba Peças e o quadro "Dados do motor" |
| `edicoes.js` | Guarda no aparelho os nomes e as localizações mudados no site |
| `motor-modelo.js` | As peças do motor em 3D |
| `injecao.js` | A aba Injeção eletrônica: corpo do acelerador, sensores e bico |
| `injecao-painel.js` | O painel da injeção e do carburador: a lista de peças em camadas e o caminho da gasolina |
| `nomes.js` | Os nomes das peças em volta do 3D, na injeção e no carburador: colunas com linha fina, ou números no celular |
| `textos-injecao.js` | Nomes, medidas e explicações da injeção |
| `injecao-modelo.js` | O corpo do acelerador, os sensores e o bico em 3D |
| `fotos/` | Fotos das peças, tiradas deste próprio 3D |
| `motor-modelo-160.js`, `textos-pecas-160.js`, `textos-injecao-160.js`, `fotos160/` | O mesmo que os quatro de nome parecido, para a Bros 160 |
| `motor-modelo-100.js`, `textos-pecas-100.js`, `textos-injecao-100.js`, `fotos100/` | O mesmo, para a Pop 100 |
| `motor-modelo-110.js`, `textos-pecas-110.js`, `textos-injecao-110.js`, `fotos110/` | O mesmo, para a Pop 110i |
| `motor-modelo-125.js`, `textos-pecas-125.js`, `textos-injecao-125.js`, `fotos125/` | O mesmo, para a Biz 125 |
| `motor-modelo-2008.js`, `textos-pecas-2008.js`, `textos-injecao-2008.js`, `ficha-2008.js`, `passos-2008.js`, `fotos2008/` | O mesmo, para a CG 125 Fan 2008, a única com comando de varetas |
| `motor-modelo-2009.js`, `textos-pecas-2009.js`, `textos-injecao-2009.js`, `ficha-2009.js`, `passos-2009.js`, `fotos2009/` | O mesmo, para a CG 125 Fan de 2009 a 2011, com comando no cabeçote, carburador e partida elétrica (ES) |
| `alimentacao.js` | A aba do carburador (Pop 100) e da injeção (Pop 110i e Biz 125), feita com as peças do próprio motor |
| `fontes/` | Letra do site (Archivo). Oswald e Inter ficam só para os desenhos do 3D das carenagens. Licença livre OFL |
| `biblioteca-3d.js` | Three.js, que desenha o 3D no navegador |
| `LICENCAS.txt` | Licenças das bibliotecas usadas |

Para ver no computador, abra `index.html` com dois cliques e escolha o motor. Cada um também abre direto pelo endereço: `?moto=100`, `?moto=110`, `?moto=125`, `?moto=150`, `?moto=160`, `?moto=2008` ou `?moto=2009` (CG 125 Fan 2008 e 2009). Não precisa instalar nada.

## O que é medido e o que é estimado

Diâmetro, curso, taxa de compressão, ângulos das válvulas e número de dentes das engrenagens vêm do manual de serviço. A biela, as formas externas e a pressão no cilindro são estimadas. O som é calculado a partir da rotação, das válvulas e da pressão do modelo; não é gravação de uma moto. Na injeção eletrônica, tensões, resistências e apertos vêm do manual de serviço; as formas externas são aproximadas. Na Pop 110i, os dentes e os elos da corrente de comando vêm do catálogo de peças. Na Pop 100 eles são estimados. Nas duas, os dentes da bomba de óleo foram contados no desenho, e o raio da roda e parte dos rolamentos são estimados. Na Biz 125, os elos da corrente de comando, a rotação em que a embreagem centrífuga pega e a posição dos eixos do câmbio são estimados. Na Bros 160, medidas de rolamentos, retentores e arruelas vêm do catálogo de peças. O modelo serve para estudar, não para fabricar peças.

Projeto independente, sem ligação com a Honda.
