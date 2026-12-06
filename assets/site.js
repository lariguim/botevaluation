(function () {
  var cta = document.querySelector('.cta-fixo');
  if (!cta) return;
  var limite = 700;
  function atualizar() {
    if (window.scrollY > limite) { cta.classList.add('visivel'); }
    else { cta.classList.remove('visivel'); }
  }
  window.addEventListener('scroll', atualizar, { passive: true });
  atualizar();
})();
