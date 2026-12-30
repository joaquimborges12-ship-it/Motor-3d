/* Tela Carenagens: a moto em 3D, cada carenagem é uma peça que se toca para ver o nome e o código. */
/* A mesma função serve à página da moto e à de comparar (comparar.js), que abre duas motos num 3D só:
   op.raiz = onde ficam os botões e a ficha dela; op.render = o desenhador das duas; op.luz = o estúdio, feito uma vez só; op.avisa = quem escuta a peça escolhida;
   op.soContorno = a peça escolhida ganha só o contorno, sem o azul por cima da cor */
window.abreMoto=op=>{'use strict';op=op||{};
const raiz=op.raiz||document,sozinha=!op.raiz,T=window.THREE,$=s=>raiz.querySelector(s),MODELOS=window.MODELOS,CORPECA=['pintura','pintura2','bico','rabeta','tanque','lateral','alca','banco','escudo'];
let mod=MODELOS.find(m=>m.id==='bros160-2015'),CORES=mod.cores;
const tela=$('#tela'),palco=$('#palco');
const render=op.render||new T.WebGLRenderer({canvas:tela,antialias:true,alpha:true});let sombra=true;
if(!op.render)render.setPixelRatio(Math.min(devicePixelRatio||1,2));render.toneMapping=T.NeutralToneMapping;render.toneMappingExposure=1;render.shadowMap.enabled=true;/* Não use PCFSoftShadowMap: a biblioteca troca por este no primeiro desenho da sombra, e o material criado antes da troca some da tela */render.shadowMap.type=T.PCFShadowMap;render.shadowMap.autoUpdate=false;
const cena=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.05,60);
/* Estúdio fotográfico: teto de luz, painéis compridos dos lados e faixas escuras, que é o que desenha o brilho da pintura */
const fazLuz=()=>{const c=new T.Scene(),q=(l,a,x,y,z,f,cor='#ffffff')=>{const m=new T.Mesh(new T.PlaneGeometry(l,a),new T.MeshBasicMaterial({color:new T.Color(cor).multiplyScalar(f),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);c.add(m)};
  c.add(new T.Mesh(new T.SphereGeometry(24,32,16),new T.MeshBasicMaterial({color:new T.Color(.40,.40,.40),side:T.BackSide})));
  q(11,3.4,0,8,0,9);q(13,1.1,0,5.2,8.5,9);q(13,1.1,0,5.2,-8.5,9);q(3,7,10,3,3.5,4.5,'#fff8ee');q(3,7,10,3,-3.5,3,'#f1f6ff');q(3,6,-10,3,3,3.4,'#f1f6ff');q(3,6,-10,3,-3,3.4);
  q(22,1.6,0,1.2,11,.05);q(22,1.6,0,1.2,-11,.05);q(3.4,12,11,1,0,.06);
  const p=new T.Mesh(new T.PlaneGeometry(60,60),new T.MeshBasicMaterial({color:new T.Color(.40,.40,.40),side:T.DoubleSide}));p.rotation.x=-Math.PI/2;p.position.y=-3;c.add(p);
  return new T.PMREMGenerator(render).fromScene(c,.008,.1,60,{size:512}).texture};
cena.environment=op.luz||fazLuz();
/* O celular descarta o 3D para poupar memória, por exemplo ao trocar de aplicativo. Na volta, a biblioteca reenvia as peças; a luz e a sombra, que foram calculadas na placa, são refeitas aqui */
render.domElement.addEventListener('webglcontextrestored',()=>{if(!op.luz)cena.environment=fazLuz();sombra=pede=true});
cena.environmentIntensity=.95;
const sol=new T.DirectionalLight('#fffaf2',1.35);sol.position.set(1.7,4.2,2.6);sol.castShadow=true;sol.shadow.mapSize.set(2048,2048);Object.assign(sol.shadow.camera,{left:-1.3,right:1.3,top:1.3,bottom:-1.3,near:.5,far:9});sol.shadow.bias=-.0003;sol.shadow.normalBias=.004;sol.shadow.radius=6;cena.add(sol,sol.target);

/* ---------- Dados: um bloco só, comprimido, com cada valor guardado como diferença para o anterior ---------- */
let bruto;
function abreBloco(txt){const s=atob(txt),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return T.inflateSync(b)}
function le(onde,q,n,Tipo){const L=Tipo.BYTES_PER_ELEMENT,tot=q*n,u=new Uint8Array(tot*L);for(let k=0;k<L;k++)for(let i=0;i<tot;i++)u[i*L+k]=bruto[onde+k*tot+i];const d=new Tipo(u.buffer),o=new Tipo(tot);for(let k=0;k<n;k++){let a=0;for(let i=0;i<q;i++){a+=d[k*q+i];o[i*n+k]=a;a=o[i*n+k]}}return o}
/* Sombra da moto no chão, já calculada */
let chao=null;
function poeChao(c){const s=le(c.d,c.w*c.h,1,Uint8Array),d=new Uint8Array(s.length*4);for(let i=0;i<s.length;i++)d[i*4+3]=s[i];
  if(chao){chao.material.map.dispose();chao.material.dispose();chao.geometry.dispose();cena.remove(chao)}
  const t=new T.DataTexture(d,c.w,c.h);t.magFilter=t.minFilter=T.LinearFilter;t.needsUpdate=true;chao=new T.Mesh(new T.PlaneGeometry((c.x1-c.x0)/1000,(c.z1-c.z0)/1000),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));
  const uv=chao.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setY(i,1-uv.getY(i));chao.rotation.x=-Math.PI/2;chao.position.set((c.x0+c.x1)/2000-.678,-.001,(c.z0+c.z1)/2000);chao.renderOrder=-1;cena.add(chao)}

/* ---------- Materiais ---------- */
const P=(cor,aspereza,o={},s)=>veste(new T.MeshPhysicalMaterial({color:cor,roughness:aspereza,metalness:0,side:T.DoubleSide,...o}),s);
/* Acabamento calculado no desenho: sombra de contato (atributo luz), grão do plástico, trama e risco do metal. s = {grao, trama, escova, avesso} */
const RUIDO=`varying float vLuz;uniform float solta;varying vec3 vPe;varying vec3 vNe;uniform mat3 normalMatrix;
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float rui(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float relevo(vec3 p){vec3 n=abs(normalize(vNe));vec2 q=n.z>.6?p.xy:n.y>.55?p.xz:p.zy;
#if TRAMA==1
 vec2 k=vec2(q.x+q.y,q.x-q.y)*1.15;return .5+.5*sin(k.x)*sin(k.y);
#elif TRAMA==2
 float a=(q.x*.62+q.y*.78)*1.9;return .5+.5*sin(a)+.25*sin((q.x*.78-q.y*.62)*1.9);
#else
 return rui(p*1.7)*.65+rui(p*.7)*.5;
#endif
}`;
/* 0 com a moto montada; perto de 1 quando a peça aparece solta, longe das vizinhas que faziam sombra nela */
const SOLTA={value:0},DENTRO={value:new T.Color()};
function veste(m,s={}){m.userData.s=s;m.defines={...m.defines,TRAMA:s.trama||0};m.customProgramCacheKey=()=>JSON.stringify(s);
  m.onBeforeCompile=c=>{c.uniforms.solta=SOLTA;c.uniforms.dentro=DENTRO;c.vertexShader=c.vertexShader.replace('#include <common>','#include <common>\nattribute float luz;varying float vLuz;varying vec3 vPe;varying vec3 vNe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvPe=position*1000.;vNe=normal;vLuz=luz;');
    let f=c.fragmentShader.replace('#include <common>','#include <common>\n'+RUIDO);
    /* por dentro a peça não tem pintura nem adesivo; avesso 2 é plástico tingido, da cor da peça dos dois lados */
    if(s.avesso===2)f=f.replace('#include <common>','#include <common>\nuniform vec3 dentro;').replace('#include <map_fragment>','#include <map_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb=dentro;');
    else if(s.avesso)f=f.replace('#include <map_fragment>','#include <map_fragment>\nif(!gl_FrontFacing)diffuseColor.rgb=vec3(.02);');
    if(s.grao||s.trama||s.escova)f=f.replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      float px=length(fwidth(vPe));float mancha=rui(vPe*.05)*.6+rui(vPe*.35)*.4;roughnessFactor=clamp(roughnessFactor*(${s.trama?'.97+.06':'.88+.24'}*mancha)+${(+(s.escova||0)).toFixed(3)}*(rui(vPe*vec3(2.,2.,2.))-.5)*(1.-smoothstep(.2,1.2,px)),.05,1.);`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      {float g=${(+(s.grao||0)).toFixed(3)}*(1.-smoothstep(${s.trama?'.5,1.5':'.25,1.1'},px));if(g>0.){const float e=.25;float r0=relevo(vPe);vec3 dn=(vec3(relevo(vPe+vec3(e,0,0)),relevo(vPe+vec3(0,e,0)),relevo(vPe+vec3(0,0,e)))-r0)/e*g;vec3 nv=normalize(vNe);dn-=nv*dot(nv,dn);normal=normalize(normal-normalMatrix*dn*faceDirection);}}`);
    /* o adesivo preto puro (#000) reflete menos que o verniz, senão fica cinza; pintura sob o teto de luz: segura a luz difusa perto de 1 para a cor não lavar (laranja virava salmão, vermelho virava rosa) */
    const segura=s.avesso?`{vec3 cor=max(diffuseColor.rgb,vec3(.004)),lu=(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)/cor;float l=max(lu.r,max(lu.g,lu.b)),k=pow(1.+pow(l/.92,5.),-.2);reflectedLight.indirectDiffuse*=k;reflectedLight.directDiffuse*=k;}`:'';
    c.fragmentShader=f.replace('#include <aomap_fragment>',`float lz=mix(vLuz,1.,solta),som=lz*(1.6-.6*lz);reflectedLight.indirectDiffuse*=som;reflectedLight.indirectSpecular*=mix(lz,1.,.12);reflectedLight.directDiffuse*=mix(som,1.,.45);reflectedLight.directSpecular*=mix(som,1.,.3);
      ${segura}
      #ifdef USE_CLEARCOAT
      clearcoatSpecularIndirect*=mix(som,1.,.12);${s.avesso?'if(!gl_FrontFacing){clearcoatSpecularIndirect*=.08;clearcoatSpecularDirect*=.08;}if(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))<.0008)clearcoatSpecularIndirect*=.25;{vec3 cor=max(diffuseColor.rgb,vec3(.004));clearcoatSpecularIndirect*=mix(vec3(1.),mix(vec3(1.),cor/max(cor.r,max(cor.g,cor.b)),.65)*.5,smoothstep(.55,.95,abs(inverseTransformDirection(normal,viewMatrix).y)));}':''}
      #endif
      `)};return m}
const copia=m=>veste(m.clone(),m.userData.s);
const tinta=()=>P('#c30b17',.42,{clearcoat:1,clearcoatRoughness:.03,specularIntensity:.25},{avesso:1});
const M={pintura:tinta(),pintura2:tinta(),bico:tinta(),rabeta:tinta(),tanque:tinta(),
  lateral:P('#3a3c3e',.5,{clearcoat:.2,clearcoatRoughness:.45},{grao:.05}),alca:P('#323334',.5,{clearcoat:.15,clearcoatRoughness:.45},{grao:.05}),escudo:P('#a9acaf',.36,{clearcoat:.7,clearcoatRoughness:.12},{grao:.02}),fosco:P('#1f2123',.58,{},{grao:.1}),textura:P('#363839',.52,{},{grao:.16,trama:2}),plastico:P('#1c1e20',.46,{},{grao:.05}),
  rabeta_fosca:P('#2b2d30',.72,{},{grao:.1}),cobre:P('#9a5530',.42,{metalness:.8}),preto_fosco:P('#1a1b1d',.56,{},{grao:.09}),banco:P('#151617',.66,{sheen:.25,sheenRoughness:.5,sheenColor:'#8a8d90'},{grao:.15,trama:1}),banco_grao:P('#151617',.6,{sheen:.25,sheenRoughness:.5,sheenColor:'#8a8d90'},{grao:.2}),borracha:P('#141516',.7,{},{grao:.05}),espuma:P('#c8b98c',.92,{},{grao:.16}),pneu:P('#28292a',.8,{},{grao:.1}),preto:P('#191b1c',.44,{},{grao:.05}),acrilico:P('#17191b',.3,{clearcoat:.6,clearcoatRoughness:.12}),fio_luz:P('#6b6f74',.4),fume:P('#050607',.32,{clearcoat:.16,clearcoatRoughness:.06,specularIntensity:.2}),preto_brilho:P('#0d0e0f',.24,{clearcoat:.8,clearcoatRoughness:.08}),
  metal:P('#c3c6c9',.22,{metalness:1}),inox:P('#cfd3d6',.22,{metalness:1}),disco:P('#c4c4c2',.3,{metalness:1},{escova:.25}),polido:P('#dcdfe1',.17,{metalness:1},{escova:.08}),aco_escovado:P('#c9cbcc',.36,{metalness:1},{escova:.2}),aco_escuro:P('#6d6a66',.42,{metalness:.9}),aluminio_cubo:P('#b4b7b9',.4,{metalness:.8},{grao:.04}),zinco:P('#c9c6b8',.28,{metalness:1}),bateria:P('#3b3e42',.5,{},{grao:.05}),vermelho:P('#b3181c',.5,{},{grao:.04}),fita:P('#050506',.35),fusivel:P('#3f7fc4',.3,{clearcoat:.5}),fusivel2:P('#c8362c',.3,{clearcoat:.5}),
  fundido:P('#b9bbbc',.47,{metalness:.9},{grao:.12}),fundido_liso:P('#c2c5c7',.38,{metalness:.9},{grao:.03}),mesa:P('#2a2c2e',.42,{metalness:.3},{grao:.05}),mesa160:P('#34363a',.42,{metalness:.55},{grao:.02}),chassi160:P('#4b4e52',.3,{metalness:.35,clearcoat:.8,clearcoatRoughness:.08}),balanca:P('#b9bcbe',.4,{metalness:.9},{grao:.03}),
  cromado:P('#e6e9eb',.05,{metalness:1}),cromo:P('#eef1f3',.1,{metalness:1}),espelho:P('#9fb0ba',.02,{metalness:1}),visor:P('#ffffff',.08,{clearcoat:1}),visor_ponteiro:P('#ffffff',.08,{clearcoat:1}),visor_160:P('#ffffff',.08,{clearcoat:1}),prata:P('#c6c9cb',.33,{metalness:.85},{grao:.02}),pastilha:P('#4a4038',.9,{},{grao:.15}),camara:P('#26282a',.62,{},{grao:.02}),grafite:P('#55585b',.6,{metalness:.4}),mola_aco:P('#a9adb0',.3,{metalness:1}),lente_ambar:P('#f07a14',.12,{transparent:true,opacity:.82,clearcoat:1,clearcoatRoughness:.03,emissive:'#5a2200',emissiveIntensity:.35}),furo:P('#050505',.9),tecla_amarela:P('#c8a51c',.4,{clearcoat:.3}),leitoso:P('#e9e6d8',.35,{clearcoat:.3}),
  vidro:P('#ffffff',.02,{transparent:true,opacity:.16,clearcoat:1,clearcoatRoughness:.01,depthWrite:false}),cristal:P('#f4f8fa',.04,{transparent:true,opacity:.3,clearcoat:1,clearcoatRoughness:.02,depthWrite:false}),ambar:P('#f08a1a',.22,{clearcoat:1,emissive:'#7a3300',emissiveIntensity:.5}),lampada:P('#f6f7f2',.12,{emissive:'#fff6df',emissiveIntensity:.5}),
  botao:P('#4a4d4f',.5),
  /* da CG: canela de alumínio, tampas escuras do motor, protetor de alumínio do escapamento e tinta das rodas (muda com a cor da moto) */
  friso_vidro:P('#e3eaee',.18,{transparent:true,opacity:.5,clearcoat:1,depthWrite:false}),canela:P('#a9adb0',.36,{metalness:.85},{grao:.03}),faixa_biz25_diant:P('#ffffff',.8,{}),faixa_biz25_tras:P('#ffffff',.8,{}),faixa_biz_diant:P('#ffffff',.8,{}),faixa_biz_tras:P('#ffffff',.8,{}),mola_preta:P('#141516',.28,{clearcoat:.7}),motor_escuro:P('#2b2d2f',.46,{metalness:.45},{grao:.05}),textura_cg:P('#26282a',.52,{},{grao:.1}),textura_cg2:P('#3d3f42',.42,{clearcoat:.35,clearcoatRoughness:.38},{grao:.05}),refletor_pisca:P('#ffffff',.12,{metalness:.65,emissive:'#a9b1b6',emissiveIntensity:.28}),refletor_pisca_biz11:P('#c9ced2',.2,{metalness:.8,emissive:'#8b9398',emissiveIntensity:.12}),bulbo:P('#d85c08',.12,{clearcoat:1,emissive:'#6a2000',emissiveIntensity:.5}),escudo_cg:P('#c6c9cb',.3,{metalness:.9}),canela_pop:P('#b4b8bb',.36,{metalness:.85},{grao:.03}),escudo_pop:P('#d3d6d8',.24,{metalness:.95}),escape_pop:P('#17181a',.5,{},{grao:.05}),roda:P('#0d0e0f',.24,{clearcoat:.8,clearcoatRoughness:.08}),faixa_cg_diant:P('#1f2021',.72),faixa_cg_tras:P('#1f2021',.72),faixa_start_tras:P('#1f2021',.72),botao_vermelho:P('#d01820',.4),faixa_diant:P('#1f2021',.72),faixa_tras:P('#1f2021',.72),
  fundo_ambar:P('#f57c12',.35,{metalness:.25}),rubi_biz:P('#980912',.42,{clearcoat:.12,clearcoatRoughness:.3,specularIntensity:.5,emissive:'#5e0308',emissiveIntensity:.6}),vidro_farol:P('#c3ced6',.03,{transparent:true,opacity:.2,clearcoat:.5,clearcoatRoughness:.02,depthWrite:false}),vidro_biz:P('#ffffff',.03,{transparent:true,opacity:.07,clearcoat:.6,clearcoatRoughness:.02,depthWrite:false}),fundo_rubi:P('#f5222a',.32,{metalness:.2,emissive:'#8a060c',emissiveIntensity:.7}),lente_rubi:P('#c4070f',.03,{transparent:true,opacity:.42,clearcoat:1,clearcoatRoughness:.02}),lanterna_110:P('#e01a14',.3,{specularIntensity:.3,clearcoat:.3,clearcoatRoughness:.02,emissive:'#6a0604',emissiveIntensity:.7}),fundo_lente:P('#c3121b',.22,{clearcoat:1,clearcoatRoughness:.03}),lente_rubi_clara:P('#e0101c',.03,{transparent:true,opacity:.16,clearcoat:1,clearcoatRoughness:.02}),ponteiro_vivo:P('#ff2412',.4,{emissive:'#ff1c08',emissiveIntensity:.55}),lente_vermelha:P('#b00812',.06,{transparent:true,opacity:.72,clearcoat:1,clearcoatRoughness:.02}),plastico_cor:P('#1b1d1f',.62,{},{grao:.09}),carbono:P('#1f2123',.5,{},{grao:.16}),vermelho_escuro:P('#6d0711',.28,{specularIntensity:.25}),aluminio_claro:P('#c3c8cc',.42,{metalness:.55},{grao:.02}),fundo_vermelho:P('#e0202c',.2,{metalness:.5}),mola:P('#2a2c2e',.3,{clearcoat:.6}),placa:P('#e9eaea',.4),placa_moto:P('#bfc2c3',.45),plastico_preto:P('#101214',.42,{},{grao:.05}),plastico_acetinado:P('#343537',.4,{clearcoat:.25,clearcoatRoughness:.4},{grao:.05}),lanterna_acesa:P('#d8101c',.25,{metalness:.2,emissive:'#a8000c',emissiveIntensity:.7}),lanterna_vinho:P('#86101a',.3,{metalness:.2,emissive:'#5a020a',emissiveIntensity:.5}),lente_vinho:P('#7d0712',.05,{transparent:true,opacity:.5,clearcoat:1,clearcoatRoughness:.02}),lente_lanterna:P('#d00a16',.05,{transparent:true,opacity:.42,clearcoat:1,clearcoatRoughness:.02}),tampa_bocal:P('#3d4043',.5,{metalness:.2},{grao:.04})};
const NEUTROS=new Set(['ambar','lampada']);
/* Lateral do pneu com a medida, e o mostrador digital */
function pintaTela(w,h,f,cor=true){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);if(cor)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
for(const [k,med,ic] of [['diant','90/90-19 M/C','52P'],['tras','110/90-17 M/C','60P'],['cg_diant','80/100-18 M/C','47P'],['cg_tras','100/80-18 M/C','59P'],['start_tras','90/90-18 M/C','57P'],['biz_diant','60/100-17 M/C','33L'],['biz_tras','80/100-14 M/C','49L'],['biz25_diant','70/90-17 M/C','38P'],['biz25_tras','80/90-14 M/C','46P']]){const des=(fundo,letra,risco)=>(x,w,h)=>{x.fillStyle=fundo;x.fillRect(0,0,w,h);x.fillStyle=risco;for(const y of [.06,.12,.93])x.fillRect(0,h*y,w,h*.018);x.fillStyle=letra;x.textBaseline='middle';
    for(let i=0;i<2;i++){x.save();x.translate(w*(i*.5+.03),h*.52);x.font=`700 ${h*.5}px Oswald,Arial`;x.fillText(med,0,0);x.font=`600 ${h*.26}px Inter,Arial`;x.fillText(ic+'   FRONT/REAR   TUBE TYPE'.replace('FRONT/REAR',/diant/.test(k)?'FRONT':'REAR'),w*.17,0);x.restore();for(let j=0;j<26;j++)x.fillRect(w*(i*.5+.36+j*.0045),h*.3,w*.0016,h*.42)}};
  M['faixa_'+k].map=pintaTela(4096,96,des('#28292a','#3d3f40','#333536'));M['faixa_'+k].bumpMap=pintaTela(4096,96,des('#000','#fff','#999'),false);M['faixa_'+k].bumpScale=3;M['faixa_'+k].color.set('#ffffff')}
M.visor.map=pintaTela(512,256,(x,w,h)=>{x.fillStyle='#0b0c0d';x.fillRect(0,0,w,h);x.fillStyle='#8e9a92';x.beginPath();x.moveTo(112,52);x.lineTo(400,52);x.lineTo(412,196);x.lineTo(100,196);x.fill();x.fillStyle='#17201b';x.font='700 92px Oswald,Arial';x.textAlign='right';x.textBaseline='alphabetic';x.fillText('0',384,150);x.font='600 20px Inter,Arial';x.fillText('km/h',396,180);x.textAlign='left';x.font='600 34px Oswald,Arial';x.fillText('12:00',186,106);x.fillText('00000',186,166);x.fillRect(180,118,110,3);for(let i=0;i<6;i++)x.fillRect(122,170-i*18,14+i*3,12);
  for(const [u,v,c] of [[62,100,'#1f7a3f'],[62,146,'#7a5a12'],[450,100,'#1d4f9a'],[450,146,'#1f7a3f']]){x.fillStyle=c;x.beginPath();x.arc(u,v,13,0,7);x.fill()}});

/* Painel digital da 160 de 2015 a 2021, com os números de sete traços */
M.visor_160.map=pintaTela(1024,374,(x,w,h)=>{x.fillStyle='#08090a';x.fillRect(0,0,w,h);x.fillStyle='#59605e';x.beginPath();x.roundRect(190,52,644,250,14);x.fill();
  const seg=(t,X,Y,a)=>{const l=a*.5,e=a*.09,S={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};x.fillStyle='#e6ecea';for(const c of t){if(c===':'){x.fillRect(X,Y+a*.28,e,e);x.fillRect(X,Y+a*.64,e,e);X+=e*2.6;continue}
    const r={a:[e,0,l-2*e,e],b:[l-e,e,e,a/2-e*1.5],c:[l-e,a/2+e*.5,e,a/2-e*1.5],d:[e,a-e,l-2*e,e],e:[0,a/2+e*.5,e,a/2-e*1.5],f:[0,e,e,a/2-e*1.5],g:[e,a/2-e/2,l-2*e,e]};for(const k of S[c])x.fillRect(X+r[k][0],Y+r[k][1],r[k][2],r[k][3]);X+=l+a*.14}};
  seg('0',660,82,190);seg('00000',340,84,76);seg('10:10',372,206,76);x.fillRect(326,180,270,4);for(let i=0;i<6;i++)x.fillRect(222,256-i*30,30+i*8,20);
  x.font='600 26px Inter,Arial';x.fillText('km/h',764,272);x.fillText('km',606,160);x.fillText('F',300,100);x.fillText('E',222,296);
  for(const [u,v,c,t] of [[108,120,'#1b1d1e',''],[108,206,'#1b1d1e',''],[124,290,'#25b765','N'],[912,120,'#1b1d1e',''],[912,206,'#1b1d1e','']]){x.fillStyle=c;x.beginPath();x.arc(u,v,30,0,7);x.fill();if(t){x.fillStyle='#fff';x.font='700 38px Inter,Arial';x.textAlign='center';x.fillText(t,u,v+13);x.textAlign='left'}}});
/* Vidro largo da CG 160 de 2025 em diante: trama de carbono, luzes em cima e o visor escuro (Titan e Fan) ou claro (Start) */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg'},digitos=(x,t,X,Y,a,cor)=>{const l=a*.52,e=a*.1;x.fillStyle=cor;for(const c of t){if(c===' '){X+=l;continue}if(c===':'){x.fillRect(X,Y+a*.28,e,e);x.fillRect(X,Y+a*.64,e,e);X+=e*2.6;continue}const r={a:[e,0,l-2*e,e],b:[l-e,e,e,a/2-e*1.5],c:[l-e,a/2+e*.5,e,a/2-e*1.5],d:[e,a-e,l-2*e,e],e:[0,a/2+e*.5,e,a/2-e*1.5],f:[0,e,e,a/2-e*1.5],g:[e,a/2-e/2,l-2*e,e]};for(const k of SEG[c])x.fillRect(X+r[k][0],Y+r[k][1],r[k][2],r[k][3]);X+=l+a*.16}};
const luz=(x,u,v,r,cor,t)=>{x.fillStyle=cor;x.beginPath();x.arc(u,v,r,0,7);x.fill();if(t){x.fillStyle='#fff';x.font=`700 ${r*1.25}px Inter,Arial`;x.textAlign='center';x.fillText(t,u,v+r*.45);x.textAlign='left'}};
const visor25=claro=>pintaTela(1072,444,(x,w,h)=>{/* nas chapas de visor a largura é contada da direita para a esquerda */x.translate(w,0);x.scale(-1,1);const n=claro?'#1b2322':'#d9dcd6',f=claro?'#9fae9f':'#12142c';x.fillStyle='#14171a';x.fillRect(0,0,w,h);x.fillStyle='#22272b';for(let j=0;j<64;j++)for(let i=0;i<90;i++)x.fillRect(i*12+(j%2)*6,j*7,6,2.5);
  x.fillStyle='#0e1012';x.fillRect(208,38,680,82);x.fillStyle=f;x.fillRect(238,140,620,236);x.fillStyle=n;x.fillRect(352,150,3,216);x.fillRect(660,196,3,170);x.fillRect(248,268,98,3);
  digitos(x,'0',545,212,140,n);x.font='600 24px Inter,Arial';x.textBaseline='alphabetic';x.fillText('km/h',592,372);digitos(x,'0',282,300,64,n);x.font='600 17px Inter,Arial';x.fillText('GEAR',270,292);for(let i=0;i<6;i++)x.fillRect(290,250-i*15,22+i*4,9);
  digitos(x,'10:10',700,206,46,n);digitos(x,'00000',690,302,46,n);x.fillText('km',812,366);/* conta-giros em barrinhas */
  for(let i=0;i<9;i++)x.fillRect(376+i*.5,360-i*17,26,10);for(let i=0;i<30;i++)x.fillRect(396+i*14.6,182-Math.min(14,i*3),9,18);x.font='700 20px Oswald,Arial';['4','5','6','7','8','9','10','11'].forEach((s,i)=>{x.fillStyle=i>5?'#d5412a':n;x.fillText(s,404+i*56,162)});
  x.strokeStyle='#d5412a';x.lineWidth=3;x.beginPath();x.moveTo(740,168);x.lineTo(850,168);x.stroke();
  luz(x,300,80,15,'#1d6b3c');luz(x,418,80,15,claro?'#4a3a14':'#7a5a12');luz(x,520,80,15,'#24479a');luz(x,690,80,17,'#25b765','N');luz(x,842,80,15,'#1d6b3c')});
/* Biz de 2025 e 2026: vidro largo com o visor escuro e as luzes em cima; a etiqueta de operação do freio fica logo abaixo */
M.visor_biz25=P('#ffffff',.32,{clearcoat:.15,clearcoatRoughness:.2,specularIntensity:.45});M.visor_biz25.map=pintaTela(1312,456,(x,w,h)=>{const n='#d8d6c0',g='#5f7794';x.fillStyle='#1c242e';x.fillRect(0,0,w,h);x.fillStyle='#0a1328';x.fillRect(262,186,788,236);x.textBaseline='alphabetic';
  digitos(x,'0',672,214,136,n);x.fillStyle=n;x.font='600 30px Inter,Arial';x.fillText('km/h',752,346);digitos(x,'36.2'.replace('.',''),284,212,56,n);x.fillRect(341,262,6,6);x.font='600 24px Inter,Arial';x.fillText('AVG',392,232);x.fillText('km/L',392,262);x.fillText('TOTAL',284,318);digitos(x,'18',440,290,46,n);x.font='600 20px Inter,Arial';x.fillText('km',492,336);
  x.strokeStyle=n;x.lineWidth=5;x.beginPath();x.roundRect(886,208,104,122,22);x.stroke();x.fillRect(888,300,100,30);x.font='800 84px Oswald,Arial';x.textAlign='center';x.fillText('N',938,290);x.fillStyle='#0a1328';x.font='700 24px Inter,Arial';x.fillText('GEAR',938,324);x.textAlign='left';
  x.fillStyle=n;x.font='700 26px Inter,Arial';x.fillText('E',286,404);x.fillText('F',1010,404);x.lineWidth=4;x.beginPath();x.moveTo(316,372);x.lineTo(346,398);x.lineTo(950,398);x.lineTo(996,360);x.stroke();for(const [a,b] of [[346,96],[448,96],[550,96]])x.fillRect(a,374,b,16);
  const seta=(u,s)=>{x.fillStyle=g;x.beginPath();x.moveTo(u+s*26,110);x.lineTo(u,86);x.lineTo(u,100);x.lineTo(u-s*20,100);x.lineTo(u-s*20,120);x.lineTo(u,120);x.lineTo(u,134);x.fill()};seta(226,-1);seta(1086,1);
  x.fillStyle=g;x.beginPath();x.arc(516,110,18,-1.57,1.57);x.fill();x.fillRect(506,92,10,36);x.strokeStyle=g;x.lineWidth=4;for(let i=0;i<4;i++){x.beginPath();x.moveTo(498,96+i*9);x.lineTo(474,100+i*9);x.stroke()}
  x.strokeRect(930,98,38,24);x.fillStyle='#35c49a';x.font='800 46px Oswald,Arial';x.fillText('N',786,128)});
M.visor_freio=P('#ffffff',.35);M.visor_freio.map=pintaTela(868,392,(x,w,h)=>{x.fillStyle='#0b0b0c';x.fillRect(0,0,w,h);x.strokeStyle=x.fillStyle='#f2f2f2';x.lineWidth=7;x.beginPath();x.roundRect(16,16,w-32,h-32,24);x.stroke();x.textAlign='center';x.textBaseline='alphabetic';x.font='600 46px Inter,Arial';x.fillText('OPERAÇÃO DO FREIO',w/2,78);x.fillRect(180,90,508,7);
  x.fillRect(38,112,430,48);x.fillRect(566,112,264,48);x.font='600 34px Inter,Arial';x.fillText('ESQUERDO',160,204);x.fillText('DIREITO',726,204);x.fillStyle='#0b0b0c';x.fillText('DIANTEIRO + TRASEIRO',253,150);x.fillText('DIANTEIRO',698,150);
  x.strokeStyle='#f2f2f2';x.lineWidth=9;x.lineJoin='round';x.beginPath();x.moveTo(170,330);x.lineTo(270,300);x.lineTo(350,256);x.lineTo(434,276);x.lineTo(518,256);x.lineTo(598,300);x.lineTo(698,330);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(190,276);x.lineTo(320,240);x.moveTo(678,276);x.lineTo(548,240);x.moveTo(350,290);x.lineTo(400,320);x.lineTo(468,320);x.lineTo(518,290);x.stroke();
  x.fillStyle='#f2f2f2';for(const u of [110,758]){x.fillRect(u-9,232,18,56);x.beginPath();x.moveTo(u-26,286);x.lineTo(u+26,286);x.lineTo(u,326);x.fill()}});
/* Lanterna e pisca de trás da Biz: por dentro do vidro claro, o vermelho em camadas com a faixa clara em V, os cristais embaixo e as aletas do pisca com a lâmpada laranja atrás */
M.visor_lanterna=P('#ffffff',.5,{specularIntensity:.3});M.visor_lanterna.map=pintaTela(1024,640,(x,w,h)=>{let n=5;const sorte=()=>(n=(n*73+41)%997)/997;x.fillStyle='#8e0d12';x.fillRect(0,0,w,h);
  const V=(a,b,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(0,h*a);x.lineTo(w/2,h*(a+.13));x.lineTo(w,h*a);x.lineTo(w,h*b);x.lineTo(w/2,h*(b+.13));x.lineTo(0,h*b);x.fill()};
  V(-.13,.05,'#c4161c');V(.05,.2,'#c9b3b3');V(.07,.1,'#f3eceb');V(.16,.2,'#8f6a6b');V(.2,.24,'#d8242a');V(.44,.455,'#d5343a');V(.64,.655,'#d5343a');
  const g=x.createRadialGradient(w/2,h*.62,20,w/2,h*.62,w*.34);g.addColorStop(0,'#d2171d');g.addColorStop(1,'rgba(122,8,13,0)');x.fillStyle=g;x.fillRect(0,h*.36,w,h*.64);
  for(let i=0;i<420;i++){const u=sorte()*w,e=Math.abs(u-w/2)/(w/2),v=h*(1-sorte()*(.12+.3*e*e));x.fillStyle=['#e8353a','#f3787b','#6f060a','#b01218'][i%4];x.beginPath();x.moveTo(u,v);x.lineTo(u+16,v+5);x.lineTo(u+7,v+16);x.fill()}
  for(const s of [0,1]){const k=x.createLinearGradient(s?w:0,0,s?w-90:90,0);k.addColorStop(0,'#dfe3e5');k.addColorStop(.5,'rgba(205,170,170,.75)');k.addColorStop(1,'rgba(160,20,26,0)');x.fillStyle=k;x.fillRect(s?w-90:0,0,90,h)}});
/* Lanterna da Biz 2018: faixas vermelhas em degraus, mais viva embaixo, com a borda transparente dos dois lados */
M.visor_lanterna18=P('#ffffff',.3,{specularIntensity:.5});M.visor_lanterna18.map=pintaTela(1024,640,(x,w,h)=>{x.fillStyle='#d3dadd';x.fillRect(0,0,w,h);for(let i=0;i<90;i++){x.fillStyle=i%2?'rgba(255,255,255,.55)':'rgba(120,132,138,.35)';x.fillRect(0,i*h/90,w,3)}
  x.beginPath();x.moveTo(w*.2,0);x.lineTo(w*.8,0);x.lineTo(w*.875,h*.57);x.lineTo(w*.83,h);x.lineTo(w*.17,h);x.lineTo(w*.125,h*.57);x.closePath();x.save();x.clip();
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#a31418');g.addColorStop(.45,'#c5161b');g.addColorStop(.7,'#e9201f');g.addColorStop(1,'#ff3a2c');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let k=0;k<6;k++){const y=h*(.02+k*.115);x.fillStyle='rgba(90,4,8,.42)';x.fillRect(0,y,w,h*.03);x.fillStyle='rgba(255,140,130,.38)';x.fillRect(0,y+h*.03,w,h*.012)}
  let n=5;const s=()=>(n=(n*73+41)%997)/997;for(let i=0;i<520;i++){const u=s()*w,v=h*(.72+.28*s());x.fillStyle=['#fb4a3c','#fd5546','#e8221e','#f63a30'][i%4];x.beginPath();x.moveTo(u,v);x.lineTo(u+15,v+4);x.lineTo(u+6,v+13);x.fill()}
  x.restore();x.strokeStyle='#8e1216';x.lineWidth=5;x.stroke()});
M.visor_pisca=P('#ffffff',.14,{metalness:.35,clearcoat:.6});M.visor_pisca.map=pintaTela(768,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,0);g.addColorStop(0,'#aeb6ba');g.addColorStop(.3,'#eef2f4');g.addColorStop(.65,'#cfd6da');g.addColorStop(1,'#f7fafb');x.fillStyle=g;x.fillRect(0,0,w,h);
  const a=x.createRadialGradient(w*.52,h*.5,8,w*.52,h*.5,120);a.addColorStop(0,'#d9781c');a.addColorStop(.55,'rgba(205,120,40,.75)');a.addColorStop(1,'rgba(220,160,90,0)');x.fillStyle=a;x.fillRect(w*.3,h*.2,w*.45,h*.6);
  for(let i=0;i<8;i++){const y=h*(.04+i*.125);x.fillStyle='#6f7b81';x.fillRect(0,y,w,7);x.fillStyle='#ffffff';x.fillRect(0,y+7,w,16)}
  x.fillStyle='rgba(120,132,138,.55)';for(let i=0;i<46;i++)x.fillRect(i*17,0,3,h*.16);x.fillStyle='#e9eef0';x.beginPath();x.moveTo(0,0);x.lineTo(w*.16,0);x.lineTo(w*.3,h);x.lineTo(0,h);x.fill();x.fillStyle='#8d979c';x.fillRect(w*.02,h*.1,6,h*.8)});
/* Biz de 2018 a 2024: vidro em leque, três luzes redondas em cima, o visor escuro no meio e os dois botões embaixo. (0,0) no meio da base; a unidade é o milímetro */
M.visor_combi=P('#ffffff',.4);M.visor_combi.map=pintaTela(512,80,(x,w,h)=>{x.fillStyle='#101113';x.fillRect(0,0,w,h);x.fillStyle='#f0f1f1';x.textAlign='center';x.textBaseline='middle';x.font='italic 800 62px Oswald,Arial Narrow,Arial';x.fillText('Combi Brake',w/2,h/2+2,w-40);x.textAlign='left';x.textBaseline='alphabetic'});M.fumaca=P('#5d6163',.38,{clearcoat:.15});M.verde_seta=P('#1fae55',.5);M.cinza_seta=P('#a9adaf',.5);M.visor_biz18=P('#ffffff',.3,{clearcoat:.2,clearcoatRoughness:.2,specularIntensity:.5});M.visor_biz18.map=pintaTela(1056,960,(x,w,h)=>{x.fillStyle='#1b2030';x.fillRect(0,0,w,h);const U=a=>(a+66)*8,V=b=>(112-b)*8,n='#d9cdb4',z='#7fb4cf';
  x.strokeStyle='#cfd9e0';x.lineWidth=3;x.beginPath();x.moveTo(U(-63),V(82));x.quadraticCurveTo(U(0),V(96),U(63),V(82));x.stroke();
  for(const [a,b,t,c] of [[-39.5,86,'N','#39b36c'],[0,91,'C','#59708c'],[39.5,86,'','#59708c']]){x.fillStyle='#4e7f9a';x.beginPath();x.ellipse(U(a),V(b-2),116,38,0,0,7);x.fill();x.fillStyle=z;x.beginPath();x.ellipse(U(a),V(b),116,34,0,0,7);x.fill();x.fillStyle='#1b2030';x.beginPath();x.ellipse(U(a),V(b+1),62,24,0,0,7);x.fill();if(t){x.fillStyle=c;x.font='800 44px Oswald,Arial';x.textAlign='center';x.fillText(t,U(a),V(b-1.2))}else{x.strokeStyle=c;x.lineWidth=4;x.beginPath();x.arc(U(a)+4,V(b+1),12,-1.57,1.57);x.closePath();x.stroke();for(let i=0;i<4;i++)x.fillRect(U(a)-24,V(b+1)-13+i*8,20,3)}}
  x.fillStyle='#0d1322';x.beginPath();x.moveTo(U(-51),V(76));x.lineTo(U(51),V(76));x.lineTo(U(51),V(53));x.lineTo(U(36),V(41));x.lineTo(U(-36),V(41));x.lineTo(U(-51),V(53));x.fill();
  digitos(x,'0',U(4),V(73),150,n);digitos(x,'10:23',U(-41),V(71),48,n);digitos(x,'00000',U(31),V(70),44,n);x.fillStyle=n;x.textAlign='left';x.font='italic 600 26px Inter,Arial';x.fillText('km/h',U(18),V(56));x.font='600 18px Inter,Arial';x.fillText('TOTAL',U(24),V(72));
  x.save();x.beginPath();x.rect(U(-60),V(66),960,200);x.clip();x.beginPath();x.ellipse(U(0),V(57),376,92,0,0,7);x.ellipse(U(0),V(59.5),322,78,0,0,7);x.fill('evenodd');x.restore();x.strokeStyle='#0d1322';x.lineWidth=5;for(let i=0;i<9;i++){const u=U(-14+i*3.5);x.beginPath();x.moveTo(u-(i-4)*2,V(50));x.lineTo(u+(i-4)*2,V(44));x.stroke()}
  x.fillStyle=n;x.font='italic 800 30px Inter,Arial';x.textAlign='center';x.fillText('E',U(-26),V(38.5));x.fillText('F',U(26),V(38.5));x.fillStyle=z;x.font='italic 800 44px Oswald,Arial';x.fillText('PGM-FI',U(2),V(25.5));
  x.strokeStyle='#cfd9e0';x.lineWidth=3;x.beginPath();x.moveTo(U(-40),V(12.5));x.lineTo(U(-20),V(12.5));x.lineTo(U(-12),V(23));x.lineTo(U(12),V(23));x.lineTo(U(20),V(12.5));x.lineTo(U(40),V(12.5));x.stroke();for(const s of [-1,1]){x.fillStyle='#c9a184';x.beginPath();x.arc(U(s*25.5),V(15.5),56,0,7);x.fill();x.fillStyle='#e9e4da';x.beginPath();x.arc(U(s*25.5),V(15.5),49,0,7);x.fill()}
  x.fillStyle='#e6ecef';x.font='800 24px Inter,Arial';x.fillText('SEL',U(-25.5),V(2));x.fillText('SET',U(25.5),V(2));x.strokeStyle='#4b5670';x.lineWidth=4;x.strokeRect(U(-4),V(16),62,34);x.textAlign='left'});
M.visor_cg25=P('#ffffff',.08,{clearcoat:1});
/* Mostrador da Bros 160 de 2015 a 2024, com as três janelas, e o da 2025, com a trama de pontos em volta */
M.visor_kre=P('#ffffff',.3,{clearcoat:.25,clearcoatRoughness:.2});M.visor_kre.map=pintaTela(1140,736,(x,w,h)=>{const U=u=>(u-37)*2,V=v=>(v-57)*2;x.fillStyle='#0a0b0c';x.fillRect(0,0,w,h);x.fillStyle='#4a4e50';x.beginPath();x.roundRect(U(170),V(194),616,174,6);x.fill();
  const seg=(t,X,Y,a)=>{const l=a*.5,e=a*.09,S={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};x.fillStyle='#e6ecea';for(const c of t){if(c===':'){x.fillRect(X,Y+a*.28,e,e);x.fillRect(X,Y+a*.64,e,e);X+=e*2.6;continue}
    const r={a:[e,0,l-2*e,e],b:[l-e,e,e,a/2-e*1.5],c:[l-e,a/2+e*.5,e,a/2-e*1.5],d:[e,a-e,l-2*e,e],e:[0,a/2+e*.5,e,a/2-e*1.5],f:[0,e,e,a/2-e*1.5],g:[e,a/2-e/2,l-2*e,e]};for(const k of S[c])x.fillRect(X+r[k][0],Y+r[k][1],r[k][2],r[k][3]);X+=l+a*.14}};
  seg('0',U(408),V(204),130);seg('00000',U(232),V(204),54);seg('10:10',U(240),V(246),52);x.fillStyle='#dfe5e4';x.fillRect(U(218),V(238),300,3);for(let i=0;i<6;i++)x.fillRect(U(184),V(268)-i*22,20+i*5,14);x.font='600 20px Inter,Arial';x.fillText('km/h',U(442),V(270));x.fillText('km',U(334),V(230));x.fillText('F',U(206),V(208));x.fillText('E',U(180),V(280));
  x.textAlign='center';x.textBaseline='middle';for(const [u,v,c,t] of [[88,198,'#26292a','←'],[92,234,'#26292a',''],[95,270,'#25b765','N'],[556,206,'#26292a','→'],[552,268,'#26292a','']]){x.fillStyle=c;x.beginPath();x.arc(U(u),V(v),19,0,7);x.fill();if(t){x.fillStyle=t==='N'?'#fff':'#6b7072';x.font='700 25px Inter,Arial';x.fillText(t,U(u),V(v)+1)}}x.textAlign='left';x.textBaseline='alphabetic'});
M.visor_k1s=P('#ffffff',.3,{clearcoat:.25,clearcoatRoughness:.2});M.visor_k1s.map=pintaTela(1232,546,(x,w,h)=>{const U=z=>(z+88)*7,V=y=>(39-y)*7;x.fillStyle='#23272b';x.fillRect(0,0,w,h);x.fillStyle='#8b949a';for(let j=0;j<78;j++)for(let i=0;i<112;i++)x.fillRect(i*11+(j%2?5.5:0),j*7,4.4,2.6);
  x.fillStyle='#0d0f11';x.beginPath();x.roundRect(U(-52),V(31),U(74)-U(-52),88,8);x.fill();x.beginPath();x.roundRect(U(-44),V(15),U(62)-U(-44),V(-32)-V(15),10);x.fill();
  const seg=(t,X,Y,a)=>{const l=a*.5,e=a*.09,S={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg'};x.fillStyle='#d8cfa2';for(const c of t){if(c===':'){x.fillRect(X,Y+a*.28,e,e);x.fillRect(X,Y+a*.64,e,e);X+=e*2.6;continue}
    const r={a:[e,0,l-2*e,e],b:[l-e,e,e,a/2-e*1.5],c:[l-e,a/2+e*.5,e,a/2-e*1.5],d:[e,a-e,l-2*e,e],e:[0,a/2+e*.5,e,a/2-e*1.5],f:[0,e,e,a/2-e*1.5],g:[e,a/2-e/2,l-2*e,e]};for(const k of S[c])x.fillRect(X+r[k][0],Y+r[k][1],r[k][2],r[k][3]);X+=l+a*.14}};
  seg('0',U(8),V(6),180);seg('000',U(38),V(6),58);seg('00000',U(36),V(-16),52);seg('0',U(-40),V(-13),88);x.fillStyle='#d8cfa2';for(let i=0;i<34;i++){const a=i<8?[U(-24),V(-28)-i*17]:[U(-24)+(i-8)*21,V(6)-Math.min(24,(i-8)*8)];x.fillStyle=i>29?'#c0392b':'#d8cfa2';i<8?x.fillRect(a[0],a[1],22,10):x.fillRect(a[0],a[1],12,20)}
  x.fillStyle='#d8cfa2';for(let i=0;i<5;i++)x.fillRect(U(-38),V(-6)-i*15,24+i*5,9);x.font='600 20px Inter,Arial';x.fillText('km/h',U(20),V(-26));x.fillText('GEAR',U(-41),V(-10));x.fillText('AVG',U(38),V(9));x.fillText('TOTAL',U(36),V(-12));x.fillText('F',U(-36),V(9));
  x.textAlign='center';x.textBaseline='middle';x.font='700 44px Inter,Arial';for(const [z,t,c] of [[-44,'←','#26b36a'],[12,'N','#26b36a'],[66,'→','#5b6468']]){x.fillStyle=c;x.fillText(t,U(z),V(24.5))}x.strokeStyle='#5b6468';x.lineWidth=4;x.beginPath();x.arc(U(-14),V(24.5),13,-1.6,1.6);x.closePath();x.stroke();x.strokeRect(U(36),V(27),34,24);x.textAlign='left';x.textBaseline='alphabetic'});
/* Painel da CG 160 até 2024: conta-giros em arco por cima, velocidade grande e luzes redondas. O visor é escuro na Titan de 2018 em diante e claro nas outras */
const visorCG=claro=>pintaTela(1056,496,(x,w,h)=>{const fundo=claro?'#bdbd9f':'#15181c',num=claro?'#1f221b':'#c9d3d6',num2=claro?'#2c3026':'#aab4b8';/* a chapa do visor tem a largura contada da direita para a esquerda */x.translate(w,0);x.scale(-1,1);x.fillStyle='#0a0b0d';x.fillRect(0,0,w,h);x.fillStyle=fundo;x.beginPath();x.moveTo(170,470);x.quadraticCurveTo(260,250,420,232);x.lineTo(960,232);x.lineTo(960,470);x.fill();
  const seg=(t,X,Y,a,cor)=>{const l=a*.52,e=a*.1,S={0:'abcdef',2:'abged',7:'abc',1:'bc',8:'abcdefg'};x.fillStyle=cor;for(const c of t){if(c===':'){x.fillRect(X,Y+a*.28,e,e);x.fillRect(X,Y+a*.64,e,e);X+=e*2.6;continue}const r={a:[e,0,l-2*e,e],b:[l-e,e,e,a/2-e*1.5],c:[l-e,a/2+e*.5,e,a/2-e*1.5],d:[e,a-e,l-2*e,e],e:[0,a/2+e*.5,e,a/2-e*1.5],f:[0,e,e,a/2-e*1.5],g:[e,a/2-e/2,l-2*e,e]};for(const k of S[c])x.fillRect(X+r[k][0],Y+r[k][1],r[k][2],r[k][3]);X+=l+a*.16}};
  seg('0',690,262,170,num);seg('2:07',330,270,64,num2);seg('18',330,382,64,num2);x.fillStyle=num;x.font='600 26px Inter,Arial';x.fillText('km/h',800,430);x.fillText('km',420,440);for(let i=0;i<7;i++)x.fillRect(886,430-i*24,30+i*3,16);
  x.strokeStyle='#eef1f2';x.lineWidth=7;x.beginPath();x.moveTo(150,470);x.quadraticCurveTo(240,232,410,212);x.lineTo(760,212);x.stroke();x.strokeStyle='#d5412a';x.beginPath();x.moveTo(766,212);x.lineTo(968,212);x.stroke();x.textAlign='center';x.font='italic 700 40px Oswald,Arial';
  [[118,452],[136,372],[176,300],[236,240],[310,198],[392,180],[474,180],[554,180],[634,180],[716,180],[820,180],[916,180]].forEach(([X,Y],i)=>{x.fillStyle=i>9?'#d5412a':'#eef1f2';x.fillText(i,X,Y)});x.font='600 22px Inter,Arial';x.fillStyle=num;x.fillText('x1000r/min',150,170);
  for(const [u,v,c,t] of [[230,92,'#23262a',''],[410,74,'#23262a',''],[600,66,'#23262a',''],[800,66,'#25b765','N']]){x.fillStyle=c;x.beginPath();x.arc(u,v,34,0,7);x.fill();if(t){x.fillStyle='#fff';x.font='700 42px Inter,Arial';x.fillText(t,u,v+15)}}});
M.visor_cg=P('#ffffff',.08,{clearcoat:1});
const VISOR={};const trocaVisor=claro=>{const k=claro?1:0;VISOR[k]??=[visorCG(k),visor25(k)];M.visor_cg.map=VISOR[k][0];M.visor_cg25.map=VISOR[k][1]};
/* Start de 2016 a 2024 e Fan de 2016 e 2017: visor estreito sem conta-giros e as luzes numa janela em cima */
M.visor_cg_start=P('#ffffff',.08,{clearcoat:1});M.visor_cg_start.map=pintaTela(1056,336,(x,w,h)=>{x.translate(w,0);x.scale(-1,1);x.fillStyle='#17181a';x.fillRect(0,0,w,h);x.fillStyle='#c3b98f';x.fillRect(60,28,936,284);const n='#1d1a14';digitos(x,'0',720,90,190,n);digitos(x,'1207',250,84,72,n);x.fillStyle=n;x.font='600 34px Inter,Arial';x.textBaseline='alphabetic';x.fillText('km',430,156);x.fillText('km/h',838,280);x.fillRect(80,176,420,4);x.fillRect(500,60,4,120);
  x.strokeStyle=n;x.lineWidth=4;x.strokeRect(930,92,48,180);for(let i=0;i<3;i++)x.fillRect(936,246-i*24,36,18);x.font='600 26px Inter,Arial';x.fillText('F',900,110);x.fillText('E',900,272)});
M.luzes_cg=P('#ffffff',.1,{clearcoat:1});M.luzes_cg.map=pintaTela(928,136,(x,w,h)=>{x.translate(w,0);x.scale(-1,1);x.fillStyle='#0b0c0e';x.fillRect(0,0,w,h);luz(x,190,72,34,'#2450b8');luz(x,372,72,34,'#1c8a4c');luz(x,556,72,34,'#23262a');luz(x,738,72,34,'#25b765','N')});
/* Espelho do farol da CG, visto de frente: facetas compridas em pé, o aro redondo e os raios dos dois cantos */
M.visor_refletor=P('#ffffff',.08,{metalness:.7,clearcoat:.6,emissive:'#aab4bb',emissiveIntensity:.08});M.visor_refletor.map=pintaTela(1100,950,(x,w,h)=>{const X=z=>(z+110)*5,Y=y=>(950-(y-760)*5),tons=['#ffffff','#2a3035','#d3dce1','#454e55','#97a2aa','#f6f9fb','#1b1f22','#bcc6cd','#eef3f6','#616b73'];let n=7;const tom=()=>{n=(n*7+3)%101;return tons[n%tons.length]};
  x.fillStyle='#cfd7dc';x.fillRect(0,0,w,h);const face=(l,a,b,p,q)=>{const g=x.createLinearGradient(...p,...q);g.addColorStop(0,a);g.addColorStop(.55,b);g.addColorStop(1,a);x.fillStyle=g;x.beginPath();l.forEach((k,i)=>x[i?'lineTo':'moveTo'](...k));x.closePath();x.fill()};
  /* cantos: leque de triângulos */for(const s of [1,-1])for(let i=0;i<9;i++){const g=k=>{const a=(.02+k*.115)*Math.PI/1.9;return [X(s*(44+190*Math.cos(a))),Y(856+190*Math.sin(a))]},o=[X(s*44),Y(856)];face([o,g(i),g(i+1)],i%2?'#ffffff':'#49535a',i%2?'#a9b4bc':'#cfd8dd',o,g(i))}
  x.save();x.beginPath();x.ellipse(X(0),Y(848),415,420,0,0,7);x.clip();const C=[-104,-76,-56,-37,-18,18,37,56,76,104],R=[940,893,852,806,750];
  for(let i=0;i<9;i++)for(let j=0;j<4;j++){const a=X(C[i]),b=X(C[i+1]),t=Y(R[j]),u=Y(R[j+1]),c=(j%2?1:-1)*(i-4)*3;face([[a,t],[b,t+c],[b,u-c],[a,u]],tom(),tom(),[a,t],[b,u]);x.strokeStyle='rgba(60,68,74,.45)';x.lineWidth=1.6;x.beginPath();x.moveTo(b,t);x.lineTo(b,u);if(j)x.moveTo(a,t),x.lineTo(b,t+c);x.stroke()}
  x.restore();x.lineWidth=2;x.strokeStyle='rgba(120,130,138,.55)';x.beginPath();x.ellipse(X(0),Y(848),415,420,0,0,7);x.stroke();
  const g=x.createRadialGradient(X(0),Y(848),14,X(0),Y(848),96);g.addColorStop(0,'#1a1d1f');g.addColorStop(.55,'#4a5258');g.addColorStop(1,'rgba(120,130,138,0)');x.fillStyle=g;x.beginPath();x.arc(X(0),Y(848),96,0,7);x.fill()});
/* Espelho do farol da Fan e da Start 160: gomos altos em pé, levemente arqueados, em quatro fileiras; cada gomo é um espelho curvo, claro no meio e escuro na quina. Nos cantos de cima, cunhas lisas com raios */
M.visor_refletor_fan=P('#ffffff',.1,{metalness:.5,clearcoat:.6,emissive:'#b4bec5',emissiveIntensity:.1});M.visor_refletor_fan.map=pintaTela(1100,950,(x,w,h)=>{const im=x.createImageData(w,h),d=im.data,C=[-1,-.83,-.68,-.54,-.41,-.28,-.14,.14,.28,.41,.54,.68,.83,1],su=(a,b,t)=>{t=Math.max(0,Math.min(1,(t-a)/(b-a)));return t*t*(3-2*t)},fr=t=>t-Math.floor(t);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const z=i/5-110,y=950-j/5,v=y-848,r=Math.hypot(z/84,v/83);let L;
    if(r<1){const u=z/(84*Math.sqrt(1-.32*(v/92)**2)),arco=1-(z/84)**2,fil=[44-10*(1-arco),4+7*(1-arco),-44+12*(1-arco)],f=v>fil[0]?0:v>fil[1]?1:v>fil[2]?2:3;let k=0;while(k<12&&u>C[k+1])k++;const s=(u-C[k])/(C[k+1]-C[k]),a=fr(Math.sin((k+1)*12.99+f*37.7)*43.7),b=fr(Math.sin((k+3)*7.7+f*11.3)*91.3),c=.3+.4*a+.12*Math.sin(v*.05+k),br=Math.exp(-(((s-c)/(.17+.13*b))**2)),br2=Math.exp(-(((s-c-.42)/.07)**2));
      const topo=f?fil[f-1]:96,pe=f<3?fil[f]:-92,q=(v-pe)/(topo-pe);L=.44+.16*a+.5*br*(.55+.45*Math.sin(q*3.1))+.25*br2-.1*(1-su(0,.12,q))-.06*su(.85,1,q);L-=.3*(1-su(0,.07,Math.min(s,1-s)))+.1*(1-su(0,1,Math.min(Math.abs(v-fil[0]),Math.abs(v-fil[1]),Math.abs(v-fil[2]))));
      const l=Math.hypot(z,v);L*=1-.3*Math.exp(-(((z)/15)**2))*su(-4,-60,v);if(l<34)L=L*su(15,34,l)+(1-su(15,34,l))*(l<15?.12:.8);L+=.18*su(.93,.985,r)-.45*su(.985,1,r)}
    else{const ang=Math.atan2(v-8,Math.abs(z)-40),g=fr(ang*5.2),e=Math.hypot(Math.abs(z)-40,v-8);L=.8+.17*Math.sin(g*3.14)-.26*(1-su(0,.12,Math.min(g,1-g)))-.2*(1-su(1,1.05,r))+.05*Math.sin(e*.12);if(v<0)L=.72+.14*Math.sin(z*.4)}
    L=r<1?(L-.5)*1.9+.42:(L-.6)*1.3+.6;L=Math.max(.06,Math.min(1,L));const o=(j*w+i)*4;d[o]=L*250;d[o+1]=L*253;d[o+2]=L*255+3;d[o+3]=255}
  x.putImageData(im,0,0)});
/* Espelho do farol das Bros, visto de frente: facetas em grade reta, dois espelhos lisos ao lado da lâmpada, um triângulo com raios em cada canto de cima e as estrias da base */
M.visor_farol=P('#ffffff',.1,{metalness:.55,clearcoat:.6,emissive:'#aab4bb',emissiveIntensity:.08});M.visor_farol.map=pintaTela(1100,950,(x,w,h)=>{const X=z=>(z+110)*5,Y=y=>950-y*5,tons=['#eef3f6','#5d676e','#cfd8de','#23282c','#a9b4bc','#e3eaee','#3b4348','#b9c4cc','#f4f8fa','#7b868e'];const mix2=(a,b,t)=>a+(b-a)*t;let n=11;const tom=()=>{n=(n*7+3)%101;return tons[n%tons.length]};
  const pinta=(l,cor)=>{x.fillStyle=cor;x.beginPath();l.forEach((k,i)=>x[i?'lineTo':'moveTo'](X(k[0]),Y(k[1])));x.closePath();x.fill()},risca=(l,cor,e)=>{x.strokeStyle=cor;x.lineWidth=e;x.beginPath();l.forEach((k,i)=>x[i?'lineTo':'moveTo'](X(k[0]),Y(k[1])));x.stroke()},faixa=(l,a,b)=>{const g=x.createLinearGradient(X(l[0][0]),Y(l[0][1]),X(l[2][0]),Y(l[2][1]));g.addColorStop(0,a);g.addColorStop(.6,b);g.addColorStop(1,a);pinta(l,g)};
  x.fillStyle='#cfd7dc';x.fillRect(0,0,w,h);const C=[-110,-72,-57,-42,-27,-12,12,27,42,57,72,110],R=[190,135,104,72,38,0];
  for(let i=0;i<11;i++)for(let j=0;j<5;j++){faixa([[C[i],R[j]],[C[i+1],R[j]],[C[i+1],R[j+1]],[C[i],R[j+1]]],tom(),tom())}
  for(const c of C)risca([[c,0],[c,190]],'#f7fafb',3);for(const r of R)risca([[-110,r-3],[0,r],[110,r-3]],'#f7fafb',3);
  /* espelhos lisos */for(const s of [1,-1]){const g=x.createLinearGradient(X(s*20),0,X(s*66),0);g.addColorStop(0,'#eef3f6');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#cdd6dc');x.fillStyle=g;x.beginPath();x.moveTo(X(s*18),Y(124));x.quadraticCurveTo(X(s*50),Y(132),X(s*62),Y(112));x.quadraticCurveTo(X(s*60),Y(74),X(s*34),Y(54));x.lineTo(X(s*20),Y(60));x.closePath();x.fill()}
  /* cantos: triângulo com raios, separado por um arco */for(const s of [1,-1]){const o=[s*106,174],p=k=>[s*mix2(48,82,k),mix2(166,96,k)+Math.sin(k*Math.PI)*9];for(let i=0;i<10;i++)faixa([o,p(i/10),p((i+1)/10)],i%2?'#f3f7f9':'#747f87',i%2?'#c3cdd4':'#e9eff3');risca(Array.from({length:13},(_,i)=>p(i/12)),'#ffffff',9);risca(Array.from({length:13},(_,i)=>{const q=p(i/12);return [q[0]-s*3.4,q[1]-1]}),'#4e585f',3)}
  /* base estriada */const g=x.createLinearGradient(0,Y(27),0,Y(0));g.addColorStop(0,'#aeb8bf');g.addColorStop(1,'#e6ecef');x.fillStyle=g;x.fillRect(0,Y(26),w,h);for(let z=-110;z<110;z+=1.7)risca([[z,0],[z,26]],'rgba(70,80,88,.55)',2.4);risca([[-70,31],[0,26],[70,31]],'#ffffff',6);
  const q=x.createRadialGradient(X(0),Y(92),30,X(0),Y(92),118);q.addColorStop(0,'#121415');q.addColorStop(.7,'#33393d');q.addColorStop(1,'rgba(120,130,138,0)');x.fillStyle=q;x.beginPath();x.arc(X(0),Y(92),118,0,7);x.fill()});
/* Espelho do farol da Pop 110i: bacia redonda com nervuras finas em pé, cantos claros com raios leves e a barra riscada embaixo */
/* plástico fosco cinza escuro das tampas e do para-lama de trás da Pop 110i */
M.plastico_tras=P('#3a3c3e',.62,{},{grao:.08});
M.visor_farol110=P('#ffffff',.2,{metalness:.74,clearcoat:.3,emissive:'#aab4bb',emissiveIntensity:.02});M.visor_farol110.map=pintaTela(1100,950,(x,w,h)=>{const X=z=>(z+110)*5,Y=y=>950-y*5,risca=(a,b,cor,e)=>{x.strokeStyle=cor;x.lineWidth=e;x.beginPath();x.moveTo(X(a[0]),Y(a[1]));x.lineTo(X(b[0]),Y(b[1]));x.stroke()},bacia=()=>{x.beginPath();x.ellipse(X(0),Y(84),78*5,62*5,0,0,7)};
  let g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c3ced6');g.addColorStop(.35,'#eef3f6');g.addColorStop(.7,'#c9d3da');g.addColorStop(1,'#e6ecef');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(const s of [1,-1]){for(let i=0;i<4;i++)risca([s*104,166-i*9],[s*(64-i*2),148-i*13],'rgba(108,120,130,.5)',2.5);x.fillStyle='#5b666e';x.beginPath();x.arc(X(s*86),Y(146),8,0,7);x.fill()}
  x.save();bacia();x.clip();g=x.createLinearGradient(0,Y(146),0,Y(22));g.addColorStop(0,'#525c63');g.addColorStop(.25,'#97a2a9');g.addColorStop(.5,'#5d686f');g.addColorStop(.76,'#a4aeb5');g.addColorStop(1,'#6b767d');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let z=-77,i=0;z<=77;z+=2.2,i++){const f=i%6;risca([z,150],[z,f===2?18:f%2?58:76],f===2?'rgba(38,46,52,.62)':'rgba(62,72,80,.42)',f===2?3.4:1.8);risca([z+.9,150],[z+.9,f===2?18:64],f===4?'rgba(255,255,255,.8)':'rgba(255,255,255,.34)',f===4?3.4:1.6)}
  for(const y of [118,66,44])risca([-80,y],[80,y],'rgba(255,255,255,.35)',2);
  g=x.createRadialGradient(X(0),Y(82),10,X(0),Y(82),125);g.addColorStop(0,'#465057');g.addColorStop(.6,'rgba(92,104,112,.7)');g.addColorStop(1,'rgba(120,130,138,0)');x.fillStyle=g;x.fillRect(0,0,w,h);x.restore();
  bacia();x.lineWidth=2.5;x.strokeStyle='rgba(70,82,90,.75)';x.stroke();
  x.fillStyle='#dfe6ea';x.fillRect(0,Y(29),w,h);for(let z=-110;z<110;z+=1.7)risca([z,0],[z,29],'rgba(80,92,100,.4)',2)});
/* Espelho do farol da Pop 100: facetas em pé de lado a lado, leque estriado em cima, um triângulo com barras em cada canto, dois riscos finos e a barra fosca embaixo */
M.visor_farol100=P('#ffffff',.2,{metalness:.72,clearcoat:.4,emissive:'#aab4bb',emissiveIntensity:.02});M.visor_farol100.map=pintaTela(1100,950,(x,w,h)=>{const X=z=>(z+110)*5,Y=y=>(870-y)*5,pol=(l,cor)=>{x.fillStyle=cor;x.beginPath();l.forEach((k,i)=>x[i?'lineTo':'moveTo'](X(k[0]),Y(k[1])));x.closePath();x.fill()},risca=(l,cor,e)=>{x.strokeStyle=cor;x.lineWidth=e;x.beginPath();l.forEach((k,i)=>x[i?'lineTo':'moveTo'](X(k[0]),Y(k[1])));x.stroke()};
  const C=[-110,-70,-58,-46,-34,-24,-14,-5,5,14,24,34,46,58,70,110],T=[['#4a5359','#c3ccd1','#1f2528'],['#23292d','#7d888f','#eef2f4'],['#e9eef0','#525c62','#171b1e'],['#394247','#aeb8be','#5a646a'],['#1b2023','#6d787f','#dfe5e8']];
  for(let i=0;i<15;i++){const t=T[(i*3+(i>7?2:0))%5],g=x.createLinearGradient(X(C[i]),Y(850),X(C[i+1]),Y(715));g.addColorStop(0,t[0]);g.addColorStop(.3,t[1]);g.addColorStop(.42,t[2]);g.addColorStop(.62,t[1]);g.addColorStop(.8,t[0]);g.addColorStop(1,t[2]);x.fillStyle=g;x.fillRect(X(C[i]),0,X(C[i+1])-X(C[i])+1,h)}
  for(let i=1;i<15;i++){risca([[C[i],870],[C[i],680]],'#f6f9fa',4);risca([[C[i]+.9,870],[C[i]+.9,680]],'rgba(40,48,53,.6)',2)}
  /* leque estriado de cima */x.save();x.beginPath();x.moveTo(X(-46),0);x.lineTo(X(-46),Y(840));x.quadraticCurveTo(X(0),Y(808),X(46),Y(840));x.lineTo(X(46),0);x.closePath();x.clip();x.fillStyle='#e3e9ec';x.fillRect(0,0,w,h);for(let z=-46;z<46;z+=2.1)risca([[z*.9,860],[z,805]],'rgba(66,76,83,.7)',3);x.restore();
  /* canto de cima com barras e estria do lado */
  for(const s of [1,-1]){pol([[s*110,870],[s*46,870],[s*48,838],[s*81,803],[s*110,803]],'#aeb9bf');for(let i=0;i<9;i++)risca([[s*(56+i*6),846-i*5.5],[s*(66+i*6),856-i*4]],i%2?'#f4f7f8':'#59646b',9);risca([[s*46,839],[s*82,801]],'#ffffff',22);risca([[s*44.5,836],[s*80,799]],'rgba(70,80,87,.7)',4);risca([[s*62,820],[s*80,840]],'#ffffff',12);
    pol([[s*110,801],[s*80,801],[s*62,722],[s*110,722]],'#d5dde1');for(let y=722;y<801;y+=2.4)risca([[s*(61+(y-722)*.24),y],[s*100,y+3]],'rgba(66,76,83,.6)',3)}
  for(const y of [779,758])risca([[-90,y+8],[-45,y+2],[0,y],[45,y+2],[90,y+8]],'rgba(255,255,255,.85)',5);
  /* barra fosca de baixo */x.fillStyle='#d9dfe2';x.beginPath();x.moveTo(0,Y(727));x.quadraticCurveTo(X(0),Y(711),w,Y(727));x.lineTo(w,h);x.lineTo(0,h);x.fill();for(let z=-110;z<110;z+=2)risca([[z,727-(1-(z/110)**2)*8],[z,680]],'rgba(120,130,137,.45)',2)});
/* Painel de ponteiro das 150 e 125: velocímetro redondo, marcador de combustível e luzes */
M.visor_ponteiro.map=pintaTela(512,256,(x,w,h)=>{x.fillStyle='#0b0c0d';x.fillRect(0,0,w,h);const g=(cx,cy,r,n,pas,txt)=>{x.fillStyle='#e9ebec';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle='#17191b';x.strokeStyle='#17191b';x.textAlign='center';x.textBaseline='middle';
    for(let i=0;i<=n;i++){const a=(.75+1.5*i/n)*Math.PI,k=i%pas?.9:.84;x.lineWidth=i%pas?1.5:3;x.beginPath();x.moveTo(cx+r*k*Math.cos(a),cy+r*k*Math.sin(a));x.lineTo(cx+r*.97*Math.cos(a),cy+r*.97*Math.sin(a));x.stroke();if(!(i%pas)){x.font=`600 ${r*.17}px Oswald,Arial`;x.fillText(txt(i),cx+r*.68*Math.cos(a),cy+r*.68*Math.sin(a))}}
    x.strokeStyle='#d01820';x.lineWidth=4;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+r*.8*Math.cos(.75*Math.PI),cy+r*.8*Math.sin(.75*Math.PI));x.stroke();x.fillStyle='#17191b';x.beginPath();x.arc(cx,cy,r*.1,0,7);x.fill()};
  g(196,128,104,32,4,i=>i*5);x.font='600 14px Inter,Arial';x.fillText('km/h',196,176);g(376,112,56,8,4,i=>['E','','F'][i/4]);
  for(const [u,v,k] of [[330,200,'#1f7a3f'],[366,206,'#1d4f9a'],[402,200,'#7a5a12']]){x.fillStyle=k;x.beginPath();x.arc(u,v,10,0,7);x.fill()}});

/* Painel da Biz 125 de 2011 a 2017: velocímetro no meio com o visor de cristal líquido embaixo e as luzes nas duas pontas. 5 px por mm, u = z + 112, v = t + 4 */
M.visor_biz11=P('#ffffff',.42,{clearcoat:.12,clearcoatRoughness:.25});M.visor_biz11.map=pintaTela(1120,680,(x,w,h)=>{const X=z=>(z+112)*5,Y=t=>(t+4)*5,cx=X(0),cy=Y(57),R=k=>k*5,arco=(r,a,b,c,l)=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.arc(cx,cy,R(r),a,b);x.stroke()};
  x.fillStyle='#5a5a57';x.fillRect(0,0,w,h);
  for(const s of [1,-1]){x.save();x.translate(X(s*74),Y(34));x.rotate(s*-.12);x.fillStyle='#2b2c2d';x.strokeStyle='#9b9a94';x.lineWidth=7;x.beginPath();x.ellipse(0,0,112,82,0,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(-108,0);x.lineTo(108,0);x.stroke();x.restore()}
  x.fillStyle='#8d8b84';x.beginPath();x.arc(cx,cy,R(56),0,7);x.fill();x.fillStyle='#1b1c1e';x.beginPath();x.arc(cx,cy,R(41),0,7);x.fill();
  const A=v=>(.83+v/140*1.34)*Math.PI;for(let v=0;v<=140;v+=2.5){const a=A(v),g=v%10===0;x.strokeStyle='#e8e8e4';x.lineWidth=g?6:3.2;x.beginPath();x.moveTo(cx+R(g?33:35)*Math.cos(a),cy+R(g?33:35)*Math.sin(a));x.lineTo(cx+R(39)*Math.cos(a),cy+R(39)*Math.sin(a));x.stroke()}
  x.fillStyle='#f4f4f0';x.textAlign='center';x.textBaseline='middle';x.font='italic 600 34px Oswald,Arial';for(let v=0;v<=140;v+=20){const a=A(v);x.fillText(v,cx+R(48.5)*Math.cos(a),cy+R(48.5)*Math.sin(a))}
  arco(23,1.0*Math.PI,1.95*Math.PI,'#cfcfca',3);x.font='600 17px Inter,Arial';[1,2,3,4].forEach((v,i)=>{const a=(1.05+i*.28)*Math.PI;x.fillText(v,cx+R(19.5)*Math.cos(a),cy+R(19.5)*Math.sin(a))});x.font='italic 600 20px Inter,Arial';x.fillText('km/h',cx+R(27),cy+R(17));
  x.fillStyle='#0c0d0e';x.beginPath();x.roundRect(cx-62,cy+R(9),124,78,8);x.fill();x.fillStyle='#8f9a6e';x.beginPath();x.roundRect(cx-55,cy+R(10.5),110,63,4);x.fill();x.fillStyle='#20251a';x.font='600 30px Oswald,Arial';x.fillText('00000.0',cx,cy+R(19.5));for(let i=0;i<6;i++)x.fillRect(cx-40+i*13,cy+R(12.2),9,10);
  /* bomba de combustível */x.strokeStyle='#e8e8e4';x.fillStyle='#e8e8e4';x.lineWidth=3;const bomba=(u,v,k=1)=>{x.fillRect(u-9*k,v-12*k,14*k,24*k);x.clearRect;x.beginPath();x.moveTo(u+5*k,v);x.lineTo(u+11*k,v+6*k);x.lineTo(u+11*k,v-6*k);x.stroke()};bomba(cx-R(20),cy+R(23),1);
  const seta=(u,v,s)=>{x.beginPath();[[-18,0],[0,-15],[0,-7],[16,-7],[16,7],[0,7],[0,15]].forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](u+a*s,v+b));x.closePath();x.stroke()};x.strokeStyle='#d9d9d4';x.lineWidth=3;seta(X(-88),Y(40),1);seta(X(88),Y(28),-1);
  x.fillStyle='#d9d9d4';x.font='700 30px Oswald,Arial';x.fillText('N',X(-68),Y(26));bomba(X(66),Y(42),1);
  /* motor (injeção) e farol alto */x.lineWidth=3;x.strokeRect(X(-70)-14,Y(43)-9,28,18);x.strokeRect(X(-70)-8,Y(43)-15,14,6);x.beginPath();x.arc(X(66),Y(24),11,-1.57,1.57);x.closePath();x.stroke();for(let i=-1;i<2;i++){x.beginPath();x.moveTo(X(66)-6,Y(24)+i*7);x.lineTo(X(66)-22,Y(24)+i*7);x.stroke()}
  x.strokeStyle='#e0261c';x.lineWidth=7;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+R(36)*Math.cos(A(0)),cy+R(36)*Math.sin(A(0)));x.stroke();x.fillStyle='#0d0e0f';x.beginPath();x.arc(cx,cy,24,0,7);x.fill()});

/* Painel da Biz 125 de 2006 a 2010. claro = KS e ES, com o velocímetro grande e o ponteiro do tanque ao lado; escuro = a + de 2006, com o visor de cristal líquido embaixo. 5 px por mm, u = z + 92, v = t - 20 */
M.visor_biz06=P('#ffffff',.4,{clearcoat:.15,clearcoatRoughness:.25});
{const icones=(x,X,Y,cor,setas)=>{x.strokeStyle=cor;x.fillStyle=cor;x.lineWidth=3;setas.forEach(([z,t,s])=>{const u=X(z),v=Y(t);x.beginPath();[[-17,0],[0,-14],[0,-6],[15,-6],[15,6],[0,6],[0,14]].forEach(([a,b],i)=>x[i?'lineTo':'moveTo'](u+a*s,v+b));x.closePath();x.stroke()})},
  farolAlto=(x,u,v)=>{x.beginPath();x.arc(u,v,10,-1.57,1.57);x.closePath();x.stroke();for(let i=-1;i<2;i++){x.beginPath();x.moveTo(u-5,v+i*6);x.lineTo(u-20,v+i*6);x.stroke()}},
  bomba=(x,u,v)=>{x.fillRect(u-9,v-12,14,24);x.beginPath();x.moveTo(u+5,v);x.lineTo(u+11,v+6);x.lineTo(u+11,v-6);x.stroke()};
M.visor_biz06.mapa_claro=pintaTela(920,460,(x,w,h)=>{const X=z=>(z+92)*5,Y=t=>(t-20)*5,A=v=>(.86+v/140*1.42)*Math.PI;x.fillStyle='#d9dbd8';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';
  const cx=X(-14),cy=Y(66),aro=(r,a,b,c,l)=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.arc(cx,cy,r*5,a,b);x.stroke()};
  x.fillStyle='#2b2d30';x.beginPath();x.ellipse(X(-62),Y(58),62,58,0,0,7);x.fill();x.beginPath();x.ellipse(X(64),Y(56),62,60,0,0,7);x.fill();
  x.fillStyle='#f0f0ec';x.beginPath();x.arc(cx,cy,212,0,7);x.fill();x.fillStyle='#3a3c40';x.beginPath();x.arc(cx,cy,166,0,7);x.fill();x.fillStyle='#e9e9e4';x.beginPath();x.arc(cx,cy,92,0,7);x.fill();
  aro(37.5,A(0),A(140),'#d99a1c',20);aro(37.5,A(112),A(140),'#c4301e',20);
  for(let v=0;v<=140;v+=5){const g=A(v),l=v%10?178:172;x.strokeStyle='#1b1c1e';x.lineWidth=v%10?2:4;x.beginPath();x.moveTo(cx+l*Math.cos(g),cy+l*Math.sin(g));x.lineTo(cx+198*Math.cos(g),cy+198*Math.sin(g));x.stroke()}
  x.fillStyle='#f2f2ee';x.font='600 30px Oswald,Arial';for(let v=0;v<=140;v+=20)x.fillText(v,cx+138*Math.cos(A(v)),cy+138*Math.sin(A(v)));
  x.fillStyle='#17181a';x.fillRect(cx-46,cy-62,92,26);x.fillStyle='#e9e9e4';x.font='600 20px Oswald,Arial';[...'00000'].forEach((c,i)=>x.fillText(c,cx-36+i*18,cy-48));x.fillStyle='#2b2d30';x.font='italic 600 20px Inter,Arial';x.fillText('km/h',cx,cy+46);
  const fx=X(39),fy=Y(76);x.fillStyle='#2b2d30';x.beginPath();x.arc(fx,fy,84,0,7);x.fill();x.fillStyle='#e9e9e4';x.beginPath();x.arc(fx,fy+4,42,0,7);x.fill();x.strokeStyle='#d99a1c';x.lineWidth=10;x.beginPath();x.arc(fx,fy,62,1.25*Math.PI,1.75*Math.PI);x.stroke();x.fillStyle='#f2f2ee';x.font='600 26px Oswald,Arial';x.fillText('F',fx-54,fy-14);x.fillText('E',fx+54,fy-14);
  const agulha=(u,v,g,l)=>{x.strokeStyle='#d9381e';x.lineWidth=6;x.beginPath();x.moveTo(u-Math.cos(g)*l*.2,v-Math.sin(g)*l*.2);x.lineTo(u+Math.cos(g)*l,v+Math.sin(g)*l);x.stroke();x.fillStyle='#17181a';x.beginPath();x.arc(u,v,l*.13,0,7);x.fill()};agulha(cx,cy,A(0),160);agulha(fx,fy,1.72*Math.PI,58);
  icones(x,X,Y,'#e6e6e2',[[-74,60,1],[76,62,-1]]);x.strokeStyle='#e6e6e2';farolAlto(x,X(66),Y(50));x.strokeRect(X(-67)-13,Y(49)-8,26,16);x.strokeRect(X(-67)-7,Y(49)-14,13,6);x.fillStyle='#e6e6e2';bomba(x,fx,fy+62);
  x.fillStyle='#2f8f4a';x.beginPath();x.arc(X(27),Y(45),24,0,7);x.fill();x.fillStyle='#eef6ee';x.font='700 26px Oswald,Arial';x.fillText('N',X(27),Y(45))});
/* KS e ES de 2006 a 2008: fundo cinza, arco largo e o relógio de combustível à direita */
M.visor_biz06.mapa_cinza=pintaTela(920,460,(x,w,h)=>{const X=z=>(z+92)*5,Y=t=>(t-20)*5,A=v=>(.84+v/140*1.4)*Math.PI,cx=X(-14),cy=Y(72),aro=(u,v,r,a,b,c,l)=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.arc(u,v,r,a,b);x.stroke()};x.fillStyle='#8d9593';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';
  aro(cx,cy,206,A(0),A(140),'#dfe4e2',30);aro(cx,cy,186,A(0),A(140),'#59605f',3);for(let v=0;v<=140;v+=5){const g=A(v),l=v%10?198:190;x.strokeStyle='#59605f';x.lineWidth=v%10?2:4;x.beginPath();x.moveTo(cx+l*Math.cos(g),cy+l*Math.sin(g));x.lineTo(cx+220*Math.cos(g),cy+220*Math.sin(g));x.stroke()}
  x.fillStyle='#f7f9f8';x.font='italic 700 36px Oswald,Arial';for(let v=0;v<=140;v+=20)x.fillText(v,cx+152*Math.cos(A(v)),cy+152*Math.sin(A(v)));x.font='italic 800 30px Inter,Arial';x.fillText('km/h',cx+6,cy+92);aro(cx,cy,96,1.12*Math.PI,1.88*Math.PI,'#e8ecea',4);
  x.fillStyle='#4a4f4e';x.fillRect(cx-60,cy-62,120,34);x.fillStyle='#c79a57';x.fillRect(cx-55,cy-57,110,24);x.fillStyle='#22252a';x.font='600 22px Oswald,Arial';[...'00000'].forEach((c,i)=>x.fillText(c,cx-44+i*22,cy-44));
  const fx=X(47),fy=Y(66);aro(fx,fy,74,1.08*Math.PI,1.92*Math.PI,'#dfe4e2',12);aro(fx,fy,66,1.08*Math.PI,1.92*Math.PI,'#59605f',2);x.fillStyle='#f7f9f8';x.font='italic 700 30px Oswald,Arial';x.fillText('F',fx-44,fy-22);x.fillText('E',fx+46,fy-22);bomba(x,fx-52,fy+22);x.fillStyle='#4a4f4e';for(const s of [1,-1]){x.beginPath();x.arc(fx+s*17,fy+24,6,0,7);x.fill()}
  const agulha=(u,v,g,l)=>{x.strokeStyle='#cf4a2e';x.lineWidth=7;x.beginPath();x.moveTo(u,v);x.lineTo(u+Math.cos(g)*l,v+Math.sin(g)*l);x.stroke();x.fillStyle='#5b5f60';x.beginPath();x.arc(u,v,l*.16+6,0,7);x.fill()};agulha(cx,cy,A(0),165);agulha(fx,fy,1.72*Math.PI,62);
  icones(x,X,Y,'#eef1f0',[[-74,58,1],[76,60,-1]]);x.strokeStyle='#eef1f0';farolAlto(x,X(27),Y(38));x.fillStyle='#eef1f0';x.font='700 26px Oswald,Arial';x.fillText('N',X(45),Y(40))});
M.visor_biz06.mapa_escuro=pintaTela(920,460,(x,w,h)=>{const X=z=>(z+92)*5,Y=t=>(t-20)*5,A=v=>(.9+v/140*1.2)*Math.PI,cx=X(0),cy=Y(66);x.fillStyle='#17191c';x.fillRect(0,0,w,h);x.textAlign='center';x.textBaseline='middle';
  const aro=(r,a,b,c,l)=>{x.strokeStyle=c;x.lineWidth=l;x.beginPath();x.arc(cx,cy,r*5,a,b);x.stroke()};aro(41,A(0),A(140),'#e9e9e6',9);aro(38,A(0),A(140),'#b3241c',5);aro(23,A(0),A(140),'#b3241c',3);
  for(let v=0;v<=140;v+=5){const g=A(v);x.strokeStyle='#e9e9e6';x.lineWidth=v%10?2:4;x.beginPath();x.moveTo(cx+(v%10?178:170)*Math.cos(g),cy+(v%10?178:170)*Math.sin(g));x.lineTo(cx+192*Math.cos(g),cy+192*Math.sin(g));x.stroke()}
  x.fillStyle='#e9e9e6';x.font='italic 600 32px Oswald,Arial';for(let v=0;v<=140;v+=20)x.fillText(v,cx+144*Math.cos(A(v)),cy+144*Math.sin(A(v)));x.font='italic 600 22px Inter,Arial';x.fillText('km/h',cx,cy-52);
  x.fillStyle='#0b0c0d';x.beginPath();x.roundRect(cx-74,cy+42,148,84,8);x.fill();x.strokeStyle='#b3241c';x.lineWidth=3;x.stroke();x.fillStyle='#8f9c84';x.beginPath();x.roundRect(cx-64,cy+50,128,68,5);x.fill();x.fillStyle='#20251a';x.font='600 34px Oswald,Arial';x.fillText('00000.0',cx,cy+92);for(let i=0;i<6;i++)x.fillRect(cx-44+i*15,cy+58,11,10);
  x.strokeStyle='#d9621e';x.lineWidth=8;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+172*Math.cos(A(0)),cy+172*Math.sin(A(0)));x.stroke();x.fillStyle='#0b0c0d';x.beginPath();x.arc(cx,cy,24,0,7);x.fill();
  icones(x,X,Y,'#d9d9d4',[[-66,52,1],[66,52,-1]]);x.strokeStyle='#d9d9d4';farolAlto(x,X(62),Y(66));x.fillStyle='#d9d9d4';x.font='700 30px Oswald,Arial';x.fillText('N',X(-58),Y(68));bomba(x,cx-108,cy+84)});
M.visor_biz06.map=M.visor_biz06.mapa_claro}

/* Adesivos: desenhados na textura, nas mesmas coordenadas da foto lateral de cada moto (adesivos.js) */
let lonas=[];
function adesivo(id,{mat,area:[u0,v0,u1,v1],escala=8,desenha}){
  const e=escala,w=Math.round((u1-u0)*e),h=Math.round((v1-v0)*e),cv=['d','e'].map(()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c}),tx=cv.map(c=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t});
  lonas.push(cor=>cv.forEach((c,i)=>{const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.fillStyle=cor[mat];x.fillRect(0,0,w,h);x.setTransform(e,0,0,e,-u0*e,-v0*e);desenha(x,cor,i===1);tx[i].needsUpdate=true}));
  ['d','e'].forEach((l,i)=>{const malha=malhas[id+'_'+l]||(i===0&&malhas[id]);if(!malha)return;const a=malha.geometry.attributes.uv;for(let k=0;k<a.count;k++)a.setXY(k,(a.getX(k)-u0)/(u1-u0),1-(a.getY(k)-v0)/(v1-v0));const o=malha.material;malha.material=veste(o.clone(),{...o.userData.s,avesso:o.userData.s.avesso||1});malha.material.color.set('#ffffff');malha.material.map=tx[i];malha.material.userData.base=o})}

/* ---------- Monta a moto ---------- */
const moto=new T.Group();cena.add(moto);let malhas={},resto=new T.Group(),alvo=[],itens=[],dono=new Map(),copias=[];
function desmonta(){moto.traverse(m=>{if(!m.isMesh)return;m.geometry.dispose();if(!Object.values(M).includes(m.material)){m.material.map?.dispose();m.material.dispose()}});moto.clear();malhas={};alvo=[];itens=[];dono=new Map();copias=[];lonas=[];resto=new T.Group();moto.add(resto)}
function monta(m0){
  desmonta();if(!!mod.dentroPintado!==(M.pintura2.userData.s.avesso===2)){M.pintura2.userData.s.avesso=mod.dentroPintado?2:1;M.pintura2.needsUpdate=true}const DADOS=window.CARENAGENS[m0.id];bruto=abreBloco(DADOS.bin);poeChao(DADOS.chao);
  for(const d of DADOS.pecas){
    const g=new T.BufferGeometry(),q=le(d.p,d.n,3,Int16Array),p=new Float32Array(q.length);for(let i=0;i<q.length;i+=3){p[i]=(q[i]/20+660-678)/1000;p[i+1]=(q[i+1]/20+560)/1000;p[i+2]=q[i+2]/20000}
    g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(d.nf?Float32Array.from(le(d.q,d.n,3,Int16Array),x=>x/16000):le(d.q,d.n,3,Int8Array),3,!d.nf));g.setAttribute('luz',new T.BufferAttribute(le(d.a,d.n,1,Uint8Array),1,true));
    if(d.u!==undefined){const t=le(d.u,d.n,2,Int16Array),k=d.eu||20,f=new Float32Array(t.length);for(let i=0;i<t.length;i++)f[i]=t[i]/k;g.setAttribute('uv',new T.BufferAttribute(f,2))}
    g.setIndex(new T.BufferAttribute(le(d.i,d.t,1,d.w===2?Uint16Array:Uint32Array),1));
    const m=new T.Mesh(g,m0.id==='bros160-2015'&&/^r_(chassi|olhal_(pedaleira_[de]|cavalete))$/.test(d.id)?M.chassi160:M[d.mat]);m.name=d.id;m.castShadow=!M[d.mat].transparent;/* a sombra do guidão e dos cabos caía nas carenagens lisas em listras serrilhadas, que pareciam amassados: só o resto da moto recebe sombra */m.receiveShadow=/^r_/.test(d.id)&&!/faixa/.test(d.mat)&&!(d.id==='r_banco'&&/^(pop|biz125-20(06|11)|bros160)/.test(m0.id));malhas[d.id]=m;(d.id.startsWith('r_')?resto:moto).add(m);alvo.push(m);if(/^porta_objetos/.test(d.id)){m.userData.propria=true;propria(m)}}
  bruto=null;for(const [id,a] of Object.entries(window.ADESIVOS[m0.id]||{}))adesivo(id,a);
  /* Cada item da lista vira uma ou duas peças (direita e esquerda) */
  for(const p of m0.pecas)for(const l of p.par?['d','e']:['']){const it={...p,lado:l,chave:p.id+(l&&'_'+l),nomeLado:p.nome+(l==='d'?' direita':l==='e'?' esquerda':'').replace(/a$/,p.masc?'o':'a'),ms:p.malhas.map(n=>malhas[n+(l&&'_'+l)]).filter(Boolean)};itens.push(it);it.ms.forEach(m=>dono.set(m,it))}
}
/* Contorno da peça escolhida: a mesma malha, engordada, desenhada pelo lado de dentro */
const linha=new T.ShaderMaterial({side:T.BackSide,uniforms:{e:{value:.0045},c:{value:new T.Color('#1273e6')}},vertexShader:'uniform float e;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xyz+=n*e*(-p.z)*.42;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
const orb=new T.OrbitControls(cam,tela);orb.enableDamping=true;orb.dampingFactor=.09;orb.enablePan=false;orb.minDistance=1;orb.maxDistance=9;orb.maxPolarAngle=1.62;
const VISTAS={direita:[0,.06,1],esquerda:[0,.06,-1],frente:[1,.08,0],traseira:[-1,.14,0],tres:[.72,.3,.8]};
const est={sel:null,resto:true,abre:0,abreAlvo:0,cor:'',ano:2015,moto:'160',foco:null};let pede=true,anda=null;
const caixa=ms=>{const b=new T.Box3();ms.forEach(m=>b.expandByObject(m));return b};
/* De que distância do ponto c, olhando pela direção d, as peças cabem na tela */
function distancia(ms,c,d){
  const l=new T.Vector3().crossVectors(new T.Vector3(0,1,0),d).normalize(),a=new T.Vector3().crossVectors(d,l),tg=Math.tan(cam.fov*Math.PI/360);let k=0;
  const p=new T.Vector3();for(const m of ms){m.updateWorldMatrix(true,false);const q=m.geometry.attributes.position;for(let i=0;i<q.count;i+=23){p.fromBufferAttribute(q,i).applyMatrix4(m.matrixWorld).sub(c);k=Math.max(k,Math.abs(p.dot(l))/(tg*cam.aspect)+p.dot(d),Math.abs(p.dot(a))/tg+p.dot(d))}}
  return k}
/* perto = as peças em destaque: a câmera vai para elas, sem perder de vista em que lugar da moto ficam */
let ultimo=null;
function enquadra(ms,dir,folga=1.05,rapido=false,perto=null){ultimo={ms,dir,folga,perto};
  const c=caixa(ms).getCenter(new T.Vector3()),d=(dir?new T.Vector3(...dir):cam.position.clone().sub(orb.target)).normalize();let k=distancia(ms,c,d);
  if(perto?.length){c.lerp(caixa(perto).getCenter(new T.Vector3()),.8);k=Math.min(k,Math.max(k*.5,distancia(perto,c,d)*1.35))}
  const para=c.clone().addScaledVector(d,k*folga);if(rapido||matchMedia('(prefers-reduced-motion:reduce)').matches){cam.position.copy(para);orb.target.copy(c);anda=null}else anda={t:0,p0:cam.position.clone(),p1:para,c0:orb.target.clone(),c1:c};pede=true}
/* Carenagem ou peça do resto da moto (guidão, roda, freio...), que mora no grupo `resto` */
const carenagem=i=>i.ms[0]?.parent!==resto;
const tudo=()=>est.foco?itens.filter(i=>i.grupo===est.foco&&!i.solto).flatMap(i=>i.ms):est.resto?alvo.filter(m=>!m.userData.fora):itens.filter(carenagem).flatMap(i=>i.ms);
/* Abrir: cada peça sai para o seu lado */
const SAI={cobertura_tanque:[-.02,.12,.34],cobertura_central:[0,.42,0],tampa_dianteira:[.02,-.16,.26],tampa_meio:[-.02,-.22,.36],bico:[.42,.1,0],moldura:[.3,.2,0],farol:[.58,-.04,0],tras_farol:[.1,.26,0],paralama_dianteiro:[.34,-.16,0],aba:[.08,.05,.34],aba_inferior:[.04,-.05,.2],tampa_lateral:[-.05,-.1,.32],cobertura_conectores:[.06,-.1,-.24],rabeta:[-.2,.3,0],coxim:[-.2,.42,0],alca:[-.12,.12,.3],tampa_lanterna:[-.1,-.16,0],lanterna:[-.42,.02,0],paralama_traseiro:[-.3,-.14,0],tanque:[0,.24,0],banco:[-.05,.3,0]};
/* A sombra do chão foi calculada com a moto montada; some quando as peças se soltam */
function sombraChao(){if(chao)chao.visible=!est.foco;if(chao)chao.material.opacity=(est.resto?1:.35)*(1-.45*est.abre)}
function abre(){sombraChao();for(const i of itens){const s=(mod.sai||{})[i.id]||i.sai||SAI[i.id]||[0,0,0],k=est.foco?+(i.grupo===est.foco)*est.abre:carenagem(i)?est.abre:0;i.ms.forEach(m=>m.position.set(s[0]*k,s[1]*k,s[2]*k*(i.lado==='e'?-1:1)))}sombra=true}
/* A mesma cor em mais de um ano muda só o adesivo: vira um quadradinho só, com os anos ao lado */
const anoDa=c=>(/, (20.+)$/.exec(c.nome)||[])[1]||'',semAno=c=>c.nome.replace(/, 20.+$/,''),iguais=c=>CORES.filter(x=>semAno(x)===semAno(c)&&x.bola===c.bola&&x.bola2===c.bola2);
function pinta(id){const c=CORES.find(x=>x.id===id)||CORES[0];est.cor=c.id;for(const k of CORPECA)if(c[k])M[k].color.set(c[k]);if(c.pintura2)DENTRO.value.set(c.pintura2);
  /* tampa lateral: plástico fosco ou pintada, conforme a cor */
  for(const n of ['tampa_lateral_d','tampa_lateral_e']){const m=malhas[n]?.material;if(!m)continue;m.clearcoat=c.lateralPintada?1:.25;m.clearcoatRoughness=c.lateralPintada?.05:.4;m.roughness=c.lateralPintada?.34:.5;m.specularIntensity=c.lateralPintada?.25:1}
  for(const k of ['pintura','pintura2','bico','rabeta','tanque'])M[k].metalness=(k==='tanque'&&c.metalTanque)||(k==='bico'&&c.metalBico)||c.metal||0;
  for(const k of ['pintura','pintura2','bico','rabeta','tanque']){const m=M[k],f=c.fosca>(k==='tanque'?1:0)||(c.abaFosca&&k==='pintura');m.clearcoat=f?.22:1;m.clearcoatRoughness=f?.42:.03;m.roughness=f?.5:.42}
  /* Nas Biz a parte de dentro é plástico sem brilho */
  {const f=c.plasticoFosco,m=M.escudo;m.clearcoat=f?.06:.7;m.clearcoatRoughness=f?.6:.12;m.roughness=f?.56:.36}
  if(malhas.r_visor_painel||malhas.r_visor_painel_a1821)trocaVisor(c.visorClaro??mod.visorClaro);
  /* fosca 1: só as peças pintadas sem adesivo; 2: também o tanque e as peças com adesivo; 3: também as laterais */
  moto.traverse(m=>{const n=m.material,o=n?.userData.base;if(o&&o!==M.banco&&o!==M.lanterna_110&&(o!==M.lateral||c.fosca===3)){const b=c.fosca>=2;n.clearcoat=b?.22:1;n.clearcoatRoughness=b?.42:.03;n.roughness=b?.5:.42}});
  copias.forEach(([o,n])=>{n.color.copy(o.color);n.roughness=o.roughness;n.metalness=o.metalness;n.clearcoat=o.clearcoat;n.clearcoatRoughness=o.clearcoatRoughness;/* parede de dentro, embaixo do banco: não espelha o chão */if(n.userData.dentro){n.clearcoat*=.12;n.metalness*=.3;n.envMapIntensity=.3}});lonas.forEach(f=>f(c));const pr=c.balanca==='preta';M.balanca.color.set(pr?'#17181a':'#b9bcbe');M.balanca.metalness=pr?.2:.9;/* na Bros 160 o chassi é cinza chumbo até 2017 e preto de 2018 em diante, os mesmos anos da balança */M.banco_grao.color.copy(M.banco.color);/* mesa de cima e fixadores do guidão: escuros até 2017, prateados depois */M.mesa160.color.set(pr?'#c6c9cb':'#34363a');M.mesa160.metalness=pr?.85:.55;M.chassi160.color.set(pr?M.preto_brilho.color:'#4b4e52');M.chassi160.metalness=pr?M.preto_brilho.metalness:.35;M.canela_pop.color.set(c.novo?'#17181a':'#b4b8bb');M.canela_pop.metalness=c.novo?.2:.85;for(const m of alvo){const v=/_v(16|25)$/.exec(m.name);if(v)m.layers.set((v[1]==='25')===!!c.novo?0:1);/* peça que mudou no meio do grupo: _a1618 só aparece nas cores de 2016 a 2018 */const w=/_a(\d\d)(\d\d)(?:_[de])?$/.exec(m.name);if(w)m.layers.set(c.ano>=2000+ +w[1]&&c.ano<=2000+ +w[2]?0:1)}if(M.escape_pop){const e=c.escape==='cromado';M.escape_pop.color.set(e?'#e6e9eb':'#17181a');M.escape_pop.metalness=e?1:0;M.escape_pop.roughness=e?.12:.5}M.rabeta_fosca.color.copy(M.rabeta.color).lerp(new T.Color('#5a5d61'),.12);M.roda.color.set(c.roda||'#0d0e0f');M.plastico_cor.color.set(c.corProtetor||'#1b1d1f');M.carbono.color.set(c.corCapaTras||'#1f2123');M.visor_biz06.map=M.visor_biz06['mapa_'+(c.painel||'claro')];M.mola_preta.color.set(c.mola||'#141516');M.motor_escuro.color.set(c.motor||'#2b2d2f');M.motor_escuro.metalness=c.motor?.85:.45;const g=iguais(c);raiz.querySelectorAll('#cores button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cor===g[0].id));
  /* versões que mudam peças: _es e _ex seguem o freio da cor (versao); _pa e _pb seguem o protetor de pernas (protetor) */
  for(const m of alvo){const v=/_(es|ex|pa|pb)$/.exec(m.name),q=v&&(v[1][0]==='p'?c.protetor:c.versao);if(v)m.userData.fora=!!q&&q!==v[1];if(v)m.visible=!m.userData.fora}sombra=true;
  botoesDeAno(g,c);if(est.sel)ficha();pede=true}
/* Conjunto desmontado: mostra só as peças de um grupo, separadas na ordem em que saem */
const volta=document.createElement('button');volta.id='volta-moto';volta.type='button';volta.textContent='Voltar para a moto inteira';volta.hidden=true;volta.onclick=()=>{foca(null);enquadra(tudo(),VISTAS.tres)};palco.append(volta);
function foca(g){if(est.foco===g)return;est.foco=g;const ms=new Set(g?itens.filter(i=>i.grupo===g).flatMap(i=>i.ms):[]);
  if(est.sel&&(est.sel.grupo!==g))escolhe(null);fantasma(null);for(const m of alvo)m.visible=!m.userData.fora&&(!g||ms.has(m));resto.visible=!!g||est.resto;volta.hidden=!g;SOLTA.value=g?.85:0;
  est.abreAlvo=g?1:0;est.abre=est.abreAlvo;$('#abrir').setAttribute('aria-pressed',false);abre();moto.updateMatrixWorld(true);raiz.querySelectorAll('#lista .desmonta').forEach(b=>b.setAttribute('aria-pressed',b.dataset.grupo===g));
  if(g){enquadra(tudo(),itens.find(i=>i.grupo===g).olha||VISTAS.tres,1.08);if(est.sel)ficha()}pede=true}
/* Peça que fica escondida dentro de outra: o resto da moto vira vidro para ela aparecer */
const VIDRO=new T.MeshBasicMaterial({color:'#9aa3a8',transparent:true,opacity:.09,depthWrite:false}),virou=[];
function fantasma(it){virou.splice(0).forEach(([m,o])=>{m.material=o});if(!it||est.foco){if(!est.foco)SOLTA.value=0;return}
  SOLTA.value=.85;for(const m of alvo)if(!it.ms.includes(m)){virou.push([m,m.material]);m.material=VIDRO}}
/* A peça escolhida ganha um material só dela, para poder brilhar sozinha */
function propria(m){const o=m.material;m.material=copia(o);if(/^porta_objetos/.test(m.name))m.material.userData.dentro=1;copias.push([o,m.material])}
/* Quem escolhe uma peça vê a ficha dela, e volta para o mesmo lugar da lista quando fecha a ficha */
/* o celular em pé, com a página rolando. Deitado, o painel rola ao lado, como no computador */
const pequena=matchMedia('(max-width:860px) and (min-height:481px),(max-width:559px)');let lugar=0;
const apaga=it=>it.ms.forEach(m=>{m.children.slice().forEach(c=>m.remove(c));m.material.emissive.set(m.material===M.lampada?'#fff6df':'#000000')});
const acende=it=>it.ms.forEach(m=>{if(m.material.transparent&&it.ms.length>1&&!/lente/.test(m.name))return;if(!m.userData.propria){m.userData.propria=true;if(!m.material.map)propria(m)}if(!op.soContorno){m.material.emissive.set('#1273e6');m.material.emissiveIntensity=.16}const c=new T.Mesh(m.geometry,linha);c.raycast=()=>{};m.add(c)});
/* As peças do orçamento ficam contornadas na moto enquanto ele está aberto */
let marcadas=new Set();
const contorna=it=>it.ms.forEach(m=>{const c=new T.Mesh(m.geometry,linha);c.raycast=()=>{};m.add(c)});
function marca(chaves){const novas=new Set(chaves);for(const i of itens)if(i!==est.sel&&novas.has(i.chave)!==marcadas.has(i.chave))(novas.has(i.chave)?contorna:apaga)(i);marcadas=novas;pede=true}
function escolhe(it,centra){
  if(it&&est.foco&&it.grupo!==est.foco)foca(null);if(it&&!est.resto&&!carenagem(it))$('#so').click();fantasma(null);
  const antes=est.sel;if(est.sel){apaga(est.sel);if(marcadas.has(est.sel.chave))contorna(est.sel)}est.sel=it||null;if(it){if(marcadas.has(it.chave))apaga(it);acende(it)}if(it?.dentro)fantasma(it);
  raiz.querySelectorAll('#lista button').forEach(b=>b.setAttribute('aria-current',!!it&&b.dataset.id===it.chave));if(it){const d=raiz.querySelector(`#lista button[data-id="${it.chave}"]`)?.closest('details');if(d)d.open=true}
  ficha();if(!it&&lugar){const y=lugar;lugar=0;if(pequena.matches)scrollTo(0,y);else $('aside').scrollTop=y}
  if(it&&!pequena.matches){const l=$('aside');lugar=lugar||l.scrollTop;l.scrollTop=0}
  if(est.sel!==antes&&pequena.matches&&!est.foco&&!(centra&&it)&&(!it||carenagem(it)))enquadra(tudo(),null,1.05,false,it?.ms);
  if(centra&&it){const c=caixa(it.ms).getCenter(new T.Vector3()),d=c.clone().sub(new T.Vector3(0,.75,0));d.y=.25;if(it.lado)d.set(d.x*.4,.22,it.lado==='d'?1:-1);else d.z=.55;if(!it.lado&&Math.abs(d.x)<.3)d.set(.35,.8,.8);
    if(carenagem(it))enquadra(tudo(),it.olha||d.toArray(),1.05,false,pequena.matches||it.olha?it.ms:null);else if(!est.foco){const o=it.olha||VISTAS.tres,l=it.lado&&!it.olha?(it.lado==='d'?1:-1)*Math.abs(o[2]):o[2];enquadra(it.perto?it.ms:itens.filter(i=>i.grupo===it.grupo&&!i.solto).flatMap(i=>i.ms),[o[0],o[1],l],it.perto||1.15)}}pede=true}
function ficha(){const i=est.sel,f=$('#ficha'),e=$('#etiqueta');if(sozinha)document.body.classList.toggle('com-peca',!!i);
  if(!i){f.innerHTML=`<h2>${mod.titulo}</h2><a class="seta-vai comparar" href="../index.html?area=carenagens&comparar=${mod.id}">Comparar com outra moto</a><p class="fraco">${mod.pecas.some(p=>p.conjunto)?'Toque em qualquer peça':'Toque numa carenagem'} para ver o nome e o código. Arraste para girar a moto.</p><h3>O que é só desta</h3><ul>${mod.muda.map(t=>`<li>${t}</li>`).join('')}</ul>${mod.nota?`<p class="fraco">${mod.nota}</p>`:''}`;e.hidden=true;avisa(null,[]);return}
  const cod=(mod.codigos[i.id]||[]).filter(c=>!c.lado||c.lado===i.lado);
  /* Os códigos e o botão do orçamento entram em .orcar, por orcamento.js */
  f.innerHTML=`<p class="grupo">${i.grupo}</p><h2>${i.nomeLado}</h2>${i.outros?`<p class="fraco">Outros nomes: ${i.outros}</p>`:''}<p>${i.texto}</p><div class="orcar"></div>${cod.length&&i.cor?'<p class="fraco">O final do código muda com a cor da moto. Confira a cor antes de pedir.</p>':''}`;
  e.querySelector('span').textContent=i.nomeLado;e.hidden=false;lugarNome=null;avisa(i,cod)}
/* Outras partes do site (o orçamento, por exemplo) escutam este aviso */
function avisa(peca,codigos){const detail={peca,codigos,moto:{id:mod.id,anos:mod.anos,cor:est.cor}};if(sozinha)document.dispatchEvent(new CustomEvent('ficha',{detail}));else op.avisa?.(detail)}
/* ---------- Toque ---------- */
const raio=new T.Raycaster();let desce=null;
tela.addEventListener('pointerdown',e=>desce=[e.clientX,e.clientY]);
tela.addEventListener('pointerup',e=>{if(!desce||Math.hypot(e.clientX-desce[0],e.clientY-desce[1])>7)return;const r=tela.getBoundingClientRect();escolhe(acerta((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2))});
/* A peça que está num ponto do 3D, de -1 a 1 nos dois sentidos */
function acerta(x,y){raio.setFromCamera(new T.Vector2(x,y),cam);
  const h=raio.intersectObjects(alvo.filter(m=>m.visible&&(est.resto||est.foco||m.parent!==resto)),false)[0];return h?dono.get(h.object):null}
orb.addEventListener('change',()=>pede=true);orb.addEventListener('start',()=>anda=null);
/* ---------- Botões ---------- */
$('#lista').onclick=e=>{const b=e.target.closest('button');if(b?.dataset.grupo){foca(est.foco===b.dataset.grupo?null:b.dataset.grupo);if(!est.foco)enquadra(tudo(),VISTAS.tres);if(pequena.matches)palco.scrollIntoView({block:'start',behavior:'smooth'})}else if(b?.dataset.id){if(pequena.matches)lugar=scrollY;escolhe(itens.find(i=>i.chave===b.dataset.id),true);if(pequena.matches)palco.scrollIntoView({block:'start'})}};
// Ao trocar de cor, fica no mesmo ano quando a cor nova também tem esse ano
$('#cores').onclick=e=>{const b=e.target.closest('button');if(!b||!alvo.length)return;const ano=anoDa(CORES.find(c=>c.id===est.cor)),g=iguais(CORES.find(c=>c.id===b.dataset.cor));pinta((g.find(c=>anoDa(c)===ano)||g[0]).id)};
$('#cor-anos').onclick=e=>{const id=e.target.dataset.cor;if(id&&alvo.length){pinta(id);$('#cor-anos [aria-pressed=true]').focus()}};
/* ---------- Troca de moto ---------- */
function botoesDeCor(){$('#cores').innerHTML=CORES.filter(c=>iguais(c)[0]===c).map(c=>{const n=iguais(c)[1]?semAno(c):c.nome;return `<button data-cor="${c.id}" title="${n}" aria-label="${n}"><i style="background:${c.bola2?`linear-gradient(135deg,${c.bola} 50%,${c.bola2} 50%)`:c.bola}"></i></button>`}).join('')}
function botoesDeAno(g,c){const anos=$('#cor-anos');anos.hidden=!g[1];anos.innerHTML=g[1]?g.map(x=>`<button data-cor="${x.id}" aria-pressed="${x===c}" aria-label="${semAno(x)}, adesivo de ${anoDa(x)}">${anoDa(x)}</button>`).join(''):''}
const pega=id=>window.CARENAGENS?.[id]?Promise.resolve():new Promise((ok,erro)=>{const s=document.createElement('script');s.src=(window.VERSAO_MODELO||(i=>i+'.js'))(id);s.onload=ok;s.onerror=()=>{s.remove();erro()};document.head.append(s)});
let pedido=0,pedida='';
/* O nome na barra de cima muda já no toque, antes de a moto carregar (fluidez.js) */
const nomeia=m=>sozinha&&document.dispatchEvent(new CustomEvent('moto',{detail:m.id}));
/* Moto que só existe em Freios e rodas, aberta pelo orçamento: no lugar do 3D fica a foto dela (motoFora está em orcamento.js) */
let fora=null;
async function troca(id){
  const foto=$('#previa'),era=fora;fora=sozinha&&window.motoFora?.(id)||null;if(sozinha)document.body.classList.toggle('fora',!!fora);
  if(fora){++pedido;pedida=id;if(alvo.length){foca(null);escolhe(null)}foto.src=`../freios/fotos/${id}.webp`;foto.hidden=false;$('#espera').hidden=true;nomeia(fora);return}
  if(era){foto.hidden=!!alvo.length;foto.src='fotos/'+id+'.webp'}
  const m=MODELOS.find(x=>x.id===id),n=++pedido;pedida=id;[est.moto,[est.ano]]=Object.entries(m.anos)[0];nomeia(m);
  if(m===mod&&alvo.length){$('#espera').hidden=true;ficha();return}
  $('#espera').hidden=false;$('#espera').textContent='Carregando a moto…';
  /* Na primeira moto as cores já aparecem durante a espera, para a página não descer quando o 3D chega */
  if(!alvo.length){CORES=m.cores;botoesDeCor();botoesDeAno(iguais(CORES[0]),CORES[0])}
  try{await pega(m.id)}catch{if(n===pedido){$('#espera').textContent='Não carregou. Confira a internet e escolha a moto outra vez.';if(alvo.length){pedida=mod.id;nomeia(mod)}}return}
  if(n!==pedido)return;const peca=est.sel?.chave;foca(null);escolhe(null);marcadas=new Set();mod=m;CORES=m.cores;poeBranca(false);monta(m);$('#espera').hidden=true;const previa=$('#previa');if(previa)previa.hidden=true;
  /* fica guardado só o arquivo da moto aberta: são 6 MB cada, e o navegador do celular fecha a página quando a memória acaba. Voltando a uma moto, ele vem do que o navegador guardou */
  if(sozinha)for(const k in window.CARENAGENS)if(k!==m.id)delete window.CARENAGENS[k];
  resto.visible=est.resto;
  /* Cada grupo abre e fecha, e os conjuntos têm o botão de ver desmontado */
  const inteira=m.pecas.some(p=>p.conjunto),bts=g=>itens.filter(i=>i.grupo===g).map(i=>`<div class="linha"><button data-id="${i.chave}">${i.nomeLado}</button><button class="mais" data-mais="${i.chave}" aria-label="Colocar no orçamento: ${i.nomeLado}"></button></div>`).join('');
  $('#lista').innerHTML=[...new Set(m.pecas.map(p=>p.grupo))].map(g=>{const c=m.pecas.find(p=>p.grupo===g).conjunto;const n=itens.filter(i=>i.grupo===g).length;return `<details name="grupo"><summary>${c||!inteira||g==='Tanque e banco'?g:'Carenagens, '+g.toLowerCase()}<span>${n} ${n===1?'peça':'peças'}</span></summary>${c?`<button class="desmonta" data-grupo="${g}" aria-pressed="false">${c}</button>`:''}${bts(g)}</details>`}).join('');
  botoesDeCor();
  const cor0=est.cor;pinta(CORES.some(c=>c.id===cor0)?cor0:CORES[0].id);abre();moto.updateMatrixWorld(true);enquadra(tudo(),primeira?VISTAS.tres:null,1.05,true);primeira=false;
  escolhe(itens.find(i=>i.chave===peca)||null);sombra=true;pede=true}
let primeira=true;
$('#vistas').onclick=e=>{const b=e.target.closest('button');if(b)enquadra(tudo(),VISTAS[b.dataset.vista])};
if($('#recentrar'))$('#recentrar').onclick=()=>enquadra(tudo(),VISTAS.tres,1.05,false,est.sel&&!est.foco&&carenagem(est.sel)&&pequena.matches?est.sel.ms:null);
$('#so').onclick=e=>{foca(null);if(est.resto&&est.branca)poeBranca(false);est.resto=!est.resto;resto.visible=est.resto;sombra=true;sombraChao();e.currentTarget.setAttribute('aria-pressed',!est.resto);enquadra(tudo())};
/* Destacar e "Só as carenagens" não ficam ligados juntos: ligar um desliga o outro */
const poeBranca=sim=>{est.branca=sim;$('#branca')?.setAttribute('aria-pressed',sim);pede=true};
if($('#branca'))$('#branca').onclick=()=>{if(!est.branca&&!est.resto)$('#so').click();poeBranca(!est.branca)};
$('#abrir').onclick=e=>{foca(null);est.abreAlvo=est.abreAlvo?0:1;e.currentTarget.setAttribute('aria-pressed',!!est.abreAlvo);const v=est.abre;est.abre=est.abreAlvo;abre();moto.updateMatrixWorld(true);enquadra(tudo());est.abre=v;abre()};
/* ---------- Quadro a quadro ---------- */
function tamanho(){const w=palco.clientWidth,h=palco.clientHeight;if(!w||!h)return;const a=cam.aspect;render.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();if(Math.abs(a-cam.aspect)>.01&&alvo.length)enquadra(ultimo?.perto?ultimo.ms:tudo(),anda?ultimo?.dir:null,ultimo?.perto?ultimo.folga:1.05,true,ultimo?.perto);pede=true}
if(sozinha)new ResizeObserver(tamanho).observe(palco);
const v=new T.Vector3();
/* O nome da peça escolhida vai para a beirada do 3D, na altura mais perto dela em que não cubra a moto. Só muda de lugar quando a moto passa por baixo */
let lugarNome=null;const pontosMoto=[];let molde='';
function etiqueta(){const e=$('#etiqueta');if(!est.sel||pequena.matches)return;const w=palco.clientWidth,h=palco.clientHeight;if(!w||!h)return; // 3D escondido
  const t=e.querySelector('span'),lt=t.offsetWidth,at=t.offsetHeight;
  const chave=[mod.id,est.foco,est.abre,est.resto].join();
  if(chave!==molde){molde=chave;pontosMoto.length=0;for(const m of tudo()){const q=m.geometry.attributes.position,passo=Math.max(1,q.count/40|0);for(let i=0;i<q.count;i+=passo)pontosMoto.push(new T.Vector3().fromBufferAttribute(q,i).applyMatrix4(m.matrixWorld))}lugarNome=null}
  /* alvo: ponto da peça, em mm, para quando o meio da caixa cai fora dela */
  const al=est.sel.alvo;(al?v.set((al[0]-678)/1000,al[1]/1000,al[2]/1000).add(est.sel.ms[0].position):caixa(est.sel.ms).getCenter(v)).project(cam);const px=(v.x+1)/2*w,py=(1-v.y)/2*h,tela=pontosMoto.map(p=>{v.copy(p).project(cam);return [(v.x+1)/2*w,(1-v.y)/2*h]});
  const cobre=([x,y])=>{let n=0;for(const [a,b] of tela)if(a>x-10&&a<x+lt+10&&b>y-8&&b<y+at+8)n++;return n};
  if(!lugarNome||lugarNome[2]!==w||cobre(lugarNome)){let melhor=1e9;
    // Quanto da linha passaria por cima da moto: por cima de outra peça, ela parece apontar para a peça errada
    const cheio=new Set(tela.map(p=>(p[0]>>4)+','+(p[1]>>4))),passa=(x,y)=>{const a=x+lt<px?x+lt:x>px?x:px,b=y+at/2,n=Math.hypot(px-a,py-b)/8|0;let s=0;for(let i=0;i<n;i++)if(cheio.has((a+(px-a)*i/n>>4)+','+(b+(py-b)*i/n>>4)))s+=8;return s};
    for(const x of [28,w-lt-28])for(let y=24;y<h-at-20;y+=22){const c=cobre([x,y])*400+Math.hypot(x+lt/2-px,(y+at/2-py)*1.3)+passa(x,y)*3;if(c<melhor){melhor=c;lugarNome=[x,y,w]}}}
  if(!lugarNome)return;
  const [x,y]=lugarNome,l=e.querySelector('line'),b=e.querySelector('circle');t.style.transform=`translate(${x}px,${y}px)`;
  for(const [k,n] of Object.entries({x1:x<px?x+lt+4:x-4,y1:y+at/2,x2:px,y2:py}))l.setAttribute(k,n.toFixed(1));b.setAttribute('cx',px.toFixed(1));b.setAttribute('cy',py.toFixed(1))}
// O próximo quadro é pedido logo no começo: um erro no meio não para o 3D. Com o orçamento aberto nada é desenhado, e o pedido espera a volta
let ant=0;function quadro(t){requestAnimationFrame(quadro);const dt=Math.min(.05,(t-ant)/1000);ant=t;
  if(anda){anda.t=Math.min(1,anda.t+dt/.6);const k=anda.t,s=k*k*(3-2*k);orb.target.lerpVectors(anda.c0,anda.c1,s);const r0=anda.p0.clone().sub(anda.c0),r1=anda.p1.clone().sub(anda.c1),r=r0.clone().normalize().lerp(r1.clone().normalize(),s);if(r.length()<.05)r.set(.1,.1,1);r.normalize().multiplyScalar(r0.length()+(r1.length()-r0.length())*s);cam.position.copy(orb.target).add(r);if(k>=1)anda=null;pede=true}
  if(est.abre!==est.abreAlvo){const d=dt/.6;est.abre=est.abreAlvo?Math.min(1,est.abre+d):Math.max(0,est.abre-d);abre();pede=true}
  orb.update();if(pede&&palco.clientWidth){pede=false;desenha()}}
/* A sombra só é refeita quando a moto muda. O desenhador pode ser das duas motos, por isso o aviso é de cada uma */
function desenha(){render.shadowMap.needsUpdate=sombra;sombra=false;
  /* Só durante o desenho: assim a cor e a peça escolhida seguem valendo por baixo do cinza */
  const era=[],tom=cinza?CINZA:clara()?CINZA2:CINZA;if(cinza||est.branca&&!est.foco)for(const m of alvo){const i=dono.get(m);if(i&&((cinza?cinza.has(i.id):carenagem(i)&&!SEMCOR.has(i.id))||i===est.sel)||m.material.transparent)continue;era.push([m,m.material]);m.material=tom}
  render.render(cena,cam);for(const [m,o] of era)m.material=o;etiqueta()}
/* Deixa em cinza claro tudo o que não está na lista de peças; null volta as cores */
/* "Destacar carenagens" (est.branca): em cor ficam os plásticos e o tanque. Farol, lanterna e banco estão na mesma lista, mas não são carenagem */
const CINZA2=P('#8d9296',.8);/* com a moto branca o resto escurece, para a carenagem aparecer; a prata já aparece no branco */
const clara=()=>{const b=CORES.find(x=>x.id===est.cor)?.bola||'';return /^#[0-9a-f]{6}$/i.test(b)&&Math.min(...[1,3,5].map(i=>parseInt(b.slice(i,i+2),16)))>215};
const SEMCOR=new Set(['farol','lanterna','banco']);
let cinza=null;const CINZA=P('#dfe2e4',.8);function destaca(ids){cinza=ids&&new Set(ids);pede=true}
/* Endereço: ?moto=bros160-2022. Com &ano=2023, orcamento.js já marca o código desse ano. ?moto=bros150-2010 ou ?moto=biz125-2015 abre a moto que serve nesse ano */
function doEndereco(){const e=new URLSearchParams(location.search).get('moto')||'';if(location.hash==='#orcamento'&&window.motoFora?.(e))return e;const [,f,q,a]=e.match(/^(bros|pop|biz)(\d+)-(\d{4})$/)||[],serve=m=>Object.keys(m.anos).some(k=>(f==='bros'?k===q:k.toLowerCase().replace(/ |i$/g,'')===f+q)&&m.anos[k].includes(+a));return (MODELOS.find(m=>m.id===e)||MODELOS.find(serve)||mod).id}
if(sozinha)addEventListener('popstate',()=>{const id=doEndereco();if(id!==pedida)troca(id)});
if(sozinha)tamanho();const pronta=troca(op.moto||doEndereco());
document.fonts?.ready.then(()=>{if(alvo.length)pinta(est.cor)});
const eu={est,get id(){return fora?.id||mod.id},get itens(){return itens},get malhas(){return malhas},get resto(){return resto},pronta,troca,escolhe,marca,carenagem,foca,pinta,enquadra,distancia,caixa,acerta,destaca,tudo,VISTAS,cam,orb,cena,render,desenha:()=>{orb.update();desenha()},abreTudo(k){est.abre=est.abreAlvo=k;abre();moto.updateMatrixWorld(true)},
  /* para a Moto completa, que põe mais peças na mesma moto (completa/cena.js) */moto,SOLTA,M,veste,get alvo(){return alvo},get chao(){return chao},leBloco(d,f){const era=bruto;bruto=abreBloco(d.bin);try{f(le)}finally{bruto=era}},refazSombra(){sombra=true}};
if(sozinha&&!window.PARADO)requestAnimationFrame(quadro);
return eu};
if(!window.COMPARAR)window.carenagens=abreMoto();
