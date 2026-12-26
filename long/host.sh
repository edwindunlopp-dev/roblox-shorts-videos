#!/bin/bash
# EP=2 bash host.sh path name path name ... -> public URLs on the reused branch long-(EP mod 4). Pass all files of one episode in one call.
set -e;r=$(git -C "$(dirname "$(realpath "$0")")" remote get-url origin);: "${EP:?set EP=episode number}";b=long-$((EP % 4));t=$(mktemp -d);ns=()
while [ $# -gt 0 ];do cp "$(realpath "$1")" "$t/$2";ns+=("$2");shift 2;done;cd "$t";git init -q -b "$b";echo "Temporary upload files.">README.md;git add -A
git -c user.name="edwindunlopp-dev" -c user.email="372689938+edwindunlopp-dev@users.noreply.github.com" commit -qm "Upload files";git push -q -f "$r" "$b:$b";c=$(git rev-parse HEAD);sleep 5
for n in "${ns[@]}";do u="https://raw.githubusercontent.com/edwindunlopp-dev/roblox-shorts-videos/$c/$n";s=$(curl -sIL -m 60 "$u"|grep -i ^content-length|tail -1|tr -dc 0-9);[ "$s" = "$(stat -c %s "$n")" ]&&echo "$u"||{ echo "SIZE MISMATCH $n $s";exit 1;};done
