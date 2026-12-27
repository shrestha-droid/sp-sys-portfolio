// Home page: lists projects from projects.js and totals from telemetry.js. Everything else is in index.html.
(() => {
    const $ = s => document.querySelector(s);
    const FIRST = ['vault-v2', 'kakeya-records', 'arc-agi-2', 'spherex', 'branch-pay', 'second-mind'];
    const row = p => `<li><a class="row" href="project.html?id=${p.id}"><h3>${p.title}</h3><p>${p.summary}</p></a></li>`;
    const list = PROJECTS.filter(p => p.id !== 'branch-hq');
    $('#rows').innerHTML = FIRST.map(id => list.find(p => p.id === id)).filter(Boolean).map(row).join('');
    $('#rows-more').innerHTML = list.filter(p => !FIRST.includes(p.id)).map(row).join('');

    if (typeof TELEMETRY === 'undefined') return;
    const t = TELEMETRY.totals;
    $('#nums').innerHTML = [[t.projects, 'projects'], [t.commits, 'commits'], [t.tests, 'automated tests'], [t.loc, 'lines of source']]
        .map(([n, l]) => `<div><dt>${l}</dt><dd>${n.toLocaleString('en-US')}</dd></div>`).join('');
    const day = new Date(TELEMETRY.generated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#nums-note').textContent = `Counted from git history on ${day}.`;
})();
