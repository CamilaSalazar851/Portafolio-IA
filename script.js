const canvas = document.getElementById('fondo-red');
const contexto = canvas.getContext('2d');
let ancho = window.innerWidth;
let alto = window.innerHeight;
canvas.width = ancho;
canvas.height = alto;

const colorPunto = 'rgba(92, 200, 255, 0.6)';
const colorLinea = 'rgba(47, 111, 237, 0.15)';
const distanciaMaxima = 140;
const cantidadPuntos = Math.floor((ancho * alto) / 18000);

let puntos = [];

function crearPuntos() {
  puntos = [];
  for (let i = 0; i < cantidadPuntos; i++) {
    puntos.push({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    });
  }
}

function actualizarPuntos() {
  puntos.forEach(function (punto) {
    punto.x += punto.vx;
    punto.y += punto.vy;

    if (punto.x < 0 || punto.x > ancho) {
      punto.vx *= -1;
    }
    if (punto.y < 0 || punto.y > alto) {
      punto.vy *= -1;
    }
  });
}

function dibujarRed() {
  contexto.clearRect(0, 0, ancho, alto);

  for (let i = 0; i < puntos.length; i++) {
    for (let j = i + 1; j < puntos.length; j++) {
      const dx = puntos[i].x - puntos[j].x;
      const dy = puntos[i].y - puntos[j].y;
      const distancia = Math.sqrt(dx * dx + dy * dy);

      if (distancia < distanciaMaxima) {
        contexto.strokeStyle = colorLinea;
        contexto.lineWidth = 1;
        contexto.beginPath();
        contexto.moveTo(puntos[i].x, puntos[i].y);
        contexto.lineTo(puntos[j].x, puntos[j].y);
        contexto.stroke();
      }
    }
  }

  puntos.forEach(function (punto) {
    contexto.fillStyle = colorPunto;
    contexto.beginPath();
    contexto.arc(punto.x, punto.y, 2, 0, Math.PI * 2);
    contexto.fill();
  });
}

function animarRed() {
  actualizarPuntos();
  dibujarRed();
  requestAnimationFrame(animarRed);
}

crearPuntos();
animarRed();

window.addEventListener('resize', function () {
  ancho = window.innerWidth;
  alto = window.innerHeight;
  canvas.width = ancho;
  canvas.height = alto;
  crearPuntos();
});

const tabs = document.querySelectorAll('.tab');
const pantallas = document.querySelectorAll('.pantalla');
const botonesNavegacion = document.querySelectorAll('[data-target]');

function mostrarSeccion(id) {
  pantallas.forEach(function (pantalla) {
    pantalla.classList.toggle('activa', pantalla.id === id);
  });
  tabs.forEach(function (tab) {
    tab.classList.toggle('active', tab.dataset.target === id);
  });
}

botonesNavegacion.forEach(function (boton) {
  boton.addEventListener('click', function () {
    mostrarSeccion(boton.dataset.target);
  });
});

const frases = [
  'Desarrolladora web en formación',
  'Construyendo con HTML, CSS y JavaScript',
  'Aprendiendo Firebase y Web Components'
];

let indiceFrase = 0;
let indiceCaracter = 0;
let borrando = false;
const elementoTexto = document.getElementById('texto-rotativo');

function escribir() {
  const fraseActual = frases[indiceFrase];

  if (!borrando) {
    indiceCaracter++;
    elementoTexto.textContent = fraseActual.slice(0, indiceCaracter);
    if (indiceCaracter === fraseActual.length) {
      borrando = true;
      setTimeout(escribir, 1800);
      return;
    }
  } else {
    indiceCaracter--;
    elementoTexto.textContent = fraseActual.slice(0, indiceCaracter);
    if (indiceCaracter === 0) {
      borrando = false;
      indiceFrase = (indiceFrase + 1) % frases.length;
    }
  }

  setTimeout(escribir, borrando ? 30 : 60);
}

escribir();

const elementoReloj = document.getElementById('reloj-status');

function actualizarReloj() {
  const ahora = new Date();
  const horas = String(ahora.getHours()).padStart(2, '0');
  const minutos = String(ahora.getMinutes()).padStart(2, '0');
  elementoReloj.textContent = horas + ':' + minutos;
}

actualizarReloj();
setInterval(actualizarReloj, 1000 * 30);
