#!/bin/bash

# ==========================================================
# Smart Tourist Ecosystem
# Script: verify_structure.sh
# Version: 1.0.0
# Description:
# Verifica la estructura oficial del proyecto.
# ==========================================================

PROJECT="SmartTouristBQ"

CONFIG_DIR="scripts/config"

STRUCTURE_FILE="$CONFIG_DIR/project_structure.conf"
FILES_FILE="$CONFIG_DIR/project_files.conf"

echo ""
echo "=================================================="
echo " Smart Tourist Ecosystem"
echo " Structure Verification"
echo "=================================================="
echo ""

#------------------------------------------------------------
# Verificar proyecto
#------------------------------------------------------------

if [ ! -d "$PROJECT" ]; then
    echo "ERROR:"
    echo "No existe el proyecto."
    exit 1
fi

DIRECTORIES_OK=0
DIRECTORIES_FAIL=0

FILES_OK=0
FILES_FAIL=0

echo ""
echo "Verificando directorios..."
echo ""

while IFS= read -r LINE
do

    [[ -z "$LINE" ]] && continue
    [[ "$LINE" =~ ^# ]] && continue

    if [ -d "$PROJECT/$LINE" ]; then
        echo "✔ $LINE"
        ((DIRECTORIES_OK++))
    else
        echo "✘ $LINE"
        ((DIRECTORIES_FAIL++))
    fi

done < "$STRUCTURE_FILE"

echo ""
echo "Verificando archivos..."
echo ""

while IFS= read -r LINE
do

    [[ -z "$LINE" ]] && continue
    [[ "$LINE" =~ ^# ]] && continue

    if [ -f "$PROJECT/$LINE" ]; then
        echo "✔ $LINE"
        ((FILES_OK++))
    else
        echo "✘ $LINE"
        ((FILES_FAIL++))
    fi

done < "$FILES_FILE"

echo ""
echo "=================================================="

echo "Directorios OK : $DIRECTORIES_OK"
echo "Directorios Faltantes : $DIRECTORIES_FAIL"

echo ""

echo "Archivos OK : $FILES_OK"
echo "Archivos Faltantes : $FILES_FAIL"

echo "=================================================="

if [ "$DIRECTORIES_FAIL" -eq 0 ] && [ "$FILES_FAIL" -eq 0 ]; then
    echo ""
    echo "Estado del proyecto: OK"
else
    echo ""
    echo "Estado del proyecto: INCOMPLETO"
fi