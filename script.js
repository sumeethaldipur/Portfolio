// Year
document.getElementById("year").textContent = new Date().getFullYear();

// Theme toggle (persisted)
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = themeToggle.querySelector(".theme-icon");
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", "light");
  themeIcon.textContent = "☀️";
}
themeToggle.addEventListener("click", () => {
  const isLight =
    document.documentElement.getAttribute("data-theme") === "light";
  if (isLight) {
    document.documentElement.removeAttribute("data-theme");
    themeIcon.textContent = "🌙";
    localStorage.setItem("theme", "dark");
  } else {
    document.documentElement.setAttribute("data-theme", "light");
    themeIcon.textContent = "☀️";
    localStorage.setItem("theme", "light");
  }
});

// Reveal on scroll
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

// Animated stat counters
const stats = document.querySelectorAll(".stat-num");
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const duration = 1600;
      const start = performance.now();
      const animate = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const val = target * eased;
        const display =
          target % 1 === 0 ? Math.round(val) : val.toFixed(1);
        el.textContent = display + suffix;
        if (t < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      statsObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
stats.forEach((el) => statsObserver.observe(el));

// Cursor follow dot (desktop only)
const dot = document.querySelector(".cursor-dot");
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  let mx = 0, my = 0, dx = 0, dy = 0;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  });
  const loop = () => {
    dx += (mx - dx) * 0.18;
    dy += (my - dy) * 0.18;
    dot.style.left = dx + "px";
    dot.style.top = dy + "px";
    requestAnimationFrame(loop);
  };
  loop();

  // Grow on interactive hover
  document
    .querySelectorAll("a, button, .chip, .skill-tags span, .proj-card, .tl-card")
    .forEach((el) => {
      el.addEventListener("mouseenter", () => {
        dot.style.width = "44px";
        dot.style.height = "44px";
        dot.style.opacity = "0.35";
      });
      el.addEventListener("mouseleave", () => {
        dot.style.width = "18px";
        dot.style.height = "18px";
        dot.style.opacity = "0.7";
      });
    });
}

// Tilt effect on project cards
document.querySelectorAll(".tilt").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${(-y * 6).toFixed(
      2
    )}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Smooth nav highlight on scroll (subtle)
const navLinks = document.querySelectorAll(".nav-links a");
const sections = [...navLinks].map((a) =>
  document.querySelector(a.getAttribute("href"))
);
window.addEventListener("scroll", () => {
  const y = window.scrollY + 140;
  let activeIdx = -1;
  sections.forEach((sec, i) => {
    if (sec && sec.offsetTop <= y) activeIdx = i;
  });
  navLinks.forEach((l, i) => {
    l.style.color = i === activeIdx ? "var(--text)" : "";
  });
});
