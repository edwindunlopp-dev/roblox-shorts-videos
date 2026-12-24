#!/bin/bash
# usage: check.sh epN -> specs, loudness, transcript, contact sheet epN/f.jpg
cd "$(dirname "$0")"; e=$1
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate:format=size,duration -of compact $e/final.mp4
ffmpeg -nostats -hide_banner -i $e/final.mp4 -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E " I:|Peak:"
ffmpeg -y -loglevel error -i $e/final.mp4 -ac 1 -ar 16000 /tmp/x.wav
python3 -c "
from faster_whisper import WhisperModel
import soundfile as sf
a,_=sf.read('/tmp/x.wav',dtype='float32')
for s in WhisperModel('small.en',compute_type='int8').transcribe(a)[0]: print(round(s.start,1),s.text)" 2>&1 | grep -v Warn
ffmpeg -y -loglevel error -i $e/final.mp4 -vf "fps=1.3,scale=140:-1,tile=14x9" -frames:v 1 $e/f.jpg
