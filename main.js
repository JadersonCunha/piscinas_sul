//VOLTAR AO TOPO
const voltarTopo = document.getElementById('voltarTopo');

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    voltarTopo.classList.add('show');
  } else {
    voltarTopo.classList.remove('show');
  }
});

voltarTopo.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// Scroll suave para links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});