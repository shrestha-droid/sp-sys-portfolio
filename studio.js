// Home page: renders the work, numbers and experience from projects.js and telemetry.js, plus the motion.
(() => {
    const $ = s => document.querySelector(s);
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fmt = n => n.toLocaleString('en-US');
    const byId = Object.fromEntries(PROJECTS.map(p => [p.id, p]));

    // ---------- Featured work (facts from projects.js, the CV and each live site) ----------
    const FEATURED = [
        { id: 'branch-hq', img: 'branch-hq-home-office', mat: '#EADFD0', blob: '#D97757', live: 'https://branchhq.online',
          stats: [['64k', 'lines in the Electron app'], ['1,567', 'automated tests'], ['35 of 94', 'public AI-built apps found with serious flaws']] },
        { id: 'orgram', title: 'Orgram', kind: 'Startup · Shared memory for teams and AI', img: 'orgram', mat: '#DCDBE6', blob: '#6A9BCC',
          tagline: 'Save a fact once and <em>use it with any AI.</em>', live: 'https://orgram.online',
          stats: [['259', 'automated tests'], ['7', 'MCP tools behind OAuth 2.1'], ['1 s', 'between backups to Backblaze B2']] },
        { id: 'vault-v2', img: 'vault-v2', mat: '#DFE4D5', blob: '#788C5D' },
        { id: 'kakeya-records', img: 'kakeya-records', mat: '#EDE3D3', blob: '#D4A27F' },
        { id: 'arc-agi-2', img: 'arc-agi-2', mat: '#DAE3EA', blob: '#6A9BCC' },
    ];
    $('#features').innerHTML = FEATURED.map(f => {
        const p = { ...byId[f.id], ...f };
        const live = f.live ?? p.live;
        const page = byId[f.id] ? `project.html?id=${f.id}` : live;
        const stats = (f.stats || p.stats).slice(0, 3);
        return `<article class="feature reveal" style="--mat:${p.mat};--blob:${p.blob}">
            <a class="f-media" href="${page}" aria-label="${p.title}">
                <div class="f-shot"><img src="media/${p.img}.webp" alt="${p.title}, screenshot" width="1440" height="900" loading="lazy" decoding="async"></div>
            </a>
            <div class="f-copy">
                <p class="f-kind">${p.kind}</p>
                <h3 class="f-title">${p.title}</h3>
                <p class="f-tag">${p.tagline}</p>
                <div class="f-stats">${stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
                <p class="f-links">${byId[f.id] ? `<a class="arrow" href="project.html?id=${f.id}">Read the case study <span aria-hidden="true">→</span></a>` : ''}${live ? `<a class="arrow" href="${live}">Visit ${new URL(live).host.replace(/^www\./, '')} <span aria-hidden="true">↗</span></a>` : ''}</p>
            </div>
        </article>`;
    }).join('');

    // ---------- More work ----------
    const strip = h => h.replace(/<[^>]+>/g, '');
    const rest = PROJECTS.filter(p => !FEATURED.some(f => f.id === p.id));
    $('#rows').innerHTML = rest.map(p => `<li><a href="project.html?id=${p.id}"${p.media?.length ? ` data-peek="media/${p.media[0]}.webp"` : ''}>
        <span class="r-title">${p.title}<small>${strip(p.tagline)}</small></span>
        <span class="r-kind">${p.kind}</span>
        <span class="r-go" aria-hidden="true">→</span></a></li>`).join('');

    // Hover preview that follows the cursor.
    const peek = $('#peek'), peekImg = $('#peek-img');
    document.querySelectorAll('[data-peek]').forEach(a => {
        a.addEventListener('mouseenter', () => { peekImg.src = a.dataset.peek; peek.classList.add('on'); });
        a.addEventListener('mouseleave', () => peek.classList.remove('on'));
    });
    $('#rows').addEventListener('mousemove', e => {
        const x = Math.min(e.clientX + 28, innerWidth - 360), y = Math.max(16, Math.min(e.clientY - 110, innerHeight - 240));
        peek.style.setProperty('--x', x + 'px'); peek.style.setProperty('--y', y + 'px');
    });

    // ---------- Marquee ----------
    const HIGHLIGHTS = ['17 pull requests merged into 6 open-source projects', 'ARC Prize 2026, top 31% of 3,578 teams', 'Kakeya records beyond AlphaEvolve', 'OWASP Juice Shop coverage from 5 to 17 of 25', 'NASA Space Apps Challenge 2026', '2,000+ automated tests', 'Founder of Branch HQ and Orgram'];
    $('#marquee').innerHTML = [...HIGHLIGHTS, ...HIGHLIGHTS].map((h, i) => `<span${i >= HIGHLIGHTS.length ? ' aria-hidden="true"' : ''}>${h}</span>`).join('');

    // ---------- Numbers ----------
    const T = typeof TELEMETRY !== 'undefined' ? TELEMETRY : null;
    if (T) {
        const live = PROJECTS.filter(p => p.live).length;
        const cells = [[T.totals.commits, 'commits'], [T.totals.loc, 'lines of source'], [T.totals.tests, 'automated tests'], [T.totals.projects, 'projects'], [live, 'live deployments'], [T.totals.activeDays, 'days with commits']];
        $('#nums').innerHTML = cells.map(([n, l]) => `<div class="num reveal"><b data-to="${n}">${calm ? fmt(n) : 0}</b><span>${l}</span></div>`).join('');
        const day = d => new Date(d + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
        $('#tele-note').textContent = `Counted from the git history of all ${T.totals.projects} projects, every branch, on ${day(T.generated)}.`;
        const warm = ['#D97757', '#D4A27F', '#788C5D', '#6A9BCC', '#CBCADB', '#E8B49C', '#B0AEA5', '#9C8BB8', '#E3DACC'];
        const total = T.langs.reduce((s, l) => s + l[1], 0), shown = T.langs.filter(l => l[1] / total > .006);
        $('#langs').innerHTML = `<div class="lang-bar">${shown.map(([n, v], i) => `<i style="flex:${v};background:${warm[i % warm.length]}" title="${n}"></i>`).join('')}</div>
            <ul class="lang-key">${shown.map(([n, v], i) => `<li><i style="background:${warm[i % warm.length]}"></i>${n} <b>${(100 * v / total).toFixed(1)}%</b></li>`).join('')}</ul>`;
        if (!calm) new IntersectionObserver((es, ob) => es.forEach(e => {
            if (!e.isIntersecting) return; ob.disconnect();
            const bs = [...document.querySelectorAll('#nums b')], t0 = performance.now();
            (function run(now) { const k = Math.min(1, (now - t0) / 1800), ease = 1 - Math.pow(1 - k, 4); bs.forEach(b => b.textContent = fmt(Math.round(+b.dataset.to * ease))); if (k < 1) requestAnimationFrame(run); })(t0);
        }), { threshold: .35 }).observe($('#nums'));
    }

    // ---------- Open source (from the CV) ----------
    const OSS = [
        ['cve-bin-tool', 'OpenSSF CVE scanner · 1.8k stars', 7, 'Fixed packages it silently missed (<i>-r</i> includes, extras, npm aliases) and wrong go.mod and git-URL versions; added a warning when the NVD feed is stale.'],
        ['hls4ml', 'Neural networks on FPGAs · 2.3k stars', 5, 'Fixed PyTorch flatten, squeeze and PReLU (and an out-of-bounds read) and ONNX MatMul. A LayerNorm that was wrong by up to 4.87 is now rejected.'],
        ['Apache Beam', 'Unified batch and streaming · 8.7k stars', 2, 'Fixed a window overlap check and a wrong missing-file error.'],
        ['macos-UnifiedLogs', 'Mandiant, part of Google', 1, 'Fixed two denial-of-service risks: an endless read loop and uncapped LZ4 decompression.'],
        ['Grype', 'Vulnerability scanner · 13k stars', 1, 'Fixed JVM versions that parsed as all zeros.'],
        ['sbi', 'Simulation-based inference', 1, 'Fixed a crash when conditioning a likelihood.'],
    ];
    $('#oss').innerHTML = OSS.map(([n, d, c, t]) => `<li class="reveal"><h3>${n}<small>${d}</small></h3><p>${t}</p><div class="count"><b>${c}</b><span>merged</span></div></li>`).join('');

    // ---------- Experience and competitions (from the CV) ----------
    const ROLES = [
        ['Jul 2026 – Present', 'Founder &amp; Lead Engineer, <em>Branch HQ and Orgram</em>', 'Branch HQ is AI software delivery for regulated industries: six AI agents build, review and run software, a static security gate blocks unsafe code, and every change leaves a tamper-evident audit trail. Orgram is a shared memory for teams and their AI, where every fact shows who owns it, where it came from and who may see it.', [['branchhq.online', 'https://branchhq.online'], ['orgram.online', 'https://orgram.online']]],
        ['Dec 2026 – Present', 'AI Product Evaluator (Intern), <em>Oxyzen AI</em>', 'I design multi-turn test scenarios that check whether a memory-based AI model recalls and uses earlier context, score its responses against an evaluation rubric, and report the failure cases that feed back into training.', []],
        ['2025 – 2029', 'B.Tech, Computer Science and Engineering, <em>VIT Bhopal University</em>', 'Second year. Data structures and algorithms, operating systems, object-oriented programming and system design, alongside everything above.', []],
    ];
    $('#roles').innerHTML = ROLES.map(([w, h, p, tags]) => `<article class="role reveal"><p class="when">${w}</p><div><h3>${h}</h3><p>${p}</p>${tags.length ? `<div class="tags">${tags.map(([l, u]) => `<a href="${u}">${l} ↗</a>`).join('')}</div>` : ''}</div></article>`).join('');

    const WINS = [
        ['ARC Prize 2026 · solo', 'Top 31% of 3,578 teams', 'Tripled a 27B model\'s throughput, from 146 to 448 tokens a second on four L4 GPUs, with vLLM and 4-bit quantization.', '#6A9BCC'],
        ['NASA Space Apps 2026', 'Asteroids in SPHEREx', 'Detected 94% (83 of 88) of bright known asteroids. With a five-person team, also built <a href="https://blink-102.vercel.app">Blink 102</a>, a 102-colour infrared blink comparator.', '#D97757'],
        ['OSI Hackathon 2026', 'Kakeya records', 'New best-known constructions at all 3 HorizonMath sizes, 6.88% beyond published AlphaEvolve results at N = 128.', '#D4A27F'],
        ['ASTRA 2026', 'SatGuard India', 'Built <a href="https://satguard-india.vercel.app">SatGuard India</a>, screening 49 Indian satellites against 2,654 debris objects for disaster response.', '#788C5D'],
        ['VITB-JHU Health-Hack 2027', 'Body Twin', 'Built <a href="https://body-twin-plum.vercel.app">Body Twin</a>, which turns a lab report into a 3D body explained in English or Hindi.', '#CBCADB'],
        ['PayPal AI Hackathon 2026', 'Branch Pay', 'Four AI agents that invoice and collect payment through 10 PayPal endpoints, and hold the work until PayPal says paid.', '#E8B49C'],
    ];
    $('#wins').innerHTML = WINS.map(([k, h, p, c]) => `<article class="win reveal" style="--c:${c}"><p class="k">${k}</p><h4>${h}</h4><p>${p}</p></article>`).join('');

    if (calm) document.querySelectorAll('animate').forEach(a => a.remove());
    $('#year').textContent = new Date().getFullYear();

    // ---------- Headline: split into words so they can rise in ----------
    const h1 = $('#headline');
    let i = 0;
    const split = node => [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
            const frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(part => {
                if (!part) return;
                if (/^\s+$/.test(part)) return frag.append(part);
                const w = document.createElement('span'); w.className = 'w';
                const s = document.createElement('span'); s.textContent = part; s.style.setProperty('--i', i++);
                w.append(s); frag.append(w);
            });
            n.replaceWith(frag);
        } else split(n);
    });
    split(h1);
    const go = () => document.documentElement.classList.add('ready');
    Promise.race([document.fonts?.ready, new Promise(r => setTimeout(r, 900))]).then(() => requestAnimationFrame(go));

    // ---------- Reveal on scroll ----------
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal, .langs').forEach(el => io.observe(el));

    // ---------- Nav ----------
    const nav = $('#nav');
    const onScroll = () => nav.classList.toggle('scrolled', scrollY > 24);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    // ---------- Hero: a dot field that leans away from the cursor, and a little parallax ----------
    const hero = $('.hero'), cv = $('#field'), ctx = cv.getContext('2d'), still = $('#still');
    let W = 0, H = 0, dpr = 1, dots = [], px = -1e4, py = -1e4, tx = -1e4, ty = -1e4, raf = 0, visible = true;
    const GAP = 26, R = 150;
    const size = () => {
        dpr = Math.min(2, devicePixelRatio || 1); W = hero.clientWidth; H = hero.clientHeight;
        cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        dots = []; for (let y = GAP / 2; y < H; y += GAP) for (let x = GAP / 2; x < W; x += GAP) dots.push(x, y);
        draw();
    };
    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (let k = 0; k < dots.length; k += 2) {
            const x = dots[k], y = dots[k + 1], dx = x - px, dy = y - py, d = Math.hypot(dx, dy);
            const fade = Math.min(1, (H - y) / (H * .35)) * (0.35 + 0.65 * Math.min(1, x / (W * .55)));
            if (d < R) {
                const f = 1 - d / R, push = f * f * 14;
                ctx.fillStyle = `rgba(217,119,87,${(0.25 + f * 0.6) * fade})`;
                ctx.beginPath(); ctx.arc(x + dx / (d || 1) * push, y + dy / (d || 1) * push, 1.1 + f * 1.8, 0, 7); ctx.fill();
            } else {
                ctx.fillStyle = `rgba(20,20,19,${0.13 * fade})`;
                ctx.fillRect(x - 0.9, y - 0.9, 1.8, 1.8);
            }
        }
    }
    const tick = () => {
        px += (tx - px) * .14; py += (ty - py) * .14; draw();
        raf = Math.abs(tx - px) + Math.abs(ty - py) > .5 && visible ? requestAnimationFrame(tick) : 0;
    };
    size(); addEventListener('resize', () => { cancelAnimationFrame(raf); raf = 0; size(); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
    if (!calm && matchMedia('(hover: hover)').matches) {
        hero.addEventListener('pointermove', e => {
            const r = hero.getBoundingClientRect(); tx = e.clientX - r.left; ty = e.clientY - r.top;
            if (px < -1e3) { px = tx; py = ty; }
            if (!raf) raf = requestAnimationFrame(tick);
            still.style.setProperty('--px', ((e.clientX / innerWidth) - .5) * -18 + 'px');
            still.style.setProperty('--py', ((e.clientY / innerHeight) - .5) * -18 + 'px');
        });
        hero.addEventListener('pointerleave', () => { tx = ty = -1e4; px = py = -1e4; draw(); });
    }
})();
