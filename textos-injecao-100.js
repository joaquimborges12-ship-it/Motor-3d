/* Textos da tela Ver o carburador da Pop 100. Pode editar os nomes (n) e as explicações à vontade. Todo número com página foi tirado do manual de serviço desta moto.
   INJ_ITENS, as peças:
   ids     = peças que acendem no 3D (não mudar)          f = a frase da lista          t = o que é e para que serve, em até duas frases
   dados   = até 3 medidas: nome, valor e página          falha = o que acontece quando dá defeito          codigos = piscadas da luz da injeção
   teste   = como conferir a peça                         cuidado = aviso para quem mexe
   motor   = a peça fica longe do conjunto e aparece no motor inteiro, vista desta direção (não mudar)
   INJ_CAMINHO, os passos: sem ids, o passo não tem peça neste 3D. modo = como o conjunto aparece.
   INJ_NUMEROS e INJ_AVISOS: o que fica fechado no fim do caminho. */
window.INJ_ITENS=[
 {id:'carburador',n:'Carburador',ids:'carburador',f:'Mistura a gasolina com o ar.',t:'O motor puxa o ar por dentro dele. A passagem é mais estreita no meio, o ar acelera ali e suga a gasolina da cuba pelos giclês.',dados:[['Identificação (2009 em diante)','PB5BK','1-7'],['Diâmetro do venturi','14 mm','1-5'],['Marcha lenta','1.400 ± 100 rpm','1-7']],falha:'O motor custa a pegar, morre ou perde força.',cuidado:'Drene a gasolina antes de soltar e trabalhe em lugar ventilado. Não passe arame nos furos, porque eles são calibrados.'},
 {id:'cuba',n:'Cuba da boia',ids:'cuba junta_cuba parafuso_dreno_cuba oring_dreno_cuba',f:'Guarda a gasolina que o motor vai puxar.',t:'O nível fica sempre o mesmo. O parafuso de dreno, embaixo, esvazia a cuba.',dados:[['Aperto dos parafusos','2,1 N.m','5-3'],['Aperto do parafuso de dreno','1,5 N.m','5-3']],falha:'Gasolina velha entope os giclês.',teste:'Solte o dreno: tem que sair gasolina limpa.',cuidado:'Se a moto for ficar parada por mais de um mês, drene a cuba.'},
 {id:'boia',n:'Boia e válvula da boia',ids:'boia valvula_boia',f:'Mantém o nível certo dentro da cuba.',t:'A boia sobe junto com a gasolina e empurra a válvula, que fecha a entrada. Quando o nível baixa, a válvula abre de novo.',dados:[['Nível da boia','10,7 mm','5-12']],falha:'Nível alto: mistura rica. Nível baixo: mistura pobre.',teste:'Meça com o medidor de nível. Não tem regulagem: fora da medida, troca.'},
 {id:'pistonete',n:'Pistão de aceleração',ids:'pistonete mola_carb',f:'Sobe com o cabo e libera o ar.',t:'Também chamado de pistonete. Quando você solta a manopla, a mola fecha.',dados:[['Diâmetro do venturi','14 mm','1-5']],falha:'Riscado, a aceleração fica irregular.',teste:'Tem que subir e descer livre, sem riscos.'},
 {id:'agulha',n:'Agulha do carburador',ids:'agulha_carb',f:'Dosa a gasolina no meio da aceleração.',t:'Fica presa no pistão de aceleração. Ela é cônica: quanto mais o pistão sobe, mais gasolina passa em volta dela.',falha:'Gasta, a mistura muda.',teste:'Olhe se tem riscos e desgaste.'},
 {id:'principal',n:'Giclê principal',ids:'gicleur_principal',f:'Dosa a gasolina com o acelerador aberto.',t:'Furo calibrado por onde passa a gasolina em aceleração média e alta.',dados:[['Número','85','5-3'],['Aperto','1,5 N.m','5-3']],falha:'Entupido, falta força e o motor falha.',teste:'Olhe contra a luz. Limpe só com ar, nunca com arame.'},
 {id:'pulverizador',n:'Pulverizador e giclê de agulha',ids:'pulverizador gicleur_agulha',f:'Mistura ar na gasolina antes de ela subir.',t:'A gasolina vem do giclê principal. O giclê de agulha fica em cima do pulverizador, e a agulha trabalha por dentro dos dois.',dados:[['Aperto do pulverizador','2,5 N.m','5-3']],falha:'Entupido, falha ao acelerar.',teste:'Limpe com ar.',cuidado:'Na montagem, o lado de diâmetro menor do giclê de agulha fica virado para o pulverizador.'},
 {id:'lenta',n:'Giclê de marcha lenta',ids:'gicleur_lenta',f:'Dosa a gasolina na marcha lenta.',t:'Furo calibrado, bem menor, por onde passa a gasolina com o acelerador fechado.',dados:[['Número (2009 em diante)','35 x 35','1-7'],['Número (2007 e 2008)','38 x 38','1-7'],['Aperto','1,5 N.m','5-3']],falha:'Entupido, o motor morre na marcha lenta.',teste:'Olhe contra a luz. Limpe só com ar, nunca com arame.'},
 {id:'mistura',n:'Parafuso de mistura',ids:'parafuso_mistura mola_mistura arruela_mistura oring_mistura',f:'Acerta a gasolina da marcha lenta.',t:'Ele acerta a gasolina e o ar com o acelerador fechado.',dados:[['Abertura inicial (2009 em diante)','1 volta e 1/2','5-16'],['Abertura inicial (2007 e 2008)','1 volta e 7/8','5-16']],falha:'Marcha lenta irregular.',teste:'Conte as voltas até encostar de leve, sem forçar.',cuidado:'O parafuso de mistura já vem ajustado da fábrica. Para limpar, conte as voltas antes de tirar e nunca aperte com força no fundo.'},
 {id:'aceleracao',n:'Parafuso de aceleração',ids:'parafuso_lenta',f:'Acerta a rotação da marcha lenta.',t:'Ele segura o pistão de aceleração um pouco aberto.',dados:[['Marcha lenta','1.400 ± 100 rpm','5-17']],falha:'Marcha lenta alta ou baixa.',teste:'Ajuste com o motor quente.'},
 {id:'afogador',n:'Afogador',ids:'afogador',f:'Fecha o ar para pegar frio.',t:'Com menos ar, a mistura fica mais rica.',falha:'Esquecido fechado, deixa a mistura rica.',teste:'Veja se abre todo.'},
 {id:'corte',n:'Válvula de corte de ar',ids:'diafragma_ar mola_ar tampa_ar parafusos_ar',f:'Evita estouros no escape ao soltar o acelerador.',t:'Quando você solta o acelerador, o vácuo do motor puxa o diafragma e fecha uma passagem de ar. A mistura fica um pouco mais rica.',dados:[['Aperto da tampa','2,1 N.m','5-3']],falha:'O escape estoura na desaceleração.',teste:'O diafragma não pode ter furos.'},
 {id:'coletor',n:'Coletor de admissão',ids:'coletor isolador oring_coletor oring_coletor2 parafusos_coletor',f:'Leva a mistura do carburador até o cabeçote.',t:'O isolador segura o calor do motor.',dados:[['Aperto dos parafusos','12 N.m','6-4']],falha:'Se entrar ar pela emenda, a mistura fica pobre.',cuidado:'Troque os anéis de vedação quando desmontar.'}];
window.INJ_CAMINHO=[
 {n:'Torneira e tela',f:'A gasolina desce do tanque por gravidade.'},
 {n:'Cuba e boia',f:'Guardam um pouco, sempre no mesmo nível.',ids:'cuba boia valvula_boia',modo:'corte'},
 {n:'Pistão de aceleração',f:'O cabo levanta o pistão e deixa passar mais ar.',ids:'pistonete mola_carb',modo:'corte'},
 {n:'Giclês e agulha',f:'O ar que passa puxa a gasolina por furos calibrados.',ids:'gicleur_principal gicleur_lenta gicleur_agulha pulverizador agulha_carb',modo:'corte'},
 {n:'Coletor',f:'Leva a mistura pronta para a válvula.',ids:'coletor isolador',modo:'inteiro'}];
window.INJ_NUMEROS=[
 ['Identificação, 2009 em diante','PB5BK','1-7'],
 ['Identificação, 2007 e 2008','PB5BG','1-7'],
 ['Marcha lenta','1.400 ± 100 rpm','1-7'],
 ['Chegada da gasolina','por gravidade']];
window.INJ_AVISOS=[];
