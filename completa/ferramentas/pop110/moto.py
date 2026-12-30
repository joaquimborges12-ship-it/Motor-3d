"""Lê e grava malhas no formato das Carenagens (posições em passos de 0,05 mm, em volta de (660,560,0)). x para a frente, y para cima, z para a direita, em mm."""
import json,re,zlib,base64,numpy as np
CENTRO=np.array([660.,560.,0.]);TIPO={'p':'<i2','q8':'i1','q16':'<i2','a':'u1','i2':'<u2','i4':'<u4','u':'<i2'}
def abre(arq):
    s=open(arq,encoding='utf8').read();d=json.loads(s[s.index('={')+1:].rstrip().rstrip(';'));b=zlib.decompress(base64.b64decode(d['bin']),-15);b=np.frombuffer(b,'u1')
    def le(de,n,k,t):
        T=np.dtype(t);L=T.itemsize;r=b[de:de+n*k*L].reshape(L,n*k).T.copy();o=r.reshape(-1).view(T).reshape(k,n);return np.cumsum(o.astype(np.int64),1).astype(T).T
    M={}
    for p in d['pecas']:
        n=p['n'];M[p['id']]=dict(v=le(p['p'],n,3,'<i2')/20+CENTRO,q=le(p['q'],n,3,'<i2')/16000 if p.get('nf') else le(p['q'],n,3,'i1')/127,a=le(p['a'],n,1,'u1')[:,0],
            i=le(p['i'],p['t'],1,'<u2' if p['w']==2 else '<u4').reshape(-1,3).astype(np.int64),mat=p['mat'],u=le(p['u'],n,2,'<i2')/p.get('eu',20) if 'u' in p else None,eu=p.get('eu',20))
    return M
def abre_motor(arq,x):
    """uma peça de completa/.../motor.js já no lugar da moto: lista de (acabamento, v, i)"""
    s=open(arq,encoding='utf8').read();d=json.loads(s[s.index('={')+1:].rstrip().rstrip(';'));b=np.frombuffer(zlib.decompress(base64.b64decode(d['bin']),-15),'u1');S=[]
    def le(de,n,k,t):T=np.dtype(t);L=T.itemsize;r=b[de:de+n*k*L].reshape(L,n*k).T.copy();return np.cumsum(r.reshape(-1).view(T).reshape(k,n).astype(np.int64),1).astype(T).T
    for p in d['pecas']:
        if p['x']!=x:continue
        f=d['formas'][p['f']];v=(le(f['p'],f['n'],3,'<i2').astype(float)+32767)*f['e']+f['m'];m=np.array(p['m'],float).reshape(4,3);v=v@m[:3]+m[3];c=le(f['c'],f['n'],1,'u1')[:,0];i=le(f['i'],f['t'],1,'<u2' if f['w']==2 else '<u4').reshape(-1,3).astype(np.int64)
        for k in np.unique(c[i[:,0]]):
            t=i[c[i[:,0]]==k];u,j=np.unique(t,return_inverse=True);S.append((d['paleta'][k],v[u],j.reshape(-1,3)))
    return S
def grava(arq,var,M):
    blocos=[];onde=0
    def g(x,t):
        nonlocal onde
        x=np.asarray(x);x=x[:,None] if x.ndim==1 else x;T=np.dtype(t);y=np.diff(np.concatenate([np.zeros((1,x.shape[1]),np.int64),x.astype(np.int64)]),axis=0).T.reshape(-1).astype(np.int64)
        y=(y&((1<<(8*T.itemsize))-1)).astype('<u%d'%T.itemsize);r=y.view('u1').reshape(-1,T.itemsize).T.tobytes();blocos.append(r);e=onde;onde+=len(r);return e
    P=[]
    for n,m in M.items():
        v,i=m['v'],m['i'];w=2 if len(v)<65536 else 4;q=dict(id=n,mat=m['mat'],n=len(v),t=i.size,w=w,p=g(np.round((v-CENTRO)*20),'<i2'),q=g(np.round(m['q']*127),'i1'),a=g(m['a'] if m.get('a') is not None else np.full(len(v),235),'u1'))
        if m.get('u') is not None:q['u']=g(np.round(m['u']*m['eu']),'<i2');q['eu']=m['eu']
        q['i']=g(i.reshape(-1),'<u2' if w==2 else '<u4');P.append(q)
    c=zlib.compressobj(9,zlib.DEFLATED,-15);b=c.compress(b''.join(blocos))+c.flush()
    open(arq,'w').write('window.'+var+'='+json.dumps(dict(pecas=P,bin=base64.b64encode(b).decode()),separators=(',',':'))+';\n');print(arq,len(P),'malhas',sum(p['t'] for p in P)//3,'triângulos',round(len(b)*4/3e6,2),'MB')
