// Banco, rabeta, alças, lanterna e para-lama traseiro da Bros 160. São os mesmos códigos Honda de 2015 a 2024.
import {curva,campo,painel,grade,tubo,caixa,Malha,mix,suave,soma} from './geo.mjs';
export function traseira160({X,Y,E,p3,poe,par}){
/* ---------- Banco ---------- */
const bt=curva([[158,205],[172,204.4],[200,207.5],[250,213.5],[290,219.5],[304,223],[318,230],[332,237],[360,248],[390,254],[420,256],[442,253],[462,245],[480,231.5],[490,223],[497,221]]);
const bb=curva([[158,208],[200,221],[235,240],[262,258],[300,276],[340,293],[370,307],[390,311],[412,309.5],[440,303],[458,292],[474,272],[487,247],[497,226]]);
const bw=curva([[158,70],[166,88],[185,101],[240,116],[290,118],[330,112],[390,99],[440,88],[475,80],[497,66]]);
const banco=(s,t)=>{const u=mix(158,497,s),a=mix(-1,1,t),b=Math.abs(a),T=Y(u,bt(u)),B=Y(u,bb(u)),w=bw(u),H=T-B;
  let z,y;const k=.56;if(b<k){const q=b/k;z=q*w*.74;y=T-(q**3)*5-(u<300?0:0)}else{const q=(b-k)/(1-k),g=q*Math.PI/2;z=w*(.74+.26*Math.sin(g)**.8)+Math.sin(q*Math.PI)*3;y=T-5-(H-5)*(1-Math.cos(g))**.9}return [X(u),y,Math.sign(a)*z]};
const bc=new Malha().junta(grade(banco,110,46,{}));
bc.junta(grade((s,t)=>{const p=banco(0,t);return [p[0]-0,mix(p[1],Y(158,208),s),p[2]]},1,46)).junta(grade((s,t)=>{const p=banco(1,t);return [p[0],mix(p[1],Y(497,226),s),p[2]*(1-s*.3)]},2,46));
for(const a of [0,1])bc.junta(tubo(Array.from({length:40},(_,i)=>{const p=banco(.05+i/39*.93,a);return [p[0],p[1]+1,p[2]+(a?1:-1)*-.4]}),2.1,{lados:6,passo:40}));
poe('banco','banco',bc,60);

/* ---------- Rabeta: tampo com os coxins e os braços pintados embaixo da alça ---------- */
const rt=curva([[66,193.5],[72,189.5],[85,189.3],[100,190],[130,194.3],[160,199.5],[176,203]]),rw=curva([[66,44],[70,55],[84,64],[110,77],[140,89],[176,97]]),rh=curva([[66,3],[72,8],[90,10],[130,9],[160,9.5],[176,9]]);
const tampo=(s,t)=>{const u=mix(66,176,s),a=mix(-1,1,t),b=Math.abs(a),w=rw(u),k=.8,q=b<k?0:(b-k)/(1-k);const y=Y(u,rt(u))+1.5-rh(u)*E*(1-Math.cos(q*Math.PI/2))-3*suave(.24,.3,b)*(1-suave(.62,.68,b))*suave(80,90,u);return [X(u)+(u<70?(1-(b**3))*-0:0),y,Math.sign(a)*w*(b<k?b/k*.9:.9+.1*Math.sin(q*Math.PI/2))]};
const rb=new Malha().junta(grade(tampo,60,60)).junta(grade((s,t)=>{const p=tampo(0,t);return [p[0]+s*6,p[1]-s*5,p[2]]},1,60));
const zBr=campo([[110,206,84],[153,225,98],[200,240,104],[238,256,106],[258,283,111],[165,215,99],[240,282,113]]);
const braco=painel({borda:[[118,206,1],[165,206],[200,222],[231,240],[240,255,1],[247,266],[259,284,1],[240,283,1],[220,271],[190,253],[165,240],[152,232.5,1],[152,217],[130,212]],P:(u,v)=>p3(u,v,zBr(u,v)+2*Math.exp(-(((v-(222+(u-150)*.36))/6)**2))),h:5,dobra:2,aba:10});
rb.junta(braco).junta(braco,true);poe('rabeta','rabeta',rb,40);
const cox=[];for(const [a,b] of [[92,128],[131,164]]){const z0=a<100?.28:.3,z1=.72;cox.push(grade((s,t)=>{const u=mix(a,b,s),bd=Math.min(s,1-s,t,1-t),p=tampo((u-66)/110,.5+.5*mix(z0,z1,t)*1);return [p[0],p[1]+7*suave(0,.09,bd),p[2]]},20,16))}
const cx1=new Malha();cox.forEach(c=>cx1.junta(c));par('coxim','borracha',cx1,50);

/* ---------- Alça traseira ---------- */
const zAl=campo([[90,204,92],[120,205,112],[152,212,128],[200,226,135],[240,242,133],[270,261,126],[297,275,117],[237,262,124]]);
const alca=painel({borda:[[84,202,1],[92,199.6],[112,200],[140,205],[165,210.5],[200,219],[232,233],[250,245],[272,260],[297,274.5,1],[284,277.5],[262,271],[243,260,1],[239,265,1],[235.5,264,1],[236,255],[230,247.5],[208,237],[180,226.5],[152,217],[122,210],[98,209.5]],P:(u,v)=>{const c=curva([[84,205],[140,211],[200,227],[250,253],[297,276]])(u),d=(v-c)/9;return p3(u,v,zAl(u,v)-d*d*3)},h:4,dobra:3.4,aba:20});
const alt=new Malha().junta(alca);
for(const [a,b] of [[95,118],[150,172]])alt.junta(caixa([X((a+b)/2),Y((a+b)/2,mix(208,216,(a-95)/55)),104-(a<100?18:10)],[(b-a)*E,9,34],2));
par('alca','alca',alt);

/* ---------- Lanterna, para-lama traseiro e suporte da placa ---------- */
const lu=t=>mix(74,126,t),lv=t=>mix(200.5,250.5,t),lw=curva([[0,54],[.5,55],[1,38]]);
const lant=k=>(s,t)=>{const a=mix(-1,1,t),b=Math.abs(a),w=lw(s)*(1-k*.0);const c=(1-b**5)*13*(1-Math.abs(2*s-1)**6);return [X(lu(s))-c*.7+k,Y(lu(s),lv(s))-c*.7+k*.6,a*w]};
poe('lanterna_lente','lente_vermelha',new Malha().junta(grade(lant(0),24,30)));
const lf=new Malha().junta(grade(lant(26),14,18));for(let i=0;i<6;i++){const s=.2+i*.12;lf.junta(tubo([lant(9)(s,.16+i*.02),lant(5)(s,.5),lant(9)(s,.84-i*.02)],2.6,{lados:6}))}
poe('lanterna_fundo','fundo_vermelho',lf);
const ptr=new Malha(),zPt=campo([[70,199,56],[90,200,76],[112,206,82],[150,217,92],[150,250,80],[126,252,44],[100,222,56],[128,236,62]]);
const aro=painel({borda:[[70,198,1],[86,201],[96,208.5],[125,211.5],[152,218,1],[153,232],[190,254],[215,270,1],[196,268],[165,256],[150,255],[128,256.5,1],[122,249],[98,226],[82,210]],P:(u,v)=>p3(u,v,zPt(u,v)),h:5,dobra:1.8,aba:12});ptr.junta(aro).junta(aro,true);
const calha=(us,yt,w,d,n=30)=>grade((s,t)=>{const u=mix(us[0],us[1],s),a=mix(-1,1,t),b=Math.abs(a),q=b<.7?0:(b-.7)/.3;return p3(u,yt(u)+d(u)*(1-Math.cos(q*Math.PI/2)),Math.sign(a)*w(u)*(b<.7?b/.7*.88:.88+.12*Math.sin(q*Math.PI/2)))},n,24);
ptr.junta(calha([126,330],curva([[126,250],[165,246],[215,262],[270,295],[330,345]]),curva([[126,46],[165,78],[215,84],[270,72],[330,60]]),curva([[126,5],[165,12],[215,16],[330,14]])));
// suporte: base, porta-luz e aba da placa
const cone=(a,b,wa,wb,ea,eb)=>grade((s,t)=>{const g=t*4,i=Math.floor(g)%4,f=g-Math.floor(g),c=[[1,1],[1,-1],[-1,-1],[-1,1]],A=c[i],B=c[(i+1)%4],zz=mix(A[0],B[0],f),yy=mix(A[1],B[1],f),k=s;const p=soma(a,soma(b,a,-1),k),d=[b[0]-a[0],b[1]-a[1]],L=Math.hypot(...d);return [p[0]-d[1]/L*yy*mix(ea,eb,k),p[1]+d[0]/L*yy*mix(ea,eb,k),zz*mix(wa,wb,k)]},10,32,{tampa:true});
ptr.junta(cone(p3(150,254,0),p3(104,291,0),66,44,12,26)).junta(cone(p3(112,268,0),p3(97,270,0),44,42,12,12));
ptr.junta(cone(p3(112,285,0),p3(88,312,0),50,54,20,12)).junta(cone(p3(94,302,0),p3(53,381,0),56,48,9,5));
poe('paralama_traseiro','fosco',ptr);
poe('luz_placa','cromo',new Malha().junta(caixa(p3(89,270.5,0),[17,22,70],4)));
poe('refletor','lente_vermelha',new Malha().junta(caixa(p3(98,289.5,0),[7,30,74],3)));
poe('placa','placa',new Malha().junta(cone(p3(86.5,306,0),p3(50.5,372,0),98,98,1.2,1.2)));
/* Tampa de manutenção da lanterna, pintada, por baixo da rabeta */
poe('tampa_lanterna','rabeta',new Malha().junta(calha([172,232],curva([[172,252.5],[200,257],[232,276]]),curva([[172,82],[200,84],[232,68]]),curva([[172,10],[232,17]]),20)));
}
