# Artículos como guías para probar

Publicado: 28 de diciembre de 2026.

La biblioteca pasa de 5 a 17 artículos. La nueva colección cubre enlaces de WhatsApp, prompts para ChatGPT, tareas repetitivas, landing frente a web, Instagram, comercio, reservas, SEO local, velocidad, agentes de IA, CRM y revisión de lanzamiento. Cada guía desarrolla una decisión distinta y enlaza con una siguiente lectura pertinente. No se prometen resultados comerciales ni posiciones de búsqueda.

## Dirección visual

La cabecera reparte texto e ilustración para evitar una portada gigante. Una banda con la idea principal conecta la portada con una superficie de lectura clara. El índice mantiene el progreso y el laboratorio introduce un momento de interacción dentro de la lectura.

- Tinta de lectura: #182943; texto secundario: #42556f; papel: #f3f5fc.
- Menta #78e3ba: conversaciones, tiempo y seguimiento.
- Coral #ffad91: compra; lila #c2a4ff: IA y revisión; azul #92b4ff: estructura y velocidad.
- Funnel Display para títulos, Funnel Sans para lectura y DM Mono para pequeñas etiquetas. Se conservan los tipos ya cargados por el sitio.
- Escritorio: índice y lectura en dos columnas; móvil: índice acotado y una columna. Los resultados no exigen desplazamiento horizontal.

## Herramientas

Se mantienen los cinco ejercicios originales y se añaden ocho tipos. Los cuatro usos de la lista tienen preguntas propias para lanzamiento, SEO local, reservas y agentes.

| Herramienta | Comportamiento verificable |
| --- | --- |
| WhatsApp | Valida formato internacional y codifica el mensaje; permite copiar el enlace sin enviar mensajes. |
| Prompts | Construye instrucciones con contexto, formato y límites; copia texto sin llamar a una IA. |
| Tiempo | Frecuencia semanal × minutos ÷ 60, con porcentaje hipotético de reducción. |
| Estructura | Cambia entre servicio, varias necesidades y compra, mostrando bloques apropiados. |
| Compra | Aplica cuatro tasas secuenciales al paso anterior, redondeando personas en cada etapa. |
| Listas | Cuenta puntos revisados, muestra siguiente pendiente y copia una lista con estados. |
| Descarga | MB × 8 ÷ Mbps. Explica que excluye latencia, renderizado y otros factores. |
| CRM | Mueve tres oportunidades ficticias por cuatro etapas; se puede reiniciar. |

Los ejemplos trabajan en el navegador y no persisten al recargar. Las estimaciones muestran supuestos y no representan una auditoría, tasas de mercado ni integraciones activas. Las fuentes de producto se enlazan desde las guías que las utilizan: WhatsApp, OpenAI, n8n, Google Business Profile y web.dev.

## Movimiento

Propósito: orientación durante la entrada, feedback de controles y representación del avance de lectura. La prosa permanece quieta al leer y los resultados responden inmediatamente al teclado.

| Momento | Técnica | Duración / curva |
| --- | --- | --- |
| Ilustración, idea clave y laboratorio entran en pantalla | IntersectionObserver + WAAPI, opacity y translateY 24px; una sola vez por superficie | 600ms, cubic-bezier(0.23,1,0.32,1) |
| Botón presionado | CSS transform scale(.97) | 160ms, mismo token ease-out |
| Selección y hover | CSS background-color | 180ms, ease |
| Lectura | Scroll pasivo + requestAnimationFrame, transform scaleX | Vinculado al desplazamiento, sin interpolación adicional |

Hover animado solo con puntero preciso. Movimiento reducido cancela entradas y elimina transformaciones de controles. No hay texto oculto esperando animaciones ni dependencias nuevas.

## Ilustraciones

Tres portadas originales se generaron con la herramienta integrada image_gen, se revisaron visualmente y se convirtieron a WebP en dos tamaños. Los prompts completos y nombres originales se conservan en [blog-expansion-images.json](blog-expansion-images.json). Los seis archivos están en `public/images/blog/`: `conversaciones-whatsapp-color*.webp`, `ideas-inteligencia-artificial-color*.webp` y `experiencia-tienda-online-color*.webp`. Pesan 268244 bytes en conjunto; ninguna portada supera 79 kB. No se presentan como fotografías, trabajos de clientes ni piezas oficiales de marcas. Las otras ilustraciones se reutilizan por afinidad temática.

## Comprobación

Compilación estática de 73 rutas; lint sin errores (tres avisos anteriores al cambio). Reglas de interacción comprobadas con éxito, ceros, validación de números, tildes y límites. Exportación y referencias locales, idiomas y SEO revisados. El verificador SEO descubre las 17 URLs editoriales, en lugar de mantener una lista fija de cinco.

Revisión en navegador a 1265px y 390px: cabecera, lectura, laboratorio, WhatsApp y copia, prompt personalizado y copia, estimación de tiempo, embudo con tasa cero, lista y copia, cambio de etapa del CRM, elección de estructura, descarga con conexión lenta, pasos del ejemplo n8n original y filtro de IA de la biblioteca.
