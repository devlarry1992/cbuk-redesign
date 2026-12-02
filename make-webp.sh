# usage: make-webp.sh <src> <name>  -> site/img/<name>-800.webp, -1600.webp
src="$1"; n="$2"
for w in 800 1600; do ffmpeg -loglevel error -y -i "$src" -vf "scale='min($w,iw)':-2" -c:v libwebp -quality 80 "site/img/$n-$w.webp"; done
