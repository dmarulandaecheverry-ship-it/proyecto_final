
/* =========================================================
  NEXO — interacciones en JavaScript vanilla
   ========================================================= */

document.documentElement.classList.remove("no-js");

// Menú lateral responsive
const menuToggle = document.querySelector(".menu-toggle");
const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".sidebar-overlay");

function setMenu(open) {
  if (!menuToggle || !sidebar || !overlay) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  sidebar.classList.toggle("is-open", open);
  overlay.classList.toggle("is-visible", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});
overlay?.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
sidebar?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Enlace activo según el atributo data-page de cada documento
const currentPage = document.body.dataset.page;
document.querySelectorAll(".sidebar__link").forEach((link) => {
  if (link.dataset.page === currentPage) {
    link.classList.add("sidebar__link--active");
    link.setAttribute("aria-current", "page");
  }
});

// Aparición suave al entrar en pantalla
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

// Carrusel sencillo de testimonios
const testimonials = [
  {
    quote: "“Un equipo comprometido, creativo y muy profesional. El resultado superó nuestras expectativas.”",
    name: "Carolina Betancour",
    role: "Empresaria"
  },
  {
    quote: "“La atención fue excelente y el proceso estuvo muy bien organizado de principio a fin.”",
    name: "Carlos Restrepo",
    role: "Estudiante"
  },
  {
    quote: "“Encontramos un aliado que entiende nuestras necesidades y aporta soluciones de calidad.”",
    name: "Samanta correa",
    role: "Independiente"
  }
];

const quote = document.querySelector("#testimonial-quote");
const author = document.querySelector("#testimonial-author");
const role = document.querySelector("#testimonial-role");
const dotsContainer = document.querySelector("#testimonial-dots");
let testimonialIndex = 0;

function renderTestimonial() {
  if (!quote || !author || !role) return;
  const item = testimonials[testimonialIndex];
  quote.textContent = item.quote;
  author.textContent = item.name;
  role.textContent = item.role;
  if (dotsContainer) {
    dotsContainer.querySelectorAll("button").forEach((dot, index) => {
      dot.classList.toggle("carousel-controls__dot--active", index === testimonialIndex);
      dot.setAttribute("aria-current", index === testimonialIndex ? "true" : "false");
    });
  }
}

if (dotsContainer) {
  testimonials.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = "carousel-controls__dot";
    dot.type = "button";
    dot.setAttribute("aria-label", `Ver testimonio ${index + 1}`);
    dot.addEventListener("click", () => {
      testimonialIndex = index;
      renderTestimonial();
    });
    dotsContainer.appendChild(dot);
  });
}
document.querySelector("#testimonial-prev")?.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
  renderTestimonial();
});
document.querySelector("#testimonial-next")?.addEventListener("click", () => {
  testimonialIndex = (testimonialIndex + 1) % testimonials.length;
  renderTestimonial();
});
renderTestimonial();

// Validación accesible del formulario (no realiza envío)
const contactForm = document.querySelector("#contact-form");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [
    { id: "name", message: "Escribe tu nombre." },
    { id: "email", message: "Escribe un correo electrónico válido.", email: true },
    { id: "subject", message: "Escribe el asunto." },
    { id: "message", message: "Escribe tu mensaje." }
  ];
  let formIsValid = true;

  fields.forEach((field) => {
    const input = document.getElementById(field.id);
    const error = document.getElementById(`${field.id}-error`);
    let message = "";
    const value = input.value.trim();

    if (!value) message = field.message;
    else if (field.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = field.message;

    input.setAttribute("aria-invalid", String(Boolean(message)));
    error.textContent = message;
    if (message) formIsValid = false;
  });

  const status = document.querySelector("#form-status");
  if (formIsValid) {
    status.textContent = "¡Gracias! El formulario está validado. Esta plantilla no envía datos.";
    contactForm.reset();
    fields.forEach(({ id }) => {
      document.getElementById(id).setAttribute("aria-invalid", "false");
    });
  } else {
    status.textContent = "Revisa los campos señalados para continuar.";
    contactForm.querySelector('[aria-invalid="true"]')?.focus();
  }
});

// Año automático del pie de página
document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
