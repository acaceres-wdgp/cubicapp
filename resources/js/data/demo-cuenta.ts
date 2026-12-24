/**
 * Datos de ejemplo del área «cuenta»: carrito, balance, ayuda, ajustes y perfil.
 * TODO(fase-2): reemplazar por datos reales del backend.
 */

/* ------------------------------------------------------------------ Carrito */

export interface PeriodoSuscripcion {
    /** Duración en meses. */
    meses: number;
    /** Texto del selector, p. ej. «2 trimestres (6 meses)». */
    etiqueta: string;
    /** Descuento en porcentaje (0–100). */
    descuento: number;
}

export interface ItemCarrito {
    id: string;
    proyecto: string;
    /** Fecha de vencimiento actual (ISO, AAAA-MM-DD). */
    vence: string;
    /** Tarifa mensual en USD. */
    tarifaMensual: number;
    /** Meses del período seleccionado por defecto. */
    meses: number;
}

/**
 * Períodos de suscripción. El diseño muestra 2, 3 y 4 trimestres con 10, 15 y 20 % de ahorro
 * y advierte «Mínimo 1 trimestre» (1 trimestre, sin descuento).
 */
export const periodos: PeriodoSuscripcion[] = [
    { meses: 3, etiqueta: '1 trimestre (3 meses)', descuento: 0 },
    { meses: 6, etiqueta: '2 trimestres (6 meses)', descuento: 10 },
    { meses: 9, etiqueta: '3 trimestres (9 meses)', descuento: 15 },
    { meses: 12, etiqueta: '4 trimestres (12 meses)', descuento: 20 },
];

/** Tarjeta «Ahorro por período de suscripción». */
export const ahorroPorPeriodo: { titulo: string; meses: string; ahorro: string }[] = [
    { titulo: '2 trimestres', meses: '6 meses', ahorro: '10 % de ahorro' },
    { titulo: '3 trimestres', meses: '9 meses', ahorro: '15 % de ahorro' },
    { titulo: '4 trimestres', meses: '12 meses', ahorro: '20 % de ahorro' },
];

export const itemsCarrito: ItemCarrito[] = [
    { id: 'lote-1', proyecto: 'Lote 1 · Redes Sanitarias', vence: '2027-01-31', tarifaMensual: 24, meses: 6 },
    { id: 'puente-yuna', proyecto: 'Puente Río Yuna', vence: '2027-02-28', tarifaMensual: 48, meses: 6 },
];

/** Balance a favor disponible, en USD. */
export const balanceDisponible = 1200;

/* ------------------------------------------------------------------ Balance */

export interface ResumenBalance {
    disponible: string;
    generado: string;
    utilizado: string;
}

export const resumenBalance: ResumenBalance = {
    disponible: 'USD 1,200.00',
    generado: 'USD 2,400.00',
    utilizado: 'USD 600.00',
};

export interface MovimientoBalance {
    id: number;
    fecha: string;
    tipo: 'credito' | 'debito';
    concepto: string;
    proyecto: string;
    /** Slug del proyecto para el enlace (/proyectos/{slug}/resumen). */
    proyectoSlug: string;
    meses: number;
    monto: string;
}

export const filtrosMovimientos = { periodo: 'Últimos 12 meses', tipo: 'Todos' };

export const movimientosBalance: MovimientoBalance[] = [
    { id: 1, fecha: '01 dic 2026', tipo: 'credito', concepto: 'Proyecto archivado, 3 meses sin usar', proyecto: 'Acueducto Línea Noroeste', proyectoSlug: '1', meses: 3, monto: '+600.00' },
    { id: 2, fecha: '15 nov 2026', tipo: 'debito', concepto: 'Activación de proyecto (3 meses)', proyecto: 'Planta de Tratamiento La Vega', proyectoSlug: '1', meses: 3, monto: '−300.00' },
    { id: 3, fecha: '01 oct 2026', tipo: 'credito', concepto: 'Proyecto suspendido, 6 meses sin usar', proyecto: 'Alcantarillado Boca Chica', proyectoSlug: '1', meses: 6, monto: '+1,200.00' },
    { id: 4, fecha: '10 ago 2026', tipo: 'debito', concepto: 'Activación de proyecto (3 meses)', proyecto: 'Acueducto Línea Noroeste', proyectoSlug: '1', meses: 3, monto: '−300.00' },
    { id: 5, fecha: '01 may 2026', tipo: 'credito', concepto: 'Proyecto archivado, 3 meses sin usar', proyecto: 'Carretera Santo Domingo – Yamasá', proyectoSlug: '1', meses: 3, monto: '+600.00' },
];

export const totalMovimientos = 5;

/* -------------------------------------------------------------------- Ayuda */

export const temasPopulares: string[] = [
    '¿Cómo importar un presupuesto desde Excel?',
    '¿Cómo registrar una cubicación?',
    '¿Cómo gestionar modificaciones y adendas?',
    '¿Cómo activar o reactivar un proyecto?',
    '¿Cómo funciona el balance?',
];

export interface RecursoAyuda {
    titulo: string;
    formato: 'PDF' | 'XLSX';
    actualizado: string;
    tamano: string;
}

export const recursosAyuda: RecursoAyuda[] = [
    { titulo: 'Manual de usuario · CubicApp', formato: 'PDF', actualizado: 'dic 2026', tamano: '5.2 MB' },
    { titulo: 'Guía rápida · Primeros pasos', formato: 'PDF', actualizado: 'dic 2026', tamano: '1.4 MB' },
    { titulo: 'Plantilla de presupuesto de ejemplo', formato: 'XLSX', actualizado: 'dic 2026', tamano: '120 KB' },
];

/* ------------------------------------------------------------------ Ajustes */

export type IconoAviso =
    | 'carpeta'
    | 'cohete'
    | 'calendario'
    | 'circulo-x'
    | 'archivo'
    | 'usuarios'
    | 'play'
    | 'ojo'
    | 'alerta'
    | 'mensaje'
    | 'check'
    | 'tabla'
    | 'capas'
    | 'adenda'
    | 'monedas'
    | 'lapiz'
    | 'nube'
    | 'subir'
    | 'megafono';

export interface AvisoNotificacion {
    id: string;
    icono: IconoAviso;
    aviso: string;
    descripcion: string;
    plataforma: boolean;
    correo: boolean;
    /** Obligatorio: no se puede desactivar (candado). */
    obligatorio?: boolean;
}

export interface GrupoNotificaciones {
    id: string;
    icono: IconoAviso;
    titulo: string;
    avisos: AvisoNotificacion[];
}

export const gruposNotificaciones: GrupoNotificaciones[] = [
    {
        id: 'proyectos',
        icono: 'carpeta',
        titulo: 'Proyectos y suscripciones',
        avisos: [
            { id: 'activacion', icono: 'cohete', aviso: 'Activación de proyectos', descripcion: 'Confirmación cuando se activa un proyecto.', plataforma: true, correo: true },
            { id: 'por-vencer', icono: 'calendario', aviso: 'Suscripción próxima a vencer', descripcion: 'Aviso previo al vencimiento de la suscripción de un proyecto.', plataforma: true, correo: true },
            { id: 'vencida', icono: 'circulo-x', aviso: 'Suscripción vencida y proyecto suspendido', descripcion: 'Aviso cuando vence la suscripción y el proyecto queda en modo consulta.', plataforma: true, correo: true, obligatorio: true },
            { id: 'archivado', icono: 'archivo', aviso: 'Proyecto archivado', descripcion: 'Confirmación cuando se archiva un proyecto.', plataforma: true, correo: true },
        ],
    },
    {
        id: 'conciliacion',
        icono: 'usuarios',
        titulo: 'Conciliación',
        avisos: [
            { id: 'elaborando', icono: 'play', aviso: 'Elaborando relación valorada', descripcion: 'Aviso cuando se inicia la elaboración de una relación valorada.', plataforma: true, correo: true },
            { id: 'revision', icono: 'ojo', aviso: 'Relación valorada enviada a revisión', descripcion: 'Aviso cuando una relación valorada entra a revisión.', plataforma: true, correo: true },
            { id: 'devuelta', icono: 'alerta', aviso: 'Devuelta con observaciones', descripcion: 'Indica el número de veces, por ejemplo «Devuelta con observaciones (2.ª vez)».', plataforma: true, correo: true },
            { id: 'atendiendo', icono: 'mensaje', aviso: 'Atendiendo observaciones', descripcion: 'Aviso cuando se atienden las observaciones de una relación valorada.', plataforma: false, correo: true },
            { id: 'aprobada', icono: 'check', aviso: 'Relación valorada conciliada y aprobada', descripcion: 'Aviso cuando una relación valorada es conciliada y aprobada.', plataforma: true, correo: true },
            { id: 'metrado', icono: 'tabla', aviso: 'Edición de hoja de metrado tras aprobar', descripcion: 'Aviso al editar la hoja de metrado de una partida ya aprobada (vuelve a revisión).', plataforma: true, correo: true },
        ],
    },
    {
        id: 'relaciones',
        icono: 'capas',
        titulo: 'Relaciones valoradas',
        avisos: [
            { id: 'adenda', icono: 'adenda', aviso: 'Creación de adenda', descripcion: 'Aviso cuando se registra una nueva adenda en el proyecto.', plataforma: true, correo: true },
            { id: 'pagada', icono: 'monedas', aviso: 'Relación valorada pagada', descripcion: 'Confirmación al registrar el pago de una relación valorada.', plataforma: true, correo: true },
            { id: 'presupuesto', icono: 'lapiz', aviso: 'Modificación del presupuesto', descripcion: 'Aviso ante cambios en el presupuesto de una relación valorada.', plataforma: true, correo: true },
        ],
    },
    {
        id: 'documentacion',
        icono: 'nube',
        titulo: 'Documentación',
        avisos: [
            { id: 'documento', icono: 'subir', aviso: 'Documento cargado en el proyecto', descripcion: 'Aviso al subir un documento al expediente del proyecto.', plataforma: false, correo: true },
        ],
    },
    {
        id: 'novedades',
        icono: 'megafono',
        titulo: 'Novedades de la plataforma',
        avisos: [
            { id: 'novedades', icono: 'megafono', aviso: 'Novedades de CubicApp', descripcion: 'Nuevas funciones, mejoras y actualizaciones.', plataforma: true, correo: true },
        ],
    },
];

/** Estado de la verificación en dos pasos (insignia de Seguridad). */
export const estadoDosPasos = 'Desactivada';

/* ------------------------------------------------------------------- Perfil */

// TODO(fase-2): leer del rol real
export const esAdmin = true;

export interface PerfilUsuario {
    iniciales: string;
    nombre: string;
    apellido: string;
    cargo: string;
    correo: string;
}

export const perfilUsuario: PerfilUsuario = {
    iniciales: 'OA',
    nombre: 'Oliver',
    apellido: 'Apólito',
    cargo: 'Ingeniero de proyectos',
    correo: 'oliver@constructoraor.com',
};

export interface PerfilOrganizacion {
    nombre: string;
    siglas: string;
    rnc: string;
}

export const perfilOrganizacion: PerfilOrganizacion = {
    nombre: 'Constructora OR, SRL',
    siglas: 'COR',
    rnc: '[NÚMERO]',
};

export const zonaHoraria = '(UTC−04:00) Santo Domingo';
