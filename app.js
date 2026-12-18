(() => {
  "use strict";

  const C = Object.assign({
    titulo: "",
    lineas: [],
    musica: "",
    musicaDesde: 0,
    volumen: 0.85,
    mostrarMensajeEn: 14.5,
    inicioLoop: 16,
    velocidadTecleo: 90,
    pausaEntreLineas: 2200,
    efectoTexto: "tecleo",
  }, window.REGALO || {});

  const $ = (id) => document.getElementById(id);
  const video = $("ramo");
  const audio = $("musica");
  const abrir = $("abrir");
  const portada = $("portada");
  const escena = $("escena");
  const lineas = $("lineas");
  const textoCompleto = $("textoCompleto");
  const sonido = $("sonido");

  if (C.titulo) document.title = C.titulo;
  textoCompleto.textContent = C.lineas.filter(Boolean).join(" ").replace(/^\/\/\s*/, "");

  // ---------- Carga ----------
  let listo = false;
  const habilitar = () => {
    if (listo) return;
    listo = true;
    abrir.disabled = false;
    abrir.textContent = "abrir";
  };
  if (video.readyState >= 3) habilitar();
  video.addEventListener("canplaythrough", habilitar, { once: true });
  setTimeout(habilitar, 10000); // por si la red es lenta: dejamos abrir igual
  video.addEventListener("error", () => {
    abrir.disabled = true;
    abrir.textContent = "no se pudo cargar el video";
  });

  // ---------- Música ----------
  let musicaDisponible = Boolean(C.musica);
  if (musicaDisponible) {
    audio.src = C.musica;
    audio.addEventListener("error", () => {
      musicaDisponible = false;
      sonido.hidden = true;
    });
  }

  let fadeTimer = null;
  function fade(desde, hasta, ms) {
    clearInterval(fadeTimer);
    const pasos = Math.max(1, Math.round(ms / 50));
    let i = 0;
    fadeTimer = setInterval(() => {
      i++;
      try { audio.volume = desde + (hasta - desde) * (i / pasos); } catch (_) { /* iOS: volumen fijo */ }
      if (i >= pasos) clearInterval(fadeTimer);
    }, 50);
  }

  function etiquetaSonido() {
    sonido.textContent = audio.muted ? "♪ off" : "♪ on";
  }

  function iniciarMusica() {
    if (!musicaDisponible) return;
    try { audio.currentTime = C.musicaDesde || 0; } catch (_) { /* aún sin metadatos */ }
    try { audio.volume = 0; } catch (_) { /* iOS */ }
    const p = audio.play();
    if (p && p.then) {
      p.then(() => {
        sonido.hidden = false;
        etiquetaSonido();
        fade(0, C.volumen, 2500);
      }).catch(() => { sonido.hidden = true; });
    }
  }

  sonido.addEventListener("click", () => {
    audio.muted = !audio.muted;
    etiquetaSonido();
  });

  // ---------- Frase escrita ----------
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));

  async function escribir() {
    // Modo "fundido": cada línea aparece suave, sin teclear
    if (C.efectoTexto === "fundido") {
      for (const linea of C.lineas) {
        const el = document.createElement("div");
        el.className = "linea fundido" + (linea.trim().startsWith("//") ? " comentario" : "");
        el.textContent = linea;
        lineas.append(el);
        await espera(linea ? C.pausaEntreLineas : 300);
      }
      return;
    }

    // Modo "tecleo": letra por letra con cursor parpadeando
    const cursor = document.createElement("span");
    cursor.className = "cursor";
    for (const linea of C.lineas) {
      const el = document.createElement("div");
      el.className = "linea" + (linea.trim().startsWith("//") ? " comentario" : "");
      const nodo = document.createTextNode("");
      el.append(nodo, cursor);
      lineas.append(el);
      for (const letra of linea) {
        nodo.data += letra;
        let pausa = C.velocidadTecleo * (0.7 + Math.random() * 0.7);
        if (",.;:".includes(letra)) pausa += 260;
        await espera(pausa);
      }
      await espera(linea ? 520 : 200);
    }
  }

  // ---------- Reproducción: intro una vez, loop para siempre ----------
  let mensajeIniciado = false;

  function vigilar() {
    const dur = video.duration || 27;
    const t = video.currentTime;
    if (!mensajeIniciado && t >= C.mostrarMensajeEn) {
      mensajeIniciado = true;
      escribir();
    }
    // al llegar al último cuadro, saltamos al inicio del loop (el cuadro 210 continúa al 539)
    if (t >= dur - 0.02) video.currentTime = C.inicioLoop;
    requestAnimationFrame(vigilar);
  }

  video.addEventListener("ended", () => {
    video.currentTime = C.inicioLoop;
    video.play();
  });

  abrir.addEventListener("click", async () => {
    abrir.disabled = true;
    portada.classList.add("oculta");
    escena.classList.add("visible");
    video.currentTime = 0;
    try { await video.play(); } catch (_) { /* el navegador pidió otro toque */ }
    iniciarMusica();
    requestAnimationFrame(vigilar);
  });
})();
