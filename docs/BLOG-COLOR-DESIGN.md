# Blog «Ideas en color»

El blog y los artículos adoptan una identidad que acompaña las cinco ilustraciones 3D. El objetivo es que quien dirige un negocio pueda elegir una guía, leer la respuesta y probar sus ejemplos.

## Dirección visual

- Tinta `#0b1019`, azul `#709cff`, coral `#ff8981`, menta `#78e3ba`, lila `#bea2ff` y texto `#f4f5fa`.
- Se conservan Funnel Display para titulares, Funnel Sans para lectura y DM Mono para pequeñas etiquetas; no se descargan nuevas familias.
- Cabecera en dos columnas con lectura destacada de n8n. Colección en tres tarjetas y después dos anchas; dos columnas en tablet y una en móvil.
- Cada tema tiene una superficie pastel y texto oscuro, aplicada también a la etiqueta del artículo, índice, herramienta interactiva y llamada de contacto.
- Filtros por tema, búsqueda, estado vacío y enlace de restauración conservan sus funciones. La franja final conduce a WhatsApp con el contexto del blog.

La firma de esta propuesta es la relación entre el color de la ilustración y el de su tarjeta. La cabecera mantiene un solo título principal y el contenido editorial continúa disponible en HTML estático.

## Coreografía

| Elemento | Papel | Inicio | Duración | Movimiento | Relación |
| --- | --- | --- | --- | --- | --- |
| Grupo título, explicación y acceso a guías | Principal | 0 ms | 700 ms | Opacidad y subida de 25 px | Una entrada para el grupo |
| Lectura destacada n8n | Apoyo | 90 ms | 600 ms | Opacidad, subida de 16 px y giro inicial de 2 grados | Se solapa con el grupo principal |
| Colección de tarjetas | Apoyo | Primera entrada en el viewport | 600 ms | Opacidad y subida de 24 px | Un gesto para toda la colección |
| Portada de artículo | Apoyo | Primera entrada en el viewport | 600 ms | Opacidad y subida de 24 px | El texto se mantiene inmóvil |
| Tarjeta bajo puntero preciso | Respuesta | Hover | 220 ms | Elevación de 6 px | Se interrumpe al retirar el puntero |

Curva compartida: `cubic-bezier(0.23, 1, 0.32, 1)`. Entradas predeterminadas con CSS; revelado de colección y portada con IntersectionObserver y Web Animations API. No hay dependencias nuevas, scroll secuestrado ni bucles decorativos.

No se animan los resultados de cada pulsación de búsqueda, los filtros por teclado ni los párrafos de lectura. Con movimiento reducido se suprimen desplazamientos y retardos. Los hover con movimiento solo se aplican a punteros precisos.

## Validación

- Revisión de cabecera y tarjetas en escritorio; lectura de artículo n8n y colección a 390 × 844.
- Filtro Automatización devuelve una guía; restauración devuelve cinco.
- Búsqueda sin resultados muestra el estado vacío y su acción restaura la colección.
- Las animaciones no establecen contenido oculto como estilo base: el HTML permanece visible si JavaScript no llega a ejecutarse.
- Comprobaciones de exportación estática, idiomas, reglas interactivas y SEO antes de publicación. Se conservan metadatos, canónicas, fechas y datos estructurados.
