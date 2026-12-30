// Os modelos de pastilha da Bros 160, soltos, para comparar lado a lado: ../bros160/pastilhas.js e a lista "pastilhas" do pecas.json.
// Códigos e anos: catálogo Honda (o da área Carenagens) até 2021; de 2022 em diante, lojas. Medidas: desenho da loja Havanna.
import {acabamento} from '../../carenagens/gerador/geo.mjs';
import {ocluir} from '../../carenagens/gerador/sombra.mjs';
import {empacota} from '../../carenagens/gerador/base.mjs';
import {pastilha} from './pastilha.mjs';
const LOJA='Desenho com medidas da loja Havanna Moto Parts',CAT='catálogo de peças Honda',DOIS='Códigos: '+CAT+' até 2021; lojas Pernambuco e Endomoto de 2022 em diante';
export const par=(id,dentro,fora)=>({dentro:{lona:`r_${id}_dentro_lona`,chapa:`r_${id}_dentro_chapa`,forma:dentro},fora:{lona:`r_${id}_fora_lona`,chapa:`r_${id}_fora_chapa`,forma:fora}});
const M=[
 {id:'cbs',parte:'freio_dianteiro',nome:'Dianteira, moto com CBS',versao:'ESDD com CBS, pinça de três êmbolos',anos:'2018 a 2026',codigos:[{codigo:'06455-KRE-K01',anos:'2018 a 2021'},{codigo:'06455-KRE-K02',anos:'2022 a 2026'}],
  medida:'Com garfo: 101,7 x 43,6 mm. Com ponta: 98,7 x 43,6 mm. Espessura nova de 7,6 mm',diferenca:'As duas do jogo são diferentes: uma termina em garfo e a outra em ponta. A da CG 160 com CBS parece igual, mas é espelhada e não serve. O formato dos dois códigos é o mesmo, e as lojas não concordam no ano em que um passa para o outro. Confira pelo chassi.',paralelas:'Cobreq N-1886, Diafrag DFP-20905',fonte:LOJA+'. '+DOIS,montada:true,malhas:par('cbs','cbs_garfo','cbs_ponta')},
 {id:'sem_cbs',parte:'freio_dianteiro',nome:'Dianteira, moto sem CBS',versao:'ESD e ESDD sem CBS',anos:'2015 a 2017',codigos:[{codigo:'06455-KHA-942',anos:'2015 a 2017'}],
  medida:'94 x 34 mm. Espessura nova de 7,5 mm',diferenca:'É menor, não tem garfo e a ponta é uma lingueta reta. Não serve na moto com CBS. Moto ESD, com tambor atrás, de depois de 2017: confira pelo chassi.',paralelas:'Cobreq N-917, Diafrag DFP-20801',fonte:LOJA+'. Código: '+CAT,montada:false,malhas:par('sem_cbs','sem_b','sem_a')},
 {id:'abs',parte:'freio_dianteiro',nome:'Dianteira, moto com ABS',versao:'ABS, pinça de dois êmbolos',anos:'2025 a 2026',codigos:[],
  medida:'',diferenca:'A pinça é outra, de dois êmbolos. No desenho do manual a pastilha tem o mesmo contorno da CBS, mas o código não foi confirmado. Confira pelo chassi antes de vender.',fonte:'Manual de serviços Honda NXR 160 Bros CBS/ABS 2025, página 3-30',montada:false,igual:'cbs'},
 {id:'traseira',parte:'freio_traseiro',nome:'Traseira, moto com disco atrás',versao:'ESDD, com ou sem CBS',anos:'2015 a 2026',codigos:[{codigo:'06435-KRE-G31',anos:'2015 a 2021'},{codigo:'06435-KRE-G32',anos:'2022 a 2026'}],
  medida:'88,1 x 40,1 mm. Espessura nova de 10,1 mm',diferenca:'É mais grossa que a da frente, e as duas do jogo são espelhadas. A versão ESD tem tambor atrás e usa sapata. O formato dos dois códigos é o mesmo, e as lojas não concordam no ano em que um passa para o outro. Confira pelo chassi.',paralelas:'Cobreq N-1840, Diafrag DFP-20888',fonte:LOJA+'. '+DOIS,montada:true,malhas:par('traseira','tras_a','tras_b')}];
export const limpa=M=>M.map(m=>m.malhas?{...m,malhas:Object.fromEntries(Object.entries(m.malhas).map(([k,{forma,espelha,...r}])=>[k,r]))}:m);
export const LISTA=limpa(M);
export const gravaPastilhas=chao=>gravaLista('bros160',M,chao);
/* usada também pelas outras motos: lista com malhas.dentro/fora {lona, chapa, forma, espelha} */
export async function gravaLista(id,M,chao){
  const P=[];for(const m of M)if(m.malhas)for(const l of ['dentro','fora']){const {forma,espelha,lona,chapa}=m.malhas[l],p=pastilha(forma,espelha),x=p.c.map(q=>q[0]),y=p.c.map(q=>q[1]),cx=(Math.max(...x)+Math.min(...x))/2,cy=(Math.max(...y)+Math.min(...y))/2,f=q=>[q[0]-cx,q[1]-cy,q[2]];
    P.push({id:chapa,mat:'preto',...acabamento(p.chapa.move(f),30)},{id:lona,mat:'pastilha',...acabamento(p.lona.move(f),30)})}
  const {ao}=await ocluir(P.map((p,i)=>({...p,pos:p.pos.map((v,k)=>k%3===0?v+(i>>1)*400:k%3===1?v+20000:v)})),/^nunca$/);
  empacota(id+'-pastilhas',P,ao,chao,/^nunca$/,false,new URL(`../${id}/pastilhas.js`,import.meta.url))}
