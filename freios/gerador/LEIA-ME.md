# Gerador da área Freios e rodas (Bros 160 ESDD com CBS, 2018 em diante)
- `npm install` aqui e em `carenagens/gerador`, depois `RAIOS=24 node monta.mjs` (cerca de 2 minutos). `RAIOS=0` pula a luz; `SO_FICHAS=1` regrava só o `pecas.json`.
- Saída: `freios/bros160/modelo.js` (mesmo formato das Carenagens, nome `bros160-freios`) e `freios/bros160/pecas.json`.
- `freio-dianteiro.mjs`, `freio-traseiro.mjs`, `relacao.mjs`, `suspensao.mjs`, `corte.mjs`: as formas. Rodas, balança e mesas vêm de `carenagens/gerador`.
- `fichas.mjs`: nomes, textos, medidas, apertos, para onde cada peça sai e o movimento. Todo número tem fonte; cursos são aproximados e não vão escritos na tela.
- `__gasta` = peça gasta; `__fatia` e `__fatia_gasta` = pedaço cortado do pneu e a barrinha, só para "Quando trocar" (`pneu-fatia.mjs`, sulco com o dobro da fundura); `__corte` = faces do corte das rodas; `base` = resto da moto numa malha só.
- O pinhão fica 14 mm mais perto da coroa do que nas Carenagens, para a corrente fechar com 128 elos.
- `encaixe160.mjs`: o que muda para a traseira caber na moto inteira (corrente em -64,4, pneu de 110 mm, guia, capa, pedal, interruptor). As duas ESDD usam; a ESD só o pneu.
