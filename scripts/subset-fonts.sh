#!/bin/sh
# Writes the -latin.woff2 file next to each large font: the characters nearly every page needs, with every feature, axis
# and metric kept. fonts.css gives them the same `unicode-range` as LATIN here, and leaves the rest to the full file.
# No combining marks: they change how some letters are shaped.
# The glyph names stay too: without them Chrome on a Mac draws the letters blurred and shorter on a 1x screen.
# Needs: pip install fonttools==4.69.1 brotli==1.2.1
set -e
cd "$(dirname "$0")/../packages"
LATIN="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2002-200B,U+2010-2015,U+2018-201E,U+2020-2022,U+2026,U+202F,U+2030,U+2039-203A,U+2044,U+20AC,U+2122,U+2190-2193,U+21E7,U+2212,U+2303,U+2318,U+2325-2326,U+232B"
for font in aave/src/fonts/InterVariable family/src/fonts/InterVariable linear/src/fonts/InterVariable \
  laravel/src/fonts/Inter-Regular laravel/src/fonts/Inter-Medium laravel/src/fonts/Inter-SemiBold \
  visitors/src/fonts/OpenRunde-Regular visitors/src/fonts/OpenRunde-Medium visitors/src/fonts/OpenRunde-Semibold; do
  pyftsubset "$font.woff2" --unicodes="$LATIN" --layout-features='*' --name-IDs='*' --name-languages='*' \
    --notdef-outline --glyph-names --no-recalc-timestamp --flavor=woff2 --output-file="$font-latin.woff2"
done
