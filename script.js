const themeToggleBtn = document.getElementById('themeToggleBtn');
const body = document.body;

const savedTheme = localStorage.getItem('fenrir-theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-theme');
} else if (savedTheme === 'light') {
    body.classList.remove('dark-theme');
} else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (prefersDark) {
        body.classList.add('dark-theme');
        localStorage.setItem('fenrir-theme', 'dark');
    } else {
        body.classList.remove('dark-theme');
        localStorage.setItem('fenrir-theme', 'light');
    }
}

function toggleTheme() {
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        localStorage.setItem('fenrir-theme', 'light');
    } else {
        body.classList.add('dark-theme');
        localStorage.setItem('fenrir-theme', 'dark');
    }
}
themeToggleBtn.addEventListener('click', toggleTheme);

const productsTab = document.getElementById('products-tab');
if (productsTab) {
    productsTab.addEventListener('click', (e) => {
        e.preventDefault();
        alert('Страница «Продукты» находится в разработке. Возвращайтесь позже!');
    });
}

const roadmapTab = document.getElementById('roadmap-tab');
if (roadmapTab) {
    roadmapTab.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.getElementById('roadmap');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

const homeLink = document.querySelector('.nav-link.active');
if (homeLink && homeLink.getAttribute('href') === '#') {
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}
