# CubicApp · Material de diseño (propuesta A, v3)

Este material es el diseño aprobado del sitio web público y de la plataforma de CubicApp. Úsalo como referencia para construir la interfaz en el starter kit de Laravel con React. Todo está en español.

## Contenido

| Carpeta | Qué contiene |
| --- | --- |
| `html/web/` | Las 5 páginas públicas en HTML autónomo. Son la **fuente de verdad** de textos, colores, tamaños, espaciados y estructura. |
| `html/plataforma/` | Las 18 pantallas de la plataforma en HTML autónomo. |
| `screens/escritorio/` | Capturas de página completa a 1440 px de ancho. |
| `screens/movil/` | Capturas de página completa a 390 px de ancho, es decir, cómo debe verse en un teléfono. |
| `assets/` | Logos, símbolo, favicon e íconos de la aplicación web. |
| `tokens/` | Los colores de la marca en JSON y CSS. |

Los HTML ya son responsivos. Cada uno trae en su `<style>` un bloque `@media (max-width:760px)` con las clases `m-*` que describen el comportamiento en móvil. Ábrelos en el navegador y reduce el ancho de la ventana para ver el cambio.

Los HTML los generó una herramienta de diseño, con estilos en línea. Son para leer y medir, no para copiar tal cual al proyecto: hay que reconstruirlos como componentes de React con Tailwind.

## Pantallas

### Sitio web público

| Archivo | Pantalla |
| --- | --- |
| `01-inicio` | Inicio |
| `02-nosotros` | Nosotros |
| `03-como-funciona` | ¿Cómo funciona? |
| `04-contacto` | Contacto |
| `05-faqs` | Preguntas frecuentes (acordeón con buscador) |

### Plataforma

| Archivo | Pantalla |
| --- | --- |
| `01-login`, `02-registro` | Acceso: iniciar sesión y crear cuenta |
| `03-panel-de-control` | Panel de control |
| `04-proyectos` | Lista de proyectos |
| `05-proyectos-filtros` | Lista de proyectos con el panel de filtros abierto |
| `06` a `11` `proyecto-*` | Pestañas del proyecto: Resumen, Certificaciones, Expediente, Organizaciones, Etiquetas e Información |
| `12-carrito` | Carrito de renovación de suscripciones |
| `13-balance` | Balance y movimientos |
| `14-ayuda` | Ayuda |
| `15-ajustes` | Ajustes: notificaciones y seguridad |
| `16-perfil-usuario`, `17-perfil-administrador` | Mi perfil, en la vista de usuario y en la de administrador de la organización |
| `18-admin-plataforma` | Admin de la plataforma. **Pendiente de actualizar:** todavía habla de créditos. |

## Modelo de cobro vigente

No hay créditos. Cada proyecto paga una tarifa mensual en USD, desde USD 24 al mes, con un mínimo de 3 meses. Hay planes Básico y Premium. El usuario tiene un balance a favor que puede usar en el carrito.

## Datos

Todos los montos, nombres, organizaciones y fechas de las pantallas son de ejemplo.
