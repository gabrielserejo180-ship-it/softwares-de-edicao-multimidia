import json,os
from roteiro import FALAS
D=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"voz/dur.json")))
PRE=dict(ceu=2.5,trono=2.5,herois=2.8,thor=3,canhao=2.5,menino=2.2,duelo=1.2,avante=1.5,aurora=3)
POS=dict(ceu=1.5,trono=1,herois=1,thor=1.2,canhao=.9,menino=1,duelo=1,avante=8.5,aurora=5)
GAP={8:3.3,11:5,14:2.6,18:2.6,21:3.5,20:1}
FIX={"titulo":5.5,"vitoria":5.5,"creditos":10}
C=[];L=[];t=0
def fix(n):
    global t; C.append((n,t,t+FIX[n])); t+=FIX[n]
for n in PRE:
    s=t; t+=PRE[n]; ids=[i for i,f in enumerate(FALAS) if f[0]==n]
    for i in ids: L.append((t,t+D[i])); t+=D[i]+(GAP.get(i,.6) if i!=ids[-1] else 0)
    t+=POS[n]; C.append((n,s,t))
    if n=="ceu": fix("titulo")
fix("vitoria"); fix("creditos"); TOTAL=t
