# CubicApp · Paquete de diseño (Propuesta A)

Diseño aprobado por el cliente: **Propuesta A · Plano técnico** (versión con más navy).
Lienzo original (requiere sesión en claude.ai, solo para personas): https://claude.ai/artifact/W6uPuyDAt3LUzaUF5A6Jyx

## Contenido

| Carpeta | Qué hay |
| --- | --- |
| `screens/` | Capturas de escritorio a 1440 px de ancho. Son la referencia visual. La landing también viene cortada por secciones. |
| `screens/movil/` | Capturas de cada pantalla en el celular, a 390 px de ancho. |
| `html/` | Cada pantalla como HTML estático. Es la fuente de verdad para textos, colores exactos, tamaños, espaciados y radios. Se abren en el navegador, e incluyen las reglas para móvil (`@media (max-width:760px)`). |
| `assets/logos/` | Logotipo horizontal: color (fondos claros), fondo oscuro (sobre navy) y una tinta blanco. |
| `assets/simbolo/` | Símbolo del cubo: color, fondo oscuro y una tinta navy (para la marca de agua del login). |
| `assets/favicon/`, `assets/pwa/` | Favicon (svg, ico, png) y los íconos de la aplicación web. |
| `tokens/` | `cubicapp-tokens.json` (colores, tipografía, espaciado, radios y sombras del sistema de diseño) y la paleta oficial de la marca (`CubicApp_colores.css` y `.json`). |

## Pantallas

| Archivo | Pantalla |
| --- | --- |
| `01-landing` | Landing pública |
| `02-login` | Iniciar sesión |
| `03-registro` | Crear cuenta |
| `04-dashboard` | Panel de control (usuario de una organización) |
| `05-activar-proyectos-planes` | Elegir plan y activar proyectos (dentro de la plataforma) |
| `06-admin` | Resumen del administrador de la plataforma |

Todos los montos, nombres de proyectos y organizaciones son **datos de ejemplo**.
