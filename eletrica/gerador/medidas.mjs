// Pop 110i: onde fica cada coisa, em mm. X para a frente (0 no eixo de trás), Y para cima (0 no chão), Z para a direita da moto.
// Medido na foto lateral oficial (escala pela distância entre eixos, 1.234 mm, do manual) e nas figuras de passagem da fiação do manual.
export const E=1.174;
/* Ponto da foto lateral (1600 px de largura) para mm */
export const P=(u,v,z=0)=>[(u-278)*E,(1093-.0095*(u-278)-v)*E,z];
/* Centro do virabrequim */
export const VIRA=[641,252];
/* Ponto dado nas medidas do motor (a partir do virabrequim) para mm da moto */
export const M=(x,y,z=0)=>[VIRA[0]+x,VIRA[1]+y,z];
export const LD=[1,-1];
