/* Som do motor, calculado aqui mesmo (não é gravação).
   Segue um motor de quatro tempos: cada cilindro faz uma explosão a cada duas voltas. No motor de dois cilindros os dois soltam
   os gases no mesmo cano, cada um na sua hora (atrasos: em que ângulo do primeiro começa o ciclo de cada um).
   Usa as tabelas do próprio modelo: quando a válvula de escape abre, a pressão que sobrou no cilindro
   sai de uma vez, bate e volta dentro do cano e passa pelo silencioso.
   Somam-se a admissão, a batida das válvulas e o barulho das engrenagens e correntes. */
(function(){
'use strict';
const RPMS=[1000,1400,2000,2900,4100,5800,8500];
function sorteio(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/2147483648-1}}
const tab=(t,g)=>{const x=((g%720)+720)%720/3,i=x|0;return t[i]+(t[i<240?i+1:240]-t[i])*(x-i)};

// Filtro de segunda ordem: 'pb' deixa passar os graves, 'pa' os agudos, 'fx' só uma faixa.
function filtro(tipo,f,q,fs){const w=2*Math.PI*Math.min(f,fs*.45)/fs,a=Math.sin(w)/(2*q),c=Math.cos(w),n=1+a;let b0,b1,b2;
  if(tipo==='pb'){b0=(1-c)/2/n;b1=(1-c)/n;b2=b0}else if(tipo==='pa'){b0=(1+c)/2/n;b1=-(1+c)/n;b2=b0}else{b0=a/n;b1=0;b2=-a/n}
  const a1=-2*c/n,a2=(1-a)/n;let x1=0,x2=0,y1=0,y2=0;
  return x=>{const y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;return y}}

// Calcula alguns ciclos em uma rotação. O fim emenda no começo, para tocar em repetição.
function ciclos(rpm,fs,T,atrasos=[0]){
  const f0=rpm/120, n=Math.max(8,Math.round((rpm<1500?1.3:.8)*f0)), tam=Math.round(n/f0*fs), out=new Float32Array(tam), rnd=sorteio(rpm*7+3);
  const carga=.35+.65*Math.min(1,rpm/6000), lenta=Math.max(0,1-(rpm-1000)/2500);
  const forca=[];for(let i=0;i<n;i++)forca.push(1+rnd()*(.05+.13*lenta));    // nenhuma explosão sai igual à outra
  const fase=[];for(let i=0;i<n;i++)fase.push(rnd()*(1.5+5*lenta));
  // cano de escape: ida e volta do pulso; a ponta aberta devolve o pulso invertido
  const vai=Math.round(fs*2*.95/480), cano=new Float32Array(vai);let ic=0,rb=0;
  const caixa=Math.round(fs*2*.33/430), eco=new Float32Array(caixa);let ie=0;
  const s1=filtro('pb',1150+rpm*.09,.8,fs),s2=filtro('pb',2100+rpm*.1,.6,fs),g1=filtro('pa',48,.7,fs),corpo=filtro('fx',230,1.4,fs),ronco=filtro('fx',540,1.6,fs),adm=filtro('fx',330,1.8,fs),
    jato=filtro('pb',1700,.6,fs),valv=filtro('fx',3300,3,fs),valv2=filtro('fx',2100,3,fs),engr=filtro('fx',1500+rpm*.12,1.1,fs);
  let antA=0;const ant=atrasos.map(()=>0),dg=720*n/tam, antes=Math.round(fs*.3);
  const fechaA=[235,20],amortece=Math.exp(-1/(fs*.0016));let bate=0;
  for(let j=-antes;j<tam;j++){          // o começo só enche o cano e não é guardado
    const i=(j+tam)%tam,ang=dg*.5;let pulso=0,jatoS=0,A=0;
    atrasos.forEach((atraso,c)=>{const g=(i*dg-atraso+720*n)%(720*n),k=Math.min(n-1,g/720|0),gc=g-k*720+fase[k]*Math.sin(Math.PI*(g/720-k)),F=forca[k];
      const sobra=Math.max(0,tab(T.PR,gc)-1.05), le=tab(T.LE,gc), la=tab(T.LA,gc);
      const jatoG=le*Math.sqrt(sobra)*F*carga, empurra=le*Math.max(0,-Math.sin(gc*Math.PI/180))*.16*(gc>540||gc<20?1:0);
      const Q=jatoG+empurra+rnd()*.1*(jatoG+empurra);
      pulso+=(Q-ant[c])*fs/9000;ant[c]=Q;jatoS+=jatoG;                     // o som é a mudança da vazão
      A+=la*Math.max(0,Math.sin(gc*Math.PI/180))*(.4+.6*carga);
      if(Math.abs(gc-fechaA[0])<ang||Math.abs(gc-fechaA[1])<ang)bate=1});
    const volta=cano[ic];rb+=.42*(volta-rb);const p=pulso-.62*rb;cano[ic]=p;ic=ic+1<vai?ic+1:0;
    const e=eco[ie],m=p+.45*e;eco[ie]=m;ie=ie+1<caixa?ie+1:0;
    let y=s2(s1(m-.5*e));y=.55*y+1.15*corpo(y)+.9*ronco(y)+.10*jato(rnd()*jatoS);
    const da=(A-antA)*fs/9000;antA=A;
    y+=.75*adm(da+rnd()*.05*A);
    bate*=amortece;
    const t=rnd()*bate;y+=(.13+.10*lenta)*(valv(t)+valv2(t))*.5+.035*(.4+rpm/5000)*engr(rnd());
    const o=g1(y);if(j>=0)out[j]=o}
  // iguala o volume e arredonda os picos, como o silencioso faz
  let s=0;for(const x of out)s+=x*x;const r=.2/Math.sqrt(s/tam);for(let i=0;i<tam;i++)out[i]=Math.tanh(out[i]*r*1.25)*.8;
  const nf=Math.round(fs*.004);for(let i=0;i<nf;i++){const q=i/nf,d=out[0]-out[tam-1];out[tam-nf+i]+=d*q*q*.5;out[nf-1-i]-=d*q*q*.5}
  return out}

function partida(fs){const n=Math.round(fs*.85),o=new Float32Array(n),r=sorteio(11),f=filtro('fx',1250,1.2,fs);let a=0;
  for(let i=0;i<n;i++){const t=i/fs,c=.5+.5*Math.cos(2*Math.PI*7*t),h=300-55*c;a+=h/fs;const env=Math.min(1,t/.03)*Math.min(1,(.85-t)/.2);
    let y=0;for(let k=1;k<7;k++)y+=Math.sin(2*Math.PI*a*k)/k;o[i]=env*(.09*y*(.6+.4*c)+.35*f(r()))}return o}

window.SomMotor={RPMS,ciclos,cria(T,atrasos){
  const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;const c=new C(),fs=c.sampleRate;
  const geral=c.createGain(),lim=c.createDynamicsCompressor();geral.gain.value=0;geral.connect(lim).connect(c.destination);
  const buf=d=>{const b=c.createBuffer(1,d.length,fs);b.getChannelData(0).set(d);return b};
  // Cada rotação é calculada em um intervalo, para a página não travar.
  const vozes=RPMS.map(r=>({r,s:c.createBufferSource(),g:c.createGain()}));let k=0;
  (function proxima(){const v=vozes[k++];if(!v)return;v.s.buffer=buf(ciclos(v.r,fs,T,atrasos));v.s.loop=true;v.s.connect(v.g).connect(geral);v.s.start();setTimeout(proxima,0)})();
  vozes.forEach(v=>v.g.gain.value=0);
  const bp=buf(partida(fs));
  return{c,saida:lim,
    arranca(){const s=c.createBufferSource(),g=c.createGain();g.gain.value=1.1;s.buffer=bp;s.connect(g).connect(lim);s.start()},
    // Mistura as dois sons vizinhos da rotação pedida e acerta o tom de cada uma.
    poe(rpm,vol){const t=c.currentTime,x=Math.max(RPMS[0]*.45,rpm);let i=0;while(i<RPMS.length-2&&x>RPMS[i+1])i++;
      const q=Math.min(1,Math.max(0,Math.log(x/RPMS[i])/Math.log(RPMS[i+1]/RPMS[i])));
      vozes.forEach((v,k)=>{v.s.playbackRate.setTargetAtTime(x/v.r,t,.03);v.g.gain.setTargetAtTime(k===i?Math.cos(q*Math.PI/2):k===i+1?Math.sin(q*Math.PI/2):0,t,.03)});
      geral.gain.setTargetAtTime(vol*(.45+.55*Math.min(1,rpm/7000)),t,.04)}}}};
})();
