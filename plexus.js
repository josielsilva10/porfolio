/**
 * Efeito Plexus - Fundo interativo com partículas conectadas
 */

const canvas = document.getElementById("plexus-canvas");
const ctx = canvas.getContext("2d");

let width, height;
let particles = [];
const mouse = { x: null, y: null };

/**
 * Redimensiona o canvas para preencher a janela
 */
function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

/**
 * Rastreia a posição do mouse
 */
window.addEventListener("mousemove", (e) => {
  mouse.x = e.x;
  mouse.y = e.y;
});

/**
 * Classe Particle - Representa uma partícula no plexus
 */
class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.5;
    this.vy = (Math.random() - 0.5) * 0.5;
  }

  /**
   * Move a partícula e trata colisões com as bordas
   */
  move() {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;
  }

  /**
   * Desenha a partícula no canvas
   */
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#7B3FE4"; // Roxo principal
    ctx.fill();
  }
}

/**
 * Conecta partículas próximas e interage com o mouse
 */
function connect() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i; j < particles.length; j++) {
      let dx = particles[i].x - particles[j].x;
      let dy = particles[i].y - particles[j].y;
      let dist = dx * dx + dy * dy;

      if (dist < 10000) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(123, 63, 228, 0.2)"; // Roxo com transparência
        ctx.lineWidth = 1;
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.stroke();
      }
    }

    // Interação com o mouse
    if (mouse.x && mouse.y) {
      let dx = particles[i].x - mouse.x;
      let dy = particles[i].y - mouse.y;
      let dist = dx * dx + dy * dy;

      if (dist < 15000) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(123, 63, 228, 0.5)"; // Roxo mais opaco
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  }
}

/**
 * Inicializa as partículas
 */
function init() {
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }
}

/**
 * Loop de animação principal
 */
function animate() {
  ctx.clearRect(0, 0, width, height);

  particles.forEach(p => {
    p.move();
    p.draw();
  });

  connect();
  requestAnimationFrame(animate);
}

// Inicia o efeito plexus
init();
animate();
