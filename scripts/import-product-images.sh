#!/usr/bin/env bash
# Copies the real Coral Bay product photos into the Next.js public folder as
# optimised WebP files. The original photo folder is only read, never changed.
set -euo pipefail

SRC="photo coralbaylighting products"
OUT="public/images/products/real"
mkdir -p "$OUT"

# product-slug|source set
MAP="
lustre-lineaire-anfa|Lustres/036
suspension-sculpturale-laiton|Suspension/048
applique-murale-albatre|Appliques/016
lampe-a-poser-travertin|Suspension/033
suspension-trio-verre-ambre|Suspension/032
lampadaire-arc-bronze|table LED/041
suspension-dome-noir-or|Suspension/047
applique-exterieure-ip65|Appliques/028
lustre-geometrique-stella|Lustres/02
lustre-architectural-racine|Lustres/052
chandelier-elan-dore|Lustres/057
suspension-aura|Suspension/049
suspension-multi-globe|Lustres/030
suspension-lineaire-wood|Suspension/042
suspension-rotin-boheme|Suspension/039
suspension-cone-noir-mat|Suspension/037
suspension-opale-cascade|Suspension/043
applique-murale-orb|Appliques/020
applique-murale-dual|Appliques/015
applique-exterieure-architectural|Appliques/029
lampe-a-poser-terrazzo|table LED/045
lampe-de-table-laiton-opale|table LED/046
lampadaire-trepied-architecte|table LED/040
"

while IFS='|' read -r slug set; do
  [ -z "$slug" ] && continue
  dir="$SRC/$set"
  if [ ! -d "$dir" ]; then
    echo "MISSING SET: $dir"
    continue
  fi

  # Studio cutout: the first transparent PNG of the set (square, no text baked in).
  studio=$(find "$dir" -maxdepth 1 -iname '*.png' | sort | head -1)
  if [ -n "$studio" ]; then
    magick "$studio" -resize '1400x1400>' -quality 90 "$OUT/$slug-studio.webp"
  fi

  # Room photos, in file-name order.
  n=0
  while IFS= read -r photo; do
    n=$((n + 1))
    [ "$n" -gt 3 ] && break
    magick "$photo" -auto-orient -resize '1600x1600>' -quality 80 "$OUT/$slug-ambiance-$n.webp"
  done < <(find "$dir" -maxdepth 1 \( -iname '*.jpeg' -o -iname '*.jpg' \) | sort)
done <<< "$MAP"

echo "Done:"
ls "$OUT" | wc -l
du -sh "$OUT"
