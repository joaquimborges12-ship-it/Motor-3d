'use strict';
/* A fila de nomes das áreas, no celular com uma moto aberta: rola de lado (topo.css). Aqui ela nasce com o nome da área aberta à vista, e o lado que tem mais nomes termina num degradê. */
(()=>{const f=document.querySelector('.areas');if(!f)return;
  const lados=()=>{const m=f.scrollWidth-f.clientWidth;f.classList.toggle('mais-esq',m>1&&f.scrollLeft>1);f.classList.toggle('mais-dir',m>1&&f.scrollLeft<m-1)};
  /* a posição de abertura: a área aberta no meio, até onde a fila deixa; desvio = um pouco para o lado */
  const meio=(desvio=0)=>{const a=f.querySelector('[aria-current]');f.scrollLeft=0;if(a){const x=a.getBoundingClientRect(),c=f.getBoundingClientRect();f.scrollLeft=x.left+x.width/2-c.left-c.width/2+desvio;const y=a.getBoundingClientRect(),m=f.scrollWidth-f.clientWidth;return y.left-c.left>=(f.scrollLeft>1?26:0)&&c.right-y.right>=(f.scrollLeft<m-1?26:0)}return true};
  /* quanto falta para a borda cortar um nome pelo meio, para se ver que continua: 0 = corta bem */
  const corte=()=>{const c=f.getBoundingClientRect(),m=f.scrollWidth-f.clientWidth,l=[...f.children].map(a=>a.getBoundingClientRect());let n=0;
    for(const [tem,p] of [[f.scrollLeft<m-1,c.right-14],[f.scrollLeft>1,c.left+14]])if(tem){const a=l.find(r=>r.left<p&&r.right>p);n+=a?Math.max(0,Math.abs((p-a.left)/a.width-.5)-.22):1}return n};
  const mostra=()=>{f.style.columnGap='';if(f.scrollWidth>f.clientWidth+1){let melhor=[9];
      busca:for(const d of [0,-8,8,-16,16,-24,24,-32,32,-40,40])for(const g of [20,19,21,18,22,17,23,16,24]){f.style.columnGap=g+'px';if(!meio(d))continue;const n=corte();if(n<melhor[0]-.01)melhor=[n,g,d];if(!n)break busca}
      f.style.columnGap=(melhor[1]||20)+'px';meio(melhor[2])}lados()};
  f.addEventListener('scroll',lados,{passive:true});mostra();
  /* o nome da moto entra depois e muda a largura da fila; depois que a pessoa mexe, a posição é dela */
  let dela=false;for(const e of ['pointerdown','focusin'])f.addEventListener(e,()=>{dela=true});
  const o=new ResizeObserver(()=>dela?lados():mostra());o.observe(f);document.fonts?.ready.then(()=>dela||mostra());
  /* na área Motor quem marca o nome é moto.js */
  new MutationObserver(()=>dela||mostra()).observe(f,{subtree:true,attributes:true,attributeFilter:['aria-current']})})();
