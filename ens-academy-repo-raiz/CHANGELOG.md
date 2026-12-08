# Registro de cambios · ENS Academy

## 1.4.1 — Sin Labs técnicos, casos nuevos en CTF 2.0 y arranque corregido
- Retirado el módulo «Labs técnicos» (menú, motor, datos, informe, guía y «Acerca de»). El estado guardado antiguo se ignora sin errores.
- CTF 2.0 pasa de 5 a 9 casos con cuatro escenarios técnicos nuevos: CTF-06 «La ráfaga de las 02:14» (accesos y registros), CTF-07 «El parche que esperaba su turno» (vulnerabilidades), CTF-08 «La regla temporal que duró ocho meses» (segmentación de red) y CTF-09 «El servidor que se quería reinstalar» (evidencias digitales y cadena de custodia). Cada uno trae 7 evidencias, 4 preguntas, decisión con error crítico, pistas, justificación por criterios y flag.
- Arranque: la introducción ya está visible desde el primer fotograma (antes se veía un instante la aplicación) y el botón «Continuar» ya no queda marcado al cargar; el anillo de foco solo aparece al navegar con teclado.
- Guía de la herramienta: 11 diapositivas. El informe y el perfil de competencias usan ahora los casos de CTF 2.0.
- Pruebas: 92 comprobaciones E2E, contenido (9 casos), motores, estáticas y render.

## 1.4.0 — Versión limpia, solo en español
- Eliminado por completo el motor de traducción: selector ES/EN, glosario, observador del DOM, indicador de estado y sustituciones de alert/confirm/prompt. La aplicación es solo en español y usa los diálogos nativos del navegador.
- Eliminadas las copias en inglés de la Guía de la herramienta y de «Acerca de».
- Inicio rehecho en una sola capa, con dos pasos: una introducción breve («La seguridad se construye con criterio») que avanza sola a los 4,8 s o con «Continuar», y después la bienvenida. Sustituye cinco generaciones de CSS superpuestas por un único diálogo accesible (role=dialog, foco atrapado, contenido de fondo inerte).
- Botones «Entrar en la herramienta» y «Ver la guía de uso»; también se cierra con Escape. Respeta «reducir movimiento» y se adapta a móvil.
- El inicio aparece oculto por defecto y lo muestra un script mínimo: si fallara, nunca bloquea la herramienta. No reaparece al recargar dentro de la misma sesión.
- Compatibilidad: los datos guardados no cambian (el campo antiguo `lang` se ignora).
- Pruebas: 98 comprobaciones E2E en Chromium (incluye inicio por botón, guía, Escape y Enter, móvil y ausencia de selector de idioma), 17 estáticas, contenido, motores y render.

## 1.3.0
- Eliminado Argos Translate, el servidor Python y los instaladores externos.
- Incorporado motor bilingüe nativo JavaScript basado en glosario local.
- La aplicación vuelve a abrir directamente mediante doble clic en index.html.
- Sin dependencias, descargas, servicios ni conexión a Internet.
- El glosario traduce términos y expresiones catalogados; el contenido sin equivalencia editorial permanece en idioma original.


## 1.3.1 — Corrección de arranque e introducción
- Reducido el tiempo de presentación inicial de 9 a 5,2 segundos.
- El botón de entrada cierra la introducción de forma inmediata y ahora también se puede cerrar con Escape/Enter o pulsando el fondo.
- Corregida la regla CSS que hacía que la clase global `.hide` ocultara la introducción instantáneamente, impidiendo su transición visual.
- Simplificadas las capas visuales de la introducción para reducir trabajo de composición y mejorar la respuesta al iniciar.
- Eliminado un bloque de estilos de respaldo duplicado que repetía reglas ya definidas en la cabecera.
- El observador de traducción ahora comprueba que MutationObserver esté disponible antes de inicializarse (mejora compatibilidad de pruebas y entornos DOM mínimos).

## 1.3.2 — estabilidad de carga
- Normalización defensiva del estado guardado y compatibilidad con copias antiguas.
- Corregido el acceso al historial de intentos en la pantalla Progreso.
- Introducción más ligera, adaptable a móvil y con cierre fiable por botón/teclado/tiempo.
- Reducidos filtros y animaciones costosas durante el arranque.

## v1.3.3
- Reconstrucción completa de la introducción con composición centrada y adaptable.
- Eliminados elementos flotantes posicionados fuera de su contenedor.
- Cierre directo por botón, Escape o Enter y cierre de seguridad a los 12 segundos.
- Introducción aislada de las animaciones y estilos anteriores.

## 1.3.4
- Se elimina la capa de introducción que podía ocultar la aplicación durante el arranque.
- Se añade contenido visible de inicio mientras se inicializa la interfaz.
- Se incorpora un adaptador de almacenamiento con modo temporal si el navegador bloquea localStorage en aperturas file://.

## 1.3.5 — arranque y bienvenida simplificados
- Los catálogos de datos locales se cargan antes del primer render de la aplicación.
- Se retira el observador global de mutaciones del traductor automático, evitando recorridos repetidos del DOM durante la carga.
- La bienvenida vuelve como una tarjeta centrada y sencilla, mostrada después de cargar la aplicación; se cierra con un botón y no bloquea la inicialización.
- La bienvenida se recuerda durante la pestaña actual para no reaparecer en cada navegación.


## 1.3.6 — bienvenida visual y recorrido guiado
- Añadida una introducción visual animada, ligera y adaptable, con emblema, órbitas y transición a la tarjeta de bienvenida.
- La tarjeta de bienvenida conserva el mensaje profesional y ahora conduce directamente a la Guía de la herramienta (12 diapositivas) en lugar de abrir la pantalla Hoy.
- Añadido cambio de idioma ES/EN en la bienvenida y textos bilingües de las dos pantallas iniciales.
- La interfaz identifica expresamente el inglés como traducción parcial basada en glosario; no se presenta como traducción completa.
- Se mantiene la carga local y sin dependencias remotas.
