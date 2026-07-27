#!/bin/bash

# ==========================================================
# Smart Tourist Ecosystem
# Script: create_files.sh
# Version: 1.0.0
# Description:
# Genera los archivos base del proyecto utilizando
# archivos de configuración y plantillas.
# ==========================================================

set -e

PROJECT="SmartTouristBQ"

CONFIG_DIR="scripts/config"
TEMPLATE_DIR="scripts/templates"

PROJECT_DIR="$PROJECT"

FILES_CONFIG="$CONFIG_DIR/project_files.conf"

echo ""
echo "=================================================="
echo " Smart Tourist Ecosystem"
echo " File Generator v1.0"
echo "=================================================="
echo ""

# ----------------------------------------------------------
# Verificaciones
# ----------------------------------------------------------

if [ ! -d "$PROJECT_DIR" ]; then
    echo "ERROR:"
    echo "Primero debe ejecutarse create_structure.sh"
    exit 1
fi

if [ ! -f "$FILES_CONFIG" ]; then
    echo "ERROR:"
    echo "No existe project_files.conf"
    exit 1
fi

# ----------------------------------------------------------
# Función para crear un archivo
# ----------------------------------------------------------

create_file(){

    FILE="$1"

    FULL_PATH="$PROJECT_DIR/$FILE"

    mkdir -p "$(dirname "$FULL_PATH")"

    if [ -f "$FULL_PATH" ]; then
        echo "○ Ya existe: $FILE"
        return
    fi

    touch "$FULL_PATH"

    echo "✔ Creado: $FILE"

}

# ----------------------------------------------------------
# Crear archivos
# ----------------------------------------------------------

while IFS= read -r LINE
do

    [[ -z "$LINE" ]] && continue

    [[ "$LINE" =~ ^# ]] && continue

    create_file "$LINE"

done < "$FILES_CONFIG"

echo ""
echo "=================================================="
echo " Generación finalizada"
echo "=================================================="