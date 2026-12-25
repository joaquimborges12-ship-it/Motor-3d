// Honda Bros 160, carenagem de 2015 a 2021. Gera ../bros160-2015.js
// Contornos medidos em cima da foto lateral oficial (px); larguras pela foto de frente; divisão das peças pelo catálogo.
import {writeFileSync} from 'fs';
import {deflateRawSync} from 'zlib';
import {allen,curva,campo,painel,grade,tubo,cil,torno,placa,caixa,Malha,acabamento,distancia,mix,lim,suave,soma} from './geo.mjs';
import {rolante} from './resto.mjs';
export const E=2.262,X=u=>(u-215)*E,Y=(u,v)=>(621+.02*(u-215)-v)*E,U=x=>x/E+215;
const p3=(u,v,z)=>[X(u),Y(u,v),z];
const pecas=[];
const poe=(id,mat,m,angulo)=>pecas.push({id,mat,...acabamento(m,angulo)});
const par=(id,mat,m,angulo)=>{poe(id+'_d',mat,m,angulo);poe(id+'_e',mat,m.espelhada(),angulo)};
/* Vinco: sobe ou desce `amp` mm do lado escolhido de uma linha, em `larg` px. */
const vinco=(linha,amp,larg)=>(u,v)=>{const [d,s]=distancia([u,v],linha,false);return amp*suave(-larg/2,larg/2,d*s)};

/* ---------- Aba do tanque, parte pintada ---------- */
const vc=curva([[505,213],[540,216],[570,218],[600,223],[640,236],[680,253],[715,270]]),zc=curva([[505,117],[540,143],[570,162],[600,178],[640,202],[680,221],[700,223],[715,217]]);
const zAba=(u,v)=>{const t=vc(u)-v,k=suave(-7,7,t);return zc(u)+mix(t*.42,-t*.95-t*t*.045,k)};
par('aba','pintura',painel({borda:[[512,215,1],[528,204.5],[546,199.5],[565,197.6],[597,197],[612,201],[640,214],[665,230],[688,246],[700,255.5],[709,264.5],[711.5,274,1],[690,272.5],[660,270],[640,268.6],[631,265],[615,255],[600,247.5],[585,240],[572,235],[562,237,1],[545,229.5],[530,223]],
  P:(u,v)=>p3(u,v,zAba(u,v)),h:2.2,dobra:1.5,aba:9}),75);

/* ---------- Aba inferior, plástico preto: ponta da frente e o braço que vai até a tampa lateral ---------- */
const zInf0=campo([[518,291,121],[488,318,125],[560,285,122],[560,309,126],[590,283,126],[590,310,132],[607,292,152],[638,268,196],[690,272,213],[711,274,209],[708,284,203],[660,314,178],[634,334,158],[610,320,152],[595,345,140],[615,362,140],[578,379,122]]);
const quina=[[606,284],[603,302],[595,330],[584,356],[574,384]];
const zInf=(u,v)=>{const [d,s]=distancia([u,v],quina,false);const f=d*-s;return zInf0(u,v)+(f>0?6*suave(0,4,f)+3*Math.exp(-(((f-5)/5)**2)):-2)};
par('aba_inferior','textura',painel({borda:[[518,291,1],[560,285.5],[600,281,1],[612,284],[621,277],[639,269.4,1],[660,270.8],[690,273.3],[711.5,275,1],[708.5,284,1],[695,288.7],[676,300],[660,313],[645,327],[635,333,1],[628,350],[613,363],[595,373.5],[577,379.5,1],[583,350],[591,326],[590.5,313],[584,308.5],[560,308.5],[530,311],[505,314.5],[488,318,1]],
  P:(u,v)=>p3(u,v,zInf(u,v)),h:4,dobra:2,aba:9,furos:[]}));

/* ---------- Tampa lateral ---------- */
const zLat0=campo([[240,259,101],[270,270,104],[300,281,109],[345,298,111],[390,312,112],[440,303,114],[518,291,121],[488,317,126],[452,362,133],[439,398,139],[400,396,141],[365,385,137],[350,370,133],[300,325,121],[268,299,112],[330,325,122],[390,345,131],[420,360,136]]);
const v1=[[352,296],[372,318],[392,345],[412,378],[420,402]],v2=[[372,306],[386,322],[398,345],[408,372]];
const zLat=(u,v)=>{const [d,s]=distancia([u,v],v1,false),f=d*s,[d2]=distancia([u,v],v2,false);return zLat0(u,v)+5*suave(-3,3,-f)-3.5*Math.exp(-((d2/5)**2))-2};
const janela=[[419,331,1],[445,325],[469,321,1],[452,335],[442,354],[435.5,378,1],[428,371],[422,352]];
par('tampa_lateral','lateral',painel({borda:[[240,259,1],[268,269.5],[300,280],[340,297],[366,309.5],[390,314],[420,311.5],[470,302],[518,292,1],[488,317.5,1],[467,336],[453,362],[446,383],[440,398],[434,402.5],[420,402],[400,397],[380,390],[365,387,1],[350,371],[325,347],[300,326],[268,299.5,1],[252,279]],
  furos:[janela],P:(u,v)=>p3(u,v,zLat(u,v)),h:4,dobra:1.8,aba:9}));

const zpl=zLat(433,393);par('paraf_lateral','inox',allen([X(433),Y(433,393),zpl+.5],[0,0,1],6.5));

/* ---------- Bico: carenagem do farol. Desenhado de frente: z em mm, h é a altura na foto lateral ---------- */
const xBico=campo([[0,155,715],[0,165,725],[0,176,736],[0,187,744],[45,150,706],[45,165,721],[45,180,737],[90,139,682],[90,155,703],[90,170,718],[110,177,721],[100,195,731],[85,213,741],[78,232,744],[72,247,743],[126,139,671],[146,159,680],[150,178,688],[126,200,702],[107,221,711],[107,238,715],[88,250,728],[0,130,697]]);
const pBico=(z,h,rec=0)=>[X(xBico(Math.abs(z),h)-rec),Y(xBico(Math.abs(z),h),h),z];
const esp=l=>[...l,...[...l].reverse().filter(p=>Math.abs(p[0])>.01).map(p=>[-p[0],...p.slice(1)])];
const meioBico=[[0,163.5,1],[-40,157.5],[-68,152.5],[-85,146],[-100,138.4,1],[-124,137.6,1],[-138,149],[-147,160],[-150,177,1],[-139,189],[-127,200],[-114,212],[-107,222],[-107,237],[-100,245],[-88,250.5,1],[-74,247.5,1],[-79,232],[-87,212],[-99,193],[-111,177.6,1],[-70,181.5],[-35,185.5],[0,189,1]];
poe('bico','bico',painel({borda:esp(meioBico),P:(z,h)=>{const a=Math.abs(z),f=-2.2*Math.exp(-(((h-(150+a*.19))/2.6)**2))*(a>20&&h<178?1:0);const p=pBico(z,h);return [p[0]+f+3.2*Math.exp(-((a/8)**2))*(h<190?1:0),p[1],p[2]]},uv:(u,v)=>[u,v],fora:[1,0,0],h:6,dobra:2.2,mm:1.6,aba:12}));
/* Moldura: para-brisa preto em cima e queixo embaixo do farol */
const md=new Malha();
const tela=[[0,117.5],[-25,118.5],[-48,121],[-68,125],[-86,131.5],[-100,139.4,1],[-85,147],[-68,153.5],[-40,158.5],[0,164.5,1]];
const pTela=(z,h)=>{const a=Math.abs(z),c=curva([[117,681],[121,685],[130,696],[143,707],[160,718.5],[166,723]])(h);const x=c-(a/100)**2.2*mix(4,25,lim((h-118)/22))-1.2;return [X(x),Y(x,h),z]};
md.junta(painel({borda:esp(tela),P:pTela,fora:[1,.3,0],h:6,dobra:2,mm:1.6,aba:7}));
const queixo=[[0,249.5],[-40,248.5],[-72,247.6,1],[-86,251.5,1],[-70,256],[-45,262],[-25,265],[0,266]];
md.junta(painel({borda:esp(queixo),P:(z,h)=>{const a=Math.abs(z),x=mix(748,741,lim((h-248)/18))-(a/90)**2*12;return [X(x),Y(x,h),z]},fora:[1,-.2,0],h:6,dobra:2,mm:1.6,aba:22}));
poe('moldura','fosco',md);
/* Farol: lente lisa, refletor com lâmpada atrás */
const lente=[[0,189.6,1],[-35,186.2],[-70,182.3],[-110,178.6,1],[-98,194],[-86,213],[-78,232],[-73,246.8,1],[-40,248],[0,249]];
const pLente=(z,h)=>{const a=Math.abs(z)/100,c=curva([[178,737],[190,745.5],[205,751],[220,754.5],[235,754],[250,747]])(h),b=xBico(Math.abs(z),h),x=mix(c-a*a*13,b-1.2,suave(.35,1,Math.abs(z)/mix(112,74,lim((h-178)/68))));return [X(x),Y(x,h),z]};
poe('farol_lente','vidro',painel({borda:esp(lente),P:pLente,fora:[1,0,0],h:6,dobra:1.6,mm:1.6,aba:3}));
const fundo=new Malha().junta(painel({borda:esp(lente.map(p=>[p[0]*.97,mix(p[1],214,.03),p[2]])),P:(z,h)=>{const q=pLente(z,h),r=Math.hypot(z/80,(h-214)/30);return [q[0]-14-64*Math.exp(-1.5*r*r),q[1],z]},fora:[1,0,0],h:7,dobra:1,mm:1,aba:1}));
poe('farol_refletor','cromo',fundo,60);
poe('farol_lampada','lampada',new Malha().junta(tubo([[X(716),Y(716,214),0],[X(733),Y(733,214),0]],s=>9*(s>.92?.6:1))));
/* Tampa de trás do farol */
const costas=[[668,139,1],[675,146],[682,155],[683,172],[692,195],[711,217,1],[703,227],[700,233],[697,241,1],[686,226],[673,203],[664,180],[660,158]];
const tr=new Malha(),zT=campo([[668,139,108],[683,172,138],[711,217,104],[697,241,92],[660,158,98],[673,203,88]]);
const lado=painel({borda:costas,P:(u,v)=>p3(u,v,zT(u,v)-3),h:5,dobra:2,aba:6});tr.junta(lado).junta(lado,true);
tr.junta(grade((s,t)=>{const v=mix(148,240,s),u=curva([[139,667],[158,662],[180,667],[203,676],[226,688],[241,699]])(v),w=zT(u,v)-6,a=mix(-1,1,t);return p3(u+4+10*(1-a*a),v,w*a)},16,14));
poe('tras_farol','fosco',tr);

{const pf=new Malha();for(const s of [1,-1])pf.junta(allen([X(698),Y(698,223),(zT(698,223)-3)*s],[0,0,s],5));poe('paraf_tras_farol','preto',pf)}

/* ---------- Para-lama dianteiro ---------- */
const cx=curva([[0,634],[.1,644],[.2,657],[.3,673],[.4,691],[.47,706],[.55,729],[.65,765],[.76,806],[.88,857],[1,913]]);
const cy=curva([[634,361],[644,336],[657,311],[673,292],[691,268],[706,248],[729,246.5],[765,253],[806,261],[857,283],[913,316.5]]);
const cw=curva([[0,42],[.06,56],[.2,64],[.4,63],[.47,63],[.52,82],[.58,101],[.66,103],[.76,97],[.88,83],[.97,66],[1,48]]);
const cd=curva([[0,6],[.1,14],[.2,20],[.3,23],[.4,38],[.47,40],[.53,36],[.6,28],[.7,20],[.8,18],[.9,13],[.97,7],[1,3]]);
const plama=(s,t)=>{const u0=cx(s),a=mix(-1,1,t),b=Math.abs(a),w=cw(s),q=b<.42?0:((b-.42)/.58)**1.35,g=s>.5?1:0,crista=(4.5*Math.exp(-(((b-.42)/.07)**2))-3*Math.exp(-((b/.2)**2)))*suave(.5,.62,s)*(1-suave(.93,1,s));
  const v=cy(u0)+cd(s)*q-crista/E-(1-b*b)*1.2,tr=1-suave(.36,.47,s);return p3(u0+tr*cd(s)*.8*q-b**4*(s>.97?6:0),v-tr*cd(s)*.75*q,Math.sign(a)*(b<.42?b/.42*w*.55:mix(w*.55,w,((b-.42)/.58)**.8)))};
const pf=grade(plama,90,40);pf.junta(grade((s,t)=>{const p=plama(s,t);return [p[0],p[1]-3.2,p[2]*.985]},45,20));
for(const t of [0,1])pf.junta(grade((s,k)=>{const p=plama(s,t);return [p[0],p[1]-3.2*k,p[2]*mix(1,.985,k)]},90,1));
for(const s of [0,1])pf.junta(grade((t,k)=>{const p=plama(s,t);return [p[0],p[1]-3.2*k,p[2]*mix(1,.985,k)]},40,1));
for(const a of [-1,1])for(const u of [694,716]){const s=u<700?.415:.5;const p=plama(s,.5+a*.16);pf.junta(torno([p[0],p[1]-1,p[2]],[-.25,1,0],[[0,5],[5,5],[6,4],[6,2],[9,2],[9,0]],16))}
poe('paralama_dianteiro','pintura2',pf,42);

/* ---------- Tanque ---------- */
const tt=curva([[466,247],[480,233],[493,221],[517,204],[540,190.5],[553,188],[572,190],[596,195],[618,204],[640,222],[652,244]]),tb=curva([[466,280],[480,308],[518,308],[560,303],[600,297],[625,284],[652,264]]),tw=curva([[466,60],[480,86],[510,112],[545,134],[585,146],[620,138],[640,116],[652,80]]);
const tanque=(s,t)=>{const u=mix(466,652,s),a=mix(-1,1,t)*Math.PI/2*1.12,c=Math.cos(a),n=Math.sin(a),T=Y(u,tt(u)),B=Y(u,tb(u));const y=c>0?mix(B+(T-B)*.3,T,c**.62):B+(T-B)*.3*(1+c*2.6);return [X(u),y,tw(u)*Math.sign(n)*Math.abs(n)**.6]};
poe('tanque','tanque',new Malha().junta(grade(tanque,64,56,{tampa:true})),50);
const cp=[X(566),Y(566,189),0];poe('tampa_tanque','metal',new Malha().junta(torno(cp,[-.06,1,0],[[0,6],[14,6],[15,5],[30,5],[33,3.4],[34,0],[40,0],[42,-1.5],[42,-6]],56)).junta(placa([[cp[0]-15,cp[1]+0,1],[cp[0]+15,cp[1],1],[cp[0]+15,cp[1]+1,1],[cp[0]-15,cp[1]+1,1]],-3,3,{passo:99,ch:.2}).move(p=>[p[0],p[1]+6.2,p[2]])));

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

pecas.push(...rolante({X,Y,p3,poe:(id,mat,m,a)=>({id,mat,...acabamento(m,a)}),tanque}));

/* ---------- Luz que chega em cada ponto e gravação ---------- */
const {ocluir}=await import('./sombra.mjs');
const {ao,chao}=await ocluir(pecas,/lente|lente_|espelho[-1]/);
/* Posições em passos de 0,05 mm, guardadas como diferença para o ponto anterior, tudo num bloco só comprimido. */
const blocos=[];let onde=0,tri=0;
const guarda=(lista,n,Tipo)=>{const q=lista.length/n,o=new Tipo(lista.length);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){const x=lista[i*n+k];o[k*q+i]=x-a;a=x}}
  const b=new Uint8Array(o.buffer),L=o.BYTES_PER_ELEMENT,r=Buffer.alloc(b.length);for(let i=0;i<o.length;i++)for(let k=0;k<L;k++)r[k*o.length+i]=b[i*L+k];blocos.push(r);const e=onde;onde+=r.length;return e};
const saida=pecas.map((p,j)=>{tri+=p.idx.length/3;const n=p.pos.length/3,w=n<65536?2:4;return {id:p.id,mat:p.mat,n,t:p.idx.length,w,p:guarda(p.pos.map((x,i)=>Math.round((x-(i%3===0?660:i%3===1?560:0))*20)),3,Int16Array),q:guarda(p.nor.map(x=>Math.round(x*127)),3,Int8Array),a:guarda(ao[j],1,Uint8Array),...(/^aba|^tampa_lateral|^bico/.test(p.id)?{u:guarda(p.uv.map(x=>Math.round(x*20)),2,Int16Array)}:/faixa_|visor/.test(p.mat)?{u:guarda(p.uv.map(x=>Math.round(x*4000)),2,Int16Array),eu:4000}:{}),i:guarda(p.idx,1,w===2?Uint16Array:Uint32Array)}});
const cg={...chao,d:guarda(chao.d,1,Uint8Array)};
writeFileSync(new URL('../bros160-2015.js',import.meta.url),'window.CARENAGEM_BROS160_2015='+JSON.stringify({pecas:saida,chao:cg,bin:deflateRawSync(Buffer.concat(blocos),{level:9}).toString('base64')})+';\n');
console.log(pecas.length,'peças',tri,'triângulos');
