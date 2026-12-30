"""Peças refeitas pela foto de 2016 sem carenagem e pelas de 2019 (lista do conferente, 30/12/2026): tampa do pinhão, capa da corrente, para-barro, pedal de câmbio, pedaleiras, admissão. novas.py chama faz(poe,...)."""
import numpy as np,manifold3d as m3
from forma import *
def camadas(p,z0,z1,ch,r=3):
    """chapa com a borda de fora arredondada; z1 é a face de fora"""
    c=arred(poli(p),r) if r else poli(p);s=np.sign(z1-z0);L=[]
    for k,(d,q) in enumerate(((0,ch),(ch*.13,ch*.5),(ch*.5,ch*.13),(ch,0))):a,b=sorted((z0,z1-s*q));L.append(c.offset(-d,m3.JoinType.Round,2,24).extrude(b-a).translate((0,0,a)))
    return uniao(L)
def fora_z(p,z0,z1,d,r=3):a,b=sorted((z0,z1));return arred(poli(p),r).offset(d,m3.JoinType.Round,2,24).extrude(b-a).translate((0,0,a))
def entorta(m,f,passo=8):
    """muda cada ponto da malha por f(v)->v, depois de repartir os triângulos grandes"""
    m=m.refine_to_length(passo);v,i=malha(m);return f(v),i
def casco(*g): return Manifold.hull_points(np.array([p for x in g for p in x],float))
def tampa_pinhao(poe,tampa_motor):
    A=[(568,360),(510,373),(482,379),(454,381),(444,372),(438,317),(462,307),(470,296),(472,262),(479,229),(512,233),(545,240),(576,246),(577,262),(573,300),(577,316),(567,323),(564,342)]
    U=[(566,331),(565,359),(510,372),(482,378),(455,379),(445,370),(440,320),(464,309),(520,321)]
    f=uniao(camadas(A,-73,-105,3.2,4),camadas(U,-90,-109.5,3,3))
    # quina que desce em diagonal, rebaixo de baixo e o furo com o parafuso no fundo
    f=f+casco([(566,322,-104),(566,329,-104),(566,325,-109),(462,300,-104),(462,309,-104),(462,305,-109)])
    f=f-casco([(572,298,-108),(522,294,-108),(513,288,-108),(515,281,-108),(545,281,-108),(576,266,-108),(570,296,-101),(526,291,-99.4),(519,287,-99.4),(520,283,-99.4),(546,284,-99.4),(572,271,-101)])
    f=f+cil((523,343,-88),(523,343,-109.5),11,n=28)-cil((523,343,-92.5),(523,343,-115),8,n=28)
    f=f+casco([(470,262,-104),(476,234,-104),(486,236,-104),(560,250,-104),(560,254,-104),(486,246,-107.5),(480,258,-107.5)])
    f=f-(fora_z(A,-60,-97.2,-2.6,4)-cil((523,343,-60),(523,343,-105),11,n=28))
    # por onde a corrente passa, e a volta da tampa do motor
    f=f-caixa((425,238,-60),(500,338,-96.5));f=f-cil((523,276,-60),(523,276,-96.8),42)
    f=f-tampa_motor;f=f-cil((448,285,-60),(448,285,-140),24)
    f=max(f.decompose(),key=lambda m:m.volume());poe('n_tampa_pinhao','plastico_tras',f)
def capa_corrente(poe):
    P=[(442.2,376),(330,378),(200,379.5),(60,381),(8,380),(-38,374),(-74,358),(-100,341),(-119,328),(-96,322),(-60,318.5),(-10,317),(60,316),(196,318),(214,311),(228,298),(246,293),(330,294),(400,300),(434.5,306),(436.2,318)]
    zf=lambda x:-88.4-np.interp(x,[110,190,330,420],[0,5.6,10.6,12.6])
    c=arred(poli(P),2.5)
    f=uniao(c.extrude(25).translate((0,0,-88.9)),c.offset(-.8,m3.JoinType.Round,2,24).extrude(1).translate((0,0,-89.7)),c.offset(-2.2,m3.JoinType.Round,2,24).extrude(1).translate((0,0,-90.4)))
    # painel do meio em relevo, com o degrau comprido da foto
    Q=[(420,356),(330,361),(200,364),(120,362),(96,348),(110,330),(196,331),(222,322),(238,308),(330,307),(415,313)];q=arred(poli(Q),5)
    f=f+q.extrude(3).translate((0,0,-91))+q.offset(-2.4,m3.JoinType.Round,2,24).extrude(3).translate((0,0,-92))
    f=f-c.offset(-2.2,m3.JoinType.Round,2,24).extrude(40).translate((0,0,-87.1))       # oca por dentro
    f=f-caixa((-130,290,-87),(450,350,-50))-caixa((-130,345,-80),(-20,372,-50))   # aberta embaixo, onde passa a corrente, e atrás
    f=f-caixa((425,250,-86),(445,345,-60))
    f=max(f.decompose(),key=lambda m:m.volume())
    def leva_z(v):v=v.copy();k=np.clip((-v[:,2]-64)/20,0,1);v[:,2]+=(zf(v[:,0])+88.4)*k;return v
    poe('n_capa_corrente','plastico_tras',entorta(f,leva_z))
    # dois parafusos, com o apoio até a balança
    z=zf(330)-1.6;L=uniao(paraf((330,309,z),(0,0,-1),12,4,6.5,4),paraf((120,322,zf(120)-1.2),(0,0,-1),10,3.4,5.6,3));poe('n_paraf_capa','zinco',L)
def para_barro(poe):
    fr=[(452,374),(219,513)];mei=[(424,373),(176,505)];fun=[(162,499),(147,468),(188,384),(200,378)]
    def bloco(d,fecha):
        w1,w2=44-d,(66-d,61-d);n=np.array([.51,.86]);g=[]
        for x,y in fr:x,y=np.array((x,y))-n*d;g+=[(x,y,w1),(x,y,-w1)]
        for x,y in mei:g+=[(x,y-d*.3,w2[0]),(x,y-d*.3,-w2[1])]
        for x,y in fun:g+=[(x-(60 if fecha else 0),y-(20 if fecha and y<390 else 0),w2[0]),(x-(60 if fecha else 0),y-(20 if fecha and y<390 else 0),-w2[1])]
        if fecha:g+=[(446,360,w1),(446,360,-w1),(424,360,w2[0]),(424,360,-w2[1])]
        return casco(g)
    m=bloco(0,0)-bloco(2.6,1)
    # friso que separa a frente do lado
    for s,w in((1,66),(-1,61)):m=m+casco([(424,373,s*(w-1)),(420,371,s*(w+1.6)),(414,371,s*(w-1)),(176,505,s*(w-1)),(172,502,s*(w+1.6)),(167,500,s*(w-1))])
    m=max(m.decompose(),key=lambda q:q.volume());poe('n_para_barro','plastico_tras',m)
    ab=lambda z:uniao(caixa((437,304,z-9),(440,377,z+9)),caixa((437,304,z-9),(452,307,z+9)))
    poe('n_aba_para_barro','plastico_tras',uniao(ab(-46),ab(46)))
def sola(c,l,w,ex,ez,h=8,passo=4.4):
    """apoio do pé: chapa de cantos redondos com pontinhas; c = meio de cima, ex/ez = para a frente e para fora"""
    ex,ez=np.array(ex,float),np.array(ez,float);ex/=np.linalg.norm(ex);ez-=ex*(ez@ex);ez/=np.linalg.norm(ez);up=np.cross(ez,ex);up=up if up[1]>0 else -up
    cs=arred(CrossSection.square((l,w)).translate((-l/2,-w/2)),min(l,w)*.36);b=uniao(cs.offset(-2.5,m3.JoinType.Round,2,24).extrude(h).translate((0,0,-h)),cs.offset(-.8,m3.JoinType.Round,2,24).extrude(h-1.6).translate((0,0,-h+.8)),cs.extrude(h-4).translate((0,0,-h+2)));k=cs.offset(-3.6,m3.JoinType.Round,2,24)
    P=[Manifold.cylinder(1.9,passo*.7,.5,4).rotate((0,0,45)).translate((x,z,-.2)) for x in np.arange(-l/2+3,l/2-2,passo) for z in np.arange(-w/2+3,w/2-2,passo) if len((CrossSection.circle(.4,6).translate((x,z))-k).to_polygons())==0]
    return leva(uniao(b,*P),ex,np.cross(up,ex),up,c)
def pedal_marcha(poe):
    h=(600.5,211.5);t=lambda P,a,b:varre(suave(P,4),lambda s:ret(a,b+3*np.sin(np.pi*s),2,3))
    m=uniao(cil((*h,-94),(*h,-113),11.5,n=32),caixa((590,197,-96),(600,206,-111)),
        t([(598,211,-104),(604,209,-116),(611,208.5,-134),(624,209.5,-150),(660,213,-157),(700,221,-162),(722,228,-164)],6,18),
        t([(603,212,-104),(594,215,-118),(588,221,-138),(574,233,-150),(545,252,-155),(515,272,-159),(492,283,-162)],6,17),
        sola((723,239,-170),33,40,(1,.05,0),(0,-.3,-1)),sola((490,292,-168),34,40,(.95,-.3,0),(0,-.3,-1)))
    m=m-cil((*h,-90),(*h,-120),7.05,n=28)-caixa((580,204.4,-90),(600,206.2,-120));poe('n_pedal_marcha','fundido_liso',m)
    poe('n_paraf_pedal','zinco',paraf((594.5,197,-103.5),(0,-1,0),12,2.8,4.8,3.6))
def borracha(poe):
    """borracha da pedaleira: comprida, de lados retos, com frisos em arco em cima"""
    for s,n in((1,'d'),(-1,'e')):
        a,b=np.array((588.,222,s*199.)),np.array((584.,214,s*298.));L=[a+(b-a)*t for t in np.linspace(0,1,12)];w=(b-a)/np.linalg.norm(b-a)
        m=varre(L,lambda t:ret(39-3*t,31-2*t,9,4));fr=[]
        for t in np.linspace(.1,.86,7):
            arco=[a+(b-a)*(t+.075*(1-(x/19.)**2))+np.array((x,14.6-.8*t,0)) for x in np.linspace(-21,21,11)];fr.append(varre(np.array(arco),roda(1.7,8)))
        tp=[cil(b+np.array((0,y,0))-w*4,b+np.array((0,y,0))+w*3,2.6,n=12) for y in(-7,7)]
        poe('r_pedaleira_'+n,'borracha',m-uniao(fr)-uniao(tp)-varre([a-w*3,a+w*80],roda(10.7,28)))
def garupa(poe):
    for s,n in((1,'d'),(-1,'e')):
        k=lambda p,a,b,r=0,f=():chapa(p,*sorted((s*a,s*b)),r,f);z=lambda a:s*a;pv=(205.,322.)
        C=[(266,268),(266,284),(243,298),(219,330),(207,336),(194,331),(192,318),(212,292),(224,278),(226,266)]
        sup=uniao(k(C,106,111,3,[(*pv,5)]),k(C,131,136,3,[(*pv,5)]),casco([(262,281,z(q)) for q in(108,134)]+[(266,276,z(q)) for q in(108,134)]+[(243,297,z(q)) for q in(108,134)]+[(238,291,z(q)) for q in(108,134)]),casco([(243,297,z(q)) for q in(108,134)]+[(238,291,z(q)) for q in(108,134)]+[(222,325,z(q)) for q in(108,134)]+[(216,320,z(q)) for q in(108,134)]))
        poe('n_suporte_garupa_'+n,'preto_brilho',sup)
        a=np.array([*pv,z(121)]);d=np.array([-.80,.60,0.]);b=a+d*128;p=lambda t:a+d*t
        pino=cil((*pv,z(103)),(*pv,z(139)),4.8,n=16)+cil((*pv,z(136)),(*pv,z(139)),8,n=20)
        poe('n_garupa_'+n,'borracha',uniao(cil(p(20),b,11.5,n=20),*[cil(p(t),p(t+5),14,13,n=20) for t in range(26,124,9)]))
        poe('n_garupa_ferro_'+n,'preto_brilho',uniao(cil(p(-7),p(22),8.5,n=16),pino)-cil((*pv,z(90)),(*pv,z(102.9)),5))
def admissao(poe):
    """duto de ar chato e largo, com nervuras em grade, quase reto até a caixa do filtro, e as duas abraçadeiras"""
    P=[(716,414,0),(704,414.5,0),(690,417,-6),(672,423,-21),(655,430,-37),(636,438.5,-54),(606,449,-61),(560,455.5,-63),(520,460,-62),(490,464,-54),(474,470,-46),(469.5,474,-38.2),(467,488,-34.5)];L=suave(P,5);s=np.r_[0,np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))];S=s/s[-1]
    def pf(e,liso=0):
        def f(t):
            k=np.clip((t-.06)/.1,0,1)*np.clip((.94-t)/.07,0,1);k=k*k*(3-2*k);an=np.arange(44)*2*np.pi/44;co,se=np.cos(an),np.sin(an);w=(1-k)*24.6+k*12.5;h=(1-k)*24.6+k*20.5;p=1-.72*k;return np.stack([(w+e)*np.sign(co)*abs(co)**p,(h+e)*np.sign(se)*abs(se)**p],1)
        return f
    T_=np.gradient(L,axis=0);T_/=np.linalg.norm(T_,axis=1)[:,None];nerv=[]
    for t in np.arange(.13,.9,.052):k=np.searchsorted(S,t);c_=L[k];nerv.append(varre(np.array([c_-T_[k]*1.5,c_+T_[k]*1.5]),pf(2.8)(t)))
    # nervuras compridas: duas de cada lado, uma em cima e uma embaixo, como a grade da foto
    for wx,hy in((0,6.5),(0,-6.5),(1,0)):
        for sg in(1,-1):
            def g(t,wx=wx,hy=hy,sg=sg):
                b=pf(0)(t);w=b[:,0].max();h=b[:,1].max();x_,y_=(0,sg*(h-.6)) if wx else(sg*(w-.6),hy*h/20.5);return np.array([(x_+d*1.5 if wx else x_+d*3.2,y_+e*3.2 if wx else y_+e*1.5) for d,e in((-1,-1),(1,-1),(1,1),(-1,1))])
            i0,i1=np.searchsorted(S,(.13,.9));M=L[i0:i1];ts=S[i0:i1];nerv.append(varre(M,lambda u,ts=ts,g=g:g(np.interp(u,(ts-ts[0])/(ts[-1]-ts[0]),ts))))
    E=L.copy();E[0]+=(L[0]-L[1])/np.linalg.norm(L[0]-L[1])*2;E[-1]+=(L[-1]-L[-2])/np.linalg.norm(L[-1]-L[-2])*2
    poe('n_mangueira_ar','plastico_tras',uniao(varre(L,pf(0)),*nerv)-varre(E,pf(-2.6)))
    br=[]
    for a_,b_ in((L[1],L[3]),(L[-4],L[-2])):
        d=(b_-a_)/np.linalg.norm(b_-a_);k=(a_+b_)/2;u_,v,w=base(d);br+=[cil(k-d*4,k+d*4,26.6,n=40)-cil(k-d*5,k+d*5,24.8,n=40),cil(k+u_*30-v*9,k+u_*30+v*9,3,n=10)+cil(k+u_*30+v*9,k+u_*30+v*12,5,n=6)+uniao(*[Manifold.cube((9,3,8),True).transform(np.hstack([np.stack([u_,v,w],1),(k+u_*29+v*q_).reshape(3,1)])) for q_ in(-6,6)])]
    poe('n_bracadeira_ar','zinco',uniao(br))
# ---------- Embaixo do banco (manual p. 1-20 e 3-5 a 3-8) ----------
YL=lambda x:np.interp(x,[-200,-150,-50,50,150,220,300,400,480,550,600],[778,770,738,703,666,645,623,618,629,636,642])
def loft(xs,larg,y0,y1):
    """caixa comprida de largura e alturas que mudam com x"""
    c=lambda x:[(x,y,s*larg(x)) for y in(y0(x),y1(x)) for s in(1,-1)];return uniao(*[casco(c(a),c(b)) for a,b in zip(xs[:-1],xs[1:])])
def base_banco(poe,dentro):
    xs=np.r_[np.arange(-203,-140,9),np.arange(-140,560,20),np.arange(560,583,7)].astype(float)
    W=lambda x:np.interp(x,[-205,-150,-50,50,150,220,300,400,480,550,582],[66,99,121,127,129,130,132,130,111,90,72]);B=lambda x:YL(x)+np.interp(x,[150,200,250],[-21,-12,1.5]);F=lambda x:np.interp(x,[-203,-150,-50,50,150,205,560,582],[789,786,764,736,708,704,704,686])
    fora=loft(xs,W,B,lambda x:F(x)+3);xd=xs.copy();xd[0]+=3.5;xd[-1]-=3.5
    m=fora-loft(xd,lambda x:W(x)-3.5,lambda x:B(x)-9,F)
    grade=uniao(*[caixa((-210,600,z-1.2),(590,800,z+1.2)) for z in(-96,-64,-32,0,32,64,96)],*[caixa((x-1.2,600,-140),(x+1.2,800,140)) for x in range(-170,580,38)])
    m=m+(grade^loft(xd,lambda x:W(x)-2,lambda x:F(x)-8,lambda x:F(x)+1))
    # frente preta com nervuras, embaixo da ponta do banco: esconde a dobradiça (foto de 2019)
    ext=lambda d:casco([(x-d*(x>590),y,s*(z-d)) for x,y,z in((604,652,45),(556,662,49),(556,692,49),(584,692,49)) for s in(1,-1)],[(x-d*(x>590),y,s*(z-d)) for x,y,z in((602.5,622,40),(586,622,43),(577,646,46),(556,652,48)) for s in(1,-1)])
    fr=ext(0)-ext(3).translate((-1.5,-.01,0))-caixa((540,600,-41),(588,660,41));fr=fr+uniao(*[casco([(604.4,651,z+q) for q in(-1.3,1.3)],[(603,622.6,z*.93+q) for q in(-1.3,1.3)],[(599,651,z),(599,622.6,z*.93)]) for z in(-38,-23,-8,8,23,38)],*[casco([(x,651,s*47.6),(x+3,651,s*47.2),(x-1,625,s*43.4),(x+2,625,s*43),(x,651,s*43),(x,625,s*40)]) for x in(588,595) for s in(1,-1)])
    m=m+fr
    bat=[];cor=[]
    for x,z,yt in((212,97,676),(0,81,731)):
        for s in(1,-1):y=float(F(x));cor.append(cil((x,yt+9,s*z),(x,y+1,s*z),11,14,n=24));bat.append(cil((x,yt+.6,s*z),(x,yt+9.5,s*z),9.5,11,n=24)+cil((x,yt+9,s*z),(x,yt+16,s*z),5,n=16))
    m=uniao(m,*cor)-uniao(*[cil((x,yt+8,s*z),(x,yt+17,s*z),5.05,n=16) for x,z,yt in((212,97,676),(0,81,731)) for s in(1,-1)])
    poe('n_base_banco','preto',dentro(*malha(m)));poe('n_batente_banco','borracha',uniao(*bat))
    # dobradiça no meio da frente: duas porcas nos prisioneiros da base e o parafuso comprido na travessa do quadro
    yb=float(F(560))-8;eixo=(590,628);ab=[(556,yb),(556,yb-3.5),(574,yb-3.5),(582,645),(581,628),(590,619),(599,628),(594,638),(589,650),(582,yb-1),(580,yb)]
    d=uniao(caixa((540,yb-3.5,-30),(580,yb,30)),chapa(ab,-30,-26.5,1.2),chapa(ab,26.5,30,1.2),cil((*eixo,-31.8),(*eixo,31.8),7.5,n=24))-cil((*eixo,-60),(*eixo,60),4.2,n=20)
    poe('n_dobradica_banco','zinco',d+uniao(*[cil((552,yb-9,z),(552,yb+4,z),3,n=12)+porca((552,yb-3.5,z),(0,-1,0),3,4.6) for z in(-20,20)]))
    poe('n_paraf_dobradica','zinco',uniao(cil((*eixo,-42),(*eixo,37),4,n=16),cil((*eixo,36.8),(*eixo,41),7,n=6),porca((*eixo,-36.8),(0,0,-1),4,4)))
def trava_banco(poe):
    x,y=25.,627.;c=uniao(cil((x,y,-122.5),(x,y,-119),12.6,n=36),cil((x,y,-120),(x,y,-103),10.4,n=36));poe('n_trava_miolo','zinco',c-caixa((x-1.1,y-5.5,-130),(x+1.1,y+5.5,-118)))
    u=uniao(tubo([(-20,760,16),(-20,726,16),(-20,726,38),(-20,760,38)],3,12,raio=6),caixa((-30,752,10),(-10,757.5,44)));poe('n_trava_gancho','zinco',u)
    corpo=uniao(caixa((-37,708,9),(-8,735,13)),caixa((-37,708,41),(-8,735,45)),caixa((-37,708,9),(-34,735,45)),caixa((-37,708,9),(-8,711,45)),caixa((-30,719,14),(-12,722.4,40)),cil((-28,720.5,10),(-28,720.5,44),3,n=12),caixa((-44,712,12),(-36,734,42)))
    poe('n_trava_corpo','preto_fosco',corpo-caixa((-24,724,12.9),(-16,740,41.1)))
    poe('n_trava_cabo','borracha',tubo([(25,634,-105),(22,650,-105),(14,672,-102),(6,690,-92),(-2,694,-70),(-12,695,-40),(-20,698,-6),(-22,704,16),(-22,710,26)],2.6,10,suav=True,passo=6))
def cobertura_tanque(poe):
    e=lambda d,yb:casco([(x,yb,s*z) for x,z in((291+d,62-d),(398-d,62-d)) for s in(1,-1)],[(x,672-d,s*z) for x,z in((293+d,60-d),(397-d,60-d)) for s in(1,-1)],[(x,692-d,s*z) for x,z in((304+d,46-d),(388-d,46-d)) for s in(1,-1)])
    m=e(0,643)-e(2.4,630);m=m+uniao(caixa((290,642.8,-66),(322,645,-59)),caixa((290,642.8,59),(322,645,66)))
    m=m-caixa((372,630,-70),(400,672,-34))-caixa((380,630,-24),(402,673,2))        # a mangueira e o fio da bomba
    m=m+uniao(casco([(312,691,z) for z in(-30,-22)]+[(380,691,z) for z in(-30,-22)]+[(312,693,-26),(380,693,-26)]),casco([(312,691,z) for z in(22,30)]+[(380,691,z) for z in(22,30)]+[(312,693,26),(380,693,26)]))
    m=m+uniao(*[cil((300,642.8,s*66),(300,645,s*66),7,n=20) for s in(1,-1)])-uniao(*[cil((300,640,s*66),(300,648,s*66),2.8,n=12) for s in(1,-1)])
    poe('n_cobertura_tanque','preto_fosco',m);poe('n_paraf_cobertura_tanque','zinco',uniao(*[paraf((300,645,s*66),(0,1,0),12,2.6,4.6,3.6) for s in(1,-1)]))
def ferramentas(poe):
    z0,z1=-58,40;c=arred(CrossSection.square((64,z1-z0)).translate((112,-z1)),6);g=lambda q,a,b:q.extrude(b-a).transform(np.array([[1,0,0,0],[0,0,1,a],[0,-1,0,0]],float))
    m=g(c,652,687)-g(c.offset(-2.4),654.4,690)+uniao(*[caixa((170,657.4,z),(199,660,z+14)) for z in(-52,25)])-uniao(*[cil((191,650,z+7),(191,665,z+7),2.8,n=12) for z in(-52,25)])
    poe('n_ferramentas','preto_fosco',m);t=g(c.offset(2.4),687.3,690)+g(c.offset(-3),684,688)-g(c.offset(-5),680,687.4)
    t=t+uniao(caixa((176,682,-24),(180.5,690,6)),*[cil((112,688,z),(112,688,z+12),2.6,n=12) for z in(-46,16)]);poe('n_tampa_ferramentas','preto_fosco',t)
    poe('n_paraf_ferramentas','zinco',uniao(*[paraf((191,660,z+7),(0,1,0),12,2.6,4.6,3.6) for z in(-52,25)]))
def paraf_alca(poe):
    for s,n in((1,'d'),(-1,'e')):poe('n_paraf_alca_'+n,'zinco',paraf((-28,709,s*86),(0,0,s),16,4,6.6,4.6))
