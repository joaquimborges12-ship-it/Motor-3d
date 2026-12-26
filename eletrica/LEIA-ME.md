# Área Elétrica

A moto transparente com o chicote, um circuito por vez, os testes com multímetro e os conectores. No site: Pop 110i, Biz 125 ES (injetada, 2009 e 2010), Bros 150 ESD (injetada, 2009 e 2010), Bros 160 CBS (2025) e Bros 150 ESD com carburador (2003 a 2005).

- `index.html`, `eletrica.css`, `eletrica.js`: a tela. O caminho de cada circuito é montado a partir dos passos do `dados.json`.
- `cena.js`: o 3D (vidro, componentes, fios e corrente). `nomes.js`: os nomes em volta.
- `pop110/dados.json`: componentes, conectores, fios, circuitos, módulo e testes, com a página do manual em `fonte`. `pop110/fios.json`: a linha do meio de cada fio, em mm. `pop110/modelo.js`: as peças. `pop110/dados.js` é gerado.
- Mudou algum desses? `node eletrica/ferramentas/confere.mjs pop110` e depois `node eletrica/ferramentas/junta.mjs pop110`.
- `ferramentas/foto.mjs`: refaz a foto da página inicial. `gerador/`: refaz o 3D.
- Moto nova: uma pasta com os mesmos três arquivos, uma linha em `motos.js` e uma foto de cada moto (`ferramentas/foto.mjs <id>`). Com duas motos, o nome em cima vira o botão Trocar moto.
- No fio, `grosso` engrossa o tubo e `cor_estimada` troca o nome da cor por "Cabo grosso".
- Os nomes das peças do modelo: `f_` fundo, `c_` componente, `x_` conector.
