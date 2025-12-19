const starCanvas = document.createElement("canvas");
const starCtx = starCanvas.getContext("2d");
const starfieldContainer = document.getElementById("starfield");
starCanvas.width = window.innerWidth;
starCanvas.height = window.innerHeight;
starfieldContainer.appendChild(starCanvas);

const stars = Array.from({ length: 180 }, () => ({
  x: Math.random() * starCanvas.width,
  y: Math.random() * starCanvas.height,
  z: Math.random() * 2 + 0.5,
  r: Math.random() * 1.5 + 0.2,
}));

function renderStars() {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  starCtx.save();
  starCtx.fillStyle = "rgba(255,255,255,0.8)";
  stars.forEach((star) => {
    const offsetX = (mousePos.x - starCanvas.width / 2) * 0.0006 * star.z;
    const offsetY = (mousePos.y - starCanvas.height / 2) * 0.0006 * star.z;
    const x = star.x + offsetX * 200;
    const y = star.y + offsetY * 200;

    starCtx.beginPath();
    starCtx.arc(x, y, star.r, 0, Math.PI * 2);
    starCtx.fill();
  });
  starCtx.restore();
  requestAnimationFrame(renderStars);
}

const mousePos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
window.addEventListener("mousemove", (e) => {
  mousePos.x = e.clientX;
  mousePos.y = e.clientY;
  document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
  document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
});

window.addEventListener("resize", () => {
  starCanvas.width = window.innerWidth;
  starCanvas.height = window.innerHeight;
});

renderStars();

const tiltElements = document.querySelectorAll(".tilt");
tiltElements.forEach((el) => {
  const strength = 12;
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x - rect.width / 2) / rect.width) * strength;
    const rotateX = ((y - rect.height / 2) / rect.height) * -strength;
    el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "rotateX(0deg) rotateY(0deg) translateZ(0px)";
  });
});

document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll(".panel, .card, .pillar, .glass-card, .bio-card").forEach((el) => {
  el.style.opacity = 0;
  el.style.transform = "translateY(30px)";
  observer.observe(el);
});

const style = document.createElement("style");
style.innerHTML = `
  .in-view {
    opacity: 1 !important;
    transform: translateY(0) !important;
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
`;
document.head.appendChild(style);
