# Motor de moto 150 em 3D

Site educativo que mostra um motor de moto de 150 cc em 3D, em quatro partes: os quatro tempos em corte, o motor em funcionamento, com embreagem e cinco marchas, a injeção eletrônica e a lista das peças, cada uma em 3D.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Textos e botões da página |
| `estilo.css` | Cores e tamanhos |
| `app.js` | Movimento do motor e controles |
| `som.js` | Som do motor, calculado na hora (não é gravação) |
| `textos-pecas.js` | Nomes e explicações da aba Peças |
| `motor-modelo.js` | As peças do motor em 3D |
| `injecao.js` | A aba Injeção eletrônica: simulação e botões |
| `textos-injecao.js` | Nomes, medidas e explicações da injeção |
| `injecao-modelo.js` | As peças da injeção em 3D |
| `biblioteca-3d.js` | Three.js, que desenha o 3D no navegador |
| `LICENCAS.txt` | Licenças das bibliotecas usadas |

Para ver no computador, abra `index.html` com dois cliques. Não precisa instalar nada.

## O que é medido e o que é estimado

Diâmetro, curso, taxa de compressão, ângulos das válvulas e número de dentes das engrenagens vêm do manual de serviço. A biela, as formas externas e a pressão no cilindro são estimadas. O som é calculado a partir da rotação, das válvulas e da pressão do modelo; não é gravação de uma moto. Na injeção eletrônica, tensões, resistências, pressões e códigos de falha vêm do manual de serviço; o tempo do bico, a pressão do coletor, a posição das peças na moto e o interior da bomba são estimados. O modelo serve para estudar, não para fabricar peças.

Projeto independente, sem ligação com a Honda.
