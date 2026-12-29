// Mesas da Bros 160, pelas fotos da mesa superior original de 2020/2021 (de cima e de baixo) e da mesa inferior com a coluna. z para a direita, o para a frente, t desce pela bengala.
import {torno,placa,chapa,contorno,circulo,caixa,cil} from '../../carenagens/gerador/geo.mjs';
import {J,LD,F,fd,fn,fa,cima} from './comum.mjs';
const deita=m=>m.move(p=>{const q=F(-p[2],p[1]);return [q[0],q[1],p[0]]}),laje=(b,t0,t1,furos,passo=4)=>deita(chapa(contorno(b,passo),furos,-t1,-t0));
export function mesas160(){
  const gc=[966,1056],d=[gc[0]-fa[0],gc[1]-fa[1]],gt=d[0]*fd[0]+d[1]*fd[1],go=d[0]*fn[0]+d[1]*fn[1],CH=[47,40];
  const b=[[0,-60],[-22,-56],[-40,-44],[-58,-34],[-78,-28],[-100,-26],[-116,-20],[-121,-4],[-118,12],[-104,24],[-84,22],[-60,15],[-36,19],[-16,34],[4,50],[20,58],[40,68],[60,66],[74,54],[77,38],[77,22],[90,24],[106,24],[118,12],[121,-4],[116,-20],[100,-26],[78,-28],[58,-34],[40,-44],[22,-56]];
  const fb=(r=15.8)=>LD.map(q=>circulo(95*q,0,r,36)),fc=circulo(0,-34,13.2,36),fk=circulo(...CH,22,40);
  /* em cima é lisa; por baixo é oca, com parede em volta */
  const m=J(laje(b,-33,-24,[...fb(),fc,fk]),laje(b,-24,-13,[...fb(),circulo(0,-34,19,36),fk,contorno([[-24,-46],[-44,-30],[-64,-20],[-66,6],[-40,10],[-14,25],[2,40],[20,46],[22,24],[24,-18],[22,-22],[19,-14],[0,-11],[-20,-16]],4),contorno([[28,-46],[46,-32],[64,-22],[66,8],[48,10],[30,4],[28,-20]],4)]));
  for(const q of LD){m.junta(torno(F(-34,0,95*q),cima,[[25.5,-24],[25.5,2],[24,4],[16.5,4],[15.8,3],[15.8,-24],[25.5,-24]],40));
    /* torre do guidão, com o assento redondo e as duas roscas */
    const as=[];for(let i=0;i<=8;i++){const g=Math.PI*(1-i/8);as.push([go+11.2*Math.cos(g),gt+.5+11.2*Math.sin(g)])}
    m.junta(placa(contorno([[go-25,-28],[go+25,-28],[go+22,gt+22],[go+21,gt+1,1],...as.reverse().map(p=>[...p,1]),[go-21,gt+1,1],[go-22,gt+22]],5),44*q-14,44*q+14,{ch:2}).move(p=>{const u=F(p[1],p[0]);return [u[0],u[1],p[2]]}))}
  m.junta(torno(F(-34,CH[1],CH[0]),cima,[[29,-22],[29,4],[27.5,6],[23.4,6],[22,4.6],[22,-22],[29,-22]],48)).junta(torno(F(-34,-34),cima,[[13.2,-1],[20,-1],[20.6,0],[20.6,3.6],[20,4.2],[13.8,4.2],[13.2,3.6],[13.2,-1]],44));
  /* mesa de baixo: fundida, com dois bolsos por baixo, cubo da coluna, presilhas de dois parafusos e dois pés na frente */
  const c=[[0,17],[30,16],[62,16],[84,27],[106,26],[121,12],[123,-6],[116,-22],[98,-28],[74,-26],[52,-32],[28,-54],[0,-60],[-28,-54],[-52,-32],[-74,-26],[-98,-28],[-116,-22],[-123,-6],[-121,12],[-106,26],[-84,27],[-62,16],[-30,16]];
  const bolso=q=>contorno([[25,9],[25,-22],[28,-44],[46,-30],[62,-21],[67,-16],[66,9]].map(p=>[p[0]*q,p[1]]),4),n=J(laje(c,112,120,fb()),laje(c,120,142,[...fb(),bolso(1),bolso(-1)]));
  for(const q of LD){n.junta(torno(F(108,0,95*q),cima,[[26,-38],[26,0],[24,2],[16.5,2],[15.8,1],[15.8,-38],[26,-38]],40)).junta(caixa([0,0,0],[24,34,17],4).move(p=>F(127+p[1],24+p[0],108*q+p[2])))
    .junta(placa(contorno([[142,6],[142,17],[152,18],[156,14],[156,9],[152,6]],3),34*q-6,34*q+6,{ch:2}).move(p=>{const u=F(p[0],p[1]);return [u[0],u[1],p[2]]}))
    .junta(torno(F(142,8,54*q),cima,[[3.6,-3],[7.6,-3],[8,-2],[8,14],[3.6,14],[3.6,-3]],28))}
  n.junta(torno(F(112,-34),cima,[[14.2,-31.5],[20.5,-31.5],[21.5,-30.5],[21.5,1],[20,2.2],[14.2,2.2]],44));
  return {cima:m,baixo:n}}
