"""Peças de desenho das malhas desta tela: sólidos (manifold3d), tubos, molas, chapas, e as normais com quina viva."""
import numpy as np,manifold3d as m3
from manifold3d import Manifold,Mesh,CrossSection
def base(d):
    w=np.array(d,float);w/=np.linalg.norm(w);t=np.array([1.,0,0]) if abs(w[0])<.8 else np.array([0,1.,0]);u=np.cross(t,w);u/=np.linalg.norm(u);return u,np.cross(w,u),w
def leva(m,u,v,w,o): return m.transform(np.hstack([np.stack([u,v,w],1),np.array(o,float).reshape(3,1)]))
def cil(a,b,r,r2=None,n=32):
    a,b=np.array(a,float),np.array(b,float);return leva(Manifold.cylinder(np.linalg.norm(b-a),r,r if r2 is None else r2,n),*base(b-a),a)
def cz(x,y,z0,z1,r,n=32): return Manifold.cylinder(z1-z0,r,r,n).translate((x,y,z0))
def bola(p,r,n=16): return Manifold.sphere(r,n).translate(tuple(map(float,p)))
def caixa(a,b): a,b=np.minimum(a,b),np.maximum(a,b);return Manifold.cube((np.array(b,float)-np.array(a,float)).tolist()).translate(np.array(a,float).tolist())
def uniao(*l): return Manifold.batch_boolean([y for x in l for y in (x if isinstance(x,list) else [x])],m3.OpType.Add)
def poli(p):
    p=np.array(p,float);a=np.sum(p[:,0]*np.roll(p[:,1],-1)-np.roll(p[:,0],-1)*p[:,1]);return CrossSection([(p if a>0 else p[::-1]).tolist()])
def arred(cs,r,n=6): return cs.offset(-r,m3.JoinType.Round,2,4*n).offset(2*r,m3.JoinType.Round,2,4*n).offset(-r,m3.JoinType.Round,2,4*n)
def chapa(p,z0,z1,r=0,furos=()):
    """contorno em (x,y), espessura em z; furos: (x,y,raio)"""
    c=poli(p)
    if r:c=arred(c,r)
    for x,y,q in furos:c-=CrossSection.circle(q,24).translate((x,y))
    return c.extrude(z1-z0).translate((0,0,z0))
def tira(p,l,z0,z1,furos=()):
    """chapa estreita que segue os pontos (x,y), com pontas redondas"""
    c=CrossSection.batch_hull([CrossSection.circle(l/2,20).translate(tuple(map(float,q))) for q in p[:2]])
    for a,b in zip(p[1:],p[2:]):c+=CrossSection.batch_hull([CrossSection.circle(l/2,20).translate(tuple(map(float,q))) for q in (a,b)])
    for x,y,q in furos:c-=CrossSection.circle(q,20).translate((x,y))
    return c.extrude(z1-z0).translate((0,0,z0))
def suave(P,passo=6.):
    """curva que passa por todos os pontos (Catmull-Rom centrípeta), com pontos a cada `passo` mm"""
    P=np.array(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(Q)-2):
        p0,p1,p2,p3=Q[i-1:i+3];t0=0;t1=t0+max(1e-6,np.linalg.norm(p1-p0))**.5;t2=t1+max(1e-6,np.linalg.norm(p2-p1))**.5;t3=t2+max(1e-6,np.linalg.norm(p3-p2))**.5
        for t in np.linspace(t1,t2,max(2,int(np.linalg.norm(p2-p1)/passo)+1))[:-1]:
            a=(t1-t)/(t1-t0)*p0+(t-t0)/(t1-t0)*p1;b=(t2-t)/(t2-t1)*p1+(t-t1)/(t2-t1)*p2;c=(t3-t)/(t3-t2)*p2+(t-t2)/(t3-t2)*p3
            d=(t2-t)/(t2-t0)*a+(t-t0)/(t2-t0)*b;e=(t3-t)/(t3-t1)*b+(t-t1)/(t3-t1)*c;o.append((t2-t)/(t2-t1)*d+(t-t1)/(t2-t1)*e)
    return np.array(o+[P[-1]])
def curva(P,raios=0,passo=5.):
    """linha quebrada com cantos arredondados (tubo dobrado em máquina). raios: um número ou um por canto"""
    P=[np.array(p,float) for p in P];o=[P[0]]
    for k in range(1,len(P)-1):
        a,b,c=P[k-1],P[k],P[k+1];u=(a-b)/np.linalg.norm(a-b);w=(c-b)/np.linalg.norm(c-b);ang=np.arccos(np.clip(u@w,-1,1));R=raios if np.isscalar(raios) else raios[k-1]
        if ang>3.1 or R<=0:o.append(b);continue
        d=min(R/np.tan(ang/2),.48*np.linalg.norm(a-b),.48*np.linalg.norm(c-b));R=d*np.tan(ang/2);m=(u+w)/np.linalg.norm(u+w);C=b+m*R/np.sin(ang/2);p,q=b+u*d-C,b+w*d-C;f=np.pi-ang;n=max(3,int(f*R/passo)+1)
        for t in np.linspace(0,1,n+1):o.append(C+(np.sin((1-t)*f)*p+np.sin(t*f)*q)/np.sin(f))
    o.append(P[-1]);o=np.array(o);k=np.r_[True,np.linalg.norm(np.diff(o,axis=0),axis=1)>.05];return o[k]
def varre(L,perfil,fecha=True):
    """varre um contorno (função t->pontos [n,2], ou pontos fixos) pela linha L, sem torcer; devolve sólido"""
    L=np.array(L,float);n=len(L);T=np.gradient(L,axis=0);T/=np.linalg.norm(T,axis=1)[:,None]
    # eixo de cima: o mais perto do vertical, levado de ponto em ponto
    u=np.cross([0,1,0],T[0]);u=u if np.linalg.norm(u)>.2 else np.cross([1,0,0],T[0]);V=[]
    s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))];s/=s[-1]
    for k in range(n):
        u=u-T[k]*(u@T[k]);u/=np.linalg.norm(u);w=np.cross(T[k],u);p=np.array(perfil(s[k]) if callable(perfil) else perfil,float);V.append(L[k]+p[:,:1]*u+p[:,1:]*w)
    m=len(V[0]);V=np.concatenate(V);F=[]
    for k in range(n-1):
        for j in range(m):a,b=k*m+j,k*m+(j+1)%m;F+=[[a,b,b+m],[a,b+m,a+m]]
    V=np.vstack([V,V[:m].mean(0),V[-m:].mean(0)]);c0,c1=n*m,n*m+1
    for j in range(m):F+=[[c0,(j+1)%m,j],[c1,(n-1)*m+j,(n-1)*m+(j+1)%m]]
    M=Manifold(Mesh(V.astype(np.float32),np.array(F,np.uint32)))
    if M.status()!=m3.Error.NoError:raise Exception('varre: '+str(M.status()))
    return M if M.volume()>0 else Manifold(Mesh(V.astype(np.float32),np.array(F,np.uint32)[:,::-1]))
def roda(r,n=16,ry=None): a=np.arange(n)*2*np.pi/n;return np.stack([r*np.cos(a),(ry or r)*np.sin(a)],1)
def ret(l,h,r,n=4):
    """retângulo l (de lado) por h (para cima) com cantos redondos"""
    o=[]
    for k,(sx,sy) in enumerate(((1,1),(-1,1),(-1,-1),(1,-1))):
        for j in range(n+1):a=np.pi/2*(k+j/n);o.append((sx*(l/2-r)+r*np.cos(a),sy*(h/2-r)+r*np.sin(a)))
    return np.array(o)
def tubo(P,r,n=16,dentro=0,suav=False,raio=0,passo=5.):
    L=suave(P,passo) if suav else curva(P,raio,passo);m=varre(L,roda(r,n))
    if dentro:
        e=L.copy();e[0]-=(L[1]-L[0])/np.linalg.norm(L[1]-L[0])*3;e[-1]+=(L[-1]-L[-2])/np.linalg.norm(L[-1]-L[-2])*3;m=m-varre(e,roda(dentro,n))
    return m
def mola(a,b,r,f,voltas,n=6,pontas=8,passos=14):
    """mola de puxar: arame de raio f, com as duas pontas retas no eixo"""
    a,b=np.array(a,float),np.array(b,float);u,v,w=base(b-a);C=np.linalg.norm(b-a);l=C-2*pontas;t=np.linspace(0,1,int(voltas*passos)+1)
    q=[a,a+w*pontas*.55]+[a+w*(pontas+l*x)+r*(u*np.cos(2*np.pi*voltas*x)+v*np.sin(2*np.pi*voltas*x)) for x in t]+[b-w*pontas*.55,b];return varre(np.array(q),roda(f,n))
def paraf(p,d,L,r,cab=None,h=None,flange=True):
    """parafuso sextavado: p = debaixo da cabeça, d = para onde a cabeça aponta, L = comprimento da rosca"""
    p=np.array(p,float);d=np.array(d,float);d/=np.linalg.norm(d);cab=cab or r*1.75;h=h or r*1.3;m=cil(p-d*L,p+d*.1,r,n=16)+cil(p,p+d*h,cab,n=6)
    return m+cil(p,p+d*1.6,cab*1.22,n=24) if flange else m
def porca(p,d,r,h=None): p=np.array(p,float);d=np.array(d,float);d/=np.linalg.norm(d);h=h or r*1.6;return cil(p,p+d*h,r*1.85,n=6)+cil(p,p+d*1.4,r*2.2,n=24)
def solido(v,i,tol=1e-3):
    k=np.round(np.asarray(v,float)/tol).astype(np.int64);u,inv=np.unique(k,axis=0,return_inverse=True);t=inv.reshape(-1)[np.asarray(i)];t=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]
    m=Manifold(Mesh((u*tol).astype(np.float32),t.astype(np.uint32)));return m if m.volume()>=0 else Manifold(Mesh((u*tol).astype(np.float32),t[:,::-1].astype(np.uint32)))
def malha(m): q=m.to_mesh();return np.array(q.vert_properties)[:,:3].astype(float),np.array(q.tri_verts).astype(np.int64)
def normais(v,t,quina=35):
    A,B,C=v[t[:,0]],v[t[:,1]],v[t[:,2]];n=np.cross(B-A,C-A);ar=np.linalg.norm(n,axis=1);k=ar>1e-9;t=t[k];nf=n[k]/ar[k][:,None]
    ci=t.reshape(-1);fi=np.repeat(np.arange(len(t)),3);o=np.argsort(ci,kind='stable');cs=np.cos(np.radians(quina));N=np.zeros((len(ci),3));ini=np.searchsorted(ci[o],np.arange(len(v)+1));ang=np.zeros(len(ci))
    for j in range(3):
        p=v[t[:,j]];x=v[t[:,(j+1)%3]]-p;y=v[t[:,(j+2)%3]]-p;ang[j::3]=np.arccos(np.clip((x*y).sum(1)/(np.linalg.norm(x,axis=1)*np.linalg.norm(y,axis=1)+1e-12),-1,1))
    for i in range(len(v)):
        g=o[ini[i]:ini[i+1]]
        if len(g):N[g]=((nf[fi[g]]@nf[fi[g]].T>cs)*ang[g][None,:])@nf[fi[g]]
    N/=np.linalg.norm(N,axis=1)[:,None]+1e-12;pv=v[ci];key=np.round(np.hstack([pv,N])*1000).astype(np.int64);_,ix,inv=np.unique(key,axis=0,return_index=True,return_inverse=True)
    return pv[ix],N[ix],inv.reshape(-1,3)
