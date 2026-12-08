#!/bin/bash
# Codifica a gravação de rec-project.mjs nos 4 vídeos + pôster do card (faixa tv/bt709: full range deixa a textura WebGL preta).
# enc-project.sh <recdir> <outdir=public/media/projects> <slug> [velocidade=1, ex.: 0.6 encurta para 60 %]
R="$1"; O="$2"; s="$3"; sp="${4:-1}"; cd "$R/$s"; mkdir -p "$O/$s"
C="-color_range tv -colorspace bt709 -color_primaries bt709 -color_trc bt709 -an"
ffmpeg -v error -y -f concat -safe 0 -i list.txt -vf "setpts=PTS*$sp,fps=30,scale=1920:1200:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p" $C -c:v libx264 -profile:v high -crf 20 -maxrate 6M -bufsize 12M -preset slow -pix_fmt yuv420p -movflags +faststart "$O/$s/desktop-hd.mp4"
ffmpeg -v error -y -i "$O/$s/desktop-hd.mp4" $C -c:v libvpx-vp9 -crf 32 -b:v 4500k -maxrate 6M -bufsize 12M -row-mt 1 -deadline good -cpu-used 2 "$O/$s/desktop-hd.webm"
ffmpeg -v error -y -i "$O/$s/desktop-hd.mp4" -vf "scale=1280:800:flags=lanczos:in_range=tv:out_range=tv,format=yuv420p" $C -c:v libx264 -profile:v high -crf 21 -maxrate 3M -bufsize 6M -preset slow -pix_fmt yuv420p -movflags +faststart "$O/$s/desktop.mp4"
ffmpeg -v error -y -i "$O/$s/desktop.mp4" $C -c:v libvpx-vp9 -crf 33 -b:v 2200k -maxrate 3M -bufsize 6M -row-mt 1 -deadline good -cpu-used 2 "$O/$s/desktop.webm"
ffmpeg -v error -y -i "$O/$s/desktop-hd.mp4" -frames:v 1 -vf scale=1280:800 -c:v libwebp -quality 86 "$O/$s/poster-desktop.webp"
ls -l "$O/$s" | tail -n +2
