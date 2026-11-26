/* America by the Numbers — the states table.
 * Renders all 50 states plus the District of Columbia from data.js, sorts by
 * any column when its header is clicked, and filters by name as you type.
 */

(function () {
  var data = window.SITE_DATA.states.slice();
  var sortKey = 'pop';
  var sortDir = -1;
  var query = '';

  function fmt(n) { return n.toLocaleString('en-US'); }

  function gdpText(millions) {
    if (millions >= 1000000) return '$' + (millions / 1000000).toFixed(2) + ' trillion';
    return '$' + Math.round(millions / 1000) + ' billion';
  }

  function visibleRows() {
    var rows = data.filter(function (s) {
      return s.name.toLowerCase().indexOf(query) !== -1;
    });
    rows.sort(function (a, b) {
      /* The rank column is the default order: population, largest first. */
      var key = sortKey === 'rank' ? 'pop' : sortKey;
      var av = a[key], bv = b[key];
      if (typeof av === 'string') return sortDir * av.localeCompare(bv);
      return sortDir * (av - bv);
    });
    return rows;
  }

  function render() {
    var body = document.getElementById('states-body');
    var count = document.getElementById('states-count');
    if (!body) return;
    var rows = visibleRows();
    var html = '';
    rows.forEach(function (s, i) {
      html += '<tr><td class="num">' + (i + 1) + '</td><td>' + s.name + '</td>' +
        '<td class="num">' + fmt(s.pop) + '</td>' +
        '<td class="num">' + gdpText(s.gdp) + '</td>' +
        '<td class="num">' + s.unemp.toFixed(1) + '%</td></tr>';
    });
    body.innerHTML = html || '<tr><td colspan="5">No state matches that search.</td></tr>';
    if (count) count.textContent = rows.length + ' of 51 shown';
    document.querySelectorAll('th[data-sort]').forEach(function (th) {
      var arrow = th.getAttribute('data-sort') === sortKey ? (sortDir === 1 ? ' ▲' : ' ▼') : '';
      th.textContent = th.getAttribute('data-label') + arrow;
    });
  }

  window.initStatesTable = function () {
    document.querySelectorAll('th[data-sort]').forEach(function (th) {
      th.addEventListener('click', function () {
        var key = th.getAttribute('data-sort');
        if (key === sortKey) { sortDir = -sortDir; }
        else { sortKey = key; sortDir = key === 'name' ? 1 : -1; }
        render();
      });
    });
    var search = document.getElementById('states-search');
    if (search) {
      search.addEventListener('input', function () {
        query = search.value.trim().toLowerCase();
        render();
      });
    }
    render();
  };
})();
