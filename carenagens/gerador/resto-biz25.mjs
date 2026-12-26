// O que muda na Biz 125 de 2025 em diante em relação a resto-biz.mjs: roda de liga com cinco raios em Y, corrente à mostra com guarda em cima, comandos dentro da capa do farol.
// Tudo em mm, medido nas fotos oficiais de fotobiz.mjs.
import {tubo,cil,torno,placa,caixa,grade,contorno,chapa,circulo,parafuso,allen,Malha,mix,suave,soma,sub,uni,cruz,norma} from './geo.mjs';
import {EIXO_T,EIXO_D} from './resto-biz.mjs';
const Zd=[0,0,1],TAU=2*Math.PI,LD=[1,-1],J=(...l)=>{const m=new Malha();l.forEach(x=>m.junta(x));return m};
export const FORA=/^(comando|botao|botoes|manopla|guidao|manete|reservatorio_freio|roda_|capa_corrente|cubo_diant_ex|pisca_|paralama_interno)/;
function roda(c,e,l,giro,sent){
  const pf=[[e+2,-l+3],[e+4,-l+1.5],[e+4,-l-.6],[e+1,-l-1.2],[e-5,-l+1],[e-9,-l+4],[e-12,-l+8],[e-15,-l+12],[e-17,-6],[e-18,0],[e-17,6],[e-15,l-12],[e-12,l-8],[e-9,l-4],[e-5,l-1],[e+1,l+1.2],[e+4,l+.6],[e+4,l-1.5],[e+2,l-3]],m=J(torno(c,Zd,pf,144)),R=e-14;
  for(let i=0;i<5;i++)for(const b of [1,-1]){
    const a0=(giro+72*i)*Math.PI/180,n=16,A=[],B=[];
    for(let k=0;k<=n;k++){const t=k/n,r=mix(30,R+3,t),ab=a0+b*(9.5/Math.max(r,44)*(1-suave(.25,.95,t))+suave(.2,1,t)*.158)+sent*.1*Math.sin(t*Math.PI),w=mix(mix(13,7.6,suave(0,.5,t)),13,suave(.84,1,t));
      const p=[c[0]+r*Math.cos(ab),c[1]+r*Math.sin(ab)],q=[-Math.sin(ab),Math.cos(ab)];A.push([p[0]+q[0]*w,p[1]+q[1]*w]);B.unshift([p[0]-q[0]*w,p[1]-q[1]*w])}
    const L=[...A,...B];L[0].push(1);L[n].push(1);L[n+1].push(1);L.at(-1).push(1);m.junta(placa(L,-11,11,{passo:8,ch:4}));
  }
  return m.junta(torno(c,Zd,[[16,-34],[36,-33],[42,-24],[44,-10],[44,10],[42,24],[36,33],[30,35],[26,30],[16,30]],64));
}
const valvula=(c,e)=>J(cil([c[0]-e*.94+10,c[1]+e*.3,0],[c[0]-e*.94+44,c[1]+e*.3-10,0],4.2,12,3.6));
export function restoBiz25({poe,troca={}}){
  const out=[],add=(id,mat,m,a)=>out.push(poe('r_'+id,troca[id]||mat,m,a)),cd=EIXO_D,ct=EIXO_T;
  add('roda_diant_ex','roda',roda(cd,218,25,49,1),36);add('roda_tras_ex','roda',roda(ct,180,29,20,1),36);
  add('valvula_d_ex','borracha',valvula(cd,218));add('valvula_t_ex','borracha',valvula(ct,180));
  /* corrente à mostra, com a guarda por cima */
  const cz=-62,rc=34*12.7/TAU,rp=14*12.7/TAU,cy=ct[1],pn=[503,261],cor=[];for(let i=0;i<68;i++){const g=(i+.5)/68*TAU;cor.push([(rc+(i%2?4.5:-4))*Math.cos(g),cy+(rc+(i%2?4.5:-4))*Math.sin(g)])}
  add('coroa','inox',chapa(cor,[circulo(0,cy,30,36),...Array.from({length:4},(_,i)=>circulo(47*Math.cos(i/4*TAU+.4),cy+47*Math.sin(i/4*TAU+.4),8,18))],cz-3,cz+3));
  const D=Math.hypot(pn[0],pn[1]-cy),th=Math.atan2(pn[1]-cy,pn[0]),al=Math.acos((rc-rp)/D),cam=[],arco=(o,r,a,b)=>{const n=Math.ceil(Math.abs(b-a)*r/3);for(let i=0;i<=n;i++){const g=mix(a,b,i/n);cam.push([o[0]+r*Math.cos(g),o[1]+r*Math.sin(g)])}};
  arco([0,cy],rc,th+al,th+TAU-al);arco(pn,rp,th-al,th+al);cam.push(cam[0]);const ac=[0];for(let i=1;i<cam.length;i++)ac.push(ac[i-1]+Math.hypot(cam[i][0]-cam[i-1][0],cam[i][1]-cam[i-1][1]));
  const tot=ac.at(-1),nl=Math.round(tot/12.7/2)*2,pt=k=>{const d=(k%nl)/nl*tot;let i=0;while(ac[i+1]<d)i++;const t=(d-ac[i])/(ac[i+1]-ac[i]);return [mix(cam[i][0],cam[i+1][0],t),mix(cam[i][1],cam[i+1][1],t)]},co=new Malha();
  for(let i=0;i<nl;i++){const a=pt(i),b=pt(i+1),g=Math.atan2(b[1]-a[1],b[0]-a[0]),el=[];for(const [o,g0] of [[a,Math.PI/2],[b,-Math.PI/2]])for(let k=0;k<=4;k++){const w=g+g0+k/4*Math.PI;el.push([o[0]+5.2*Math.cos(w),o[1]+5.2*Math.sin(w)])}const z=i%2?6:4;co.junta(chapa(el,[],cz-z-1.4,cz-z)).junta(chapa(el,[],cz+z,cz+z+1.4)).junta(cil([a[0],a[1],cz-7.6],[a[0],a[1],cz+7.6],3.6,6))}
  add('corrente','aco_escuro',co,30);
  add('guarda_corrente','preto',J(placa(contorno([[-96,316],[-40,334],[40,340],[150,338],[300,326],[430,316],[430,296],[300,304],[150,312],[60,312],[0,306],[-50,300]],5),-86,-80,{passo:12,ch:2}),placa(contorno([[-40,334],[40,340],[150,338],[300,326],[430,316],[430,311],[300,320],[150,332],[40,334],[-40,328]],4),-82,-50,{passo:14,ch:1})),36);
  /* guidão: manopla, punho do acelerador, comandos e manete dentro da boca da capa do farol */
  for(const s of LD){
    const b=[829,1016,179*s],a=[772,1003,342*s],d=uni(sub(a,b)),N=norma(sub(a,b)),x=uni(cruz(d,[0,1,0])),y=cruz(d,x),at=(t,r,g)=>soma(soma(soma(b,d,t),x,r*Math.cos(g)),y,r*Math.sin(g)),t0=26,L=N-t0-12;
    add('manopla'+s,'borracha',J(grade((u,v)=>{const t=u*L,g=v*TAU;let r=15.6;if(t<5)r=17.4;else if(t>L-4)r=17;else{const w=((t+(Math.sin(g*2)>0?1:-1)*Math.abs(Math.sin(g))*7)/17)%1;r+=1.5*suave(.08,.2,Math.abs(w-.5))}return at(t0+t,r,g)},110,56),torno(soma(b,d,t0+L-1),d,[[15,0],[18.6,1],[19.4,4],[19,11],[15,15],[6,16.5],[0,16]],36)),40);
    add('punho'+s,'preto',J(torno(soma(b,d,4),d,[[0,0],[25,0],[26,3],[26,8],[22,10],[22,14],[24,16],[24,20],[18,24],[14,24]],40),cil(soma(b,d,-130),soma(b,d,8),11,20)),40);
    add('comandos'+s,'preto',J(caixa([876,1000,186*s],[50,56,26],7),caixa([896,972,184*s],[34,36,24],6),tubo([[850,980,196*s],[846,950,196*s],[862,926,176*s],[890,900,130*s],[905,870,90*s]],5,{lados:12}),tubo([[868,985,200*s],[862,948,198*s],[880,922,172*s],[900,896,124*s],[912,866,84*s]],4.4,{lados:12})),36);
    add('suporte_manete'+s,'fundido_liso',J(placa(contorno([[880,1006],[912,1000],[914,984],[896,976],[878,988]],4),s>0?192:-206,s>0?206:-192,{ch:2}),parafuso([898,1000,200*s],[0,1,0],6,5)),34);
    add('manete'+s,'preto_brilho',J(tubo([[898,990,204*s],[904,986,240*s],[896,981,290*s],[880,977,325*s],[873,974,338*s]],q=>mix(8,5.6,Math.min(1,q*1.4)),{lados:16,passo:5}),torno([875,975,332*s],[-.35,-.1,s*.9],[[4,0],[8,3],[10,8],[9.4,13],[5,17],[0,18]],24)),44);
    add('interruptor'+s,'preto_brilho',J(...(s>0?[caixa([800,978,178],[10,26,22],3)]:[caixa([806,1016,-176],[9,18,26],3),caixa([799,992,-178],[9,24,30],4),caixa([802,964,-176],[14,16,28],3)])),36);
  }
  return out;
}
