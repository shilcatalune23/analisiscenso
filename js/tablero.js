/* ==================================================================
   tablero.js — arma KPIs, donas, barras y tablas del tablero
   Requiere: vendor/chart.umd.min.js, js/paleta.js, js/datos.js
   Gráficos: dos donas de cobertura y un gráfico de barras con la
   población de los departamentos. El tema cambia a claro al imprimir
   (beforeprint/afterprint).
   ================================================================== */
(function () {
  'use strict';

  var P = window.PALETA;
  var D = window.CENSO;
  var sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var temaClaro = false;

  /* ---------------- Formatos ---------------- */
  var nf0 = new Intl.NumberFormat('es-AR', { maximumFractionDigits: 0 });
  var nf1 = new Intl.NumberFormat('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  function num(v) { return nf0.format(v); }
  function pct(v) { return nf1.format(v) + '%'; }
  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  /* ---------------- Chart.js: tema ---------------- */
  function aplicarTema() {
    Chart.defaults.font.family = "'Segoe UI', system-ui, -apple-system, 'Helvetica Neue', Arial, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = P.ui.suave;
    Chart.defaults.borderColor = P.ui.grid;
    Chart.defaults.maintainAspectRatio = false;
    Chart.defaults.animation.duration = (sinMovimiento || temaClaro) ? 0 : 900;
    Chart.defaults.plugins.legend.display = false;
    Chart.defaults.plugins.tooltip.backgroundColor = P.ui.tooltipFondo;
    Chart.defaults.plugins.tooltip.titleColor = P.ui.tooltipTitulo;
    Chart.defaults.plugins.tooltip.bodyColor = P.ui.tooltipTexto;
    Chart.defaults.plugins.tooltip.padding = 10;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.boxPadding = 5;
    Chart.defaults.plugins.tooltip.usePointStyle = true;
  }

  /* ---------------- Plugin: total en el centro de la dona ---------------- */
  function pluginCentro(valor, etiqueta) {
    return {
      id: 'centroDona',
      afterDatasetsDraw: function (chart) {
        var meta = chart.getDatasetMeta(0);
        var arco = meta.data[0];
        if (!arco) return;
        var ctx = chart.ctx;
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = P.ui.texto;
        ctx.font = "800 24px 'Segoe UI', system-ui, sans-serif";
        ctx.fillText(valor, arco.x, arco.y - 7);
        ctx.fillStyle = P.ui.suave;
        ctx.font = "600 10px 'Cascadia Code', Consolas, monospace";
        ctx.fillText(etiqueta, arco.x, arco.y + 15);
        ctx.restore();
      }
    };
  }

  /* ---------------- Plugin: valor arriba de cada barra ---------------- */
  function pluginValores() {
    return {
      id: 'valoresBarra',
      afterDatasetsDraw: function (chart) {
        /* En pantallas angostas los valores se superponen: el dato se
           consulta tocando la barra (tooltip). */
        if (!chart.chartArea || chart.chartArea.right - chart.chartArea.left < 560) return;
        var ctx = chart.ctx;
        var meta = chart.getDatasetMeta(0);
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        meta.data.forEach(function (barra, i) {
          var valor = chart.data.datasets[0].data[i];
          var esCapital = deptos[i].nombre === 'Capital';
          ctx.font = esCapital
            ? "800 12px 'Segoe UI', system-ui, sans-serif"
            : "700 11px 'Segoe UI', system-ui, sans-serif";
          ctx.fillStyle = esCapital ? P.departamentos.capitalTexto : P.ui.texto;
          ctx.fillText(num(valor), barra.x, barra.y - 7);
        });
        ctx.restore();
      }
    };
  }

  /* ---------------- KPIs animados ---------------- */
  function animarContadores() {
    document.querySelectorAll('.contador').forEach(function (el) {
      var objetivo = parseFloat(el.dataset.valor);
      var dec = parseInt(el.dataset.decimales || '0', 10);
      var fmt = new Intl.NumberFormat('es-AR', {
        minimumFractionDigits: dec,
        maximumFractionDigits: dec
      });
      if (sinMovimiento) {
        el.textContent = fmt.format(objetivo);
        return;
      }
      var inicio = null;
      var dur = 1200;
      function paso(t) {
        if (inicio === null) inicio = t;
        var p = Math.min(1, (t - inicio) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt.format(objetivo * e);
        if (p < 1) window.requestAnimationFrame(paso);
      }
      window.requestAnimationFrame(paso);
    });
  }

  /* ---------------- Tablas de apoyo ---------------- */
  function tablaHTML(columnas, filas, alinear) {
    var head = columnas.map(function (c, i) {
      return '<th scope="col" class="' + (alinear[i] || '') + '">' + c + '</th>';
    }).join('');
    var body = filas.map(function (fila) {
      var celdas = fila.map(function (celda, i) {
        return '<td class="' + (alinear[i] || '') + '">' + celda + '</td>';
      }).join('');
      return '<tr>' + celdas + '</tr>';
    }).join('');
    return '<table><thead><tr>' + head + '</tr></thead><tbody>' + body + '</tbody></table>';
  }

  function montarTabla(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  /* ==================================================================
     1. SALUD — las dos donas de cobertura
     ================================================================== */
  function cobertura(jurisdiccion) {
    var filas = D.salud.cobertura.map(function (c) {
      return {
        clave: c.clave,
        nombre: c.nombre,
        valor: c[jurisdiccion]
      };
    });
    var total = filas.reduce(function (a, b) { return a + b.valor; }, 0);
    return { filas: filas, total: total };
  }

  function donaCobertura(idCanvas, idLeyenda, idTabla, jurisdiccion) {
    var previo = Chart.getChart(idCanvas);
    if (previo) previo.destroy();

    var datos = cobertura(jurisdiccion);

    new Chart(document.getElementById(idCanvas), {
      type: 'doughnut',
      data: {
        labels: datos.filas.map(function (f) { return f.nombre; }),
        datasets: [{
          data: datos.filas.map(function (f) { return f.valor; }),
          backgroundColor: datos.filas.map(function (f) { return P.cobertura[f.clave]; }),
          borderColor: P.cobertura.separador,
          borderWidth: 3,
          spacing: 1,
          hoverOffset: 8,
          hoverBorderColor: P.cobertura.separador
        }]
      },
      options: {
        responsive: true,
        cutout: '68%',
        layout: { padding: 6 },
        plugins: {
          tooltip: {
            callbacks: {
              label: function (ctx) {
                var v = ctx.parsed;
                return ' ' + num(v) + ' personas · ' + pct(v / datos.total * 100);
              }
            }
          }
        }
      },
      plugins: [pluginCentro(num(datos.total), 'PERSONAS')]
    });

    var leyenda = document.getElementById(idLeyenda);
    if (leyenda) {
      leyenda.innerHTML = datos.filas.map(function (f) {
        return '<li>' +
          '<span class="punto" style="--c:' + P.cobertura[f.clave] + '"></span>' +
          '<span class="nombre">' + esc(f.nombre) + '</span>' +
          '<span class="valor">' + num(f.valor) + '</span>' +
          '<span class="porc">' + pct(f.valor / datos.total * 100) + '</span>' +
          '</li>';
      }).join('');
    }

    montarTabla(idTabla, tablaHTML(
      ['Cobertura', 'Personas', '%'],
      datos.filas.map(function (f) {
        return [esc(f.nombre), num(f.valor), pct(f.valor / datos.total * 100)];
      }).concat([['<strong>Total</strong>', '<strong>' + num(datos.total) + '</strong>', '<strong>100,0%</strong>']]),
      ['', 'num', 'num']
    ));
  }

  /* ==================================================================
     2. SEXO — cifras en texto, sin gráfico
     ================================================================== */
  function datosSexo(jurisdiccion) {
    var s = D.salud.sexo[jurisdiccion];
    var total = s.mujeres + s.varones;
    return {
      total: total,
      mujeres: s.mujeres,
      varones: s.varones,
      pm: s.mujeres / total * 100,
      pv: s.varones / total * 100
    };
  }

  function pintarSexo() {
    var s = datosSexo('catamarca');

    var bloqueM = document.getElementById('datoMujeres');
    var bloqueV = document.getElementById('datoVarones');
    if (bloqueM) bloqueM.style.setProperty('--c', P.sexo.mujeres);
    if (bloqueV) bloqueV.style.setProperty('--c', P.sexo.varones);

    var nM = document.getElementById('sexoMujeres');
    var nV = document.getElementById('sexoVarones');
    var pM = document.getElementById('sexoMujeresPorc');
    var pV = document.getElementById('sexoVaronesPorc');
    if (nM) nM.textContent = num(s.mujeres);
    if (nV) nV.textContent = num(s.varones);
    if (pM) pM.textContent = pct(s.pm);
    if (pV) pV.textContent = pct(s.pv);

    montarTabla('tablaSexo', tablaHTML(
      ['Sexo registrado al nacer', 'Personas', '%'],
      [
        ['Mujeres', num(s.mujeres), pct(s.pm)],
        ['Varones', num(s.varones), pct(s.pv)],
        ['<strong>Total</strong>', '<strong>' + num(s.total) + '</strong>', '<strong>100,0%</strong>']
      ],
      ['', 'num', 'num']
    ));
  }

  /* ==================================================================
     3. DEPARTAMENTOS — gráfico de barras con la población 2022
     ================================================================== */
  var deptos = D.departamentos.slice().sort(function (a, b) { return b.p2022 - a.p2022; });
  var totalDeptos = deptos.reduce(function (a, d) { return a + d.p2022; }, 0);

  function barrasDepartamentos() {
    var previo = Chart.getChart('barrasDeptos');
    if (previo) previo.destroy();

    var mayor = deptos[0].p2022;
    var chico = window.innerWidth <= 620;
    var fuente = chico ? 9 : 10.5;

    /* Giro de los nombres calculado para que no se pisen: cuanto menos
       ancho hay por barra, más vertical se lee la etiqueta. */
    var medidor = document.createElement('canvas').getContext('2d');
    medidor.font = "600 " + fuente + "px 'Segoe UI', system-ui, sans-serif";
    var anchoMax = deptos.reduce(function (a, d) {
      return Math.max(a, medidor.measureText(d.nombre).width);
    }, 0);
    var lienzo = document.getElementById('barrasDeptos');
    var anchoBarra = (lienzo.parentElement.clientWidth - 54) / deptos.length;
    var giro = chico
      ? 90
      : Math.max(40, Math.min(80, Math.ceil(Math.acos(Math.min(1, anchoBarra / anchoMax)) * 180 / Math.PI)));

    new Chart(document.getElementById('barrasDeptos'), {
      type: 'bar',
      data: {
        labels: deptos.map(function (d) { return d.nombre; }),
        datasets: [{
          data: deptos.map(function (d) { return d.p2022; }),
          /* Degradé petróleo para el resto y vino para Capital: la barra
             de Capital es la única que llega al tono más claro. */
          backgroundColor: function (ctx) {
            var chart = ctx.chart;
            var area = chart.chartArea;
            var esCapital = deptos[ctx.dataIndex].nombre === 'Capital';
            var desde = esCapital ? P.departamentos.capital : P.departamentos.resto;
            var hasta = esCapital ? P.departamentos.capitalFin : P.departamentos.restoFin;
            if (!area) return desde;
            var g = chart.ctx.createLinearGradient(0, area.bottom, 0, area.top);
            g.addColorStop(0, desde);
            g.addColorStop(1, hasta);
            return g;
          },
          borderWidth: 0,
          borderRadius: 5,
          borderSkipped: false,
          barPercentage: .8,
          categoryPercentage: .88,
          maxBarThickness: 38
        }]
      },
      options: {
        responsive: true,
        layout: { padding: { top: 26, right: 6, bottom: 0, left: 2 } },
        scales: {
          x: {
            grid: { display: false, drawTicks: false },
            border: { display: false },
            ticks: {
              /* Capital se lee en rosa claro para acompañar el destacado. */
              color: function (ctx) {
                return ctx.index === 0 ? P.departamentos.capitalTexto : P.ui.texto;
              },
              font: { size: fuente, weight: '600' },
              maxRotation: giro,
              minRotation: giro,
              autoSkip: false,
              padding: 6
            }
          },
          y: {
            beginAtZero: true,
            max: Math.ceil(mayor * 1.1 / 10000) * 10000,
            grid: { color: P.ui.grid, drawTicks: false },
            border: { display: false },
            ticks: {
              color: P.ui.suave,
              font: { size: chico ? 9.5 : 10.5 },
              maxTicksLimit: chico ? 4 : 6,
              callback: function (v) { return num(v); }
            }
          }
        },
        plugins: {
          tooltip: {
            callbacks: {
              title: function (items) {
                return deptos[items[0].dataIndex].nombre;
              },
              label: function (ctx) {
                var d = deptos[ctx.dataIndex];
                return ' ' + num(d.p2022) + ' personas · ' + pct(d.p2022 / totalDeptos * 100) + ' de la provincia';
              },
              afterLabel: function (ctx) {
                var d = deptos[ctx.dataIndex];
                return 'Crecimiento 2010–2022: +' + nf1.format(d.pct) + ' %';
              }
            }
          }
        }
      },
      plugins: [pluginValores()]
    });
  }

  /* ---------------- Navegación interna con desplazamiento suave ---------------- */
  function desplazarA(destino) {
    var cab = document.querySelector('.cabecera');
    var margen = (cab ? cab.getBoundingClientRect().height : 0) + 16;
    var y = Math.max(0, Math.round(destino.getBoundingClientRect().top + window.scrollY - margen));

    if (sinMovimiento || Math.abs(y - window.scrollY) < 4) {
      window.scrollTo(0, y);
      return;
    }

    var inicio = window.scrollY;
    var delta = y - inicio;
    var dur = Math.min(900, Math.max(320, Math.abs(delta) * 0.45));
    var t0 = null;

    function paso(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      window.scrollTo(0, inicio + delta * e);
      if (p < 1) window.requestAnimationFrame(paso);
    }
    window.requestAnimationFrame(paso);
  }

  function enlazarAnclas() {
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (ev) {
        var id = a.getAttribute('href');
        if (!id || id.length < 2) return;
        var destino = document.querySelector(id);
        if (!destino) return;
        ev.preventDefault();
        desplazarA(destino);
        if (history.pushState) history.pushState(null, '', id);
        else location.hash = id;
      });
    });
  }

  /* ---------------- Sección activa en la navegación ---------------- */
  function scrollSpy() {
    var enlaces = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
    if (!enlaces.length) return;
    var secciones = enlaces.map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    }).filter(Boolean);
    var programado = false;

    function actualizar() {
      programado = false;
      var y = window.scrollY + 150;
      var actual = secciones[0];
      secciones.forEach(function (s) {
        if (s.offsetTop <= y) actual = s;
      });
      enlaces.forEach(function (a) {
        a.classList.toggle('activo', a.getAttribute('href') === '#' + actual.id);
      });
    }

    window.addEventListener('scroll', function () {
      if (programado) return;
      programado = true;
      window.requestAnimationFrame(actualizar);
    }, { passive: true });
    actualizar();
  }

  /* ---------------- Tema de impresión ---------------- */
  function cambiarTema(claro) {
    temaClaro = claro;
    P = claro ? window.PALETA_CLARA : window.PALETA;
    aplicarTema();
    dibujar();
  }

  /* ---------------- Dibujo completo ---------------- */
  function dibujar() {
    donaCobertura('donaCatamarca', 'leyendaCatamarca', 'tablaCoberturaCat', 'catamarca');
    donaCobertura('donaArgentina', 'leyendaArgentina', 'tablaCoberturaArg', 'argentina');
    pintarSexo();
    barrasDepartamentos();
  }

  /* ---------------- Arranque ---------------- */
  function iniciar() {
    aplicarTema();
    animarContadores();
    dibujar();

    var btnImprimir = document.getElementById('btnImprimir');
    if (btnImprimir) btnImprimir.addEventListener('click', function () { window.print(); });

    window.addEventListener('beforeprint', function () {
      if (!temaClaro) cambiarTema(true);
    });
    window.addEventListener('afterprint', function () {
      if (temaClaro) cambiarTema(false);
    });

    /* El giro de los nombres se calcula al dibujar: al cambiar mucho el
       ancho de la ventana se vuelve a armar el gráfico de barras. */
    var anchoPrevio = window.innerWidth;
    var espera = null;
    window.addEventListener('resize', function () {
      if (Math.abs(window.innerWidth - anchoPrevio) < 40) return;
      anchoPrevio = window.innerWidth;
      window.clearTimeout(espera);
      espera = window.setTimeout(barrasDepartamentos, 180);
    });

    scrollSpy();
    enlazarAnclas();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
