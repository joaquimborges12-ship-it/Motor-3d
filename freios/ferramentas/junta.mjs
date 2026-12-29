// Prepara uma moto para a tela. Uso: node freios/ferramentas/junta.mjs bros160
// Lê, na pasta da moto: pecas.json (todas as peças do 3D, com movimento e trocas), tela.mjs (como elas aparecem) e textos.json (o que se lê). Grava pecas.js.
// Põe em motos.js o código de cada arquivo, para o navegador não usar um antigo guardado.
import {readFileSync,writeFileSync} from 'node:fs';
import {inflateRawSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const id=process.argv[2],pasta=new URL(`../${id}/`,import.meta.url),le=n=>readFileSync(new URL(n,pasta),'utf8');
const P=JSON.parse(le('pecas.json')),{pecas:TX,...T}=JSON.parse(le('textos.json')),{partes:TELA,funciona:FUN,esconde}=(await import(new URL('tela.mjs',pasta))).default,mv=P.movimento,soma=(a,b)=>a.map((v,i)=>Math.round((v+b[i])*10)/10);

/* ---------- Caixa de cada malha, em mm ---------- */
const w={};new Function('window',le('modelo.js'))(w);const M=Object.values(w.CARENAGENS)[0],bin=inflateRawSync(Buffer.from(M.bin,'base64')),existe=new Map(M.pecas.map(p=>[p.id,p]));
const caixa=n=>{const p=existe.get(n),lo=[],hi=[];if(!p)throw Error('sem malha '+n);for(let k=0;k<3;k++){let a=0,x=1e9,y=-1e9;for(let i=0;i<p.n;i++){const o=p.p+k*p.n+i;a=((a+(bin[o]|bin[o+3*p.n]<<8))<<16)>>16;x=Math.min(x,a);y=Math.max(y,a)}lo[k]=x/20+[660,560,0][k];hi[k]=y/20+[660,560,0][k]}return [lo,hi]};
const meio=n=>{const [a,b]=caixa(n);return a.map((v,i)=>(v+b[i])/2)};
/* s para a direita da tela, y de altura */
const lugar=(q,t,n)=>{const m=meio(n),c=[q.o[0]+q.r[0]*t.s,t.y,q.o[1]+q.r[1]*t.s];return c.map((v,i)=>Math.round(v-m[i]))},canto=(q,t)=>t.p||[q.o[0]+q.r[0]*t.s,t.y,q.o[1]+q.r[1]*t.s];
const curva=(a,p,q,e,n)=>Array.from({length:n},(_,i)=>{const t=i/(n-1),u=1-t,b=soma(a,p),c=soma(e,q);return a.map((v,k)=>Math.round(u**3*v+3*u*u*t*b[k]+3*u*t*t*c[k]+t**3*e[k]))});

/* a mangueira entra um pouco na peça em que prende, para não ficar solta sem o parafuso */
/* na pinça há parafuso: a mangueira termina nele */const entra=(p,n,d=/^r_pinca/.test(n)?3:18)=>{const m=meio(n),v=m.map((x,i)=>x-p[i]),L=Math.hypot(...v)||1;return p.map((x,i)=>x+v[i]/L*d)};

for(const p of P.partes)for(const q of p.pecas)if(esconde)q.malhas=q.malhas.filter(n=>!esconde.includes(n));
/* ---------- As partes ---------- */
const NM=t=>typeof t==='string'?t.replace(/N\.m/g,'N·m'):t,CAMPOS=['nome','texto','outros','dado','medida','limite','aperto','qtd','codigo'];
const partes=TELA.map(t=>{const o=P.partes.find(p=>p.id===t.de);/* se = peça que nem todas as motos da mesma tela têm */t={...t,pecas:t.pecas.filter(x=>!x.se||o.pecas.some(p=>p.id===x.de[0])).map(x=>({...x,de:x.de.map(d=>d.replace(/\?$/,'')).filter((d,i)=>!/\?$/.test(x.de[i])||o.pecas.some(p=>p.id===d))}))};const acha=x=>o.pecas.find(p=>p.id===x)||(()=>{throw Error(t.id+': não há '+x)})();
  const pecas=t.pecas.map(x=>{/* so = só estas malhas da peça do 3D, quando ela junta duas que se vendem separadas */const l=x.de.map(acha).map(p=>x.so?{...p,malhas:p.malhas.filter(n=>x.so.includes(n))}:p),a=x.limpo?{...l[0],codigo:'',aperto:'',qtd:x.qtd||1,outros:'',dado:'',medida:'',limite:''}:l[0],r={id:x.id};for(const k of CAMPOS)if(a[k])r[k]=NM(a[k]);/* na corrente, o manual de 2025 só deu o número de elos: a folga e o limite são dos manuais do proprietário */if(T.nota&&RegExp(T.nota_se||'2025').test(a.fonte||'')&&!/Número de elos: Manual/.test(a.fonte))for(const k of ['medida','limite','aperto'])if(r[k])r[k]+='*';
    Object.assign(r,TX[t.id]?.[x.id]);/* só vai para a tela o código que o mecânico confirmou em loja (textos.json, codigos) */delete r.codigo;if(T.codigos[t.id+'/'+x.id])r.codigo=T.codigos[t.id+'/'+x.id];if(!r.texto)console.log('sem texto:',t.id,x.id);
    for(const k of ['grupo','fileira','vira','numero'])if(x[k])r[k]=x[k];r.malhas=l.flatMap(p=>p.malhas);if(l.length>1)r.dela=a.malhas.length;/* dividida dos dois lados: o número vai na primeira */if(x.dela)r.dela=x.dela;/* primeira = a malha que leva o número */if(x.primeira){r.malhas=[x.primeira,...r.malhas.filter(n=>n!==x.primeira)];r.dela=1}
    const s0=x.poe?lugar(t,x.poe,a.malhas[0]):x.sai;
    if(s0&&!x.solta)r.sai=s0;else{r.sai={};for(const [i,p] of l.entries())for(const n of p.malhas)r.sai[n]=s0?soma(s0,x.solta?.[x.de[i]]||[0,0,0]):Array.isArray(p.sai)?p.sai:p.sai?.[n]||[0,0,0]}
    if(x.soma)r.sai=Array.isArray(r.sai)?soma(r.sai,x.soma):Object.fromEntries(Object.entries(r.sai).map(([n,v])=>[n,soma(v,x.soma)]));
    if(a.caminho)Object.assign(r,{raio:a.raio,caminho:a.caminho});return r});
  const de=x=>{const s=pecas.find(p=>p.id===x).sai;return Array.isArray(s)?s:Object.values(s)[0]};
  for(const [i,x] of t.pecas.entries())if(x.pontas){const c=pecas[i].caminho,[a,b]=x.pontas;pecas[i].aberto=curva(a?soma(entra(c[0],pecas.find(p=>p.id===a).malhas[0]),de(a)):canto(t,x.comeco),x.puxa[0],x.puxa[1],b?soma(entra(c.at(-1),pecas.find(p=>p.id===b).malhas[0]),de(b)):canto(t,x.fim),c.length);delete pecas[i].sai}
  const r={id:t.id,nome:o.nome,resumo:t.resumo||o.resumo,vista:t.vista||o.olha,malhas:[...new Set(o.pecas.flatMap(p=>p.malhas))],pecas};if(t.fundo)r.fundo=[...t.fundo];
  /* a peça gêmea do outro lado (bengala esquerda) é da mesma parte: em cor na moto inteira, em branco transparente em Funcionando */
  const gemeas=t.gemea?r.malhas.map(n=>n.replace(t.gemea[0],t.gemea[1])).filter(n=>existe.has(n)&&!r.malhas.includes(n)):[];r.malhas.push(...gemeas);/* mostra a gêmea também na aba Peças */if(t.fundoGemea)r.fundo=[...(r.fundo||[]),...gemeas];
  const f=FUN[t.id];if(f){const g=mv.grupos,todas=q=>P.partes.find(p=>p.id===q).pecas.flatMap(p=>p.malhas),fora=(f.fora_de||(Array.isArray(f.fora)?f.fora:[])).flatMap(x=>pecas.find(p=>p.id===x).malhas),tubos=pecas.filter(p=>p.caminho).flatMap(p=>mv.freio[f.grupo]?.tipo==='tambor'?p.malhas.slice(0,1):p.malhas);
    const F=r.funciona={tipo:f.tipo,vista:f.vista,veloz:f.veloz,roda:f.roda,vidro:f.vidro,fantasma:[...(f.fantasma||[]),...(f.com||[]).flatMap(todas),...gemeas],malhas:[...new Set([...pecas.flatMap(p=>p.malhas),...(t.id.startsWith('suspensao')||f.roda?r.malhas:[])])].filter(n=>!fora.includes(n)&&!gemeas.includes(n))};
    if(f.roda){const q=f.roda;F.faces=mv.corte.faces.filter(n=>n.includes('_'+q));F.corte=mv.corte.corta.filter(n=>n.includes('_'+q)&&!/rolamento|retentor|espacador/.test(n));F.angulos=mv.corte.angulos}
    /* freio a tambor: cabo ou vareta, came e sapatas. puxa = o que fica vermelho em cada comando */
    const mb=f.tipo==='freio'&&mv.freio[f.grupo];if(mb?.tipo==='tambor'){const q=pecas.filter(p=>p.caminho),lado=f.grupo==='traseiro'?'tras':'diant';Object.assign(F,{comandos:f.comandos,tambor:{came:mb.came,sapatas:mb.sapatas,exagero:f.exagero||mv.freio.exagero||1,puxa:f.puxa},fluido:f.fluido,pertoDe:f.pertoDe,vidro:undefined,leve:f.vidro,meio:{malha:'r_braco_freio_'+lado,ate:meio('r_pino_conexao_'+lado)},contato:{roda:lado,lado:f.vista[2]<0?-1:1,tambor:'r_tambor_'+lado,lonas:[1,2].map(k=>`r_lona${k}_${lado}`)},lugar:{},tubos:Object.fromEntries(q.map(p=>[p.id,/* a capa do cabo não anda: ela começa no terminal, e dali para a frente só anda a ponta */p.caminho.map((v,i,l)=>f.capa&&i<=f.capa?v.map((_,k)=>+(l[f.capa][k]+(l[f.capa+1][k]-l[f.capa][k])*i/(f.capa+1)).toFixed(1)):v)])),malhas:F.malhas.filter(n=>!tubos.includes(n)),ate:f.ate,vistaPerto:f.vistaPerto,perto:[...mb.came.malhas,...mb.sapatas.flatMap(s=>s.malhas),...(f.perto||[])]})}
    /* o que tem versão cortada aparece só cortado; o resto que vira com o guidão fica em branco transparente */
    if(f.tipo==='direcao'){const d=mv.direcao,fica=F.malhas.filter(n=>n!=='r_caixa_quadro'&&!d.corte.includes(n+'__corte'));const sopro=[...(f.sopro||[]).flatMap(x=>pecas.find(p=>p.id===x).malhas),...(f.soproMalhas||[])];Object.assign(F,{faces:d.corte,foco:f.foco,malhas:fica.filter(n=>!sopro.includes(n)),fantasma:[...sopro,...d.gira.filter(n=>!r.malhas.includes(n)&&/^(base_gira|r_(tubo_bengala|canela|pneu|aro|raios|cubo))/.test(n))]})}
    if(f.tipo==='freio'&&!F.tambor){const s=f.grupo==='traseiro'?'_tras':'',m=mv.freio;Object.assign(F,{comandos:f.comandos,fora:f.fora,folga:f.folga,curso:Math.abs(m[f.grupo].pastilha_fora[2]),pastilha_fora:[...g['pastilha'+s+'_fora'],...g[s?'embolo_tras':'embolos']],puxada:[...g['pastilha'+s+'_dentro'],...g['corpo_pinca'+s]],vidro:/* a chapa da mola tapa as pastilhas */[...m.vidro,'r_mola_pastilha'+s].filter(n=>r.malhas.includes(n)),malhas:F.malhas.filter(n=>!tubos.includes(n)),lugar:{},tubos:{},fluido:f.fluido,empurra:f.empurra||m[f.grupo].empurra&&{manete:m[f.grupo].empurra.manete,forte:m[f.grupo].empurra.pedal},ate:f.ate,vistaPerto:f.vistaPerto,banho:f.banho||m[f.grupo].banho,nada:f.nada,perto:[...g['pastilha'+s+'_fora'],...g['pastilha'+s+'_dentro'],s?'r_pinca_tras':'r_pinca_diant',s?'r_suporte_pinca_tras':'r_suporte_pinca']});
      for(const [x,l] of Object.entries(f.lugar)){const n=pecas.find(p=>p.id===(l.com||x)).malhas[0];F.lugar[x]=l.com?F.lugar[l.com]:{sai:lugar(f,l,n),vira:l.vira,centro:meio(n)}}
      for(const [x,q] of Object.entries(f.mangueiras)){const p=pecas.find(p=>p.id===x),[a,b]=t.pecas.find(p=>p.id===x).pontas,c=p.caminho,s=k=>F.lugar[k]?.sai||[0,0,0],
        /* a peça que vira leva a ponta da mangueira junto */ponta=(k,v)=>{let q=entra(v,pecas.find(p=>p.id===k).malhas[0]);const l=F.lugar[k];if(l?.vira){const g=l.vira*Math.PI/180,x=q[0]-l.centro[0],z=q[2]-l.centro[2];q=[l.centro[0]+x*Math.cos(g)+z*Math.sin(g),q[1],l.centro[2]-x*Math.sin(g)+z*Math.cos(g)]}return soma(q,s(k))};F.tubos[x]=!q.puxa?[a?entra(c[0],pecas.find(p=>p.id===a).malhas[0]):c[0],...c.slice(1,-1),b?entra(c.at(-1),pecas.find(p=>p.id===b).malhas[0]):c.at(-1)]:curva(a?ponta(a,c[0]):canto(f,q.comeco),q.puxa[0],q.puxa[1],b?ponta(b,c.at(-1)):canto(f,q.fim),c.length)}}}
  return r});

/* ---------- Movimento ---------- */
/* cada moto traz o que tem: as chaves que faltam ficam de fora */
const g=mv.grupos||{},z=p=>[p[0],p[1],0],B=mv.bengala,A=mv.amortecedor,movimento={rodas:{diant:z(mv.rodas.d),tras:z(mv.rodas.t)}};
if(mv.direcao)movimento.direcao=mv.direcao;
if(mv.pinhao)Object.assign(movimento,{pinhao:{centro:z(mv.pinhao.centro),dentes:mv.pinhao.dentes},coroa:{centro:z(mv.coroa.centro),dentes:mv.coroa.dentes},corrente:{passo:mv.corrente.passo,malhas:['r_corrente','r_emenda_corrente']}});
if(B)movimento.bengala={eixo:B.eixo.slice(0,2),mostra:B.curso_tela,compr:Math.round(Math.hypot(...B.mola.fixa.map((v,i)=>v-B.mola.movel[i]))),mola:[B.mola.fixa,B.mola.movel]};
if(mv.balanca)movimento.balanca={pivo:z(mv.balanca.pivo),graus:mv.balanca.curso_tela};
if(A){const ax=[A.baixo[0]-A.cima[0],A.baixo[1]-A.cima[1]],La=Math.hypot(...ax),noAmort=d=>[A.cima[0]+ax[0]/La*d,A.cima[1]+ax[1]/La*d,0];movimento.amortecedor={cima:z(A.cima),baixo:z(A.baixo),mola:[noAmort(A.mola.de),noAmort(A.mola.ate)]}}
movimento.comando=Object.fromEntries(['manete','pedal'].map(k=>{const {embolo,haste,cabo,...c}=mv.freio[k];return [k,{...c,extra:embolo||haste||cabo}]}));
/* Freio combinado da CG: "leve" freia só atrás e "forte" freia as duas. O equalizador é uma alavanca: embaixo puxa a vareta, em cima empurra o cilindro. De leve, a mola de retardo segura a ponta de cima, e a vareta já corre tudo; mais forte, a sapata encostou, o pedal desce o resto, e a ponta de cima empurra o cilindro. As contas saem do estado final que vem do 3D */
if(mv.freio.aciona?.pedal_leve){const P=mv.freio.pedal,{equalizador:q,haste:h,mestre:m}=P,b=h.anda[0],tg=Math.tan(q.graus*Math.PI/180),baixo=(b-q.anda[0])/tg,cima=(q.anda[0]-m.anda[0])/tg,gl=b/(baixo+cima),pl=gl*cima,braco=Math.hypot(q.pivo[0]-P.pivo[0],q.pivo[1]-P.pivo[1]),graus=Math.sign(P.graus)*Math.asin(pl/braco)*180/Math.PI;
  const dois=[{malhas:P.malhas,pivo:P.pivo,eixo:P.eixo,graus:[graus,P.graus]},{malhas:q.malhas,pivo:q.pivo,eixo:q.eixo,graus:[Math.atan(gl)*180/Math.PI,q.graus],anda:[[pl,0,0],q.anda]},{malhas:m.malhas,anda:[[0,0,0],m.anda]}];
  movimento.comando.leve={malhas:[],dois,ate:1,extra:movimento.comando.pedal.extra};movimento.comando.forte={malhas:[],dois,ate:2,extra:movimento.comando.pedal.extra}}
/* no tambor, a ponta do cabo ou da vareta segue o pino do braço, que anda em arco. apoio = o outro lado dela, que quase não sai do lugar */
for(const [q,c] of Object.entries(movimento.comando)){const f=mv.freio[(mv.freio.aciona?.[/leve|forte/.test(q)?'pedal':q]||[]).find(x=>mv.freio[x]?.tipo==='tambor')],pino=c.extra?.malhas.find(n=>n.startsWith('r_pino_conexao'));if(f&&pino){const p=meio(pino);c.extra={...c.extra,pino:p,apoio:q!=='manete'?[mv.freio.pedal.pivo[0],p[1],p[2]]:[p[0]-100,p[1],p[2]],came:{pivo:f.came.pivo,eixo:f.came.eixo,graus:f.came.graus}}}}
movimento.grupos={gira_diant:g.gira_diant||[],gira_tras:g.gira_tras||[],gira_pinhao:g.gira_pinhao,sobe_diant:g.sobe_diant,mola_diant:B?.mola.malhas,sobe_tras:g.sobe_tras,amort_corpo:g.amortecedor_cima,amort_haste:g.amortecedor_baixo,amort_mola:A&&(A.mola.malhas||[A.mola.malha])};
for(const [k,v] of Object.entries(TX))for(const q in v)if(!partes.find(p=>p.id===k)?.pecas.some(x=>x.id===q))console.log('texto sem peça:',k,q);
/* ---------- Quando trocar ---------- */
const {sinais,codigos:_,...T2}=T,troca=P.troca.map(t=>({...t,parte:t.parte.replace(/_/g,'-')})).map(t=>({...t,...sinais[t.parte+'/'+t.nome]}));
for(const t of troca){/* medida da mola: as pontas vêm do 3D */if(t.regua&&!t.regua.de){const [,m]=caixa(t.boa[0]),q=mv.bengala.mola;t.regua={de:[...q.fixa.slice(0,2),m[2]],ate:[...q.movel.slice(0,2),m[2]],textos:t.regua.textos}}
  /* tambor cortado ao meio, novo e gasto, com o degrau aumentado. boca = de que lado ele é aberto */
  if(t.degrau){const q=t.parte==='freio-traseiro'?'tras':'diant',[a,b]=caixa('r_tambor_'+q),c=mv.rodas[q[0]],s=mv.freio[q==='tras'?'traseiro':'dianteiro'].sapatas[0],lona=caixa(s.malhas.find(n=>/lona/.test(n))),lado=Math.sign(lona[0][2]+lona[1][2]),z0=lado>0?b[2]:a[2],R=t.degrau.raio,e=t.degrau.mostra,zm=(lona[0][2]+lona[1][2])/2,ponta=r=>[[c[0]-r,c[1],zm],[c[0]+r,c[1],zm]];
    Object.assign(t,{boa:['meio_'+q,'meio_'+q+'_face'],gasta:['meio_'+q+'__gasta','meio_'+q+'_face__gasta'],meio:{centro:c,raio:R,boca:z0,lado,fundo:Math.abs(z0-(lado>0?a[2]:b[2])),lona:[Math.abs(z0-(lado>0?lona[1][2]:lona[0][2])),Math.abs(z0-(lado>0?lona[0][2]:lona[1][2]))],mostra:e},olha:[0,1.7,lado],/* na direita da tela, longe da medida */aponta:[c[0]+lado*(R+e)*Math.cos(.16),c[1]-(R+e)*Math.sin(.16),zm],...t.degrau.textos?{trena:{pontas:[ponta(R),ponta(R+e)],textos:t.degrau.textos}}:{}});delete t.degrau}}
/* ---------- Modelos de pastilha: nome curto para a tela; a que não tem desenho fica só no texto ---------- */
const maiuscula=t=>t[0].toUpperCase()+t.slice(1),modelos=(P.pastilhas||[]).map(({nome,parte,versao,anos,codigos,medida,diferenca,paralelas,malhas})=>({parte:parte.replace(/_/g,'-'),nome:maiuscula(nome.replace(/^.*moto /,'')),versao,anos,codigos,medida,diferenca,paralelas,malhas:malhas&&[malhas.dentro,malhas.fora].map(m=>[m.chapa,m.lona])}));
/* número e unidade não se separam no fim da linha: "3,5 mm" */
const texto=JSON.stringify({...T2,/* outra versão da mesma peça, no mesmo lugar */esconde,partes,movimento,troca,modelos}).replace(/(\d) (mm|cm|km|N·m|kPa|dentes|elos|ml|cm³|psi|graus|pol\.)(?![\wÀ-ú])/g,'$1\u00a0$2');
writeFileSync(new URL('pecas.js',pasta),`(window.FREIOS=window.FREIOS||{})[${JSON.stringify(id)}]=${texto};\n`);
const h=n=>createHash('sha256').update(le(n)).digest('hex').slice(0,8),lista=new URL('../motos.js',import.meta.url);
writeFileSync(lista,readFileSync(lista,'utf8').replace(new RegExp(`(\\{id:'${id}',[^}]*?)(?:,v:'[^']*')?(?:,vp:'[^']*')?(?:,vm:'[^']*')?\\}`),`$1,v:'${h('modelo.js')}',vp:'${h('pecas.js')}'${modelos.length?`,vm:'${h('pastilhas.js')}'`:''}}`));
