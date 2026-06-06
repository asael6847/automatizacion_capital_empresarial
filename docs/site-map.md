# 🗺️ Site map — Selectores reales descubiertos

> Generado a partir de la exploración en vivo de <https://www.horizonteempresarial.com.mx/>
> (script `npm run explore` + inspección del DOM). **Última verificación: 2026-06.**

El sitio es una **single-page** corporativa basada en una plantilla Bootstrap 3
con scroll por anclas. Todas las "secciones" viven en el mismo documento.

---

## Navegación principal

> ⚠️ El navbar **NO** es un `<nav>`: es `<div id="navbar" class="navbar navbar-default ...">`.
> El menú es `<ul class="nav navbar-nav">` con `<li><a href="#...">`.
> Los `href` de las anclas **NO** coinciden con el texto (plantilla heredada).

| Texto visible          | `href` (ancla) | Sección destino (`id`)   |
| ---------------------- | -------------- | ------------------------ |
| _(icono home)_         | `#slider`      | `#slider`                |
| QUIENES SOMOS          | `#services`    | `#services`              |
| SERVICIOS Y SOLUCIONES | `#portfolio`   | `#portfolio`             |
| MAPA                   | `#pricing`     | `#pricing`               |
| CONTACTO Y VENTAS      | `#about-us`    | `#about-us` / `#contact` |

- Logo: `a.navbar-brand.horizonte-logo` (imagen por CSS, sin texto, 200×78).

## Secciones (`<section id="...">`)

| `id`         | Contenido                                 |
| ------------ | ----------------------------------------- |
| `#slider`    | Hero / carrusel (`#myCarousel`)           |
| `#services`  | Quiénes Somos                             |
| `#portfolio` | Servicios y Soluciones (filtro Isotope)   |
| `#pricing`   | Mapa de oficinas                          |
| `#about-us`  | Contacto y Ventas                         |
| `#contact`   | Formulario de contacto                    |
| `#footer`    | Footer (dirección, teléfonos, privacidad) |

## Servicios — filtro de portafolio

Botones: `.portfolio-filter a[data-filter="..."]`. Tarjetas: `.portfolio-item.<categoria>`.

| Etiqueta visible           | `data-filter`      | Clase de tarjeta  |
| -------------------------- | ------------------ | ----------------- |
| Todo                       | `*`                | —                 |
| Reclutamiento de personal  | `.reclutamiento`   | `reclutamiento`   |
| Evaluaciones Psicométricas | `.psicometricas`   | `psicometricas`   |
| Estudios Socioeconómicos   | `.socioeconomicos` | `socioeconomicos` |

> 🔬 **Hallazgo:** el filtro **no** usa `display:none` para ocultar; anima a
> `opacity: 0` (las tarjetas siguen en el flujo). Por eso `VisibleServices`
> distingue visibilidad por **opacidad**, no por display.

## Formulario de contacto

- Form: `#main-contact-form` · `method="post"` · `action="sendemail.php"`.
- Campos (todos `required`): `#name`, `#email`, `#message` (textarea).
- Botón: `#main-contact-form button[type="submit"]`.

> 🔬 **Hallazgos:**
>
> - El campo email es `type="text"` (no `type="email"`): sin validación nativa de formato.
> - El envío es **AJAX** a `sendemail.php` (no navega). Los tests mockean ese endpoint.

## Contacto — datos publicados

- Emails (`a[href^="mailto:"]`): `contacto@`, `ventas@`, `reclutamiento@horizonteempresarial.com.mx`
  _(también existe `info@`, no listado en el brief)._
- Teléfonos (`a[href^="tel:"]`): `(01-55) 52-56-44-90` y `(01-55) 52-56-45-02`.
- Dirección: `Baja California # 281 Despacho 304 Col. Ex Hipódromo Condesa C.P. 06170 CDMX`.

## Aviso de Privacidad

- Enlace: `a[data-target="#myModal"]` (texto "Aviso de Privacidad").
- Modal Bootstrap: `#myModal` → contenido en `#myModal .modal-body`.
- Palabras clave presentes: `Derechos HORIZONTE`, `IFAI`, `datos personales`.

> 🔬 **Nota técnica:** `.modal-body` es más alto que el viewport, así que su
> centro geométrico cae fuera de pantalla. El check estricto de visibilidad de
> Serenity (`elementFromPoint`) se aplica sobre el contenedor `#myModal`.

## Hallazgos de SEO / Accesibilidad (oportunidades de mejora)

| Área | Hallazgo                                                                      |
| ---- | ----------------------------------------------------------------------------- |
| SEO  | `<meta name="description">` **vacío** (`content=""`).                         |
| SEO  | **No** hay OG tags (`og:title`, `og:description`, …).                         |
| SEO  | Hay **dos** `<h1>` ("Formulario de Contacto", "Dirección") — debería ser uno. |
| A11y | `image-alt`: imágenes sin texto alternativo (crítico, 2 nodos).               |
| A11y | `aria-required-children`: rol ARIA sin hijos requeridos (crítico, 1 nodo).    |

Estos hallazgos están **documentados y monitoreados** por las suites SEO/A11y
(con baseline para no bloquear por defectos preexistentes, pero sí ante regresiones).
