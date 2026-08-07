/* ==========================================================================
   MIKA - DETALLE ESPECIAL
   Lógica JavaScript Principal (Con Efectos Visuales e Interacción Completa)
   ========================================================================== */

// --------------------------------------------------------------------------
// CONFIGURACIÓN DE INICIO DE LA HISTORIA Y FUNCIONES GLOBALES
// --------------------------------------------------------------------------
const START_DATE = "2026-08-05T00:00:00";

// FUNCIÓN GLOBAL PARA ABRIR / CERRAR LA CARTA EN LA MISMA PÁGINA (INLINE 100% GARANTIZADO)
window.toggleInlineLetter = function(e) {
  if (e && e.stopPropagation) {
    e.stopPropagation();
  }

  const paper = document.getElementById("inline-letter-paper");
  const promptText = document.getElementById("envelope-prompt-text");

  if (!paper) return;

  const isOpen = paper.classList.contains("open");

  if (isOpen) {
    paper.classList.remove("open");
    if (promptText) promptText.textContent = "Toca aquí para leer la carta";
  } else {
    paper.classList.add("open");
    if (promptText) promptText.textContent = "Toca aquí para cerrar la carta";

    // Scroll suave hacia la carta
    paper.scrollIntoView({ behavior: "smooth", block: "nearest" });

    // Animación de revelado de párrafos
    const paragraphs = paper.querySelectorAll(".letter-para");
    paragraphs.forEach((p, index) => {
      p.classList.remove("visible");
      setTimeout(() => {
        p.classList.add("visible");
      }, index * 200 + 100);
    });
  }
};

// FUNCIÓN PARA ENVIAR RESPUESTA A WHATSAPP (NÚMERO +51 930899109)
window.sendWhatsAppReply = function(e) {
  if (e && e.stopPropagation) {
    e.stopPropagation();
  }

  const replyInput = document.getElementById("reply-message");
  let messageText = replyInput ? replyInput.value.trim() : "";

  if (!messageText) {
    messageText = "Hola! Leí la carta que me preparaste y me pareció un detalle muy lindo.";
  }

  const encodedMsg = encodeURIComponent(messageText);
  // Número de WhatsApp: +51 930899109
  const whatsappUrl = `https://api.whatsapp.com/send?phone=51930899109&text=${encodedMsg}`;

  window.open(whatsappUrl, "_blank");
};

document.addEventListener("DOMContentLoaded", () => {
  initParticleCanvas();
  initWelcomeScreen();
  initCounter();
  initPhrasesCarousel();
  initScrollEffects();
  initAudioPlayer();
  init3DTiltEffect();
  initClickBurstEffect();
});

/* ==========================================================================
   1. MOTOR DE PARTÍCULAS Y DESTELLOS SUAVES (CANVAS)
   ========================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let width, height;

  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isReducedMotion) return;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resize);
  resize();

  const particleCount = window.innerWidth < 768 ? 35 : 75;

  class Particle {
    constructor() {
      this.reset();
    }

    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.size = Math.random() * 2.5 + 1;
      this.speedY = Math.random() * -0.5 - 0.2;
      this.speedX = (Math.random() - 0.5) * 0.35;
      this.opacity = Math.random() * 0.6 + 0.2;
      this.color = Math.random() > 0.4 ? "#e8cf9f" : "#d95a78";
    }

    update() {
      this.y += this.speedY;
      this.x += this.speedX;

      if (this.y < -10 || this.x < -10 || this.x > width + 10) {
        this.reset();
        this.y = height + 10;
      }
    }

    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function render() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(render);
  }

  render();
}

/* ==========================================================================
   2. PANTALLA DE BIENVENIDA Y TRANSICIÓN DE APERTURA 3D
   ========================================================================== */
function initWelcomeScreen() {
  const btnOpen = document.getElementById("btn-open-surprise");
  const welcomeScreen = document.getElementById("welcome-screen");
  const glowingOverlay = document.getElementById("glowing-heart-overlay");
  const btnDiscover = document.getElementById("btn-discover");

  if (!btnOpen) return;

  btnOpen.addEventListener("click", () => {
    playRomanticAudio();

    if (glowingOverlay) {
      glowingOverlay.classList.add("active");
    }

    setTimeout(() => {
      welcomeScreen.classList.add("hidden");
      document.body.classList.remove("no-scroll");

      if (glowingOverlay) {
        glowingOverlay.classList.remove("active");
      }

      if (typeof gsap !== "undefined") {
        gsap.from("#hero .hero-card", {
          duration: 1.4,
          y: 60,
          rotateX: 15,
          opacity: 0,
          ease: "power3.out"
        });
      }
    }, 800);
  });

  if (btnDiscover) {
    btnDiscover.addEventListener("click", () => {
      const pres = document.getElementById("presentation");
      if (pres) pres.scrollIntoView({ behavior: "smooth" });
    });
  }
}

/* ==========================================================================
   3. EFECTO INTERACTIVO 3D TILT AL MOVER EL CURSOR
   ========================================================================== */
function init3DTiltEffect() {
  const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  if (isTouch) return;

  const cards = document.querySelectorAll(".reason-card, .hero-card, .envelope-box, .presentation-container, .final-container, .counter-block");

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 10;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(15px) scale3d(1.02, 1.02, 1.02)`;
      card.style.setProperty("--mouse-x", `${(x / rect.width) * 100}%`);
      card.style.setProperty("--mouse-y", `${(y / rect.height) * 100}%`);
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)";
    });
  });
}

/* ==========================================================================
   4. EFECTO DE ANILLO DE DESTELLO AL HACER CLIC
   ========================================================================== */
function initClickBurstEffect() {
  document.addEventListener("click", (e) => {
    const ring = document.createElement("div");
    ring.className = "click-burst-ring";
    ring.style.left = e.clientX + "px";
    ring.style.top = e.clientY + "px";
    document.body.appendChild(ring);

    setTimeout(() => {
      ring.remove();
    }, 700);
  });
}

/* ==========================================================================
   5. CONTADOR ROMÁNTICO EN TIEMPO REAL
   ========================================================================== */
function initCounter() {
  const elDays = document.getElementById("count-days");
  const elHours = document.getElementById("count-hours");
  const elMinutes = document.getElementById("count-minutes");
  const elSeconds = document.getElementById("count-seconds");
  const counterGrid = document.getElementById("counter-grid");
  const futureMsg = document.getElementById("counter-future-msg");

  const startDate = new Date(START_DATE).getTime();

  function update() {
    const now = new Date().getTime();
    const diff = now - startDate;

    if (diff < 0) {
      if (counterGrid) counterGrid.style.display = "none";
      if (futureMsg) futureMsg.style.display = "block";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    if (elDays) elDays.textContent = String(days).padStart(2, "0");
    if (elHours) elHours.textContent = String(hours).padStart(2, "0");
    if (elMinutes) elMinutes.textContent = String(minutes).padStart(2, "0");
    if (elSeconds) elSeconds.textContent = String(seconds).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   6. CARRUSEL DE FRASES ESPECIALES
   ========================================================================== */
function initPhrasesCarousel() {
  const slides = document.querySelectorAll(".phrase-slide");
  const dotsContainer = document.getElementById("phrases-dots");
  if (!slides.length || !dotsContainer) return;

  let currentIndex = 0;

  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".dot");

  function goToSlide(index) {
    slides[currentIndex].classList.remove("active");
    dots[currentIndex].classList.remove("active");

    currentIndex = index;

    slides[currentIndex].classList.add("active");
    dots[currentIndex].classList.add("active");
  }

  function nextSlide() {
    const next = (currentIndex + 1) % slides.length;
    goToSlide(next);
  }

  setInterval(nextSlide, 5000);
}

/* ==========================================================================
   7. EFECTOS DE SCROLL Y PARALLAX
   ========================================================================== */
function initScrollEffects() {
  const progressBar = document.getElementById("progress-bar");
  const backToTop = document.getElementById("btn-back-to-top");
  const btnReplay = document.getElementById("btn-replay");

  window.addEventListener("scroll", () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;

    if (progressBar) progressBar.style.width = scrolled + "%";

    if (backToTop) {
      if (winScroll > 500) {
        backToTop.classList.add("visible");
      } else {
        backToTop.classList.remove("visible");
      }
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (btnReplay) {
    btnReplay.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const observerOptions = { threshold: 0.15 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0) translateZ(0)";
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reason-card, .presentation-container, .final-container").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px) translateZ(-30px)";
    el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
    observer.observe(el);
  });
}

/* ==========================================================================
   8. REPRODUCTOR DE MÚSICA ÚNICO Y FLUIDO
   ========================================================================== */
let isAudioPlaying = false;

function initAudioPlayer() {
  const btnMusicToggle = document.getElementById("btn-music-toggle");
  if (!btnMusicToggle) return;

  btnMusicToggle.addEventListener("click", () => {
    if (isAudioPlaying) {
      pauseAudio();
    } else {
      playRomanticAudio();
    }
  });
}

function playRomanticAudio() {
  const bgMusic = document.getElementById("bg-music");
  const musicPlayer = document.getElementById("music-player");
  const btnIcon = document.getElementById("music-btn-icon");

  if (!bgMusic) return;

  if (bgMusic.paused) {
    bgMusic.volume = 0.6;
    bgMusic.play().then(() => {
      isAudioPlaying = true;
      if (musicPlayer) musicPlayer.classList.add("playing");
      if (btnIcon) btnIcon.textContent = "PAUSA";
    }).catch(err => {
      console.log("Audio esperando interacción del usuario:", err);
    });
  }
}

function pauseAudio() {
  const bgMusic = document.getElementById("bg-music");
  const musicPlayer = document.getElementById("music-player");
  const btnIcon = document.getElementById("music-btn-icon");

  if (bgMusic && !bgMusic.paused) {
    bgMusic.pause();
  }

  isAudioPlaying = false;
  if (musicPlayer) musicPlayer.classList.remove("playing");
  if (btnIcon) btnIcon.textContent = "PLAY";
}
