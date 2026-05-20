/* ===================== MOBILE MENU ===================== */
function toggleMenu() {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("active");
}

/* ===================== HERO TYPE EFFECT ===================== */
const heroText = "Turn Your Passion Into Professional Music Skills 🎵";
const heroTitle = document.querySelector(".overlay h1");

if (heroTitle) {
  let i = 0;
  heroTitle.innerHTML = "";

  function typeEffect() {
    if (i < heroText.length) {
      heroTitle.innerHTML += heroText.charAt(i);
      i++;
      setTimeout(typeEffect, 40);
    }
  }

  window.addEventListener("load", typeEffect);
}

/* ===================== BACKGROUND SWITCH ===================== */
function changeBg(image) {
  const hero = document.querySelector(".hero-img");
  hero.style.transition = "1s ease-in-out";
  hero.src = image;
}

/* ===================== SMOOTH SCROLL ===================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

/* ===================== SCROLL REVEAL EFFECT ===================== */
const revealElements = document.querySelectorAll("section, .card, .gallery-grid img");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2
});

revealElements.forEach(el => {
  el.classList.add("hidden");
  observer.observe(el);
});

/* ===================== FLOATING MUSIC PARTICLES ===================== */
function createParticle() {
  const particle = document.createElement("div");
  particle.innerHTML = "🎵";
  particle.style.position = "fixed";
  particle.style.left = Math.random() * 100 + "vw";
  particle.style.top = "100vh";
  particle.style.fontSize = Math.random() * 20 + 10 + "px";
  particle.style.opacity = "0.6";
  particle.style.pointerEvents = "none";
  particle.style.zIndex = "999";

  document.body.appendChild(particle);

  let position = 100;

  const move = setInterval(() => {
    position -= 1;
    particle.style.top = position + "vh";

    if (position < -10) {
      clearInterval(move);
      particle.remove();
    }
  }, 20);
}

setInterval(createParticle, 1200);

/* ===================== FORM ENGAGEMENT EFFECT ===================== */
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", () => {
    alert("🔥 Message sent! We will contact you soon. Your music journey is starting!");
  });
}

/* ===================== CTA MAGNET EFFECT ===================== */
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0) scale(1)";
  });
});

/* ===================== SCROLL NAV ACTIVE ===================== */
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY;

  sections.forEach(section => {
    if (
      scrollPos >= section.offsetTop - 200 &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      const id = section.getAttribute("id");
      document.querySelectorAll("#navLinks a").forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + id) {
          link.classList.add("active");
        }
      });
    }
  });
});
