// Faz a foto da entrada do site: a Bros 160 em cor, sem as carenagens, com o quadro, o motor e o chicote à vista, sem fundo. Grava completa/fotos/entrada.webp.
// Com o id da moto (bros160-2015, pop110-2024), faz a foto do cartão da escolha: a moto inteira, em cor. Grava completa/fotos/<id>.webp.
// Uso, na pasta do site: NODE_PATH=$(npm root -g) node completa/ferramentas/foto.mjs [id]    (precisa do Playwright e do python3 com Pillow)
import {createRequire} from 'node:module';import {spawn,execFileSync} from 'node:child_process';
const {chromium}=createRequire(process.env.NODE_PATH+'/')('playwright'),id=process.argv[2],porta=8900+Math.floor(Math.random()*90),sv=spawn('python3',['-m','http.server',porta],{stdio:'ignore'});await new Promise(r=>setTimeout(r,800));const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
try{const p=await b.newPage({viewport:{width:1700,height:1100},reducedMotion:'reduce'});await p.goto(`http://localhost:${porta}/completa/index.html${id?'?moto='+id:''}`);await p.waitForFunction(()=>window.completa?.tem.extras,null,{timeout:60000});
  await p.addStyleTag({content:'html,body,#palco{background:none!important}#palco>:not(canvas){display:none!important}'});
  await p.evaluate(id=>{const c=window.completa;if(!id)for(const q of COMPLETA.pecas)if(q.sis==='carenagens')c.ocultas.add(q.id);c.refaz();c.enquadra({rapido:true,margens:[60,60,170,60],dir:[.6,.24,.9]})},id);await p.waitForTimeout(1500);await p.locator('#tela').screenshot({path:`/tmp/foto-completa-${id||'entrada'}.png`,omitBackground:true})}finally{await b.close();sv.kill()}
execFileSync('python3',['-c',`from PIL import Image
import os
i=Image.open('/tmp/foto-completa-${id||'entrada'}.png');a=i.getchannel('A').point(lambda a:max(0,round((a-9)*255/246)));i.putalpha(a);i=i.crop(a.getbbox());i.thumbnail((940,900));os.makedirs('completa/fotos',exist_ok=True);i.save('completa/fotos/${id||'entrada'}.webp',quality=88);print(i.size)`],{stdio:'inherit'});
