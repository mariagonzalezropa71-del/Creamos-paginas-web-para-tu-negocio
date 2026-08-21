/* =========================
   NAVEGACIÓN HORIZONTAL
========================= */

const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-link");
const navigationButtons = document.querySelectorAll("[data-section]");

let currentSection = 0;
let isAnimating = false;


/* =========================
   CAMBIAR SECCIÓN
========================= */

function goToSection(sectionName) {

    if (isAnimating) return;

    const newSection = document.getElementById(sectionName);

    if (!newSection) return;

    const newIndex = [...sections].indexOf(newSection);

    if (newIndex === currentSection) return;

    isAnimating = true;

    const oldSection = sections[currentSection];

    oldSection.classList.remove("active-section");
    oldSection.classList.add("previous-section");

    newSection.classList.remove("previous-section");
    newSection.classList.add("active-section");

    currentSection = newIndex;

    updateNavigation(sectionName);

    setTimeout(() => {

        oldSection.classList.remove("previous-section");

        isAnimating = false;

    }, 850);
}


/* =========================
   ACTUALIZAR MENÚ
========================= */

function updateNavigation(sectionName) {

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.dataset.section === sectionName) {
            link.classList.add("active");
        }

    });

}


/* =========================
   BOTONES
========================= */

navigationButtons.forEach(button => {

    button.addEventListener("click", () => {

        const sectionName = button.dataset.section;

        goToSection(sectionName);

    });

});


/* =========================
   TECLADO
========================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "ArrowRight") {

        if (currentSection < sections.length - 1) {

            goToSection(
                sections[currentSection + 1].id
            );

        }

    }


    if (event.key === "ArrowLeft") {

        if (currentSection > 0) {

            goToSection(
                sections[currentSection - 1].id
            );

        }

    }

});


/* =========================
   RUEDA DEL RATÓN
========================= */

let wheelTimeout;

document.addEventListener("wheel", (event) => {

    if (isAnimating) return;

    clearTimeout(wheelTimeout);

    wheelTimeout = setTimeout(() => {

        if (event.deltaY > 0 || event.deltaX > 0) {

            if (currentSection < sections.length - 1) {

                goToSection(
                    sections[currentSection + 1].id
                );

            }

        } else {

            if (currentSection > 0) {

                goToSection(
                    sections[currentSection - 1].id
                );

            }

        }

    }, 80);

});


/* =========================
   SWIPE PARA MÓVIL
========================= */

let touchStartX = 0;
let touchEndX = 0;


document.addEventListener("touchstart", (event) => {

    touchStartX = event.changedTouches[0].screenX;

});


document.addEventListener("touchend", (event) => {

    touchEndX = event.changedTouches[0].screenX;

    handleSwipe();

});


function handleSwipe() {

    const distance = touchStartX - touchEndX;

    if (Math.abs(distance) < 60) return;


    if (distance > 0) {

        // Deslizar hacia la izquierda
        if (currentSection < sections.length - 1) {

            goToSection(
                sections[currentSection + 1].id
            );

        }

    } else {

        // Deslizar hacia la derecha
        if (currentSection > 0) {

            goToSection(
                sections[currentSection - 1].id
            );

        }

    }

}