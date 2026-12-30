// Bocal do tanque das Bros 160: aro claro com seis parafusos, tampa cinza com a portinhola da chave. c = centro no topo do tanque, d = para fora dele.
import {allen,torno,placa,Malha,cruz} from './geo.mjs';
export function bocal160(poe,c,d){
  const lado=cruz(d,[0,0,1]),em=(r,g,h)=>[0,1,2].map(e=>c[e]+d[e]*h+lado[e]*r*Math.cos(g)+[0,0,1][e]*r*Math.sin(g));
 /* bocal do próprio tanque, que aparece quando a tampa sai */
 poe('bocal_tanque','aco_escuro',new Malha().junta(torno(c,d,[[44,-9],[44,2.6],[43,3.4],[31,3.4],[30,2],[30,-3]],64)));poe('bocal_fundo','furo',new Malha().junta(torno(c,d,[[30.5,-2.4],[0,-2.4]],48)));
 poe('tampa_tanque','prata',new Malha().junta(torno(c,d,[[45,4],[46,6.4],[54.5,6.4],[57,5],[57.6,2],[57.6,-9]],80)),36);
 const tp=new Malha().junta(torno(c,d,[[45,5],[44,7.4],[42,8.4],[0,8.4]],72)),pt=(l,h0,h1)=>placa(l,h0,h1,{ch:.8,passo:3}).move(p=>[0,1,2].map(e=>c[e]+d[e]*p[2]+lado[e]*p[0]+(e===2?p[1]:0)));
 tp.junta(pt([[-27,-13,1],[-8,-13,1],[-1,-20],[14,-21],[22,-12],[23,0],[22,12],[14,21],[-1,20],[-8,13,1],[-27,13,1]],8,10.6)).junta(pt([[-44,-15,1],[-30,-15,1],[-30,15,1],[-44,15,1]],6,9));poe('tampa_tanque_meio','tampa_bocal',tp,32);
 const pf=new Malha();for(let i=0;i<6;i++)pf.junta(allen(em(50.5,i/6*2*Math.PI+.52,6.2),d,3.4));poe('paraf_bocal','zinco',pf)
}
