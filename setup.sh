#!/bin/bash
# One command that rebuilds the whole video workspace in a fresh machine. Safe to run again.
cd "$(dirname "$0")"; set -e
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
pip install -q --break-system-packages kokoro-onnx soundfile numpy scipy pyworld playwright sherpa-onnx opencv-python-headless
[ -x node_modules/.bin/esbuild ] || npm install --silent --no-audit --no-fund
if [ ! -x /usr/bin/google-chrome ]; then
  python3 -m playwright install --with-deps chromium
  ln -sf "$(find ~/.cache/ms-playwright -name chrome -type f | head -1)" /usr/bin/google-chrome
fi
mkdir -p tts asr out
B=https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0
[ -s tts/kokoro-v1.0.onnx ] || curl -fsSL -o tts/kokoro-v1.0.onnx $B/kokoro-v1.0.onnx
[ -s tts/voices-v1.0.bin ] || curl -fsSL -o tts/voices-v1.0.bin $B/voices-v1.0.bin
[ -d asr/sherpa-onnx-whisper-base.en ] || curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj -C asr
[ -d tts/sherpa-onnx-supertonic-tts-int8-2026-03-06 ] || curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-tts-int8-2026-03-06.tar.bz2 | tar xj -C tts
[ -d tts/sherpa-onnx-supertonic-3-tts-int8-2026-05-11 ] || curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/sherpa-onnx-supertonic-3-tts-int8-2026-05-11.tar.bz2 | tar xj -C tts
[ -d asr/parakeet ] || { curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8.tar.bz2 | tar xj -C asr && mv asr/sherpa-onnx-nemo-parakeet-tdt-0.6b-v2-int8 asr/parakeet; }
echo SETUP OK
