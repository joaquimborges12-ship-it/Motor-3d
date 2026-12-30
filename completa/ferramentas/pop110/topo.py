from base import *
P=le('125');Q=le('110');D_=5.7                         # curso maior: cilindro 5,7 mm mais comprido
FUND=([.485,.497,.503],[.92,.5,1.,0.]); LISO=([.60,.61,.615],[.94,.4,.75,0.])
S1=lambda p,n:solido(p[n]['v'],p[n]['i'])
mv=lambda m,s=0,h=0,z=0:m.translate((s,h,z))
u_=lambda v:np.array(v,float)/np.linalg.norm(v)
AR=lambda p,r:arred(poli(p),r)
sim=lambda l:[(a,b) for a,b in l]+[(a,-b) for a,b in l[::-1]]
def perto(cs,z0,z1,r,n=5):
    """extrusão com a aresta de z1 (ou z0, se r<0) arredondada: fatias que encolhem"""
    R=abs(r);l=[]
    for i in range(n):
        a,b=i/n*np.pi/2,(i+1)/n*np.pi/2;e=R*(1-np.cos((a+b)/2)) if 0 else R*(1-np.cos(b));z=R*(1-np.sin(a)) if 0 else R*np.sin(b)
        l.append((e,z))
    base=[cs.extrude(z1-z0-R)]
    return base,l
def macio(cs,z0,z1,r0=0,r1=0,n=6):
    """extrusão ao longo de z com bordas arredondadas (casco entre fatias; só para contornos convexos)"""
    niv=[]
    if r0: niv+=[(z0+r0*(1-np.sin(t)),r0*(1-np.cos(t))) for t in np.linspace(np.pi/2,0,n)][::1]
    else: niv+=[(z0,0)]
    if r1: niv+=[(z1-r1*(1-np.sin(t)),r1*(1-np.cos(t))) for t in np.linspace(0,np.pi/2,n)]
    else: niv+=[(z1,0)]
    pts=[]
    for z,e in niv:
        for p in cs.offset(-e,m3.JoinType.Round,2,32).to_polygons(): pts+=[(x,y,z) for x,y in p]
    return Manifold.hull_points(np.array(pts,dtype=float))
S_=Mx([[0,0,1],[1,0,0],[0,1,0]])                       # contorno (h,z) macio ao longo de s
TA=(np.array([229.,55.,4.]),u_([.40,.90,.17])); TE=(np.array([236.,-55.,15.]),u_([.46,-.74,.49]))
RI=sim([(186,39),(196,55.5),(215.5,60),(235.5,38)])
STUDS=[(29.5,24.),(-29.5,24.),(29.5,-24.),(-29.5,-24.)]; NUTD,NUTE=200.,243.3
RP=sim([(151.9,41.5),(187.5,41.5),(196,57.5),(215.5,62.5),(237,40.5)])
def aleta(pts,s,e=2.2,r=4): return exs(AR(pts,r),s,s+e)
def cabecote():
    b=mv(de(S1(P,'cabecote')),D_)
    R=exz(poli(RP),-54.5,33)+caixa((151.9,-41.5,-60.6),(187.5,41.5,-50))+cil((203,0,-54),(203,0,-90),40.5,n=96)
    e=[]
    e.append(exs(AR([(-47,-66),(47,-66),(47,41),(-47,41)],9),151.9,157.2))              # mesa da junta
    e.append(exs(AR([(-43,-64),(43,-64),(43,37),(-43,37)],8),151.9,192))
    lado=AR(sim([(184,41),(192,60),(214,66),(224,63),(241,41)]),7)
    caixa_=macio(lado,-60,41,3,9)
    e.append(caixa_)
    e.append(torno((203,0,0),(0,0,-1),[(0,40),(46,40),(46,66),(44.5,68),(0,68)],96))      # moldura da tampa redonda da esquerda
    for h in (-33.,34.): e.append(cil((152,h,-67.5),(159,h,-67.5),7)+caixa((152,h-7,-67.5),(159,h+7,-60)))
    # frente: mesa das porcas e aletas em pé
    e.append(exs(AR(sim([(30,-52)])[:1]+[(38,-30),(38,20),(22,34),(-22,34),(-38,20),(-38,-30),(-30,-52)],6),232,NUTE-1.8))
    for z,h in ((-38,24),(-29.5,18),(-14,33),(-5,34),(4,34),(13,33),(24,18),(32,16)): e.append(exz(AR(sim([(236,h),(246.5,h),(250.5,h-4.5)]),1.5),z-1.2,z+1.2))
    for h,z in STUDS[2:]: e.append(cil((225,h,z),(NUTE-1.6,h,z),8.6))
    # admissão e escape
    e.append(cil((176,30,0),(176,62,0),19)+exzh(AR([(-38,-10),(-38,10),(-14,19),(14,19),(38,10),(38,-10),(14,-19),(-14,-19)],5),176,52,62.))
    e.append(cil((174.2,-30,0),(174.2,-54.9,0),20))
    # direita: tubos dos prisioneiros, parede entre eles, bossa da câmara e sede da vela
    e.append(macio(AR([(160,-44),(160,44),(206,44),(209,39),(209,20),(215,15),(217,8),(217,-8),(215,-15),(209,-20),(209,-39),(206,-44)],3),20,43.5,0,3) if 0 else exz(AR([(160,-44),(160,44),(200,42),(200,19),(207,14),(210,8),(210,-8),(207,-14),(200,-19),(200,-42)],2.2),20,43))
    for h,z in STUDS[:2]:
        t=cil((163,h,z+9),(NUTD,h,z+9),12.5)+cil((163,h,z+9),(158,h,z+7),12.5,8); e.append(t)
    e.append(torno((190,-1,40),(.1,.02,1),[(0,-8),(20,-8),(19.6,1),(17.5,6),(13,9.6),(7,11.4),(0,12)]))
    e.append(torno((163,0,30),(.12,0,1),[(0,0),(19,0),(18,9),(14.5,13),(0,13)]))
    # aletas da direita
    for i in range(4): e.append(aleta([(26,30),(27,47-i*.8),(40,49-i),(52,44-i),(58-i*1.2,30),(58-i*1.2,-30),(40,-30),(40,30)],164.5+i*7.6,r=3))
    for i in range(6):
        s=165+i*7.6;a=[-17,-17.5,-21,-22,-20,-17][i]
        e.append(aleta([(a,30),(a,45),(a-8,48-i*.5),(-44,46-i),(-55,34-i),(-57,16),(-57,-30),(-42,-30),(-42,30)],s,r=3))
    e.append(uniao([aleta([(-52,-50),(-52,30),(52,30),(52,-50)],s) for s in (164.5,172.1)]))
    ass=[]
    for o,d in (TA,TE): ass.append(torno(o,d,[(0,-30),(22,-30),(28.5,-12),(31,-7),(31,0),(0,0)],80))   # assentos redondos
    # apoio do sensor de oxigênio, que entra por baixo, na direita
    E=uniao(e)
    cor=(E-R)+(b^R)+cil(VEL0[0]+u_(VEL0[1]-VEL0[0])*9,VEL0[0]+u_(VEL0[1]-VEL0[0])*32,8.5)
    bol=[];par=[]
    for h,z in STUDS[:2]:
        bol.append(cil((NUTD,h,z),(NUTD+18,h,z),10.8)+caixa((NUTD,h-10.8,z),(NUTD+18,h+10.8,z+40)))
        par.append((cil((NUTD-3,h,z),(NUTD+20.5,h,z),13.4)+caixa((NUTD-3,h-13.4,z),(NUTD+20.5,h+13.4,z+14))))
    cor=cor+((uniao(par)-caixa((100,-99,-99),(400,99,11.4)))^macio(AR(sim([(184,41),(192,60),(214,66),(224,63),(241,41)]),7),-60,37.5,0,6))-uniao(bol)-uniao([cil(o,o+d*40,36) for o,d in (TA,TE)])+(uniao(ass)-0 if False else uniao(ass)-exz(poli(RI),-54,31.4))
    f=[cil((NUTD+.01,h,z),(NUTD+17.5,h,z),8.8) for h,z in STUDS[:2]]
    for h,z in STUDS: f.append(cil((150,h,z),(260,h,z),4.6))
    for h,z in (STUDS[1],STUDS[2]): f.append(cil((150,h,z),(159.5,h,z),6.05))
    f.append(cil((176,34,0),(176,66,0),12.5)); f.append(cil((174.2,-30,0),(174.2,-60,0),12)+cil((174.2,-53,0),(174.2,-60,0),15.2))
    f+= [cil((176,45,z),(176,70,z),2.6) for z in (-29,29)]
    f+= [cil((174.2,-40,z),(174.2,-60,z),3.) for z in (-24,24)]
    for h in (-33.,34.): f.append(cil((150,h,-67.5),(165,h,-67.5),2.9))
    f.append(cil((203,0,-54),(203,0,-90),40.5,n=96))
    v=u_([1,0,0]);f.append(cil(*VELA,5.1))
    f.append(cil((195.2+D_-3.3,0,30),(195.2+D_-3.3,0,60),3.2)) if 0 else None
    for o,d in (TA,TE): f.append(cil(o-d*24,o+d*3,21.5))
    f=[x for x in f if x is not None]
    cor=cor-uniao(f)
    return max(cor.decompose(),key=lambda m:m.volume())
def exzh(cs,s,h0,h1):  # contorno (z, ds), de h0 a h1
    return cs.extrude(h1-h0).transform(Mx([[0,1,0],[0,0,1],[1,0,0]],(s,h0,0)))
def _vela():
    v=de(S1(P,'vela'));q=malha(v)[0];q=q+[D_,0,0];c=q.mean(0);_,_,w=np.linalg.svd(q-c,full_matrices=False);d=w[0]*np.sign(w[0][2]);t=(q-c)@d;a,b=c+d*t.min(),c+d*t.max();return a,b
VEL0=_vela()
_a=np.radians(-24);RV=np.array([[np.cos(_a),0,np.sin(_a)],[0,1,0],[-np.sin(_a),0,np.cos(_a)]])     # a vela da 2025 sai quase reta para a direita
gira_vela=lambda m:m.translate((-VEL0[0]).tolist()).transform(Mx(RV)).translate(VEL0[0].tolist())
VELA=(VEL0[0],VEL0[0]+RV@(VEL0[1]-VEL0[0]))
def tampa_valv(o,d):
    e=u_(np.cross(d,[0,0,1]));f_=np.cross(d,e)
    t=torno(o,d,[(0,.05),(31.4,.05),(31.4,4.2),(30.2,5.4),(24.5,5.7),(23.3,7),(0,7.6)],96)
    return t
def paraf_valv(o,d,g):
    e=u_(np.cross(d,[0,0,1]));f_=np.cross(d,e);l=[];
    return [o+d*5.5+e*25.4*np.cos(a)+f_*25.4*np.sin(a) for a in (g,g+np.pi)]
def sext(o,d,chave,alt,fl=0,ea=0,haste=0,rh=2.5,cega=0):
    """parafuso ou porca: sextavado com flange; haste para dentro; cega = porca com calota"""
    o=np.array(o,float);d=u_(d);r=chave/np.sqrt(3);l=[torno(o,d,[(0,ea),(r,ea),(r,ea+alt-.6),(r-.9,ea+alt),(0,ea+alt)],6)]
    if fl:l.append(torno(o,d,[(0,0),(fl,0),(fl,ea*.5),(fl*.86,ea),(0,ea)],32))
    if haste:l.append(cil(o-d*haste,o+d*.5,rh,n=20))
    if cega:l.append(torno(o,d,[(0,ea)]+[(r*.82*np.cos(t),ea+alt+cega*np.sin(t)) for t in np.linspace(0,np.pi/2,8)][:-1]+[(0,ea+alt+cega)],28))
    return uniao(l)
def cilindro():
    al=[(54,-42),(54,24),(45,44),(24,55),(-24,55),(-45,44),(-54,24),(-54,-42),(-43,-63),(-18,-69.5),(22,-69.5),(44,-63)]
    e=[exs(AR([(-39,-63.8),(42,-63.8),(42,38),(-39,38)],8),66.5,151.2),exs(AR([(-39,-36),(39,-36),(39,36),(-39,36)],7),66.5,151.2)]
    for i in range(8): e.append(exs(AR(al,14),76.5+i*8.6,76.5+i*8.6+2.3))
    e.append(exs(AR([(-47,-66),(47,-66),(47,41),(-47,41)],9),145.5,151.2))
    e.append(exs(AR([(-2.4,30),(-2.4,54.5),(0,54.5),(0,30)],.6),76.5,140))
    e.append(exs(poli([(-8,-60),(-8,-68.5),(8,-68.5),(8,-60)]),70,151.2) if 0 else cil((66.5,0,-64.5),(151.2,0,-64.5),6))
    e.append(cil((118.3,0,-55),(118.3,0,-69),11))
    for h in (-33.,34.): e.append(cil((112,h,-66),(151.2,h,-66),6.6)+cil((140,h,-67.5),(151.2,h,-67.5),6.8))
    e.append(cil((56,0,0),(70,0,0),28.4))
    e.append(EOTB)
    f=[cil((50,0,0),(160,0,0),25,n=96),exs(AR([(-39,-60.6),(39,-60.6),(39,-41.5),(-39,-41.5)],4),60,160)]
    f+=[cil((60,h,z),(160,h,z),4.55) for h,z in STUDS]
    f+=[cil((60,h,z),(73.5,h,z),6.05) for h,z in (STUDS[1],STUDS[2])]+[cil((143.5,h,z),(160,h,z),6.05) for h,z in (STUDS[1],STUDS[2])]
    f+=[cil((118,h,-67.5),(160,h,-67.5),2.6) for h in (-33.,34.)]+[cil((118.3,0,-90),(118.3,0,-30),6.2),EOTF]
    m=uniao(e)-uniao(f);return max(m.decompose(),key=lambda m:m.volume())
def _eot():
    p=sh(Q['sensor_temperatura']['v']);return p
def sh(v): return np.stack([v[:,0]*CT+v[:,1]*ST,-v[:,0]*ST+v[:,1]*CT,v[:,2]],1)
EOTB=cil((117,-40.5,-55),(117,-40.5,-62.2),9.5)+cil((117,-40.5,-30),(117,-40.5,-60),9.5); EOTF=cil((117,-40.5,-90),(117,-40.5,-42),5.1)
if __name__=='__main__':
    c=cabecote();print(c.status(),c.volume(),[round(x.volume()) for x in c.decompose()],VELA)
    F=FUND;L=[('cab',None,'',pra(c),*F,[0,0,0]),('cil',None,'',pra(cilindro()),*F,[0,0,0])]
    for n in ('vela','cachimbo'):L.append((n,None,'',pra(gira_vela(mv(de(S1(P,n)),D_))),P[n]['c'][0],P[n]['a'][0],[0,0,0]))
    for k,(o,d,g) in enumerate([(*TA,.35),(*TE,.75)]):
        L.append((f'tv{k}',None,'',pra(tampa_valv(o,d)),*LISO,[0,0,0]))
        L.append((f'pv{k}',None,'',pra(uniao([sext(p,d,8,5,6,1.6,16) for p in paraf_valv(o,d,g)])),[.8,.78,.68],[.95,.3,.2,0],[0,0,0]))
    for k,(h,z) in enumerate(STUDS):
        s=NUTD if k<2 else NUTE-1.6
        L.append((f'ar{k}',None,'',pra(cil((s,h,z),(s+1.8,h,z),8)-cil((s-1,h,z),(s+3,h,z),4.3)),[.72,.32,.14],[1,.35,.2,0],[0,0,0]));L.append((f'po{k}',None,'',pra(sext((s+1.8,h,z),(1,0,0),12,8,7.6,1.8,cega=5)),[.8,.78,.68],[.95,.3,.2,0],[0,0,0]))
    grava('Uh',L)
