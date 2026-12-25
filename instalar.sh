#!/usr/bin/env bash
# Instala os programas de vídeo, animação, áudio e imagem (Ubuntu 24.04, como root).
set -euo pipefail
export DEBIAN_FRONTEND=noninteractive
apt-get update
apt-get install -y --no-install-recommends \
  ffmpeg sox libsox-fmt-all lame flac vorbis-tools opus-tools mediainfo mkvtoolnix \
  imagemagick gifsicle inkscape gimp krita blender synfig synfigstudio pencil2d \
  kdenlive shotcut openshot-qt melt handbrake handbrake-cli obs-studio \
  audacity ardour lmms rubberband-cli fluidsynth fluid-soundfont-gm \
  python3-pyqt5.sip dbus-x11 xvfb fontconfig fonts-bebas-neue fonts-noto-core \
  curl libcairo2-dev libpango1.0-dev pkg-config python3-dev python3-venv
python3 -m venv /opt/media-venv
/opt/media-venv/bin/pip install manim moviepy pydub librosa soundfile yt-dlp piper-tts skia-python mido
# Vozes sintéticas em português (Piper)
mkdir -p /opt/models; cd /opt/models
B=https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR
for v in faber cadu jeff; do for x in onnx onnx.json; do
  curl -fSL -O "$B/$v/medium/pt_BR-$v-medium.$x"
done; done
