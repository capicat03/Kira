<div align="center">

<img src="img/perfil.jpg" width="160" alt="Kira">

# ✨ Kira — tu asistente 3D de escritorio

**Una compañera anime que vive en tu escritorio de Windows: habla, te escucha, baila con tu música y maneja tu PC… siempre pidiéndote permiso.**

![Windows](https://img.shields.io/badge/Windows-10%20%7C%2011-7b5cff?style=for-the-badge&logo=windows&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.11%2B-ff6fb5?style=for-the-badge&logo=python&logoColor=white)
![Licencia](https://img.shields.io/badge/C%C3%B3digo-GPL--3.0-3ddc97?style=for-the-badge)
![Código abierto](https://img.shields.io/badge/100%25-c%C3%B3digo%20abierto-00c2ff?style=for-the-badge)

Creada por **Capicat** 💜 · **Versión 1.0**

**[🌐 Página de Kira](https://capicat03.github.io/Kira/)** · **[⬇ Descargar Kira](https://github.com/capicat03/Kira/releases/latest/download/KiraSetup.exe)** · **[💜 Patreon](https://www.patreon.com/cw/CapiCat)** · **[💬 Discord](https://discord.gg/mb53txuUnX)**

</div>

---

## 💫 Qué hace

| | |
|---|---|
| 🧍 **Avatar 3D transparente** | Avatares VRM (0.x y 1.0, VRoid Studio / VRoid Hub) flotando sobre tu escritorio, con expresiones, físicas de pelo y ropa, mirada que te sigue y gestos. Galería con avatares oficiales y los tuyos. |
| 🗣 **Sus voces** | **Voz 1** al instante y sin internet · **Voz 2** muy expresiva (se procesa en tu PC) · **Voz 3** con internet. Cambia el tono según la emoción. |
| 👂 **Te escucha** | «Oye Kira…» con el micrófono (faster-whisper, local). |
| 🧠 **Cerebro** | **Kira Nube**: gratis con un límite diario de mensajes. Memoria, personalidad, ánimo y una mente que aprende contigo. |
| 🎵 **Música** | Pone tus playlists de Spotify, controla cualquier reproductor, comenta las canciones y **baila al ritmo**. |
| 🎮 **Modo juego** | Detecta tus juegos, se aparta, ahorra recursos y te anima. Estado en Discord. |
| 🔊 **Volumen por app** | «Baja Spotify al 30», «silencia Discord», «baja tu voz». |
| 👀 **Ve tu pantalla** | Si se lo pides, mira tu pantalla para ayudarte. |
| ⏰ **Rutinas y recordatorios** | Buenos días, pausas, recordatorios con su voz. |
| 🔐 **Permisos** | Antes de tocar tu PC (abrir/cerrar apps, archivos, sistema…) **te pregunta**. Tú decides en Ajustes › Permisos: preguntar, siempre o nunca. |

## 🚀 Instalación

1. Descarga **`KiraSetup.exe`** desde [Releases](https://github.com/capicat03/Kira/releases/latest).
2. Ábrelo y sigue el instalador. Si Windows muestra «Windows protegió tu PC», pulsa **Más información › Ejecutar de todas formas**.
3. La primera vez, un asistente te guía: tu nombre, su voz, su avatar y sus permisos.

> 🎙 La **Voz 2** se descarga sola la primera vez que la eliges (unos 160 MB) y se procesa en tu PC: según tu equipo, puede tardar un poco en hablar.

### 💎 Planes
Kira es **gratis**. Si quieres más mensajes al día, más avatares o contenido Premium, puedes apoyarla en [Patreon](https://www.patreon.com/cw/CapiCat): **Supporter US$3 · Plus US$6 · Ultra US$12**. Se activa solo en *Ajustes › Tu plan › «Entrar con Patreon»*.

🏅 **Las primeras 50 personas** que apoyen son **Fundadores**: título para siempre en Discord y en Kira, y **1 mes de Kira Plus de regalo**.

### 🛠 Código fuente (para desarrolladores)
Descarga **`codigo_fuente_Kira_1.0.0.zip`** desde [Releases](https://github.com/capicat03/Kira/releases/latest), descomprímelo y ejecuta:
```bash
pip install -r requirements.txt
python Kira.pyw
```

## 💃 Bailes

Kira baila sola con un baile procedural. Para bailes reales, descarga animaciones gratis de [Mixamo](https://www.mixamo.com) en **FBX** y ponlas en la carpeta `bailes/` (mira `bailes/LEEME.txt`).

## 🔒 Privacidad

- Todo tu historial, memoria, ajustes y claves se guardan **en tu PC**, en `config/`, `data/` y `cache/`.
- Kira Nube recibe solo lo necesario para responderte y **no guarda tus mensajes**. Más detalles en [PRIVACIDAD.md](PRIVACIDAD.md).
- La **Voz 1** y el micrófono funcionan **sin internet**.
- Al usar Kira aceptas los [Términos de uso](TERMINOS.md).

## 🛠 Hecho con

PyQt5 · three.js + three-vrm · Piper · Applio/RVC · edge-tts · faster-whisper · Cloudflare Workers

## 📜 Licencia

- **Código:** [GPL-3.0](LICENSE) — úsalo, apréndelo y mejóralo; si publicas tu versión, también debe ser libre.
- **Contenido** (avatares, voces, bailes, logos y la marca Kira): [licencia propia](LICENCIA-CONTENIDO.md) — solo dentro de Kira.
- **Librerías de terceros:** [TERCEROS.md](TERCEROS.md).

Hecha con 💜 por **Capicat**.
