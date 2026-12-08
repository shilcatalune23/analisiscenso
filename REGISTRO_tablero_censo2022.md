# REGISTRO — carpeta `tablero_censo2022`

## Propósito

Reunir el tablero web sobre el Censo 2022 con el recorte pedido: **cobertura de
salud y sexo** y **población de los departamentos de Catamarca**. Tiene tres
gráficos: dos donas de cobertura y un gráfico de barras con la población de los
16 departamentos. No hay tabla de departamentos ni descarga de datos. La
planilla fuente se conserva sin modificar en esta misma carpeta.

## Inventario

| Archivo | Bytes | Descripción |
|---|---:|---|
| `index.html` | 10.566 | Página del tablero (una sola vista, con anclas). |
| `css/estilos.css` | 19.412 | Tema oscuro, responsive, leyendas, tarjetas e impresión. |
| `js/paleta.js` | 2.545 | Paleta de donas y barras: petróleo, grafito y vino. |
| `js/datos.js` | 2.837 | Recorte de las hojas 9 y 13, sin retoques. |
| `js/tablero.js` | 17.798 | Donas, barras verticales, cifras de sexo, contadores e impresión. |
| `vendor/chart.umd.min.js` | 205.399 | Chart.js 4.4.1 local (funciona sin internet). |
| `datos_censo_2022.xlsx` | 25.476 | Planilla fuente original del INDEC. |
| `README.md` | — | Uso, alcance, colores y notas de datos. |
| `REGISTRO_tablero_censo2022.md` | — | Este inventario. |
| `HISTORIAL.MD` | — | Log de tareas (Pedido / Hecho / Falta). |

## Origen de los datos

- Archivo `datos_censo_2022.xlsx` encontrado en
  `C:\Users\bakug\Downloads` (25.476 bytes).
- Se **copió** a esta carpeta el 06/12/2026; el original de `Downloads` se
  conservó para no borrar un archivo de datos sin permiso.
- SHA-256 verificado e idéntico en origen y destino:
  `A86A3F4DFC7EB7ECFD38B18AD1DDF498A8FEC8C2412C4837C515393C844BFA78`.
- Hojas usadas: `9 Salud y sexo` y `13 Deptos Catamarca`.
- La hoja `5 Catamarca vs pais` se usó en una versión anterior (radar y barras
  de diferencia); ya no se usa y sus datos se quitaron de `js/datos.js`.

## Recorte aplicado

| Hoja | Filas tomadas |
|---|---|
| `9 Salud y sexo` | 3 categorías de cobertura y 2 de sexo, columnas Argentina y Catamarca. |
| `13 Deptos Catamarca` | 16 departamentos con población 2022 (y 2010 para el crecimiento del globo de ayuda). |

Se recalcularon en el navegador los totales, los porcentajes de cada categoría
de cobertura y el total de sexo. Control: la suma de los 16 departamentos de
2022 da 429.562, igual a la población total de Catamarca de la hoja de sexo.

## Historial de acciones

| Fecha | Acción |
|---|---|
| 06/12/2026 | Creada la carpeta y movida/copiada la planilla desde Downloads; hash verificado. |
| 06/12/2026 | Extraídas las hojas y armados `datos.js` y `paleta.js`. |
| 06/12/2026 | Construidos `index.html`, `estilos.css` y `tablero.js` (8 gráficos en la primera versión). |
| 06/12/2026 | Descargado Chart.js 4.4.1 a `vendor/` para que la página funcione sin conexión. |
| 06/12/2026 | Pasado a tema oscuro tipo dashboard y quitada la sección «Sugerencias de color». |
| 06/12/2026 | Menú también en pantallas chicas y desplazamiento suave propio para los enlaces internos. |
| 06/12/2026 | **Recorte:** quedaron solo las dos donas de cobertura; se quitaron área polar, barras 100 %, radar, barras de diferencia y las barras de departamentos. Se eliminó la descarga CSV y el botón. |
| 06/12/2026 | Aplicada la paleta enviada por el usuario a las donas: `#0F3460`, `#533482`, `#E94462` y separador `#16213D`. |
| 06/12/2026 | **Barras:** la tabla de los 16 departamentos se reemplazó por un gráfico de barras horizontales de población 2022, con degradé violeta → rosa, valores al final y crecimiento en el globo de ayuda. Se borró la nota del pie. |
| 06/12/2026 | **Paleta nueva y Capital destacada:** se aplicaron los tres tonos de la muestra (`#22404B` petróleo, `#373741` grafito, `#632D47` vino). Capital va en vino (nombre en rosa claro y valor en negrita) y el resto de las barras en petróleo. |
| 06/12/2026 | **Barras verticales:** el gráfico de departamentos pasó de barras horizontales a verticales, con el valor arriba de cada barra y los nombres girados según el ancho disponible (90° en celular). Se ajustaron las alturas del canvas y la impresión a 120 mm. |
| 08/12/2026 | **GitHub:** el contenido de la carpeta se publicó en la raíz de <https://github.com/shilcatalune23/analisiscenso>, rama `main`, commit `a7c26b9`. |

## Verificación

- 3 canvas: dos donas de 3 porciones y un gráfico de barras de 16 puntos, con
  el eje de categorías abajo (barras verticales). No queda ninguna tabla de
  departamentos.
- Barras pintadas con la paleta de la muestra (se comprobó leyendo los píxeles
  del canvas): base `#22404B` en el resto de los departamentos, base `#632D47`
  en Capital y `#A44A75` al final del degradé de Capital. Las donas usan
  `#22404B`, `#373741` y `#632D47`. Suma de las 16 barras: 429.562.
- Sin botón ni función de CSV. Único botón: Imprimir.
- Cifras de sexo: 219.098 mujeres (51,0 %) y 210.464 varones (49,0 %).
- Consola del navegador: 0 errores y 0 advertencias.
- 1440 × 1000, 900, 700, 620 y 390 × 844: sin scroll horizontal. En celular el
  sexo pasa a una columna y el gráfico conserva 312 px de ancho con 262 px de
  área de barras; los nombres se leen a 90° y no se pisan.
- Giro de los nombres calculado según el espacio: 54° a 1440 px, 66° a 900 px,
  73° a 700 px y 90° en pantallas de hasta 620 px.
- Impresión emulada: fondo blanco, títulos oscuros, cabecera oculta, barras de
  120 mm de alto y salto de página antes de la sección de departamentos.
- Capital destacada en las tres señales: barra vino, nombre del eje en rosa
  claro y valor en negrita de 12 px, arriba de la barra.
- Barras **verticales** (`indexAxis: 'x'`, el valor por defecto), ordenadas de
  mayor a menor, con el valor escrito arriba.
- Al cambiar el ancho de la ventana se vuelve a armar el gráfico: probado de
  1440 a 390 px, el giro pasó de 54° a 90° sin desborde.
- Menú: dos enlaces (Salud y sexo / Departamentos) que aterrizan bajo la
  cabecera fija (85 px en escritorio, 109 px en celular).
- Sin texto en el pie sobre las hojas usadas: se borró por pedido del usuario.

## Publicación

- Repositorio: <https://github.com/shilcatalune23/analisiscenso> (público).
- El contenido de esta carpeta está en la **raíz** del repositorio, rama `main`.
- Primer push: commit `a7c26b9` del 08/12/2026, 10 archivos
  (`eed1982..a7c26b9`).
- GitHub Pages: **no activado**; por ahora el tablero se abre con doble clic o
  con un servidor local.

## Pendientes

- Activar GitHub Pages si se quiere una URL para abrir el tablero desde el
  navegador.
- Si se quiere otro tono, se cambia solo en `js/paleta.js`.
- El original de la planilla sigue intacto en `Downloads`.
