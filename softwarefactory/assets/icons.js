/* Własne ikony Dyspozytorni: siatka 16 × 16, linia 1,5, zaokrąglone końce, kolor z tekstu (currentColor).
   Ikona nigdy nie jest jedyną informacją: ma podpis obok (aria-hidden) albo `label` (role img). */
(function () {
  'use strict';
  const SVG = 'http://www.w3.org/2000/svg';
  const DOT = (x, y) => `M${x} ${y}h.01`;
  const PATHS = {
    /* wyniki */
    pass: 'M3.5 8.5l3 3 6-7', fail: 'M4 4l8 8M12 4l-8 8', stale: `M8 3.5v5.5${DOT(8, 12.3)}`, no_test: 'M3.5 8h9', not_run: 'M8 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8',
    planned: 'M8 2.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11M8 5v3.2l2.2 1.4', running: 'M13 8a5 5 0 1 1-1.6-3.7M13 2.5v3h-3', manual: 'M3 13l.7-3L10.5 3.2l2.3 2.3L6 12.3z',
    /* zdarzenia */
    created: 'M8 3.5v9M3.5 8h9', started: 'M5 3.5l7 4.5-7 4.5z', question: `M5.5 6a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.8-1.1 1.6${DOT(8, 12.5)}`, answer: 'M3 3.5h10v7H7.5L4.5 13v-2.5H3z',
    candidate: 'M8 10V2.5M5 5.5l3-3 3 3M3 9.5V13h10V9.5', return: 'M6 3L3 6l3 3M3 6h6.5a3.5 3.5 0 0 1 0 7H6', user_acceptance: 'M8 2.5l1.7 3.5 3.8.5-2.8 2.7.7 3.8L8 11.2 4.6 13l.7-3.8L2.5 6.5 6.3 6z',
    plan: 'M6 4h7M6 8h7M6 12h7M3 4h.01M3 8h.01M3 12h.01', commit: 'M8 5.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M1.5 8h4M10.5 8h4', suspended: 'M5.5 3.5v9M10.5 3.5v9', cancelled: 'M8 2.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11M4.2 4.2l7.6 7.6',
    event: DOT(8, 8),
    /* stacje */
    order: 'M4 2.5h5.5L12.5 5.5v8H4zM9 2.5V6h3.5M6.5 9h3.5M6.5 11.2h2', build: 'M2.5 13.5h6M4 13.5V11h3v2.5M5.5 11L4 6.5 9 3l3 3M4 6.5h.01M9 3h.01M12 6v2.5M10.7 10V8.5h2.6V10', gates: 'M3 13.5V3.5h10v10M3 6.5h10M8 6.5v7M5.5 9.5h5',
    review: 'M7 2.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9M10.3 10.3l3.2 3.2M5 7l1.5 1.5L9 5.8', done: 'M2.5 5.5L8 2.5l5.5 3v6L8 13.5l-5.5-2zM2.5 5.5L8 8l5.5-2.5M8 8v5.5',
    external: 'M6.5 3.5h-3v9h9v-3M9 2.5h4.5V7M13.5 2.5l-6 6',
    /* role */
    lead: 'M8 2.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M3 13.5c0-2.8 2.2-4 5-4s5 1.2 5 4M8 9.5v2.5', executor: 'M10.5 2.5a3 3 0 0 0-3 4L2.8 11.2a1.4 1.4 0 0 0 2 2L9.5 8.5a3 3 0 0 0 4-3.8L11.5 6.5 9.7 6.3 9.5 4.5z',
    reviewer: 'M1.5 8S4 3.5 8 3.5 14.5 8 14.5 8 12 12.5 8 12.5 1.5 8 1.5 8M8 6.2a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6', other: 'M5.5 4a2 2 0 1 0 0 4a2 2 0 1 0 0-4M2 13c0-2 1.5-3 3.5-3S9 11 9 13M10.5 5a1.7 1.7 0 1 1 0 3.4M11 10.2c1.8.1 3 1 3 2.8',
    /* rodzaje produktów */
    game: `M5 5h6a3.5 3.5 0 0 1 3.5 3.5V10a2 2 0 0 1-3.6 1.2L10 10H6l-.9 1.2A2 2 0 0 1 1.5 10V8.5A3.5 3.5 0 0 1 5 5M5 6.7v2M4 7.7h2${DOT(10.8, 7.7)}`, tool: 'M2.5 3.5h11v7h-11zM5.5 13.5h5M8 10.5v3M5 6l1.5 1.3L5 8.5M8.5 8.5H11',
    process: 'M8 5.8a2.2 2.2 0 1 0 0 4.4a2.2 2.2 0 1 0 0-4.4M8 1.8v2M8 12.2v2M1.8 8h2M12.2 8h2M3.6 3.6L5 5M11 11l1.4 1.4M12.4 3.6L11 5M5 11l-1.4 1.4', product: 'M2.5 13.5V7l3.5 2V7l3.5 2V3.5h4v10zM5 11.5h.01M8 11.5h.01M11 11.5h.01',
  };
  const PRODUCT_KIND = { bloomgrid: ['game', 'gra'], kio: ['tool', 'narzędzie'], openwebui: ['tool', 'narzędzie'], proces: ['process', 'proces'] };

  /* icon('pass') przy podpisie; icon('pass', { label: 'zielony' }), gdy podpisu obok nie ma. */
  function icon(name, { size = 16, label } = {}) {
    if (!PATHS[name]) throw new Error(`Nieznana ikona: ${name}`);
    const svg = document.createElementNS(SVG, 'svg'), path = document.createElementNS(SVG, 'path');
    const attrs = { class: 'icon', viewBox: '0 0 16 16', width: size, height: size, fill: 'none', stroke: 'currentColor', 'stroke-width': 1.5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'data-icon': name };
    Object.assign(attrs, label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' });
    Object.entries(attrs).forEach(([k, v]) => svg.setAttribute(k, v));
    path.setAttribute('d', PATHS[name]);
    svg.append(path);
    return svg;
  }
  const productKind = (id) => PRODUCT_KIND[id] || ['product', 'produkt'];
  const has = (name) => Object.prototype.hasOwnProperty.call(PATHS, name);
  window.CCIcons = { icon, has, productKind, names: Object.keys(PATHS) };
})();
