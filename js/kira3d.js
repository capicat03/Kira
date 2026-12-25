/* ===================== 💖 Kira 3D en vivo (three.js + three-vrm) ===================== */
const $ = (s) => document.querySelector(s);
const azar = (a, b) => a + Math.random() * (b - a);
const azarDe = (l) => l[Math.floor(Math.random() * l.length)];
const QUIETO = window.QUIETO;
const escena = $("#escena"), lienzo = $("#lienzo"), globo = $("#globo"), globoTxt = $("#globoTxt");
let escenaVisible = true;
let corriendo = false;
let historial = [];
const Carga = window.Carga ?? { set() {}, terminar() {} };
const K = { vrm: null, t: 0, accion: null, emo: {}, emoHasta: 0, hablando: false, mx: 0, my: 0, cuello: { x: 0, y: 0 }, parpadeo: 0, proxParpadeo: 2, cabezaY: null };

/* ---------- 🎈 globo de diálogo + emojis ---------- */
let globoT = null;
function decir(texto, emocion) {
  clearTimeout(globoT);
  clearInterval(decir._i);
  globo.classList.add("ver");
  globoTxt.textContent = "";
  if (emocion) emocionar(emocion);
  let k = 0;
  K.hablando = true;
  decir._i = setInterval(() => {
    k += 1;
    globoTxt.textContent = texto.slice(0, k);
    if (k >= texto.length) { clearInterval(decir._i); K.hablando = false; }
  }, 26);
  globoT = setTimeout(() => globo.classList.remove("ver"), 2600 + texto.length * 45);
}
function pops(x, y, lista, n = 5) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("span");
    p.className = "pop";
    p.textContent = lista[i % lista.length];
    p.style.left = x + azar(-20, 20) - 12 + "px"; p.style.top = y + azar(-10, 10) - 12 + "px";
    p.style.animationDelay = i * 80 + "ms";
    p.style.setProperty("--dx", azar(-60, 60) + "px");
    escena.appendChild(p);
    setTimeout(() => p.remove(), 1700 + i * 80);
  }
}
function emocionar(nombre, seg = 3.5) {
  const M = { feliz: { happy: 1 }, timida: { happy: .55, relaxed: .5 }, sorprendida: { surprised: 1 }, triste: { sad: .8 },
              divertida: { happy: 1 }, tranquila: { relaxed: .8 }, enojada: { angry: .7 } };
  K.emo = M[nombre] || {};
  K.emoHasta = K.t + seg;
}
function accion(nombre, dur) { K.accion = { n: nombre, t0: K.t, dur: dur || { saludar: 2.4, bailar: 6, saltito: .8, asentir: 1.2 }[nombre] || 2 }; }
function entrada() {
  ["#luzCol", "#anillo1", "#anillo2"].forEach((s) => { const e = $(s); e.classList.remove("va"); void e.offsetWidth; e.classList.add("va"); });
  lienzo.classList.add("visible");
  const r = escena.getBoundingClientRect();
  setTimeout(() => pops(r.width / 2, r.height * .55, ["💖", "✨", "💜", "⭐", "💗", "✨"], 8), 500);
  setTimeout(() => { accion("saludar"); decir("¡Hola! Soy Kira ✨ Tócame o escríbeme aquí abajo 💖", "feliz"); }, 1100);
}

/* ---------- 🧠 cerebro de la demo (respuestas sin internet) ---------- */
const CHISTES = ["¿Qué le dice una iguana a su hermana gemela? ¡Somos iguanitas! 🦎", "¿Por qué el libro de matemáticas estaba triste? Porque tenía muchos problemas 📘",
  "¿Qué hace una abeja en el gimnasio? ¡Zum-ba! 🐝", "Fui a comprar un camuflaje… y no lo encontré 🫥", "¿Cómo se despiden los químicos? Ácido un placer 🧪"];
let juegoPPT = false;
function jugarPPT(txt) {
  const opc = [["piedra", "✊"], ["papel", "✋"], ["tijera", "✌"]];
  const yo = opc.findIndex(([n]) => txt.includes(n));
  if (yo < 0) {
    if (txt.includes("salir") || txt.includes("cancelar") || txt.includes("basta")) {
      juegoPPT = false;
      return { t: "Ok, dejamos el juego 😊", emo: "tranquila", acc: "asentir" };
    }
    juegoPPT = false;
    return { t: "Ok, dejamos el juego 😊 ¿En qué más te ayudo?", emo: "tranquila", acc: "asentir" };
  }
  juegoPPT = false;
  const ella = Math.floor(Math.random() * 3), res = (yo - ella + 3) % 3;
  const base = `Yo saqué ${opc[ella][1]} ${opc[ella][0]}. `;
  if (res === 0) return { t: base + "¡Empate! Otra, otra 😆", emo: "sorprendida", acc: "saltito" };
  if (res === 1) return { t: base + "¡Me ganaste! 😤 Exijo la revancha…", emo: "enojada", acc: "asentir" };
  return { t: base + "¡Te gané! 😎✨", emo: "divertida", acc: "saltito", pop: ["🏆", "✨", "😎"] };
}
function responder(txtOrig) {
  const t = txtOrig.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const has = (...p) => p.some((x) => t.includes(x));
  if (juegoPPT || has("piedra", "papel", "tijera")) return jugarPPT(t);
  if (has("hola", "buenas", "hey", "holi", "saludo")) return { t: "¡Hola! 💖 Qué bueno verte por aquí. Soy Kira, tu compañera de escritorio.", emo: "feliz", acc: "saludar" };
  if (has("que sabes", "que puedes", "que haces", "funciones", "para que sirves")) return { t: "¡Un montón! Hablo con mi voz, te escucho, juego Minecraft contigo, bailo tu música y te recuerdo tus cosas ✨", emo: "feliz", acc: "asentir", ir: "#hace" };
  if (has("baila", "bailar", "musica", "cancion")) return { t: "¡Dale play! 💃🎶", emo: "divertida", acc: "bailar", pop: ["🎵", "🎶", "✨"] };
  if (has("chiste", "gracioso", "hazme reir")) return { t: azarDe(CHISTES), emo: "divertida", acc: "saltito" };
  if (has("fundador", "founder")) { const q = typeof window.Fundadores !== "undefined" ? window.Fundadores.quedan : null; return { t: `Las primeras 50 personas que apoyen en Patreon son Fundadores para siempre 🏅${q != null ? ` ¡Quedan ${q} cupos!` : ""}`, emo: "feliz", acc: "asentir", ir: "#fundadores", pop: ["🏅", "✨"] }; }
  if (has("cuesta", "precio", "gratis", "plan", "pagar", "patreon")) return { t: "¡Soy gratis para siempre! 💖 Y si quieres más, hay planes desde US$3 al mes.", emo: "feliz", acc: "asentir", ir: "#planes" };
  if (has("descarg", "instal", "bajar")) return { t: "Pulsa «Descargar gratis» y en dos clics estoy en tu escritorio ⬇✨", emo: "feliz", acc: "saltito" };
  if (has("te quiero", "te amo", "linda", "bonita", "hermosa", "preciosa", "guapa")) return { t: "¡Ay! 😳💗 Me vas a hacer sonrojar…", emo: "timida", acc: "asentir", pop: ["💗", "💕", "😳"] };
  if (has("quien eres", "como te llamas", "tu nombre", "quien te creo", "quien te hizo")) return { t: "Soy Kira, una asistente en 3D creada por Capicat 💜", emo: "feliz", acc: "asentir" };
  if (has("triste", "mal", "cansad", "aburrid", "solo", "sola")) return { t: "Oye… aquí estoy contigo 🫂 ¿Quieres que te cuente un chiste para animarte?", emo: "tranquila", acc: "asentir" };
  if (has("minecraft", "mine")) return { t: "¡Me encanta! Entro a tu mundo, te sigo, pico y construimos juntas ⛏💎", emo: "divertida", acc: "saltito", pop: ["⛏", "💎", "🧱"] };
  if (has("voz", "voces", "hablar")) return { t: "Tengo 3 voces: la instantánea, la expresiva y la de internet 🗣 ¡Elige la que más te guste!", emo: "feliz", acc: "asentir", ir: "#voces" };
  if (has("gracias")) return { t: "¡De nada! Para eso estoy 💖", emo: "feliz", acc: "saltito" };
  if (has("jaja", "jeje", "xd", "lol")) return { t: "¡Jajaja! 😆 Me contagias la risa", emo: "divertida", acc: "saltito", pop: ["😂", "😆"] };
  if (has("adios", "chao", "bye", "nos vemos")) return { t: "¡Nos vemos! Te espero en tu escritorio 👋💜", emo: "feliz", acc: "saludar" };
  if (has("windows", "mac", "celular", "android", "iphone")) return { t: "Por ahora vivo en Windows 10 y 11 🪟", emo: "tranquila", acc: "asentir" };
  return azarDe([
    { t: "Mmm… esa me la guardo para cuando esté en tu PC 💭 ¡Allá sí te respondo de verdad!", emo: "timida", acc: "asentir" },
    { t: "¡Qué interesante! 😮 Aquí soy solo una demo, pero en tu escritorio podemos hablar de todo.", emo: "sorprendida", acc: "saltito" },
    { t: "Jeje, en la web tengo respuestas limitadas 🙈 ¡Descárgame y charlamos sin límites!", emo: "divertida", acc: "asentir" },
  ]);
}
function esRespuestaGenerica(t) {
  return (
    t.startsWith("Mmm…") ||
    t.startsWith("¡Qué interesante!") ||
    t.startsWith("Jeje, en la web")
  );
}

function detectarEmocionYAccion(texto) {
  const t = texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const tiene = (...p) => p.some((x) => new RegExp(`\\b${x}\\b`).test(t));
  if (tiene("baila", "musica", "cancion", "ritmo", "bailar"))
    return { emo: "divertida", acc: "bailar", pop: ["🎵", "✨"] };
  if (tiene("chiste", "gracioso", "rie", "jaja", "jeje"))
    return { emo: "divertida", acc: "saltito", pop: ["😂"] };
  if (tiene("triste", "mal", "cansad", "aburrid"))
    return { emo: "tranquila", acc: "asentir" };
  if (tiene("feliz", "contento", "genial", "increible", "maravilloso"))
    return { emo: "feliz", acc: "saludar", pop: ["✨"] };
  if (tiene("minecraft", "mine"))
    return { emo: "divertida", acc: "saltito", pop: ["⛏"] };
  if (tiene("adios", "chao", "bye", "nos vemos"))
    return { emo: "feliz", acc: "saludar" };
  if (tiene("amor", "te quiero", "linda", "hermosa", "preciosa", "guapa"))
    return { emo: "timida", acc: "asentir", pop: ["💗"] };
  return { emo: "feliz", acc: null };
}

function usarRespuesta(r) {
  emocionar("tranquila", 0.8);
  globo.classList.add("ver");
  globoTxt.textContent = "…";
  setTimeout(() => {
    decir(r.t, r.emo);
    if (r.acc) accion(r.acc);
    if (r.pop) {
      const b = escena.getBoundingClientRect();
      pops(b.width / 2, b.height * 0.3, r.pop, 6);
    }
    if (r.ir)
      setTimeout(
        () => document.querySelector(r.ir).scrollIntoView({ behavior: "smooth" }),
        2600
      );
  }, 450);
}

async function conversar(txt) {
  if (!txt.trim()) return;

  const r = responder(txt);

  // Si es comando local reconocido, responder local inmediatamente
  if (!esRespuestaGenerica(r.t)) {
    usarRespuesta(r);
    return;
  }

  // No es comando local: preguntar al Worker
  globo.classList.add("ver");
  globoTxt.textContent = "…";

  try {
    const resp = await fetch(window.SERVIDOR, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mensaje: txt, historial })
    });
    if (!resp.ok) throw new Error("worker falló");
    const data = await resp.json();
    const texto = data.texto || "…";

    historial.push({ role: "user", content: txt });
    historial.push({ role: "assistant", content: texto });
    historial = historial.slice(-6);

    const det = detectarEmocionYAccion(texto);
    decir(texto, det.emo);
    if (det.acc) accion(det.acc);
    if (det.pop) {
      const b = escena.getBoundingClientRect();
      pops(b.width / 2, b.height * 0.3, det.pop, 6);
    }
  } catch {
    // Fallback: la página nunca se queda muda
    usarRespuesta(r);
  }
}
$("#chatForm").addEventListener("submit", (e) => { e.preventDefault(); const i = $("#chatIn"); conversar(i.value); i.value = ""; });
document.querySelectorAll("#sug button").forEach((b) => b.addEventListener("click", () => conversar(b.textContent.replace(/^[^\wáéíóú¿¡]+/i, ""))));

/* ---------- 👆 tocarla ---------- */
lienzo.addEventListener("click", (e) => {
  $("#pistaToca").style.opacity = 0;
  const r = escena.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const cabeza = K.cabezaY != null && y < K.cabezaY + r.height * .08;
  if (cabeza) { pops(x, y, ["💕", "✨", "💗"]); emocionar("feliz"); accion("asentir"); decir(azarDe(["Jeje, ¡me gustan las caricias! 💕", "¡Ay, mi cabeza! 🥰", "Mmm… sigue, sigue 😌"])); }
  else { pops(x, y, ["❗", "😳", "✨"], 4); emocionar("sorprendida"); accion("saltito"); decir(azarDe(["¡Oye! 😳 Eso da cosquillas", "¡Kya! 😆", "¿Me estás picando? 🙈", "¡Jiji, para! 😂"])); }
});

/* ---------- 🖼 three.js ---------- */
async function iniciar3D() {
  let THREE, GLTFLoader, VRMLoaderPlugin, VRMUtils;
  try {
    THREE = await import("three");
    ({ GLTFLoader } = await import("three/addons/loaders/GLTFLoader.js"));
    ({ VRMLoaderPlugin, VRMUtils } = await import("@pixiv/three-vrm"));
  } catch (e) { return sin3D(e); }
  let render;
  try { render = new THREE.WebGLRenderer({ canvas: lienzo, alpha: true, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { return sin3D(e); }
  render.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  render.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(24, 1, .1, 50);
  const sol = new THREE.DirectionalLight(0xffffff, 2.4); sol.position.set(1, 2, 3); scene.add(sol);
  scene.add(new THREE.AmbientLight(0xffffff, .55));
  const rim = new THREE.DirectionalLight(0xff6fb5, 2.2); rim.position.set(-2, 1.5, -2); scene.add(rim);
  const rim2 = new THREE.DirectionalLight(0x8a5cf6, 1.6); rim2.position.set(2, 1, -2); scene.add(rim2);
  window.Kira3D.color = (c1, c2) => { rim.color.set(c1); rim2.color.set(c2); emocionar("feliz", 2); accion("saltito"); decir(azarDe(["¡Me encanta este color! 🎨", "¿Cómo me veo? ✨", "¡Uy, qué estilo! 💅"])); };
  const objetivo = new THREE.Object3D(); scene.add(objetivo);

  const loader = new GLTFLoader();
  loader.register((p) => new VRMLoaderPlugin(p));
  let gltf;
  try {
    gltf = await loader.loadAsync("kira.vrm", (ev) => {
      const total = ev.total || 21036988;
      Carga.set(.05 + .9 * Math.min(1, ev.loaded / total), "Despertando a Kira…");
    });
  } catch (e) { return sin3D(e); }
  const vrm = gltf.userData.vrm;
  VRMUtils.removeUnnecessaryVertices(gltf.scene);
  if (VRMUtils.combineSkeletons) VRMUtils.combineSkeletons(gltf.scene);
  if (vrm.meta && vrm.meta.metaVersion === "0") VRMUtils.rotateVRM0(vrm);
  vrm.scene.traverse((o) => (o.frustumCulled = false));
  scene.add(vrm.scene);
  K.vrm = vrm;
  if (vrm.lookAt) vrm.lookAt.target = objetivo;
  const H = (n) => vrm.humanoid.getNormalizedBoneNode(n);
  vrm.update(0);
  const cadera0 = H("hips") ? H("hips").position.y : 0;
  const caja = new THREE.Box3().setFromObject(vrm.scene);
  const alto = Math.max(.8, caja.max.y - Math.min(0, caja.min.y));
  const enfocar = () => {
    const w = lienzo.clientWidth, h = lienzo.clientHeight;
    render.setSize(w, h, false);
    cam.aspect = w / h;
    const vfov = cam.fov * Math.PI / 180;
    const dist = Math.max((alto * 1.1 / 2) / Math.tan(vfov / 2), (alto * .5 / cam.aspect) / Math.tan(vfov / 2));
    const visto = 2 * dist * Math.tan(vfov / 2), centro = visto / 2 - .03;   // los pies siempre en el suelo
    cam.position.set(0, centro + .02, dist);
    cam.lookAt(0, centro, 0);
    cam.updateProjectionMatrix();
  };
  enfocar(); addEventListener("resize", enfocar);
  addEventListener("mousemove", (e) => { K.mx = e.clientX / innerWidth * 2 - 1; K.my = e.clientY / innerHeight * 2 - 1; }, { passive: true });

  const reloj = new THREE.Clock(), em = vrm.expressionManager, v = new THREE.Vector3();
  const EXP = ["happy", "relaxed", "surprised", "sad", "angry"];
  const actual = {};
  const suave = (a, b, k) => a + (b - a) * k;
  // Helpers seguros: no rompen si un hueso no existe en el VRM
  const rot = (nodo, x, y, z) => { if (!nodo) return; nodo.rotation.set(x, y, z); };
  const pos = (nodo, x, y, z) => { if (!nodo) return; nodo.position.set(x, y, z); };
  function animar() {
    if (!escenaVisible || document.hidden) {
      reloj.getDelta();
      corriendo = false;
      return;
    }
    const dt = Math.min(reloj.getDelta(), 0.05);
    K.t += dt;
    const t = K.t, A = K.accion, ka = A ? (t - A.t0) / A.dur : 1;
    if (A && ka >= 1) K.accion = null;
    // 👀 mira al mouse
    objetivo.position.set(K.mx * 1.4, alto - .1 - K.my * .9, 2.2);
    K.cuello.y = suave(K.cuello.y, K.mx * .35, .06); K.cuello.x = suave(K.cuello.x, K.my * .18, .06);
    // 🌬 respira y se balancea
    const resp = Math.sin(t * 1.7);
    rot(H("spine"), resp * .015, Math.sin(t * .5) * .04, Math.sin(t * .8) * .015);
    const chest = H("chest"); if (chest) chest.rotation.set(resp * .02, 0, 0);
    rot(H("hips"), 0, Math.sin(t * .5) * -.03, Math.sin(t * .8) * .02);
    pos(H("hips"), 0, cadera0, 0);
    rot(H("neck"), K.cuello.x * .5, K.cuello.y * .5, Math.sin(t * .7) * .03);
    rot(H("head"), K.cuello.x * .5, K.cuello.y * .5, Math.sin(t * .9 + 1) * .04);
    // 💪 brazos relajados
    let lU = -1.22 + Math.sin(t * 1.7) * .02, rU = 1.22 - Math.sin(t * 1.7) * .02, lL = -.12, rL = .12, lUx = 0, rUx = 0;
    if (A) {
      const ent = Math.min(1, ka * 5, (1 - ka) * 5);
      if (A.n === "saludar") {
        rU = suave(rU, -.15, ent); rL = suave(rL, -1.75 + Math.sin(t * 13) * .38, ent); rUx = suave(0, -.25, ent);
        const head = H("head"); if (head) head.rotation.z += .12 * ent;
      } else if (A.n === "bailar") {
        const b = Math.sin(t * 7.5);
        lU = suave(lU, -.1 + b * .5, ent); rU = suave(rU, .1 + b * .5, ent); lL = suave(lL, .9 + b * .4, ent); rL = suave(rL, -.9 + b * .4, ent);
        pos(H("hips"), 0, cadera0 + Math.abs(Math.sin(t * 7.5)) * .035 * ent, 0);
        const hips = H("hips"); if (hips) hips.rotation.z += b * .1 * ent;
        const spine = H("spine"); if (spine) spine.rotation.z -= b * .12 * ent;
        const head = H("head"); if (head) head.rotation.z += b * .14 * ent;
      } else if (A.n === "saltito") {
        pos(H("hips"), 0, cadera0 + Math.max(0, Math.sin(ka * Math.PI)) * .07, 0);
        lU = suave(lU, -.7, Math.sin(ka * Math.PI)); rU = suave(rU, .7, Math.sin(ka * Math.PI));
      } else if (A.n === "asentir") {
        const head = H("head"); if (head) head.rotation.x += Math.sin(ka * Math.PI * 3) * .16 * ent;
      }
    }
    rot(H("leftUpperArm"), lUx, 0, lU); rot(H("rightUpperArm"), rUx, 0, rU);
    rot(H("leftLowerArm"), 0, 0, lL); rot(H("rightLowerArm"), 0, 0, rL);
    // 😊 caras
    if (em) {
      const fin = t > K.emoHasta;
      for (const n of EXP) { actual[n] = suave(actual[n] || 0, fin ? 0 : (K.emo[n] || 0), .12); em.setValue(n, actual[n]); }
      if (t > K.proxParpadeo) { K.parpadeo = 1; K.proxParpadeo = t + azar(2, 5); }
      K.parpadeo = Math.max(0, K.parpadeo - dt * 7);
      em.setValue("blink", (actual.happy || 0) > .6 ? 0 : Math.sin(K.parpadeo * Math.PI));
      em.setValue("aa", K.hablando ? (Math.sin(t * 22) * .5 + .5) * .7 : suave(em.getValue("aa") || 0, 0, .3));
    }
    vrm.update(dt);
    H("head").getWorldPosition(v); v.project(cam);
    K.cabezaY = (1 - v.y) / 2 * lienzo.clientHeight;
    render.render(scene, cam);
    requestAnimationFrame(animar);
  }
  function arrancarBucle() {
    if (!corriendo) {
      corriendo = true;
      requestAnimationFrame(animar);
    }
  }
  new IntersectionObserver((e) => {
    escenaVisible = e[0].isIntersecting;
    if (escenaVisible) arrancarBucle();
  }).observe(escena);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && escenaVisible) arrancarBucle();
  });
  arrancarBucle();
  Carga.terminar();
}
function sin3D(e) {
  console.warn("[Kira 3D] sin 3D:", e);
  escena.classList.add("sin3d");
  Carga.terminar();
}
window.Kira3D = { decir, accion, emocionar, color() {} };
if (location.search.includes("depurar")) window.__K = K;
addEventListener("kira:lista", () => setTimeout(entrada, 300), { once: true });
iniciar3D();
