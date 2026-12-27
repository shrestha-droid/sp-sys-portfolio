// Home page: lists projects from projects.js and totals from telemetry.js. Everything else is in index.html.
(() => {
    const $ = s => document.querySelector(s);
    const FIRST = ['vault-v2', 'kakeya-records', 'arc-agi-2', 'spherex', 'branch-pay', 'second-mind'];
    const row = p => `<li><a class="row" href="project.html?id=${p.id}"><h3>${p.title}</h3><p>${p.summary}</p></a></li>`;
    const list = PROJECTS.filter(p => p.id !== 'branch-hq');
    $('#rows').innerHTML = FIRST.map(id => list.find(p => p.id === id)).filter(Boolean).map(row).join('');
    $('#rows-more').innerHTML = list.filter(p => !FIRST.includes(p.id)).map(row).join('');

    // Menu links: a slow, even glide. The browser's own smooth scroll rushes long jumps and its speed can't be set.
    let frame;
    const stop = () => cancelAnimationFrame(frame);
    ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate'].forEach(e => addEventListener(e, stop, { passive: true }));
    document.querySelectorAll('header a[href^="#"]').forEach(a => a.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        e.preventDefault();
        stop();
        const root = document.documentElement, target = $(a.hash), from = scrollY;
        const top = target.getBoundingClientRect().top + from - parseFloat(getComputedStyle(root).scrollPaddingTop);
        const by = Math.max(0, Math.min(top, root.scrollHeight - innerHeight)) - from;
        const ms = Math.min(1700, 600 + Math.abs(by) * .35);
        if (location.hash !== a.hash) history.pushState(null, '', a.hash);
        target.tabIndex = -1;
        target.focus({ preventScroll: true });
        let start;
        const tick = now => {
            start ??= now;
            const t = Math.min(1, (now - start) / ms);
            scrollTo({ top: from + by * (1 - Math.cos(Math.PI * t)) / 2, behavior: 'instant' });
            if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
    }));

    if (typeof TELEMETRY === 'undefined') return;
    const t = TELEMETRY.totals;
    $('#nums').innerHTML = [[t.projects, 'projects'], [t.commits, 'commits'], [t.tests, 'automated tests'], [t.loc, 'lines of source']]
        .map(([n, l]) => `<div><dt>${l}</dt><dd>${n.toLocaleString('en-US')}</dd></div>`).join('');
    const day = new Date(TELEMETRY.generated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#nums-note').textContent = `Counted from git history on ${day}.`;
})();
