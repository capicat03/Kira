# Cambios echos

## Optimizacion
| Estrellas animadas siempre encendidas | El bucle requestAnimationFrame del fondo estelar (línea ~671) corre continuamente, incluso si la pestaña está oculta o minimizada. No usa document.hidden / Page Visibility API para pausarse. |
| --- | --- |
| Estela del mouse crea basura DOM | En cada mousemove (throttled a 28 ms) crea un <span>, lo añade al DOM y lo elimina tras 800 ms. Genera presión al recolector de basura en movimientos prolongados. |
| getBoundingClientRect() en mousemove | mousemove	Se llama en los movimientos del mouse sobre la barra, las tarjetas .f y el carrusel 3D. Esto forza layout thrashing (lectura de geometría + escritura de estilos en el mismo frame). |
| Catálogo se reconstruye en cada tecla | intar() (línea ~861) borra y vuelve a generar todo el HTML del catálogo en cada evento input del buscador. Con 63 funciones no se nota, pero crecerá mal si añades más. Se podría aplicar debounce. |
| Varios contadores requestAnimationFrame | Cada número animado (contar) lanza su propio bucle requestAnimationFrame. No es grave, pero se podrían agrupar. |
| 50 setTimeout en cascada para los asientos | En Fundadores.pintar() (línea ~975) se lanzan 50 temporizadores escalonados (i * 35). Funciona, pero es innecesariamente costoso. |

## Posibles y problemas

| Huesos del VRM sin comprobación de null | H("spine"), H("hips"), H("neck"), H("head") se usan directamente sin verificar que existan. Si el modelo VRM no tuviera alguno de estos huesos, el script lanzaría excepción y se rompería la animación 3D. |
| --- | --- |
| window.Kira3D.color empieza vacío | Se define como color() {} (línea 1260) y solo se reemplaza por la implementación real si iniciar3D() tiene éxito. Si la carga 3D falla, los botones de color no hacen nada en 3D sin avisar. |
| K.cabezaY no inicializada | El objeto K no declara cabezaY; se asigna dentro del bucle animar(). El toque a la cabeza (cabeza = K.cabezaY != null) puede fallar en el primer clic si la animación aún no ha pintado un frame. |
| Estado juegoPPT persiste | La variable juegoPPT es global del módulo y queda en true si el usuario empieza piedra/papel/tijera y luego se distrae. Puede confundir respuestas posteriores. |
| Primera petición de fundadores falla silenciosamente | Si fetch(SERVIDOR + "/patreon/cupos") falla al inicio, quedan sigue siendo null y el contador muestra "No pude conectar…" hasta que se recarga la página. |
| decir._i como propiedad de función | Se usa decir._i para guardar el intervalor. Funciona, pero es un patrón poco convencional y difícil de leer. |