const fotos = [
    { src: "../img/Fachada_perfil.jpg", categoria: "todos" },
    { src: "../img/Bartender.PNG", categoria: "todos" },
    { src: "../img/Galeria_1.jpg", categoria: "eventos" },
    { src: "../img/Galeria_2.jpg", categoria: "eventos" },
    { src: "../img/Galeria_3.jpg", categoria: "eventos" },
    { src: "../img/Galeria_4.jpg", categoria: "eventos" },
    { src: "../img/Galeria_5.jpg", categoria: "eventos" },
    { src: "../img/Galeria_6.jpg", categoria: "eventos" },
    { src: "../img/Galeria_7.jpg", categoria: "eventos" },
    { src: "../img/Galeria_8.jpg", categoria: "eventos" },
    { src: "../img/Galeria_9.jpg", categoria: "eventos" },
    { src: "../img/Galeria_10.jpg", categoria: "eventos" },
    { src: "../img/Galeria_11.jpg", categoria: "eventos" },
    { src: "../img/Chicharron_camaron.png", categoria: "gastronomia" },
    { src: "../img/Ensalada_de_la_casa_2.JPEG", categoria: "gastronomia" },
    { src: "../img/Fetuccini_3_quesos.JPEG", categoria: "gastronomia" },
    { src: "../img/Tampiqueña.PNG", categoria: "gastronomia" },
    { src: "../img/Camarones_al_Recuerdo.PNG", categoria: "gastronomia" },
    { src: "../img/Codorniz.JPEG", categoria: "gastronomia" },
    { src: "../img/Clericot-Invertido.PNG", categoria: "mixologia" },
    { src: "../img/Margarita.png", categoria: "mixologia" },
    { src: "../img/Mezcalita.png", categoria: "mixologia" },
    { src: "../img/Piñagave.png", categoria: "mixologia" },

];

const galeria = document.getElementById("galeria");

fotos.forEach(({ src, categoria }) => {
    const item = document.createElement("div");
    item.className = "foto-item";
    item.dataset.category = categoria;

    const img = document.createElement("img");
    img.src = src;
    img.alt = categoria.charAt(0).toUpperCase() + categoria.slice(1);

    item.appendChild(img);
    galeria.appendChild(item);
});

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
        if (!esCelular.matches) return;

        imgGrande.onload = () => {
            overlay.classList.add("activo");
            imgGrande.onload = null;
        };

        imgGrande.alt = img.alt;
        imgGrande.src = img.src;

        if (imgGrande.complete) {
            imgGrande.onload();
        }
    });
});

overlay.addEventListener("click", () => {
    overlay.classList.remove("activo");
});

overlay.addEventListener("transitionend", (e) => {
    if (e.target === overlay && !overlay.classList.contains("activo")) {
        imgGrande.removeAttribute("src");
    }
});