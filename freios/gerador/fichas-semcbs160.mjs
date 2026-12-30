// Fichas da Bros 160 ESDD de 2015 a 2017: disco nas duas rodas, sem CBS. Parte do pecas.json da Bros 160 com CBS e troca o freio, as fontes e os códigos.
// Não há manual de serviços de 2015 a 2017: número do suplemento de 2018 a 2019 ou do manual de 2025 leva sempre a nota do ano.
import {readFileSync,writeFileSync} from 'fs';
import {linhaDoMeio} from './comum.mjs';
import {MISTO} from './fichas.mjs';
import {par,limpa} from './pastilhas-soltas.mjs';
const ID='bros160-2015-semcbs',le=id=>JSON.parse(readFileSync(new URL(`../${id}/pecas.json`,import.meta.url))),R=l=>l.split(' ').map(x=>'r_'+x),r1=q=>q.map(x=>+(+x).toFixed(1));
const NOTA18='. Valor do suplemento de 2018 a 2019; confira o do ano da moto.',P15='Manual do proprietário Honda NXR 160 Bros 2015, página ';
/* códigos vistos em lojas para 2015 a 2017 (codigos-conferidos.md) */
const COD={freio_dianteiro:{pastilha_dentro:'06455-KHA-942',pastilha_fora:'06455-KHA-942',disco:'45351-KRE-J10',manete:'53175-KV2-900 (confira pelo chassi)',mestre:'45510-KRE-A71'},freio_traseiro:{pastilha_dentro:'06435-KRE-G31',pastilha_fora:'06435-KRE-G31',pedal:'46500-KRE-G30'},
  relacao:{corrente:'H0640-KRE-G00 (kit)',coroa:'H0640-KRE-G00 (kit)',pinhao:'H0640-KRE-G00 (kit)',capa:'40510-MCG-000'},direcao:Object.fromEntries(['pista_coluna_cima','esferas_cima','pista_quadro_cima','pista_quadro_baixo','esferas_baixo','pista_coluna_baixo'].map(k=>[k,'H5321-KRE-B00 (jogo)']).concat([['guarda_po_baixo','53214-KA4-701']])),
  suspensao_dianteira:{tubo:'51410-KRE-851',guarda_po:'51490-KRM-852',retentor:'51490-KRM-852'},suspensao_traseira:{balanca:'52200-KRE-G30 (2016 e 2017)'},
  roda_dianteira:{eixo:'44301-KRE-900',bucha:'44312-KRE-920 (esquerda, 2016 e 2017)',aro:'44701-KRE-920',cubo:'44635-KRE-G00'},roda_traseira:{eixo:'42301-KRE-G30',bucha:'42312-KPS-900',aro:'42701-KRE-G30',cubo:'42635-KRE-G30'}};
const PADS=[
 {id:'sem_cbs',parte:'freio_dianteiro',nome:'Dianteira',versao:'Bros 160 sem CBS, pinça de dois êmbolos',anos:'2015 a 2017',codigos:[{codigo:'06455-KHA-942',anos:'2015 a 2017'}],medida:'94 x 34 mm. Espessura nova de 7,5 mm',diferenca:'É a mesma da Bros 150 com disco: não tem garfo e a ponta é uma lingueta reta. A da moto com CBS, de 2018 em diante, é maior e não serve.',paralelas:'Cobreq N-917, Diafrag DFP-20801',fonte:'Desenho com medidas da loja Havanna Moto Parts. Código: loja Endomoto',montada:true,malhas:par('sem_cbs','sem_b','sem_a')},
 {id:'traseira',parte:'freio_traseiro',nome:'Traseira',versao:'Bros 160 com disco atrás',anos:'2015 a 2017',codigos:[{codigo:'06435-KRE-G31',anos:'2015 a 2017'}],medida:'88,1 x 40,1 mm. Espessura nova de 10,1 mm',diferenca:'É mais grossa que a da frente, e as duas do jogo são espelhadas. As lojas não concordam no ano em que o código passa para 06435-KRE-G32. Confira pelo chassi.',paralelas:'Cobreq N-1840, Diafrag DFP-20888',fonte:'Desenho com medidas da loja Havanna Moto Parts. Código: loja Moto Clube Honda',montada:true,malhas:par('traseira','tras_a','tras_b')}];
export const LISTA_SEM=PADS;
export function gravaSemCbs(tem,{fd,ft},feitas){
  const B=le('bros160'),V=le('bros150-2009'),{partes,troca,movimento:mv}=B,P=(J,i)=>J.partes.find(x=>x.id===i),falta=[];
  const q=(Q,i)=>{const x=Q.pecas.find(e=>e.id===i);if(!x)throw new Error(Q.id+' '+i);return x},põe=(Q,i,y)=>{const x=q(Q,i);Object.assign(x,y);for(const k in x)if(x[k]===undefined)delete x[k];return x},tira=(Q,...i)=>{Q.pecas=Q.pecas.filter(x=>!i.includes(x.id))};
  const D=P(B,'freio_dianteiro'),T=P(B,'freio_traseiro'),D5=P(V,'freio_dianteiro');
  /* ---------- fontes: cada número com a nota do ano ---------- */
  for(const Q of partes)for(const x of Q.pecas){
    if(x.fonte)x.fonte=x.fonte.replace(/^(Suplemento Honda NXR160 Bros ESDD 2018 a 2019, páginas? [\d\- ea]+\d)(?=$|;)/,(_,a)=>a+(x.medida||x.aperto||x.limite||x.dado?NOTA18:'')).replace('. Valor do suplemento de 2018 a 2019; confira o do ano da moto.; desgaste: manual do proprietário 2020, página 51','; desgaste: manual do proprietário 2015, página 49'+NOTA18);
    delete x.codigo}
  /* ---------- frente ---------- */
  D.resumo='Disco, pastilhas, pinça de dois êmbolos e cilindro mestre';tira(D,'flexivel_cbs');
  const pad={limite:'Ranhura de desgaste',fonte:P15+'59'};
  põe(D,'pastilha_dentro',{...pad,texto:'Fica do lado da roda. Quem aperta esta é o corpo da pinça, que corre nos pinos. O código é do jogo com as duas.'});
  põe(D,'pastilha_fora',{...pad,texto:'Fica do lado dos êmbolos, que empurram ela direto. O código é do jogo com as duas.'});
  const limpaN={dado:undefined,medida:undefined,limite:undefined,fonte:undefined};
  põe(D,'embolo',{...limpaN,malhas:R('embolo_pinca1 embolo_pinca2'),qtd:2,texto:'Dois, lado a lado e do mesmo tamanho. O manete empurra os dois juntos contra a pastilha de fora. Com risco ou ferrugem, o fluido vaza.'});
  põe(D,'guarda_po',{fonte:undefined,malhas:R('guarda_po_embolo1 guarda_po_embolo2'),qtd:2});
  põe(D,'vedador',{fonte:undefined,malhas:R('vedador_embolo1 vedador_embolo2'),qtd:2});
  põe(D,'pinca',{...limpaN,texto:'O corpo com os dois cilindros. É deslizante: os êmbolos ficam de um lado só e ela corre para apertar a outra pastilha.'});
  põe(D,'pino_pastilha',{texto:q(D5,'pino_pastilha').texto,...limpaN,aperto:undefined});
  for(const i of ['sangrador','tampa_sangrador','coifa_pinca']){const v=q(D5,i),x=q(D,i);Object.assign(x,{nome:v.nome,malhas:v.malhas,sai:v.sai,qtd:v.qtd})}
  põe(D,'sangrador',{aperto:undefined,fonte:undefined,texto:'Por ele sai o ar do sistema.'});põe(D,'tampa_sangrador',{texto:'Não deixa o barro entupir o sangrador.'});
  põe(D,'paraf_oco',{nome:'Parafuso de óleo da pinça',qtd:1,texto:'É furado por dentro: segura a mangueira e o fluido passa por ele.'});põe(D,'arruela_oco',{qtd:2});
  põe(D,'flexivel',{nome:'Mangueira do freio',texto:'Uma só, do cilindro mestre até a pinça. Trocou, monte arruelas novas e faça a sangria.'});
  D.pecas.splice(D.pecas.findIndex(x=>x.id==='flexivel')+1,0,JSON.parse(JSON.stringify(q(D5,'presilha_mangueira'))));
  põe(D,'mestre',{...limpaN,dado:'DOT 4',medida:'Fluido DOT 4',limite:'Trocar o fluido a cada 2 anos',fonte:'Suplemento Honda NXR160 Bros ESDD 2018 a 2019, página 22-20'+NOTA18});põe(D,'embolo_mestre',{...limpaN});
  /* ---------- trás ---------- */
  T.resumo='Disco, pastilhas, pinça e cilindro mestre';tira(T,'pcv','suporte_pcv','tubo_cbs','flexivel_mestre');
  for(const i of ['pastilha_dentro','pastilha_fora'])põe(T,i,pad);
  põe(T,'paraf_oco',{nome:'Parafuso de óleo do cilindro',qtd:1,texto:'Prende a mangueira no cilindro mestre, com duas arruelas sempre novas.'});
  põe(T,'flexivel',{nome:'Mangueira do freio',texto:'Uma só, do cilindro mestre direto até a pinça, por cima da balança. Trocou, monte arruelas novas e faça a sangria.'});
  põe(T,'mestre',{...limpaN,dado:'DOT 4',medida:'Fluido DOT 4',limite:'Trocar o fluido a cada 2 anos',fonte:'Suplemento Honda NXR160 Bros ESDD 2018 a 2019, página 22-20'+NOTA18,texto:'O pedal empurra a haste, a haste empurra o êmbolo e o fluido vai para a pinça de trás.'});põe(T,'embolo_mestre',{...limpaN});
  põe(T,'embolo',limpaN);põe(T,'pinca',limpaN);
  põe(T,'pedal',{texto:'Aciona só o freio de trás. O da frente é no manete.'});
  for(const [Q,l] of Object.entries(COD))for(const [i,c] of Object.entries(l))q(P(B,Q),i).codigo=c;
  põe(D,'disco',{dado:'240 mm'});põe(D,'manete',{texto:'Aciona só o freio da frente. Gira no pivô e empurra o êmbolo do cilindro mestre.'});
  /* a suspensão mudou de regulagem na linha 2018: mola, óleo e nível do suplemento não valem aqui */
  const SD=P(B,'suspensao_dianteira');põe(SD,'mola',{...limpaN});põe(SD,'canela',{...limpaN,texto:q(SD,'canela').texto.replace('O código é da direita. ','')});
  põe(P(B,'suspensao_traseira'),'amortecedor',{fonte:'Ficha técnica da Honda de 2014'});põe(P(B,'suspensao_traseira'),'balanca',{texto:q(P(B,'suspensao_traseira'),'balanca').texto+' Em 2015 e 2016 ela é prata, como aqui. Na 2017 é preta.'});
  for(const i of ['roda_dianteira','roda_traseira'])põe(P(B,i),'pneu',{fonte:'Ficha técnica da Honda de 2014; desgaste: '+P15.replace('Manual','manual')+'49'});
  const rl=P(B,'relacao');
  const P18='Manual do proprietário Honda NXR 160 Bros 2018, página ',N18='. Valor do manual de 2018; confira o do ano da moto.';
  põe(rl,'corrente',{fonte:P15+'64. Número de elos: '+P18+'111'+N18});for(const i of ['pinhao','coroa'])põe(rl,i,{fonte:P18+'111'+N18});põe(rl,'deslizador',{fonte:P18+'70'});
  põe(P(B,'roda_dianteira'),'porca',{fonte:'Manual do proprietário Honda NXR 160 Bros 2017, página 74'});põe(P(B,'roda_traseira'),'porca',{fonte:P15+'65'});
  /* ---------- Quando trocar ---------- */
  for(const x of troca){const f=x.parte.startsWith('freio_')&&x.nome==='Pastilhas';if(f)x.fonte=P15+'59';else x.fonte=x.fonte.replace(/Manual do proprietário 2020, página 51/i,P15+'49').replace(/Manual do proprietário 2020, páginas 48, 64 e 66/,P15.replace('página ','páginas ')+'64 e 66');
    if(x.parte==='freio_dianteiro'&&f){const v=V.troca.find(t=>t.parte===x.parte&&t.nome==='Pastilhas');Object.assign(x,{boa:v.boa,gasta:v.gasta,aponta:v.aponta,olha:v.olha})}
    if(x.nome==='Bengala')Object.assign(x,{limite:'Óleo escorrendo no tubo, risco no cromado ou frente baixa.',medir:'Olhe os dois tubos e os guarda-pós. Aperte a frente e veja se ela desce macia e volta devagar.',fonte:'Manual de serviços Honda, parte Básico, páginas 2-29 e 4-4'});
    if(x.parte==='relacao')x.fonte=x.fonte.replace(/manual do proprietário 2020, página 48/i,'manual do proprietário 2020, página 48')}
  /* ---------- mangueiras ---------- */
  Object.assign(q(D,'flexivel'),{caminho:linhaDoMeio(fd.linhas.c1),raio:5.2,liga:['mestre','pinca']});Object.assign(q(T,'flexivel'),{caminho:linhaDoMeio(ft.camMP),raio:5,liga:['mestre','pinca']});
  /* ---------- movimento ---------- */
  for(const [k,l] of Object.entries(mv.grupos))mv.grupos[k]=l.filter(x=>tem.has(x));mv.direcao.gira=mv.direcao.gira.filter(x=>!/^r_/.test(x)||tem.has(x));
  mv.freio.aciona={manete:['dianteiro'],pedal:['traseiro']};mv.freio.fluido={manete:[linhaDoMeio(fd.linhas.c1).map(r1)],pedal:[linhaDoMeio(ft.camMP).map(r1)]};
  Object.assign(mv.freio.dianteiro,{empurra:{manete:R('embolo_pinca1 embolo_pinca2')},banho:fd.dentroPinca});mv.direcao.gira.push('r_presilha_mangueira');
  /* ---------- conferência ---------- */
  const us=new Set();for(const Q of partes)for(const x of Q.pecas)for(const k of x.malhas){us.add(k);if(!tem.has(k))falta.push(Q.id+': '+k);if(x.sai&&!Array.isArray(x.sai)&&!x.sai[k])falta.push(Q.id+': sai de '+k)}
  for(const x of troca)for(const k of [...x.boa,...(x.gasta||[])])if(!tem.has(k))falta.push('troca: '+k);for(const k of tem)if(!us.has(k)&&!/__|(bengala|bujao|retorno|oleo|canela|po|retentor)_e$/.test(k))falta.push('sem ficha: '+k);
  const tx=JSON.stringify([partes,troca]);for(const w of ['CBS/ABS'])void w;for(const w of [/PCV/,/três êmbolos/,/undefined|NaN/,/KRE-K0|22-7|31,948|607|17,2/,/página 62|página 51/,/Bros 150|NXR150/,/do CBS|\(CBS\)|com CBS/])if(w.test(tx))falta.push('texto '+w+': '+tx.slice(Math.max(0,tx.search(w)-90),tx.search(w)+40));
  if(falta.length)console.log('CONFERIR',falta.join('\n  | '));
  writeFileSync(new URL(`../${ID}/pecas.json`,import.meta.url),JSON.stringify({moto:'Bros 160 ESDD sem freio combinado, de 2015 a 2017',aviso_anos:'De 2018 em diante a ESDD tem CBS, e a pinça e as pastilhas da frente são outras. Para saber, conte as mangueiras que chegam na pinça da frente: uma é sem CBS, duas é com CBS. Moto fabricada no fim de 2017 já pode ser linha 2018. Confira sempre no balcão.',partes,movimento:mv,troca,pastilhas:limpa(PADS)},null,1));
  console.log('fichas',partes.map(x=>x.id+' '+x.pecas.length).join(', '));
}

/* ================= ESD de 2015 a 2017: a mesma frente; atrás, tambor com vareta, como na Bros 150 ================= */
export function gravaEsd(tem,{fd,ft},feitas){
  const S=le('bros160-2015-semcbs'),V=le('bros150-2013'),{movimento:mv}=S,falta=[],P=(J,i)=>J.partes.find(x=>x.id===i),MSV='Manual de serviços Honda NXR150 Bros (2009 a 2011), página ',N150='. Valor do manual da Bros 150 de 2009 a 2011; confira o da sua moto.';
  const q=(Q,i)=>{const x=Q.pecas.find(e=>e.id===i);if(!x)throw new Error(Q.id+' '+i);return x},põe=(Q,i,y)=>{const x=q(Q,i);Object.assign(x,y);for(const k in x)if(x[k]===undefined)delete x[k];return x};
  /* freio de trás: nomes, saídas e textos da Bros 150; números e fontes, só os que valem aqui */
  const T=P(V,'freio_traseiro'),W=P(V,'roda_traseira'),R0=P(S,'roda_traseira');for(const x of T.pecas)for(const k of ['dado','medida','limite','aperto','fonte','codigo'])delete x[k];
  T.pecas.push(q(P(S,'freio_traseiro'),'interruptor'));
  T.aviso=P(S,'freio_dianteiro').aviso=MISTO;
  põe(T,'pedal',{dado:'15 a 25 mm',medida:'Folga: de 15 a 25 mm na ponta do pedal',fonte:P15+'60'});põe(T,'porca_regulagem',{fonte:P15.replace('página ','páginas ')+'60 e 61'});
  põe(T,'sapatas',{limite:'Seta do braço na marca do espelho, com o freio apertado',fonte:P15+'62',codigo:'H0643-GCE-900'});
  põe(T,'tambor',{dado:'110 mm',medida:'De 110,0 a 110,2 mm por dentro',limite:'111,0 mm por dentro',fonte:MSV+'14-3'+N150});
  /* roda de trás: cubo com tambor, um retentor só e os espaçadores do cubo a tambor */
  for(const i of ['bucha','retentor','rolamento_d','rolamento_e','cubo','eixo'])Object.assign(q(R0,i),{malhas:q(W,i).malhas,sai:q(W,i).sai,texto:q(W,i).texto,nome:q(W,i).nome,qtd:q(W,i).qtd});
  for(const i of ['bucha','aro','eixo'])delete q(R0,i).codigo;q(R0,'cubo').codigo='H4260-KPS-900';
  for(const i of ['rolamento_d','rolamento_e'])Object.assign(q(R0,i),{dado:q(W,i).dado,medida:q(W,i).medida,fonte:'Medida: catálogo Riffel, Bros 160 ESD'});
  const bl=P(S,'suspensao_traseira');põe(bl,'balanca',{codigo:undefined,texto:q(bl,'balanca').texto.replace(/ Em 2015 e 2016.*$/,' Nas fotos de 2015 desta versão ela é prata, como aqui.')});
  T.pecas.splice(T.pecas.findIndex(x=>x.id==='interruptor'),1,{...q(T,'interruptor'),grupo:'No pedal'});
  põe(P(S,'relacao'),'coroa',{texto:q(P(V,'relacao'),'coroa').texto});
  const partes=S.partes.map(x=>x.id==='freio_traseiro'?T:x);
  const troca=[...S.troca.filter(x=>x.parte!=='freio_traseiro')];troca.splice(2,0,...V.troca.filter(x=>x.parte==='freio_traseiro'&&x.nome!=='Tambor de freio').map(x=>({...x,fonte:P15+'62'})),
    {...V.troca.find(x=>x.nome==='Tambor de freio'&&x.parte==='freio_traseiro'),fonte:MSV+'14-3 e 14-12'+N150});
  /* movimento */
  const L=re=>[...tem].filter(k=>re.test(k)&&!/__/.test(k)),g=mv.grupos,noEsp=L(/^r_((sapata|lona)\d|molas_sapata|came|espelho_freio|feltro|mola_retorno|placa_indicadora|braco_freio|paraf_braco_freio)_tras$/);
  for(const k of Object.keys(g)){g[k]=g[k].filter(x=>tem.has(x));if(!g[k].length)delete g[k]}g.gira_tras.push('r_tambor_tras');g.sobe_tras=[...new Set([...g.sobe_tras,'r_tambor_tras',...noEsp])];
  for(const k of ['pastilha_tras_dentro','pastilha_tras_fora','embolo_tras','corpo_pinca_tras'])delete g[k];
  /* a corrente da ESD é a do cubo a tambor da Bros 150, em -60,4 */mv.corrente.z=-60.4;for(const t of troca)if(t.parte==='relacao'&&t.nome!=='Corrente')t.aponta=[t.aponta[0],t.aponta[1],-63.4];
  mv.nota=V.movimento.nota;mv.freio.traseiro=ft.mov;mv.freio.pedal=ft.pedal;mv.freio.vidro=R('pinca_diant cilindro_mestre espelho_freio_tras');delete mv.freio.fluido.pedal;
  mv.corte.corta=[...new Set([...mv.corte.corta.filter(x=>tem.has(x)),'r_tambor_tras'])];mv.corte.faces=[...tem].filter(k=>/_(diant|tras)__corte$/.test(k));
  const us=new Set();for(const Q of partes)for(const x of Q.pecas)for(const k of x.malhas){us.add(k);if(!tem.has(k))falta.push(Q.id+': '+k);if(x.sai&&!Array.isArray(x.sai)&&!x.sai[k])falta.push(Q.id+': sai de '+k)}
  for(const x of troca)for(const k of [...x.boa,...(x.gasta||[])])if(!tem.has(k))falta.push('troca: '+k);for(const k of tem)if(!us.has(k)&&!/__|(bengala|bujao|retorno|oleo|canela|po|retentor)_e$/.test(k))falta.push('sem ficha: '+k);
  const tx=JSON.stringify([partes,troca]);for(const w of [/PCV/,/undefined|NaN/,/KRE-G30/,/disco atrás/])if(w.test(tx))falta.push('texto '+w+': '+tx.slice(Math.max(0,tx.search(w)-90),tx.search(w)+40));
  if(falta.length)console.log('CONFERIR',falta.join('\n  | '));
  const pads=limpa(PADS.slice(0,1));
  writeFileSync(new URL('../bros160-2015-esd/pecas.json',import.meta.url),JSON.stringify({moto:'Bros 160 ESD, disco na frente e tambor atrás, de 2015 a 2017',aviso_anos:'Esta versão não tem freio combinado. A ESDD dos mesmos anos tem disco nas duas rodas. Confira sempre no balcão.',partes,movimento:mv,troca,pastilhas:pads},null,1));
  console.log('fichas',partes.map(x=>x.id+' '+x.pecas.length).join(', '));
}
