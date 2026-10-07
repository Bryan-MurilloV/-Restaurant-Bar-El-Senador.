const pages = [
    "../Menu-Day/pagina-1.png",
    "../Menu-Day/pagina-2.png",
    "../Menu-Day/pagina-3.png",
    "../Menu-Day/pagina-4.png",
    "../Menu-Day/pagina-5.png",
    "../Menu-Day/pagina-6.png",
    "../Menu-Day/pagina-7.png",
    "../Menu-Day/pagina-8.png",
    "../Menu-Day/pagina-9.png",
    "../Menu-Day/pagina-10.png",
    "../Menu-Day/pagina-11.png",
    "../Menu-Day/pagina-12.png"
];

const images = document.querySelectorAll(".menu-images img");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");
const pageNumber = document.getElementById("page-number");

let currentPage = 0;

function isMobile() {
    return window.innerWidth <= 768;
}

function showPages() {
    if (!isMobile() && currentPage % 2 !== 0) {
        currentPage--;
    }

    if (isMobile()) {
        images[0].src = pages[currentPage];
        images[1].style.display = "none";
        pageNumber.textContent = `${currentPage + 1}`;
    } else {
        images[0].src = pages[currentPage];

        if (pages[currentPage + 1]) {
            images[1].src = pages[currentPage + 1];
            images[1].style.display = "block";
            pageNumber.textContent = `${currentPage + 1} - ${currentPage + 2}`;
        } else {
            images[1].style.display = "none";
            pageNumber.textContent = `${currentPage + 1}`;
        }
    }

    prevButton.disabled = currentPage === 0;

    if (isMobile()) {
        nextButton.disabled = currentPage >= pages.length - 1;
    } else {
        nextButton.disabled = currentPage >= pages.length - 2;
    }
}

nextButton.addEventListener("click", () => {
    if (isMobile()) {
        if (currentPage < pages.length - 1) {
            currentPage++;
        }
    } else {
        if (currentPage < pages.length - 2) {
            currentPage += 2;
        }
    }
    showPages();
});

prevButton.addEventListener("click", () => {
    if (isMobile()) {
        if (currentPage > 0) {
            currentPage--;
        }
    } else {
        if (currentPage >= 2) {
            currentPage -= 2;
        } else {
            currentPage = 0;
        }
    }
    showPages();
});

window.addEventListener("resize", showPages);

showPages();