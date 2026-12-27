"""Junta base.html, desenho.js, ciencia.js, mundo.js, cartoon.js, pro.js, app.js e a fonte em um único arquivo: ../estudio-de-videos.html"""
import base64,pathlib
d=pathlib.Path(__file__).parent;r=lambda n:(d/n).read_text()
h=r("base.html").replace("__FONTE__",base64.b64encode((d/"BebasNeue-Bold.otf").read_bytes()).decode()).replace("__POP__",base64.b64encode((d/"Poppins-Black.woff2").read_bytes()).decode()).replace("__DESENHO__",r("desenho.js")).replace("__CIENCIA__",r("ciencia.js")+"\n"+r("mundo.js")+"\n"+r("cartoon.js")+"\n"+r("pro.js")).replace("__APP__",r("app.js"))
(d.parent/"estudio-de-videos.html").write_text(h);print(len(h)//1024,"KB")
