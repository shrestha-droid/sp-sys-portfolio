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

    // CV links open cv.html over the page. It is drawn in a shadow root, so its styles and the page's never mix.
    // Without this script, or if the fetch fails, the links go to cv.html as usual.
    const cv = $('dialog.cv'), sheet = $('.cv-sheet');
    document.querySelectorAll('a[data-cv]').forEach(a => a.addEventListener('click', async e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !cv.showModal) return;
        e.preventDefault();
        try {
            if (!sheet.shadowRoot) {
                const res = await fetch(a.href);
                if (!res.ok) throw new Error(res.status);
                const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
                const css = doc.querySelector('style'), page = doc.querySelector('.page');
                css.textContent = css.textContent.replace(/^\s*body \{/m, ':host {')
                    + '.page { width: auto; max-width: 210mm; min-height: 0; margin: 0 auto; box-shadow: none; }';
                page.querySelectorAll('a[href^="http"]').forEach(l => { l.target = '_blank'; l.rel = 'noopener'; });
                if (!sheet.shadowRoot) sheet.attachShadow({ mode: 'open' }).append(css, page);
            }
            if (!cv.open) cv.showModal();
        } catch { location.href = a.href; }
    }));
    if (!('closedBy' in HTMLDialogElement.prototype)) { // Safari: close on a press and release outside
        const outside = e => {
            const r = cv.getBoundingClientRect();
            return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
        };
        let pressed = false;
        cv.addEventListener('pointerdown', e => { pressed = outside(e); });
        cv.addEventListener('pointerup', e => { if (pressed && outside(e)) cv.close(); });
    }

    // Receipt printer: feeds the slip down line by line. The paper is a chain of points hung from the slot (Verlet);
    // each row is sheared to follow its two points, so the strip bends without gaps. Tap prints again, the pointer pushes it.
    const press = $('.press'), feed = $('.feed'), slip = $('.slip'), printer = $('.printer');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const rows = [...slip.children], top = rows.map(r => r.offsetTop), full = slip.offsetHeight;
        const size = rows.map(r => r.offsetHeight), ends = [...top, full];
        const STEP = 1 / 120, GRAVITY = 1800, DRAG = .982, BEND = .04;
        let pts, out = 0, line, wait, last = 0, late = 0, running = 0, smile;

        const draw = () => rows.forEach((r, i) => {
            const a = pts[i], b = pts[i + 1], h = size[i];
            r.style.transform = `matrix(1, 0, ${(b.x - a.x) / h}, ${(b.y - a.y) / h}, ${a.x}, ${a.y - top[i]})`;
        });
        const reset = () => {
            out = 0; line = rows.length - 1; wait = .3;
            pts = ends.map(e => ({ x: 0, y: e - full, px: 0, py: e - full }));
            draw();
        };
        const kick = v => pts.forEach(p => { if (p.y > 0) p.px -= v * STEP * p.y / full; });
        const step = () => {
            if (line >= 0) {
                if (wait > 0) wait -= STEP;
                else if ((out += 260 * STEP) >= full - top[line]) {
                    out = full - top[line--];
                    wait = .09;
                    kick(line % 2 ? 150 : -110);
                    if (line < 0) {
                        press.classList.replace('printing', 'done');
                        smile = setTimeout(() => press.classList.remove('done'), 1800);
                    }
                }
            }
            const held = ends.map(e => e - full + out <= .01);
            pts.forEach((p, i) => {
                if (held[i]) { p.x = p.px = 0; p.y = p.py = ends[i] - full + out; return; }
                const vx = (p.x - p.px) * DRAG, vy = (p.y - p.py) * DRAG;
                p.px = p.x; p.py = p.y;
                p.x += vx; p.y += vy + GRAVITY * STEP * STEP;
            });
            for (let n = 0; n < 12; n++) for (let i = 1; i < pts.length; i++) {
                if (held[i]) continue;
                const a = pts[i - 1], b = pts[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
                const pull = (d - size[i - 1]) / d / (held[i - 1] ? 1 : 2);
                b.x -= dx * pull; b.y -= dy * pull;
                if (!held[i - 1]) { a.x += dx * pull; a.y += dy * pull; }
            }
            // Paper is stiff: ease every joint towards a straight line.
            for (let i = 1; i < pts.length - 1; i++) if (!held[i]) {
                const a = pts[i - 1], b = pts[i + 1], t = size[i - 1] / (size[i - 1] + size[i]);
                pts[i].x += (a.x + (b.x - a.x) * t - pts[i].x) * BEND;
            }
        };
        const tick = now => {
            late = Math.min(late + (now - last) / 1000, .05);
            last = now;
            for (; late >= STEP; late -= STEP) step();
            draw();
            const still = line < 0 && pts.every(p => Math.abs(p.x) < .3 && Math.abs(p.x - p.px) < .01);
            running = still ? 0 : requestAnimationFrame(tick);
        };
        const wake = () => { if (!running) { last = performance.now(); running = requestAnimationFrame(tick); } };
        const print = () => {
            clearTimeout(smile);
            press.classList.remove('done');
            press.classList.add('printing');
            wake();
        };

        reset();
        printer.disabled = false;
        const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); print(); } }, { threshold: .5 });
        seen.observe(printer);
        printer.addEventListener('click', () => {
            seen.disconnect();
            if (out > 0) { // the old slip tears off and drops
                const old = slip.cloneNode(true), tilt = pts.at(-1).x < 0 ? 1 : -1;
                old.classList.add('torn');
                old.setAttribute('aria-hidden', 'true');
                feed.append(old);
                old.animate([{ transform: 'none', opacity: 1 }, { opacity: 1, offset: .5 }, { transform: `translate(${tilt * -40}px, 420px) rotate(${tilt * 16}deg)`, opacity: 0 }],
                    { duration: 750, easing: 'cubic-bezier(.5, 0, .9, .6)' }).onfinish = () => old.remove();
            }
            reset();
            print();
        });
        feed.addEventListener('pointermove', e => {
            const y = e.clientY - feed.getBoundingClientRect().top, push = Math.max(-14, Math.min(14, e.movementX));
            pts.forEach(p => {
                if (p.y <= 0) return;
                const v = p.x - p.px + push * .06 * Math.max(0, 1 - Math.abs(p.y - y) / 140);
                p.px = p.x - Math.max(-2.5, Math.min(2.5, v)); // a hard flick must not throw the paper over the printer
            });
            wake();
        });
    }

    if (typeof TELEMETRY === 'undefined') return;
    const t = TELEMETRY.totals;
    $('#nums').innerHTML = [[t.projects, 'projects'], [t.commits, 'commits'], [t.tests, 'automated tests'], [t.loc, 'lines of source']]
        .map(([n, l]) => `<div><dt>${l}</dt><dd>${n.toLocaleString('en-US')}</dd></div>`).join('');
    const day = new Date(TELEMETRY.generated + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
    $('#nums-note').textContent = `Counted from git history on ${day}.`;
})();
