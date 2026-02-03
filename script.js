const imageArea = document.querySelector(".image-area");

imageArea.addEventListener("mouseenter", () => {
  imageArea.querySelector(".image-overlay").style.transform =
    "translate(8px, 8px)";
});

imageArea.addEventListener("mouseleave", () => {
  imageArea.querySelector(".image-overlay").style.transform =
    "translate(18px, 18px)";
});
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
const items = document.querySelectorAll(".timeline-item");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

items.forEach(item => {
  item.style.opacity = 0;
  item.style.transform = "translateY(20px)";
  item.style.transition = "0.6s ease";
  observer.observe(item);
});


/* ===== Skills reveal animation ===== */

const cards = document.querySelectorAll(".skill-card");

const observ = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

cards.forEach(card => {
  card.classList.add("hidden");
  observ.observe(card);
});



/* ===== project reveal ===== */

const projects = document.querySelectorAll(".project-card");

const projectObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

projects.forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(40px)";
  card.style.transition = "0.7s ease";
  projectObserver.observe(card);
});

const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

form.addEventListener("submit", function(e){
  e.preventDefault();
  status.textContent = "✅ Message sent successfully!";
  form.reset();
});
