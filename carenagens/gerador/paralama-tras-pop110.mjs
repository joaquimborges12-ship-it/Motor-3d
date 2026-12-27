// Para-lama de trás da Pop 110i, em mm: desce atrás da roda, com o V em relevo, os dois apoios da placa, as duas abas e o suporte do refletor.
// Perfil medido na foto de lado de 2019 e largura na peça solta (vista de trás).
import {Malha,torno,placa,caixa,curva,grade,mix,suave} from './geo.mjs';
import {casco} from './casco.mjs';
const J=(...l)=>l.flat().reduce((m,x)=>m.junta(x),new Malha()),l=s=>s.split(' ');
/* de cima para baixo: meio (t), quina (e) e beira da roda (s) */
const T=[[-172,629],[-184,603],[-203,574],[-229,540],[-252,498],[-275,457],[-298,422],[-322,395],[-342,376]],
  E=[[-164,628,90],[-176,600,88],[-192,570,83],[-218,536,75],[-243,495,68],[-267,455,60],[-292,421,50],[-318,396,38],[-339,378,19]],
  B=[[-112,622,100],[-134,600,99],[-166,567,94],[-192,537,87],[-224,500,80],[-255,461,72],[-287,428,64],[-315,403,51],[-338,381,25]];
/* x da face de trás na altura y, a z do meio */
const xm=curva([...T].reverse().map(p=>[p[1],p[0]])),xe=curva([...E].reverse().map(p=>[p[1],p[0]])),ze=curva([...E].reverse().map(p=>[p[1],p[2]]));
const face=(y,z)=>mix(xm(y),xe(y),suave(.35,1,Math.abs(z)/ze(y)));
export function paralamaTras(poe){
  const p={u0:[-169,667,0],u1:[-169,667,46]},f=[l('u0 u1 m0 t0')];
  T.forEach((q,i)=>{p['t'+i]=[...q,0];p['m'+i]=[mix(q[0],E[i][0],.12),mix(q[1],E[i][1],.12),i?E[i][2]*.6:46];p['e'+i]=E[i];p['s'+i]=B[i];if(i)for(const [a,b] of ['tm','me','es'])f.push([a+(i-1),b+(i-1),b+i,a+i])});
  /* saia: vai para a frente por dentro das tampas laterais, por cima da roda */
  const Y=[[-112,622,100,646],[-70,621,98,652],[-38,622,98,654],[-6,606,101,652],[47,585,106,646],[116,565,111,632],[186,545,116,606]];
  Y.forEach(([x,y,z,a],i)=>{if(i)p['x'+i]=[x,y,z];p['j'+i]=[x-4,a,z-3];p['o'+i]=[x-4,a+8,z*.7];p['w'+i]=[x-4,a+10,0];const q=i>1?'x'+(i-1):'s0';if(i)f.push([q,'x'+i,'j'+i,'j'+(i-1)],['j'+(i-1),'j'+i,'o'+i,'o'+(i-1)],['o'+(i-1),'o'+i,'w'+i,'w'+(i-1)])});
  f.push(l('e0 s0 j0'),l('m0 e0 j0 o0'),l('u1 m0 o0'),l('u0 u1 o0 w0'));
  const corpo=casco({pontos:p,faces:f,espelha:true,nivel:3,aba:3,fio:.6,fora:([x,y])=>x<-165?[-1,.4,.2]:[0,.4,1],uv:()=>[0,0],
    vincos:[[l('e0 e1 e2 e3 e4 e5 e6 e7 e8'),1.6],[l('j0 j1 j2 j3 j4 j5 j6'),1.5]],cantos:{u1:1.4,m0:1,s0:.6,x3:.4,s8:.6}});
  /* torre que segura a lanterna por dentro */
  const torre=J(caixa([-134,708,48],[34,84,5],2),caixa([-134,708,-48],[34,84,5],2),caixa([-119,708,0],[5,84,96],2));
  /* V: friso em relevo de dois braços */
  const v=J(...[1,-1].map(k=>grade((s,t)=>{const z=k*mix(0,41,t),y=mix(561,584,t)+mix(0,6.5,s)*(t<.92?1:(1-t)/.08*.6+.4),h=1.3*Math.sin(Math.PI*Math.min(1,s*1.15));return [face(y,z)-h-.5,y,z]},8,18))),
  /* bordas do rebaixo dentro do V */
    ap=J(...[1,-1].flatMap(k=>[grade((s,t)=>{const y=mix(562,622,t),q=Math.min(1,Math.min(s,1-s)/.12),z=k*mix(52,78,s),fd=face(y,z),alt=mix(fd+4,curva([[562,-199],[586,-206],[604,-207],[618,-203],[622,-196]])(y),q);return [alt,y,z]},24,14),torno([-206.6,603,k*65],[-1,0,0],[[6,-1],[6,1.4],[2.8,1.6],[2.8,-3],[0,-3]],24)])),
    ab=J(...[1,-1].map(k=>placa([[-256,505,1],[-270,505,1],[-269,481],[-260,476,1],[-250,495,1]],-1.6,1.6,{passo:6,ch:.5}).move(([x,y,z])=>[x,y,k*43+z])));
  /* suporte do refletor: caixa com a face em pé */
  const sup=casco({pontos:Object.fromEntries([['a',-303,466,47],['b',-303,430,45],['c',-272,467,52],['d',-300,424,50],['a0',-303,466,0],['b0',-303,430,0],['c0',-276,467,0],['d0',-298,424,0]].map(([n,...q])=>[n,q])),faces:[l('a0 a b b0'),l('c0 c a a0'),l('b0 b d d0'),l('a c d b')],espelha:true,nivel:3,aba:1,fio:.3,fora:()=>[-1,.3,.2],uv:()=>[0,0],vincos:[[l('a0 a b b0'),2.4],[l('a c'),1.6],[l('b d'),1.6]],cantos:{a:1,b:1,c:9,d:9}});
  poe('paralama_traseiro','plastico_tras',J(corpo,torre,v,ap,ab,sup),20);
  /* placa sem número, presa nos dois apoios e encostada nas abas, e o refletor vermelho */
  const e=[-.5,-.866],n=[-.866,.5],o=[-212,617],P=(k,z,h)=>[o[0]+e[0]*k+n[0]*h,o[1]+e[1]*k+n[1]*h,z];
  const chapa=(k0,k1,w,h0,h1,ch)=>placa([[k0,-w,6],[k0,w,6],[k1,w,6],[k1,-w,6]],h0,h1,{passo:20,ch}).move(q=>P(q[0],q[1],q[2]));
  poe('r_placa','placa_moto',chapa(0,156,95,.6,2.2,.4),30);poe('r_placa_faixa','preto_fosco',chapa(3,26,91,2.2,2.6,.1),30);
  poe('r_placa_parafusos','zinco',J([-65,65].map(z=>torno(P(12,z,2.4),[...n,0],[[6,0],[6,2],[4,4],[0,4]],18))),34);
  const cx=(w,c,h0,h1,ch)=>placa([[448-c,-w,3],[448-c,w,3],[448+c,w,3],[448+c,-w,3]],h0,h1,{passo:20,ch}).move(([y,z,h])=>[-303-h,y,z]);
  poe('r_refletor_base','preto',cx(44,17,0,4,1),34);poe('r_refletor','vermelho',cx(41,14.5,3,7,1),34);
}
