#!/bin/bash
# Installs everything a fresh workspace needs. Run once per run.
set -e; cd "$(dirname "$0")"
npm ci --silent --no-audit --no-fund
pip install -q --break-system-packages kokoro-onnx soundfile faster-whisper 2>&1 | grep -i "^error" || true
mkdir -p models
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s models/$f ] || curl -sfL --retry 3 -o models/$f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
ls -la models; which ffmpeg; ls -d /opt/pw-browsers/chromium-*/chrome-linux64/chrome
