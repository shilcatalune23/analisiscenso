# HISTORIAL — carpeta `tablero_censo2022`

Registro de tareas: **Pedido / Hecho / Falta**. Entradas nuevas arriba.
Tablero web con el recorte del Censo 2022 (cobertura de salud y sexo, y
departamentos de Catamarca). Dos donas y un gráfico de barras.

---

## 08/12/2026 — Publicado en GitHub

### Pedido
- Subir la carpeta `tablero_censo2022` al repositorio
  <https://github.com/shilcatalune23/analisiscenso>.

### Hecho
- Se clonó el repositorio y se copió **el contenido** de esta carpeta en la raíz
  (`index.html`, `css/`, `js/`, `vendor/`, `datos_censo_2022.xlsx`, `README.md`,
  `REGISTRO_tablero_censo2022.md` e `HISTORIAL.MD`), como se acordó.
- El `README.md` del repositorio (que solo decía «# analisiscenso / Mis datos de
  censo 2022») se reemplazó por el README del tablero.
- Commit `a7c26b9` en la rama `main` y push verificado: 10 archivos,
  `eed1982..a7c26b9`. El repositorio es público.
- Antes de subir se quitaron de la carpeta los duplicados `- Copy` que aparecieron
  al copiar; se comprobó que eran idénticos (SHA-256) a los originales.

### Falta
- GitHub Pages no está activado: el repositorio se ve en GitHub, pero
  `index.html` todavía no tiene URL propia.

---

## 06/12/2026 — Barras verticales

### Pedido
- Pasar el gráfico de departamentos a **barras verticales**.

### Hecho
- El gráfico de los 16 departamentos ahora es de **barras verticales** (eje de
  categorías abajo), ordenado de mayor a menor, con el **valor arriba** de cada
  barra y el globo de ayuda con personas, porcentaje y crecimiento.
- Capital sigue destacada en vino con nombre en rosa claro y valor en negrita;
  el resto va en petróleo.
- Los nombres se **giran solos** para no pisarse: 54° a 1440 px, 66° a 900 px,
  73° a 700 px y 90° en celular. Se quitó el corte de nombres en dos líneas.
- Alturas nuevas del canvas: 440 px en escritorio, 420 px en pantallas de hasta
  900 px y 430 px en celular. En impresión, 120 mm.
- Verificado: `indexAxis: 'x'`, 16 barras, suma 429.562, base de Capital
  `#632D47` y resto `#22404B`, valores arriba dibujados desde 900 px de ancho,
  0 errores de consola y sin desborde horizontal en 1440, 900, 700, 620 y
  390 px. Impresión emulada: 453 px (120 mm), tema claro y salto de página.
- Al cambiar el ancho de la ventana se vuelve a armar el gráfico para recalcular
  el giro de los nombres (probado de 1440 a 390 px: 54° → 90°).

### Falta
- Confirmar si el tablero se publica en un servidor o repositorio.
- Ajustar tonos si hiciera falta: se cambian solo en `js/paleta.js`.

---

## 06/12/2026 — Paleta nueva (grafito, petróleo y vino) y Capital destacada

### Pedido
- Que **Capital se destaque** en el gráfico de departamentos.
- Usar la **paleta de colores de la imagen** enviada.
- Mantener los gráficos de departamentos en **barras horizontales**.

### Hecho
- Paleta leída del archivo adjunto (tres franjas): `#373741` grafito, `#22404B`
  petróleo y `#632D47` vino. Reemplaza a la paleta anterior de cuatro tonos.
- Donas: obra social en petróleo, planes estatales en grafito y sin cobertura en
  vino; separación con el azul noche de las tarjetas.
- Barras: **Capital en vino** con degradé hasta `#A44A75`, nombre en el eje en
  rosa claro (`#EDB6C9`) y valor en negrita; el resto en petróleo con degradé
  suave hasta `#2F5A69`.
- Las marcas de sexo pasaron a vino (mujeres) y petróleo (varones).
- Se mantuvieron las barras **horizontales** (`indexAxis: 'y'`), ordenadas de
  mayor a menor, con valor al final y globo de ayuda con crecimiento.
- Verificado leyendo píxeles del canvas: Capital `#632D47` con final `#A44A75`,
  resto `#22404B`, donas con los tres tonos exactos. Impresión: barras en 148 mm,
  salto de página y colores conservados. 0 errores de consola, sin desborde en
  1440 y 390 px.

### Falta
- Confirmar si el tablero se publica en un servidor o repositorio.
- Ajustar tonos si hiciera falta: se cambian solo en `js/paleta.js`.

---

## 06/12/2026 — Barras de población en lugar de la tabla, y sin nota del pie

### Pedido
- No incluir el listado de los 16 departamentos: reemplazarlo por un **gráfico
  de barras** con la población.
- Borrar del pie la nota «Recorte propio sobre la planilla
  `datos_censo_2022.xlsx`: hojas «9 Salud y sexo» y «13 Deptos Catamarca». No se
  usaron otras hojas del censo.».

### Hecho
- La sección 02 cambió la tabla de 16 filas por un **gráfico de barras
  horizontales** con la población 2022 de cada departamento, ordenada de mayor a
  menor. Se quitó la tabla, su encabezado, el pie con totales y el contenedor
  `#tablaDeptos`.
- Barras con degradé violeta → rosa según la longitud (paleta del pedido
  anterior), valor escrito al final de cada barra y globo de ayuda con personas,
  porcentaje provincial y crecimiento 2010–2022.
- Se agregó una línea de lectura: Capital 43,5 % (186.947 personas), los cuatro
  más poblados casi dos tercios y diez departamentos por debajo de 20.000.
- En pantallas de hasta 620 px los nombres largos se parten en dos líneas y no
  se escriben los valores sobre las barras (quedan en el globo de ayuda).
- Se borró la nota del pie y su estilo (`.pie-nota`). La portada ahora dice «3
  gráficos» en las fichas.
- Impresión: el gráfico de barras entra en 148 mm de alto y la sección de
  departamentos empieza en una página nueva, con las tarjetas sin cortarse.
- Verificado: 3 canvas (2 donas + 1 barra de 16 puntos), 16 barras pintadas,
  suma 429.562, 0 errores y 0 advertencias de consola, sin desborde horizontal en
  1440 y 390 px. Al emular impresión: fondo blanco, textos oscuros y salto de
  página antes de departamentos.

### Falta
- Confirmar si el tablero se publica en un servidor o repositorio.
- Ajustar tonos si hiciera falta: se cambian solo en `js/paleta.js`.

---

## 06/12/2026 — Solo donas, sin CSV y paleta nueva

### Pedido
- No tener muchos gráficos: dejar **solo los de dona** y no agregar más.
- Quitar la descarga CSV de los departamentos de Catamarca («nada de eso»).
- Cambiar la paleta de las donas por la de la imagen enviada.

### Hecho
- Quedaron **dos gráficos**, los dos de dona: cobertura de salud en Catamarca y
  en Argentina. Se eliminaron el área polar de sexo, las barras 100 %, el radar
  de indicadores, las barras de diferencia y las dos barras de departamentos.
- El sexo registrado al nacer pasó a mostrarse como cifras (mujeres 219.098 /
  51,0 %; varones 210.464 / 49,0 %), sin gráfico.
- La sección de departamentos quedó solo con la tabla de 16 filas; se quitó el
  botón «Descargar CSV», la función de descarga y los estilos asociados.
- Se eliminó la sección «Catamarca frente al país»: sus dos gráficos ya no
  existen y la comparación se lee en las dos donas.
- Paleta nueva en `js/paleta.js`, tomada de la imagen adjunta leyendo los
  píxeles: `#0F3460` (obra social), `#533482` (planes estatales), `#E94462`
  (sin cobertura) y `#16213D` como separación entre porciones.
- `js/datos.js` quedó solo con las hojas 9 y 13; se quitó el bloque de la hoja
  «5 Catamarca vs pais», que ya no se usa. Se actualizaron el pie, el README y
  el registro.
- Verificado: 2 canvas de tipo dona, porciones con los hexadecimales pedidos, sin
  botón de CSV, tabla completa con totales, 0 errores de consola y sin desborde
  horizontal en 1440 y 390 px.

### Falta
- Confirmar si el tablero se publica en un servidor o repositorio.
- Ajustar tonos si hiciera falta: se cambian solo en `js/paleta.js`.

---

## 06/12/2026 — Rediseño oscuro y sin sección de colores

### Pedido
- Darle un **estilo nuevo** a la página.
- **Quitar** la sección «Sugerencias de colores», por considerarla innecesaria.

### Hecho
- Rediseñado todo el tablero con estética **oscura tipo dashboard**: fondo
  azul noche, tarjetas con degradé y borde luminoso, portada con grilla sutil,
  títulos con degradado turquesa–azul–violeta, KPIs con acento de color, tabla
  con hover, foco visible en ámbar y barras de scroll propias.
- Eliminada la sección «Sugerencias de color» del `index.html`; también salió
  del menú. La página pasa de 4 secciones a 3.
- Reescrita `css/estilos.css` completa para el tema oscuro, manteniendo el
  responsive (1440 y 390 px) y agregando una versión clara solo para
  impresión/PDF.
- `js/paleta.js` ahora tiene dos juegos: `PALETA` (pantalla, tonos brillantes)
  y `PALETA_CLARA` (impresión, tonos sobre papel). `js/tablero.js` cambia de
  paleta y redibuja los gráficos en `beforeprint`/`afterprint`.
- Ajustados los colores de los gráficos al fondo oscuro: turquesa, ámbar,
  coral, violeta y azul; rampa de departamentos de apagado a brillante con
  Capital en blanco hielo.
- Verificado en navegador: 0 errores y 0 advertencias, 8 gráficos dibujados con
  los colores nuevos, leyendas y tablas completas, sin desborde horizontal en
  1440 ni en 390 px, CSV de 18 líneas y sin la sección de colores.
- El menú ya no se oculta en celular: pasa a una segunda fila de la cabecera,
  con desplazamiento horizontal si no entra. Los enlaces internos usan un
  desplazamiento suave propio que deja libre la cabecera fija y respeta
  `prefers-reduced-motion`.
- Actualizados `README.md` y `REGISTRO_tablero_censo2022.md`.

### Falta
- Confirmar si el tablero se publica en un servidor o repositorio.
- Si algún tono no convence, se cambia solo en `js/paleta.js` (dos valores:
  pantalla e impresión).

---

## 06/12/2026 — Tablero web del Censo 2022

### Pedido
- Crear una página web con dashboards sobre el Censo 2022 de la planilla
  `datos-censo-2022.xlsx`.
- Incluir **solo**: salud y sexo, departamentos de Catamarca y Catamarca
  frente al país (no abarcar todo el censo).
- Sugerir colores para agregar a los gráficos.

### Hecho
- Creada la carpeta `C:\IAGenerativa\tablero_censo2022` con `index.html`,
  `css/estilos.css`, `js/paleta.js`, `js/datos.js`, `js/tablero.js`,
  `vendor/chart.umd.min.js`, `README.md` y este historial.
- Leídas solo las hojas `9 Salud y sexo`, `5 Catamarca vs pais` y
  `13 Deptos Catamarca`; los datos se pasaron a `js/datos.js` sin retoques.
- Armados 8 gráficos: 2 donas de cobertura, área polar de sexo, barras 100 %
  Catamarca/país, radar de 6 indicadores, barras de diferencia en puntos
  porcentuales, barras de población por departamento y barras de variación
  2010–2022. Con leyendas, tablas «Ver los datos», 4 indicadores animados,
  descarga CSV y estilo de impresión.
- Paleta sugerida y aplicada, documentada gráfico por gráfico en
  `js/paleta.js` y en la sección «Sugerencias de color» de la página:
  verde azulado / ámbar / coral para cobertura; violeta / azul para sexo;
  azul / coral para la comparación; rampa verde azulada para departamentos.
- Chart.js 4.4.1 descargado a `vendor/` para que la página funcione sin
  internet y abriéndola con doble clic.
- Verificado en navegador: 0 errores de consola, 8 canvas dibujados, 16 filas
  en la tabla, CSV correcto y sin desborde horizontal en 1440 y 390 px.
- Planilla fuente copiada a la carpeta (SHA-256 verificado); el original de
  `Downloads` se conservó.

### Falta
- Confirmar si el tablero se publica en un servidor/repositorio o si alcanza
  con abrirlo localmente.
- Si se quiere otro esquema de color, indicar cuál: se cambia solo en
  `js/paleta.js`.
