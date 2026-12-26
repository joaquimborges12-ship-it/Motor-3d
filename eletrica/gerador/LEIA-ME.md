# Gerador do 3D da área Elétrica

Usa as ferramentas de `carenagens/gerador/` (rode `npm install` lá uma vez).

    node pop110.mjs        # escreve ../pop110/modelo.js e ../pop110/fios.json
    DADOS=../pop110/dados.json node ver.mjs /tmp/a.jpg "90,4,2,560,570,0" .1 '' 1800,1200   # print (90 = lado direito, 0 = frente)

- `medidas.mjs`: milímetros; X=0 no eixo de trás e 1234 no da frente, Y=0 no chão, Z positivo no lado direito.
- `plasticos110.mjs`: plásticos, farol, para-brisa e banco, com as linhas de contorno (`f_linha_`) e de vinco (`f_vinco_`). `foto110.mjs`: câmera das três fotos oficiais, para tirar medida delas.
- `fundo110.mjs` e `motor110.mjs`: a moto transparente (`f_`); o motor vem de `motor-modelo-110.js`.
- `eletrica110.mjs`: componentes (`c_`), conectores (`x_`), pinos, emendas e os pontos por onde o chicote passa.
- `chicote.mjs`: acha o caminho de cada fio, separa os fios lado a lado e suaviza.
- `dados.json` vem do levantamento no manual e manda nos ids: nome sem lugar no 3D faz o gerador parar.

Estimado: larguras, medidas das peças, posição exata sob os plásticos e das emendas dentro da fita.
A Pop 110i só tem partida a pedal. Manual e fotos de terceiros não entram neste repositório.

## As Bros
- `pronta.mjs`: lê a moto que já está em `carenagens/*.js`, tira peso (meshoptimizer: rode `npm i` nesta pasta) e acha sozinho os contornos dos plásticos. `fundobros.mjs` diz o que fica na moto transparente.
- `kit.mjs`: conectores, relés, módulo e o traçado dos fios, para qualquer moto. Por moto: `fundo<N>.mjs`, `eletrica<N>.mjs` e o arquivo de montar (`bros150.mjs`, `bros160.mjs`, `bros150carb.mjs`).
- A `bros150carb` (2003 a 2005) usa a silhueta do motor da 150 da área Motor com carburador: o motor de verdade dela é outro e não temos o 3D (estimado).
- Se a moto mudar em Carenagens, rode de novo o arquivo de montar. A Bros 160 foi montada com o `bros160-2025.js` do commit 8ba64df (ramo claude/project-thread-wrfgyp).
- A `fan2008` (CG 125 Fan de 2006 a 2008) lê `carenagens/cg125-fan-2008.js` (montada com a do commit c190d6a, ramo claude/project-thread-30t2yn, mais nova que a da main) e o motor de vareta de `motor-modelo-2008.js` (final, da main). Quando a carenagem final chegar, basta rodar `gerador/fan2008.mjs` de novo.
- A `fan2009` (CG 125 Fan ES de 2009 a 2011) lê `carenagens/cg125-fan-2009.js` (commit addd5f7, ramo claude/project-thread-30t2yn) e `motor-modelo-2009.js` (cópia de /mnt/project-files/motor-3d/fan125-2009/, de 26/12). Os dois ainda são provisórios e não estão na main. Quando saírem os finais, rode `gerador/fan2009.mjs` de novo e confira as pontas dos fios no motor, no farol e no guidão.
