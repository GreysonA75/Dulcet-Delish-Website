document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('mobile-menu');

    if (hamburger && menu) {
        hamburger.addEventListener('click', () => {
            const expanded = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-expanded', String(!expanded));
            menu.classList.toggle('show');
        });

        menu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                menu.classList.remove('show');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                menu.classList.remove('show');
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    const lines = [
        'Brew. Bite. Bliss.',
        'Fresh. Cozy. Craveable.',
        'Elegance, served warm.',
        'Taste the charm.',
        'Wake up with wonder.',
        'Made with love (and butter).',
        'Simply delightful.',
        'Curated comfort.',
        'Because brunch is sacred.',
        'Join us for something sweet.'
    ];

    const lineElement = document.getElementById('random-line');

    if (lineElement) {
        const randomLine = lines[Math.floor(Math.random() * lines.length)];
        lineElement.textContent = randomLine;
    }
});
