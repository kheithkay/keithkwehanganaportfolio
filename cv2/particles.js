const canvas = document.getElementById('bg');
const ctx = canvas.getContext('2d');

let width, height, particles;

function initParticles() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;

  particles = Array.from({ length: 80 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 0.6,
    dy: (Math.random() - 0.5) * 0.6
  }));
}

function animateParticles() {
  ctx.clearRect(0, 0, width, height);

  for (let p of particles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(30, 64, 175, 0.3)";
    ctx.fill();

    p.x += p.dx;
    p.y += p.dy;

    // Bounce on edges
    if (p.x < 0 || p.x > width) p.dx *= -1;
    if (p.y < 0 || p.y > height) p.dy *= -1;
  }

  requestAnimationFrame(animateParticles);
}

// Resize canvas on window change
window.addEventListener('resize', () => {
  initParticles();
});

initParticles();
animateParticles();
