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
