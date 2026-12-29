/* O que as rodas de todas as motos têm em comum na vista aberta. z positivo = lado direito da moto; q = lado para onde o aro e o pneu saem (-1 na frente, 1 atrás) */
export const eixo=z=>[0,0,z];
/* As peças do aro, em fila. O cubo fica no meio, com os rolamentos e retentores dele por perto, cada um do seu lado */
export const fila=(q,ini)=>[['pneu',570],['camara',420],['fita',300],['aro',180],['raios',0]].map(([d,a])=>({id:d,de:[d],sai:eixo((ini+a)*q),...d==='raios'?{}:{numero:'borda'}}));
/* Cada rolamento é uma peça: linha, ficha e código próprios. perto = a câmera chega nele quando é escolhido, porque é pequeno ao lado da roda. l = [lado,quanto sai] */
export const rolamentos=(...l)=>l.map(([k,z])=>({id:'rolamento-'+k,de:['rolamento_'+k],sai:eixo(z),perto:1}));
