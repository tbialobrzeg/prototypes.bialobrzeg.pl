/* Pasek narzędzi podglądu według standardu paczki: narzędzie prototypu, poza element.product-work-surface. */
(function () {
  'use strict';
  const { h } = window.CC;

  function notesKey(state, target) { return `centrum-notes:${state || 'catalog'}:${target}`; }

  window.PreviewToolbar = function ({ manifest, state, target, catalog, onState, onTarget }) {
    const states = manifest.states.map((s) => s.state_id);
    const idx = states.indexOf(state);
    const row1 = h('div', { class: 'ptool-row' },
      h('a', { href: catalog ? `index.html?mode=user_preview&state=${states[0]}&target=${target}` : `catalog.html?target=${target}` }, catalog ? 'Ekrany' : 'Katalog komponentów'));
    if (!catalog) {
      const sel = h('select', { 'aria-label': 'Ekran / stan', onchange: (e) => onState(e.target.value) }, states.map((s) => h('option', { value: s, selected: s === state ? 'selected' : null }, s)));
      row1.append(h('label', {}, 'Ekran / stan '), sel,
        h('button', { 'aria-label': 'Poprzedni stan', onclick: () => onState(states[(idx - 1 + states.length) % states.length]) }, '‹'),
        h('button', { 'aria-label': 'Następny stan', onclick: () => onState(states[(idx + 1) % states.length]) }, '›'),
        h('span', {}, `${idx + 1} / ${states.length}`));
    }
    const row2 = h('div', { class: 'ptool-row' }, manifest.targets.map((t) => h('button', { 'aria-pressed': t.target_id === target ? 'true' : 'false',
      onclick: () => onTarget(t.target_id) }, `${t.target_id} ${t.width}×${t.height}`)));
    const area = h('textarea', { 'aria-label': 'Uwagi do tego stanu', placeholder: 'Uwagi do tego stanu' });
    area.value = localStorage.getItem(notesKey(state, target)) || '';
    area.addEventListener('input', () => localStorage.setItem(notesKey(state, target), area.value));
    const copy = () => {
      const lines = [];
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k.startsWith('centrum-notes:') && localStorage.getItem(k)) { const [, s, t] = k.split(':'); lines.push(`${s} / ${t}: ${localStorage.getItem(k)}`); }
      }
      navigator.clipboard.writeText(lines.sort().join('\n'));
    };
    const row3 = h('div', { class: 'ptool-row' }, h('span', {}, 'Uwagi do tego stanu'), area,
      h('button', { onclick: () => { area.value = ''; localStorage.removeItem(notesKey(state, target)); } }, 'Wyczyść'), h('button', { onclick: copy }, 'Kopiuj'));
    return h('div', { class: 'ptool', 'data-prototype-tool': 'preview-toolbar' }, row1, row2, row3);
  };
})();
