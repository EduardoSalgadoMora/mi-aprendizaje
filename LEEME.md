# Mi aprendizaje

Web para aprender música (guitarra, ukelele y piano) y circo (bolas, mazas, aros, contact ball y monociclo). Se abre con doble clic en `index.html`: no necesita servidor ni instalar nada.

## Carpetas

```
index.html      Inicio: progreso de todas las disciplinas
guitarra.html   Guitarra: hoy toca, afinar, partes de la guitarra, cómo leer un diagrama
acordes.html    Acordes por niveles (con sonido, «lo domino» y vídeos)
rasgueos.html   Rasgueos y arpegios con metrónomo
canciones.html  Canciones de práctica, modo práctica y canciones propias (guitarra o ukelele)
ukelele.html    Ukelele: afinación, acordes de 4 cuerdas, canciones y vídeos
piano.html      Piano: teclado, canciones con notas de colores, dedos, letra y nombre de cada nota. Al imprimir sale una ficha A4 (js/ficha-piano.js).
                También cómo poner las manos (#manos) y acordes con sus dedos (#acordes)
circo.html      Circo: resumen de disciplinas y qué es el siteswap
bolas.html, mazas.html, aros.html, contact.html, monociclo.html
                Trucos por niveles con pasos, animación (siteswap), dominio de 0 a 10 y vídeos
numero.html     Mi número: monta rutinas por secciones con línea de tiempo, aplausos y modo ensayo
videos.html     Videoteca de YouTube
practica.html   Plan de 8 semanas, cronómetro, calendario, cambios de un minuto, metrónomo
notas.html      Notas personales y copia de seguridad

css/estilos.css Todo el diseño
js/             Código (comun.js = lo compartido; un archivo por página)
data/           Contenido que puedes editar con el Bloc de notas:
  acordes.js    Acordes de guitarra y niveles
  ukelele.js    Acordes de ukelele y niveles
  rasgueos.js   Patrones de rasgueo
  canciones.js  Canciones de práctica
  videos.js     Vídeos fijos de YouTube
  plan.js       Plan de práctica de guitarra
  piano.js      Canciones de piano (arriba explica cómo añadir una)
  piano-acordes.js  Acordes de piano, inversiones y ruedas para practicar
  circo.js      Disciplinas de circo, niveles y trucos
img/            Logo, ilustraciones e iconos (SVG)
```

## Añadir vídeos de YouTube

- **Desde la web**: página *Vídeos* (o el botón *Vídeos* de un acorde, rasgueo o canción). Pega el enlace y guarda. Queda en este navegador.
- **Fijos**: en *Vídeos* pulsa «Copiar para videos.js» y pégalo dentro de `window.VIDEOS_FIJOS = [ ... ]` en `data/videos.js`. También puedes escribirlos a mano siguiendo el modelo del propio archivo.

Cada vídeo lleva `tipo` (`acorde`, `ukelele`, `rasgueo`, `cancion`, `piano`, `truco` o `suelto`) y `ref` (el `id` del acorde, rasgueo o canción; en circo `disciplina:truco`, p. ej. `bolas:cascada-3`, o `bolas:` para vídeos generales de bolas).

## Tus datos

Notas, vídeos guardados, canciones propias y progreso se guardan en el navegador. Haz de vez en cuando una copia en *Notas → Copia de seguridad*.

## Publicar cambios

Ejecuta `sh version.sh` antes del commit: cambia el `?v=` de estilos y scripts para que baste con recargar la página (F5) y se vea lo nuevo.
