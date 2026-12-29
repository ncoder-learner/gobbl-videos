#!/bin/bash
# finish.sh DIR "Output name"   renders DIR (3D pattern: main.js + final.wav, or 2D: scene.js + mix.wav), joins sound, runs the quality gate
cd "$(dirname "$0")"; D=$1; O="out/$2.mp4"; mkdir -p out
if [ -f $D/scene.js ]; then python3 kit/render.py $D/scene.js $D "$O" || exit 1
else
 rm -f $D/p0.mp4 $D/p1.mp4
 (python3 kit/shoot3d.py $D r 0 2 & sleep 4; python3 kit/shoot3d.py $D r 1 2; wait)
 [ -s $D/p0.mp4 ] && [ -s $D/p1.mp4 ] || { echo RENDER FAILED; exit 1; }
 printf "file p0.mp4\nfile p1.mp4\n" > $D/l.txt
 ffmpeg -y -v error -f concat -i $D/l.txt -i $D/final.wav -map 0:v -map 1:a -c:v libx264 -preset medium -crf 21 -maxrate 13M -bufsize 26M -pix_fmt yuv420p -af loudnorm=I=-13:TP=-2:LRA=11,aresample=48000,alimiter=limit=0.8:level=false:attack=2:release=40 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest "$O" || exit 1
fi
python3 qa.py $D "$O"
