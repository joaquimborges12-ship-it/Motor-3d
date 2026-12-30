import json,base64,sys,numpy as np,manifold3d as m3
from manifold3d import Manifold,Mesh,CrossSection
def le(moto):
    U=json.load(open(f'{sys.argv[1]}/U{moto}.json'));P={}
    for u in U:
        for m in u['ms']:
            g=m['geo'];p=np.frombuffer(base64.b64decode(g['p']),'<f4').reshape(-1,3).astype(float);e=np.array(m['m']).reshape(4,4).T
            q=p@e[:3,:3].T+e[:3,3];v=np.stack([q[:,2],q[:,1],-q[:,0]],1)
            i=np.frombuffer(base64.b64decode(g['i']),'<u4').reshape(-1,3).astype(np.int64)
            if np.linalg.det(np.array([[0,0,1],[0,1,0],[-1,0,0]])@e[:3,:3])<0:i=i[:,::-1]
            c=np.frombuffer(base64.b64decode(g['c']),'<f4').reshape(-1,3);a=np.frombuffer(base64.b64decode(g['a']),'<f4').reshape(-1,4)
            P[m['id']]=dict(v=v,i=i,c=c,a=a,u=u)
    return P
def solido(v,i,tol=1e-3):
    """malha -> sólido: solda vértices, separa em cascas e une"""
    k=np.round(np.asarray(v,float)/tol).astype(np.int64);u,inv=np.unique(k,axis=0,return_inverse=True);inv=inv.reshape(-1);t=inv[np.asarray(i)]
    t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])];w=(u*tol).astype(np.float32)
    m=Manifold(Mesh(w,t.astype(np.uint32)));return m
ST,CT=np.sin(np.radians(10)),np.cos(np.radians(10))
Mx=lambda R,t=(0,0,0):np.hstack([np.array(R,float),np.array(t,float).reshape(3,1)])
# quadro do cilindro: s ao longo, h para cima, z para a direita -> moto
QC=Mx([[CT,-ST,0],[ST,CT,0],[0,0,1]]);IQ=Mx([[CT,ST,0],[-ST,CT,0],[0,0,1]])
pra=lambda m:m.transform(QC); de=lambda m:m.transform(IQ)
def cil(a,b,r,r2=None,n=48):
    a,b=np.array(a,float),np.array(b,float);d=b-a;L=np.linalg.norm(d);w=d/L;t=np.array([1,0,0]) if abs(w[0])<.8 else np.array([0,1,0]);u=np.cross(t,w);u/=np.linalg.norm(u);v=np.cross(w,u)
    return Manifold.cylinder(L,r,r if r2 is None else r2,n).transform(Mx(np.stack([u,v,w],1),a))
def torno(o,d,perf,n=64):
    """perf: [(raio, ao longo de d)] fechado no eixo"""
    o=np.array(o,float);w=np.array(d,float);w/=np.linalg.norm(w);t=np.array([1,0,0]) if abs(w[0])<.8 else np.array([0,1,0]);u=np.cross(t,w);u/=np.linalg.norm(u);v=np.cross(w,u)
    p=np.array(perf,float);a=np.sum(p[:,0]*np.roll(p[:,1],-1)-np.roll(p[:,0],-1)*p[:,1])
    if a<0:p=p[::-1]
    return Manifold.revolve(CrossSection([p.tolist()]),n).transform(Mx(np.stack([u,v,w],1),o))
def caixa(a,b): a,b=np.minimum(a,b),np.maximum(a,b);return Manifold.cube((np.array(b)-np.array(a)).tolist()).translate(np.array(a).tolist())
def uniao(l): return Manifold.batch_boolean([x for x in l],m3.OpType.Add)
def poli(p): 
    p=np.array(p,float);a=np.sum(p[:,0]*np.roll(p[:,1],-1)-np.roll(p[:,0],-1)*p[:,1]);return CrossSection([(p if a>0 else p[::-1]).tolist()])
def arred(cs,r,n=8): return cs.offset(-r,m3.JoinType.Round,2,4*n).offset(2*r,m3.JoinType.Round,2,4*n).offset(-r,m3.JoinType.Round,2,4*n)
def exz(cs,z0,z1): return cs.extrude(z1-z0).translate((0,0,z0))            # contorno (x,y), de z0 a z1
def exs(cs,s0,s1): # contorno (z,h), estendido ao longo de s
    return cs.extrude(s1-s0).transform(Mx([[0,0,1],[0,1,0],[-1,0,0]],(s0,0,0))) if False else cs.extrude(s1-s0).transform(Mx([[0,0,1],[1,0,0],[0,1,0]],(s0,0,0)))  # contorno (h,z)
def b64(a): return base64.b64encode(a.tobytes()).decode()
def malha(m): 
    q=m.to_mesh();return np.array(q.vert_properties)[:,:3].astype(float),np.array(q.tri_verts).astype(np.int64)
def geo(v,t,c,a,quina=32):
    """normais por canto, com quina viva acima de `quina` graus; volta no formato do site (X=-z, Y=y, Z=x)"""
    A,B,C=v[t[:,0]],v[t[:,1]],v[t[:,2]];n=np.cross(B-A,C-A);ar=np.linalg.norm(n,axis=1);k=ar>1e-9;t=t[k];n=n[k];ar=ar[k];nf=n/ar[:,None]
    # agrupa cantos por vértice
    ci=t.reshape(-1);fi=np.repeat(np.arange(len(t)),3);o=np.argsort(ci,kind='stable');cs=np.cos(np.radians(quina));N=np.zeros((len(ci),3))
    ini=np.searchsorted(ci[o],np.arange(len(v)+1))
    ang=np.zeros(len(ci));
    for j in range(3):
        p=v[t[:,j]];x=v[t[:,(j+1)%3]]-p;y=v[t[:,(j+2)%3]]-p;ang[j::3]=np.arccos(np.clip((x*y).sum(1)/(np.linalg.norm(x,axis=1)*np.linalg.norm(y,axis=1)+1e-12),-1,1))
    for i in range(len(v)):
        g=o[ini[i]:ini[i+1]]
        if len(g)==0:continue
        nn=nf[fi[g]];d=nn@nn.T>cs;N[g]=(d*(ang[g])[None,:])@nn
    N/=np.linalg.norm(N,axis=1)[:,None]+1e-12
    pv=v[ci];key=np.round(np.hstack([pv,N])*1000).astype(np.int64);_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True);p=pv[ix];q=N[ix];n_=len(p)
    S=lambda x:np.stack([-x[:,2],x[:,1],x[:,0]],1).astype('<f4')
    return dict(p=b64(S(p)),q=b64(S(q)),c=b64(np.tile(np.array(c,'<f4'),(n_,1))),a=b64(np.tile(np.array(a,'<f4'),(n_,1))),o=b64(np.full(n_,235,'<f4')),i=b64(inv.reshape(-1).astype('<u4')))
I4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]
def grava(nome,itens):
    """itens: [(id,x,n,Manifold,cor,acab,off)] ou unidades U prontas"""
    U=[]
    for it in itens:
        if isinstance(it,dict):U.append(it);continue
        i,x,n,m,c,a,off=it;v,t=malha(m);U.append(dict(k=i,x=x,n=n,off=off,ms=[dict(id=i,g=i,m=I4,eixo=0,geo=geo(v,t,c,a))]))
    json.dump(U,open(f'/tmp/t/{nome}.json','w'));return U
