/* Ekrany Dyspozytorni Fabryk: składają komponenty z components.js. Wspólne dla prototypu (fixture i stany manifestu)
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

  function taskLine() {
    const d = ctx.detail, t = d.task || ctx.tasks.find((x) => x.id === ui.task), task = { ...t, states: d.states, events: d.events };
    if ('question' in d) task.question = d.question;
    return C.productionLine({ task, now: data().now, activityAt: d.activity_at, dataAt: data().data_at, titled: false, elementId: 'element.task-detail.line' });
  }
  const cards = () => data().products.map((p) => C.productCard(p, { elementId: `element.overview.card.${p.id}`, now: data().now, onOpen: () => openProduct(p.id) }));
  const lines = () => C.lineList({ products: data().products, now: data().now, elementId: 'element.overview.line', onOpen: (p) => ctx.openTask(p.active_task.id, p.id) });
  /* Części ekranu zależne od zegara (świeżość pracy, czasy), z ID do podmiany w miejscu. */
  const timed = (screen) => screen === 'overview' ? [...cards(), lines()] : screen === 'task-detail' ? [taskLine()] : [];

  /* Ekran: Fabryki */
  function overview() {
    const content = h('div', { 'data-screen-id': 'overview' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, 'Fabryki'), h('div', { class: 'sub' }, `${data().products.length} ${C.plural(data().products.length, 'fabryka', 'fabryki', 'fabryk')} · stan na ${C.dm(ui.refresh === 'error' ? data().previous_refresh : data().refreshed_at)}`))),
      h('div', { class: 'cards' }, cards()),
      lines());
    return { crumbs: crumbs([['Fabryki']]), content };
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
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, `Zadania · ${ctx.product.name}`), h('div', { class: 'sub' }, `${all.length} ${C.plural(all.length, 'zadanie', 'zadania', 'zadań')}, ${rows.length} ${C.plural(rows.length, 'widoczne', 'widoczne', 'widocznych')}`, C.productLinks(ctx.product, { elementId: 'element.tasks.links' })))),
      C.filterBar({ states: TASK_STATES, counts, selected: ui.filter, query: ui.query, elementId: 'element.tasks.filters',
        onToggle: (s) => { ui.filter = ui.filter.includes(s) ? ui.filter.filter((x) => x !== s) : [...ui.filter, s]; ctx.render(); },
        onQuery: (v) => { ui.query = v; ctx.render(); document.querySelector('[data-element-id="element.tasks.filters.search"]').focus(); } }),
      C.dataTable({ columns, rows, sort: ui.sort, elementId: 'element.tasks.table', rowNavigable: (r) => hasDetail(r.id), onRow: (r) => openTask(r.id),
        onSort: (k) => { ui.sort = { key: k, dir: ui.sort.key === k && ui.sort.dir === 'desc' ? 'asc' : 'desc' }; ctx.render(); },
        emptyEl: C.emptyState({ title: 'Brak zadań', body: 'Żadne zadanie nie pasuje do filtra i wyszukiwania.', elementId: 'element.tasks.empty',
          action: h('button', { class: 'btn', 'data-element-id': 'element.tasks.empty.clear', 'data-interaction-id': 'interaction.clear-filters', onclick: clear }, 'Wyczyść filtr') }) }));
    return { crumbs: crumbs([['Fabryki', () => ctx.go('overview')], [ctx.product.name]]), tabs: tabs('tasks'), content };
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
          open ? null : fact('Zamknięcie', t.closed ? C.dm(t.closed) : '—', 'element.task-detail.fact.end'),
          fact(open ? 'Trwa' : 'Czas trwania', C.dur(t.duration_minutes), 'element.task-detail.fact.duration'),
          fact('Zwroty', String(t.returns), 'element.task-detail.fact.returns'),
          fact('Pytania do Tomasza', t.user_questions === null ? 'nie mierzone' : String(t.user_questions), 'element.task-detail.fact.questions'),
          'lead_questions' in t ? fact('Pytania Wykonawcy', String(t.lead_questions), 'element.task-detail.fact.lead-questions') : null)),
      taskLine(),
      h('section', { class: 'panel', 'aria-label': 'Przebieg zadania' },
        h('h2', {}, 'Przebieg', h('span', { class: 'muted' }, open ? `od ${C.hm(start)} do teraz` : `${C.hm(start)}–${C.hm(end)}, ${C.dm(start).slice(0, 5)}`)),
        C.stateTimeline({ detail: d, start, end, now: data().now, selected: selId, onSelect: select, elementId: 'element.task-detail.states' }),
        h('div', { class: 'tl-gap' }),
        C.workTimeline({ detail: d, start, end, now: data().now, selected: selId, onSelect: select, cursorAt, elementId: 'element.task-detail.work' })),
      h('div', { class: 'detail-grid' },
        h('section', { class: 'panel', 'aria-label': 'Zdarzenia' }, h('h2', {}, 'Zdarzenia', h('span', { class: 'muted' }, String(d.events.length))),
          C.eventList({ events: d.events, selected: selId, onSelect: select, elementId: 'element.task-detail.events' })),
        h('section', { class: 'panel', 'aria-label': 'Podział czasu pracy' }, h('h2', {}, 'Podział czasu pracy'),
          C.categoryBreakdown({ detail: d, elementId: 'element.task-detail.breakdown' }))),
      commitsSection(d));
    const panel = ui.selection ? C.detailPanel({ selection: ui.selection, onClose: () => { ui.selection = null; ctx.render(); }, onOpenTask: openTask, elementId: 'element.task-detail.detail' }) : null;
    return { crumbs: crumbs([['Fabryki', () => ctx.go('overview')], [ctx.product.name, () => ctx.go('tasks')], [t.id]]), tabs: tabs('tasks'), content, panel };
  }

  /* Commity zadania i podgląd zmian pliku; dane bez pola commits (starsze migawki) nie mają sekcji. */
  function commitsSection(d) {
    if (!d.commits) return null;
    const target = ui.diff || null;
    const diff = target ? ctx.diffState(target) : null;
    return h('section', { class: 'panel', 'aria-label': 'Commity' },
      h('h2', {}, 'Commity', h('span', { class: 'muted' }, d.commits.length ? `${d.commits.length} · ${d.commits.reduce((n, c) => n + c.files.length, 0)} plików` : '0')),
      C.commitList({ commits: d.commits, selected: target, onSelect: (next) => ctx.openDiff(next), elementId: 'element.task-detail.commits',
        renderSelected: () => C.diffView({ state: diff.state, data: diff.data, error: diff.error, target, onClose: () => ctx.openDiff(null),
          onRetry: () => ctx.openDiff(target, true), elementId: 'element.task-detail.diff' }) }));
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
    return { crumbs: crumbs([['Fabryki', () => ctx.go('overview')], [ctx.product.name, () => ctx.go('tasks')], [t.id]]), tabs: tabs('tasks'), content };
  }

  /* Ekran: Wymagania produktu. Filtr, wyszukiwanie i rozwijanie zmieniają tylko listę, więc przewinięcie zostaje. */
  const OPEN_BY_DEFAULT = ['fail']; // wyniki kryteriów otwartych od razu; wszystkie testy widoczne: C.RESULT_ORDER
  const GROUPS = [['all', 'wszystkie kryteria', () => true], ['attention', 'wymagają uwagi', (c) => C.ATTENTION.includes(c.result)],
    ['manual', 'z testem ręcznym', (c) => c.counts.manual > 0], ['planned', 'zaplanowane', (c) => c.result === 'planned']];
  const low = new WeakMap();
  const has = (o, fields, q) => { if (!low.has(o)) low.set(o, fields.map((f) => o[f] || '').join('\n').toLowerCase()); return low.get(o).includes(q); };
  const caseIds = (r, prefix) => (k, c) => `${prefix}.case.${k.id}${k.covers.length > 1 ? `@${c.id}` : ''}`;
  const testsOf = (r, c) => { const by = new Map(r.tests.map((t) => [t.id, t])); return c.cases.map((id) => by.get(id)); };
  const selectCase = (k, id) => { ui.selection = ui.selection && ui.selection.id === id ? null : { kind: 'case', id, data: k }; ctx.render(id); };
  function casePanel(elementId) {
    const close = () => { const id = ui.selection.id; ui.selection = null; ctx.render(id); };
    if (!ui.selection) return null;
    const now = ctx.requirements.flatMap((r) => r.tests).find((t) => t.id === ui.selection.data.id); // po odświeżeniu panel pokazuje nowe dane testu
    return C.detailPanel({ selection: now ? { ...ui.selection, data: now } : ui.selection, onClose: close, onOpenTask: openTask, elementId });
  }

  function requirements() {
    const reqs = ctx.requirements, crit = reqs.flatMap((r) => r.criteria);
    if (!ui.req || ui.req.product !== ui.product) ui.req = { product: ui.product, group: 'all', query: '', showTests: false, open: {}, ...ui.reqStart };
    const st = ui.req;
    const n = (k) => crit.filter((c) => c.result === k).length;
    const list = h('div', { class: 'reqs' }), bar = h('div', { class: 'req-bar' }), side = h('div', { class: 'req-side' });

    /* Kryterium pasuje, gdy trafienie jest w nim, w tytule wymagania albo w jego testach (wtedy tylko te testy). */
    function match(r, c, q) {
      const tests = testsOf(r, c);
      if (!q) return { tests };
      if (has(c, ['id', 'text'], q)) return { tests, hit: true };
      const found = tests.filter((t) => has(t, ['id', 'file', 'input', 'action', 'expected'], q));
      if (found.length) return { tests: found, hidden: tests.length - found.length, hit: true };
      return `${r.id} ${r.title}`.toLowerCase().includes(q) ? { tests } : null;
    }
    function row(r, c, m, q) {
      const elementId = `element.requirements.criterion.${c.id}`;
      const open = c.id in st.open ? st.open[c.id] : st.showTests || Boolean(m.hit) || OPEN_BY_DEFAULT.includes(c.result);
      const el = C.criterionRow(c, { ...m, open, query: q, elementId, caseId: caseIds(r, 'element.requirements'), selectedId: ui.selection && ui.selection.id, onSelect: selectCase,
        onToggle: () => { st.open[c.id] = !open; const next = row(r, c, m, q); el.replaceWith(next); next.querySelector('button').focus(); } });
      return el;
    }
    function draw() {
      const q = st.query.trim().toLowerCase().length > 1 ? st.query.trim().toLowerCase() : '';
      const inGroup = GROUPS.find(([id]) => id === st.group)[2];
      const cards = reqs.map((r) => {
        const rows = r.criteria.filter(inGroup).map((c) => { const m = match(r, c, q); return m && row(r, c, m, q); }).filter(Boolean);
        const text = !r.criteria.length && st.group === 'all' && (!q || has(r, ['id', 'title', 'description'], q));
        return rows.length || text ? C.requirementCard(r, { rows, query: q, elementId: `element.requirements.req.${r.id}`, onOpen: () => ctx.openRequirement(r.id) }) : null;
      }).filter(Boolean);
      const tools = ctx.product.tool_modules || [];
      const toolList = cards.length && tools.length && st.group === 'all' && !q ? C.moduleList({ modules: tools, title: 'Moduły narzędziowe bez wymagania', note: 'Sprawdzają narzędzia pomocnicze, których żadne wymaganie nie opisuje.', elementId: 'element.requirements.tools' }) : null;
      list.replaceChildren(...(cards.length ? [...cards, toolList].filter(Boolean) : [h('div', { class: 'panel' }, !reqs.length ? C.emptyState({ title: 'Brak wymagań', body: 'Produkt nie ma jeszcze zapisanych wymagań.', elementId: 'element.requirements.empty' }) : C.emptyState({ title: 'Brak kryteriów', body: 'Żadne kryterium nie pasuje do filtra i wyszukiwania.', elementId: 'element.requirements.empty',
        action: h('button', { class: 'btn', 'data-element-id': 'element.requirements.empty.clear', 'data-interaction-id': 'interaction.clear-requirement-filter', onclick: () => { Object.assign(st, { group: 'all', query: '', open: {} }); drawAll(); } }, 'Wyczyść filtr') }))]));
      const shown = new Set(cards.map((el) => el.dataset.elementId.replace('element.requirements.req.', '')));
      side.replaceChildren(C.requirementIndex({ items: reqs.filter((r) => shown.has(r.id)), elementId: 'element.requirements.index',
        onJump: (id) => { list.querySelector(`[data-element-id="element.requirements.req.${id}"]`).scrollIntoView({ block: 'start' }); st.jumped = { id, top: list.closest('.shell-content').scrollTop }; follow(); } }));
      queueMicrotask(follow); // przy pierwszym rysowaniu lista jest w dokumencie dopiero po powrocie z funkcji ekranu
    }
    let pending = null;
    function drawBar() {
      bar.replaceChildren(C.requirementFilter({ active: st.group, query: st.query, showTests: st.showTests, elementId: 'element.requirements.filters',
        groups: crit.length ? GROUPS.map(([id, label, test]) => ({ id, label, count: crit.filter(test).length })) : [],
        onGroup: (id) => { st.group = id; st.open = {}; drawAll(); },
        onShowTests: crit.length ? () => { st.showTests = !st.showTests; st.open = {}; drawAll(); } : null,
        onQuery: (v) => { st.query = v; st.open = {}; clearTimeout(pending); pending = setTimeout(draw, 150); } }));
    }
    const drawAll = () => { drawBar(); draw(); };
    /* Spis zaznacza wymaganie wybrane w spisie, a po przewinięciu czytane teraz: ostatnią kartę, której początek minął
       linię pod górą listy. Na ostatnim ekranie linia schodzi do dołu, bo krótkie karty z końca nie dojdą do góry. */
    function follow() {
      const box = list.closest('.shell-content');
      if (!box) return;
      const cards = [...list.querySelectorAll('.rcard')], range = box.scrollHeight - box.clientHeight, last = Math.min(range, box.clientHeight);
      const near = last > 0 ? Math.max(0, 1 - (range - box.scrollTop) / last) : 0;
      const line = box.getBoundingClientRect().top + 90 + near * (box.clientHeight - 90);
      if (st.jumped && Math.abs(box.scrollTop - st.jumped.top) > 2) st.jumped = null;
      const now = (st.jumped && cards.find((el) => el.dataset.elementId === `element.requirements.req.${st.jumped.id}`))
        || cards.filter((el) => el.getBoundingClientRect().top <= line).pop() || cards[0];
      side.querySelectorAll('[data-requirement]').forEach((el) => el.setAttribute('aria-current', now && now.dataset.elementId.endsWith(`.${el.dataset.requirement}`) ? 'true' : 'false'));
    }
    drawAll();
    const processRun = ctx.product.last_full_run;
    const content = h('div', { 'data-screen-id': 'requirements' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, `Wymagania · ${ctx.product.name}`),
        h('div', { class: 'sub' }, crit.length ? `${reqs.length} ${C.plural(reqs.length, 'wymaganie', 'wymagania', 'wymagań')}, ${crit.length} ${C.plural(crit.length, 'kryterium', 'kryteria', 'kryteriów')} · ostatni pełny przebieg ${ctx.product.last_full_run ? C.dm(ctx.product.last_full_run.at) : '—'}`
          : !reqs.length ? 'brak wymagań' : `${reqs.length} ${C.plural(reqs.length, 'wymaganie', 'wymagania', 'wymagań')} · ${reqs.some((r) => r.status) ? `stan z kwartalnej oceny procesu${processRun ? ` · testy procesu ${C.passedOf(processRun)}, ${C.dm(processRun.at)}` : ''}` : 'bez kryteriów'}`, C.productLinks(ctx.product, { elementId: 'element.requirements.links' }))),
      crit.length ? h('div', { class: 'facts groups' }, ['fail', 'stale', 'not_run', 'no_test', 'planned', 'manual', 'pass'].filter((k) => n(k) || k === 'pass' || k === 'fail').map((k) =>
        C.metric({ value: n(k), label: { no_test: 'bez testu', planned: 'zaplanowane', manual: 'tylko ręczne' }[k] || C.resultForms[k][1], tone: !n(k) ? null : k === 'fail' ? 'critical' : C.ATTENTION.includes(k) ? 'warning' : null, elementId: `element.requirements.metric.${k}` }))) : null),
      reqs.length ? bar : null, h('div', { class: 'req-layout' }, side, list));
    ctx.onScroll = follow;
    return { crumbs: crumbs([['Fabryki', () => ctx.go('overview')], [ctx.product.name]]), tabs: tabs('requirements'), content, panel: casePanel('element.requirements.detail') };
  }

  /* Ekran: Wymaganie: te same komponenty, wszystkie kryteria otwarte. */
  function requirementDetail() {
    const r = ctx.requirements.find((x) => x.id === ui.requirement);
    const content = h('div', { 'data-screen-id': 'requirement-detail' },
      h('div', { class: 'page-head' }, h('div', {}, h('h1', {}, h('span', { class: 'mono head-id' }, r.id), r.title),
        h('div', { class: 'sub' }, r.status ? `stan: ${r.status}` : `${r.criteria.length} ${C.plural(r.criteria.length, 'kryterium', 'kryteria', 'kryteriów')} · ${r.tasks.length} ${C.plural(r.tasks.length, 'zadanie', 'zadania', 'zadań')}`))),
      r.description ? h('section', { class: 'panel', 'aria-label': 'Opis wymagania', 'data-element-id': 'element.requirement-detail.process-status' }, h('p', { class: 'rcard-text' }, r.description),
        h('div', { class: 'muted' }, 'Stan wymagania ocenia kwartalna ocena procesu. Testy sprawdzają mechanizmy, które je realizują.')) : null,
      r.modules ? C.moduleList({ modules: r.modules, title: 'Powiązane moduły testów', elementId: 'element.requirement-detail.modules',
        note: r.modules.length && ctx.product.last_full_run ? `Wynik z ostatniego pełnego przebiegu testów procesu, ${C.dm(ctx.product.last_full_run.at)}.` : null }) : null,
      r.criteria.length ? h('div', { class: 'rcard' }, C.coverageBar({ counts: r.counts, elementId: 'element.requirement-detail.coverage' }), h('div', { class: 'criteria' },
        r.criteria.map((c) => C.criterionRow(c, { tests: testsOf(r, c), open: true, elementId: `element.requirement-detail.criterion.${c.id}`, caseId: caseIds(r, 'element.requirement-detail'),
          selectedId: ui.selection && ui.selection.id, onSelect: selectCase })))) : null,
      r.tasks.length ? h('section', { class: 'panel req-tasks', 'aria-label': 'Zadania wymagania' }, h('h2', {}, 'Zadania'), h('div', { class: 'task-links' }, r.tasks.map((t) => h('a', { class: 'link mono', role: 'link', tabindex: '0', 'data-element-id': `element.requirement-detail.task.${t}`,
        'data-interaction-id': 'interaction.open-task', onclick: () => openTask(t) }, t)))) : null);
    return { crumbs: crumbs([['Fabryki', () => ctx.go('overview')], [ctx.product.name, () => ctx.go('requirements')], [r.id]]), tabs: tabs('requirements'), content, panel: casePanel('element.requirement-detail.detail') };
  }

  const SCREENS = { overview, tasks, 'task-detail': taskDetail, requirements, 'requirement-detail': requirementDetail };
  /* Cały ekran w powłoce aplikacji: produkty, okruszki, zakładki, odświeżenie, pasek błędu, treść i panel. */
  function frame(screenId) {
    ctx.onScroll = null;
    const s = SCREENS[screenId]();
    return C.appShell({ products: data().products, currentProduct: screenId === 'overview' ? null : ui.product, crumbs: s.crumbs, tabs: s.tabs,
      refresh: refresh(), banner: banner(), content: s.content, panel: s.panel, onProduct: openProduct, onHome: () => ctx.go('overview'), onScroll: ctx.onScroll });
  }
  return { frame, timed, screens: Object.keys(SCREENS) };
  };
})();
