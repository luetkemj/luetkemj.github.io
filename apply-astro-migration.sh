#!/bin/bash
# Apply the Gatsby → Astro migration on your personal machine.
# Run this from the root of your luetkemj.github.io repo.
#
# Steps:
#   1. Copy this script + gatsby-to-astro-code.patch into the repo root
#   2. bash apply-astro-migration.sh
#   3. Review, then: git add -A && git commit

set -e

echo "→ Applying source code patch..."
git apply --whitespace=nowarn gatsby-to-astro-code.patch

echo "→ Copying images to public/images/ ..."
cp -r src/images/. public/images/

echo "→ Copying assets to public/assets/ ..."
cp -r src/assets/. public/assets/

echo "→ Moving markdown posts to src/content/posts/ ..."
mkdir -p src/content/posts src/content/comics
mv src/data/markdown/comics/*.md src/content/comics/ 2>/dev/null || true
mv src/data/markdown/*.md src/content/posts/   2>/dev/null || true
rmdir src/data/markdown/comics 2>/dev/null || true
rmdir src/data/markdown       2>/dev/null || true

echo ""
echo "Done. Review the changes, then commit with your personal identity:"
echo "  git add -A"
echo "  git commit -m 'refactor: migrate site from Gatsby to Astro with vanilla CSS'"
