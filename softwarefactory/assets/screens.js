/* Ekrany centrum dowodzenia: składają komponenty z components.js. Wspólne dla prototypu (fixture i stany manifestu)
   i aplikacji (dane z process dashboard data); dane, stan interfejsu i nawigacja przychodzą w ctx. */
(function () {
  'use strict';
  const C = window.CC, h = C.h;

  window.CCScreens = function (ctx) {
  const ui = ctx.ui;
  const data = () => ctx.data;
  function crumbs(parts) {
    const out = [];
    parts.forEach(([label, onClick], i) => {
      if (i) out.push(h('span', { class: 'sep', 'aria-hidden': 'true' }, '/'));
      out.push(onClick ? h('a', { role: 'link', tabindex: '0', 'data-element-id': `element.crumb.${i}`, 'data-interaction-id': 'interaction.navigate-crumb', onclick: onClick }, label) : h('span', { class: 'here' }, label));
    });
    return out;
  }
  function tabs(active) {
    return [['tasks', 'Zadania', 'tasks'], ['requirements', 'Wymagania', 'requirements']].map(([k, label, target]) =>
      h('button', { class: 'tab', role: 'tab', 'aria-current': active === k ? 'page' : null, 'aria-selected': active === k ? 'true' : 'false',
        'data-element-id': `element.tab.${k}`, 'data-interaction-id': 'interaction.open-product-view', onclick: () => ctx.go(target) }, label));
  }
  function refresh() {
    return C.refreshStatus({ status: ui.refresh, refreshedAt: ui.refresh === 'error' ? data().previous_refresh : data().refreshed_at, elementId: 'element.refresh',
      onRefresh: ctx.onRefresh });
  }
  function banner() {
    if (ui.refresh !== 'error') return null;
    return C.errorBanner({ refreshedAt: data().previous_refresh, status: ui.bannerStatus, elementId: 'element.refresh-error',
      onRetry: ctx.onRetry });
  }
  const openProduct = (id) => ctx.openProduct(id);
  const openTask = (id) => ctx.openTask(id);
  const hasDetail = (id) => ctx.canOpenTask(id);

  /* Ekran: Przegląd */
  function overview() {
    const content = h('div', { 'data-screen-id': 'overview' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Przegląd'), h('div', { class: 'sub' }, `${data().products.length} produkty · stan na ${C.dm(ui.refresh === 'error' ? data().previous_refresh : data().refreshed_at)}`))),
      h('div', { class: 'cards' }, data().products.map((p) => C.productCard(p, { elementId: `element.overview.card.${p.id}`, now: data().now, onOpen: () => openProduct(p.id) }))));
    return { crumbs: crumbs([['Przegląd']]), content };
  }

  /* Ekran: Zadania produktu */
  const TASK_STATES = ['open', 'implementing', 'awaiting_verification', 'suspended', 'closed', 'cancelled'];
  function tasks() {
    const all = ctx.tasks;
    const counts = {}; all.forEach((t) => { counts[t.state] = (counts[t.state] || 0) + 1; });
    let rows = all.filter((t) => !ui.filter.length || ui.filter.includes(t.state));
    const q = ui.query.trim().toLowerCase();
    if (q) rows = rows.filter((t) => t.id.toLowerCase().includes(q) || t.title.toLowerCase().includes(q));
    const numericIds = all.every((t) => /-\d+$/.test(t.id));
    const key = { id: (t) => numericIds ? Number(t.id.split('-').pop()) : t.created || '', title: (t) => t.title, state: (t) => TASK_STATES.indexOf(t.state), started: (t) => t.started || '', closed: (t) => t.closed || '',
      duration: (t) => t.duration_minutes ?? -1, returns: (t) => t.returns, questions: (t) => t.user_questions ?? -1, lead_questions: (t) => t.lead_questions }[ui.sort.key];
    rows = rows.slice().sort((a, b) => { const x = key(a), y = key(b); return (x < y ? -1 : x > y ? 1 : 0) * (ui.sort.dir === 'desc' ? -1 : 1); });
    const num = (v) => v ? String(v) : h('span', { class: 'zero' }, '0');
    const columns = [
      { key: 'id', label: 'ID', cell: (r) => h('span', { class: 'mono' }, r.id) },
      { key: 'title', label: 'Tytuł', cell: (r) => r.title },
      { key: 'state', label: 'Stan', cell: (r) => C.stateBadge(r.state, `element.tasks.row.${r.id}.state`) },
      { key: 'started', label: 'Start', cell: (r) => r.started ? h('span', { class: 'num' }, C.dm(r.started)) : h('span', { class: 'zero' }, '—') },
      { key: 'closed', label: 'Zamknięcie', cell: (r) => r.closed ? h('span', { class: 'num' }, C.dm(r.closed)) : h('span', { class: 'zero' }, '—') },
      { key: 'duration', label: 'Czas trwania', right: true, cell: (r) => r.duration_minutes === null ? h('span', { class: 'zero' }, '—') : (r.closed ? C.dur(r.duration_minutes) : `${C.dur(r.duration_minutes)} …`) },
      { key: 'returns', label: 'Zwroty', right: true, cell: (r) => num(r.returns) },
      { key: 'questions', label: 'Pytania do Tomasza', right: true, cell: (r) => r.user_questions === null ? notMeasured() : num(r.user_questions) },
    ];
    if (all.some((t) => 'lead_questions' in t)) columns.push({ key: 'lead_questions', label: 'Pytania Wykonawcy', right: true, cell: (r) => num(r.lead_questions) });
    const clear = () => { ui.filter = []; ui.query = ''; ctx.render(); };
    const content = h('div', { 'data-screen-id': 'tasks' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, `Zadania · ${ctx.product.name}`), h('div', { class: 'sub' }, `${all.length} zadań, ${rows.length} widocznych`))),
      C.filterBar({ states: TASK_STATES, counts, selected: ui.filter, query: ui.query, elementId: 'element.tasks.filters',
        onToggle: (s) => { ui.filter = ui.filter.includes(s) ? ui.filter.filter((x) => x !== s) : [...ui.filter, s]; ctx.render(); },
        onQuery: (v) => { ui.query = v; ctx.render(); document.querySelector('[data-element-id="element.tasks.filters.search"]').focus(); } }),
      C.dataTable({ columns, rows, sort: ui.sort, elementId: 'element.tasks.table', rowNavigable: (r) => hasDetail(r.id), onRow: (r) => openTask(r.id),
        onSort: (k) => { ui.sort = { key: k, dir: ui.sort.key === k && ui.sort.dir === 'desc' ? 'asc' : 'desc' }; ctx.render(); },
        emptyEl: C.emptyState({ title: 'Brak zadań', body: 'Żadne zadanie nie pasuje do filtra i wyszukiwania.', elementId: 'element.tasks.empty',
          action: h('button', { class: 'btn', 'data-element-id': 'element.tasks.empty.clear', 'data-interaction-id': 'interaction.clear-filters', onclick: clear }, 'Wyczyść filtr') }) }));
    return { crumbs: crumbs([['Przegląd', () => ctx.go('overview')], [ctx.product.name]]), tabs: tabs('tasks'), content };
  }

  /* Pytań do Tomasza proces nie zapisuje: stan słowami, nie zero. */
  const notMeasured = () => h('span', { class: 'zero nowrap', title: 'Proces nie zapisuje pytań do Tomasza' }, 'nie mierzone');

  /* Ekran: Zadanie */
  function taskDetail() {
    const d = ctx.detail;
    const t = d.task || ctx.tasks.find((x) => x.id === ui.task);
    if (!d.states.length) return taskWithoutTelemetry(t);
    const start = d.states[0].start;
    const last = d.states[d.states.length - 1];
    const open = !last.end && !['closed', 'cancelled'].includes(last.state);
    const end = open ? ctx.openEnd : last.end || last.start;
    const cursorAt = ui.selection && ui.selection.kind === 'event' ? ui.selection.data.at : null;
    const select = (sel) => { ui.selection = ui.selection && ui.selection.id === sel.id ? null : sel; ctx.render(); };
    const selId = ui.selection ? ui.selection.id : null;
    const fact = (label, value, id) => C.metric({ variant: 'fact', label, value, elementId: id });
    const content = h('div', { 'data-screen-id': 'task-detail' },
      h('div', { class: 'page-head' },
        h('div', {}, h('h1', {}, h('span', { class: 'mono head-id' }, t.id), t.title),
          taskSub(t)),
        h('div', { class: 'lead_questions' in t ? 'facts six' : 'facts' },
          fact('Start', t.started ? C.dm(t.started) : '—', 'element.task-detail.fact.start'),
          fact(open ? 'Trwa' : 'Zamknięcie', open ? 'teraz' : t.closed ? C.dm(t.closed) : '—', 'element.task-detail.fact.end'),
          fact('Czas trwania', open ? `${C.dur(t.duration_minutes)} …` : C.dur(t.duration_minutes), 'element.task-detail.fact.duration'),
          fact('Zwroty', String(t.returns), 'element.task-detail.fact.returns'),
          fact('Pytania do Tomasza', t.user_questions === null ? 'nie mierzone' : String(t.user_questions), 'element.task-detail.fact.questions'),
          'lead_questions' in t ? fact('Pytania Wykonawcy', String(t.lead_questions), 'element.task-detail.fact.lead-questions') : null)),
      h('section', { class: 'panel', 'aria-label': 'Przebieg zadania' },
        h('h2', {}, 'Przebieg', h('span', { class: 'muted' }, open ? `od ${C.hm(start)} do teraz` : `${C.hm(start)}–${C.hm(end)}, ${C.dm(start).slice(0, 5)}`)),
        C.stateTimeline({ detail: d, start, end, now: data().now, selected: selId, onSelect: select, elementId: 'element.task-detail.states' }),
        h('div', { class: 'tl-gap' }),
        C.workTimeline({ detail: d, start, end, now: data().now, selected: selId, onSelect: select, cursorAt, elementId: 'element.task-detail.work' })),
      h('div', { class: 'detail-grid' },
        h('section', { class: 'panel', 'aria-label': 'Zdarzenia' }, h('h2', {}, 'Zdarzenia', h('span', { class: 'muted' }, String(d.events.length))),
          C.eventList({ events: d.events, selected: selId, onSelect: select, elementId: 'element.task-detail.events' })),
        h('section', { class: 'panel', 'aria-label': 'Podział czasu pracy' }, h('h2', {}, 'Podział czasu pracy'),
          C.categoryBreakdown({ detail: d, elementId: 'element.task-detail.breakdown' }))));
    const panel = ui.selection ? C.detailPanel({ selection: ui.selection, onClose: () => { ui.selection = null; ctx.render(); }, onOpenTask: openTask, elementId: 'element.task-detail.detail' }) : null;
    return { crumbs: crumbs([['Przegląd', () => ctx.go('overview')], [ctx.product.name, () => ctx.go('tasks')], [t.id]]), tabs: tabs('tasks'), content, panel };
  }

  function taskSub(t) {
    return h('div', { class: 'sub' }, C.stateBadge(t.state, 'element.task-detail.state'), t.requirement_refs.length ? `wymaganie ${t.requirement_refs.join(', ')}` : null,
      t.commit ? h('span', { class: 'mono' }, `commit ${t.commit}`) : null);
  }
  /* Zadanie sprzed telemetrii (albo bez zdarzeń): nagłówek i stan słowami zamiast osi. */
  function taskWithoutTelemetry(t) {
    const content = h('div', { 'data-screen-id': 'task-detail' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, h('span', { class: 'mono head-id' }, t.id), t.title), taskSub(t))),
      h('section', { class: 'panel', 'aria-label': 'Przebieg zadania' }, h('h2', {}, 'Przebieg'),
        C.emptyState({ title: 'Brak telemetrii', body: 'Zadanie nie ma zapisanych przejść stanów ani pracy aktorów, więc osi i zdarzeń nie da się pokazać.',
          elementId: 'element.task-detail.no-telemetry' })));
    return { crumbs: crumbs([['Przegląd', () => ctx.go('overview')], [ctx.product.name, () => ctx.go('tasks')], [t.id]]), tabs: tabs('tasks'), content };
  }

  /* Ekran: Wymagania produktu */
  function requirements() {
    const reqs = ctx.requirements;
    const crit = reqs.flatMap((r) => r.criteria);
    const res = crit.map(C.criterionResult);
    const n = (k) => res.filter((x) => x === k).length;
    const content = h('div', { 'data-screen-id': 'requirements' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, `Wymagania · ${ctx.product.name}`), h('div', { class: 'sub' }, `${reqs.length} wymagań, ${crit.length} kryteriów · ostatni pełny przebieg ${ctx.product.last_full_run ? C.dm(ctx.product.last_full_run.at) : '—'}`)),
        crit.length || !reqs.some((r) => r.status) ? h('div', { class: 'facts four' },
          C.metric({ value: n('pass'), label: 'kryteria zielone', elementId: 'element.requirements.metric.pass' }),
          C.metric({ value: n('fail'), label: 'kryteria czerwone', tone: n('fail') ? 'critical' : null, elementId: 'element.requirements.metric.fail' }),
          C.metric({ value: n('stale') + n('not_run'), label: 'nieaktualne', tone: n('stale') ? 'warning' : null, elementId: 'element.requirements.metric.stale' }),
          C.metric({ value: n('no_test') + n('planned'), label: 'bez testu', tone: n('no_test') ? 'warning' : null, elementId: 'element.requirements.metric.gaps' }))
          : h('div', { class: 'muted', 'data-element-id': 'element.requirements.process-note' }, 'Wymagania procesu: stan z kwartalnej oceny procesu, bez przypadków testów.')),
      h('div', { class: 'reqs' }, reqs.map((r) => C.requirementRow(r, { expanded: ui.expanded.includes(r.id), elementId: `element.requirements.req.${r.id}`,
        onToggle: () => { ui.expanded = ui.expanded.includes(r.id) ? ui.expanded.filter((x) => x !== r.id) : [...ui.expanded, r.id]; ctx.render(); },
        onOpen: () => ctx.openRequirement(r.id),
        onOpenTask: openTask }))));
    return { crumbs: crumbs([['Przegląd', () => ctx.go('overview')], [ctx.product.name]]), tabs: tabs('requirements'), content };
  }

  /* Ekran: Wymaganie */
  function requirementDetail() {
    const r = ctx.requirements.find((x) => x.id === ui.requirement);
    const selId = ui.selection ? ui.selection.id : null;
    /* Przypadek pokrywający kilka kryteriów ma w każdym kryterium własny element: …case.<przypadek>@<kryterium>. */
    const uses = {}; r.criteria.forEach((c) => c.cases.forEach((k) => { uses[k.id] = (uses[k.id] || 0) + 1; }));
    const caseId = (k, c) => `element.requirement-detail.case.${k.id}${uses[k.id] > 1 ? `@${c.id}` : ''}`;
    const content = h('div', { 'data-screen-id': 'requirement-detail' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, h('span', { class: 'mono head-id' }, r.id), r.title),
        h('div', { class: 'sub' }, r.status ? `stan: ${r.status}` : `${r.criteria.length} kryteria · zadania:`, r.tasks.map((t) => h('a', { class: 'link mono', role: 'link', tabindex: '0', 'data-element-id': `element.requirement-detail.task.${t}`,
          'data-interaction-id': 'interaction.open-task', onclick: () => openTask(t) }, t))))),
      r.criteria.map((c) => h('section', { class: 'panel', 'aria-label': `Kryterium ${c.id}`, 'data-element-id': `element.requirement-detail.criterion.${c.id}` },
        h('h2', {}, h('span', { class: 'mono' }, c.id), h('span', { class: 'crit-text' }, c.text), C.resultBadge(C.criterionResult(c), `element.requirement-detail.criterion.${c.id}.result`)),
        c.cases.length ? c.cases.map((k) => { const id = caseId(k, c); return C.testCaseRow(k, { selected: selId === id, elementId: id,
          onSelect: () => { ui.selection = selId === id ? null : { kind: 'case', id, data: k }; ctx.render(); } }); })
          : C.emptyState({ title: c.planned ? `Test zaplanowany w ${c.planned}` : 'Brak testu', body: c.planned ? 'Luka ma otwarte zadanie, które doda test.' : 'Kryterium nie ma przypadku testu ani zadania, które go doda.', elementId: `element.requirement-detail.criterion.${c.id}.empty` }))),
      r.status && !r.criteria.length ? h('section', { class: 'panel', 'aria-label': 'Stan wymagania procesu' },
        C.emptyState({ title: `Stan: ${r.status}`, body: 'Wymaganie procesu nie ma kryteriów z przypadkami testów; jego stan ocenia kwartalna ocena procesu.',
          elementId: 'element.requirement-detail.process-status' })) : null);
    const panel = ui.selection ? C.detailPanel({ selection: ui.selection, onClose: () => { ui.selection = null; ctx.render(); }, onOpenTask: openTask, elementId: 'element.requirement-detail.detail' }) : null;
    return { crumbs: crumbs([['Przegląd', () => ctx.go('overview')], [ctx.product.name, () => ctx.go('requirements')], [r.id]]), tabs: tabs('requirements'), content, panel };
  }

  const SCREENS = { overview, tasks, 'task-detail': taskDetail, requirements, 'requirement-detail': requirementDetail };
  /* Cały ekran w powłoce aplikacji: produkty, okruszki, zakładki, odświeżenie, pasek błędu, treść i panel. */
  function frame(screenId) {
    const s = SCREENS[screenId]();
    return C.appShell({ products: data().products, currentProduct: screenId === 'overview' ? null : ui.product, crumbs: s.crumbs, tabs: s.tabs,
      refresh: refresh(), banner: banner(), content: s.content, panel: s.panel, onProduct: openProduct, onHome: () => ctx.go('overview') });
  }
  return { frame, screens: Object.keys(SCREENS) };
  };
})();
