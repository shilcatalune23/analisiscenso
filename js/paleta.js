/* ------------------------------------------------------------------
   paleta.js — colores de los gráficos
   Un solo lugar para ajustar los tonos. La página no muestra una
   sección de colores: esto es configuración interna del tablero.

   Paleta tomada de la muestra del usuario (tres franjas):
     #373741  grafito   → programas o planes estatales
     #22404B  petróleo  → obra social y barras del resto de los departamentos
     #632D47  vino      → no tiene cobertura y barra de Capital (destacada)

   PALETA = tema oscuro (pantalla). PALETA_CLARA = tema de impresión.
   ------------------------------------------------------------------ */

window.PALETA = {
  /* Interfaz de los gráficos (textos, grillas, tooltips, bordes) */
  ui: {
    texto: '#E9EFFA',
    suave: '#93A3BA',
    panel: '#101A2B',
    borde: 'rgba(148, 163, 184, .3)',
    grid: 'rgba(148, 163, 184, .12)',
    ejeCero: 'rgba(233, 239, 250, .55)',
    backdrop: 'rgba(16, 26, 43, .85)',
    tooltipFondo: '#F1F5F9',
    tooltipTitulo: '#0B1220',
    tooltipTexto: '#334155'
  },

  /* Cobertura de salud: los tres tonos de la muestra. */
  cobertura: {
    obra: '#22404B',
    estatal: '#373741',
    sin: '#632D47',
    separador: '#101A2B'
  },

  /* Sexo: vino y petróleo, solo como marca de color. */
  sexo: {
    mujeres: '#632D47',
    varones: '#22404B'
  },

  /* Departamentos: Capital se destaca en vino; el resto va en petróleo.
     El degradé es de izquierda a derecha, así solo la barra larga de
     Capital llega al tono más claro. */
  departamentos: {
    resto: '#22404B',
    restoFin: '#2F5A69',
    capital: '#632D47',
    capitalFin: '#A44A75',
    capitalTexto: '#EDB6C9'
  }
};

/* Tema claro: se usa al imprimir o guardar como PDF, para que los
   textos y las grillas se lean sobre papel blanco. Los gráficos
   conservan los mismos colores. */
window.PALETA_CLARA = {
  ui: {
    texto: '#14213D',
    suave: '#5B677A',
    panel: '#FFFFFF',
    borde: 'rgba(20, 33, 61, .25)',
    grid: 'rgba(20, 33, 61, .08)',
    ejeCero: 'rgba(20, 33, 61, .55)',
    backdrop: 'rgba(255, 255, 255, .85)',
    tooltipFondo: '#14213D',
    tooltipTitulo: '#FFFFFF',
    tooltipTexto: '#E7ECF5'
  },
  cobertura: {
    obra: '#22404B',
    estatal: '#373741',
    sin: '#632D47',
    separador: '#FFFFFF'
  },
  sexo: {
    mujeres: '#632D47',
    varones: '#22404B'
  },
  departamentos: {
    resto: '#22404B',
    restoFin: '#2F5A69',
    capital: '#632D47',
    capitalFin: '#8B3A5C',
    capitalTexto: '#632D47'
  }
};
