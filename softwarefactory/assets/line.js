/* Stacje linii produkcyjnej zadania, wyłącznie z danych zadania (stany i zdarzenia komendy `process dashboard data`).
   Czysta funkcja: komponent `production-line` tylko rysuje jej wynik. Stacja bez źródła w danych nie ma wartości. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CCLine = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  /* Stan zadania → stacja. Dawne stany planowania należą do realizacji; wstrzymanie zostawia zadanie na ostatniej stacji. */
  const STATION_OF = { open: 'order', planning: 'build', awaiting_plan_approval: 'build', implementing: 'build', awaiting_verification: 'review', closed: 'done' };
  const FRESH_MINUTES = 5;
  const ORDER = ['order', 'build', 'gates', 'review', 'done'];
  const time = (s) => new Date(s.length === 16 ? `${s}:00` : s).getTime();
  const last = (list) => list[list.length - 1] || null;

  /* task: {id, state, states, events, commit, closed, requirement_refs} albo null, gdy produkt nie ma zadania.
     Przegląd produktów nie ma zdarzeń: bez pola `events` bramki są nieznane, a zwroty bierze się z `returns`. */
  function stations(task, now, activityAt) {
    /* Stan „realizacja” zostaje także po zamknięciu sesji, więc o pracy świadczy tylko świeża aktywność. */
    const idle = activityAt ? Math.max(0, Math.round((time(now) - time(activityAt)) / 60000)) : null;
    if (!task) return { variant: 'empty', live: false, idle, current: null, returns: 0, stations: [] };
    const states = task.states || [], known = Array.isArray(task.events), events = task.events || [];
    if (!states.length && !events.length) return { variant: 'no_data', live: false, idle, current: null, returns: 0, stations: [] };
    const terminal = task.state === 'closed' || task.state === 'cancelled';
    const spans = (id) => states.filter((s) => STATION_OF[s.state] === id);
    /* Suma wszystkich odwiedzin stacji; odcinek w toku liczy się do teraz. */
    const minutes = (id) => { const own = spans(id); return own.length ? Math.round(own.reduce((sum, s) => sum + time(s.end || now) - time(s.start), 0) / 60000) : null; };
    const of = (type) => events.filter((e) => e.type === type);
    const returns = known ? of('return').length : task.returns || 0, gates = of('gates'), run = last(gates), back = last(of('return'));
    /* Otwarte pytanie podaje pole `question` (reguła odpowiedzi jest w danych procesu). Migawki bez tego pola:
       czeka tylko, gdy pytanie jest ostatnim zdarzeniem, bo późniejsza praca znaczy odpowiedź inną drogą.
       Wstrzymanie i wznowienie to czynności Lidera, a nie praca, więc oczekiwania nie kończą. */
    const asked = 'question' in task ? task.question && { ...task.question, type: 'question' } : last(events.filter((e) => e.type !== 'suspended' && e.type !== 'resumed'));
    const waiting = !terminal && Boolean(asked) && asked.type === 'question';
    const place = last(states.filter((s) => STATION_OF[s.state]));
    const current = task.state === 'closed' ? 'done' : task.state === 'cancelled' ? null : place ? STATION_OF[place.state] : null;
    const beforeReturn = Boolean(run && back && time(run.at) < time(back.at));

    const variant = task.state === 'closed' ? 'done' : task.state === 'cancelled' ? 'cancelled' : task.state === 'suspended' ? 'suspended'
      : waiting ? 'waiting' : run && run.result === 'fail' && !beforeReturn ? 'red' : task.state === 'open' ? 'queued' : 'working';
    /* Wznowienie po wstrzymaniu to dalszy ciąg tego samego podejścia. */
    const attempts = states.filter((s) => s.state !== 'suspended').filter((s, i, all) => s.state === 'implementing' && (all[i - 1] || {}).state !== 'implementing').length;
    const status = (id, visited) => id === current ? 'current' : visited ? 'done' : variant === 'cancelled' || ORDER.indexOf(id) < ORDER.indexOf(current) ? 'skipped' : 'pending';
    const suspended = last(states.filter((s) => s.state === 'suspended' && !s.end));
    return {
      variant, live: variant === 'working' && idle !== null && time(now) - time(activityAt) <= FRESH_MINUTES * 60000, idle, current, returns, since: variant === 'waiting' ? asked.at : suspended ? suspended.start : place && !terminal ? place.start : null,
      stations: [
        { id: 'order', status: status('order', spans('order').length), minutes: minutes('order'), requirements: task.requirement_refs || [] },
        { id: 'build', status: status('build', spans('build').length), minutes: minutes('build'), attempts },
        /* Bramki są zdarzeniem, a nie stanem: mają wynik i liczbę przebiegów, bez czasu trwania. */
        { id: 'gates', status: !known ? 'unknown' : run ? (run.result === 'fail' ? 'red' : 'done') : status('gates', false), minutes: null, runs: gates.length, result: run ? run.result : null, beforeReturn },
        { id: 'review', status: status('review', spans('review').length), minutes: minutes('review'), returns, reviews: known ? of('review').length : null },
        { id: 'done', status: status('done', task.state === 'closed'), minutes: null, cancelled: task.state === 'cancelled', at: task.state === 'closed' ? task.closed || null : null, commit: task.state === 'closed' ? task.commit || null : null },
      ],
    };
  }
  /* Linie na przeglądzie: produkty z zadaniem w toku, najświeższa aktywność pierwsza, wstrzymane na końcu. */
  function running(products) {
    const rank = (p) => [p.active_task.state === 'suspended' ? '0' : '1', p.active_task.activity_at || '0', p.active_task.started || '0'].join(' ');
    return products.filter((p) => p.active_task).sort((a, b) => (rank(a) < rank(b) ? 1 : -1));
  }
  /* Ostatnio zamknięte zadanie ze wszystkich produktów (hala bez pracy). */
  function latestClosed(products) {
    return products.flatMap((p) => (p.recent_closed || []).map((task) => ({ product: p, task }))).sort((a, b) => (a.task.closed < b.task.closed ? 1 : -1))[0] || null;
  }
  /* Czas ekranu: czas z danych przesunięty o to, ile minęło od ich pobrania. */
  function advance(stamp, ms) {
    const d = new Date(time(stamp) + Math.max(0, ms)), pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  return { stations, running, latestClosed, advance, ORDER, FRESH_MINUTES };
});
