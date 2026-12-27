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

    // Receipt printer: feeds the slip out one line at a time, like the real thing. Runs once on view, again on tap.
    const press = $('.press'), slip = $('.slip'), printer = $('.printer');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        let feed, smile;
        const load = () => {
            const full = slip.offsetHeight, at = [[0, full]];
            let ms = 300;
            at.push([ms, full]);
            [...slip.children].forEach((li, i, all) => {
                const left = i === all.length - 1 ? 0 : full - li.offsetTop - li.offsetHeight;
                at.push([ms += 90 + li.offsetHeight * 5, left], [ms += 110, left]);
            });
            feed?.cancel();
            feed = slip.animate(at.map(([t, y]) => ({ offset: t / ms, transform: `translateY(${y}px)` })), { duration: ms, fill: 'backwards' });
            feed.pause();
        };
        const print = () => {
            clearTimeout(smile);
            press.classList.remove('done');
            press.classList.add('printing');
            feed.onfinish = () => {
                press.classList.replace('printing', 'done');
                smile = setTimeout(() => press.classList.remove('done'), 1800);
            };
            feed.play();
        };
        load();
        printer.disabled = false;
        printer.addEventListener('click', () => { seen.disconnect(); load(); print(); });
        const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); print(); } }, { threshold: .5 });
        seen.observe(printer);
    }

    if (typeof TELEMETRY === 'undefined') return;
    const t = TELEMETRY.totals;
    $('#nums').innerHTML = [[t.projects, 'projects'], [t.commits, 'commits'], [t.tests, 'automated tests'], [t.loc, 'lines of source']]
        .map(([n, l]) => `<div><dt>${l}</dt><dd>${n.toLocaleString('en-US')}</dd></div>`).join('');
    const day = new Date(TELEMETRY.generated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#nums-note').textContent = `Counted from git history on ${day}.`;
})();
