# Revisión de Search Console y mejoras

## Datos observados

Propiedad: `sc-domain:jaiax.com`. Rendimiento en el intervalo mostrado por Search Console (27/10–26/12/2026): 15 clics, 373 impresiones, CTR 4 % y posición media 27,2. Son datos agregados; las filas de consultas y páginas no suman necesariamente los totales.

- Marca `jaiax`: 8 clics y 28 impresiones.
- `n8n que es` y `que es n8n`: 52 impresiones cada una, sin clics.
- `creacion de pagina web precio`: 19 impresiones, sin clics.
- Artículo n8n: 240 impresiones y 0 clics.
- Artículo precios: 71 impresiones y 0 clics.

Indexación (actualizada el 24/12): 37 páginas indexadas, 14 excluidas: 5 por noindex, 2 con redirección y 7 descubiertas sin indexar. El sitemap figura como Correcto, con 44 páginas descubiertas y última lectura 24/12. HTTPS: 19 válidas y 0 sin HTTPS. No hay datos suficientes de Core Web Vitals. Rutas de exploración: 8 válidas, 0 inválidas.

Las 7 URLs descubiertas son la guía Excel/sistema, contacto, automatización en alemán, los tres conceptos y la landing de US$ 70. Las URLs noindex observadas son las cuatro variantes de raíz (HTTP/HTTPS y www) y privacidad. Se conserva la política de la entrada de idiomas y privacidad; no se etiqueta una exclusión intencional como fallo.

## Cambios implementados

- Guía n8n: título y descripción centrados en la consulta, explicación de trigger/nodo/condición/ejecución, diferencia Cloud/alojamiento propio, gastos de operación y conocimientos necesarios. Fuentes oficiales enlazadas, sin prometer costos de terceros ni resultados de clientes.
- Guía precios: título con el precio inicial publicado, descripción con los tres alcances y gastos separados.
- La primera sección editorial se muestra antes del ejemplo interactivo; el índice refleja el orden real.
- Footer con enlaces HTML a servicios, planes, guías, landing, contacto y versiones de idioma. El formulario conserva una entrada interna aunque los CTA comerciales abran WhatsApp.
- El listado de conceptos enlaza a sus detalles para facilitar su descubrimiento.
- `mainEntityOfPage` del artículo coincide con la URL canónica con barra final.
- Solo las dos guías modificadas actualizan su fecha; la fecha original permanece. El sitemap y los metadatos reutilizan esa fecha.

No se activan analítica externa ni servicios de terceros. La raíz continúa como entrada de idiomas; no se cambia el dominio ni las URLs existentes. La indexación y los clics dependen de Google y requieren nueva evaluación después del rastreo.

## Referencias

- https://developers.google.com/search/docs/appearance/title-link
- https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- https://docs.n8n.io/choose-n8n/

## Seguimiento

Comparar periodos completos de 28 días en Search Console, separando marca de consultas no relacionadas con marca. Revisar principalmente las guías n8n/precios y las 7 URLs descubiertas. No interpretar la ausencia de datos de Core Web Vitals como una medición favorable de rendimiento.
