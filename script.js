// =========================================================
// 1. Dynamic Time-of-Day Greeting
// =========================================================
function setDynamicGreeting() {
  const greetingEl = document.getElementById("greeting");
  if (!greetingEl) return;

  const hour = new Date().getHours();
  let greetingText = "Welcome to my portfolio.";

  if (hour < 12) {
    greetingText = "Good morning! Welcome to my portfolio.";
  } else if (hour < 18) {
    greetingText = "Good afternoon! Welcome to my portfolio.";
  } else {
    greetingText = "Good evening! Welcome to my portfolio.";
  }

  greetingEl.textContent = greetingText;
}

// =========================================================
// 2. Dark / Light Mode Toggle (Vibrant Dark Default)
// =========================================================
function setupThemeToggle() {
  const themeBtn = document.getElementById("theme-toggle");
  const sunIcon = document.getElementById("icon-sun");
  const moonIcon = document.getElementById("icon-moon");
  if (!themeBtn || !sunIcon || !moonIcon) return;

  function applyTheme(mode) {
    const isLight = mode === "light";
    document.body.classList.toggle("light-mode", isLight);
    sunIcon.classList.toggle("hidden", isLight);
    moonIcon.classList.toggle("hidden", !isLight);
  }

  const savedTheme = localStorage.getItem("lc-portfolio-theme") || "dark";
  applyTheme(savedTheme);

  themeBtn.addEventListener("click", () => {
    const nextMode = document.body.classList.contains("light-mode") ? "dark" : "light";
    applyTheme(nextMode);
    localStorage.setItem("lc-portfolio-theme", nextMode);
  });
}

// =========================================================
// 3. Mobile Navigation Toggle
// =========================================================
function setupMobileMenu() {
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("nav-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("nav-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// =========================================================
// 4. Project Gallery Filter & Click-to-Zoom Lightbox
// =========================================================
function setupGallery() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const category = btn.dataset.filter;
      projectCards.forEach((card) => {
        const matches = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden", !matches);
      });
    });
  });

  // Lightbox preview on card click
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  if (!lightbox || !lightboxImg || !lightboxCaption || !lightboxClose) return;

  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const title = card.querySelector("h3");
      const desc = card.querySelector("p");
      if (!img) return;

      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = `${title ? title.textContent : ""} — ${desc ? desc.textContent : ""}`;
      lightbox.classList.remove("hidden");
    });
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
  }

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeLightbox();
  });
}

// =========================================================
// 5. Contact Form Validation & Alert Message
// =========================================================
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  if (!form || !statusEl) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      statusEl.textContent = "Please fill out your name, email address, and message.";
      statusEl.className = "form-status error";
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      statusEl.textContent = "Please enter a valid email address.";
      statusEl.className = "form-status error";
      return;
    }

    alert(`Thank you for contacting me, ${name}!`);
    statusEl.textContent = "Thank you for contacting me! Your message has been received.";
    statusEl.className = "form-status success";
    form.reset();
  });
}
// =========================================================
// 6. Credentials & Experience Carousel
// =========================================================
function setupExperienceCarousel() {
  const track = document.getElementById("experience-track");
  const prevBtn = document.getElementById("exp-prev");
  const nextBtn = document.getElementById("exp-next");
  const dotsContainer = document.getElementById("exp-dots");
  if (!track || !prevBtn || !nextBtn || !dotsContainer) return;

  const slides = Array.from(track.querySelectorAll(".carousel-slide"));
  if (slides.length === 0) return;

  let currentIndex = 0;
  let touchStartX = 0;

  function getCardsPerView() {
    return window.innerWidth <= 900 ? 1 : 2;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - getCardsPerView());
  }

  function buildDots() {
    const totalPositions = getMaxIndex() + 1;
    dotsContainer.innerHTML = "";

    for (let i = 0; i < totalPositions; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel-dot" + (i === currentIndex ? " active" : "");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.setAttribute("aria-selected", String(i === currentIndex));
      dot.addEventListener("click", () => {
        currentIndex = i;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function updateCarousel() {
    const maxIndex = getMaxIndex();
    if (currentIndex > maxIndex) currentIndex = 0;
    if (currentIndex < 0) currentIndex = maxIndex;

    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    const offset = currentIndex * (slideWidth + gap);
    track.style.transform = `translateX(-${offset}px)`;

    const dots = dotsContainer.querySelectorAll(".carousel-dot");
    dots.forEach((dot, idx) => {
      const isActive = idx === currentIndex;
      dot.classList.toggle("active", isActive);
      dot.setAttribute("aria-selected", String(isActive));
    });
  }

  prevBtn.addEventListener("click", () => {
    currentIndex = currentIndex <= 0 ? getMaxIndex() : currentIndex - 1;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = currentIndex >= getMaxIndex() ? 0 : currentIndex + 1;
    updateCarousel();
  });

  // Swipe support for touch screens
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener("touchend", (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(deltaX) > 45) {
      currentIndex = deltaX < 0
        ? (currentIndex >= getMaxIndex() ? 0 : currentIndex + 1)
        : (currentIndex <= 0 ? getMaxIndex() : currentIndex - 1);
      updateCarousel();
    }
  }, { passive: true });

  window.addEventListener("resize", () => {
    const maxIndex = getMaxIndex();
    if (currentIndex > maxIndex) currentIndex = maxIndex;
    buildDots();
    updateCarousel();
  });

  buildDots();
  updateCarousel();
}
/* =========================================================
   Contact Success Notification Modal
   ========================================================= */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(4, 7, 18, 0.78);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 2500;
}

.success-modal-card {
  width: 100%;
  max-width: 420px;
  background-color: var(--bg-card);
  border: 1px solid var(--border-hover);
  border-radius: 18px;
  padding: 36px 28px 28px;
  text-align: center;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.45);
  animation: modalPop 0.22s ease-out;
}

.success-icon-circle {
  width: 56px;
  height: 56px;
  margin: 0 auto 20px;
  border-radius: 50%;
  background-color: var(--emerald-soft);
  color: var(--emerald-light);
  display: flex;
  align-items: center;
  justify-content: center;
}

.success-icon-circle svg {
  width: 28px;
  height: 28px;
}

.success-modal-title {
  font-size: 1.45rem;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 12px;
}

.success-modal-message {
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: 26px;
}

.success-modal-btn {
  padding: 13px 20px;
  border-radius: 12px;
  font-weight: 700;
}

@keyframes modalPop {
  from {
    opacity: 0;
    transform: scale(0.94) translateY(8px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

// Initialize all interactive features
document.addEventListener("DOMContentLoaded", () => {
  setDynamicGreeting();
  setupThemeToggle();
  setupMobileMenu();
  setupExperienceCarousel();
  setupGallery();
  setupContactForm();
});


