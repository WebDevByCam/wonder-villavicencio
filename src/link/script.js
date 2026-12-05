document.addEventListener('DOMContentLoaded', function () {
  // update copyright year
  var y = new Date().getFullYear();
  var el = document.getElementById('year');
  if (el) el.textContent = y;

  // Accessibility / analytics hook (no external deps)
  document.querySelectorAll('.btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      // placeholder: add analytics here if needed
      // console.log('Link clicked:', btn.href || btn.getAttribute('href'));
    });
  });

  // TEMPORAL DICIEMBRE: aviso de reservas por WhatsApp.
  // Abre el pop-up #reserva-aviso al hacer clic en cualquier elemento con [data-reserva-abrir].
  // Si no hay botones con ese atributo, este bloque no hace nada.
  var aviso = document.getElementById('reserva-aviso');
  if (aviso) {
    var ultimoFoco = null;

    var abrirAviso = function (e) {
      if (e) e.preventDefault();
      ultimoFoco = document.activeElement;
      aviso.classList.add('is-open');
      aviso.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      var cerrar = aviso.querySelector('.reserva-aviso__close');
      if (cerrar) setTimeout(function () { cerrar.focus(); }, 50);
    };

    var cerrarAviso = function () {
      aviso.classList.remove('is-open');
      aviso.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
    };

    document.querySelectorAll('[data-reserva-abrir]').forEach(function (el) {
      el.addEventListener('click', abrirAviso);
    });
    aviso.querySelectorAll('[data-reserva-cerrar]').forEach(function (el) {
      el.addEventListener('click', cerrarAviso);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && aviso.classList.contains('is-open')) cerrarAviso();
    });
  }
});
