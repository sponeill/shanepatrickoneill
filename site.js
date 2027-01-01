const nav = document.getElementById('nav');
const toggle = nav.querySelector('.nav-toggle');
const links = [...nav.querySelectorAll('nav a')];

const setMenu = open => {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));

// Solid nav once scrolled, and highlight the section in view
const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 40);
    let current;
    links.forEach(link => {
        if (document.querySelector(link.hash).getBoundingClientRect().top < innerHeight / 3) current = link;
    });
    if (innerHeight + scrollY >= document.body.scrollHeight - 2) current = links[links.length - 1];
    links.forEach(link => link.classList.toggle('current', link === current));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Press quotes
const quotes = [...document.querySelectorAll('.quote-list blockquote')];
let quote = 0;
let timer;
const show = step => {
    quotes[quote].classList.remove('active');
    quote = (quote + step + quotes.length) % quotes.length;
    quotes[quote].classList.add('active');
};
const autoplay = () => {
    clearInterval(timer);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show(1), 8000);
};
document.querySelectorAll('.quote-controls button').forEach(button =>
    button.addEventListener('click', () => { show(Number(button.dataset.step)); autoplay(); }));
autoplay();

// Photo lightbox
const lightbox = document.querySelector('.lightbox');
document.querySelectorAll('.gallery button').forEach(button =>
    button.addEventListener('click', () => {
        const img = button.querySelector('img');
        lightbox.querySelector('img').src = img.src;
        lightbox.querySelector('img').alt = img.alt;
        lightbox.querySelector('p').textContent = img.alt;
        lightbox.showModal();
    }));
lightbox.addEventListener('click', event => {
    if (event.target.tagName !== 'IMG') lightbox.close();
});

document.getElementById('year').textContent = new Date().getFullYear();

// Hero parallax: the photo scrolls at 70% of the page speed
const hero = document.querySelector('.hero');
const heroImage = hero.querySelector('.hero-image');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const parallax = () => {
    const shift = reducedMotion.matches ? 0 : Math.min(scrollY, hero.offsetHeight) * 0.3;
    heroImage.style.transform = `translate3d(0, ${shift}px, 0)`;
};
addEventListener('scroll', parallax, { passive: true });
parallax();
