# Portadas del blog a color

Se reemplaza la dirección de papel marfil y latón por cinco ilustraciones 3D con colores saturados, a petición del propietario. Todas se generaron con la herramienta integrada `image_gen`; no son capturas de proyectos ni fotografías de clientes.

## Archivos

Portadas de 1440 × 960 y miniaturas de hasta 640 × 427 en `public/images/blog/*-color*.webp`. Los diez archivos pesan aproximadamente 496 kB en conjunto; ninguna portada supera 86 kB. Las versiones anteriores se conservan para no romper enlaces compartidos. La nueva URL de cada imagen evita servir la versión anterior desde caché.

- Web y ventas: azul cobalto, naranja y coral; página conectada con una consulta.
- Excel y sistemas: verde esmeralda, menta y lima; hojas que se conectan a una operación compartida.
- Precios: melocotón, lila, coral y amarillo; tres alcances de web y etiqueta sin importes ficticios.
- n8n: fucsia, coral y lila; logo de referencia oficial al centro y módulos de automatización.
- SEO: azul, amarillo, verde y coral; lupa y resultado de búsqueda destacado.

## n8n

El SVG de referencia se descargó de la guía oficial y se conserva sin modificar en `public/images/brands/n8n-official.svg`. Se rasterizó una copia únicamente para proporcionar una referencia visual al generador. La portada es una ilustración generada que incorpora esa referencia, no una pieza oficial publicada por n8n. Su uso aquí es editorial para identificar la herramienta; no representa una asociación con JAIAX.

Fuente: https://guidelines.n8n.design/logo

Archivo original: https://guidelines.n8n.design/downloads/logo/lockup/n8n-logo-black-accent.svg

## Prompts y procesamiento

Los cinco prompts completos, nombres de PNG originales generados y rutas finales están en `docs/blog-color-image-prompts.json`. Los originales permanecen en la biblioteca local de imágenes generadas; los WebP consumidos por la web están dentro del repositorio.

Conversión y reducción de peso, sin recomponer las ilustraciones:

```powershell
node scripts/prepare-color-blog-images.mjs 'DIRECTORIO-DE-PNG-GENERADOS'
```

Las tarjetas, cabeceras y artículos relacionados usan las nuevas variantes. Los metadatos Open Graph, Twitter y BlogPosting toman las mismas rutas desde los datos editoriales; los textos alternativos describen ahora las composiciones a color. No se altera la fecha del contenido textual por una renovación de las imágenes.
