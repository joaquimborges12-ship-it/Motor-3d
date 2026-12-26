// Tira do modelo do motor da Bros 160 ou da 150 (os mesmos da área Motor do site) só as peças que se vê por fora e põe na posição da moto.
import {readFileSync} from 'fs';
import {inflateRawSync} from 'zlib';
let formas,pecas,bruto;
function le(arquivo){const c={};new Function('window',readFileSync(new URL('../../'+arquivo,import.meta.url),'utf8'))(c);({formas,pecas}=c.MOTOR);bruto=inflateRawSync(Buffer.from(c.MOTOR.bin,'base64'))}
function abre(off,qtd,n,larg,Tipo){const tot=qtd*n,u=new Uint8Array(tot*larg);for(let i=0;i<tot;i++)for(let k=0;k<larg;k++)u[i*larg+k]=bruto[off+k*tot+i];
  const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let p=0;for(let i=0;i<qtd;i++){p+=d[k*qtd+i];o[i*n+k]=p;p=o[i*n+k]}}return o}
const PRETO=/^(motor_partida|tampa_pinhao|coxim|isolador|sensor_pulso|sensor_vel|borracha)/,ZINCO=/^(paraf|bujao|porca|sensor|pino|arruela)/;
const FORA=/^(carcaca_dir|carcaca_esq|tampa_dir|tampa_esq|motor_partida|cilindro|cabecote|tampa_cabecote|vela|pedal|isolador|parafusos_carcaca|parafuso_lat\d|parafuso_tampa|parafuso_tampa_lat|parafuso_limitador|tampa_lateral|tampao_\d+|tampa_pinhao|paraf_tampa_pinhao|suporte_cabo|braco_embreagem|bujao_dreno|sensor_oxigenio|sensor_velocidade|acionador_tensor|pinhao_saida|placa_pinhao|eixo_secundario|porca_cab\d)$/;
/* Virabrequim em (cx,cy) da moto; no motor X é a esquerda, -Y a frente e Z para cima. */
/* `mais`: outras peças do modelo que nessa moto também aparecem por fora */
export function motor(cx,cy,arquivo='motor-modelo-160.js',mais){
  le(arquivo);
  return pecas.filter(p=>FORA.test(p.id)||mais?.test(p.id)).map(p=>{const f=formas[p.f],q=abre(f.p,f.v,3,2,Int16Array),n=abre(f.n,f.v,3,1,Int8Array),i=abre(f.i,f.t,1,f.w,f.w===4?Uint32Array:Uint16Array),m=p.m,pos=[],nor=[];
    for(let k=0;k<f.v;k++){const a=[0,1,2].map(e=>(q[k*3+e]+32767)*f.e+f.m[e]),b=[0,1,2].map(e=>n[k*3+e]/127),A=[0,1,2].map(e=>m[e]*a[0]+m[4+e]*a[1]+m[8+e]*a[2]+m[12+e]),B=[0,1,2].map(e=>m[e]*b[0]+m[4+e]*b[1]+m[8+e]*b[2]);
      pos.push(cx-A[1],cy+A[2],-A[0]);nor.push(-B[1],B[2],-B[0])}
    return {id:'r_motor_'+p.id,mat:PRETO.test(p.id)?'preto_fosco':p.id==='vela'?'borracha':p.id==='pedal'?'preto':/^(pinhao|eixo_|braco)/.test(p.id)?'inox':ZINCO.test(p.id)?'zinco':'fundido',pos,nor,uv:new Array(f.v*2).fill(0),idx:[...i]}});
}
