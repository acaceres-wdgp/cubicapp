# Prompt para Claude Code · CubicApp, ajustes para móvil

> Antes de usarlo: reemplaza la carpeta `design/` del proyecto por la de este zip. Trae el HTML de referencia actualizado, con las reglas para móvil, y las capturas nuevas en `design/screens/movil/`. Después pega en Claude Code todo lo que está debajo de la línea.

---

Las pantallas de CubicApp se ven mal en el celular. Hay que ajustarlas para que en anchos de **760 px o menos** se vean como las capturas de `design/screens/movil/` (tomadas a 390 px). **La versión de escritorio no cambia.** Es solo diseño responsive: no toques la lógica, las rutas ni la autenticación.

## Referencias

- **`design/screens/movil/<pantalla>.png`**: cómo debe verse cada pantalla en el celular.
- **`design/html/<pantalla>.html`**: ya incluye las reglas para móvil. Están en el `<style>` del `<head>`, dentro de `@media (max-width:760px)`, con clases que empiezan por `m-`. Ábrelo en el navegador y reduce el ancho para comparar. Úsalo como guía de qué cambia; en el proyecto tradúcelo a clases de Tailwind (`max-md:`, `md:`, etc.), **no copies las clases `m-`**.

## Cambios por pantalla

### Landing (`/`)

- **Encabezado:**
  - ocultar los enlaces del menú y el botón «Iniciar sesión»;
  - dejar el logo (28 px de alto), el botón naranja con el texto corto «Crear cuenta» y un botón de menú (ícono hamburguesa) de 44×44 px con borde azul claro;
  - todo en una sola fila.
- **Menú móvil:** el botón hamburguesa abre un panel desplegable con Funcionalidades, Cómo empezar, Videos e Iniciar sesión. Es el único comportamiento nuevo que permitimos.
- **Héroe:**
  - padding de 56 px arriba y abajo y 16 px a los lados;
  - título a 36 px con interlineado 1.1;
  - los dos botones a ancho completo, uno debajo del otro.
- **Tarjeta del proyecto de ejemplo:** padding de 20 px; los 3 indicadores pasan a **una columna**, cada uno en una fila con la etiqueta a la izquierda y el valor a la derecha.
- **Secciones** (Funcionalidades, Empieza gratis, Videos): padding de 56 px arriba y abajo y 16 px a los lados; títulos `h2` a 28 px.
- **Funcionalidades:** cada tarjeta se vuelve horizontal: el ícono en una columna de 48 px a la izquierda, y el título (17 px) y el texto a la derecha; padding de 18 px.
- **Empieza gratis:** tarjetas de los pasos con padding de 20 px. En la franja navy, el campo de correo y el botón ocupan el ancho completo.

### Login y Registro (`/login`, `/register`)

- **Panel navy:** pasa a ser un **encabezado compacto** arriba, solo con el logo y el título a 26 px. Oculta el párrafo, las filas de organizaciones de ejemplo y el eslogan. Padding de 20 px arriba, 16 px a los lados y 24 px abajo.
- **Línea naranja:** de vertical pasa a **horizontal**, de 5 px, en el borde superior de la zona del formulario.
- **Zona del formulario:** padding de 28 px arriba, 16 px a los lados y 40 px abajo, con el contenido alineado arriba. El símbolo de agua grande baja a unos 300 px de ancho.
- **Tarjeta:** padding de 24 px arriba y abajo y 20 px a los lados, radio de 20 px, título a 24 px.
- **Pantalla completa:** que ocupe al menos el 100 % de la altura de la pantalla.

### Layout de la app: Dashboard, Activar proyectos y Admin

- **Barra lateral navy:** se convierte en una **barra superior** de una fila, con padding de 12×16 px. Lleva el logo a la izquierda y el botón de menú hamburguesa a la derecha. En el admin va también una etiqueta naranja corta «Admin» junto al logo, en lugar de «Administración de la plataforma».
- El resto de la barra (selector de organización, navegación, proyectos y usuario) se abre en un panel lateral al tocar el menú. Usa el `Sheet` o el comportamiento móvil que ya trae el sidebar del starter kit.
- **Contenido:** padding de 20 px arriba, 16 px a los lados y 32 px abajo; separación de 16 px; títulos `h1` a 24 px.
- **Encabezado de cada página:**
  - el título ocupa el ancho completo;
  - los botones se reparten en filas de 40 px de alto con letra de 13 px;
  - en el admin, el buscador va a ancho completo.
- **Indicadores:** grilla de **2 columnas**, separación de 10 px, padding de 14 px y valor a 19 px. Si queda uno solo en la última fila, ocupa las 2 columnas.
- **Tablas** (proyectos en el dashboard, proyectos importados en activar, organizaciones en el admin): en el celular **se convierten en tarjetas apiladas**. Se oculta el encabezado. La primera celda (el nombre) va como título de la tarjeta. Cada dato siguiente va en una fila, con su etiqueta en gris a la izquierda y el valor a la derecha. Hazlo con un componente reutilizable, por ejemplo `ResponsiveTable` o `DataList`, para no duplicar los datos.
- En Activar proyectos, el selector Básico/Premium se queda en la fila «Plan» de cada tarjeta y sigue recalculando el resumen.

## Criterios de aceptación

- A 390 px, ninguna de las 6 páginas tiene desplazamiento horizontal: el ancho del contenido es igual al de la pantalla.
- Cada pantalla se parece a su captura en `design/screens/movil/`.
- A 1440 px, nada cambió respecto a la versión de escritorio.
- Las áreas táctiles (botones, menú, pestañas) miden al menos 44 px.
- La compilación, la verificación de tipos y el linter pasan sin errores.

## Forma de trabajar

Propón primero un plan corto (componentes y layouts que vas a tocar) y espera mi visto bueno. Después haz un commit por cada grupo:

1. landing;
2. autenticación;
3. layout de la app con el dashboard;
4. activar proyectos;
5. admin.

Al terminar cada uno, revisa a 390 px y a 1440 px.
