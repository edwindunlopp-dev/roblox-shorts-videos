#!/bin/bash
# usage: hosting.sh /abs/path/video.mp4  -> puts ONE video on the throwaway "media" branch, prints its public URL
set -e; f=$(realpath "$1"); r=$(git -C "$(dirname "$(realpath "$0")")" remote get-url origin); n=$(basename "$f"); t=$(mktemp -d)
cd "$t"; git init -q -b media; cp "$f" .; echo "Temporary upload file for YouTube." > README.md; git add -A
git -c user.name="edwindunlopp-dev" -c user.email="372689938+edwindunlopp-dev@users.noreply.github.com" commit -qm "Upload file: $n"
git push -q -f "$r" media:media; c=$(git rev-parse HEAD); u="https://raw.githubusercontent.com/edwindunlopp-dev/roblox-shorts-videos/$c/$n"; sleep 4
s=$(curl -sIL -m 30 "$u" | grep -i '^content-length' | tail -1 | tr -dc 0-9); [ "$s" = "$(stat -c %s "$n")" ] && echo "$u" || { echo "SIZE MISMATCH $s"; exit 1; }
