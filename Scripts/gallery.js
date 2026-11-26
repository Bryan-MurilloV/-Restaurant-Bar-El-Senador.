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


const esCelular = window.matchMedia("(max-width: 768px)");

const overlay = document.createElement("div");
overlay.className = "overlay-img";
const imgGrande = document.createElement("img");
overlay.appendChild(imgGrande);
document.body.appendChild(overlay);

document.querySelectorAll(".foto-item img").forEach(img => {
    img.addEventListener("click", () => {
        if (esCelular.matches) {
            imgGrande.src = img.src;
            imgGrande.alt = img.alt;
            overlay.classList.add("activo");
        }
    });
});

overlay.addEventListener("click", () => {
    overlay.classList.remove("activo");
});