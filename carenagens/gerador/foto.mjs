/* Foto de lado, com fundo transparente e a sombra do chão, para a tela de escolha da moto. Uso: node foto.mjs <moto>  -> ../fotos/<moto>.webp (640 px de largura) */
import {createRequire} from 'module';import fs from 'fs';import {pathToFileURL} from 'url';
const {chromium}=createRequire(import.meta.url)('playwright'),id=process.argv[2],base=new URL('../',import.meta.url),nav=await chromium.launch({args:['--use-gl=swiftshader','--allow-file-access-from-files']}),pg=await nav.newPage({viewport:{width:1500,height:1000}});
await pg.addInitScript(()=>{window.PARADO=1;matchMedia=(o=>q=>/reduced-motion/.test(q)?{matches:true,addEventListener(){}}:o(q))(matchMedia.bind(window))});
await pg.goto(new URL('index.html',base).href+'?moto='+id);await pg.waitForFunction(()=>window.carenagens);await pg.evaluate(()=>carenagens.pronta);
const u=await pg.evaluate(async()=>{const c=carenagens,fora=[];c.cena.traverse(o=>{if(o.isMesh&&!Object.values(c.malhas).includes(o)&&o.visible)fora.push(o)});c.cena.background=null;c.render.setPixelRatio(2);c.enquadra(c.tudo(),[0,.05,1],1.02,true);c.render.setClearColor(0,0);
  /* o recorte é medido só com a moto; a sombra entra depois, na foto final */
  const tira=async v=>{fora.forEach(o=>o.visible=v);c.desenha();const i=new Image();i.src=c.render.domElement.toDataURL();await i.decode();return i},im=await tira(false),cheia=await tira(true);const a=document.createElement('canvas');a.width=im.width;a.height=im.height;const x=a.getContext('2d');x.drawImage(im,0,0);const d=x.getImageData(0,0,a.width,a.height).data;let q=[1e9,1e9,0,0];
  for(let i=3,k=0;i<d.length;i+=4,k++)if(d[i]>8){const X=k%a.width,Y=k/a.width|0;q=[Math.min(q[0],X),Math.min(q[1],Y),Math.max(q[2],X+1),Math.max(q[3],Y+1)]}
  q[3]=Math.min(a.height,q[3]+Math.round((q[2]-q[0])*.007));const w=640,h=Math.round((q[3]-q[1])*w/(q[2]-q[0])),b=document.createElement('canvas');b.width=w;b.height=h;const y=b.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(cheia,q[0],q[1],q[2]-q[0],q[3]-q[1],0,0,w,h);
  /* a sombra do chão se desfaz antes da borda; a moto (tirada sem a sombra) fica inteira */
  const m=document.createElement('canvas');m.width=w;m.height=h;const z=m.getContext('2d');z.drawImage(im,q[0],q[1],q[2]-q[0],q[3]-q[1],0,0,w,h);const so=z.getImageData(0,0,w,h).data,f=y.getImageData(0,0,w,h),liso=t=>(t=Math.min(1,Math.max(0,t)),t*t*(3-2*t));
  for(let i=3,k=0;i<so.length;i+=4,k++){const X=k%w,Y=k/w|0,s=so[i]/255;f.data[i]*=s+(1-s)*liso(Math.min(X,w-1-X)/(w*.1))*liso((h-1-Y)/(h*.05))}y.putImageData(f,0,0);
  return b.toDataURL('image/webp',.9)});
fs.writeFileSync(new URL('fotos/'+id+'.webp',base),Buffer.from(u.split(',')[1],'base64'));await nav.close();
