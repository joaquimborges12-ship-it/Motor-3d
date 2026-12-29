/* Acabamento realista: luz de estúdio, sombra e o material de cada peça. Vale na aba Peças e no motor fechado.
   No resto as peças continuam com as cores de estudo (cada marcha com a sua cor, por exemplo). */
window.criaRealismo=function(app){
'use strict';
const {T,render,cena,sol,cam,orb,formas,cores,indices,sombra}=app;
/* ---------- Materiais: [cor, metal, aspereza, grão de fundição, risco de usinagem] ---------- */
const M={
  fundido:['#b9bbbc',.92,.5,1,0],          // alumínio fundido
  usinado:['#d3d6d8',1,.27,0,1],           // alumínio usinado
  aco:['#c9ccd0',1,.2,0,.7],               // aço retificado
  polido:['#dfe2e5',1,.07,0,0],            // esferas e roletes
  engrenagem:['#b0b2b5',1,.33,.12,.6],     // aço de engrenagem
  forjado:['#93918e',.95,.42,.6,0],          // aço forjado, sem usinar
  escuro:['#85878b',.95,.36,.12,.4],       // aço escurecido
  mola:['#969ba1',1,.27,0,0],
  chapa:['#b4b6b7',1,.34,.1,0],            // aço estampado
  zincado:['#d2ccb6',1,.3,0,.25],
  bronze:['#bb9c6c',1,.27,0,.8],
  latao:['#c8b27e',1,.28,0,.6],
  cobre:['#ba8262',1,.36,.1,0],
  fio:['#b5562c',.75,.3,0,0],              // fio de cobre esmaltado
  borracha:['#1e1f21',0,.72,.2,0],
  plastico:['#232528',0,.42,.3,0],
  nylon:['#e4dfcf',0,.45,.1,0],
  porcelana:['#f4f2ec',0,.1,0,0],
  vedante:['#7f8386',.15,.6,.5,0],
  papelao:['#55585a',.1,.75,.7,0],
  friccao:['#574839',0,.92,1,0],
  pintado:['#3b3e41',.35,.42,.35,0],
  bronzeado:['#957c66',.45,.42,.35,0],     // alumínio pintado de bronze, da Africa Twin
  preto:['#232527',.15,.5,.7,0],           // alumínio pintado de preto
  viton:['#5c3027',0,.6,.1,0],
  verde:['#2f9e6b',0,.45,0,0],branco:['#e6e8e4',0,.42,0,0]};
/* De que é feita cada peça. A primeira regra que servir vale. */
const REGRAS=[
  // Peças que só existem na Biz 125
  ...(window.MOTO.id==='125'?[
  [/^injetor_oleo/,'aco'],[/^(borrachas_|borracha_|coletor$|chicote|anel_ajuste)/,'borracha'],[/^retentor_secundaria/,'mola'],[/^(unidade_sensores|sensor_velocidade|guia_corrente|interruptor)/,'plastico'],[/^(protetor_dir|tampa_pinhao|tampa_valvula|tampa_lateral|suporte_cabo|motor_partida|acionador_tensor)/,'fundido'],
  [/^(suporte_escudo|protetor_eot|guia_pinhao|placa_|placas_|abracadeira|assento_friccao|garra_|separador|arruela_|prato_)/,'chapa'],[/^(contrapesos|alavanca_embreagem|freio_embreagem|pedal_partida)/,'forjado'],[/^(carcaca_centrifuga|engrenagem_secundaria|roda_livre)/,'engrenagem'],
  [/^(roletes_|acionador_esferas)/,'polido'],[/^(molas?_|presilhas?_)/,'mola'],[/^guias_mola/,'chapa'],[/^(porca_cab|parafusos?_|paraf_)/,'zincado'],[/^(embolo_|prisioneiro|buchas_|bucha_)/,'aco'],[/^embreagem_interna/,'engrenagem'],[/^tampa_filtro/,'chapa']]:[]),
  // Peças das Pop e da Biz
  ...(window.MOTO.id==='100'?[[/^(cilindro$|tubo_pair)/,'preto']]:[]),
  ...(window.MOTO.cambio4?[
  [/^contato_neutro/,'latao'],[/^(tampao_(haste|borracha)|diafragma_ar)/,'borracha'],[/^tampa_ar/,'fundido'],[/^(protetor_|batente_|separador_oleo)/,'chapa'],[/^abracadeira_eot/,'escuro'],[/^paraf_/,'zincado'],
  [/^(rolete_(guia|tensor)$|oring_|anel_injetor)/,'borracha'],[/^(tampa_(carb|pinhao|acelerador)|medidor_oleo|sensor_tp|gerador_pulsos|injetor|junta_injetor|isolador$)/,'plastico'],[/^(boia|retentor_mola_kick)/,'nylon'],
  [/^(carburador|cuba|corpo_acelerador|coletor|base_estator)/,'fundido'],[/^(pistonete|tampa_val_|arruela_haste)/,'usinado'],[/^(gicleur|agulha_carb|valvula_boia|parafuso_(lenta|mistura|ar_lenta)|pulverizador|afogador|borboleta)/,'latao'],
  [/^(tampa_bomba|suporte_cabo|garra_mudanca)/,'chapa'],[/^(parafusos?_|porca_cab|sensor_(oxigenio|temperatura))/,'zincado'],[/^catraca/,'engrenagem'],[/^(receptor|haste_tensor)/,'aco'],[/^engrenagem_bomba/,'engrenagem'],[/^junta_cuba/,'borracha']]:[]),
  ...(window.MOTO.id==='160'?[[/^motor_partida/,'preto']]:[]),
  // CG 125 Fan 2008: peças que as outras não têm
  ...(window.MOTO.id==='2008'?[[/^isolador$/,'plastico'],[/^(porcas?_|arruelas?_cab|arruela_paraf|placa_limit|prisioneiros?_)/,'zincado'],[/^(suporte_(balancins|retentor)|tampa_pinhao)/,'fundido'],[/^tubo_ar/,'chapa'],[/^(pinos_coroa|pino_guia_ar)/,'aco'],[/^anel_coroa/,'mola'],[/^(haste_|eixo_osc|eixo_comando)/,'aco'],[/^braco_osc/,'forjado'],[/^cabo_estator/,'borracha'],[/^tampao/,'fundido']]:[]),
  ...(/^(150|2009)$/.test(window.MOTO.id)?[[/^(duto_oleo|espacador_par)/,'fundido'],[/^arruela_tampa_lateral/,'cobre'],[/^parafuso_(tampa_lateral|carcaca)/,'zincado']]:[]),
  ...(window.MOTO.id==='2009'?[[/^tubo_ar/,'chapa'],[/^mola_agulha/,'mola']]:[]),
  // Africa Twin: motor arrefecido a água, com tampas pintadas e mancais lisos
  ...(window.MOTO.id==='1000'?[[/^(tampa_(dir|esq)$)/,'bronzeado'],[/^(interruptor_|porcas_interruptores)/,'zincado'],[/^capa_sensor/,'chapa'],[/^bucha_bal/,'aco'],[/^tela_oleo/,'plastico'],[/^(suporte_eixo_pedal|capa_traseira|tampa_(cabecote$|pinhao|virabrequim|ponto|fiacao|pair))/,'preto'],
    [/^(carcaca_inf|cilindro|cabecote|carter|corpo_|tampa_termostato|mancal_|suporte_balanceiro|junta_agua|cotovelo_agua)/,'fundido'],[/^(motor_partida|filtro_oleo)/,'preto'],
    [/^(mangueira|coletor|vedacao_|borrachas_|oring_|cachimbo|retentor_(saida|pedal))/,'borracha'],[/^(tubos_vela|prisioneiros|conexoes_|pinos?_|guias_|injetor_oleo|parafuso_filtro|calco_|tucho_)/,'aco'],[/^(parafusos?_|paraf_|porca_reg|abracadeiras|terminal_|sensor_(temp|press))/,'zincado'],
    [/^(bronzina|borboleta|termostato)/,'latao'],[/^(suporte_(cabo|fiacao)|placa_|palhetas|defletoras|espacador_c34|anel_rol)/,'chapa'],[/^(injetor$|injetor_2|sensor_(map|velocidade|pulso)|contato_|vareta|unidade_tbw|linha_comb|tampa_abast)/,'plastico'],[/^(induzido|escovas)/,'cobre'],[/^aneis_apoio/,'nylon'],[/^(junta_(tampa|acion))/,'borracha'],
    [/^(eng_bomba|engrenagem_bomba|rotor_(int|ext))/,'engrenagem'],[/^(cubo|plato|valvula_alivio|bujao)/,'usinado'],[/^(rol_|agulhas_)/,'aco'],[/^(mola|assento_judder)/,'mola'],[/^contrapeso|^capa_biela|^came_|^pedal/,'forjado']]:[]),
  // Carburador da Bros 150 KS e das Fan
  ...(window.MOTO.carbInclinado?[[/^(carburador|cuba|tampa_carb|tampa_ar)$/,'fundido'],[/^pistonete/,'usinado'],[/^(gicleur|agulha_carb|retentor_agulha|valvula_boia|parafuso_(lenta|mistura)|pulverizador)/,'latao'],[/^boia/,'nylon'],
    [/^(junta_cuba|anel_tampa|diafragma_ar|oring_)/,'borracha'],[/^alavanca_afogador/,'plastico'],[/^(afogador|placa_afogador)/,'chapa']]:[]),
  // Partida a pedal da Bros 150 KS e da Fan 2008
  ...(window.MOTO.pedalKS?[[/^retentor_mola_kick/,'nylon'],[/^(junta_pedal_partida|pedal_partida)/,'forjado'],[/^parafusos?_/,'zincado'],[/^(catraca|engrenagem_kick)/,'engrenagem']]:[]),
  // Peças que só existem na Bros 160
  [/^medidor_oleo/,'plastico'],[/^tampa_pinhao/,window.MOTO.id==='150'||window.MOTO.id==='2009'?'fundido':'plastico'],[/^suporte_cabo/,'chapa'],[/^(tampa_lateral|tampao)/,'fundido'],[/^paraf_tampa/,'zincado'],[/^contrapeso/,'forjado'],[/^sensor_velocidade/,'plastico'],[/^contato_marcha/,'latao'],[/^(trava_eixo|parafuso_(tampa|lat))/,'zincado'],
  [/^(carcaca|cabecote|cilindro|suporte_comando|bomba_oleo|acionador)/,'fundido'],[/^(tampa_(cab|dir|esq)|motor_partida)/,'fundido'],
  [/^(pistao|tampa_filtro|cubo_emb|plato|placa_acion)/,'usinado'],[/^rotor_filtro/,'usinado'],[/^campana/,'fundido'],
  [/^(rol_)/,'aco'],[/^(biela|garfo)/,'forjado'],[/^balancim/,'forjado'],[/^(balanceiro|comando|tambor|virabrequim)/,'escuro'],
  [/^(motora|movida|eng_|partida_|pinhao|coroa|estrela|rotor_[ei]n?t)/,'engrenagem'],[/^(eixo_|varao|pino|rolete|haste|guia_campana|colar_bal|parafuso|regulagem|valvula|bucha|anel_m|colar)/,'aco'],
  [/^(guia_val|passagem)/,'bronze'],[/^mola/,'mola'],[/^(anel_elast|anel\d|corrente$|porca|prisioneiro|roda_livre|braco_pos)/,'escuro'],
  [/^(tensor|guia$|interruptor|sensor_pulso)/,'plastico'],[/^(cachimbo|cabo_vela|coxim|oring|isolador|borracha|retentor_pedal|arruela_eot|junta_tampa)/,'borracha'],[/^retentor/,'viton'],
  [/^(junta_escape)/,'cobre'],[/^junta_carcaca/,'vedante'],[/^junta/,'papelao'],[/^disco/,'friccao'],[/^(separador|arruela|placa|assento|prato|presilha|trava|bracadeira)/,'chapa'],
  [/^(chaveta|pressao)/,'aco'],[/^engrenagem_bomba/,'nylon'],[/^tela/,'latao'],[/^rotor$/,'pintado'],[/^estator/,'chapa'],[/^(vela|bujao|sensor|braco_emb)/,'zincado'],[/^pedal/,'chapa']];
/* Detalhes de uma peça, pela cor que eles têm no modelo. */
const DETALHE={'#d9d7cb':'zincado','#b9965a':'chapa','#f1f4f6':'polido','#f6f4ee':'porcelana','#d5d9dc':'mola','#2f343a':'borracha','#dfe4e8':'aco','#e3e8ec':'polido','#c9ced3':'aco',
  '#8b8f92':'usinado','#7f868d':'engrenagem','#9aa0a6':'usinado','#6b6259':'forjado','#8a9199':'engrenagem','#aeb4b9':'aco','#4b5055':'chapa','#c9cdd1':'aco','#6d7073':'fundido','#96999c':'fundido',
  '#d3d6d8':'usinado','#d3d6d2':'chapa','#c9cdd0':'aco','#c6ccd1':'usinado','#4a4d50':'escuro','#2b2d30':'plastico','#c8512a':'fio','#a8381c':'fio','#2f9e6b':'verde','#dfe3e6':'branco','#eceee6':'branco',
  '#b4b2ac':'chapa','#d0a24a':'latao','#c08a5a':'cobre','#d8d4c4':'zincado','#99a3ac':'engrenagem','#3d454c':'escuro','#d9dee2':'aco','#5f6972':'escuro'};
/* Eixo em volta do qual a peça foi torneada, para os riscos de usinagem. Quase todas usam o X. */
const EIXO_Z=/^(duto_oleo|espacador_par|junta_espacador|valvula|mola_(adm|esc)|prato|trava_(adm|esc)|assento|guia_val|presilha|retentor_(adm|esc)|vela|regulagem|porca_reg|prisioneiro|pistao|anel\d|coxim|oring|arruela_(dreno|eot)|bujao|tela|cilindro|cabecote|junta_(cil|cab|tampa)|tampa_cab|braco_emb|arruela_cab|porca_cab|pino_guia|parafuso_lat|parafuso_tampa$)/;
const linear=h=>new T.Color(h),classe=id=>(REGRAS.find(r=>r[0].test(id))||[0,'aco'])[1];

/* ---------- Superfície: grão da fundição e riscos do torno, calculados no próprio desenho ---------- */
const RUIDO=`
varying float vAo;varying vec3 vPe;varying vec3 vNe;varying vec4 vAc;uniform float eixoZ;uniform mat3 normalMatrix;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float rui(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
function material(lado){const m=new T.MeshStandardMaterial({color:0xffffff,vertexColors:true,metalness:1,roughness:1,envMapIntensity:1});
  m.userData.eixoZ={value:lado};
  m.onBeforeCompile=s=>{s.uniforms.eixoZ=m.userData.eixoZ;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 acab;attribute float ao;varying float vAo;varying vec3 vPe;varying vec3 vNe;varying vec4 vAc;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPe=position;vNe=normal;vAc=acab;vAo=ao;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+RUIDO)
    .replace('#include <roughnessmap_fragment>',`
      float roughnessFactor=vAc.y;vec3 pe=eixoZ>.5?vPe.zxy:vPe,ne=normalize(eixoZ>.5?vNe.zxy:vNe);
      float px=length(fwidth(vPe));                                     // quantos mm cabem em um ponto da tela
      float mancha=rui(vPe*.35)*.6+rui(vPe*1.3)*.4;roughnessFactor*=.86+.3*mancha;diffuseColor.rgb*=.93+.12*mancha;
      float topo=smoothstep(.6,.95,abs(ne.x)),raio=length(pe.yz),lin=mix(pe.x,raio,topo);
      float risco=0.;if(vAc.w>0.){float a=1.-smoothstep(.05,.22,px),b=1.-smoothstep(.2,.8,px);
        risco=(rui(vec3(lin*9.,topo*7.,1.))-.5)*a+(rui(vec3(lin*2.3,topo*3.,5.))-.5)*b*.7;risco*=vAc.w;roughnessFactor+=risco*.16;}
      roughnessFactor=clamp(roughnessFactor,.045,1.);`)
    .replace('#include <metalnessmap_fragment>','float metalnessFactor=vAc.x;')
    .replace('#include <normal_fragment_maps>',`
      {float g=vAc.z;vec3 dn=vec3(0.);
       if(g>0.){float f1=1.-smoothstep(.1,.5,px),f2=1.-smoothstep(.35,1.4,px);const float e=.12;vec3 q=vPe*2.6,k=vPe*.9;float r0=rui(q),r1=rui(k);
         dn+=(vec3(rui(q+vec3(e,0,0)),rui(q+vec3(0,e,0)),rui(q+vec3(0,0,e)))-r0)/e*.1*f1+(vec3(rui(k+vec3(e,0,0)),rui(k+vec3(0,e,0)),rui(k+vec3(0,0,e)))-r1)/e*.07*f2;dn*=g;}
       if(vAc.w>0.){vec3 d=topo>.5?vec3(0.,pe.yz/max(raio,.01)):vec3(1.,0.,0.);d*=risco*.1;dn+=eixoZ>.5?d.yzx:d;}
       vec3 nv=normalize(vNe);dn-=nv*dot(nv,dn);normal=normalize(normal-normalMatrix*dn);}`)
    .replace('#include <aomap_fragment>',`float som=mix(1.,vAo,.85);som*=som;reflectedLight.indirectDiffuse*=som;reflectedLight.indirectSpecular*=mix(som,1.,.12);reflectedLight.directSpecular*=mix(som,1.,.4);reflectedLight.directDiffuse*=mix(som,1.,.4);`)};
  return m}
const mats=[material(0),material(1)];

/* ---------- Troca o material e as cores de uma peça ---------- */
function prepara(r){const p=r.p,o=r.o.geometry,n=o.attributes.position.count,g=new T.BufferGeometry();
  for(const k of['position','normal'])g.setAttribute(k,o.attributes[k]);g.setIndex(o.index);
  const cor=new Float32Array(n*3),ac=new Float32Array(n*4),poe=(i,m)=>{m.c.toArray(cor,i*3);ac[i*4]=m.v[0];ac[i*4+1]=m.v[1];ac[i*4+2]=m.v[2];ac[i*4+3]=m.v[3]};
  const faz=nome=>{const a=M[nome];return{c:linear(a[0]),v:a.slice(1)}};
  if(r.inj){const me=r.mat.metalness,ro=r.mat.roughness,m={c:r.mat.color.clone(),v:me>.7?[1,.27,0,.2]:me>.3?[.92,.48,.9,0]:[me,Math.max(ro,.3),.25,0]};for(let i=0;i<n;i++)poe(i,m)}
  else{const base=faz(classe(p.id)),f=formas[p.f],ix=f.c>=0&&indices(f),tab={};
    if(ix)for(const c of new Set(ix)){const d=DETALHE[cores[c]];tab[c]=c!==p.c&&d?faz(d):base}
    for(let i=0;i<n;i++)poe(i,ix?tab[ix[i]]:base)}
  g.setAttribute('color',new T.BufferAttribute(cor,3));g.setAttribute('acab',new T.BufferAttribute(ac,4));
  g.setAttribute('ao',new T.BufferAttribute(r.inj?new Uint8Array(n).fill(255):sombra(formas[p.f]),1,true));g.boundingBox=o.boundingBox;return{g,m:mats[!r.inj&&EIXO_Z.test(p.id)?1:0]}}
function veste(r,sim){if(sim){if(!r.real)r.real=prepara(r);if(!r.padrao)r.padrao={g:r.o.geometry,m:r.mat};r.o.geometry=r.real.g;r.o.material=r.real.m}
  else if(r.padrao){r.o.geometry=r.padrao.g;r.o.material=r.padrao.m;r.padrao=null}
  r.o.castShadow=r.o.receiveShadow=!!sim}

/* ---------- Estúdio: painéis de luz claros e faixas escuras, que é o que faz o metal parecer metal ---------- */
const comum={env:cena.environment,forca:cena.environmentIntensity,sol:sol.intensity};
const fazEstudio=()=>{const c=new T.Scene(),painel=(cor,k,l,a,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(l,a),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(k),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);c.add(m)};
  c.add(new T.Mesh(new T.SphereGeometry(20,32,16),new T.MeshBasicMaterial({color:new T.Color('#ffffff').multiplyScalar(.5),side:1})));
  painel('#ffffff',8.5,9,6,1,11,3);painel('#fff6ea',6.5,3.4,11,-11,3,5);painel('#eaf2ff',3.2,3,10,11,2,3);painel('#ffffff',2.4,8,2,0,4,-13);painel('#ffffff',1.6,7,2.4,2,-2,13);
  painel('#ffffff',.03,2.2,14,-7,1,11);painel('#ffffff',.03,2,14,7.5,0,9);painel('#ffffff',.05,24,8,0,-13,0);painel('#ffffff',.04,2.4,12,-9,0,-8);painel('#ffffff',.04,2.4,12,9,0,-8);
  return new T.PMREMGenerator(render).fromScene(c,.012,.1,60).texture};
let estudio=fazEstudio();
// O navegador perdeu o 3D e devolveu: refaz as duas luzes.
function refaz(sala){comum.env=sala;estudio=fazEstudio();cena.environment=ligado?estudio:sala;if(sol.shadow.map){sol.shadow.map.dispose();sol.shadow.map=null}render.shadowMap.needsUpdate=true}
let ligado=false;
sol.shadow.mapSize.set(1024,1024);sol.shadow.radius=3;
function liga(sim){if(sim===ligado)return;ligado=sim;cena.environment=sim?estudio:comum.env;cena.environmentIntensity=sim?1:comum.forca;sol.intensity=sim?2.1:comum.sol;sol.castShadow=sim;render.shadowMap.enabled=sim;render.shadowMap.autoUpdate=false}
// A sombra é calculada uma vez por quadro, mesmo quando o borrão de movimento desenha o motor várias vezes.
// A luz principal vem de cima e da esquerda de quem olha, com sombra só do tamanho da peça.
const d=new T.Vector3(),l=new T.Vector3(),a=new T.Vector3();
function luz(raio){if(!ligado)return;render.shadowMap.needsUpdate=true;d.copy(cam.position).sub(orb.target);const t=d.length();d.normalize();l.crossVectors(cam.up,d).normalize();a.crossVectors(d,l);
  sol.position.copy(orb.target).addScaledVector(d,raio*2.2).addScaledVector(l,-raio*2).addScaledVector(a,raio*2.6);
  const s=sol.shadow,c=s.camera;if(c.right!==raio*1.1){c.left=c.bottom=-raio*1.1;c.right=c.top=raio*1.1;c.near=raio*.5;c.far=raio*7;c.updateProjectionMatrix();s.normalBias=raio*.006;s.bias=-.0006}}
return{refaz,veste,liga,luz,get ligado(){return ligado}}};
