const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const window_height = window.innerHeight;
const window_width = window.innerWidth;

canvas.height = window_height;
canvas.width = window_width;
canvas.style.background = "#ff8";

// Contador de objetos eliminados
let score = 0;

// Mostrar contador en pantalla
function drawScore() {
  ctx.font = "20px Arial";
  ctx.fillStyle = "#000";
  ctx.textAlign = "right";
  ctx.fillText(`Eliminados: ${score}`, window_width - 20, 30);
}

// Clase Star: figura con forma de estrella
class Star {
  constructor(x, y, size, color, speed) {
    this.x = x;
    this.y = y;
    this.size = size;
    this.color = color;
    this.speed = speed;
  }

  // Dibuja una estrella rellena
  draw(context) {
    const spikes = 5; // número de puntas
    const outerRadius = this.size;
    const innerRadius = this.size / 2;
    let rot = Math.PI / 2 * 3;
    let x = this.x;
    let y = this.y;
    const step = Math.PI / spikes;

    context.beginPath();
    context.moveTo(this.x, this.y - outerRadius);

    for (let i = 0; i < spikes; i++) {
      x = this.x + Math.cos(rot) * outerRadius;
      y = this.y + Math.sin(rot) * outerRadius;
      context.lineTo(x, y);
      rot += step;

      x = this.x + Math.cos(rot) * innerRadius;
      y = this.y + Math.sin(rot) * innerRadius;
      context.lineTo(x, y);
      rot += step;
    }

    context.lineTo(this.x, this.y - outerRadius);
    context.closePath();
    context.fillStyle = this.color;
    context.fill();
    context.strokeStyle = "#333";
    context.stroke();
  }

  // Movimiento de caída libre
  update() {
    this.y += this.speed;

    // Reaparece arriba si llega al fondo
    if (this.y - this.size > window_height) {
      this.y = -this.size;
      this.x = Math.random() * window_width;
      this.speed = Math.random() * 3 + 1;
      this.color = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    }
  }

  // Detección de clic dentro de la estrella (área aproximada circular)
  isClicked(mx, my) {
    const dx = mx - this.x;
    const dy = my - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    return distance < this.size;
  }
}

// Arreglo de estrellas
let stars = [];

// Genera estrellas aleatorias
function generateStars(n) {
  for (let i = 0; i < n; i++) {
    const size = Math.random() * 20 + 15;
    const x = Math.random() * (window_width - size * 2) + size;
    const y = Math.random() * -window_height;
    const color = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    const speed = Math.random() * 3 + 1;
    stars.push(new Star(x, y, size, color, speed));
  }
}

// Detectar clic en el canvas
canvas.addEventListener("click", (event) => {
  const rect = canvas.getBoundingClientRect();
  const mouseX = event.clientX - rect.left;
  const mouseY = event.clientY - rect.top;

  for (let i = 0; i < stars.length; i++) {
    if (stars[i].isClicked(mouseX, mouseY)) {
      stars.splice(i, 1); // elimina la estrella
      score++; // aumenta el contador
      generateStars(1); // crea una nueva para mantener la cantidad
      break;
    }
  }
});

// Animación principal
function animate() {
  ctx.clearRect(0, 0, window_width, window_height);

  stars.forEach(star => {
    star.update();
    star.draw(ctx);
  });

  drawScore();

  requestAnimationFrame(animate);
}

// Inicializar
generateStars(20);
animate();