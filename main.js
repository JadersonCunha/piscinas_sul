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

// Links de navegação funcionam automaticamente com CSS scroll-margin-top