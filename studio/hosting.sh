#!/bin/bash
# usage: hosting.sh /abs/path/video.mp4 epN  -> puts the video on one of 30 reused storage branches (media-0..29), prints its public URL.
# Episode N overwrites episode N-30, which is long since on YouTube and TikTok. Never overwrite another branch.
set -e; f=$(realpath "$1"); e=${2:-$(basename "$(dirname "$f")")}; [[ $e =~ ^ep[0-9]+$ ]] || { echo "need epN"; exit 1; }
r=$(git -C "$(dirname "$(realpath "$0")")" remote get-url origin); n=$e.mp4; b=media-$((10#${e#ep} % 30)); t=$(mktemp -d)
cd "$t"; git init -q -b "$b"; cp "$f" "$n"; echo "Temporary upload file." > README.md; git add -A
git -c user.name="edwindunlopp-dev" -c user.email="372689938+edwindunlopp-dev@users.noreply.github.com" commit -qm "Upload file: $n"
git push -q -f "$r" "$b:$b"; c=$(git rev-parse HEAD); u="https://raw.githubusercontent.com/edwindunlopp-dev/roblox-shorts-videos/$c/$n"; sleep 4
s=$(curl -sIL -m 30 "$u" | grep -i '^content-length' | tail -1 | tr -dc 0-9); [ "$s" = "$(stat -c %s "$n")" ] && echo "$u" || { echo "SIZE MISMATCH $s"; exit 1; }
