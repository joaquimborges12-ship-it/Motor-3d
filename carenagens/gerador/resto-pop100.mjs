// O que muda na Pop 100 em relação à 110i no que não é carenagem: motor 30 mm mais alto, balança mais curta, amortecedor mais em pé, escapamento comprido e capa da corrente com para-barro.
import {tubo,placa,grade,torno,contorno,cil,parafuso,mix,suave,curva} from './geo.mjs';
import {casco} from './casco.mjs';
import {J,pts,trilho} from './plasticos-pop110.mjs';
const corpo=/^(quadro|tanque|caixa_bateria|miolo|caixa_ar|mangueira_ar|chapa_buzina|buzina|banco_apoio)/,maos=/^(guidao|manopla|comando|botoes|suporte_manete|manete|espelho_[de]|vidro)/;
const doCorpo=([x,y,z])=>{const k=1-suave(760,1000,x);return [x-20*k,y+24*k,z]},dasMaos=([x,y,z])=>{const k=suave(840,960,y);return [x-22*k,y+34*k,z]};
const eixoEsc=curva([[-262,30],[-60,34],[135,34],[300,30],[430,26],[620,16],[760,8],[840,2]]),doEscape=([x,y,z])=>{const X=-262+(x+158)*1.117;return [X,y+eixoEsc(X),z]};
const doMotor=([x,y,z])=>[x,y+20,z];
/* Para-barro e capa da corrente numa peça só, presa na balança */
function capa(){
  const A=trilho([[150,494,0],[205,478,0],[262,438,0],[318,392,0],[372,360,0]]),B=trilho([[146,470,0],[163,410,0],[196,345,0],[240,303,0],[300,292,0]]);
  return J(grade((s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),k=b<.66?0:(b-.66)/.34,p=A(s),q=B(s),w=mix(50,64,s);return [mix(p[0],q[0],k**1.2),mix(p[1],q[1],k**1.2),Math.sign(a)*w*(b<.66?b/.66*.9:.9+.1*Math.sqrt(k))]},34,36),
    placa(contorno([[250,312],[372,366],[452,366],[452,296],[250,286]],5),-66,66,{passo:14,ch:4}),
    placa([[-114,326,1],[-60,346],[60,374],[180,390],[300,388],[420,384],[470,372],[474,318],[440,300],[300,300],[180,302],[60,308],[-40,316]],-104,-72,{passo:9,ch:6}),
    placa([[180,382],[440,376],[440,316],[180,318]],-107,-101,{passo:12,ch:3}),parafuso([262,344,-106],[0,0,-1],7,5));
}
export const pop100=()=>({combi:false,medida:{pivo:[433,298],amort:[[108,612,118],[14,296,106]],motor:[640,282,'motor-modelo-100.js'],pinhao:[540,287],
  mexe:id=>corpo.test(id)?doCorpo:maos.test(id)?dasMaos:/escape/.test(id)&&id!=='flange_escape'?doEscape:id==='pedal_marcha'?doMotor:null},
  troca:{capa_corrente:null,para_barro:['preto_fosco',capa(),36],capa_interna_d:null,capa_interna_e:null}});
