// ============================================================
//  CONFIGURACIÓN DEL REGALO  (esto es lo único que tienes que tocar)
// ============================================================
window.REGALO = {
  // Título de la pestaña del navegador
  titulo: "Un regalo especial.",

  // La frase. Máximo 4 líneas y ~30 letras por línea para que quepa en el celular.
  // "//" al inicio = línea tenue, como comentario de código. "" = línea vacía.
  // >>> ESTA FRASE ES DE EJEMPLO: cámbiala por la tuya <<<
  lineas: [
    "Para ti un ramo de flores,",
    "Cuando tu día sea sombrío,",
    "pasea por el jardín más cercano  ",
    "y déjate iluminar por la belleza de una flor",
  ],

  // Música (el archivo va en la carpeta audio/ con este nombre exacto)
  musica: "audio/caribbean-blue.mp3",
  musicaDesde: 0,    // segundo de la canción donde empieza
  volumen: 0.85,     // de 0 a 1

  // El video dura 27 s: 16 s de intro (una sola vez) + 11 s de loop.
  // inicioLoop tiene que valer lo mismo que INTRO_SECONDS del script de Python.
  inicioLoop: 16,
  mostrarMensajeEn: 14.5,  // segundo del video donde empieza la frase

  efectoTexto: "tecleo",   // "tecleo" (letra por letra con cursor) o "fundido"
  velocidadTecleo: 90,     // milisegundos por letra (modo tecleo)
  pausaEntreLineas: 2200,  // milisegundos entre líneas (modo fundido)
};
