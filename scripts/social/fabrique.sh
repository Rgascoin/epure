#!/usr/bin/env bash
# fabrique.sh <recette> [--gpu] : tout ce qu'une recette publie, dans .cache/social/<recette>/. Voir docs/reseaux-sociaux.md.
# Demande : pnpm dev ouvert, ffmpeg, Playwright, et l'environnement Python de voix.py (PYTHON=chemin si besoin).
set -euo pipefail
s=${1:?Quelle recette ?}
gpu=${2:-}
d="${SOCIAL_SORTIE:-.cache/social}"
ici=scripts/social
mkdir -p "$d/$s/son"
export VOIX_LEA="${VOIX_LEA:-$d/voix-lea.wav}"
[ -s "$VOIX_LEA" ] || node $ici/stock.mjs prendre outils/voix-lea.wav "$VOIX_LEA"
"${PYTHON:-python3}" $ici/voix.py "$s"
duree=$(node $ici/mesure.mjs "$s")
node $ici/visuels.mjs "$s" court $gpu
node $ici/visuels.mjs "$s" images $gpu
node $ici/musique.mjs "$d/$s/son/musique.wav" "$duree" $(($(printf %s "$s" | cksum | cut -d' ' -f1) % 3))
node $ici/mixe.mjs "$s"
curl -fsS -o "$d/$s/epingle.png" "https://www.epure-cuisine.fr/recettes/$s/pin.png"
node scripts/film-export.mjs "$s" --social 16x9 $gpu
cp ".cache/films/$s-16x9.mp4" "$d/$s/film-16x9.mp4"
echo "Prêt dans $d/$s : regarder chaque fichier, relire la voix (relire.py), puis stock.mjs ranger $s"
