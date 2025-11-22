// Año dinámico en el footer
document.getElementById("year").textContent = new Date().getFullYear();

// Menú responsive
const navToggle = document.getElementById("navToggle");
const navbarRight = document.getElementById("navbarRight");

navToggle.addEventListener("click", () => {
  navbarRight.classList.toggle("open");
});

// Cerrar menú al hacer click en un link (modo móvil)
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navbarRight.classList.remove("open");
  });
});

// Marcar link activo según scroll
const sections = document.querySelectorAll("section[id]");
const navLinkArray = Array.from(navLinks);

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 140; // margen por el navbar

  sections.forEach((sec) => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinkArray.forEach((l) => l.classList.remove("active"));
      const activeLink = document.querySelector(
        '.nav-link[href="#' + id + '"]'
      );
      if (activeLink) activeLink.classList.add("active");
    }
  });
});

// Carrusel simple
const carousel = document.getElementById("carousel");
const track = carousel.querySelector(".carousel-track");
const slides = Array.from(track.children);
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const dotsContainer = document.getElementById("carouselDots");

let currentIndex = 0;
let autoSlideInterval;

function createDots() {
  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");
    dot.setAttribute("data-index", index);
    dot.addEventListener("click", () => {
      goToSlide(index);
    });
    dotsContainer.appendChild(dot);
  });
  updateDots();
}

function updateDots() {
  const dots = dotsContainer.querySelectorAll(".carousel-dot");
  dots.forEach((dot) => dot.classList.remove("active"));
  if (dots[currentIndex]) dots[currentIndex].classList.add("active");
}

function goToSlide(index) {
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  currentIndex = index;
  const offset = -currentIndex * 100;
  track.style.transform = `translateX(${offset}%)`;
  updateDots();
  resetAutoSlide();
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}

function prevSlideFn() {
  goToSlide(currentIndex - 1);
}

function startAutoSlide() {
  autoSlideInterval = setInterval(nextSlide, 8000);
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  startAutoSlide();
}

prevBtn.addEventListener("click", prevSlideFn);
nextBtn.addEventListener("click", nextSlide);

createDots();
startAutoSlide();

// Servicios: desplegar descripción al hacer click
const serviceCards = document.querySelectorAll(".service-card");

serviceCards.forEach((card) => {
  const btn = card.querySelector(".service-btn");

  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleService(card, btn);
  });

  // También al hacer click en toda la tarjeta
  card.addEventListener("click", (e) => {
    if (
      !e.target.classList.contains("service-btn") &&
      !e.target.closest(".service-btn")
    ) {
      toggleService(card, btn);
    }
  });
});

function toggleService(card, btn) {
  const isActive = card.classList.contains("active");
  serviceCards.forEach((c) => c.classList.remove("active"));

  if (!isActive) {
    card.classList.add("active");
    btn.innerHTML = "<span>-</span> Ocultar";
  } else {
    btn.innerHTML = "<span>+</span> Ver detalle";
  }

  // Reset texto de otros botones
  serviceCards.forEach((c) => {
    if (c !== card) {
      const otherBtn = c.querySelector(".service-btn");
      if (otherBtn) {
        otherBtn.innerHTML = "<span>+</span> Ver detalle";
      }
    }
  });
}

// Formulario: manejo básico (ejemplo)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert(
      "Este es un formulario de ejemplo.\nEn producción, aquí conectarías el envío real por correo o backend."
    );
    contactForm.reset();
  });
}
