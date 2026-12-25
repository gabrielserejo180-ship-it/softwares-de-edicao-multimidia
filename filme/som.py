import numpy as np,mido,subprocess,wave
from scipy.signal import butter,sosfilt,fftconvolve
from tempo import *
SR=48000;N=int(TOTAL*SR)+SR;S={n:(a,b) for n,a,b in C};O="saida/"
# ---------- trilha ----------
mf=mido.MidiFile(ticks_per_beat=480);tr=mido.MidiTrack();mf.tracks.append(tr);ev=[]  # 120bpm -> 960 ticks/s
PR={0:48,1:61,2:52,3:47,4:43,5:0,6:60,7:49}
for ch,p in PR.items():ev.append((0,0,mido.Message("program_change",channel=ch,program=p)))
def nota(ch,n,t,d,v):
    ev.append((t,2,mido.Message("note_on",channel=ch,note=n,velocity=int(max(1,min(127,v))))));ev.append((t+d,1,mido.Message("note_off",channel=ch,note=n)))
def ac(r,mn): return [r,r+(3 if mn else 4),r+7]
Dm,Bb,F,Cc,Gm,A,D,G,Bm=(50,1),(46,0),(53,0),(48,0),(43,1),(45,0),(50,0),(43,0),(47,1)
def pad(t,d,a,v,coro=0,metal=0):
    r,m=a
    for n in ac(r,m)+[r+12]:nota(0,n,t,d,v)
    nota(4,r-12,t,d,v)
    if coro:
        for n in ac(r+12,m):nota(2,n,t,d,coro)
    if metal:
        for n in (r,r+7,r+12):nota(1,n,t,d*.95,metal)
def seq(a,b,prog,comp,v,**k):
    t=a;i=0
    while t<b-.05:d=min(comp,b-t);pad(t,d,prog[i%len(prog)],v,**k);t+=d;i+=1
def ost(a,b,prog,comp,passo,v):
    t=a;i=0
    while t<b-.05:
        r,m=prog[int((t-a+1e-6)/comp)%len(prog)];s=[0,7,12,7,(15 if m else 16),7,12,7];nota(0,r+12+s[i%8],t,passo*.8,v+(14 if i%4==0 else 0))
        t+=passo;i+=1
def tambor(a,b,passo,v,pt=(1,0,0,1,0,0,1,0)):
    t=a;i=0
    while t<b-.05:
        if pt[i%len(pt)]:nota(3,38 if i%8 else 33,t,passo*2,v);nota(9,41 if i%8 else 36,t,passo,v)
        t+=passo;i+=1
TEMA=[(0,1.5,62),(1.5,.5,65),(2,1.5,69),(3.5,.5,67),(4,1,65),(5,1,64),(6,2,57+12)]
def tema(t,esc,ch,v,tom=0):
    for a,d,n in TEMA:nota(ch,n+tom,t+a*esc,d*esc*.97,v)
a,b=S["ceu"];seq(a,b,[Dm,Bb,Gm,A],3.4,46,coro=40)
a,b=S["titulo"];nota(3,38,a,3,120);nota(9,49,a,3,100);pad(a,2.6,D,85,70,95);pad(a+2.6,2.9,G,75,60,80);tema(a,.33,1,105)
a,b=S["trono"];seq(a,b,[Dm,(51,0)],3,50,coro=62);tambor(a,b,.75,62,(1,0,0,0))
a,b=S["herois"];seq(a,b,[Dm,F,Cc,Gm],3.4,42);tema(a+.3,.42,6,72);ost(a+9,b,[Dm,F,Cc,Gm],3.4,.425,38)
a,b=S["thor"];m=L[8][1]+1.3;seq(a,m,[Dm,(51,0)],2.2,58,coro=55);tambor(a,m,.275,72);pad(m,b-m,F,66,50,72);nota(9,49,m,3,110)
a,b=S["canhao"];e=L[11][1]+2.8;ost(a,e,[Gm,Dm,(51,0),A],2,.166,56);tambor(a,e,.166,70);seq(e,b,[D,G],1.6,60,metal=70);nota(9,49,e,3,115)
a,b=S["menino"];g=L[14][1]+1.3;seq(a,g,[Dm,(49,1)],2.6,48,coro=60);ost(L[14][0],g,[Dm],2,.2,50);seq(g,b,[Bb,F],2.5,52,coro=35)
a,b=S["duelo"];seq(a,b,[Dm,Bb,F,A],3.2,44)
for i,n in enumerate((74,72,70,69,65,64,62,57)):nota(5,n,a+4.8+i*.9,1.6,50)
a,b=S["avante"];x=L[18][1]-.1;f=L[19][1]+.4;pad(a,x-a,A,55,50)
P4=[Dm,Bb,F,Cc];z=f+5.15;seq(x,z,P4,1.6,82,coro=78,metal=92);ost(x,z,P4,1.6,.133,70);tambor(x,z,.133,100);tema(x,.4,1,118);tema(x+3.2,.4,1,122,0);tema(x+6.4,.4,1,122);nota(9,49,x,3,115);nota(9,49,f+3.7,3,120);seq(z,b,[Dm],3,40,coro=45)
a,b=S["aurora"];q=L[21][1]+.7;seq(a,q,[Bb,F,Gm,D],2.6,42);seq(q,b,[D,G,Bm,A],2.7,60,coro=52,metal=48);tema(q,.62,6,80,2-2)
a=S["vitoria"][0];b=S["creditos"][1];seq(a,b-3.5,[D,G,Bm,A,D,G],2.2,76,coro=66,metal=76);pad(b-3.6,3.4,D,70,60,70);nota(9,49,a,3,115);tema(a,.42,1,105);tambor(a,a+6,.275,70)
ev.sort(key=lambda e:(e[0],e[1]));last=0
for t,_,m_ in ev:
    k=int(round(max(0,t)*960));m_.time=k-last;last=k;tr.append(m_)
mf.save(O+"t.mid");subprocess.run(["fluidsynth","-ni","-g","0.6","-r",str(SR),"-F",O+"t.wav","/usr/share/sounds/sf2/FluidR3_GM.sf2",O+"t.mid"],check=True,capture_output=True)
def ler(p,ch):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,ch).astype(float)/32768
mus=np.zeros((N,2));x=ler(O+"t.wav",2);k=min(N,len(x));mus[:k]=x[:k];mus*=.16/np.sqrt(np.mean(mus**2))*.75
# ---------- efeitos ----------
rg=np.random.RandomState(1);fx=np.zeros((N,2))
def fil(x,lo,hi):return sosfilt(butter(2,[lo,hi],"band",fs=SR,output="sos"),x)
def por(t,x,v=1,pan=0):
    i=int(t*SR);
    if i<0 or i>=N:return
    x=x[:N-i];fx[i:i+len(x),0]+=x*v*(1-max(0,pan));fx[i:i+len(x),1]+=x*v*(1+min(0,pan))
def tt(d):return np.arange(int(d*SR))/SR
def boom(d=2.8):
    t=tt(d);x=np.sin(2*np.pi*(38*t+45*(1-np.exp(-t*7))/7*3))*np.exp(-t*2)+.9*fil(rg.randn(len(t)),40,900)*np.exp(-t*2.4)*3;return np.tanh(x*1.4)
def trovao(d=2):
    t=tt(d);return np.tanh(fil(rg.randn(len(t)),300,7000)*np.exp(-t*14)*3+fil(rg.randn(len(t)),30,300)*np.exp(-t*2)*6)
def sopro(d=.7,lo=300,hi=3000):
    t=tt(d);return fil(rg.randn(len(t)),lo,hi)*np.sin(np.pi*t/d)**2*1.6
def clang(d=2.2):
    t=tt(d);return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*a for f,k,a in((523,2.2,.5),(1187,3,.4),(1876,4,.3),(2911,6,.25),(4230,9,.2)))
def laser(d,f=95):
    t=tt(d);e=np.minimum(1,np.minimum(t/.08,(d-t)/.12));return np.tanh(2*(np.sin(2*np.pi*f*t+3*np.sin(2*np.pi*f*2.01*t))+.5*fil(rg.randn(len(t)),800,5000)))*e*.5*(1+.3*np.sin(2*np.pi*24*t))
def carga(d):
    t=tt(d);return np.sin(2*np.pi*(80*t+160*t*t/d))*(t/d)**2
def passos(a,b,p,v):
    t=a
    while t<b:x=tt(.12);por(t,np.sin(2*np.pi*70*x)*np.exp(-x*35)+fil(rg.randn(len(x)),100,900)*np.exp(-x*40),v);t+=p
def vento(a,b,v,lo=80,hi=500):
    t=tt(b-a);por(a,fil(rg.randn(len(t)),lo,hi)*(1+.5*np.sin(t*.9))*np.minimum(1,np.minimum(t,(b-a-t))),v)
for n in("ceu","herois","thor","canhao","duelo"):vento(*S[n],.22)
for n in("trono","menino"):vento(*S[n],.3,40,160)
for t in(3,5,8.7,11):por(t,trovao(),.3,rg.uniform(-.5,.5))
por(S["titulo"][0],boom(),.6)
i=L[8][1]+1.3;por(L[8][0]+2.6,carga(L[8][1]+.7-L[8][0]-2.6),.35);por(i-.6,laser(.6),.45);por(i-.6,sopro(.6),.5,-.4);por(i,clang(),.55);por(i,laser(L[9][0]-.25-i),.4);por(i,boom(1.5),.5)
s=S["canhao"][0];passos(s,s+2.2,.24,.4);por(s+1.1,sopro(1,600,6000),.4);por(s+1,laser(1.5,70),.25,.5);q=L[11][1];por(q,sopro(1.7,200,2500),.8);passos(q+.3,q+1.7,.2,.3);por(q+1.7,carga(1.1),.5);por(q+2.8,boom(),1);por(q+3.15,boom(),.6,.4)
q=L[14][1]+.35;por(q,sopro(1.7),.8);por(q+.9,clang(1.5)[::1],.25);por(q+.9,boom(1.5),.6);t=tt(L[13][0]+2-S["menino"][0]);por(S["menino"][0],np.sin(2*np.pi*110*t+2*np.sin(2*np.pi*3*t))*.5*np.minimum(1,t),.16)
f=L[19][1]+.4;passos(L[18][1]+.25,L[19][0]-.25,.11,.45);por(L[18][1]+.3,trovao(),.4);por(f,trovao(),.8);por(f,laser(2.4),.5);por(f+1,trovao(),.6);por(f+1.2,carga(1.2),.4)
por(f+2.4,sopro(1.3),.9);por(f+2.4,trovao(1.3),.45);por(f+3.7,clang(),.6);por(f+3.7,boom(),1);por(f+5.65,clang(1.2),.35);por(f+5.65,trovao(.8),.3)
por(L[21][1]+.7,sopro(3,100,900),.5)
# ---------- vozes + abaixamento da musica ----------
vz=np.zeros(N)
for i,(a,b) in enumerate(L):
    x=ler(f"voz/{i:02d}.wav",1)[:,0];k=int(a*SR);vz[k:k+len(x)]+=x
en=np.zeros(N)
for a,b in L:en[max(0,int((a-.15)*SR)):int((b+.2)*SR)]=1
w=int(.25*SR);en=np.convolve(en[::48],np.ones(w//48)/(w//48),"same");en=np.interp(np.arange(N),np.arange(len(en))*48,en)[:,None]
t=tt(1.6);ir=np.stack([rg.randn(len(t))*np.exp(-t*4) for _ in(0,1)],1);ir/=np.sqrt((ir**2).sum(0))
rev=np.stack([fftconvolve(fx[:,k]*.5+vz*.35,ir[:,k])[:N] for k in(0,1)],1)
mix=mus*(1-.68*en)+fx*.4*(1-.45*en)+rev*.13+vz[:,None]*1.15
mix=np.tanh(mix*1.05);mix[-SR*3:]*=np.linspace(1,0,SR*3)[:,None]**.5
o=wave.open(O+"mix.wav","wb");o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((np.clip(mix,-1,1)*32000).astype(np.int16).tobytes());o.close();print("ok",TOTAL)
