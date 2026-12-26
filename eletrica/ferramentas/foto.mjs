// Foto da moto transparente. Uso, na pasta do site: node eletrica/ferramentas/foto.mjs (a da página inicial, fotos/entrada.webp) ou foto.mjs biz125 (a da janela Trocar moto, fotos/biz125.webp: de lado, com os plásticos na cor escrita em motos.js)
import {createRequire} from 'node:module';import {createServer} from 'node:http';import {readFile,mkdir,writeFile} from 'node:fs/promises';import {extname,join} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'),tipo={'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.woff2':'font/woff2'};
const s=createServer(async(q,r)=>{const f=q.url.split('?')[0];try{const b=await readFile(join(process.cwd(),f));r.writeHead(200,{'content-type':tipo[extname(f)]||''});r.end(b)}catch{r.writeHead(404);r.end()}}).listen(8130);
const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']}),p=await b.newPage({viewport:{width:1000+440,height:900+64}});
await p.addInitScript(()=>{window.PARADO=1});await p.emulateMedia({reducedMotion:'reduce'});await p.goto('http://localhost:8130/eletrica/index.html?moto='+(process.argv[2]||'pop110'));await p.waitForFunction(()=>window.eletrica?.cena,null,{timeout:15000});
const url=await p.evaluate(async daTroca=>{await eletrica.pronta;const c=eletrica.cena,m=daTroca&&MOTOS_ELETRICA.find(m=>m.id===daTroca);
  if(m){c.forcaFundo=1.5;if(m.cor)c.pintaPlasticos(m.cor,m.pintada.split(' '));if(m.preta)c.pintaPlasticos('#1d1f21',m.preta.split(' '))}else c.forcaFundo=1.1;c.enquadra(null,{dir:m?[.35,.12,1]:[.75,.2,.8],rapido:true,folga:1});c.orb.update();c.desenha();
  /* corta o vazio em volta */
  const o=document.createElement('canvas'),x=o.getContext('2d'),t=c.render.domElement,W=t.width,H=t.height;o.width=W;o.height=H;x.drawImage(t,0,0);const d=x.getImageData(0,0,W,H).data;let a=W,b=0,e=H,f=0;for(let i=3;i<d.length;i+=4)if(d[i]>12){const n=(i-3)/4,q=n%W,w=n/W|0;a=Math.min(a,q);b=Math.max(b,q);e=Math.min(e,w);f=Math.max(f,w)}
  const s=x.getImageData(a,e,b-a+1,f-e+1);o.width=s.width;o.height=s.height;x.putImageData(s,0,0);return o.toDataURL('image/webp',.86)},process.argv[2]);
await mkdir('eletrica/fotos',{recursive:true});await writeFile(`eletrica/fotos/${process.argv[2]||'entrada'}.webp`,Buffer.from(url.split(',')[1],'base64'));await b.close();s.close();
