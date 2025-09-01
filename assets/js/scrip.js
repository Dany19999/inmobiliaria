let slideIndex = 0;
let slides = document.getElementsByClassName("carousel-slide");

function showSlides() {
    let i;
    for (i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        slides[i].style.opacity = 0; // Inicia con opacidad 0 para la animación
    }

    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }

    // Agregar la clase active después de un retraso para permitir la animación
    setTimeout(() => {
        slides[slideIndex - 1].classList.add("active");
        void slides[slideIndex - 1].offsetWidth; // Forzar re-renderizado
        slides[slideIndex - 1].style.opacity = 1; // Mostrar con animación
    }, 50);

    setTimeout(showSlides, 5000); // Cambia cada 5 segundos
}

// Iniciar el carrusel automáticamente
showSlides();

// Control manual del carrusel
function plusSlides(n) {
    clearTimeout(); // Detener el temporizador automático temporalmente
    showManualSlides(slideIndex += n);
}

function showManualSlides(n) {
    let i;
    let slides = document.getElementsByClassName("carousel-slide");
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    for (i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        slides[i].style.opacity = 0;
    }

    setTimeout(() => {
        slides[slideIndex - 1].classList.add("active");
        void slides[slideIndex - 1].offsetWidth; // Forzar re-renderizado
        slides[slideIndex - 1].style.opacity = 1;
    }, 50);

    // Reiniciar el temporizador automático
    setTimeout(showSlides, 5000);
}






