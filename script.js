// Interacciones de demostración: no hay IA real, servidor ni almacenamiento de datos.
const estado = document.querySelector('#estado');
function mostrarMensaje(mensaje) { if (estado) estado.textContent = mensaje; }
document.querySelectorAll('[data-message]').forEach(boton => {
  boton.addEventListener('click', () => mostrarMensaje(boton.dataset.message));
});
const busqueda = document.querySelector('#busqueda');
if (busqueda) {
  busqueda.addEventListener('submit', evento => {
    evento.preventDefault();
    const termino = document.querySelector('#palabra').value.trim() || 'todas las oportunidades';
    mostrarMensaje(`Búsqueda simulada de: ${termino}. Revisa la oferta de ejemplo que aparece debajo.`);
  });
}
const trayectoria = document.querySelector('[data-action="trayectoria"]');
if (trayectoria) {
  trayectoria.addEventListener('click', () => {
    const habilidades = document.querySelector('#habilidades').value.trim();
    mostrarMensaje(habilidades ? `Simulación con tus habilidades (${habilidades}): revisa la trayectoria de ejemplo y decide si te interesa.` : 'Escribe al menos una habilidad para explorar opciones.');
  });
}
