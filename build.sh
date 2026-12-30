#!/usr/bin/env bash
# Rebuild the lecture notes (HTML pages and notes.pdf) from the MAPH364_*.xml files.
#
#   ./build.sh
#
# The first run installs PreTeXt (version in requirements.txt) into .venv/.
# Needs: python3, pdflatex, xmllint, rsync. Images go in figures/.
# Nothing in this folder is replaced unless both builds succeed.
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

if ! cmp -s requirements.txt .venv/installed.txt; then
    echo "Installing PreTeXt into .venv/ ..."
    python3 -m venv .venv
    .venv/bin/python -m pip install -q --disable-pip-version-check -r requirements.txt
    cp requirements.txt .venv/installed.txt
fi

xmllint --noout MAPH364_*.xml

# PreTeXt reads images from external/
mkdir -p external/figures
rsync -a figures/ external/figures/

rm -rf output
for target in web print; do
    echo "Building $target ..."
    if ! .venv/bin/python -m pretext build "$target" > "/tmp/maph364-$target.$$.log" 2>&1; then
        tail -40 "/tmp/maph364-$target.$$.log"
        echo "Build of '$target' failed; nothing was replaced. Full log: /tmp/maph364-$target.$$.log"
        exit 1
    fi
    rm -f "/tmp/maph364-$target.$$.log"
done
test -s output/web/index.html
test -s output/print/notes.pdf

rsync -a output/web/ ./
# These two folders contain only generated files, so drop outdated ones
rsync -a --delete output/web/_static/ _static/
rsync -a --delete output/web/knowl/ knowl/
cp output/print/notes.pdf notes.pdf

for page in *.html; do
    [ -e "output/web/$page" ] || echo "Note: $page is no longer part of the notes; you can delete it."
done
echo "Done: open index.html or notes.pdf"
