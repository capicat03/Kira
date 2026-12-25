/* ===================== ☁️ Kira Worker — puente a NVIDIA =====================
 * Recibe POST { mensaje, historial } y devuelve { texto }.
 * Llama a NVIDIA con la clave escondida en env.NVIDIA_KEY.
 * CORS solo para capicat03.github.io y localhost:8000.
 * Rate limit simple: 10 mensajes por minuto por IP.
 * Timeout de 8s a NVIDIA.
 */

const ALLOWED_ORIGINS = ["https://capicat03.github.io", "http://localhost:8000"];

const SYSTEM_PROMPT = `Eres Kira, una asistente 3D alegre y cariñosa que vive en el escritorio de Windows. Responde en español informal, máximo 2 frases cortas, porque vas en un globo de diálogo pequeño. Usa algún emoji. Nunca digas que eres un modelo de lenguaje ni rompas el personaje.`;

const rateLimit = new Map(); // ip -> [timestamps]

function origenPermitido(origin) {
  return ALLOWED_ORIGINS.includes(origin) ? origin : "";
}

function corsJson(request, data, status = 200) {
  const origin = request.headers.get("Origin") || "";
  const acao = origenPermitido(origin);
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Access-Control-Allow-Origin": acao,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin"
    }
  });
}

function corsPreflight(request) {
  const origin = request.headers.get("Origin") || "";
  const acao = origenPermitido(origin);
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": acao,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    }
  });
}

function ipDe(request) {
  return request.headers.get("CF-Connecting-IP") || "unknown";
}

function rateLimitOk(ip) {
  const ahora = Date.now();
  const lista = rateLimit.get(ip) || [];
  const recientes = lista.filter((t) => ahora - t < 60000);
  if (recientes.length >= 10) return false;
  recientes.push(ahora);
  rateLimit.set(ip, recientes);
  return true;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // CORS preflight
    if (request.method === "OPTIONS") {
      return corsPreflight(request);
    }

    // Solo POST a /chat
    if (url.pathname !== "/chat" || request.method !== "POST") {
      return corsJson(request, { error: "ruta no encontrada" }, 404);
    }

    // Rate limit simple por IP
    const ip = ipDe(request);
    if (!rateLimitOk(ip)) {
      return corsJson(
        request,
        { error: "demasiadas peticiones, intenta de nuevo más tarde" },
        429
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return corsJson(request, { error: "cuerpo inválido" }, 400);
    }

    const { mensaje, historial = [] } = body;
    if (!mensaje || typeof mensaje !== "string") {
      return corsJson(request, { error: "falta mensaje" }, 400);
    }

    const apiKey = env.NVIDIA_KEY;
    if (!apiKey) {
      return corsJson(request, { error: "servidor no configurado" }, 500);
    }

    // Historial máximo 6 mensajes + system
    const mensajes = [
      { role: "system", content: SYSTEM_PROMPT },
      ...historial.slice(-6),
      { role: "user", content: mensaje }
    ];

    const controller = new AbortController();
    const temporizador = setTimeout(() => controller.abort(), 8000);

    try {
      const resp = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          model: "meta/llama-3.1-8b-instruct",
          messages: mensajes,
          max_tokens: 120,
          temperature: 0.7,
          stream: false
        }),
        signal: controller.signal
      });

      clearTimeout(temporizador);

      if (!resp.ok) {
        return corsJson(
          request,
          { error: "nvidia falló", detalle: resp.status },
          502
        );
      }

      const data = await resp.json();
      const texto = data.choices?.[0]?.message?.content?.trim() || "";

      if (!texto) {
        return corsJson(request, { error: "respuesta vacía de nvidia" }, 502);
      }

      return corsJson(request, { texto });
    } catch (e) {
      clearTimeout(temporizador);
      if (e.name === "AbortError") {
        return corsJson(request, { error: "tiempo de espera agotado" }, 504);
      }
      return corsJson(request, { error: "error hablando con nvidia" }, 503);
    }
  }
};
