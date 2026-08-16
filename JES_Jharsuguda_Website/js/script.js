
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Mobile navigation
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-wrap");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Mobile dropdowns
  document.querySelectorAll(".nav-dropdown > button").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (window.innerWidth <= 760) {
        e.preventDefault();
        btn.parentElement.classList.toggle("open");
      }
    });
  });

  // Mark current page
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-inner > a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === current) link.classList.add("active");
  });

  // Hero slider
  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelector(".slider-dots");
  let slideIndex = 0;
  let timer;

  function showSlide(index) {
    if (!slides.length) return;
    slideIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === slideIndex));
    if (dots) {
      dots.querySelectorAll("button").forEach((dot, i) => dot.classList.toggle("active", i === slideIndex));
    }
  }
  if (slides.length) {
    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
      dot.addEventListener("click", () => { showSlide(i); restart(); });
      dots.appendChild(dot);
    });
    document.querySelector(".slider-btn.next")?.addEventListener("click", () => { showSlide(slideIndex + 1); restart(); });
    document.querySelector(".slider-btn.prev")?.addEventListener("click", () => { showSlide(slideIndex - 1); restart(); });
    showSlide(0);
    function restart() { clearInterval(timer); timer = setInterval(() => showSlide(slideIndex + 1), 5000); }
    restart();
  }

  // Demo forms: front-end only
  document.querySelectorAll(".demo-form").forEach(form => {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const msg = form.querySelector(".form-message");
      if (msg) msg.textContent = "Thank you! Your response has been captured in this demo.";
      form.reset();
    });
  });

  // Back to top
  const backTop = document.querySelector(".back-top");
  window.addEventListener("scroll", () => {
    if (backTop) backTop.classList.toggle("show", window.scrollY > 450);
  });
  backTop?.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
});
