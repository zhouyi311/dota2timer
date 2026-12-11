// main.js
document.addEventListener('DOMContentLoaded', function () {
    // Copyright year
    const yearSpan = document.getElementById('copyright-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Theme control: "system" (no cookie), "light" or "dark". Stored in the cookie "theme",
    // shared across ez2run.com and its subdomains. The inline script in <head>
    // applies the saved value before first paint.
    const group = document.querySelector('.theme');
    if (!group) return;

    const root = document.documentElement;
    const buttons = group.querySelectorAll('[data-theme-set]');

    function show(choice) {
        buttons.forEach(function (b) {
            b.setAttribute('aria-pressed', String(b.dataset.themeSet === choice));
        });
    }

    // Domain=.ez2run.com only on ez2run.com itself (not localhost), so it can be set there.
    const host = location.hostname;
    const domain = (host === 'ez2run.com' || host.endsWith('.ez2run.com')) ? '; Domain=.ez2run.com; Secure' : '';

    function choose(choice) {
        if (choice === 'light' || choice === 'dark') {
            root.dataset.theme = choice;
            document.cookie = 'theme=' + choice + domain + '; Path=/; Max-Age=31536000; SameSite=Lax';
        } else {
            delete root.dataset.theme;
            document.cookie = 'theme=' + domain + '; Path=/; Max-Age=0; SameSite=Lax';
        }
        show(choice);
    }

    buttons.forEach(function (b) {
        b.addEventListener('click', function () { choose(b.dataset.themeSet); });
    });

    show(root.dataset.theme || 'system');
    group.hidden = false;
});
