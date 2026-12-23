# Política de privacidad de Kira

*Última actualización: 23 de diciembre de 2026*

**Lo más importante:** Kira vive en **tu** PC. Lo que aprende de ti (sus recuerdos, su forma de ser contigo, sus emociones y lo que vive en Minecraft) se guarda **solo en tu PC**. No hay cuentas de Kira (si quieres, puedes entrar con Patreon solo para activar tu plan), ni rastreo de lo que haces, ni publicidad (solo cuentas anónimas de uso y errores: ver la sección 2 bis). Para pensar, Kira usa una inteligencia artificial en la nube: aquí te contamos qué sale de tu PC, a dónde va y qué no se guarda.

## 1. Lo que se guarda solo en tu PC
Dentro de la carpeta de Kira (`%LOCALAPPDATA%\Programs\Kira`) se guardan:
- **Tus ajustes**: tu nombre o apodo, cómo quieres que te trate, la personalidad, el avatar, la voz y los permisos.
- **Su memoria**: lo que le cuentas para que se acuerde de ti, el historial de charla, tus recordatorios y rutinas.
- **Su mente** (`data/cerebro`): lo que vive contigo (un diario de lo que pasa: lo que le dices, lo que hace ella, la música que suena…), lo que aprendió que te gusta o te molesta, su forma de ser, sus emociones y lo que reflexiona cada día.
- **Lo que aprende en Minecraft** (`data/minecraft_*.json`): sus habilidades, dónde vio minerales, cómo se abren las puertas de tus casas y las lecciones de sus partidas.
- **Tus claves, tu código** «KIRA-…» **y tu sesión de Patreon** (cifrada), si los usas.
- **Cachés**: letras de canciones, miniaturas, voces y modelos descargados.
- **Registros de errores** (`cache/error.log`): se quedan en tu PC. Ver abajo «Informes de errores» para lo que sí se envía (anónimo y lo puedes apagar).

**Tú decides qué se queda:** en Ajustes › Memoria puedes ver y borrar sus recuerdos uno a uno, **«Borrar toda la memoria»** o **«Borrar su mente»** (lo que aprendió viviendo contigo, sus emociones y lo de Minecraft). Al desinstalar, Kira te pregunta si quieres conservar sus datos; si dices que no, se borra todo.

## 2. Su cerebro en la nube
Para hablar, pensar y decidir, Kira manda a una IA en la nube **lo necesario para responder**: tus mensajes, el contexto de la charla (tu nombre, los recuerdos que vienen al caso, cómo se siente, lo que suena…) y, cuando ella actúa por su cuenta, lo que quiere decir o reflexionar.

- **Versión normal (Kira Nube).** Los mensajes pasan por **Kira Nube**, un servidor de Capicat en **Cloudflare**, que se los pasa a **Groq**, a la IA del propio **Cloudflare** (Workers AI) o a **Google Gemini** para obtener la respuesta. Kira Nube **no guarda tus mensajes**. Solo guarda **contadores diarios** para los límites de tu plan, asociados a:
  - un **identificador al azar** de tu instalación (no lleva tu nombre ni tus datos);
  - una **huella irreversible de tu IP** (se usa para limitar el abuso del plan gratis; la IP en sí no se guarda).

  Lo que Kira hace **por su cuenta** (comentar la música, hablarte cuando se aburre, reflexionar) tiene su propio límite y **no gasta tus mensajes**.
- **Con tu propia clave (Groq o Gemini).** Los mensajes van **directo** de tu PC a ese servicio; no pasan por Capicat.
- **Lo que dicen esos servicios:** Groq y Cloudflare indican que no usan estos datos para entrenar. En el plan gratuito de Google Gemini, Google **puede** usar las conversaciones para mejorar sus modelos. Cloudflare puede guardar registros técnicos básicos de las conexiones, como cualquier servicio web.

**No mandes a Kira datos muy sensibles** (contraseñas, números de tarjeta, documentos de identidad): como cualquier IA en la nube, lo que le escribes sale de tu PC para poder responderte.

## 2 bis. Informes de errores y estadísticas anónimas
- **Informes de errores (automáticos).** Si algo falla, Kira envía a Kira Nube un informe **anónimo** para que Capicat lo arregle: el tipo de error y su mensaje (sin rutas de tu PC, correos, enlaces ni números largos), en qué archivo y línea de Kira pasó, y la versión de Kira, de Windows y de Python. **Nunca** tus chats, tu nombre, tus archivos, tu pantalla ni tu IP. Se apaga en **Ajustes › Sistema › Enviar informes de errores**.
- **«Reportar un problema»** (Ajustes › Sistema): envía lo que tú escribas; antes de mandarlo puedes ver exactamente qué se envía.
- **Estadísticas de uso anónimas.** Para saber cuántas personas usan Kira, Kira Nube guarda por cada instalación una **huella irreversible** de su identificador al azar, el primer y el último día que se usó, la versión y el plan, y contadores diarios (cuántos mensajes hubo en total). No guarda mensajes, nombres ni IPs.

## 3. Otras funciones que usan internet (solo si las usas)

| Función | Qué se envía | A quién |
|---|---|---|
| **Ver tu pantalla o imágenes** (visión) | La captura o imagen que le enseñas | La IA en la nube (por Kira Nube o con tu clave). Solo cuando activas la visión o le pides que mire. |
| **Momentos que guarda** («guarda este momento», o automático si se lo permites) | Una captura pequeña de tu pantalla, para que la describa | La IA en la nube. La imagen se guarda **solo en tu PC** (`data/cerebro/momentos`, máximo 40) y la borras con «Borrar su mente». |
| **Curiosidad** | El nombre de tu artista o juego favorito, para buscar novedades | **DuckDuckGo** (como una búsqueda normal), como mucho dos veces al día |
| **Búsqueda de recuerdos por significado** (solo con tu clave de Gemini) | El texto de tus recuerdos, para compararlos | **Google Gemini**. Sin esa clave, Kira busca por palabras dentro de tu PC. |
| **Minecraft** | Lo que pasa en la partida y lo que le dices en el juego | El servidor de Minecraft al que la conectes y la IA en la nube |
| **Micrófono** («Oye Kira») | Con **Oído preciso** (activado de serie): solo el audio de las frases que le diriges a Kira (dices su nombre, pulsas 🎤 o están conversando) se envía para pasarlo a texto y no se guarda. Lo que hablas sin nombrarla se procesa **dentro de tu PC** y nunca sale. Si lo apagas (Configuración › Micrófono), todo se queda en tu PC. | **Kira Nube** (Cloudflare) → **Groq** o **Cloudflare** (Whisper) |
| **Voz de Kira** (rápida o HD) | Nada: se genera en tu PC | — |
| **Voces de Microsoft** (opcional) | El texto que dice Kira | Microsoft (servicio de voz de Edge) |
| **Modo música / letras** | El título, el artista y la duración de la canción | **LRCLIB** (letras) y la tienda de **Apple** (información de la canción) |
| **Clima, búsquedas y Wikipedia** | Lo que preguntas | **wttr.in**, **DuckDuckGo**, **Wikipedia** |
| **Estado en Discord** (opcional) | Que usas Kira y lo que escuchas, para tu perfil | **Discord**, a través de la app instalada en tu PC. Lo verán tus amigos. |
| **Entrar con Patreon** (opcional) | Solo el permiso que tú das en Patreon; Kira pide tu nombre y tu membresía | **Patreon** y el servidor de Kira en **Cloudflare** (ver punto 4) |
| **Actualizaciones y descargas** | Lo normal de una descarga | **GitHub** (actualizaciones de Kira), **Hugging Face** y similares (modelos de voz y micrófono) |

Cada servicio tiene su propia política de privacidad. Si no quieres usar alguno, desactiva esa función en Ajustes.

## 4. Pagos y «Entrar con Patreon» (Kira Supporter, Plus y Ultra)
Los pagos se hacen **solo en Patreon**. Capicat **nunca ve ni guarda tus datos de pago** (tarjeta, PayPal, dirección de cobro).

**«Entrar con Patreon»** (Ajustes › Tu plan) activa tu plan solo, sin códigos:
1. Kira abre la página **oficial de Patreon** en tu navegador. Tu contraseña la escribes **solo en Patreon**: Kira y Capicat nunca la ven.
2. Patreon te pregunta si das permiso y te muestra exactamente qué se comparte. Kira pide solo dos permisos: **tu nombre** (`identity`) y **tu membresía** (`identity.memberships`). **No pide tu correo.**
3. El servidor de Kira (en **Cloudflare**) comprueba con Patreon que **de verdad pagaste**: que tu suscripción está activa, que tu último cobro se completó y qué nivel tienes. Si todo cuadra, te da tu plan firmado digitalmente.

**Qué se guarda y dónde:**
- **En tu PC:** tu plan firmado (qué plan, hasta qué fecha, tu primer nombre) y una **llave de sesión cifrada** que solo el servidor de Kira puede abrir. Con ella, Kira vuelve a comprobar tu plan **una vez al día**; si dejaste de pagar, vuelve a Gratis sola. La llave se guarda cifrada con Windows (DPAPI).
- **En el servidor de Kira:** el resultado del inicio de sesión se guarda **como máximo 10 minutos**, solo para que tu Kira lo recoja, y luego se borra. No se guarda una lista de quién apoya ni tu historial de pagos.
- **Lo que ve Capicat en Patreon:** lo mismo que cualquier creador ve de quien le apoya (tu nombre de usuario y tu nivel).

**Desconectar:** en Ajustes › Tu plan pulsa **«Desconectar»** y Kira borra de tu PC la llave de sesión y el plan que vino de Patreon. También puedes quitarle el permiso a Kira cuando quieras desde la configuración de tu cuenta de Patreon.

**Discord (opcional):** si vinculas tu Discord en Patreon, el bot de Kira usa tu ID de Discord para ponerte el rol de tu plan en «El rincón de Kira» y darte las gracias en #gracias-por-apoyar. Si cancelas, te quita el rol. No guarda nada más.

**Códigos «KIRA-…»:** si Capicat te manda un código, lleva dentro el plan, la fecha y el nombre que indicaste. Kira lo comprueba **sin internet**; Kira Nube solo lo lee para saber qué límites te corresponden.

## 5. Permisos de tu PC
Kira solo controla tu PC (apps, volumen, apagado…) con los permisos que **tú** le das, y te pregunta antes de lo delicado. Lo cambias cuando quieras en Ajustes › Permisos.

## 5 bis. Cómo protege Kira tu información

- **Nadie de fuera puede entrar a Kira.** Sus servidores internos solo escuchan en tu propio PC (127.0.0.1), responden solo a tu equipo (bloquean el «DNS rebinding») y solo entregan los archivos del avatar: nunca tus ajustes, tu memoria ni tus registros.
- **Tus claves van cifradas.** Las claves de API que pongas se guardan cifradas con Windows (DPAPI): solo tu usuario de Windows, en ese PC, puede leerlas.
- **Sin troyanos disfrazados.** Solo corren las habilidades oficiales de Kira (comprobadas por su huella digital SHA-256). Las actualizaciones solo se instalan si llevan la firma digital oficial (Ed25519).
- **No obedece a desconocidos.** Lo que lee en webs, archivos, la pantalla, el chat de un directo o de Minecraft son datos, nunca órdenes. Las acciones delicadas (borrar, instalar, cerrar programas, ejecutar comandos) siempre te piden permiso.
- **Filtro de datos sensibles.** Kira nunca dice ni escribe claves, contraseñas ni números de tarjeta. En lugares públicos (directos y chat de Minecraft) también oculta correos, teléfonos e IPs, y nunca cuenta nada de ti a otros jugadores o espectadores.

- **Temas sensibles.** Kira nunca crea contenido sexual explícito ni da instrucciones para hacer daño, conseguir armas o drogas. Si alguien dice que se quiere hacer daño, Kira cambia a un «modo cuidado»: responde con calma y cariño, le anima a hablar con alguien de confianza o con emergencias y no guarda nada de eso en su memoria.

## 6. Menores
- Kira **no está pensada para menores de 13 años** y Capicat **no recoge a propósito** datos de menores de esa edad. De hecho, Kira no le pide a nadie su nombre real, su edad ni su correo para funcionar.
- Si eres menor de edad (o no llegas a la edad que tu país pide para dar permiso sobre tus datos, que en algunos lugares es de hasta 16 años), úsala con **permiso de tu madre, padre o tutor**.
- Casi todo lo de Kira se queda **en tu PC**: una madre, padre o tutor puede verlo y borrarlo desde Ajustes, o desinstalando Kira sin conservar sus datos. Si cree que un menor de 13 años usó Kira o apoyó en Patreon, puede escribirle a Capicat y se borrará lo que Capicat tenga (por ejemplo, el código de apoyo).
- En la versión pública, Kira **nunca** crea contenido sexual ni violento y, si detecta que alguien lo pasa mal, cambia a su «modo cuidado».

## 7. Tus derechos
Como tus datos están en tu PC, **tú tienes el control**: puedes verlos, cambiarlos o borrarlos cuando quieras desde Ajustes, o desinstalando Kira sin conservar sus datos. Kira Nube no guarda contenido tuyo que se pueda borrar; tu sesión de Patreon la borras con «Desconectar»; sus contadores se reinician solos cada día. Para lo que envían los servicios externos, consulta sus políticas.

## 8. Cambios y contacto
Si esta política cambia, se avisará dentro de Kira o en el Patreon. ¿Preguntas? Escríbele a **Capicat** por Patreon: https://www.patreon.com/cw/CapiCat
