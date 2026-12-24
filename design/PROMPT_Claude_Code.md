# Prompt para Claude Code · CubicApp, sitio web y plataforma (diseño v4)

> **Antes de usarlo:** sube la carpeta `design/` a la raíz del repositorio en GitHub, en la rama principal o en la rama donde vaya a trabajar Claude Code. Después abre una sesión de Claude Code sobre ese repositorio y pega todo lo que está debajo de la línea.

---

Vamos a construir la interfaz de **CubicApp**. Es una plataforma web multitenant para gestionar cubicaciones de obras de construcción: proyectos, certificaciones, adendas, expediente, organizaciones participantes y pagos. El proyecto parte del **starter kit oficial de Laravel con React**: Inertia, React, TypeScript, Tailwind CSS 4 y shadcn/ui.

## Objetivo de esta fase

Que el sitio web público y la plataforma queden **iguales al diseño aprobado** en diseño y en contenido, en escritorio y en móvil. **No implementes lógica de negocio nueva**: proyectos reales, cobros, multitenancy, roles o importación de Excel vienen después.

- **Datos de ejemplo:** todos salen de un solo archivo, `resources/js/data/demo.ts`, con tipos de TypeScript, para cambiarlos fácilmente por datos reales más adelante.
- **Login y registro:** ya funcionan en el kit. **Conserva su lógica** (formularios, validación, rutas, Inertia) y cambia solo la presentación.
- **Comportamiento permitido**, solo en estado local de React:
  - abrir y cerrar el menú móvil, los desplegables y el panel de filtros;
  - cambiar pestañas;
  - el acordeón y el buscador de preguntas frecuentes;
  - marcar y desmarcar casillas e interruptores;
  - en el carrito, cambiar el período y recalcular los totales.
- **Botones y enlaces sin backend:** déjalos visibles, con `href="#"` o sin acción, y un comentario `// TODO(fase-2)`.
- **Librerías:** no agregues ninguna nueva salvo las fuentes. Usa lo que trae el kit: shadcn/ui, `lucide-react` y Tailwind.

## Si el repositorio ya tiene una versión anterior

Puede que ya exista una versión anterior de este diseño. Revisa qué hay antes de empezar y actualízalo a esta versión, sin rehacer lo que ya coincide.

- **Fase 1** (landing con planes, dashboard con créditos, `proyectos/activar`): reemplaza esas páginas y elimina `proyectos/activar` y su ruta.
- **Diseño v3** (con las páginas `balance` y ajustes de la v3 ya construidas), estos son los cambios de la v4:
  - el menú lateral queda Panel de control, Proyectos, Usuarios, Facturación, Ayuda y Ajustes;
  - `/balance` desaparece y pasa a ser la pestaña Balance de `/facturacion`; agrega un redirect de `/balance` a `/facturacion`;
  - Usuarios y Facturación son pantallas nuevas;
  - el avatar abre un menú con Perfil y Cerrar sesión;
  - la organización de ejemplo es «Constructora Apólito, S.R.L.» (iniciales CA);
  - cambian el Panel de control, el panel de filtros, el Carrito, Mi perfil, Ayuda y Ajustes: compáralos con su HTML y ajusta.
- El modelo de cobro vigente es una tarifa mensual en USD por proyecto, desde USD 24 al mes con un mínimo de 3 meses, comprada por trimestres con descuento por plazo, con planes Básico y Premium. El saldo a favor se llama «créditos» solo dentro de Facturación, como en el diseño; no uses esa palabra en otras pantallas.
- La excepción es `/admin`: si ya existe, no lo toques en esta fase.

## Material de referencia: carpeta `design/`

Lee primero `design/README.md`. Para cada pantalla tienes tres referencias:

1. **`design/html/<web|plataforma>/<pantalla>.html`**: la fuente de verdad para textos (copia el español literal, con tildes y signos), colores hex, tamaños de letra, pesos, espaciados, radios, sombras, íconos (SVG en línea) y estructura. **Léelo completo antes de construir cada pantalla.**
2. **`design/screens/escritorio/...jpg`**: cómo debe verse a 1440 px.
3. **`design/screens/movil/...jpg`**: cómo debe verse a 390 px.

El comportamiento móvil está descrito en el bloque `@media (max-width:760px)` de cada HTML, con las clases `m-*`. Tradúcelo a utilidades responsivas de Tailwind (`max-md:` o el orden `md:` habitual). El punto de corte es 760 px; usa `md` (768 px), que está suficientemente cerca.

Los logos, el favicon y los íconos de la aplicación web están en `design/assets/`. Los colores están en `design/tokens/`.

## Rutas y páginas

Revisa la estructura real del kit (`resources/js/pages`, `resources/js/layouts`, `resources/js/components`, `routes/web.php`, `routes/auth.php`, `routes/settings.php`) antes de crear archivos.

### Sitio web público (sin autenticación, layout público)

| Diseño | Página | Ruta |
| --- | --- | --- |
| `web/01-inicio` | `welcome` (reemplázala) | `/` |
| `web/02-nosotros` | Nueva: `public/nosotros` | `/nosotros` |
| `web/03-como-funciona` | Nueva: `public/como-funciona` | `/como-funciona` |
| `web/04-contacto` | Nueva: `public/contacto` | `/contacto` |
| `web/05-faqs` | Nueva: `public/preguntas-frecuentes` | `/preguntas-frecuentes` |

### Acceso

| Diseño | Página | Ruta |
| --- | --- | --- |
| `plataforma/01-login` | `auth/login` | `/login` |
| `plataforma/02-registro` | `auth/register` | `/register` |

Las pestañas «Iniciar sesión» y «Crear cuenta» son enlaces entre `/login` y `/register`.

**Registro:** el kit trae un solo campo `name`. Por ahora junta nombre y apellido en `name` al enviar y no agregues migraciones. Deja la organización solo en el formulario, con un `TODO(fase-2)`.

Las demás pantallas de autenticación del kit (recuperar contraseña, restablecerla, verificar correo, confirmar contraseña) usan el mismo layout dividido, para que no queden con el aspecto por defecto.

### Plataforma (con `auth`, layout de la aplicación)

| Diseño | Página | Ruta |
| --- | --- | --- |
| `03-panel-de-control` | `dashboard` | `/dashboard` |
| `04-proyectos` y `05-proyectos-filtros` | Nueva: `proyectos/index`. El panel de filtros es un `Sheet` lateral que abre el botón «Filtros». | `/proyectos` |
| `06-proyecto-resumen` | Nueva: `proyectos/resumen` | `/proyectos/{id}`, que redirige a `/proyectos/{id}/resumen` |
| `07` a `11` | Nuevas: `proyectos/certificaciones`, `expediente`, `organizaciones`, `etiquetas`, `informacion` | `/proyectos/{id}/<pestaña>` |
| `12-carrito` | Nueva: `carrito` | `/carrito` |
| `13-usuarios` | Nueva: `usuarios/index` | `/usuarios` |
| `14-usuarios-roles` | Nueva: `usuarios/roles` | `/usuarios/roles` |
| `15-usuarios-invitaciones` | Nueva: `usuarios/invitaciones` | `/usuarios/invitaciones` |
| `16-facturacion-balance` | Nueva: `facturacion/balance` | `/facturacion` |
| `17-facturacion-historial` | Nueva: `facturacion/historial` | `/facturacion/historial` |
| `18-ayuda` | Nueva: `ayuda` | `/ayuda` |
| `19-ajustes` | Nueva: `ajustes` | `/ajustes` |
| `20` y `21` perfil | Nueva: `perfil` | `/perfil` |

- **Usuarios y Facturación:** cada una comparte un layout con su título y su barra de pestañas, que son enlaces de Inertia, como en el proyecto.
- **Pestañas del proyecto:** comparten un layout de proyecto (migas, título, insignia de estado, datos del contrato, botón naranja «Ir a Relación Valorada» y la barra de pestañas). Cada pestaña es un enlace de Inertia.
- **Mi perfil:** las vistas de usuario y de administrador de la organización son la misma página. Muestra la de administrador con una variable `esAdmin` en los datos de ejemplo, con un `TODO(fase-2)` para leerla del rol real.
- **Ajustes del kit:** conserva funcionando `settings/profile` y `settings/password`. Aplícales el nuevo estilo a través de los layouts y enlaza «Cambiar contraseña», en la sección Seguridad de `/ajustes`, a `settings/password`.
- **Cerrar sesión:** en el menú del avatar usa la acción de logout que ya trae el kit.
- **Admin de la plataforma** (`22-admin-plataforma`): si `/admin` no existe, constrúyelo según el diseño con su propio layout y `// TODO(fase-2): middleware de rol superadmin`. Ese diseño se va a revisar; no inventes cambios.

## Sistema de diseño

### Colores

Defínelos en `resources/css/app.css`, dentro de `@theme` de Tailwind 4, y conecta las variables de shadcn (`--primary`, `--sidebar`, `--ring`, etc.) a la marca. Solo hay tema claro: desactiva o ignora el modo oscuro del kit.

| Token | Hex | Uso |
| --- | --- | --- |
| `navy` | `#0B2A5B` | Color principal: barra lateral, encabezado y pie del sitio, títulos, botones primarios |
| `azul-cubo` | `#0A84FF` | Gráficos, barras de progreso e íconos. **Nunca** como fondo de botón con texto blanco |
| `naranja` | `#FF8A00` | Llamados a la acción, con texto `#0B2A5B` encima; contadores |
| `gris` | `#5B6575` | Texto secundario |
| `hielo` | `#EAF1FA` | Secciones suaves y encabezados de tabla |
| `superficie` | `#F6F9FD` | Fondo de las páginas internas |
| `borde` | `#D9E0EA` | Bordes de tarjetas y campos |
| `enlace` | `#0066CC` (hover `#0052A3`) | Enlaces y el ítem activo del menú lateral |
| `azul-sobre-oscuro` | `#4DB2FF` | Texto e íconos azules sobre navy |
| `claro-sobre-navy` | `#C9D6EA` | Texto secundario sobre navy |

**Estados** (texto y fondo):
- éxito `#17692F` / `#E6F4EA`;
- alerta `#8A5A00` / `#FFF4D6`;
- error `#C62828` / `#FDECEC`;
- naranja `#9A5200` / `#FFF1DE`.

### Tipografía, forma y motivo

**Tipografía:**
- **Poppins** (500 y 700) para títulos y cifras grandes.
- **Inter** (400, 500, 600 y 700) para toda la interfaz.
- Reemplaza la fuente que trae el kit; cárgalas con `@fontsource` o con Google Fonts.
- Usa `font-variant-numeric: tabular-nums` en montos, porcentajes y tablas.
- Formato de cifras: `$ 52,850,000.00`, `USD 1,200.00`, `78.9 %`.

**Forma:**
- Radios de 6 px (insignias), 10 px (botones y campos), 16 px (tarjetas) y 24 px (bloques grandes).
- Sombra de tarjeta: `0 1px 2px rgba(11,42,91,.06), 0 1px 3px rgba(11,42,91,.08)`.
- Sombra elevada: `0 8px 24px rgba(11,42,91,.12)`.

**Motivo:** la cuadrícula de plano, con líneas de 1 px cada 32 px: `rgba(77,178,255,.10)` sobre navy y `#E3EAF4` sobre `#F6F9FD`. Hazla una utilidad reutilizable (`.grid-navy` y `.grid-bg`).

**Marca:**
- Copia los SVG a `public/brand/`.
- Reemplaza `AppLogo` y `AppLogoIcon` del kit: logotipo horizontal para fondo oscuro sobre navy y logotipo a color sobre fondos claros.
- Reemplaza el favicon, el `apple-touch-icon` y los íconos de la aplicación web con los de `design/assets/`.
- El nombre de la app es `CubicApp` (en `.env.example` y en `config/app.php`), con `lang="es"`.

**Íconos:** usa `lucide-react` con trazo de 1.8 a 2, eligiendo el equivalente más cercano al SVG del diseño.

## Componentes que conviene crear

Antes de las páginas, crea estos componentes reutilizables:

- **`PublicLayout`**:
  - encabezado blanco con logo y menú (Inicio, Nosotros, Recursos ▾ con ¿Cómo funciona?, Videos y Contacto, y FAQs);
  - botones «Iniciar sesión» y «Crear cuenta»;
  - menú hamburguesa en móvil;
  - pie navy con Enlaces, Recursos, Contáctanos y Síguenos, más la línea legal.
- **`AuthSplitLayout`**:
  - mitad izquierda navy con la cuadrícula;
  - mitad derecha con la cuadrícula clara, el símbolo navy grande difuminado, la línea naranja entre las dos mitades y la tarjeta del formulario.
  - En móvil, la mitad navy se compacta arriba.
- **`AppLayout`**, a partir del layout con barra lateral del kit:
  - barra lateral navy con logo, selector de organización («Constructora Apólito, S.R.L.»), menú (Panel de control, Proyectos, Usuarios, Facturación, Ayuda y Ajustes) y la tarjeta de suscripciones por vencer que lleva a `/carrito`;
  - barra superior blanca con idioma, ayuda, notificaciones (contador), carrito (contador) y avatar. El avatar abre un `DropdownMenu` con el nombre y el correo, «Perfil» (lleva a `/perfil`) y «Cerrar sesión». En `03-panel-de-control` se ve abierto; por defecto va cerrado.
  - **En móvil** hay una sola barra navy con logo, notificaciones, carrito, avatar y botón de menú, y la barra blanca se oculta.
- **`PageTitle`**: ícono en un cuadro navy, título, subtítulo y acciones a la derecha. En móvil, las acciones bajan.
- **`StatCard`**, **`StatusBadge`**, **`ProgressBar`**, **`FilterChip`** y **`SectionCard`**: tarjeta con encabezado y acciones. En móvil, las acciones van de dos en dos.
- **`ResponsiveTable`**: en escritorio es una tabla normal con encabezado hielo. **En móvil cada fila se vuelve una tarjeta**: la primera celda es el título y cada celda siguiente es una fila «etiqueta · valor». Debe permitir ocultar columnas en móvil (en Certificaciones se ocultan las tres columnas de días) y celdas de texto que ocupen todo el ancho.
- **`ProjectLayout`**: encabezado del proyecto y pestañas. En móvil, las pestañas se desplazan horizontalmente.
- **`TabbedPage`**: título con ícono y barra de pestañas con subrayado naranja, para Usuarios y Facturación.
- **`Pagination`**: botones numerados con anterior y siguiente, como en Usuarios e Historial de compras.

## Comportamiento en móvil (390 px)

Compáralo siempre con `design/screens/movil/`.

- **Indicadores:** van uno por fila, salvo los indicadores pequeños de Usuarios e Invitaciones, que van de dos en dos.
- **Grillas de tarjetas:** pasan a una columna.
- **Tablas:** se muestran como tarjetas (`ResponsiveTable`). No debe quedar desplazamiento horizontal en ninguna página, salvo la barra de pestañas del proyecto.
- **Botones de estado en Proyectos:** se acomodan en filas de tres.
- **Panel de filtros:** ocupa toda la pantalla, con «Limpiar filtros» fijo abajo.
- **Matriz de permisos** (Roles y permisos): puede desplazarse en horizontal dentro de su tarjeta; es la otra excepción a la regla de no tener desplazamiento horizontal.
- **Etiquetas:** el nombre del parámetro y los botones de editar y borrar van en una línea, y el selector de valor debajo, a todo el ancho.
- **Información del proyecto:** el valor va debajo del nombre del campo.

## Página por página

Construye cada pantalla leyendo su HTML. Estos son los puntos que más importan:

- **Inicio:**
  - héroe «Gestión y control de cubicaciones de obras»;
  - 6 funcionalidades;
  - banda de la relación valorada;
  - bloque «Empieza gratis» con la tarifa «Desde USD 24 al mes por proyecto»;
  - videos y espacio de anuncios.
- **Preguntas frecuentes:** 19 preguntas en un acordeón con buscador que filtra por texto. La primera aparece abierta.
- **Panel de control:**
  - barra de filtros: botón «Filtros», chips de filtros activos, «2 filtros más» desplegable, «Limpiar filtros» y, a la derecha, «Exportar» desplegable;
  - 4 indicadores, cada uno con su color de fondo (azul, verde, azul claro y naranja) y el ícono a la derecha;
  - gráfico de certificación mensual y acumulada con dos ejes (SVG en línea, como en el diseño; si el kit ya trae el componente de gráficos de shadcn con Recharts puedes usarlo);
  - donut con 6 estados y sus porcentajes sobre cada segmento;
  - avance físico (verde) y financiero (naranja);
  - actividad reciente.
- **Proyectos:** buscador, botones «Filtros (4)», «Nuevo proyecto» y «Exportar», árbol de departamentos, botones de estado con contadores, franja informativa y tabla.
- **Panel de filtros:** secciones Generales, Pagos de certificaciones (fecha de pago desde y hasta) y Etiquetas / parámetros, con los filtros activos como chips. No hay botón «Aplicar»: los filtros se aplican al momento.
- **Usuarios:** indicadores, «Invitar usuario» desplegable, buscador, filtros por estado y rol, selector de columnas, descarga, tabla con avatar, rol y estado, y paginación.
- **Roles y permisos:** lista de roles a la izquierda y, a la derecha, el detalle del rol con la matriz de permisos (Ver, Crear, Editar, Eliminar, Administrar) agrupada por módulo. El Administrador es rol del sistema: Editar y Eliminar van deshabilitados y la matriz es de solo lectura.
- **Invitaciones:** indicadores, filtros y tabla con Reenviar y Cancelar.
- **Facturación:** Balance (balance disponible, créditos sin usar y utilizados, y movimientos) e Historial de compras (total comprado, compras completadas, ahorro por plazo y tabla con método de pago, estado y comprobante en PDF).
- **Pestañas del proyecto:** copia los datos de ejemplo exactos de cada HTML. En Etiquetas, el desplegable de «Tipo de proyecto» muestra opciones bloqueadas por estar en uso.
- **Carrito:** el período se elige en trimestres (2, 3 o 4 trimestres, es decir 6, 9 o 12 meses) y cambia el descuento (10, 15 y 20 %); recalcula subtotales, ahorro y total. El resumen (subtotal sin descuento, ahorro total y total a pagar) va dentro de la tarjeta del carrito; debajo, la tarjeta de ahorro por período y el botón «Proceder al pago». Incluye el aviso «Deshacer».
- **Mi perfil:** en la vista de usuario, los datos de la organización son de solo lectura, con el aviso de que solo los administradores pueden editarlos. En la de administrador aparecen los botones de editar y «Cambiar» y «Quitar logo».

## Forma de trabajo

1. Trabaja en una rama nueva, `diseno-v4`, con un commit por etapa:
   1. tokens, fuentes y marca;
   2. layouts y componentes base;
   3. sitio público;
   4. acceso;
   5. panel y proyectos;
   6. pestañas del proyecto;
   7. carrito, usuarios, facturación, ayuda, ajustes y perfil;
   8. revisión en móvil.
2. Al terminar cada etapa, ejecuta `npm run build`, `npm run types` y `npm run lint` (los scripts que tenga el kit) y corrige los errores.
3. Si el entorno puede levantar la aplicación (`composer run dev` o `php artisan serve` con `npm run dev`), toma capturas a 1440 px y a 390 px con Playwright y compáralas con `design/screens/`. Corrige lo que difiera en textos, colores, espaciados o estructura. Si no puede, revisa contra el HTML de cada pantalla.
4. Al final, abre un pull request con:
   - la lista de páginas y rutas creadas;
   - lo que quedó con `TODO(fase-2)`;
   - cualquier diferencia con el diseño que no hayas podido resolver.

**No inventes textos, secciones ni pantallas que no estén en el diseño.** Si algo del diseño choca con el kit, conserva el diseño y explícalo en el pull request.
