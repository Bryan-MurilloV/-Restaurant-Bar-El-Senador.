const filters = document.querySelectorAll('.filter');
const fotografias = document.querySelectorAll('.foto-item');

filters.forEach(filtro => {
    filtro.addEventListener('click', () => {

        // Quitar clase activa
        filters.forEach(btn => btn.classList.remove('active'));

        // Activar categoría seleccionada
        filtro.classList.add('active');

        const categoria = filtro.dataset.filter;

        // Filtrar fotografías
        fotografias.forEach(foto => {

            if (categoria === 'todos' ||
                foto.dataset.category === categoria) {
                foto.style.display = 'block';
            } else {
                foto.style.display = 'none';
            }
        });
    });
});
