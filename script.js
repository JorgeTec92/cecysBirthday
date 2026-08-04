

//Seleccionamos el checkbox y el elemento de audio
const checkboxTarjeta = document.getElementById('abrir-tarjeta');
const miMusica = document.getElementById('musica-cumple');

// Escuchamos cuando el usuario cambia el estado de la tarjeta (clic/toque)
checkboxTarjeta.addEventListener('change', function () {
    if (this.checked) {
        // Si la tarjeta está abierta, reproduce la canción
        miMusica.play().catch(error => {
            console.log("El navegador bloqueó la reproducción automática inicial:", error);
        });
    } else {
        // Si la tarjeta se cierra, pausa la canción
        miMusica.pause();
        // Opcional: Descomenta la línea de abajo si quieres que la canción reinicie desde cero al cerrar
        // miMusica.currentTime = 0; 
    }
});



// Elementos del Modal
const btnSorpresa = document.getElementById('btn-sorpresa');
const modal = document.getElementById('modal-sorpresa');
const btnCerrarModal = document.getElementById('btn-cerrar-modal');

// Mostrar el modal con estilo Flex para centrarlo
btnSorpresa.addEventListener('click', function (e) {
    e.preventDefault(); // Evita cualquier conflicto con el label
    modal.style.display = 'flex';
});

// Ocultar el modal al presionar la (X)
btnCerrarModal.addEventListener('click', function () {
    modal.style.display = 'none';
});

// Ocultar el modal si hacen clic en la zona oscura exterior
window.addEventListener('click', function (event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});