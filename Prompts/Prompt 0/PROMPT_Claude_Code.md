# Prompt para Claude Code · CubicApp, fase 1: diseño y contenido

> Antes de usarlo: copia la carpeta `design/` a la raíz del proyecto Laravel. Después pega en Claude Code todo lo que está debajo de la línea.

---

Vamos a construir la interfaz de **CubicApp**, una plataforma web multitenant para gestionar cubicaciones de obras de construcción: partidas, metrados, adendas, aprobaciones y pagos. Participan contratistas, supervisión y entidades contratantes.

El proyecto parte del **starter kit oficial de Laravel con React** (Inertia + React + TypeScript + Tailwind CSS 4 + shadcn/ui).

## Objetivo de esta fase

Que cada página del starter kit quede **igual al diseño aprobado**, en diseño y en contenido. **No implementes funcionalidad nueva.** La lógica de negocio (proyectos, créditos, multitenancy, roles, importación de Excel) la haremos después, poco a poco.

- Usa datos de ejemplo estáticos, desde un solo archivo de datos de prueba.
- El login y el registro del starter kit ya funcionan. **Conserva su lógica** (formularios, validación, rutas, Inertia) y cambia solo la presentación.
- Botones y enlaces sin backend: déjalos visibles, con `href="#"` o sin acción, y un comentario `// TODO(fase-2)`.

## Material de referencia (carpeta `design/` en la raíz)

Lee primero `design/README.md`. Para cada pantalla tienes dos referencias:

1. **`design/html/<pantalla>.html`**: la fuente de verdad para textos (copia el español literal), colores hex, tamaños de letra, espaciados, radios, sombras y estructura. Léelo completo antes de construir cada página.
2. **`design/screens/<pantalla>.png`**: cómo debe verse. La landing también viene en 4 capturas, una por sección (`01-landing-1-hero.png`, etc.).

Los logos y el favicon están en `design/assets/`, y los tokens del sistema de diseño en `design/tokens/cubicapp-tokens.json`.

## Qué página del starter kit corresponde a cada diseño

Revisa la estructura real del kit (`resources/js/pages`, `resources/js/layouts`, `resources/js/components`, `routes/web.php`) y aplica esto:

| Diseño | Página del kit | Ruta |
| --- | --- | --- |
| `01-landing` | La página de bienvenida (`welcome`) | `/` |
| `02-login` | `auth/login` | `/login` |
| `03-registro` | `auth/register` | `/register` |
| `04-dashboard` | `dashboard` | `/dashboard` |
| `05-activar-proyectos-planes` | **Nueva**: `proyectos/activar` | `/proyectos/activar` (con `auth`) |
| `06-admin` | **Nueva**: `admin/dashboard`, con su propio layout | `/admin` (con `auth` por ahora; deja `// TODO(fase-2): middleware de rol superadmin`) |

Las demás pantallas del kit (recuperar contraseña, verificar correo, ajustes del perfil) deben heredar el nuevo estilo a través de los layouts y los tokens, para que no queden con el aspecto por defecto. No hace falta rediseñarlas a mano.

## Sistema de diseño

**Colores.** Defínelos como variables en `resources/css/app.css`, dentro de `@theme` de Tailwind 4, y conecta las variables de shadcn (`--primary`, `--sidebar`, etc.) a la marca:

| Token | Hex | Uso |
| --- | --- | --- |
| `navy` | `#0B2A5B` | Color principal: barras laterales, encabezado de la landing, texto de títulos, botones primarios dentro de la app |
| `azul-cubo` | `#0A84FF` | Gráficos, barras de progreso e íconos. **No** como fondo de botón con texto blanco (no cumple el contraste) |
| `naranja-volumen` | `#FF8A00` | Llamados a la acción sobre navy (texto `#0B2A5B` encima), insignias y el mes en curso en los gráficos |
| `gris-tecnico` | `#5B6575` | Texto secundario |
| `hielo` | `#EAF1FA` | Secciones suaves y encabezados de tabla |
| `superficie` | `#F6F9FD` | Fondo de las páginas internas |
| `borde` | `#D9E0EA` | Bordes de tarjetas y campos |
| `enlace` | `#0066CC` (hover `#0052A3`) | Enlaces y el ítem activo de la barra lateral |
| `azul-sobre-oscuro` | `#4DB2FF` | Texto e íconos azules sobre navy |
| `texto-claro-sobre-navy` | `#C9D6EA` | Texto secundario sobre navy |
| Estados | éxito `#17692F` / `#E6F4EA` · alerta `#8A5A00` / `#FFF4D6` · error `#C62828` / `#FDECEC` · naranja texto `#9A5200` / `#FFF1DE` | Insignias de estado |

**Tipografía.** Poppins (500 y 700) para títulos y cifras grandes de la landing; Inter (400, 500 y 600) para toda la interfaz. Cárgalas con `@fontsource` o Google Fonts. Usa `font-variant-numeric: tabular-nums` en montos, porcentajes y tablas. Formato de cifras: `RD$ 184.5 M`, `58.4 %`.

**Forma.** Radios de 6 (insignias), 10 (botones y campos), 16 (tarjetas) y 24 px (bloques grandes). Grilla de 4 px. Sombra de tarjeta `0 1px 2px rgba(11,42,91,.06), 0 1px 3px rgba(11,42,91,.08)`; sombra elevada `0 8px 24px rgba(11,42,91,.12)`.

**Motivo.** La cuadrícula de plano: líneas de 1 px cada 32 px, `rgba(77,178,255,.10)` sobre navy y `#E3EAF4` sobre `#F6F9FD`. Créala como una utilidad reutilizable.

**Marca.** Copia los SVG a `public/brand/`. Reemplaza `AppLogo` y `AppLogoIcon` del kit: usa el logotipo horizontal para fondo oscuro en las barras navy y el símbolo cuando la barra está colapsada. Reemplaza el favicon, `apple-touch-icon` y los íconos de la app web con los de `design/assets/`. El nombre de la app es `CubicApp` (en `.env` y en `config/app.php`), en español, con `lang="es"`.

**Íconos.** Usa `lucide-react`, que ya viene en el kit, con trazo de 1.8 a 2.

## Página por página

### 01 · Landing (`/`)

Secciones en este orden:

1. **Encabezado navy:** logo para fondo oscuro; enlaces Funcionalidades, Cómo empezar y Videos; botón «Iniciar sesión» y botón naranja «Crear cuenta gratis».
2. **Héroe navy** con la cuadrícula de plano:
   - insignia naranja clara;
   - el título «De la medición a la certificación, en un solo lugar.», con la segunda parte en `#4DB2FF`;
   - un párrafo y dos botones;
   - una línea sobre el registro sin suscripción;
   - a la derecha, una tarjeta blanca con el proyecto de ejemplo: 3 indicadores y la curva de ejecución física y financiera en SVG.
3. **Funcionalidades:** 6 tarjetas, cada una con el ícono dentro de un cuadro navy.
4. **Empieza gratis**, sobre fondo hielo: los 3 pasos (el tercero en una tarjeta navy) y una franja navy con un campo de correo y el botón naranja. **La landing no muestra planes ni precios.**
5. **Videos**, sobre navy: el texto y un espacio de video 16:9 con el botón de reproducir naranja.
6. Espacio para anuncios (borde discontinuo).
7. **Pie de página navy.**

Los enlaces del menú hacen scroll a cada sección. Los botones de registro llevan a `/register`.

### 02 · Login y 03 · Registro (`/login`, `/register`)

Crea un layout de autenticación dividido en dos mitades:

- **Mitad izquierda, navy** con la cuadrícula:
  - el logo para fondo oscuro;
  - el título «Cada cubicación, trazable de punta a punta.» (la segunda parte en azul claro);
  - un párrafo;
  - 2 filas de ejemplo de organizaciones y roles;
  - el eslogan abajo.
- **Mitad derecha:**
  - fondo con la cuadrícula clara;
  - el **símbolo navy grande, difuminado y casi transparente** en la esquina inferior derecha, y otro pequeño arriba a la izquierda;
  - una **línea naranja de 6 px** en el borde que separa las dos mitades;
  - el formulario dentro de una **tarjeta blanca** con radio de 24 px y sombra.
- **Pestañas** en la tarjeta: «Iniciar sesión» y «Crear cuenta». Son enlaces entre `/login` y `/register`.
- **Campos del login:** correo, contraseña con «¿La olvidaste?», «Mantener la sesión iniciada» y el botón navy «Entrar».
- **Campos del registro:** nombre y apellido en una fila, correo, contraseña, organización (opcional), aceptación de términos y el botón navy «Crear cuenta».

**Ojo con el registro:** el kit trae un solo campo `name`. Por ahora junta nombre y apellido en `name` al enviar, y no agregues migraciones. Guarda la organización solo en el formulario, con un `TODO(fase-2)`. En móvil, la mitad navy se oculta o se compacta arriba.

### 04 · Dashboard (`/dashboard`)

Personaliza el layout de la app (con la barra lateral del kit).

**Barra lateral navy:**
- el logo;
- un selector de organización (avatar naranja con iniciales y «3 más»);
- la navegación: Panel (activo, fondo `#0066CC`), Notificaciones (contador naranja), Créditos, Perfil y ajustes;
- la sección PROYECTOS con un botón «+», los grupos desplegables y sus proyectos (punto azul);
- «Pendientes de activación» (contador) y «Archivados».

**Contenido**, sobre fondo `#F6F9FD`:
- el título y una línea de contexto;
- los botones Filtros, Importar desde Excel y Nueva plantilla (navy);
- etiquetas de los filtros activos;
- **5 indicadores**: monto contractual, cubicado, adendado, ejecución física (barra azul) y financiera (barra naranja);
- el gráfico de barras «Cubicado acumulado vs. programado», en SVG o con Recharts si ya está en el kit (no agregues librerías de gráficos);
- la **tarjeta navy de Créditos**: saldo, barra de uso, aviso de pendientes y el botón naranja «Activar 2 proyectos», que lleva a `/proyectos/activar`;
- la tabla de proyectos con encabezado hielo e insignias de estado.

Los breadcrumbs del kit pueden quedarse si no estorban al diseño.

### 05 · Activar proyectos y planes (`/proyectos/activar`)

Usa el mismo layout que el dashboard, con «Pendientes de activación» activo en la barra lateral.

- Breadcrumb, título y una línea explicativa.
- **3 tarjetas:** Básico (blanca), Premium (navy, con insignia «Recomendado») y «¿Cómo se calculan?» (hielo). Los beneficios por definir se quedan como `[Funcionalidad premium a definir]`.
- **Tabla de proyectos importados**, cada uno con un selector Básico/Premium y sus créditos. El selector puede cambiar el plan en estado local de React y recalcular el resumen: es el único comportamiento que permitimos en esta fase.
- **Resumen navy:** créditos necesarios, saldo y saldo después de activar. Botón naranja «Activar 2 proyectos», sin acción, y un enlace «Comprar más créditos».

### 06 · Admin (`/admin`)

Crea un layout propio para el admin, con barra lateral navy:
- el logo;
- la etiqueta naranja «Administración de la plataforma»;
- la navegación: Resumen, Organizaciones, Usuarios, Proyectos, Créditos y pagos, Planes y tarifas, Anuncios, Unidades y hojas de soporte, Auditoría, Ajustes;
- el usuario abajo.

**Contenido:**
- título, buscador y botón navy «Asignar créditos»;
- 5 indicadores (el primero en tarjeta navy);
- la tabla «Organizaciones (tenants)», con encabezado hielo, filtros Todas / Con saldo bajo / Suspendidas e insignias de estado;
- la tarjeta navy «Compras de créditos recientes»;
- la tarjeta «Espacios de anuncio».

## Cómo organizar el código

- **Componentes reutilizables** en `resources/js/components/cubicapp/`, por ejemplo `StatCard`, `StatusBadge`, `CreditsCard`, `BlueprintGrid`, `PlanCard`, `SectionEyebrow` y `BrandLogo`. Usa los componentes de shadcn del kit (Button, Input, Card, Table, Badge) con variantes de la marca antes de crear componentes nuevos.
- **Datos de ejemplo** en `resources/js/data/mock.ts`, tipados: proyectos, organizaciones, indicadores, compras de créditos y proyectos pendientes. Ningún dato quemado dentro de los componentes de página.
- **Diseño adaptable a móvil**: la barra lateral se colapsa (el kit ya lo soporta), las grillas pasan a una columna y las tablas anchas se desplazan dentro de su caja.
- **Accesibilidad**: contraste AA (sigue las reglas de color de arriba), `label` en cada campo, `aria-label` en los botones que solo tienen ícono y `alt` en los logos.
- No agregues dependencias salvo las fuentes (`@fontsource/*`) si hacen falta.

## Forma de trabajar

1. Inspecciona el kit y propónme un plan corto: archivos que vas a crear o modificar, y cómo vas a mapear los tokens a las variables de shadcn. **Espera mi visto bueno.**
2. Implementa en este orden, con un commit por paso:
   1. tokens, fuentes, logos y favicon;
   2. la landing;
   3. el layout de autenticación, el login y el registro;
   4. el layout de la app y el dashboard;
   5. activar proyectos;
   6. el layout del admin y el admin.
3. Al terminar cada página, ejecuta `npm run types` (o `tsc --noEmit`), `npm run lint` y `npm run build`, compara contra la captura y la referencia HTML, y dime qué diferencias quedaron.
4. Si algo del kit choca con el diseño, prevalece el diseño, salvo que rompa la autenticación. En ese caso pregúntame.

## Criterios de aceptación

- `/`, `/login`, `/register`, `/dashboard`, `/proyectos/activar` y `/admin` se ven como sus capturas a 1440 px, con los textos en español idénticos a los del HTML de referencia.
- El login y el registro siguen autenticando como en el kit original.
- No queda ningún rastro visual del kit por defecto: logo de Laravel, colores neutros por defecto, textos en inglés en estas pantallas.
- Las 6 páginas funcionan a 390 px de ancho sin desbordes horizontales.
- La compilación, la verificación de tipos y el linter pasan sin errores.

## Fuera de alcance (fase 2)

- Modelos y migraciones de proyectos, organizaciones (tenants) y créditos.
- Roles y el middleware del admin.
- Importación de Excel, pagos y notificaciones reales.
- Tema oscuro.
