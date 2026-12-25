import subprocess as s,os,json
from concurrent.futures import ThreadPoolExecutor
from roteiro import FALAS
# modelo, ritmo, tom (semitons), efeitos
V={"NARRADOR":("faber",1.12,-1,"aecho=0.8:0.5:60:0.12"),
"DESTINO":("jeff",1.32,-2.5,"aecho=0.9:0.5:17:0.22,bass=g=3,treble=g=3"),
"STEVE":("cadu",1.05,-1.5,"bass=g=2"),"THOR":("faber",1.1,-4,"bass=g=5,aecho=0.8:0.5:45:0.15"),
"SCOTT":("jeff",1.08,1.5,"treble=g=2"),"YELENA":("cadu",1.18,4,"highpass=f=140,treble=g=2")}
def go(a):
    i,(c,p,t)=a; m,r,st,fx=V[p]; o=f"voz/{i:02d}"
    s.run(["/opt/media-venv/bin/piper","-m",f"/opt/models/pt_BR-{m}-medium.onnx","--length-scale",str(r),"-f",o+"a.wav"],input=t.encode(),check=True,capture_output=True)
    s.run(["rubberband","-q","-3","--formant" if p in("SCOTT","STEVE") else "-3","-p",str(st),o+"a.wav",o+"b.wav"],check=True,capture_output=True)
    s.run(["ffmpeg","-v","error","-y","-i",o+"b.wav","-af",f"silenceremove=start_periods=1:start_threshold=-45dB,{fx},loudnorm=I=-17:TP=-2,aresample=48000","-ac","1","-c:a","pcm_s16le",o+".wav"],check=True)
    d=float(s.run(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",o+".wav"],capture_output=True,text=True).stdout); return d
with ThreadPoolExecutor(4) as e: D=list(e.map(go,enumerate(FALAS)))
json.dump(D,open("voz/dur.json","w"))
for f,d in zip(FALAS,D): print(round(d,2),f[1],f[2])
print(sum(D))
