# Carenagens em 3D

Primeiro grupo: Bros 160, 2015 a 2021. Ainda não tem botão no site; abre em `carenagens/index.html`.

- `gerador/bros160-2015.mjs` desenha as carenagens; `resto.mjs`, o resto da moto; `motor160.mjs` aproveita as peças de fora do motor da área Motor (`motor-modelo-160.js`); `sombra.mjs` calcula por raios a sombra de contato e a do chão (`RAIOS=0` pula, para testar formas depressa); `geo.mjs`, as ferramentas. Cada grupo de anos ganha o seu arquivo.
- Refazer o modelo: `cd carenagens/gerador && npm install && npm run gera`.
- `pecas-bros160-2015.js` tem os nomes e textos; `codigos-bros160-2015.js`, os códigos Honda por ano.
- O resto da moto foi medido em foto lateral de estúdio da 2022, que usa as mesmas rodas, motor, escapamento e banco. Contornos das carenagens vistos de lado: medidos na foto lateral oficial, escala pela distância entre eixos (1.356 mm). Larguras: a olho, por fotos de frente e de cima. Divisão das peças: desenhos do catálogo.
- Fotos e desenhos usados na pesquisa não entram aqui, porque são de terceiros. Os logotipos da Honda também ficaram de fora.
