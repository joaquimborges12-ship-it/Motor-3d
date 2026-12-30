/* Bros 160 ESD de 2015 a 2017: a frente da ESDD dos mesmos anos e, atrás, o tambor com vareta da Bros 150 ESD */
import esdd from '../bros160-2015-semcbs/tela.mjs';import esd from '../bros150-2013/tela.mjs';
/* o interruptor da luz do freio, que a Bros 150 não tem no 3D */const luz=p=>({...p,pecas:p.pecas.flatMap(x=>x.id==='vareta'?[x,{id:'interruptor',grupo:'No pedal',fileira:2,de:['interruptor'],poe:{s:455,y:360}}]:[x])});
const T=['freio-traseiro','roda-traseira'];
export default {partes:esdd.partes.map(p=>T.includes(p.id)?{...(p.id==='freio-traseiro'?luz:x=>x)(esd.partes.find(q=>q.id===p.id)),...(p.id==='roda-traseira'?{resumo:p.resumo}:{})}:p),funciona:{...esdd.funciona,'freio-traseiro':{...esd.funciona['freio-traseiro'],fora_de:['interruptor']}}};
