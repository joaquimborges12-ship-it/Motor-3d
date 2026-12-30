/* Bros 160 de 2015 a 2017, sem freio combinado: a tela da Bros 160 (../bros160/tela.mjs) sem a PCV e com uma mangueira só em cada freio. Na frente, a pinça de dois êmbolos, como na Bros 150 ESD */
import bros from '../bros160/tela.mjs';import esd from '../bros150-2013/tela.mjs';
const tras=p=>({...p,pecas:p.pecas.filter(x=>!['valvula-cbs','mangueira-mestre'].includes(x.id)).map(x=>x.id==='mangueira'?{...x,pontas:['cilindro-mestre','pinca'],puxa:[[0,70,0],[60,90,45]]}:x)});
export default {
partes:bros.partes.map(p=>p.id==='freio-dianteiro'?{...esd.partes[0],resumo:p.resumo}:p.id==='freio-traseiro'?tras(p):p),
funciona:{...bros.funciona,'freio-dianteiro':esd.funciona['freio-dianteiro'],'freio-traseiro':{...bros.funciona['freio-traseiro'],mangueiras:{'mangueira-reservatorio':{},mangueira:{}},fluido:{pedal:'mangueira'}}}};
