# true. model agency — Sitio web oficial

Sitio de una sola página para **true. model agency**, agencia de protocolo, modelos,
promotoras de marca y Plataforma Video Booth 360° en Panamá. Fundada y dirigida por
**Alis Bolaños**.

Está construido con HTML5 semántico, CSS3 y JavaScript vanilla (ES6+), sin frameworks ni
dependencias de build. Solo necesita un navegador.

---

## 1. Cómo abrir el sitio

1. Abre la carpeta del proyecto en **VS Code**.
2. Instala la extensión **Live Server** (Ritwick Dey) si aún no la tienes.
3. Clic derecho sobre `index.html` → **Open with Live Server**.
4. El sitio se abrirá en `http://127.0.0.1:5500`.

También puedes abrir `index.html` directamente con doble clic, aunque Live Server es
recomendado para probar el formulario y la carga de imágenes igual que en producción.

### Archivos del proyecto

```
agencia de protocolo/
├── index.html          → estructura y contenido de todas las secciones
├── politicas.html      → políticas, términos, privacidad y aviso legal (Panamá)
├── styles.css          → identidad visual, animaciones y diseño responsivo
├── app.js              → menú, pestañas, animaciones y envío a WhatsApp
├── favicon.ico         → icono de la pestaña del navegador (16, 32 y 48 px)
├── README.md           → este documento
└── imagenes/           → logotipo y fotografías del sitio
    ├── logo-true.png
    ├── hero-gala.jpg
    ├── fundadora-retrato-logo.jpg
    ├── fundadora-retrato-traje-blanco.jpg
    ├── mentoria-imagen-posar.jpg
    ├── protocolo-gala.jpg
    ├── protocolo-sport.jpg
    ├── plataforma-360-invitadas.jpg
    ├── plataforma-360-montaje-pelaos.jpg
    ├── plataforma-360-montaje-changan.jpg
    ├── promotoras-seco-epic-discoteca.jpg
    ├── promotoras-seco-epic-barra.jpg
    ├── promotoras-seco-epic-carpa.jpg
    ├── promotoras-ecofrog-stand.jpg
    ├── promotoras-chic-royale-tienda.jpg
    ├── sitios-web-sistemas.jpg
    ├── personalizado.jpeg
    ├── favicon-192.png
    ├── favicon-512.png
    ├── apple-touch-icon.png
    └── og-image.jpg
```

El **favicon** (`favicon.ico`, `favicon-192.png`, `favicon-512.png` y
`apple-touch-icon.png`) y la **tarjeta de enlaces compartidos** (`og-image.jpg`, 1200 × 630)
se generaron a partir de la "t." del logotipo sobre el azul pizarra de la marca. Si cambias
el logotipo, conviene regenerarlos para que la pestaña y las vistas previas de WhatsApp
sigan coincidiendo. Las etiquetas `og:url` y `og:image` usan la URL pública de GitHub Pages;
si el sitio se publica en otro dominio, actualiza esa base en el `<head>` de `index.html`.

---

## 2. Cambiar las fotografías por las reales

La web ya usa **material real de la agencia** en la portada de la Plataforma 360° y en la
sección de Promotoras (cabina en eventos, montajes de marca, stands, barras y tienda), además
de los dos retratos de la fundadora. Quedan como **fotografías de referencia generadas**
`hero-gala.jpg`, `protocolo-gala.jpg` y `protocolo-sport.jpg`.
Para publicar con el resto del material real, reemplaza cada archivo dentro de `imagenes/`
**manteniendo el mismo nombre y extensión**. No hace falta tocar el HTML.

| Archivo | Dónde aparece | Tamaño recomendado | Contenido ideal |
|---|---|---|---|
| `hero-gala.jpg` | Portada (Hero) | 2000 × 1100 px | Modelos con vestidos blancos de gala en un evento nocturno |
| `fundadora-retrato-logo.jpg` | Sección La Fundadora | 900 × 1600 px (vertical) | Alis Bolaños de cuerpo entero frente al muro con el logotipo (ya instalado) |
| `fundadora-retrato-traje-blanco.jpg` | Sección La firma de la casa | 1024 × 1280 px (4:5 vertical) | Alis Bolaños sentada, traje sastre blanco (ya instalado) |
| `protocolo-gala.jpg` | Pestaña "Gala & Corporativo" | 1600 × 1200 px | Azafatas con uniforme blanco de etiqueta |
| `protocolo-sport.jpg` | Pestaña "Sport & Outdoor" | 1600 × 1200 px | Staff con conjuntos deportivos blancos |
| `plataforma-360-invitadas.jpg` | Sección Plataforma 360° (imagen principal) | 960 × 1280 px (vertical) | Invitadas usando la cabina en un evento real (ya instalada) |
| `plataforma-360-montaje-pelaos.jpg` | Sección Plataforma 360° (collage) | 960 × 1280 px (vertical) | Montaje de la cabina con backdrop de marca (ya instalada) |
| `plataforma-360-montaje-changan.jpg` | Sección Plataforma 360° (collage) | 960 × 1280 px (vertical) | Cabina instalada en un salón de hotel (ya instalada) |
| `promotoras-seco-epic-discoteca.jpg` | Sección Promotoras (imagen principal) | 1200 × 1600 px (vertical) | Promotoras con el producto en una activación nocturna (ya instalada) |
| `promotoras-ecofrog-stand.jpg` | Sección Promotoras (collage) | 1200 × 1600 px (vertical) | Promotora en un stand de feria (ya instalada) |
| `promotoras-chic-royale-tienda.jpg` | Sección Promotoras (collage) | 1200 × 1600 px (vertical) | Promotora mostrando producto en tienda (ya instalada) |
| `promotoras-seco-epic-barra.jpg` | Sección Promotoras (collage) | 960 × 1280 px (vertical) | Anfitriona detrás de una barra de marca (ya instalada) |
| `promotoras-seco-epic-carpa.jpg` | Sección Promotoras (collage) | 1280 × 852 px (horizontal) | Promotora junto a la barra en un evento bajo carpa (ya instalada) |
| `sitios-web-sistemas.jpg` | Sección Sitios web y sistemas | 1392 × 752 px (16:9) | Maqueta de laptop y celular con la portada real de este sitio: versión de escritorio en la laptop y versión móvil en el celular |
| `personalizado.jpeg` | Sección Protocolo (complemento) | 816 × 1280 px (vertical) | Póster del coco grabado con el logotipo de true. model agency. Se muestra en la tarjeta «Cocos grabados» y se abre en grande en el visor al tocarla |

`plataforma-360.jpg` y `promotoras-ugc.jpg` quedaron como respaldo de las maquetas
anteriores: la web ya no los usa, puedes borrarlos si no los necesitas.

Consejos rápidos:

- Usa fotos en formato **JPG** y procura que pesen **menos de 400 KB** para que el sitio cargue rápido.
- Mantén la proporción indicada para que el recorte (`object-fit: cover`) no corte caras.
- Si cambias un nombre de archivo, actualízalo también en `index.html` (atributo `src` y `alt`).

### Sobre el logotipo

`imagenes/logo-true.png` es el logotipo oficial recortado y con fondo transparente,
generado a partir de `imagenes/true_logo-01 2.jpg.jpeg`. En el navbar se muestra a color
natural y en el pie de página se invierte a blanco por CSS:

```css
.footer__brand img { filter: brightness(0) invert(1); }
```

Si prefieres usar tu archivo original con **fondo blanco**:

1. En `index.html`, cambia el `src` de los dos `<img>` del logo por tu archivo.
2. Añade en `styles.css`: `.brand img, .footer__brand img { mix-blend-mode: multiply; }`
   y elimina el `filter` del footer.

---

## 3. Cambiar el número de WhatsApp

El número actual es **+507 6467 2336**. Aparece en:

- `app.js` → constante `WHATSAPP_NUMBER = '50764672336'` (mensaje del formulario).
- `index.html` → enlaces `https://wa.me/50764672336...` (botón flotante, botón "Ver
  disponibilidad", tarjeta lateral y footer) y enlaces `tel:+50764672336`.

Basta con buscar `50764672336` en ambos archivos y reemplazarlo por el número definitivo
(sin el signo `+` en los enlaces `wa.me`). También actualiza el texto visible
`+507 6467 2336` y el `telephone` del bloque de datos estructurados al final de `index.html`.

El Instagram oficial de la marca es **@trueagencypanama**
(`https://www.instagram.com/trueagencypanama/`). Aparece en la franja de Instagram de la
portada, en la sección de Mentoría, en la tarjeta de pre-reserva, en el footer y en los
datos estructurados. Las métricas de la franja (publicaciones, seguidores y
visualizaciones) son un corte a noviembre de 2026: actualízalas cuando quieras o quita el
bloque `.ig__stats` si prefieres no mostrar cifras.

---

## 4. Respuesta automática de WhatsApp Business

Copia y pega este texto en **WhatsApp Business → Herramientas para la empresa →
Mensaje de bienvenida**.

> ¡Hola! 👋 Gracias por escribir a *true. model agency*, la agencia de protocolo,
> modelos y entretenimiento 360° de Panamá.
>
> En breve te atiende nuestro equipo. Para darte una cotización precisa, cuéntanos:
> 1️⃣ Tipo de evento
> 2️⃣ Fecha y zona (Ciudad de Panamá, Costa del Este, Playas/Coronado o Interior)
> 3️⃣ Cantidad de modelos o azafatas
> 4️⃣ ¿Deseas incluir la Plataforma Video Booth 360°?
>
> Mientras tanto, puedes ver nuestros servicios aquí: [enlace de tu sitio web]
>
> — Alis Bolaños · Fundadora

**Mensaje de ausencia** (fuera de horario, lun–sáb después de 7:00 p.m. y domingos):

> ¡Gracias por escribir a *true. model agency*! 🌿 Nuestro horario es de lunes a sábado,
> de 9:00 a.m. a 7:00 p.m. Te responderemos en cuanto abramos. Si tu evento es urgente,
> déjanos la fecha y la ciudad y lo revisamos primero.

**Respuestas rápidas sugeridas** (atajo `/`):

- `/portafolio` → "Con gusto te comparto nuestro portafolio y paquetes: [enlace]."
- `/disponibilidad` → "Para confirmar disponibilidad necesito la fecha, la zona y la cantidad de staff."
- `/360` → "La Plataforma 360° incluye operador, luces LED, videos ilimitados y descarga por QR/AirDrop. ¿Para cuántas horas la necesitas?"

---

## 5. Antes de publicar — lista de verificación

- [ ] Reemplazar las 3 fotos de referencia que quedan (portada, Protocolo Gala y Protocolo Deportivo).
- [ ] Verificar el logotipo en navbar y footer (nítido, sin fondo visible).
- [ ] Confirmar el número de WhatsApp y el texto visible del teléfono.
- [ ] Revisar `politicas.html`: montos de depósito, plazos de cancelación y métodos de pago
      deben coincidir con tu operación real (hay comentarios HTML marcando esos puntos).
- [ ] Verificar los datos del Aviso de Operación en `politicas.html` si cambias de domicilio
      o de actividad económica.
- [ ] Actualizar los años de trayectoria en cada aniversario (11 de septiembre). Hoy el sitio
      dice **3 años** en tres puntos: la franja del hero y la barra de métricas de `index.html`
      y la ficha de identificación de `politicas.html`; el `foundingDate` del JSON-LD no cambia.
- [ ] Cambiar el correo `contacto@truemodelagency.com` por el correo real.
- [ ] Probar el formulario desde un celular: debe abrir WhatsApp con el mensaje completo.
- [ ] Revisar que el texto del mensaje use el nombre correcto de la fundadora.
- [ ] Quitar la decoración de temporada cuando terminen las fiestas (ver «Decoración de
      temporada» en el punto 6).

### Publicación

El sitio es 100% estático, así que puedes subirlo a **Netlify** (arrastrando la carpeta),
**Vercel**, **GitHub Pages** o el hosting de tu preferencia. Sube siempre la carpeta
`imagenes/` junto con los tres archivos principales.

---

## 6. Detalles técnicos

- **Tipografía:** Plus Jakarta Sans (Google Fonts, pesos 300–700).
- **Paleta:** blanco `#FFFFFF`, blanco hueso `#F7F9FA`, azul pizarra `#8AAEB6`
  (hover `#6F959E`), gris carbón `#222222` y negro azabache `#0F0F0F`.
- **Accesibilidad:** navegación por teclado en el menú y las pestañas, textos `alt`
  descriptivos, etiquetas asociadas a cada campo y respeto por `prefers-reduced-motion`.
- **Responsivo:** diseño mobile-first probado en anchos de 360 px a 1440 px.
- **Sin errores de consola:** no se usan librerías externas de JavaScript.
- **Galería (`#galeria`):** vitrina de fotos dentro de la franja de Instagram, con filtros por
  tipo de trabajo (360°, marcas, fundadora) y visor ampliado con teclado. En escritorio y tablet
  se ve como cuadrícula; en el celular (≤ 640 px) la misma lista se vuelve un carrusel 3D: la foto
  del frente a tamaño completo y las vecinas detrás, más pequeñas, giradas y atenuadas, avanzando
  sola cada ~4 s y también con swipe o toque lateral (el toque en una lateral la trae al frente;
  el toque en la del frente abre el visor). Las fotos ya no llevan texto encima. Se arma a mano:
  para sumar una foto, copia un `<li class="gal__item" data-cat="marcas">` completo en
  `index.html` y ajusta `src`, `alt`, `data-full` y `data-cap`. No usa la API de Instagram ni
  servicios externos, así que no necesita tokens; el feed en vivo se abre con el botón del final.
- **Sección web (`#web`):** además de los servicios de eventos, el sitio ofrece creación de
  sitios web y sistemas. Sus botones abren WhatsApp y el correo con un mensaje propio; ese
  texto vive en el `href` de los enlaces dentro del bloque `#web` de `index.html`, así que si
  cambia el número también hay que actualizarlo ahí (además de lo indicado en el punto 3).
- **Foto del coco (`data-zoom`):** la tarjeta «Cocos grabados» de la sección Protocolo abre su
  foto en el mismo visor de la galería, pero en modo de una sola imagen (sin flechas ni
  contador). Para que otra foto se abra así, envuelve la imagen en un `<button data-zoom="ruta"
  data-zoom-alt="descripción">`. El código está en el bloque 7b de `app.js`.
- **Decoración de temporada (navidad):** guirnalda de luces bajo la barra, esferas colgantes,
  estrellas doradas en algunos títulos y un saludo en el pie. Es solo adorno: todo lleva
  `aria-hidden="true"` y no añade texto para lectores de pantalla. Vive en tres lugares:
  - `index.html` y `politicas.html` → los bloques `.xmas`, `.xmas-lights`, los `<span
    class="xmas-star">` y la línea `.xmas-greeting` del pie.
  - `styles.css` → la sección **17. Temporada navideña**, al final del archivo.

  Para quitarla cuando pasen las fiestas, borra esos bloques del HTML y la sección 17 del CSS.
  Si quieres dejarla más tiempo, cambia solo el texto de `.xmas-tag` en la portada y el de
  `.xmas-greeting` en el pie de ambas páginas.
