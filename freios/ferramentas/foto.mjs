// Faz a foto da moto para a escolha da área e para a entrada do site: a moto branca, com freios, relação, suspensão e rodas em cor, sem fundo.
// Uso, na pasta do site: node freios/ferramentas/foto.mjs bros160 [entrada]   (precisa do Playwright e do python3 com Pillow)
import {createRequire} from 'node:module';import {spawn,execFileSync} from 'node:child_process';
const {chromium}=createRequire(process.env.NODE_PATH+'/')('playwright'),[id,entrada]=process.argv.slice(2),porta=8900+Math.floor(Math.random()*90),sv=spawn('python3',['-m','http.server',porta],{stdio:'ignore'});
await new Promise(r=>setTimeout(r,800));const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
try{const p=await b.newPage({viewport:{width:1700,height:1100},reducedMotion:'reduce'});await p.goto(`http://localhost:${porta}/freios/index.html?moto=${id}`);await p.waitForFunction(()=>document.querySelector('#espera')?.hidden,null,{timeout:90000});
  await p.addStyleTag({content:'html,body,#palco{background:none!important}#palco>:not(canvas){display:none!important}'});/* folga embaixo, para a sombra da roda da frente caber */await p.evaluate(()=>window.freios.enquadra({rapido:true,margens:[36,60,170,60]}));await p.waitForTimeout(1500);await p.locator('#tela').screenshot({path:'/tmp/foto-freios.png',omitBackground:true})}finally{await b.close();sv.kill()}
execFileSync('python3',['-c',`from PIL import Image
i=Image.open('/tmp/foto-freios.png');a=i.getchannel('A').point(lambda a:max(0,round((a-9)*255/246))) # a sombra acaba em zero, sem beirada reta
i.putalpha(a);i=i.crop(a.getbbox());i.thumbnail((940,900));import os;os.makedirs('freios/fotos',exist_ok=True)
for n in ${JSON.stringify([id,...entrada?['entrada']:[]])}:i.save('freios/fotos/'+n+'.webp',quality=88)
print(i.size)`],{stdio:'inherit'});
