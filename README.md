# Tablero Censo 2022 · Cobertura de salud y territorio

Página web armada con un **recorte** de la planilla `datos_censo_2022.xlsx`
del Censo 2022. Tiene **tres gráficos**: dos donas de cobertura de salud
(Catamarca y país) y un gráfico de **barras con la población de los 16
departamentos**. No hay tabla de departamentos ni descarga de datos.

## Cómo abrirla

Doble clic en `index.html`. No hace falta servidor ni conexión: Chart.js está
guardado en `vendor/chart.umd.min.js` y los datos van dentro de `js/datos.js`.

Si se prefiere un servidor local:

```powershell
python -m http.server 8765 --directory "C:\IAGenerativa\tablero_censo2022"
```

y abrir <http://127.0.0.1:8765/>.

También está en GitHub, con el contenido en la raíz:
<https://github.com/shilcatalune23/analisiscenso>.

## Qué incluye

| Bloque | Hoja del XLSX | Contenido |
|---|---|---|
| Salud y sexo | `9 Salud y sexo` | **Dona de Catamarca**, **dona de Argentina**, cifras de sexo registrado al nacer y tablas de respaldo |
| Departamentos | `13 Deptos Catamarca` | **Gráfico de barras** con la población 2022 de los 16 departamentos |

Detalles:

- Dos donas con leyenda (personas y porcentaje) y tabla «Ver los datos».
- Sexo registrado al nacer como cifras (mujeres, varones, porcentaje), **sin
  gráfico**.
- Barras **verticales** de población 2022, ordenadas de mayor a menor, con el
  valor arriba de cada barra y el crecimiento 2010–2022 en el globo de ayuda.
  **Capital se destaca** en vino; el resto de los departamentos va en petróleo.
  Los nombres se giran en el eje según el ancho disponible.
- Cuatro indicadores animados en la portada.
- Botón de impresión con hoja de estilo propia para PDF.
- **No hay descarga CSV** ni botón para eso, y **no hay tabla de
  departamentos**: el pedido es el gráfico, no el listado.

Ya no hay gráficos de área polar, radar, barras 100 % ni barras de diferencia.
Tampoco se usa la hoja `5 Catamarca vs pais`.

## Archivos

```
tablero_censo2022/
├── index.html                 página completa
├── css/estilos.css            tema oscuro, responsive e impresión
├── js/paleta.js               colores de las donas y de las barras
├── js/datos.js                recorte del censo: hojas 9 y 13
├── js/tablero.js              donas, barras, cifras, contadores e impresión
├── vendor/chart.umd.min.js    Chart.js 4.4.1 (local, sin CDN)
├── datos_censo_2022.xlsx      planilla fuente (sin modificar)
├── README.md                  este archivo
├── REGISTRO_tablero_censo2022.md
└── HISTORIAL.MD
```

## Colores de los gráficos

Salen de la paleta que envió el usuario (tres franjas), tomadas del archivo con
lectura de píxeles:

| Hexadecimal | Color | Uso |
|---|---|---|
| `#22404B` | petróleo | Obra social o prepaga · barras del resto de los departamentos |
| `#373741` | grafito | Programas o planes estatales |
| `#632D47` | vino | No tiene cobertura · barra de **Capital** |
| `#101A2B` | azul noche | Separación entre porciones (fondo de las tarjetas) |

Capital se distingue por color (vino, con un degradé hasta `#A44A75`), por el
nombre del eje en rosa claro y por el valor en negrita. El resto de las barras
va en petróleo con un degradé suave hasta `#2F5A69`.

Todo está en `js/paleta.js`; se cambia un hexadecimal y
se recarga la página. Al imprimir, los gráficos conservan los colores y los
textos pasan a tono oscuro para leerse en papel; al cerrar el diálogo vuelve el
tema oscuro.

## Notas sobre los datos

- Cobertura de salud: población en **viviendas particulares** (Catamarca
  427.625; Argentina 45.618.787).
- Sexo registrado al nacer: población **total** (Catamarca 429.562). Por eso
  los totales de los dos bloques no coinciden.
- Todos los porcentajes se calculan en el navegador a partir de los conteos de
  la planilla; no están escritos a mano.
- La suma de los 16 departamentos de 2022 coincide con la población total de
  Catamarca (429.562), lo que sirve de control. Capital reúne el 43,5 %.
- En celular los nombres de departamentos se leen en vertical y se ocultan los
  valores escritos sobre las barras: se consultan tocando la barra.
- El archivo se llama `datos_censo_2022.xlsx` (con guiones bajos), aunque el
  pedido lo nombrara `datos-censo-2022.xlsx`: es el mismo archivo, sin cambios.

Fuente: INDEC, *Censo Nacional de Población, Hogares y Viviendas 2022.
Resultados definitivos* — <https://censo.gob.ar/index.php/datos_definitivos/>.
