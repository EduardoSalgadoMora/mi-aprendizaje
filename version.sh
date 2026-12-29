#!/bin/sh
# Antes de publicar: pone una versión nueva a los estilos y scripts de todas las páginas,
# para que el navegador no siga usando los viejos.   sh version.sh
cd "$(dirname "$0")" || exit 1
v=$(date +%Y%m%d%H%M)
sed -i -E "s#(src|href)=\"((js|css|data)/[^\"?]+)(\?v=[0-9]+)?\"#\1=\"\2?v=$v\"#g" *.html
echo "Versión $v"
