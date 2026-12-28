// Light/dark button. Loaded in <head> without defer so a saved choice applies before first paint.
// The system theme is the default; only a choice that differs from it is stored.
(() => {
    const KEY = 'color-scheme', PAPER = { light: '#FAF9F6', dark: '#1A1917' };
    const system = matchMedia('(prefers-color-scheme: dark)');
    const meta = document.querySelector('meta[name="color-scheme"]');
    const bars = [...document.querySelectorAll('meta[name="theme-color"]')].map(m => [m, m.content]);
    const apply = v => {
        const own = v in PAPER;
        meta.content = own ? v : 'light dark';
        bars.forEach(([m, content]) => { m.content = own ? PAPER[v] : content; });
    };
    // Storage can be blocked; the button then still works for this visit.
    try { apply(localStorage.getItem(KEY)); } catch {}
    addEventListener('storage', e => { if (e.key === KEY || e.key === null) apply(e.newValue); });
    document.addEventListener('click', e => {
        if (!e.target.closest('.theme')) return;
        const sys = system.matches ? 'dark' : 'light';
        const now = meta.content in PAPER ? meta.content : sys;
        const next = now === 'dark' ? 'light' : 'dark';
        apply(next === sys ? null : next);
        try { next === sys ? localStorage.removeItem(KEY) : localStorage.setItem(KEY, next); } catch {}
    });
})();
