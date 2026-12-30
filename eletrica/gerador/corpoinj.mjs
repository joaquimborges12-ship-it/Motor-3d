// Corpo do acelerador injetado, com as peças do motor da área Motor: unidade de sensores na esquerda (conector embaixo dela),
// tambor do cabo e válvula da marcha lenta na direita. m leva um ponto da Bros 160 (virabrequim em 735, 408) para a moto.
import {J} from './comum.mjs';
import {caixa,cil} from '../../carenagens/gerador/geo.mjs';
import {Zc} from './kit.mjs';
import {leve} from './pronta.mjs';
export function corpoInjecao({moto,add,con,m,move=null,so_tp=false}){
  const vai=q=>move?q.move(move):q,p=(ids,id,mat,a=36)=>add(id,mat,leve(vai(J(...ids.map(k=>{const q=moto.find(q=>q.id==='r_motor_tb_'+k||q.id==='r_motor_'+k);if(!q)throw new Error('sem peça '+k);return q.m}))),.3),a);
  p(['corpo','suporte_cabo','borboleta','borboleta1','borboleta2'],'f_corpo_acelerador','fundido');p(['conexao'],'f_corpo_acelerador_conexao','preto');p(['bi_corpo1'],'c_injetor','preto_fosco');
  if(so_tp){add('c_sensor_tp','preto_fosco',J(caixa(m([656,609,-34]),[30,30,13],2.5),caixa(m([649,588,-35]),[19,18,12],2),cil(m([660,610,-40]),m([660,610,-46]),9,20)),36);con('con_tp',m([649,570,-35]),[0,1,0],{cima:Zc,h:m([644,542,-42]),L:18})}
  else{p(['sensores','paraf_sensores'],'c_unidade_sensores','preto_fosco');p(['iacv','iacv_placa1'],'c_iacv','preto_fosco');
    con('con_sensores',m([642,559,-37]),[.3,.95,0],{cima:Zc,h:m([634,532,-44]),L:20});con('con_iacv',m([655,688,32]),[.05,-1,0],{cima:Zc,h:m([650,708,32]),L:16})}
  con('con_injetor',m([668,664,0]),[.2,-1,0],{cima:Zc,h:m([660,692,4]),L:18});
}
