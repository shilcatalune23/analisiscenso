/* ------------------------------------------------------------------
   datos.js — recorte del Censo 2022 usado en este tablero
   Fuente: datos_censo_2022.xlsx (INDEC, resultados definitivos)
   Hojas usadas: "9 Salud y sexo" y "13 Deptos Catamarca"
   No se agregaron datos que no estén en la planilla.
   ------------------------------------------------------------------ */

window.CENSO = {
  fuente: {
    titulo: 'Censo Nacional de Población, Hogares y Viviendas 2022',
    organismo: 'INDEC — Resultados definitivos',
    anio: 2022,
    url: 'https://censo.gob.ar/index.php/datos_definitivos/',
    archivo: 'datos_censo_2022.xlsx'
  },

  /* Hoja "9 Salud y sexo"
     Cobertura = población en viviendas particulares.
     Sexo = población total (por eso los totales difieren un poco). */
  salud: {
    cobertura: [
      {
        clave: 'obra',
        nombre: 'Obra social o prepaga',
        detalle: 'Incluye PAMI',
        argentina: 27787124,
        catamarca: 241714
      },
      {
        clave: 'estatal',
        nombre: 'Programas o planes estatales',
        detalle: 'Cobertura pública',
        argentina: 1514231,
        catamarca: 11996
      },
      {
        clave: 'sin',
        nombre: 'No tiene cobertura',
        detalle: 'Sin obra social ni plan estatal',
        argentina: 16317432,
        catamarca: 173915
      }
    ],
    sexo: {
      argentina: { mujeres: 23705494, varones: 22186791 },
      catamarca: { mujeres: 219098, varones: 210464 }
    }
  },

  /* Hoja "13 Deptos Catamarca" */
  departamentos: [
    { nombre: 'Ambato', p2010: 4463, p2022: 5129, abs: 666, pct: 14.9 },
    { nombre: 'Ancasti', p2010: 2917, p2022: 3302, abs: 385, pct: 13.2 },
    { nombre: 'Andalgalá', p2010: 18132, p2022: 19678, abs: 1546, pct: 8.5 },
    { nombre: 'Antofagasta de la Sierra', p2010: 1436, p2022: 2022, abs: 586, pct: 40.8 },
    { nombre: 'Belén', p2010: 27843, p2022: 30569, abs: 2726, pct: 9.8 },
    { nombre: 'Capayán', p2010: 16085, p2022: 19885, abs: 3800, pct: 23.6 },
    { nombre: 'Capital', p2010: 159703, p2022: 186947, abs: 27244, pct: 17.1 },
    { nombre: 'El Alto', p2010: 3570, p2022: 4375, abs: 805, pct: 22.5 },
    { nombre: 'Fray Mamerto Esquiú', p2010: 11896, p2022: 14625, abs: 2729, pct: 22.9 },
    { nombre: 'La Paz', p2010: 22638, p2022: 26370, abs: 3732, pct: 16.5 },
    { nombre: 'Paclín', p2010: 4185, p2022: 4725, abs: 540, pct: 12.9 },
    { nombre: 'Pomán', p2010: 10776, p2022: 12260, abs: 1484, pct: 13.8 },
    { nombre: 'Santa María', p2010: 22548, p2022: 26929, abs: 4381, pct: 19.4 },
    { nombre: 'Santa Rosa', p2010: 12034, p2022: 13322, abs: 1288, pct: 10.7 },
    { nombre: 'Tinogasta', p2010: 22360, p2022: 25395, abs: 3035, pct: 13.6 },
    { nombre: 'Valle Viejo', p2010: 27242, p2022: 34029, abs: 6787, pct: 24.9 }
  ]
};
