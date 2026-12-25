#!/usr/bin/env bash
# Gera saida/filme.mp4: vozes, trilha, imagens (4 processos) e junção final.
set -euo pipefail
cd "$(dirname "$0")"; PY=${PY:-/opt/media-venv/bin/python}
mkdir -p voz saida
$PY vozes.py
$PY som.py
T=$($PY -c "from tempo import *;print(int(TOTAL*24))"); pids=()
for i in 0 1 2 3; do $PY filme.py $((T*i/4)) $((T*(i+1)/4)) saida/p$i.mp4 & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
printf "file 'p%d.mp4'\n" 0 1 2 3 > saida/lista.txt
ffmpeg -v error -y -f concat -safe 0 -i saida/lista.txt -i saida/mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart saida/filme.mp4
echo "Pronto: $PWD/saida/filme.mp4"
