# Área Elétrica

A moto transparente com o chicote, um circuito por vez, os testes com multímetro e os conectores. No site: CG 125 Fan (2006 a 2008), CG 125 Fan ES (2009 a 2011), Pop 110i, Biz 125 ES (injetada, 2009 e 2010), Bros 150 ESD (injetada, 2009 e 2010), Bros 160 CBS (2025), Bros 150 ESD com carburador (2003 a 2005), CG 160 Titan e Fan (2016 e 2017, e 2018 a 2021) e CG 160 Start (2018 a 2021).

- `index.html`, `eletrica.css`, `eletrica.js`: a tela. O caminho de cada circuito é montado a partir dos passos do `dados.json`.
- `cena.js`: o 3D (vidro, componentes, fios e corrente). `nomes.js`: os nomes em volta.
- `pop110/dados.json`: componentes, conectores, fios, circuitos, módulo e testes, com a página do manual em `fonte`. `pop110/fios.json`: a linha do meio de cada fio, em mm. `pop110/modelo.js`: as peças. `pop110/dados.js` é gerado.
- Mudou algum desses? `node eletrica/ferramentas/confere.mjs pop110` e depois `node eletrica/ferramentas/junta.mjs pop110`.
- `ferramentas/foto.mjs`: refaz a foto da página inicial; com o id da moto, refaz a da janela Trocar moto (de lado, com os plásticos pintados). `gerador/`: refaz o 3D.
- A área começa na escolha das motos, em `../index.html?area=eletrica`; sem `?moto=`, esta página leva para lá.
- Moto nova: uma pasta com os mesmos três arquivos, uma linha em `motos.js` e uma foto de cada moto (`ferramentas/foto.mjs <id>`). O nome em cima é o botão Trocar moto.
- Campos de `motos.js` para a janela Trocar moto: `cor` é a cor dos plásticos na foto e `pintada` são os plásticos que recebem essa cor (nomes das peças `f_...` do modelo, sem o `f_`); `preta` são os que ficam pretos na moto de verdade, se houver. Se o nome se repetir, `curto` é o nome no cartão e `tipo` diz o que muda, como Carburador. A cor é só da foto: no 3D a moto continua cinza. A ordem dos cartões sai sozinha do nome e do ano, igual à das Carenagens.
- No fio, `grosso` engrossa o tubo e `cor_estimada` troca o nome da cor por "Cabo grosso".
- Os nomes das peças do modelo: `f_` fundo, `c_` componente, `x_` conector.
- Com dez motos ou mais, a escolha sai separada por modelo (`../escolha.js`). `modelo` é o título do grupo quando não é o nome sem a versão, `topo` é o nome no alto do celular, e `previa:1` esconde a moto até ela ser aprovada.
