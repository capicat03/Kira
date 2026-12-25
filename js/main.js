"use strict";

const QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const TACTIL = matchMedia("(hover: none)").matches;
const SERVIDOR_CHAT = "https://kira-chat.danny-mg302.workers.dev/chat";
const SERVIDOR_FUNDADORES = "https://kira-discord.capicat03.workers.dev";
window.SERVIDOR = SERVIDOR_CHAT;

/* ===================== 🌙 carga ===================== */
const Carga = {
  set(p, txt) {
    $("#cargaProg").style.strokeDashoffset = 377 * (1 - Math.min(1, p));
    $("#cargaTxt").textContent = `${txt || "Despertando a Kira…"} ${Math.round(Math.min(1, p) * 100)} %`;
  },
  hecho: false,
  terminar() {
    if (this.hecho) return;
    this.hecho = true;
    this.set(1, "¡Lista!");
    setTimeout(() => {
      $("#carga").classList.add("fuera");
      document.body.classList.remove("cargando");
      document.body.classList.add("listo");
      window.dispatchEvent(new Event("kira:lista"));
    }, 350);
  },
};
window.Carga = Carga;                         // expone al módulo 3D (kira3d.js es type="module")
setTimeout(() => Carga.terminar(), 15000);   // por si la red va lentísima: la web se muestra igual

/* ===================== ✨ cielo de estrellas ===================== */
(() => {
  const cv = $("#estrellas"), cx = cv.getContext("2d");
  let W, H, est = [], fugaces = [], mx = 0, my = 0, colorA = "255,111,181";
  let pausado = false;
  let estrellasActivas = !QUIETO;
  let ultimoFrame = 0;
  const tam = () => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * d; H = cv.height = innerHeight * d;
    est = Array.from({ length: Math.round(innerWidth * innerHeight / 5200) }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: azar(.4, 1.6) * d, f: azar(0, 6.28), v: azar(.5, 2), z: azar(.2, 1) }));
  };
  addEventListener("resize", tam); tam();

  // Pausar animación cuando la pestaña está oculta (optimización + batería)
  document.addEventListener("visibilitychange", () => {
    pausado = document.hidden;
    if (!pausado && !QUIETO && !estrellasActivas) {
      estrellasActivas = true;
      requestAnimationFrame(dibujar);
    }
  });

  addEventListener("mousemove", (e) => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; });
  window.addEventListener("kira:color", (e) => (colorA = e.detail));
  const dibujar = (t) => {
    cx.clearRect(0, 0, W, H);
    const sy = scrollY * .15;
    for (const s of est) {
      const a = .35 + .65 * Math.abs(Math.sin(t / 1000 * s.v + s.f));
      const x = (s.x + mx * 40 * s.z) % W, y = ((s.y - sy * s.z) % H + H) % H + my * 30 * s.z;
      cx.globalAlpha = a; cx.fillStyle = s.z > .8 ? `rgb(${colorA})` : "#fff";
      cx.beginPath(); cx.arc(x, y, s.r, 0, 6.28); cx.fill();
    }
    if (Math.random() < .006) fugaces.push({ x: azar(0, W), y: azar(0, H * .4), vx: azar(6, 12), vy: azar(2, 5), vida: 1 });
    fugaces = fugaces.filter((f) => f.vida > 0);
    for (const f of fugaces) {
      const g = cx.createLinearGradient(f.x, f.y, f.x - f.vx * 12, f.y - f.vy * 12);
      g.addColorStop(0, `rgba(255,255,255,${f.vida})`); g.addColorStop(1, "rgba(255,255,255,0)");
      cx.globalAlpha = 1; cx.strokeStyle = g; cx.lineWidth = 2;
      cx.beginPath(); cx.moveTo(f.x, f.y); cx.lineTo(f.x - f.vx * 12, f.y - f.vy * 12); cx.stroke();
      f.x += f.vx; f.y += f.vy; f.vida -= .02;
    }
    if (!QUIETO && !pausado) {
      if (t - ultimoFrame >= 33) {   // ~30fps en lugar de 60fps
        ultimoFrame = t;
        requestAnimationFrame(dibujar);
      } else {
        requestAnimationFrame(dibujar);
      }
    } else { estrellasActivas = false; }
  };
  if (!QUIETO) requestAnimationFrame(dibujar);
})();

/* ===================== 🪄 estela del mouse ===================== */
if (!TACTIL && !QUIETO) {
  let ult = 0;
  let chispas = 0;
  addEventListener("mousemove", (e) => {
    const ahora = performance.now();
    if (ahora - ult < 45) return;
    if (chispas >= 12) return;
    ult = ahora;
    chispas++;
    const c = document.createElement("i");
    c.className = "chispa-cursor";
    c.style.left = e.clientX + "px"; c.style.top = e.clientY + "px";
    c.style.setProperty("--dx", azar(-18, 18) + "px"); c.style.setProperty("--dy", azar(6, 26) + "px");
    document.body.appendChild(c);
    setTimeout(() => { c.remove(); chispas--; }, 800);
  });
}

/* ===================== 🧭 barra, progreso y menú activo ===================== */
(() => {
  const barra = $("#barra"), prog = $("#progreso"), links = $$("#menu a");
  const secs = links.map((a) => $(a.getAttribute("href")));
  const al = () => {
    barra.classList.toggle("solida", scrollY > 30);
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (scrollY / Math.max(1, max) * 100) + "%";
    let act = -1;
    secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .4) act = i; });
    links.forEach((a, i) => a.classList.toggle("activa", i === act));
  };
  addEventListener("scroll", al, { passive: true }); al();
})();

/* ===================== 👀 revelar al hacer scroll ===================== */
(() => {
  const io = new IntersectionObserver((ents) => ents.forEach((e) => {
    if (!e.isIntersecting) return;
    const hermanos = $$(".rev", e.target.parentElement).filter((x) => !x.classList.contains("ok"));
    const i = Math.max(0, hermanos.indexOf(e.target));
    setTimeout(() => e.target.classList.add("ok"), Math.min(i, 6) * 90);
    io.unobserve(e.target);
    e.target.dispatchEvent(new Event("revelado"));
  }), { threshold: .15 });
  $$(".rev").forEach((el) => io.observe(el));
})();

/* ===================== ⌨ palabras que se escriben solas ===================== */
(() => {
  const el = $("#rota"), pal = ["tu escritorio", "tus juegos", "tu música", "tus noches", "tu Discord", "tu día"];
  let i = 0;
  const escribir = (txt, k = 0) => { el.textContent = txt.slice(0, k); if (k < txt.length) setTimeout(() => escribir(txt, k + 1), 70); else setTimeout(borrar, 2200); };
  const borrar = () => { const t = el.textContent; if (t.length) { el.textContent = t.slice(0, -1); setTimeout(borrar, 35); } else { i = (i + 1) % pal.length; setTimeout(() => escribir(pal[i]), 250); } };
  addEventListener("kira:lista", () => setTimeout(borrar, 3200), { once: true });
})();

/* ===================== 🔢 números que cuentan ===================== */
function contar(el, hasta, ms = 1400, suf = "") {
  const t0 = performance.now(), desde = +el.dataset.actual || 0;
  const paso = (t) => {
    const k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(desde + (hasta - desde) * e) + suf;
    if (k < 1) requestAnimationFrame(paso); else el.dataset.actual = hasta;
  };
  requestAnimationFrame(paso);
}
addEventListener("kira:lista", () => setTimeout(() => $$("[data-cuenta]").forEach((el) => contar(el, +el.dataset.cuenta, 1600, el.dataset.suf || "")), 900), { once: true });

/* ===================== 💧 botones: onda + magnetismo + confeti ===================== */
document.addEventListener("pointerdown", (e) => {
  const b = e.target.closest(".btn, .sug button, .flechas button");
  if (!b) return;
  const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
  const o = document.createElement("span");
  o.className = "onda-btn";
  Object.assign(o.style, { width: d + "px", height: d + "px", left: e.clientX - r.left - d / 2 + "px", top: e.clientY - r.top - d / 2 + "px" });
  if (getComputedStyle(b).position === "static") b.style.position = "relative";
  b.style.overflow = "hidden";
  b.appendChild(o);
  setTimeout(() => o.remove(), 700);
});
if (!TACTIL) $$(".btn").forEach((b) => {
  b.addEventListener("mousemove", (e) => {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`;
  });
  b.addEventListener("mouseleave", () => (b.style.transform = ""));
});
function confeti(x, y, n = 70) {
  if (QUIETO) return;
  const cols = ["#ff6fb5", "#8a5cf6", "#7fe3ff", "#ffd86b", "#5ef2a6", "#fff"];
  for (let i = 0; i < n; i++) {
    const c = document.createElement("i");
    c.className = "confeti";
    c.style.background = azarDe(cols);
    c.style.left = x + "px"; c.style.top = y + "px";
    document.body.appendChild(c);
    const ang = azar(-Math.PI, 0), vel = azar(260, 620);
    c.animate([
      { transform: "translate(0,0) rotate(0)", opacity: 1 },
      { transform: `translate(${Math.cos(ang) * vel}px, ${Math.sin(ang) * vel + 520}px) rotate(${azar(360, 1080)}deg)`, opacity: 0 },
    ], { duration: azar(1100, 1900), easing: "cubic-bezier(.15,.7,.4,1)" }).onfinish = () => c.remove();
  }
}
$$("[data-confeti]").forEach((a) => a.addEventListener("click", (e) => confeti(e.clientX, e.clientY)));
$("#marca").addEventListener("click", (e) => confeti(e.clientX, e.clientY, 40));
function toast(txt) { const t = $("#toast"); t.textContent = txt; t.classList.add("ver"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("ver"), 2600); }

/* ===================== 🃏 tarjetas con inclinación y foco ===================== */
if (!TACTIL) $$(".f").forEach((f) => {
  f.addEventListener("mousemove", (e) => {
    const r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    f.style.setProperty("--mx", x * 100 + "%"); f.style.setProperty("--my", y * 100 + "%");
    f.style.transform = `perspective(900px) rotateX(${(.5 - y) * 7}deg) rotateY(${(x - .5) * 9}deg) translateY(-4px)`;
  });
  f.addEventListener("mouseleave", () => (f.style.transform = ""));
});
(() => { const b = $("#bloques"); for (let i = 0; i < 32; i++) { const c = document.createElement("i"); c.style.setProperty("--i", i); b.appendChild(c); } })();

/* ===================== 📚 catálogo con TODAS las funciones ===================== */
(() => {
  const CATS = { charla: "💬 Charla", voz: "🗣 Voz", escritorio: "🧍 Escritorio", musica: "🎵 Música", juegos: "🎮 Juegos",
                 pc: "🛡 Tu PC", productividad: "✅ Productividad", creadores: "🔴 Creadores" };
  const FN = [
    ["charla", "💬", "Charla con memoria", "Se acuerda de ti, de tus gustos y de lo que le cuentas, de un día para otro."],
    ["charla", "🧠", "Mente propia", "Siente emociones y necesidades, tiene ánimo propio y decide sola."],
    ["charla", "💞", "Su vínculo contigo crece", "Mientras más tiempo pasan juntos, más confianza y cariño te tiene."],
    ["charla", "🎭", "Personalidades", "Dulce, tsundere, divertida, seria… o cámbiala con solo pedírselo."],
    ["charla", "📖", "Modo rol", "Interpreta personajes en historias contigo: elige un escenario, invéntalo o continúa una historia."],
    ["charla", "🫂", "Se preocupa por ti", "Te habla sin que se lo pidas: si llevas horas sin descansar, si es tarde o si te nota apagado."],
    ["charla", "☀", "Resumen de la mañana", "Al encender la PC: clima exacto, tareas, recordatorios y tu racha en una tarjeta animada."],
    ["charla", "🌙", "Buenas noches", "Una tarjeta nocturna con el resumen de tu día y una despedida."],
    ["charla", "🏷", "Te llama como quieras", "Dile tu apodo y así te llamará siempre."],
    ["charla", "✍", "Entiende tus faltas", "«abre discrod» o «gaurda esta cansion»: igual sabe lo que quieres."],
    ["charla", "🛡", "Charla segura", "Cuida los temas sensibles y nunca dice en voz alta tus datos privados."],
    ["voz", "⚡", "Voz 1 al instante", "Su voz propia: responde en el acto y funciona sin internet."],
    ["voz", "💜", "Voz 2 expresiva", "Más natural y con sentimiento: risas, «mmm» y suspiros. Se procesa en tu PC."],
    ["voz", "🌐", "Voz 3 con internet", "Clara y con 10 estilos para elegir."],
    ["voz", "👄", "Boca sincronizada", "Su boca se mueve con cada sílaba que dice."],
    ["voz", "🎶", "Habla como persona", "Pone entonación y emoción, no suena como un GPS."],
    ["voz", "👂", "Te escucha", "Di «Oye Kira…» y te entiende clarito con su Oído preciso. Lo que hablas sin nombrarla se queda en tu PC."],
    ["escritorio", "🧍", "Avatar 3D transparente", "Flota sobre tu escritorio con expresiones, pelo y ropa con física y mirada que te sigue."],
    ["escritorio", "👗", "Avatares y tus VRM", "Varios avatares incluidos y puedes traer los tuyos de VRoid Studio o VRoid Hub."],
    ["escritorio", "🚶", "Vida propia", "Camina por tu escritorio, se sienta, se estira y se queda dormida cuando te vas."],
    ["escritorio", "👆", "Reacciona al tocarla", "Cabeza, mejillas, cosquillas… reacciona distinto según dónde la toques."],
    ["escritorio", "✨", "Estela mágica", "Al arrastrarla deja estrellitas y al soltarla aterriza con un rebote."],
    ["escritorio", "👀", "Reacciona a lo que haces", "Si abres algo de miedo se tapa los ojos; si juegas, se emociona."],
    ["escritorio", "🎨", "Temas y fondos vivos", "Elige su color, el estilo de la interfaz y fondos animados."],
    ["escritorio", "🃏", "Tarjeta coleccionable", "Su tarjeta holográfica con tus medallas."],
    ["escritorio", "🏆", "25 logros", "Medallas por rachas, charlas, sesiones de enfoque, partidas y más."],
    ["escritorio", "🪽", "Efectos mágicos", "Alas, aura, halo y órbitas de corazones o estrellas.", "plus"],
    ["musica", "🎵", "Pone tu música", "«Pon…» en Spotify (sin Premium) o YouTube, y controla cualquier reproductor."],
    ["musica", "🎤", "Modo música", "La letra de lo que suena flota sincronizada sobre su cabeza (17 estilos) y ella la canta."],
    ["musica", "💃", "Baila al ritmo", "Escucha el audio de tu PC, saca el ritmo y baila con coreografías propias."],
    ["musica", "🎧", "Comenta tus canciones", "Como una amiga escuchando a tu lado, y recuerda tus gustos musicales."],
    ["musica", "🎚", "Modo DJ", "Pídele música «a lo humano»: «algo tranquilo para estudiar»."],
    ["juegos", "⛏", "Minecraft juntas", "Entra a tu mundo como una jugadora más: te sigue, pica, construye y pelea contigo."],
    ["juegos", "🎮", "Compañera de juegos", "Detecta tus juegos, te anima, se aparta y ahorra recursos para que todo vaya fluido."],
    ["juegos", "🎲", "Minijuegos", "Piedra, papel o tijera, trivia, adivinanzas, ahorcado, memoria y adivina el número."],
    ["juegos", "🍿", "Ver videos juntos", "Se sienta a tu lado y comenta YouTube, series, anime o streams."],
    ["juegos", "📸", "Modo foto", "Poses, fondos, marcos y filtros, con cuenta atrás y flash."],
    ["pc", "🚀", "Abre apps y webs", "Abre lo que le pidas y usa tu navegador como una persona."],
    ["pc", "🔊", "Volumen por app", "«Baja Spotify al 30», «silencia Discord», «baja tu voz»."],
    ["pc", "🤖", "Modo agente", "Hace tareas de varios pasos en tu PC, te muestra cada paso y puedes pararla."],
    ["pc", "🧩", "Órdenes libres", "Entiende lo que le pidas aunque no esté programado y lo hace paso a paso."],
    ["pc", "⏱", "Vigila y actúa", "«Cuando termine de actualizar Fortnite, apaga la PC»."],
    ["pc", "🔁", "Rutinas", "«Kira, modo estudio» y hace varias cosas seguidas."],
    ["pc", "🎓", "Aprende lo que le enseñas", "«Cuando abra Minecraft, pon música épica» y lo recuerda."],
    ["pc", "🖥", "Ve tu pantalla", "Si se lo pides, mira tu pantalla para ayudarte."],
    ["pc", "🌐", "Traductora flotante", "Selecciona un texto, pulsa Ctrl+Alt+T y aparece traducido junto al mouse."],
    ["pc", "🔐", "Permisos", "Como en el celular: tú decides qué puede hacer y siempre te pregunta antes."],
    ["pc", "💾", "Copias de seguridad", "Su memoria y tus ajustes se respaldan solos: nunca se pierden."],
    ["pc", "⌨", "Atajo global", "Llámala con un atajo de teclado desde cualquier programa."],
    ["productividad", "✅", "Tareas", "Apunta tareas por voz o escritas y te ayuda a sacarlas."],
    ["productividad", "⏰", "Recordatorios y alarmas", "Te avisa con su voz y una notificación bonita junto a ella."],
    ["productividad", "🎯", "Concentración total", "Bloquea distracciones y te acompaña en silencio, con descansos."],
    ["productividad", "⛅", "Clima exacto", "El clima de donde estás, sin cuentas ni claves."],
    ["creadores", "🔴", "Co-presentadora de directos", "Lee el chat de Twitch, YouTube y Kick y contesta en voz."],
    ["creadores", "🎙", "Comentarista en vivo", "Mira tu pantalla como si viera tu stream y reacciona."],
    ["creadores", "🎥", "Kira en OBS", "Sale en OBS con fondo transparente, sincronizada con la de tu escritorio."],
    ["creadores", "🎬", "Estudio de videos", "Graba videos verticales para TikTok, Reels y Shorts."],
    ["creadores", "💜", "Estado en Discord", "Tus amigos ven en tu perfil lo que hacen juntos."],
  ];
  const grid = $("#catalogo"), filtros = $("#filtrosFn"), buscar = $("#buscarFn");
  let cat = "todo";
  $("#totalFn").textContent = FN.length;
  const btn = (clave, nombre, n) => { const b = document.createElement("button"); b.dataset.c = clave; b.innerHTML = `${nombre}<small>${n}</small>`; filtros.appendChild(b); return b; };
  btn("todo", "✨ Todo", FN.length).classList.add("sel");
  Object.entries(CATS).forEach(([k, v]) => btn(k, v, FN.filter((f) => f[0] === k).length));
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const pintar = () => {
    const q = norm(buscar.value.trim());
    const lista = FN.filter((f) => (cat === "todo" || f[0] === cat) && (!q || norm(f[2] + " " + f[3]).includes(q)));
    grid.innerHTML = lista.length ? "" : '<div class="nada">No encontré esa función 🙈 Prueba con otra palabra.</div>';
    lista.forEach(([c, e, t, d, plus], i) => {
      const a = document.createElement("article");
      a.className = "fn";
      a.style.setProperty("--d", Math.min(i, 24) * 35 + "ms");
      a.innerHTML = `<span class="cat${plus ? " plus" : ""}">${plus ? "KIRA PLUS" : CATS[c].split(" ").slice(1).join(" ").toUpperCase()}</span><span class="e">${e}</span><h4>${t}</h4><p>${d}</p>`;
      grid.appendChild(a);
    });
    $("#contadorFn").textContent = `Mostrando ${lista.length} de ${FN.length} funciones`;
  };
  filtros.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    cat = b.dataset.c; $$("button", filtros).forEach((x) => x.classList.toggle("sel", x === b)); pintar();
  });
  // Debounce: no reconstruye el catálogo en cada tecla
  let tb;
  buscar.addEventListener("input", () => {
    clearTimeout(tb);
    tb = setTimeout(pintar, 250);
  });
  pintar();
})();

/* ===================== 🗣 voces: ondas animadas ===================== */
(() => {
  const tarjetas = $$(".voz");
  let sel = 0;
  tarjetas.forEach((t, i) => t.addEventListener("click", () => {
    sel = i; tarjetas.forEach((x) => x.classList.toggle("sel", x === t));
    window.Kira3D && Kira3D.decir(["¡Esta es mi voz de siempre! Rápida como un rayo ⚡", "Con esta voz puedo poner más sentimiento 💜", "Con internet tengo 10 estilos distintos 🌐"][i], "feliz");
  }));
  const dibujar = (t) => {
    tarjetas.forEach((tar, i) => {
      const cv = $("canvas", tar), d = Math.min(devicePixelRatio || 1, 2);
      if (cv.width !== cv.clientWidth * d) { cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; }
      const g = cv.getContext("2d"), w = cv.width, h = cv.height, c = getComputedStyle(tar).getPropertyValue("--c").trim();
      g.clearRect(0, 0, w, h);
      const fuerza = i === sel ? 1 : .35, barras = 38;
      for (let k = 0; k < barras; k++) {
        const ph = t / 1000 * (3 + i) + k * .45;
        const a = (Math.sin(ph) * .5 + .5) * (Math.sin(t / 1300 + k * .21 + i) * .5 + .5);
        const bh = Math.max(3 * d, a * h * .9 * fuerza + 3 * d), bw = w / barras * .55, x = k * w / barras + (w / barras - bw) / 2;
        g.fillStyle = c; g.globalAlpha = .45 + .55 * a;
        g.beginPath(); g.roundRect ? g.roundRect(x, (h - bh) / 2, bw, bh, bw / 2) : g.rect(x, (h - bh) / 2, bw, bh); g.fill();
      }
    });
    if (!QUIETO) requestAnimationFrame(dibujar);
  };
  requestAnimationFrame(dibujar);
})();

/* ===================== 🎠 carrusel de avatares (coverflow 3D) ===================== */
(() => {
  const AV = [["kira", "Kira", "GRATIS"], ["avatar_1", "Avatar 1", "GRATIS"], ["avatar_3", "Avatar 3", "SUPPORTER"], ["avatar_4", "Avatar 4", "PLUS"], ["avatar_2", "Avatar 2", "ULTRA"]];
  const pista = $("#pista3d"), n = AV.length;
  let idx = 0;
  const tarjetas = AV.map(([img, nom, plan], i) => {
    const d = document.createElement("div");
    d.className = "av";
    d.innerHTML = `<img src="img/${img}.webp" alt="${nom}" loading="lazy" draggable="false"><b>${nom}</b><small>${plan}</small>`;
    d.addEventListener("click", () => { ir(i); reloj(); });
    pista.appendChild(d);
    return d;
  });
  const ir = (i) => {
    idx = (i % n + n) % n;
    const sep = Math.min(170, pista.clientWidth * .3);
    tarjetas.forEach((t, k) => {
      let o = k - idx;
      if (o > n / 2) o -= n;
      if (o < -n / 2) o += n;
      const a = Math.abs(o);
      t.style.transform = `translateX(${o * sep}px) translateZ(${-a * 140}px) rotateY(${-o * 32}deg) scale(${1 - a * .06})`;
      t.style.opacity = a > 2 ? 0 : 1 - a * .28;
      t.style.zIndex = 10 - a;
      t.style.filter = a ? `brightness(${1 - a * .25})` : "none";
      t.classList.toggle("frente", a === 0);
    });
  };
  $("#antes").onclick = () => { ir(idx - 1); reloj(); };
  $("#despues").onclick = () => { ir(idx + 1); reloj(); };
  let auto;
  const reloj = () => { clearInterval(auto); auto = setInterval(() => ir(idx + 1), 3200); };
  let x0 = null;
  pista.parentElement.addEventListener("pointerdown", (e) => (x0 = e.clientX));
  addEventListener("pointerup", (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) { ir(idx + (e.clientX < x0 ? 1 : -1)); reloj(); } x0 = null; });
  addEventListener("resize", () => ir(idx));
  ir(0); reloj();
})();

/* ===================== 🎨 colores en vivo ===================== */
const hexRgb = (h) => { const n = parseInt(h.slice(1), 16); return `${n >> 16 & 255},${n >> 8 & 255},${n & 255}`; };
$$("#colores button").forEach((b) => b.addEventListener("click", (e) => {
  const [c1, c2] = b.dataset.c.split(",");
  const r = document.documentElement.style;
  r.setProperty("--a1", c1); r.setProperty("--a2", c2);
  r.setProperty("--a1rgb", hexRgb(c1)); r.setProperty("--a2rgb", hexRgb(c2));
  $$("#colores button").forEach((x) => x.classList.toggle("sel", x === b));
  window.dispatchEvent(new CustomEvent("kira:color", { detail: hexRgb(c1) }));
  confeti(e.clientX, e.clientY, 30);
  window.Kira3D && Kira3D.color(c1, c2);
}));

/* ===================== 🏅 contador de Fundadores EN VIVO ===================== */
const Fundadores = {
  total: 50, quedan: null,
  pintar(quedan, total) {
    const ocupados = total - quedan;
    contar($("#numCupos"), quedan, 1800);
    $("#deTotal").textContent = `de ${total} Fundadores`;
    $("#medLleno").style.strokeDashoffset = 691 * (1 - Math.max(.004, ocupados / total));
    const asi = $("#asientos");
    if (asi.children.length !== total) {
      asi.innerHTML = "";
      for (let i = 0; i < total; i++) { const c = document.createElement("i"); c.style.setProperty("--i", i); c.title = `Fundador #${i + 1}`; asi.appendChild(c); }
    }
    // Se asignan las clases directamente sin 50 setTimeout (optimización)
    [...asi.children].forEach((c, i) => { c.className = i < ocupados ? "ocupado" : "libre"; });
    $("#chipCupos").textContent = quedan > 0 ? `🏅 Quedan ${quedan} de ${total} cupos de Fundador` : "🏅 ¡Los 50 Fundadores están completos!";
    $("#estadoVivo").textContent = quedan > 0
      ? `En vivo · ${ocupados === 0 ? "¡nadie todavía! Puedes ser el Fundador #1" : `${ocupados} ${ocupados === 1 ? "persona ya es" : "personas ya son"} Fundador`}`
      : "En vivo · ¡Completos! Gracias a todos 💛";
  },
  async pedir() {
    try {
      const r = await fetch(SERVIDOR_FUNDADORES + "/patreon/cupos", { cache: "no-store" });
      const d = await r.json();
      const q = +d.quedan, t = +d.total;
      if (d.quedan == null || isNaN(q) || isNaN(t)) {
        $("#numCupos").textContent = "--";
        $("#estadoVivo").textContent = "No pude conectar con el contador: vuelve a intentarlo en un momento.";
        $("#puntoVivo").style.background = "#888";
        return;
      }
      if (q !== this.quedan || Math.max(1, t) !== this.total) { this.quedan = Math.max(0, q); this.total = Math.max(1, t); this.pintar(this.quedan, this.total); }
      $("#puntoVivo").style.background = "";
    } catch (_) {
      if (this.quedan === null) $("#estadoVivo").textContent = "No pude conectar con el contador: vuelve a intentarlo en un momento.";
      $("#puntoVivo").style.background = "#888";
    }
  },
  iniciar() {
    this.pedir();
    setInterval(() => this.pedir(), 45000);
    $("#fundadores .fund").addEventListener("revelado", () => {
      this.visto = true;
      if (this.quedan !== null) setTimeout(() => this.pintar(this.quedan, this.total), 400);
    });
  },
};
Fundadores.iniciar();
(() => { const asi = $("#asientos"); for (let i = 0; i < 50; i++) { const c = document.createElement("i"); c.className = "libre"; c.style.setProperty("--i", i); asi.appendChild(c); } })();

/* ===================== 🛤 pasos ===================== */
$("#pasos").addEventListener("revelado", () => setTimeout(() => $("#pasos").classList.add("ok"), 200));

/* ===================== ❓ acordeón suave ===================== */
$$(".faq details").forEach((d) => {
  const s = $("summary", d), r = $(".resp", d);
  s.addEventListener("click", (e) => {
    e.preventDefault();
    if (d.open) {
      r.animate([{ height: r.offsetHeight + "px", opacity: 1 }, { height: "0px", opacity: 0 }], { duration: 300, easing: "ease-in" }).onfinish = () => (d.open = false);
    } else {
      d.open = true;
      r.animate([{ height: "0px", opacity: 0 }, { height: r.offsetHeight + "px", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.2,.9,.2,1)" });
    }
  });
});
