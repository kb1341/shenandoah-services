const navigation = document.querySelector('.navigation');
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.getElementById('nav-links');
const mobileLayout = window.matchMedia('(max-width: 800px)');

function setMenu(open) {
    navLinks.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
}

navigation.classList.add('is-enhanced');
menuButton.hidden = false;

menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') === 'false');
});

navLinks.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && mobileLayout.matches) {
        setMenu(false);
        const section = document.querySelector(link.hash);
        section.setAttribute('tabindex', '-1');
        section.focus({ preventScroll: true });
    }
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenu(false);
        menuButton.focus();
    }
});

mobileLayout.addEventListener('change', () => setMenu(false));

const serviceSelect = document.getElementById('service');

document.querySelectorAll('.service-link').forEach(link => {
    link.addEventListener('click', () => {
        serviceSelect.value = link.closest('.service-card').querySelector('h3').textContent.trim();
    });
});

const estimateForm = document.getElementById('estimate-form');
const formStatus = document.getElementById('form-status');

estimateForm.addEventListener('submit', event => {
    event.preventDefault();
    formStatus.textContent = 'Your details passed the form check. This preview did not send a request.';
});

estimateForm.addEventListener('input', () => {
    formStatus.textContent = '';
});

estimateForm.querySelector('.form-submit').disabled = false;
document.getElementById('year').textContent = new Date().getFullYear();
