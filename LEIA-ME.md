# MOTOR BROS 150

Site educativo que mostra um motor de moto de 150 cc em 3D, em quatro partes: os quatro tempos em corte, o motor em funcionamento, com embreagem e cinco marchas, a injeção eletrônica e as peças, com foto e cada uma em 3D.

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Textos e botões da página |
| `estilo.css` | Cores e tamanhos |
| `app.js` | Movimento do motor e controles |
| `realismo.js` | Materiais, luz e sombra das peças na aba Peças |
| `som.js` | Som do motor, calculado na hora (não é gravação) |
| `textos-pecas.js` | Nomes e explicações da aba Peças |
| `motor-modelo.js` | As peças do motor em 3D |
| `injecao.js` | A aba Injeção eletrônica: corpo do acelerador, sensores e bico |
| `textos-injecao.js` | Nomes, medidas e explicações da injeção |
| `injecao-modelo.js` | O corpo do acelerador, os sensores e o bico em 3D |
| `fotos/` | Fotos das peças, tiradas deste próprio 3D |
| `fontes/` | Letras do site (Oswald nos títulos e Inter nos textos, licença livre OFL) |
| `biblioteca-3d.js` | Three.js, que desenha o 3D no navegador |
| `LICENCAS.txt` | Licenças das bibliotecas usadas |

Para ver no computador, abra `index.html` com dois cliques. Não precisa instalar nada.

## O que é medido e o que é estimado

Diâmetro, curso, taxa de compressão, ângulos das válvulas e número de dentes das engrenagens vêm do manual de serviço. A biela, as formas externas e a pressão no cilindro são estimadas. O som é calculado a partir da rotação, das válvulas e da pressão do modelo; não é gravação de uma moto. Na injeção eletrônica, tensões, resistências e apertos vêm do manual de serviço; as formas externas são aproximadas. O modelo serve para estudar, não para fabricar peças.

Projeto independente, sem ligação com a Honda.
