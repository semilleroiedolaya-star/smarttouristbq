#!/bin/bash

# ==========================================================
# Smart Tourist Ecosystem
# Script: generate_docs.sh
# Version: 1.0.0
# Description:
# Genera documentación básica del proyecto.
# ==========================================================

PROJECT="SmartTouristBQ"

OUTPUT="$PROJECT/docs/dev/ProjectTree.md"

echo ""
echo "==========================================="
echo " Smart Tourist Ecosystem"
echo " Documentation Generator"
echo "==========================================="
echo ""

if [ ! -d "$PROJECT" ]; then
    echo "Proyecto no encontrado."
    exit 1
fi

mkdir -p "$PROJECT/docs/dev"

echo "# Smart Tourist Ecosystem" > "$OUTPUT"
echo "" >> "$OUTPUT"
echo "## Project Structure" >> "$OUTPUT"
echo "" >> "$OUTPUT"
echo '```text' >> "$OUTPUT"

tree "$PROJECT" >> "$OUTPUT"

echo '```' >> "$OUTPUT"

echo ""
echo "✔ Documentación generada:"
echo "$OUTPUT"
echo ""