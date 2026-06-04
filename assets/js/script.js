// Elementos principales del DOM.
const botonesJugada = document.querySelectorAll(".boton-jugada");
const botonReset = document.querySelector(".boton-reset");
const inputNombreJugador = document.querySelector("#nombre-jugador");
const textoJugadaJugador = document.querySelector("#jugada-jugador");
const textoJugadaComputadora = document.querySelector("#jugada-computadora");
const textoResultado = document.querySelector("#resultado");
const textoPuntajeJugador = document.querySelector("#puntaje-jugador");
const textoPuntajeComputadora = document.querySelector("#puntaje-computadora");

// Opciones disponibles para el juego.
const opciones = ["piedra", "papel", "tijeras"];

let puntajeJugador = 0;
let puntajeComputadora = 0;

/*
  Responsabilidad:
  Obtener una jugada para la computadora.
*/
function obtenerJugadaComputadora() {
  const indiceAleatorio = Math.floor(Math.random() * opciones.length);

  return opciones[indiceAleatorio];
}

/*
  Responsabilidad:
  Recibir la jugada del jugador y la jugada de la computadora.
*/
function determinarGanador(jugadaJugador, jugadaComputadora) {
  if (jugadaJugador === jugadaComputadora) {
    return "Empate";
  }

  const ganaJugador =
    (jugadaJugador === "piedra" && jugadaComputadora === "tijeras") ||
    (jugadaJugador === "papel" && jugadaComputadora === "piedra") ||
    (jugadaJugador === "tijeras" && jugadaComputadora === "papel");

  if (ganaJugador) {
    puntajeJugador++;

    return "Ganaste";
  }

  puntajeComputadora++;

  return "Perdiste";
}

/*
  Responsabilidad:
  Actualizar los textos visibles en la pagina.
*/
function actualizarPantalla(jugadaJugador, jugadaComputadora, resultado) {
  textoJugadaJugador.textContent = jugadaJugador;
  textoJugadaComputadora.textContent = jugadaComputadora;
  textoResultado.textContent = resultado;
  textoPuntajeJugador.textContent = puntajeJugador;
  textoPuntajeComputadora.textContent = puntajeComputadora;
}

function reiniciarJuego() {
  puntajeJugador = 0;
  puntajeComputadora = 0;

  textoJugadaJugador.textContent = "Pendiente";
  textoJugadaComputadora.textContent = "Pendiente";
  textoResultado.textContent = "Elige tu movimiento para comenzar.";
  textoPuntajeJugador.textContent = puntajeJugador;
  textoPuntajeComputadora.textContent = puntajeComputadora;
}

/*
  Responsabilidad:
  Coordinar una partida completa.
*/
function jugar(jugadaJugador) {
  const jugadaComputadora = obtenerJugadaComputadora();
  const resultado = determinarGanador(jugadaJugador, jugadaComputadora);

  actualizarPantalla(jugadaJugador, jugadaComputadora, resultado);
}

// Punto de partida: escuchar clicks en los botones del juego.
botonesJugada.forEach((boton) => {
  boton.addEventListener("click", () => {
    const jugadaJugador = boton.dataset.jugada;

    jugar(jugadaJugador);
  });
});

botonReset.addEventListener("click", reiniciarJuego);
