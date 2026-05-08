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

const homeLink = document.querySelector('.nav-link.active');
if (homeLink && homeLink.getAttribute('href') === '#') {
    homeLink.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

const SNOWFLAKE_COUNT = 45;
const snowflakesContainer = document.getElementById('snowflakesArea');

function createSnowflake() {
    const snow = document.createElement('div');
    snow.classList.add('snowflake-item');
    
    const size = Math.floor(Math.random() * 28) + 20;
    snow.style.width = `${size}px`;
    snow.style.height = `${size}px`;
    
    const leftPos = Math.random() * 100;
    snow.style.left = `${leftPos}%`;
    
    const duration = Math.random() * 10 + 6;
    snow.style.animationDuration = `${duration}s`;
    
    const delay = Math.random() * 5;
    snow.style.animationDelay = `${delay}s`;
    
    const opacityVal = Math.random() * 0.5 + 0.3;
    snow.style.opacity = opacityVal;
    
    return snow;
}

function initSnowflakes() {
    if (!snowflakesContainer) return;
    snowflakesContainer.innerHTML = '';
    for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
        const flake = createSnowflake();
        snowflakesContainer.appendChild(flake);
    }
}

initSnowflakes();

setInterval(() => {
    initSnowflakes();
}, 40000);