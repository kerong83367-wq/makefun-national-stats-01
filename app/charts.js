/* America by the Numbers — hand-rolled SVG charts.
 * No library, no framework: plain SVG built from the numbers in data.js.
 * Both builders take an element id and an array of {label, value} points.
 */

(function () {
  var NAVY = '#0f2a43';
  var AMBER = '#f5b83d';
  var MUTED = '#5a6b7c';
  var GRID = '#d9e2ea';
  var NEG = '#b3402e';

  function svgOpen(width, height) {
    /* No xmlns attribute: the HTML parser assigns the SVG namespace on its
     * own, and the file then names no web address at all. */
    return '<svg viewBox="0 0 ' + width + ' ' + height + '" role="img">';
  }

  function niceNum(v) {
    return (Math.round(v * 10) / 10).toString();
  }

  /* Line chart: points joined, dots on each point, value labels above. */
  window.renderLineChart = function (id, points, opts) {
    var el = document.getElementById(id);
    if (!el) return;
    var w = 760, h = 300, padL = 52, padR = 16, padT = 30, padB = 34;
    var values = points.map(function (p) { return p.value; });
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var span = max - min || 1;
    min = Math.max(0, min - span * 0.25);
    max = max + span * 0.15;
    span = max - min;
    function x(i) { return padL + (i * (w - padL - padR)) / (points.length - 1); }
    function y(v) { return padT + (1 - (v - min) / span) * (h - padT - padB); }

    var out = svgOpen(w, h);
    var gridVals = [min, min + span / 2, max];
    gridVals.forEach(function (gv) {
      var gy = y(gv);
      out += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) +
        '" y2="' + gy.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
      out += '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) +
        '" text-anchor="end" font-size="12" fill="' + MUTED + '">' + niceNum(gv) + '</text>';
    });
    var path = points.map(function (p, i) {
      return (i === 0 ? 'M' : 'L') + x(i).toFixed(1) + ' ' + y(p.value).toFixed(1);
    }).join(' ');
    out += '<path d="' + path + '" fill="none" stroke="' + AMBER +
      '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>';
    points.forEach(function (p, i) {
      out += '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.value).toFixed(1) +
        '" r="4.5" fill="' + NAVY + '" stroke="#fff" stroke-width="1.5"/>';
      out += '<text x="' + x(i).toFixed(1) + '" y="' + (y(p.value) - 10).toFixed(1) +
        '" text-anchor="middle" font-size="12" font-weight="700" fill="' + NAVY + '">' +
        niceNum(p.value) + '</text>';
      out += '<text x="' + x(i).toFixed(1) + '" y="' + (h - 10) +
        '" text-anchor="middle" font-size="12" fill="' + MUTED + '">' + p.label + '</text>';
    });
    out += '</svg>';
    el.innerHTML = out;
  };

  /* Bar chart: one bar per point, value labels at the bar ends.
   * Handles negative values with a zero baseline. */
  window.renderBarChart = function (id, points, opts) {
    var el = document.getElementById(id);
    if (!el) return;
    var w = 760, rowH = 34, padL = 210, padR = 64, padT = 8, padB = 8;
    var h = padT + padB + points.length * rowH;
    var values = points.map(function (p) { return p.value; });
    var max = Math.max.apply(null, values.concat([0]));
    var min = Math.min.apply(null, values.concat([0]));
    var span = max - min || 1;
    var zeroX = padL + ((0 - min) / span) * (w - padL - padR);
    function barX(v) { return padL + ((v - min) / span) * (w - padL - padR); }

    var out = svgOpen(w, h);
    out += '<line x1="' + zeroX.toFixed(1) + '" y1="' + padT + '" x2="' + zeroX.toFixed(1) +
      '" y2="' + (h - padB) + '" stroke="' + GRID + '" stroke-width="1"/>';
    points.forEach(function (p, i) {
      var cy = padT + i * rowH + rowH / 2;
      var bx = Math.min(zeroX, barX(p.value));
      var bw = Math.abs(barX(p.value) - zeroX);
      var fill = p.value < 0 ? NEG : (opts && opts.highlight === p.label ? NAVY : AMBER);
      out += '<text x="' + (padL - 10) + '" y="' + (cy + 4) + '" text-anchor="end" ' +
        'font-size="13" fill="' + NAVY + '">' + p.label + '</text>';
      out += '<rect x="' + bx.toFixed(1) + '" y="' + (cy - 10) + '" width="' +
        Math.max(bw, 2).toFixed(1) + '" height="20" rx="3" fill="' + fill + '"/>';
      var labX = p.value < 0 ? bx - 8 : bx + bw + 8;
      var anchor = p.value < 0 ? 'end' : 'start';
      out += '<text x="' + labX.toFixed(1) + '" y="' + (cy + 4) + '" text-anchor="' + anchor +
        '" font-size="13" font-weight="700" fill="' + NAVY + '">' +
        (p.value > 0 ? '+' : '') + niceNum(p.value) +
        (opts && opts.suffix ? opts.suffix : '') + '</text>';
    });
    out += '</svg>';
    el.innerHTML = out;
  };
})();
