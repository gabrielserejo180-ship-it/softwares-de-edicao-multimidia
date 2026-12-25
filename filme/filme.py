import skia,numpy as np,math,random,sys,subprocess,wave
from scipy.ndimage import map_coordinates,zoom
from tempo import *
W,H,FPS=1920,1080,24
def col(h,a=1.0): return skia.Color((h>>16)&255,(h>>8)&255,h&255,int(255*max(0,min(1,a))))
def P(h=0,a=1.0,blur=0,sw=0,plus=False,sh=None,mode=None):
    p=skia.Paint(Color=col(h,a),AntiAlias=True)
    if sw: p.setStyle(skia.Paint.kStroke_Style);p.setStrokeWidth(sw);p.setStrokeCap(skia.Paint.kRound_Cap);p.setStrokeJoin(skia.Paint.kRound_Join)
    if blur: p.setMaskFilter(skia.MaskFilter.MakeBlur(skia.kNormal_BlurStyle,blur))
    if plus: p.setBlendMode(skia.BlendMode.kPlus)
    if mode: p.setBlendMode(mode)
    if sh: p.setShader(sh)
    return p
def rad(x,y,r,cs,ps=None): return skia.GradientShader.MakeRadial(skia.Point(x,y),r,cs,ps)
def lin(a,b,cs,ps=None): return skia.GradientShader.MakeLinear([skia.Point(*a),skia.Point(*b)],cs,ps)
def path(pts,close=True):
    p=skia.Path();p.moveTo(*pts[0])
    for q in pts[1:]:
        if len(q)==2:p.lineTo(*q)
        elif len(q)==4:p.quadTo(*q)
        else:p.cubicTo(*q)
    if close:p.close()
    return p
def glow(c,x,y,r,h,a=1.0): c.drawCircle(x,y,r,P(plus=True,sh=rad(x,y,r,[col(h,a),col(h,a*.35),col(h,0)],[0,.35,1])))
def ez(x): x=max(0,min(1,x));return x*x*(3-2*x)
def img(a): return skia.Image.fromarray(np.ascontiguousarray(a.astype(np.uint8)),colorType=skia.kRGBA_8888_ColorType)
rng=np.random.RandomState(7)
def fbm2(h,w,b=4,o=6):
    r=np.zeros((h,w));amp=1
    for k in range(o):
        n=b*2**k; g=rng.rand(n+1,2*n+1); g[:,-1]=g[:,0]
        yy,xx=np.mgrid[0:h,0:w]; r+=amp*map_coordinates(g,[yy*n/h,xx*2*n/w],order=1);amp*=.55
    return (r-r.min())/(r.max()-r.min())
def nuvem():
    f=np.clip((fbm2(512,1024)-.42)*2.6,0,1);a=f*255*np.sin(np.linspace(0,np.pi,512))[:,None]**.6;o=np.zeros((512,1024,4));o[...,:3]=a[...,None];o[...,3]=a;return img(o)
def planeta(seed,quente):
    N=700;y,x=np.mgrid[-1:1:N*1j,-1:1:N*1j];r2=x*x+y*y;z=np.sqrt(np.clip(1-r2,0,1));rs=np.random.RandomState(seed)
    def f3(o,b):
        r=0;amp=1
        for k in range(o):
            n=b*2**k;g=rs.rand(n+1,n+1,n+1);r=r+amp*map_coordinates(g,[(v+1)/2*n for v in(x.clip(-1,1),y.clip(-1,1),z)],order=1);amp*=.55
        return r/sum(.55**k for k in range(o))
    n=f3(5,4);cl=np.clip((f3(5,5)-.52)*5,0,1)[...,None]
    land=np.clip((n-.51)*30,0,1)[...,None]
    sea=np.array([20,62,120.]);t=np.clip((n-.5)*5,0,1)[...,None];ld=np.array([58,104,58.])*(1-t)+np.array([150,125,85.])*t
    if quente: sea=np.array([70,40,90.]);ld=np.array([130,70,50.])*(1-t)+np.array([190,120,80.])*t
    b=sea*(1-land)+ld*land;b=b*(1-cl*.8)+235*cl*.8
    lx=(-.55 if not quente else .55);l=np.clip(x*lx+y*-.45+z*.6,0,1)[...,None]*1.15+.05
    rim=np.clip(1-z,0,1)[...,None]**3*np.array([90,150,255.])*l
    o=np.zeros((N,N,4));al=np.clip((1-np.sqrt(r2))*N/2,0,1);o[...,:3]=np.clip(b*l+rim,0,255)*al[...,None];o[...,3]=al*255;return img(o)
NUV=nuvem();T1=planeta(3,False);T2=planeta(11,True)
SO=skia.SamplingOptions(skia.FilterMode.kLinear)
def im(c,i,x,y,w,h,p=None): c.drawImageRect(i,skia.Rect.MakeXYWH(x,y,w,h),SO,p)
def terra(c,q,x,y,r,rot=0):
    glow(c,x,y,r*1.35,0xff8060 if q else 0x5090ff,.45);c.save();c.translate(x,y);c.rotate(rot);im(c,T2 if q else T1,-r,-r,2*r,2*r);c.restore()
def nuvens(c,t,h,a,y=0,hh=420,v=12):
    p=skia.Paint();p.setColorFilter(skia.ColorFilters.Blend(col(h),skia.BlendMode.kSrcIn));p.setAlphaf(a)
    o=round((t*v)%1280*1.5)/1.5
    for k in(-1,0,1): im(c,NUV,k*1280+o,y,1280,hh,p)
def ceu(c,cs,ps=None): c.drawRect(skia.Rect.MakeXYWH(-80,-80,1440,880),P(sh=lin((0,0),(0,720),[col(h) for h in cs],ps)))
R=random.Random(5);EST=[(R.random()*1400-60,R.random()*760-20,R.random()*1.3+.3,R.random()*6) for _ in range(260)]
def estrelas(c,t,a=1):
    for x,y,r,f in EST:c.drawCircle(x,y,r,P(0xffffff,a*(.5+.4*math.sin(t*2+f))))
PRED=[]
for cam in range(3):
    x=-80;l=[];rr=random.Random(40+cam)
    while x<1380:
        w=rr.randint(40,100);h=rr.randint(70,260)*(1-.22*cam);l.append((x,w,h,[rr.uniform(-22,22) for _ in range(4)],[(rr.randint(6,w-8),rr.randint(12,220)) for _ in range(6)]));x+=w+rr.randint(-8,16)
    PRED.append(l)
def cidade(c,base,cores,jan=0xffb050,desl=0):
    for k,l in enumerate(PRED):
        for x,w,h,j,js in l:
            x-=desl*(k+1)*.4;y=base+k*28-h
            c.drawPath(path([(x,800),(x,y+j[0]),(x+w*.3,y+j[1]),(x+w*.6,y+j[2]),(x+w,y+j[3]),(x+w,800)]),P(cores[k]))
            if k<2:
                for a,b in js:
                    if b<h-24:c.drawRect(skia.Rect.MakeXYWH(x+a,y+b+24,3,5),P(jan,.5))
        c.drawRect(skia.Rect.MakeXYWH(-80,base+k*28-90,1440,130),P(sh=lin((0,base+k*28-90),(0,base+k*28+40),[col(jan,0),col(jan,.10)])))
def chao(c,y,a,b):
    p=[(-80,800),(-80,y)];rr=random.Random(9);x=-80
    while x<1360:x+=rr.randint(25,70);p.append((x,y+rr.uniform(-9,9)))
    p.append((1360,800));c.drawPath(path(p),P(sh=lin((0,y-10),(0,720),[col(a),col(b)])))
def brasas(c,t,h=0xff9040,n=60,v=60,dx=25):
    for i in range(n):
        r=random.Random(i);x=(r.random()*1400+t*dx*(1+r.random())+12*math.sin(t*2+i))%1400-60;y=740-(r.random()*800+t*v*(.5+r.random()))%800
        z=1+r.random()*2;c.drawCircle(x,y,z*3,P(h,.18,plus=True));c.drawCircle(x,y,z,P(h,.9))
def raio(c,x1,y1,x2,y2,h,seed,w=4,n=14,j=26,ram=True):
    r=random.Random(seed);p=[(x1,y1)]
    for i in range(1,n):f=i/n;p.append((x1+(x2-x1)*f+r.uniform(-j,j),y1+(y2-y1)*f+r.uniform(-j,j)))
    p.append((x2,y2));q=path(p,False)
    c.drawPath(q,P(h,.6,blur=12,sw=w*4,plus=True));c.drawPath(q,P(h,1,sw=w*1.8,plus=True));c.drawPath(q,P(0xffffff,1,sw=w*.7))
    if ram:
        for k in range(3):
            a=p[r.randint(2,n-2)];raio(c,a[0],a[1],a[0]+r.uniform(-110,110),a[1]+r.uniform(20,130),h,seed+k+1,w*.4,6,14,False)
def feixe(c,x1,y1,x2,y2,h,w,t):
    w*=1+.12*math.sin(t*50);q=path([(x1,y1),(x2,y2)],False)
    for a,b,cc,al in((5,26,h,.5),(2,8,h,.9),(.8,2,0xffffff,1)):c.drawPath(q,P(cc,al,blur=b,sw=w*a,plus=True))
def explosao(c,x,y,p,s=1,h=0xff8030):
    if p<=0 or p>=1:return
    a=(1-p)**1.3;r=ez(min(1,p*2.2))*300*s
    glow(c,x,y,r*2.1,h,a);glow(c,x,y,r*.9,0xffffe0,a);c.drawCircle(x,y,r*1.5,P(0xffe0b0,a*.7,blur=3,sw=9*(1-p)+1))
    rr=random.Random(3)
    for i in range(46):
        g=rr.random()*6.283;v=rr.uniform(.5,1.7)*r*1.4;X=x+math.cos(g)*v;Y=y+math.sin(g)*v+200*p*p
        c.drawLine(X,Y,X-math.cos(g)*24*(1-p),Y-math.sin(g)*24*(1-p),P(h,a,sw=4,plus=True))
def estrela(c,x,y,r,h,rot=0):
    c.drawPath(path([(x+(r if i%2==0 else r*.4)*math.sin(i*math.pi/5+rot),y-(r if i%2==0 else r*.4)*math.cos(i*math.pi/5+rot)) for i in range(10)]),P(h))
def escudo(c,x,y,r,sx=1,rot=0,br=0):
    c.save();c.translate(x,y);c.scale(sx,1);c.rotate(rot)
    if br:glow(c,0,0,r*2.6,0x90c0ff,br)
    for f,h in((1,0x2f5fae),(.8,0xc9d3de),(.6,0x2f5fae),(.42,0x173a78)):c.drawCircle(0,0,r*f,P(h))
    estrela(c,0,0,r*.38,0xf0f4f8)
    c.drawCircle(0,0,r,P(sh=skia.GradientShader.MakeSweep(0,0,[col(0xffffff,.45),col(0,.25),col(0xffffff,.3),col(0,.3),col(0xffffff,.45)])));c.restore()
def machado(c,x,y,ang,s,br=0):
    c.save();c.translate(x,y);c.rotate(ang);c.scale(s,s)
    c.drawLine(0,30,0,-62,P(0x5c4026,sw=6));c.drawPath(path([(-8,-74),(30,-84,46,-50),(28,-52,8,-46),(-24,-44),(-30,-72)]),P(0xaeb9c6))
    if br:glow(c,8,-62,110,0x80b8ff,br)
    c.restore()
EST_={"STEVE":(0x274f8f,0x1b3463,0x8a5a32,0x6b4426,None),"THOR":(0x3c4654,0x232a35,0xd9b25c,0x2b2f38,0xa3202a),"YELENA":(0x30363f,0x1d2127,0xe8cf86,0x20242a,None),
"SCOTT":(0x9c2430,0x25282e,0x8c949e,0x30343a,None),"DESTINO":(0x2f6b45,0x5e6a74,0x24583a,0x6d7982,0x1f5234),"JAMES":(0x6aa0c8,0x34425c,0x8a5a32,0x333333,None),
"X1":(0x7a4fa0,0x33244a,0x222222,0x33244a,0x5a2f80),"X2":(0xb98a2c,0x3a2f1a,0x3a2418,0x3a2f1a,None),"X3":(0x2f8f86,0x1b3d44,0x5a1f1f,0x1b3d44,None),"X4":(0x9a9fa8,0x3a3f48,0x111111,0x3a3f48,0x334)}
def pt(x,y,a,l): a=math.radians(a);return x+math.sin(a)*l,y+math.cos(a)*l
BASE=dict(tr=0,b1=(18,10),b2=(-18,-8),p1=(8,4),p2=(-10,-6))
def correr(t,f=0):
    s=math.sin(t*13+f);return dict(tr=16,b1=(-55*s,-55*s+70),b2=(55*s,55*s+70),p1=(48*s+8,48*s-28-20*max(0,-s)),p2=(-48*s+8,-48*s-28-20*max(0,s)))
def fig(c,k,x,y,s,t,pose=None,flip=1,luz=0xffb070,esc=False,mach=None,al=.5,ajo=False):
    p=dict(BASE,**(pose or {}));A,B,CB,BT,CP=EST_[k];pele=0xd9a27c
    c.save();c.translate(x,y);c.scale(s*flip,s)
    if ajo:p.update(p1=(75,-5),p2=(5,-85));hy=-52
    else:hy=-88*max(math.cos(math.radians(p["p1"][0])),math.cos(math.radians(p["p2"][0])))
    c.saveLayer()
    tx,ty=pt(0,hy,180-p["tr"],62)
    if CP:
        w=[math.sin(t*5+i)*7 for i in range(3)];v=24 if p["tr"]>5 else 0
        c.drawPath(path([(tx-11,ty),(tx+9,ty),(tx+6,hy+20,12-v*2,min(-4,hy+82)+w[0]),(-14-v*3,-2+w[1]),(-34-v*3,-10+w[2]),(-30-v,hy-10,tx-11,ty)]),P(CP))
    def membro(x,y,a,l1,l2,w,h1,h2,mao=None):
        q=pt(x,y,a[0],l1);r=pt(*q,a[1],l2);c.drawLine(x,y,*q,P(h1,sw=w));c.drawLine(*q,*r,P(h2,sw=w*.86))
        if mao:c.drawCircle(*r,w*.46,P(mao))
        else:c.drawLine(*r,r[0]+8,r[1],P(h2,sw=w*.8))
        return r
    membro(-5,hy,p["p2"],43,44,15,B,BT)
    r2=membro(tx-13,ty+9,p["b2"],27,26,11,A,B,pele if k in("STEVE","THOR","YELENA","JAMES") else B)
    membro(6,hy,p["p1"],43,44,15,B,BT)
    c.drawPath(path([(tx-20,ty+3),(tx,ty-5,tx+20,ty+3),(tx+18,(ty+hy)/2,12,hy+5),(-12,hy+5),(tx-18,(ty+hy)/2,tx-20,ty+3)]),P(A))
    if k=="STEVE":estrela(c,tx+1,ty+20,8,0xe8edf2)
    if k=="THOR":
        for d in(-9,9):
            for e in(14,28):c.drawCircle(tx+d,ty+e,3.4,P(0xb8c2cc))
    if k=="YELENA":c.drawPath(path([(tx-19,ty+4),(tx-6,ty+2),(tx-5,ty+36),(tx-17,ty+36)]),P(0x8a8f78));c.drawPath(path([(tx+19,ty+4),(tx+6,ty+2),(tx+5,ty+36),(tx+16,ty+36)]),P(0x8a8f78))
    if k=="SCOTT":c.drawPath(path([(tx-19,ty+4),(tx,ty+26),(tx+19,ty+4)],False),P(0x20232a,sw=6))
    c.drawLine(-12,hy,12,hy,P(0x14161a if k!="DESTINO" else 0xb79a3c,sw=6))
    r1=membro(tx+13,ty+9,p["b1"],27,26,11,A,B,pele if k in("STEVE","THOR","YELENA","JAMES") else B)
    hx,hY=tx+p["tr"]*.12,ty-19;c.drawLine(tx,ty,hx,hY,P(pele if k not in("DESTINO","SCOTT") else B,sw=9))
    if k=="DESTINO":
        c.drawPath(path([(hx-19,hY+20),(hx-22,hY-22,hx+1,hY-25),(hx+20,hY-20,hx+17,hY+20)]),P(CB));c.drawOval(skia.Rect.MakeXYWH(hx-8,hY-13,19,25),P(0x9aa6b0));c.drawLine(hx-3,hY-2,hx+1,hY-1,P(0x60ff90,sw=2.6));c.drawLine(hx+5,hY-1,hx+9,hY-2,P(0x60ff90,sw=2.6))
    elif k=="SCOTT":
        c.drawCircle(hx,hY,14,P(0x9aa2ac));c.drawPath(path([(hx-6,hY-13),(hx+4,hY-14),(hx+13,hY),(hx+4,hY-2)]),P(0x9c2430));c.drawCircle(hx+8,hY,4,P(0xff4a3a))
    else:
        c.drawOval(skia.Rect.MakeXYWH(hx-11,hY-14,23,28),P(pele))
        if k=="THOR":c.drawPath(path([(hx+9,hY-13),(hx-8,hY-22,hx-16,hY-4),(hx-20,hY+18),(hx-7,hY+18),(hx-6,hY-4),(hx+11,hY-8)]),P(CB));c.drawPath(path([(hx-5,hY+4),(hx+12,hY+3),(hx+7,hY+18),(hx,hY+17)]),P(0xb88f44))
        elif k=="YELENA":c.drawPath(path([(hx+11,hY-8),(hx,hY-22,hx-13,hY-8),(hx-15,hY+6),(hx-7,hY+2),(hx-6,hY-6)]),P(CB));c.drawPath(path([(hx-12,hY+2),(hx-22,hY+14,hx-18-3*math.sin(t*6),hY+28)],False),P(CB,sw=6))
        else:c.drawPath(path([(hx+11,hY-6),(hx+3,hY-20,hx-12,hY-10),(hx-13,hY+5),(hx-7,hY-3)]),P(CB))
        if k=="STEVE":c.drawPath(path([(hx-6,hY+5),(hx+12,hY+5),(hx+7,hY+16),(hx-1,hY+15)]),P(CB))
    if esc:escudo(c,*r1,27,.8)
    if mach is not None:machado(c,*r1,mach,1)
    c.drawRect(skia.Rect.MakeXYWH(-160,-260,360,330),P(sh=lin((-34,0),(34,0),[col(0x05060c,.8),col(0x05060c,.35),col(luz,.12),col(luz,al)],[0,.45,.7,1]),mode=skia.BlendMode.kSrcATop))
    c.restore();c.restore();return x+r1[0]*s*flip,y+r1[1]*s
def rosto(c,k,t,m,luz,esc_=0x05060c,x=640,y=330,s=1.25,flip=1,rachada=False,emo=0):
    pisca=(t+len(k)*.7)%3.4<.12;y+=math.sin(t*1.6)*3
    c.save();c.translate(x,y);c.scale(s*flip,s);c.rotate(math.sin(t*.9)*.9);c.saveLayer()
    A,B,CB,_,CP=EST_[k];pele={"YELENA":0xe6b795,"SCOTT":0xdca781,"THOR":0xd9a27c}.get(k,0xdba883);somb=0xb27a58
    if k=="THOR":c.drawPath(path([(-70,-70),(-120,20,-100,150),(100,150),(120,20,70,-70)]),P(0xb58d3f))
    if k=="DESTINO":c.drawPath(path([(-240,420),(-210,190,-128,130),(-150,-60,-70,-138),(0,-190,70,-138),(150,-60,128,130),(210,190,240,420)]),P(0x1f5234));c.drawPath(path([(-104,140),(-120,-50,-56,-112),(0,-150,56,-112),(120,-50,104,140)]),P(0x0b1d13))
    c.drawPath(path([(-46,70),(46,70),(54,160),(-54,160)]),P(somb if k!="DESTINO" else 0x3b444b))
    larg=235 if k in("THOR","STEVE") else 215 if k=="DESTINO" else 185
    if k!="DESTINO":c.drawPath(path([(-larg,420),(-larg-5,215,-larg+45,190),(-52,140),(0,185,52,140),(larg-45,190),(larg+5,215,larg,420)]),P(A))
    if k=="STEVE":
        estrela(c,0,275,46,0xe8edf2)
        for d in(-1,1):c.drawPath(path([(d*52,142),(d*110,240),(d*larg,262)],False),P(0x16305c,sw=6))
        for i in range(9):c.drawLine(-larg+20+i*6,300,-larg+20+i*6,420,P(0x16305c,.6,sw=2))
    if k=="THOR":
        c.drawPath(path([(-larg-10,420),(-larg-5,195,-90,168),(-120,300,-150,420)]),P(0xa3202a));c.drawPath(path([(larg+10,420),(larg+5,195,90,168),(120,300,150,420)]),P(0xa3202a))
        for a,b in((-52,245),(52,245),(-50,330),(50,330)):c.drawCircle(a,b,26,P(0x98a3af));c.drawCircle(a,b,17,P(0x6d7884))
    if k=="YELENA":
        for d in(-1,1):c.drawPath(path([(d*62,146),(d*140,190),(d*170,420),(d*40,420)]),P(0x868b74));c.drawRect(skia.Rect.MakeXYWH(d*92-22,290,44,40),P(0x6f745f))
        c.drawLine(0,185,0,420,P(0x111418,sw=5))
    if k=="SCOTT":
        for d in(-1,1):c.drawPath(path([(d*60,146),(d*36,300),(d*70,420)],False),P(0x20232a,sw=22));c.drawCircle(d*120,235,17,P(0xb8c0c8))
        c.drawPath(path([(-104,96),(-116,-60,-66,-122),(0,-160,66,-122),(116,-60,104,96),(60,146),(-60,146)]),P(0x8f98a3))
        c.drawPath(path([(-26,-139),(26,-139),(34,-84),(-34,-84)]),P(0x9c2430))
        for d in(-1,1):c.drawCircle(d*103,10,24,P(0x9c2430));c.drawCircle(d*103,10,12,P(0x20232a))
    if k=="DESTINO":
        for d in(-1,1):c.drawPath(path([(d*48,150),(d*128,130),(d*215,240),(d*225,420),(d*90,420)]),P(0x2f6b45));c.drawCircle(d*98,190,24,P(0xc2a344));c.drawCircle(d*98,190,14,P(0x8a702a))
        c.drawPath(path([(-90,200),(0,250),(90,200),(100,420),(-100,420)]),P(0x5e6a74))
        c.drawPath(path([(-74,-50),(-70,-104,0,-108),(70,-104,74,-50),(68,50),(36,108),(-36,108),(-68,50)]),P(sh=lin((-70,0),(80,0),[col(0x59656f),col(0xaab6c0),col(0x7a8791)])))
        for d in(-1,1):
            c.drawPath(path([(d*14,-26),(d*58,-38),(d*56,-12),(d*18,-8)]),P(0x07140c));glow(c,d*36,-21,34,0x40ff80,.55+m*.4);c.drawCircle(d*35,-21,5.5,P(0xc8ffd8))
            c.drawPath(path([(d*66,8),(d*34,22),(d*42,78)],False),P(0x47525b,sw=3));c.drawCircle(d*60,-62,4,P(0x47525b));c.drawCircle(d*54,60,4,P(0x47525b))
        c.drawPath(path([(-9,-14),(9,-14),(14,30),(-14,30)]),P(0x8b97a2));c.drawLine(-13,31,13,31,P(0x47525b,sw=3))
        c.drawRect(skia.Rect.MakeXYWH(-34,52,68,22),P(0x07140c))
        for i in range(6):c.drawLine(-28+i*11.2,52,-28+i*11.2,74,P(0x8b97a2,sw=3.5))
        if m>.05:glow(c,0,63,55,0x40ff80,m*.7)
        if rachada:
            c.drawPath(path([(20,-106),(74,-60),(70,34),(38,12),(46,-20),(24,-50),(32,-80)]),P(0x9a6a52));c.drawOval(skia.Rect.MakeXYWH(42,-32,24,13),P(0xf0ece6));c.drawCircle(52,-25,5,P(0x4a3020));c.drawLine(40,-44,68,-42,P(0x30201a,sw=6))
            c.drawPath(path([(20,-106),(32,-80),(24,-50),(46,-20),(38,12),(70,34)],False),P(0x20262b,sw=5));c.drawPath(path([(38,12),(10,40),(22,80),(4,106)],False),P(0x20262b,sw=3))
    else:
        for d in(-1,1):
            if k!="SCOTT":c.drawOval(skia.Rect.MakeXYWH(d*74-12,-22,24,44),P(somb))
        c.drawPath(path([(-74,-40),(-74,-112,0,-114),(74,-112,74,-40),(74,10,62,52),(48,88,20,106),(0,112,-20,106),(-48,88,-62,52),(-74,10,-74,-40)]),P(pele))
        if k in("STEVE","THOR"):c.drawPath(path([(-74,0),(-60,34,-34,34),(0,24,34,34),(60,34,74,0),(72,60,48,96),(0,134 if k=="THOR" else 122,-48,96),(-72,60,-74,0)]),P(CB if k=="STEVE" else 0xb88f44))
        for d in(-1,1):
            ex=d*32
            if pisca:c.drawLine(ex-14,-16,ex+14,-16,P(0x5a3826,sw=4))
            else:
                c.drawPath(path([(ex-16,-15),(ex,-30,ex+16,-15),(ex,-5,ex-16,-15)]),P(0xf4f0ea));c.drawCircle(ex+2,-17,7.2,P({"YELENA":0x4c7a56,"SCOTT":0x5a4030}.get(k,0x3a6ea8)));c.drawCircle(ex+2,-17,3.4,P(0x0a0a0a));c.drawCircle(ex+4.5,-20,1.8,P(0xffffff));c.drawPath(path([(ex-17,-15),(ex,-31,ex+17,-15)],False),P(0x2a1a12,sw=3.6 if k!="YELENA" else 5))
            c.drawPath(path([(d*13,-38+emo*4-m*4),(ex+d*4,-49-m*4,d*54,-40-emo*3)],False),P({"THOR":0x9a7636,"YELENA":0xa88848}.get(k,0x4e3018),sw=7 if k!="YELENA" else 5))
        c.drawPath(path([(4,-14),(14,20),(8,28),(-9,27)],False),P(somb,sw=4))
        c.drawPath(path([(-22,60),(0,56-m*3,22,60),(0,64+m*34,-22,60)]),P(0x4a1716))
        if m>.25:c.drawRect(skia.Rect.MakeXYWH(-13,59,26,4),P(0xf0e8e0))
        c.drawPath(path([(-23,60),(0,54-m*3,23,60)],False),P(0xa85a50 if k!="YELENA" else 0xb84a50,sw=4))
        if k=="STEVE":c.drawPath(path([(-78,-14),(-92,-104,-30,-134),(30,-156,72,-118),(92,-80,78,-14),(70,-58),(48,-88),(0,-70,-40,-92),(-66,-64)]),P(CB))
        if k=="THOR":
            c.drawPath(path([(0,-122),(-90,-150,-98,-30),(-112,70,-96,170),(-66,176),(-82,40,-66,-40),(-50,-86,0,-104),(50,-86,66,-40),(82,40,66,176),(96,170),(112,70,98,-30),(90,-150,0,-122)]),P(CB))
            for i in(-88,-80,82,90):c.drawPath(path([(i*.6,-108),(i*1.12,-20,i,150)],False),P(0xb58d3f,sw=3))
        if k=="YELENA":
            c.drawPath(path([(0,-118),(-92,-138,-86,-6),(-72,-30),(-58,-80,0,-98),(58,-80,72,-30),(86,-6),(92,-138,0,-118)]),P(CB))
            for i in range(5):c.drawOval(skia.Rect.MakeXYWH(74+i*3,10+i*30,30,36),P(CB if i%2 else 0xcfb468))
        if k=="SCOTT":c.drawPath(path([(-74,-52),(-60,-100,0,-96),(60,-100,74,-52),(74,-114),(-74,-114)]),P(0x788390))
    c.drawRect(skia.Rect.MakeXYWH(-420,-300,840,900),P(sh=lin((-150,0),(150,-60),[col(esc_,.78),col(esc_,.30),col(luz,.05),col(luz,.42)],[0,.42,.65,1]),mode=skia.BlendMode.kSrcATop))
    c.restore();c.restore()
FONTE=skia.Typeface.MakeFromFile(subprocess.run(["fc-match","-f","%{file}","Bebas Neue"],capture_output=True,text=True).stdout)
F2=skia.Typeface.MakeFromFile(subprocess.run(["fc-match","-f","%{file}","Noto Sans"],capture_output=True,text=True).stdout)
def txt(c,s,x,y,z,h=0xffffff,a=1,f=None,esp=0,br=0):
    ft=skia.Font(f or FONTE,z);w=sum(ft.measureText(ch)+esp for ch in s)-esp if esp else ft.measureText(s);x-=w/2
    if br:c.drawString(s,x,y,ft,P(br,a*.8,blur=14)) if not esp else None
    if not esp:c.drawString(s,x,y,ft,P(h,a))
    else:
        for ch in s:
            if br:c.drawString(ch,x,y,ft,P(br,a*.7,blur=14))
            c.drawString(ch,x,y,ft,P(h,a));x+=ft.measureText(ch)+esp
# envelope de voz para a boca
ENV=[]
for i in range(len(FALAS)):
    w=wave.open(f"voz/{i:02d}.wav");a=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.;n=2000
    e=np.array([np.sqrt(np.mean(a[j:j+n]**2)) for j in range(0,len(a),n)]);e=np.convolve(e,[.25,.5,.25],"same");ENV.append(np.clip(e/.22,0,1))
def boca(i,T):
    k=int((T-L[i][0])*24);return float(ENV[i][k]) if 0<=k<len(ENV[i]) else 0.
def fundo(c,t,cs,brasa,nuv): ceu(c,cs);nuvens(c,t,nuv,.45,-20,560,14);brasas(c,t,brasa,40)
ROXO=(0x120a1e,0x4a1a2c,0xb0482c);VERDE=(0x03100a,0x0c3020,0x1f6040);AZUL=(0x070c1c,0x1b2c50,0x54688c);SOL=(0x243a6a,0xc87850,0xffd890)
def fala(c,i,T,t,cs,luz,brasa=0xff9040,nuv=0x601c20,**k):
    z=1+.05*(T-L[i][0])/3;c.save();c.translate(640,340);c.scale(z,z);c.translate(-640,-340);fundo(c,t,cs,brasa,nuv);rosto(c,FALAS[i][1],T,boca(i,T),luz,**k);c.restore()
def tremor(c,T,a): c.translate(math.sin(T*71)*a,math.cos(T*57)*a)
def on(i,T,a=.25,b=.35): return L[i][0]-a<=T<L[i][1]+b
def campo(c,T,t,d=0):
    ceu(c,ROXO);terra(c,True,900,40,330,T*.4);nuvens(c,t,0x7a2830,.5,40,420,16);cidade(c,470,(0x3a1626,0x260e1c,0x140812),desl=d);chao(c,575,0x2a1418,0x080406)
def arena(c,T,t):
    ceu(c,(0x04110c,0x103226,0x3f6a48));terra(c,True,240,30,250);nuvens(c,t,0x1f6040,.5,0,440,18);cidade(c,460,(0x15382c,0x0d251d,0x071610),0x60ff90);chao(c,575,0x12241c,0x040806)
def s_ceu(c,T,t,d):
    a=L[1][0]-.4
    if T<a:
        ceu(c,(0x02030a,0x070a18,0x120a1c));estrelas(c,T);p=ez(t/(a))
        glow(c,640,360,260+160*p,0xff5030,.3+.5*p);terra(c,False,330+95*p,380,215,T);terra(c,True,960-105*p,330,200,-T)
        if t>2.5:
            for k in range(3):
                if int(T*8+k*3)%3==0:raio(c,560,330+60*k-60,730,320+50*k-50,0xff7050,int(T*12)+k,2,8,12)
    else:
        q=T-a;c.translate(640,360);c.scale(1+q*.012,1+q*.012);c.translate(-640,-360);ceu(c,ROXO);terra(c,True,700,60+q*6,360,T);nuvens(c,t,0x8a3030,.55,30,420,20);cidade(c,520,(0x3a1626,0x260e1c,0x140812));brasas(c,T)
        if int(T*3)%5==0:raio(c,900,-20,960,360,0xff9080,int(T*10),3)
def s_titulo(c,T,t,d):
    ceu(c,(0x02030a,0x070a18,0x120a1c));estrelas(c,T);a=ez(t/1.2)*ez((d-t)/.8);glow(c,640,340,620,0x3060ff,.35*a);z=1+t*.012
    c.save();c.translate(640,350);c.scale(z,z);txt(c,"VINGADORES",0,0,150,0xeef4ff,a,esp=14,br=0x4080ff);txt(c,"O ÚLTIMO AMANHECER",0,64,52,0xffc070,ez((t-1)/1)*a,esp=12);txt(c,"UM FILME DE FÃ  ·  FINAL ALTERNATIVO",0,118,22,0xb0bccc,ez((t-1.8)/1)*a,esp=5);c.restore()
def salao(c,T,t):
    ceu(c,(0x020806,0x07170f,0x0c2418));glow(c,640,250,520,0x30c070,.35)
    for i in(0,1,2):
        for d in(-1,1):
            x=640+d*(250+i*170);w=46+i*26;c.drawRect(skia.Rect.MakeXYWH(x-w/2,-20,w,640+i*30),P(sh=lin((x-w/2,0),(x+w/2,0),[col(0x06100b),col(0x1c3a2a if d<0 else 0x0a1a12),col(0x06100b)])))
            if i<2:
                fx=640+d*(335+i*170);fy=520+i*30;glow(c,fx,fy-20,130+12*math.sin(T*11+i+d),0x40ff80,.5)
                for k in range(5):
                    h=50+22*math.sin(T*9+k*2+i);c.drawPath(path([(fx-16+k*6,fy),(fx-26+k*9,fy-h*.5,fx-8+k*4+5*math.sin(T*7+k),fy-h),(fx+k*7,fy-h*.4,fx-4+k*6,fy)]),P(0x60ffa0,.55,plus=True))
                c.drawPath(path([(fx-30,fy-6),(fx+30,fy-6),(fx+16,fy+20),(fx-16,fy+20)]),P(0x0c1812))
    c.drawPath(path([(-80,800),(-80,600),(400,560),(880,560),(1360,600),(1360,800)]),P(sh=lin((0,560),(0,720),[col(0x15301f),col(0x030704)])))
    for i in range(4):c.drawRect(skia.Rect.MakeXYWH(440-i*28,548+i*18,400+i*56,18),P((0x1c3527,0x162b1f,0x102118,0x0b1811)[i]))
def s_trono(c,T,t,d):
    if on(3,T,.3,3):return fala(c,3,T,t,VERDE,0x70ffa0,0x60ff90,0x1f6040)
    z=1+.05*t;c.translate(640,380);c.scale(z,z);c.translate(-640,-380);salao(c,T,t)
    c.drawPath(path([(530,560),(545,300),(575,190),(600,270),(640,150),(680,270),(705,190),(735,300),(750,560)]),P(0x0a1510));c.drawPath(path([(530,560),(545,300),(575,190),(600,270),(640,150),(680,270),(705,190),(735,300),(750,560)]),P(0x3f9a68,.6,sw=2))
    fig(c,"DESTINO",640,556,1.75,T,dict(b1=(42,20+8*math.sin(T*2)),b2=(-42,-20)),luz=0x70ffa0)
    glow(c,640,330,60+30*boca(2,T),0x40ff80,.25);brasas(c,T,0x60ff90,40)
def s_herois(c,T,t,d):
    for i in(4,5,6,7):
        if T>=L[i][0]-.3 and T<(L[i+1][0]-.3 if i<7 else 1e9):
            return fala(c,i,T,t,ROXO if i%2==0 else AZUL,0xffb070 if i%2==0 else 0xa0c8ff,nuv=0x7a2830 if i%2==0 else 0x5070a0,flip=1 if i%2==0 else -1)
    campo(c,T,t,t*10);c.translate(0,-t*4)
    for k,x,f in(("SCOTT",330,0),("YELENA",500,0),("STEVE",665,0),("THOR",850,0)):fig(c,k,x,600,1.5,T,esc=k=="STEVE",mach=150 if k=="THOR" else None)
    brasas(c,T)
def s_thor(c,T,t,d):
    imp=L[8][1]+1.3
    if L[8][0]-.2<=T<L[8][0]+2.6:return fala(c,8,T,t,VERDE,0x70ffa0,0x60ff90,0x1f6040,flip=-1)
    if on(9,T,.25,.35):return fala(c,9,T,t,AZUL,0x80ffb0,0x60ff90,0x3a6a80,emo=1)
    if T>=L[10][0]-.25:return fala(c,10,T,t,AZUL,0xa0d0ff,0x90c0ff,0x4060a0,flip=-1)
    arena(c,T,t);q=T-imp
    if q>0:tremor(c,T,5*max(0,1.2-q))
    fig(c,"THOR",420,600,1.6,T,dict(tr=18,b1=(35,60),b2=(-5,20)),luz=0x80ffb0,ajo=True)
    bx,by=fig(c,"DESTINO",960,600,1.75,T,dict(b1=(85,95) if T>L[8][0] else (25,15)),flip=-1,luz=0x90ffb0)
    if T>L[8][0]:
        p=ez((T-L[8][0]-2.6)/2);glow(c,bx,by,60+150*p,0x40ff80,.9)
        if T>L[8][1]+.7:
            ex=560 if q<0 else 640
            if q<0: ex=bx+(560-bx)*ez((T-L[8][1]-.7)/.8)
            feixe(c,bx,by,ex,by+10,0x40ff80,9,T)
    if q>-.7:
        x=600-max(0,-q)*1100
        if q>0:
            fig(c,"STEVE",560,600,1.6,T,dict(tr=8,b1=(80,95),p1=(38,6),p2=(-34,-30)),luz=0x80ffb0,al=.8);escudo(c,640,by+10,56,.55,0,.8)
            for i in range(16):
                r=random.Random(i+int(T*24)*50);g=r.uniform(1.8,4.5);l=r.uniform(40,190);c.drawLine(645,by+10,645+math.cos(g)*l,by+10+math.sin(g)*l,P(0x90ffb0,.8,sw=2.5,plus=True))
        else: fig(c,"STEVE",x,600,1.6,T,correr(T),luz=0x80ffb0,esc=True)
    explosao(c,640,by,q*1.3,.6,0x60ff90);brasas(c,T,0x60ff90)
def canhao(c,T,cheio=1):
    c.drawPath(path([(720,640),(790,440),(1010,440),(1080,640)]),P(0x0e1a15));c.save();c.translate(900,430);c.rotate(-24)
    c.drawPath(path([(-150,-95),(120,-70),(330,-48),(330,48),(120,70),(-150,95),(-190,0)]),P(sh=lin((0,-95),(0,95),[col(0x4c6a5a),col(0x18271f),col(0x060c09)])))
    for i in range(5):x=-110+i*90;c.drawLine(x,-78+i*9,x,78-i*9,P(0x40ff80,.5+.4*math.sin(T*8-i),sw=6,plus=True))
    glow(c,-60,0,95,0x40ff80,.5*cheio);glow(c,335,0,130*cheio,0x60ffa0,.9);c.restore()
def s_canhao(c,T,t,d):
    b=L[11][1]+2.8
    if on(11,T,.25,.3):return fala(c,11,T,t,ROXO,0xffb070)
    if T>=L[12][0]-.35:return fala(c,12,T,t,(0x2a1408,0x8a3a18,0xffa050),0xffd090,emo=-1)
    if T<L[11][0]:
        arena(c,T,t);canhao(c,T,1)
        if t>1:feixe(c,1200,297,1400,205,0x40ff80,16,T)
        p=ez(t/2.2);fig(c,"SCOTT",100+t*150,610,1.5*(1-.93*ez((t-1.2)/1)),T,correr(T));brasas(c,T,0x60ff90);return
    q=T-L[11][1]
    if q<1.7:
        ceu(c,(0x030a07,0x0c2a1c,0x030a07));dz=q*900
        for i in range(12):
            z=((i*160-dz)%1920)/1920+.04;r=60/z
            if r<1500:c.drawCircle(640,340,r,P(0x40c078,min(1,.12/z),sw=max(1.5,5/z*.4)))
        glow(c,640,340,240+q*130,0x60ffa0,.9);fig(c,"SCOTT",640+90*math.sin(q*4),480,1.35,T,correr(T),luz=0x80ffb0,al=.8)
        for i in range(20):
            r=random.Random(i);g=r.random()*6.28;l=(r.random()*700+q*900)%700+60;c.drawLine(640+math.cos(g)*l,340+math.sin(g)*l,640+math.cos(g)*l*1.18,340+math.sin(g)*l*1.18,P(0xb0ffd0,.6,sw=2))
        return
    e=T-b
    if e>0:tremor(c,T,14*max(0,1-e/2))
    arena(c,T,t)
    if e<.35:canhao(c,T,1+q*.5)
    explosao(c,900,420,e/2.3,1.5);explosao(c,1010,350,(e-.35)/1.6,.9)
    if e>.3:
        k=min(1,(e-.3)/1.4);fig(c,"SCOTT",860-520*k,600-520*k*(1-k)*1.3,.15+1.4*ez(k),T,correr(T),flip=-1,luz=0xffb060,al=.8)
    brasas(c,T,0xff9040,90,120)
def magia(c,x,y,r,T,a=1):
    glow(c,x,y,r*1.7,0x40ff80,.4*a)
    for k,(f,v) in enumerate(((1,30),(.82,-45),(.6,70))):
        c.save();c.translate(x,y);c.rotate(T*v);c.drawCircle(0,0,r*f,P(0x70ffa0,a,sw=3,plus=True));n=3+k
        c.drawPath(path([(r*f*math.cos(i*6.283/n),r*f*math.sin(i*6.283/n)) for i in range(n)]),P(0x70ffa0,.7*a,sw=2,plus=True));c.restore()
def s_menino(c,T,t,d):
    if on(14,T,.25,.35):return fala(c,14,T,t,AZUL,0x90ffb0,0x60ff90,0x3a6a80,emo=1)
    if T>=L[15][0]-.25:return fala(c,15,T,t,AZUL,0xffc890,0xffb060,0x5070a0,emo=-1,flip=-1)
    if L[13][0]+1.7<T<L[13][1]+.2:return fala(c,13,T,t,VERDE,0x70ffa0,0x60ff90,0x1f6040)
    q=T-L[14][1]-.35;salao(c,T,t);k=ez((q-.9)/.3) if q>0 else 0
    if k<1:magia(c,640,300,150,T,1-k)
    fig(c,"DESTINO",985,585,1.7,T,dict(b1=(95,125+5*math.sin(T*9)),b2=(-60,-100)),flip=-1,luz=0x90ffb0)
    if q<=.95:fig(c,"JAMES",640,335+8*math.sin(T*2),.85,T,dict(b1=(40,25),b2=(-40,-25)),luz=0x90ffb0)
    if q>0:
        g=math.radians(-68+136*min(1,q/1.9));X=640+math.sin(g)*720;Y=-380+math.cos(g)*735;c.drawLine(640,-380,X,Y-75,P(0xc0c8d0,sw=3));
        c.save();c.translate(X,Y);c.rotate(-math.degrees(g)*.5);fig(c,"YELENA",0,60,1.5,T,dict(tr=10,b1=(120,165),b2=(60,85),p1=(40,-20),p2=(-20,-60)),luz=0xc0ffd8,al=.7)
        if q>.95:fig(c,"JAMES",48,40,.85,T,dict(b1=(120,150)),luz=0xc0ffd8)
        c.restore();explosao(c,640,300,(q-.9)/1.1,.6,0x60ff90)
    brasas(c,T,0x60ff90,40)
def s_duelo(c,T,t,d):
    if T>=L[16][0]-.3 and T<L[17][0]-.35:return fala(c,16,T,t,VERDE,0x70ffa0,0x60ff90,0x1f6040,s=1.4)
    if T>=L[17][0]-.35:return fala(c,17,T,t,ROXO,0xffc090,emo=-1,s=1.35)
    campo(c,T,t);fig(c,"STEVE",380,600,1.6,T,esc=True);fig(c,"DESTINO",900,600,1.75,T,flip=-1,luz=0x90ffb0);brasas(c,T)
TIME=[("X1",-250,.95,1),("X2",-120,.9,2),("X3",60,.9,3),("X4",210,.92,4),("SCOTT",-190,1.25,.5),("YELENA",10,1.3,1.7),("THOR",190,1.4,2.6),("STEVE",380,1.5,0)]
def s_avante(c,T,t,d):
    f=L[19][1]+.4
    if T<L[18][1]+.25:return fala(c,18,T,t,ROXO,0xffc090,emo=1,s=1.3+.12*t)
    if on(19,T,.25,.3):return fala(c,19,T,t,AZUL,0xb0d8ff,0x90c0ff,0x4060a0,emo=1,s=1.4)
    if T<L[19][0]:
        q=T-L[18][1];tremor(c,T,2.5);campo(c,T,t,q*160)
        for k,x,s,fa in TIME:
            fig(c,k,x+330+q*70,590+(s-1)*50,s,T,correr(T,fa),esc=k=="STEVE",mach=60 if k=="THOR" else None,al=.65)
        for i in range(26):
            r=random.Random(i);x=1300-(r.random()*1500+q*1500)%1500;c.drawCircle(x,610+r.random()*60,14+20*r.random(),P(0x6a3830,.3,blur=9))
        brasas(c,T,n=90,dx=-420);return
    q=T-f;arena(c,T,t) if q<2.4 else None
    if q<2.4:  # ataque de Destino e raio no escudo
        tremor(c,T,4);bx,by=fig(c,"DESTINO",1010,600,1.8,T,dict(b1=(88,95),b2=(75,95)),flip=-1,luz=0x90ffb0)
        fig(c,"THOR",230,600,1.55,T,dict(b1=(150,170),p1=(20,5),p2=(-22,-12)),luz=0xa0c8ff,mach=10,al=.9);fig(c,"STEVE",480,600,1.6,T,dict(tr=12,b1=(80,95),p1=(38,6),p2=(-34,-30)),luz=0xa0ffc0,al=.8)
        m=560+90*ez(q/2.4);feixe(c,bx,by,m,by+8,0x40ff80,12,T);escudo(c,560,by+8,58,.6,0,.9)
        raio(c,290,-20,270,395,0x70b0ff,int(T*16),4);raio(c,290,400,545,by,0x70b0ff,int(T*16)+9,4)
        if q>1:feixe(c,565,by+8,m,by+8,0x80c0ff,14,T)
        glow(c,m,by+8,110+30*math.sin(T*40),0xffffff,.8)
    elif q<5.2:  # arremesso final
        u=q-2.4;arena(c,T,t);tremor(c,T,3 if u<1.3 else 12*max(0,2.6-u));k=ez(u/1.3);sx=330+620*k
        fig(c,"STEVE",300,600,1.65,T,dict(tr=20,b1=(95,85),b2=(-50,-30),p1=(42,10),p2=(-40,-38)),luz=0xa0c8ff,al=.8)
        if u<1.3:
            fig(c,"DESTINO",1000,600,1.8,T,dict(b1=(110,150),b2=(-20,-60)),flip=-1,luz=0xa0c8ff);raio(c,310,440,sx,410,0x70b0ff,int(T*20),5);escudo(c,sx,410,48,1,T*900,1)
        else:
            v=min(1,(u-1.3)/1.1);c.save();c.translate(1000+150*ez(v),520+70*v);c.rotate(75*ez(v));fig(c,"DESTINO",0,80,1.8,T,dict(b1=(110,150),b2=(-100,-130)),flip=-1,luz=0xc0e0ff);c.restore();explosao(c,960,410,(u-1.3)/1.4,1.3,0x70b0ff)
    else:  # máscara rachando
        u=q-5.2;tremor(c,T,8*max(0,.6-u));fundo(c,t,AZUL,0x90c0ff,0x4060a0);rosto(c,"DESTINO",T,0,0xb0d8ff,rachada=u>.5,s=1.45+.05*u)
        if .45<u<.65:c.drawRect(skia.Rect.MakeWH(1280,720),P(0xffffff,.9*(1-(u-.45)/.2)))
def s_aurora(c,T,t,d):
    if T>=L[20][0]-.3 and T<L[21][0]-.4:return fala(c,20,T,t,AZUL,0xffc890,0xffd090,0x7080a0,rachada=True)
    if T>=L[21][0]-.4 and T<L[21][1]+.7:return fala(c,21,T,t,SOL,0xffe0a0,0xffe0a0,0xd09070,emo=-1)
    if T<L[21][0]:
        ceu(c,(0x1a2448,0x5a4a60,0xd08058));nuvens(c,t,0xa06058,.5,20,420,8);cidade(c,480,(0x4a3440,0x30222e,0x1c141c));chao(c,575,0x3a2a2a,0x0c0808)
        fig(c,"STEVE",500,600,1.65,T,dict(b1=(20+45*ez((t-1)/1.6),20+55*ez((t-1)/1.6))),luz=0xffd090);escudo(c,425,575,45,.5);fig(c,"DESTINO",790,600,1.7,T,dict(tr=16,b1=(30,20)),flip=-1,luz=0xffd090,ajo=True);brasas(c,T,0xffd090,25,20);return
    q=T-L[21][1]-.7;D=d-(L[21][1]+.7-(T-t));meio=D*.42
    if q<meio:
        ceu(c,(0x02030a,0x081024,0x101a30));estrelas(c,T);p=ez(q/meio);glow(c,640,360,420*p+80,0xffd890,.75);terra(c,False,425-120*p,380,200,T);terra(c,True,855+125*p,330,185,-T)
    else:
        u=(q-meio)/(D-meio);ceu(c,(0x3a5a9a,0xe09868,0xffe2a0));sy=520-190*ez(u);glow(c,640,sy,620,0xffc870,.8);c.drawCircle(640,sy,62,P(0xfffbe8,blur=2));terra(c,True,1080,120,60);nuvens(c,t,0xffd0a0,.5,40,360,8)
        cidade(c,540,(0x9a6a58,0x6a4644,0x3a2830),0xffe0a0);chao(c,590,0x3a2a28,0x120c0c)
        for k,x,s in(("SCOTT",300,1.2),("YELENA",420,1.2),("THOR",880,1.3),("X1",1000,1.1)):fig(c,k,x,612,s,T,luz=0xffe0a0,mach=150 if k=="THOR" else None)
        fig(c,"STEVE",620,614,1.35,T,dict(b1=(28,16)),luz=0xffe0a0,esc=False);fig(c,"JAMES",684,614,.8,T,dict(b2=(-55,-150)),luz=0xffe0a0);escudo(c,560,592,36,.6)
def s_vitoria(c,T,t,d):
    ceu(c,(0x101c40,0x7a3c40,0xe89048));glow(c,640,720,620,0xffc060,.8);nuvens(c,t,0xd08070,.4,40,500,10);a=ez(t/1)*ez((d-t)/.8);z=1+t*.012
    c.translate(640,350);c.scale(z,z);txt(c,"OS VINGADORES",0,-10,120,0xffffff,a,esp=8,br=0x803010);txt(c,"VENCERAM",0,92,120,0xffffff,a,esp=8,br=0x803010)
def s_creditos(c,T,t,d):
    ceu(c,(0x02030a,0x050814,0x0a1020));estrelas(c,T,.7);a=ez(t/1)*ez((d-t)/1.2)
    for y,s,z,h,f in((170,"VINGADORES: O ÚLTIMO AMANHECER",50,0xffc070,None),(235,"Final alternativo para “Vingadores: Doutor Destino”",22,0xd8e0ec,F2),(300,"Animação, desenhos, trilha e efeitos originais, gerados por código",20,0xb8c4d4,F2),(335,"Vozes sintéticas. Nenhum ator ou dublador participou ou foi imitado.",20,0xb8c4d4,F2),
     (370,"Ferramentas: Skia · Piper · Rubber Band · FluidSynth · FFmpeg",20,0xb8c4d4,F2),(455,"Obra de fã, não oficial e sem fins lucrativos.",19,0x8a96a8,F2),(485,"Personagens e universo pertencem à Marvel / Disney, sem vínculo com este vídeo.",19,0x8a96a8,F2)):txt(c,s,640,y,z,h,a,f)
GRAO=[]
for _ in range(6):
    g=rng.randint(0,255,(270,480));o=np.zeros((270,480,4));o[...,:3]=g[...,None];o[...,3]=255;GRAO.append(img(o))
def quadro(sf,n):
    T=n/FPS;nm,a,b=next((x for x in C if x[1]<=T<x[2]),C[-1]);c=sf.getCanvas();c.save();c.clear(col(0));c.scale(1.5,1.5);c.save();globals()["s_"+nm](c,T,T-a,b-a);c.restore()
    full=skia.Rect.MakeWH(1280,720);c.drawRect(full,P(sh=rad(640,350,800,[col(0,0),col(0,.08),col(0,.65)],[0,.5,1])))
    g=P(mode=skia.BlendMode.kOverlay);g.setAlphaf(.07);im(c,GRAO[n%6],0,0,1280,720,g)
    fd=min(1,(T-a)/.4,(b-T)/.4)
    if fd<1:c.drawRect(full,P(0,1-max(0,fd)))
    if nm not in("titulo","vitoria","creditos"):
        c.drawRect(skia.Rect.MakeWH(1280,64),P(0));c.drawRect(skia.Rect.MakeXYWH(0,632,1280,88),P(0))
        for i,(x,y) in enumerate(L):
            if x-.05<=T<y+.35:
                s=FALAS[i][2];ls=[s]
                if len(s)>62:
                    m=min((k for k,ch in enumerate(s) if ch==" "),key=lambda k:abs(k-len(s)/2));ls=[s[:m],s[m+1:]]
                for j,l in enumerate(ls):txt(c,l,640,(684 if len(ls)==1 else 668)+j*30,23,0xf4f0e4,1,F2)
    c.restore()
if __name__=="__main__":
    sf=skia.Surface(W,H)
    if sys.argv[1]=="folha":
        for x in sys.argv[2:]:
            quadro(sf,int(float(x)*FPS));sf.makeImageSnapshot().resize(960,540).save(f"saida/q_{x}.png")
    else:
        a,b,o=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
        ff=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgba","-s",f"{W}x{H}","-r",str(FPS),"-i","-","-c:v","libx264","-preset","veryfast","-crf","19","-pix_fmt","yuv420p","-threads","1",o],stdin=subprocess.PIPE)
        for n in range(a,b):quadro(sf,n);ff.stdin.write(sf.makeImageSnapshot().toarray(colorType=skia.kRGBA_8888_ColorType).tobytes())
        ff.stdin.close();sys.exit(ff.wait())
