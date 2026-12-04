// Active les animations seulement si ce script est bien chargé
// (sans lui, tout le contenu reste visible)
document.documentElement.classList.remove('no-js');
document.documentElement.classList.add('js');

// Barre de navigation : fond au défilement
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 20);
window.addEventListener('scroll', onScroll);
onScroll();

// Menu mobile
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  toggle.classList.toggle('open');
  links.classList.toggle('open');
});

// Apparition des blocs au défilement
const blocks = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  blocks.forEach(el => observer.observe(el));
} else {
  blocks.forEach(el => el.classList.add('visible'));
}

// Année du pied de page
document.getElementById('year').textContent = new Date().getFullYear();
