import type { StatusTone } from '@/components/cubicapp/status-badge';

// ---------------------------------------------------------------------------
// Datos de ejemplo de CubicApp (diseño v3).
// Todo lo que muestran el sitio y la plataforma sale de este archivo, para
// cambiarlo por datos reales más adelante. TODO(fase-2): reemplazar por props
// de Inertia.
// ---------------------------------------------------------------------------

// ─── Estructura de la plataforma (barra lateral y barra superior) ───────────

export interface DemoShell {
    organization: { name: string; initials: string };
    user: { name: string; initials: string; email: string };
    notifications: number;
    cartItems: number;
    expiringSubscription: { count: number; project: string; date: string };
}

export const shell: DemoShell = {
    organization: { name: 'Constructora Apólito, S.R.L.', initials: 'CA' },
    user: {
        name: 'Oliver Apólito',
        initials: 'OA',
        email: 'oliver@cubicapp.com',
    },
    notifications: 1,
    cartItems: 2,
    expiringSubscription: {
        count: 1,
        project: 'Lote 1 · Redes Sanitarias',
        date: '31 ene 2027',
    },
};

// ─── Proyecto de ejemplo (encabezado de las pestañas del proyecto) ──────────

export interface DemoProjectHeader {
    id: string;
    /** Identificador en la URL (/proyectos/{slug}/...). */
    slug: string;
    name: string;
    status: { label: string; tone: 'ok' | 'rev' | 'err' | 'neu' | 'info' };
    contractor: string;
    client: string;
}

export const projectHeader: DemoProjectHeader = {
    id: '01/2026',
    slug: '1',
    name: 'Acueducto Línea Noroeste',
    status: { label: 'Activo', tone: 'ok' },
    contractor: 'AquaConstrucción, SRL',
    client: 'INAPA',
};

// ─── Lado de marca de las pantallas de acceso ───────────────────────────────

export interface DemoAuthOrganization {
    name: string;
    role: string;
    projects: number;
    color: 'blue' | 'orange';
}

export const authSide: { organizations: DemoAuthOrganization[] } = {
    organizations: [
        {
            name: 'Constructora Hidalgo',
            role: 'Contratista',
            projects: 4,
            color: 'blue',
        },
        {
            name: 'Supervisora Norte',
            role: 'Supervisión',
            projects: 2,
            color: 'orange',
        },
    ],
};

// ═══ Sitio web público ═══════════════════════════════════════════════

/**
 * Datos de ejemplo del sitio web público (diseño v3, design/html/web/*).
 * Todo es de ejemplo hasta la fase 2.
 */

/* ───────── Inicio ───────── */

export interface HeroKpi {
    label: string;
    value: string;
}

export interface HeroProject {
    name: string;
    badge: string;
    kpis: HeroKpi[];
    physicalProgress: string;
    financialProgress: string;
}

export const heroProject: HeroProject = {
    name: 'Puente sobre río Yaque del Norte',
    badge: 'Cubicación 7 aprobada',
    kpis: [
        { label: 'Monto contractual', value: 'RD$ 184.5 M' },
        { label: 'Cubicado', value: 'RD$ 112.3 M' },
        { label: 'Adendado', value: '+8.4 %' },
    ],
    physicalProgress: '61 %',
    financialProgress: '54 %',
};

/** Puntos de las curvas del gráfico del héroe (viewBox 480 × 150). */
export const heroChart = {
    physical: '0,138 60,128 120,112 180,96 240,78 300,64 340,56',
    physicalTrend: '340,56 400,44 480,30',
    financial: '0,139 60,133 120,121 180,108 240,94 300,82 340,74',
    physicalPoint: { x: 340, y: 56 },
    financialPoint: { x: 340, y: 74 },
};

/** Tarifa mínima mensual por proyecto. */
export const minMonthlyFee = 'USD 24';

/* ───────── Nosotros ───────── */

export interface ValuationRow {
    item: string;
    description: string;
    unit: string;
    quantity: string;
    price: string;
    amount: string;
}

export interface ValuationSample {
    title: string;
    rows: ValuationRow[];
    physicalProgress: { label: string; percent: number };
    financialProgress: { label: string; percent: number };
}

export const valuationSample: ValuationSample = {
    title: 'Relación valorada · Período 03',
    rows: [
        {
            item: '1.1',
            description: 'Excavación',
            unit: 'm³',
            quantity: '320.00',
            price: '12.50',
            amount: '4,000.00',
        },
        {
            item: '1.2',
            description: 'Relleno compactado',
            unit: 'm³',
            quantity: '280.00',
            price: '10.18',
            amount: '2,850.00',
        },
        {
            item: '1.3',
            description: "Hormigón f'c 210 kg/cm²",
            unit: 'm³',
            quantity: '99.00',
            price: '138.42',
            amount: '13,703.58',
        },
    ],
    physicalProgress: { label: '78.6 %', percent: 79 },
    financialProgress: { label: '81.5 %', percent: 82 },
};

/* ───────── Contacto ───────── */

export const contactInfo = {
    email: 'info@cubicapp.com',
    // TODO(fase-2): número real de WhatsApp
    whatsappUrl: 'https://wa.me/',
    subjects: ['Soporte', 'Consulta comercial', 'Sugerencia'],
};

export const socialLinks = {
    // TODO(fase-2): enlaces reales del canal de YouTube y de Instagram
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
};

/* ───────── Preguntas frecuentes ───────── */

export type FaqCategoryIcon =
    | 'pagos'
    | 'presupuestos'
    | 'colaboracion'
    | 'suscripcion'
    | 'ayuda';

export interface FaqItem {
    number: number;
    question: string;
    /**
     * El diseño (05-faqs.html) solo trae la respuesta de la pregunta 1.
     * TODO(contenido): faltan las respuestas de las preguntas 2 a 19.
     */
    answer?: string;
}

export interface FaqCategory {
    title: string;
    icon: FaqCategoryIcon;
    items: FaqItem[];
}

export const faqCategories: FaqCategory[] = [
    {
        title: 'Tarifas y pagos',
        icon: 'pagos',
        items: [
            {
                number: 1,
                question: '¿Cómo se calcula el precio de CubicApp?',
                answer: 'El precio se calcula según el monto contractual de la obra y la cantidad de partidas del presupuesto. CubicApp define una tarifa mensual ajustada a las características de cada proyecto, desde USD 24 mensuales por proyecto.',
            },
            {
                number: 2,
                question: '¿Cuál es el período mínimo de contratación?',
            },
            {
                number: 3,
                question:
                    '¿Puedo agregar partidas o aumentar el monto contractual sin pagar más?',
            },
            {
                number: 4,
                question: '¿Quién puede realizar el pago de un proyecto?',
            },
            {
                number: 5,
                question:
                    '¿Qué pasa si pago por adelantado y la obra termina o se paraliza antes?',
            },
        ],
    },
    {
        title: 'Presupuestos y proyectos',
        icon: 'presupuestos',
        items: [
            {
                number: 6,
                question:
                    '¿Qué formato debe tener el presupuesto para crear un proyecto?',
            },
            {
                number: 7,
                question:
                    '¿Puedo adaptar la plantilla a la forma de trabajo de mi empresa?',
            },
            {
                number: 8,
                question:
                    '¿Puedo modificar el presupuesto después de crear el proyecto?',
            },
            {
                number: 9,
                question:
                    '¿Puedo gestionar varios proyectos desde una misma cuenta?',
            },
        ],
    },
    {
        title: 'Colaboración y permisos',
        icon: 'colaboracion',
        items: [
            {
                number: 10,
                question:
                    '¿Cuántos usuarios pueden entrar a un proyecto y se cobra por usuario?',
            },
            {
                number: 11,
                question:
                    '¿Pueden trabajar varias empresas o profesionales en un mismo proyecto?',
            },
            {
                number: 12,
                question:
                    '¿Cada empresa necesita una suscripción para participar en un proyecto?',
            },
            {
                number: 13,
                question: '¿Quién controla los permisos de un proyecto?',
            },
            {
                number: 14,
                question:
                    '¿Las empresas invitadas pueden invitar a su propio equipo?',
            },
        ],
    },
    {
        title: 'Suscripción y continuidad del servicio',
        icon: 'suscripcion',
        items: [
            {
                number: 15,
                question:
                    '¿Qué ocurre si la obra se detiene o vence la suscripción? ¿Se borra la información?',
            },
            {
                number: 16,
                question:
                    '¿Cómo reactivo un proyecto tras suspender la suscripción?',
            },
            { number: 17, question: '¿Qué pasa cuando finaliza el proyecto?' },
            {
                number: 18,
                question: '¿Qué sucede si una empresa sale del proyecto?',
            },
        ],
    },
    {
        title: 'Ayuda y recursos',
        icon: 'ayuda',
        items: [
            {
                number: 19,
                question:
                    '¿Dónde puedo encontrar manuales y videos tutoriales sobre el uso de CubicApp?',
            },
        ],
    },
];

// ═══ Panel de control y proyectos ═══════════════════════════════════════════════

// ---------------------------------------------------------------------------
// Datos de ejemplo del panel de control y de la lista de proyectos (diseño v4).
// Se fusionarán en demo.ts. TODO(fase-2): reemplazar por props de Inertia.
// ---------------------------------------------------------------------------

export type DemoTone =
    | 'ok'
    | 'rev'
    | 'info'
    | 'err'
    | 'neu'
    | 'orange'
    | 'navy';

// ─── Panel de control ───────────────────────────────────────────────────────

export interface DemoPanelFilterSummary {
    /**
     * Chips de filtros activos que se ven en la barra; el resto va en el
     * desplegable «N filtros más». Los filtros activos salen del panel de filtros.
     */
    visibleChips: number;
    /** Opciones del desplegable «Exportar». */
    exportOptions: string[];
}

export const panelFilters: DemoPanelFilterSummary = {
    visibleChips: 2,
    exportOptions: ['PDF', 'Excel'],
};

export type DemoKpiIcon = 'contract' | 'addendum' | 'total' | 'certified';

/** Color de fondo del indicador: azul, verde, azul claro y naranja. */
export type DemoKpiTone = 'blue' | 'green' | 'lightblue' | 'orange';

export interface DemoKpi {
    icon: DemoKpiIcon;
    label: string;
    value: string;
    tone: DemoKpiTone;
}

export const panelKpis: DemoKpi[] = [
    {
        icon: 'contract',
        label: 'Monto contractual',
        value: '$ 52,850,000.00',
        tone: 'blue',
    },
    {
        icon: 'addendum',
        label: 'Monto adendado',
        value: '$ 6,340,000.00',
        tone: 'green',
    },
    {
        icon: 'total',
        label: 'Contratado + adendado',
        value: '$ 59,190,000.00',
        tone: 'lightblue',
    },
    {
        icon: 'certified',
        label: 'Certificado',
        value: '$ 40,285,500.00',
        tone: 'orange',
    },
];

export interface DemoMonthlyCertification {
    month: string;
    /** Monto certificado en el mes, en millones. */
    amount: number;
    /** Mes en curso (barra naranja). */
    current?: boolean;
}

export interface DemoCertificationChart {
    year: number;
    /** Máximo del eje izquierdo (mensual), en millones. */
    leftMax: number;
    /** Máximo del eje derecho (acumulada), en millones. */
    rightMax: number;
    months: DemoMonthlyCertification[];
}

export const certificationChart: DemoCertificationChart = {
    year: 2026,
    leftMax: 5,
    rightMax: 45,
    months: [
        { month: 'Ene', amount: 2.1 },
        { month: 'Feb', amount: 2.4 },
        { month: 'Mar', amount: 2.6 },
        { month: 'Abr', amount: 2.9 },
        { month: 'May', amount: 3.1 },
        { month: 'Jun', amount: 3.3 },
        { month: 'Jul', amount: 3.5 },
        { month: 'Ago', amount: 3.6 },
        { month: 'Sep', amount: 3.8 },
        { month: 'Oct', amount: 4.0 },
        { month: 'Nov', amount: 4.3 },
        { month: 'Dic', amount: 4.7, current: true },
    ],
};

export interface DemoCertificationState {
    label: string;
    /** Porcentaje del total (0–100). */
    percent: number;
    color: string;
    /** Color del porcentaje escrito sobre el segmento del donut. */
    labelColor: string;
}

export interface DemoCertificationStates {
    total: number;
    states: DemoCertificationState[];
}

export const certificationStates: DemoCertificationStates = {
    total: 47,
    states: [
        {
            label: 'Sin iniciar',
            percent: 0,
            color: '#B8C2D1',
            labelColor: '#0B2A5B',
        },
        {
            label: 'En preparación',
            percent: 40,
            color: '#0A84FF',
            labelColor: '#fff',
        },
        {
            label: 'En revisión',
            percent: 15,
            color: '#F5A000',
            labelColor: '#0B2A5B',
        },
        {
            label: 'Con observaciones',
            percent: 10,
            color: '#C62828',
            labelColor: '#fff',
        },
        {
            label: 'Atendiendo observaciones',
            percent: 5,
            color: '#0B2A5B',
            labelColor: '#fff',
        },
        {
            label: 'Aprobadas',
            percent: 30,
            color: '#17692F',
            labelColor: '#fff',
        },
    ],
};

export const panelProgress = {
    physical: 78.9,
    financial: 76.3,
};

export type DemoActivityKind =
    | 'approved'
    | 'addendum'
    | 'invited'
    | 'review'
    | 'document';

export interface DemoActivity {
    kind: DemoActivityKind;
    title: string;
    project: string;
    when: string;
}

export const recentActivity: DemoActivity[] = [
    {
        kind: 'approved',
        title: 'Certificación N.º 7 aprobada',
        project: 'Puente Río Yaque',
        when: 'Hoy, 4:37 p. m.',
    },
    {
        kind: 'addendum',
        title: 'Adenda registrada',
        project: 'Acueducto Línea Noroeste',
        when: 'Ayer, 11:18 a. m.',
    },
    {
        kind: 'invited',
        title: 'Usuario invitado',
        project: 'Liceo Técnico La Vega',
        when: '30 nov, 2:15 p. m.',
    },
    {
        kind: 'review',
        title: 'Certificación N.º 6 en revisión',
        project: 'Hospital Municipal Moca',
        when: '29 nov, 4:20 p. m.',
    },
    {
        kind: 'document',
        title: 'Documento cargado al expediente',
        project: 'Acueducto Línea Noroeste',
        when: '28 nov, 9:05 a. m.',
    },
];

// ─── Lista de proyectos ─────────────────────────────────────────────────────

export interface DemoDepartment {
    id: string;
    name: string;
    count: number;
    /** Proyectos que se ven al desplegar el departamento. */
    projects: { id: string; name: string }[];
}

export const departments: DemoDepartment[] = [
    {
        id: 'acueductos',
        name: 'Departamento de Acueductos',
        count: 2,
        projects: [
            { id: '1', name: 'Acueducto Línea Noroeste' },
            { id: '1', name: 'Puente Río Yaque' },
        ],
    },
    {
        id: 'edificaciones',
        name: 'Departamento de Edificaciones',
        count: 5,
        projects: [],
    },
    { id: 'viales', name: 'Departamento de Viales', count: 2, projects: [] },
    { id: 'otros', name: 'Otros departamentos', count: 2, projects: [] },
    { id: 'sin-asignar', name: 'Sin asignar', count: 2, projects: [] },
];

/** Estado inicial del árbol: departamentos desplegados y seleccionado. */
export const departmentTreeDefaults = {
    expanded: ['acueductos'],
    selected: 'edificaciones',
};

export type DemoTemplateStateIcon =
    | 'all'
    | 'active'
    | 'pending'
    | 'suspended'
    | 'archived';

export interface DemoTemplateState {
    id: DemoTemplateStateIcon;
    label: string;
    count: number;
}

export const templateStates: DemoTemplateState[] = [
    { id: 'all', label: 'Todos', count: 11 },
    { id: 'active', label: 'Activos', count: 5 },
    { id: 'pending', label: 'Pendientes', count: 2 },
    { id: 'suspended', label: 'Suspendidos', count: 1 },
    { id: 'archived', label: 'Archivados', count: 3 },
];

export interface DemoProjectRow {
    id: string;
    name: string;
    contractor: string;
    contractAmount: string;
    certified: string;
    /** Ejecución física (0–100). */
    physical: number;
    status: { label: string; tone: DemoTone };
}

export const projectRows: DemoProjectRow[] = [
    {
        id: '1',
        name: 'Hospital Municipal Moca',
        contractor: 'Constructora Apólito, S.R.L.',
        contractAmount: '$ 22,600,000.00',
        certified: '$ 15,130,000.00',
        physical: 81.2,
        status: { label: 'Aprobada', tone: 'ok' },
    },
    {
        id: '1',
        name: 'Liceo Técnico La Vega',
        contractor: 'Constructora Apólito, S.R.L.',
        contractAmount: '$ 9,640,000.00',
        certified: '$ 7,120,000.00',
        physical: 76.4,
        status: { label: 'En revisión', tone: 'rev' },
    },
    {
        id: '1',
        name: 'Centro de Salud Moca',
        contractor: 'EdiCaribe, SRL',
        contractAmount: '$ 8,250,000.00',
        certified: '$ 6,150,000.00',
        physical: 74.9,
        status: { label: 'En preparación', tone: 'info' },
    },
    {
        id: '1',
        name: 'Escuela Básica Licey',
        contractor: 'Constructora Apólito, S.R.L.',
        contractAmount: '$ 6,420,000.00',
        certified: '$ 4,880,000.00',
        physical: 72.3,
        status: { label: 'Con observaciones', tone: 'err' },
    },
    {
        id: '1',
        name: 'Edificio Gobernación',
        contractor: 'Obras del Norte, SRL',
        contractAmount: '$ 5,940,000.00',
        certified: '$ 4,310,000.00',
        physical: 70.4,
        status: { label: 'Certificada', tone: 'navy' },
    },
];

// ─── Panel de filtros de proyectos ──────────────────────────────────────────

export interface DemoSelectFilter {
    id: string;
    label: string;
    /** Primera opción = sin filtro. */
    options: string[];
}

export const generalFilters: DemoSelectFilter[] = [
    {
        id: 'contratista',
        label: 'Contratista',
        options: [
            'Todos',
            'Constructora Apólito, S.R.L.',
            'EdiCaribe, SRL',
            'Obras del Norte, SRL',
        ],
    },
    { id: 'contratante', label: 'Contratante', options: ['Todos'] },
    { id: 'supervision', label: 'Supervisión', options: ['Todos'] },
    {
        id: 'estado',
        label: 'Estado (certificación)',
        options: [
            'Todos los estados',
            'En preparación',
            'En revisión',
            'Aprobada',
            'Con observaciones',
            'Certificada',
        ],
    },
];

export interface DemoPaymentDateFilter {
    /** Etiqueta del campo y prefijo del resumen («Fecha de pago: … – …»). */
    label: string;
    /** Fechas elegidas por defecto («Desde» y «Hasta»). */
    from: string;
    to: string;
}

/** Sección «Pagos de certificaciones» del panel de filtros. */
export const paymentDateFilter: DemoPaymentDateFilter = {
    label: 'Fecha de pago',
    from: '01 sep 2026',
    to: '30 sep 2026',
};

export interface DemoParameterFilter {
    id: string;
    label: string;
    /** Prefijo del chip de «Filtros activos» (p. ej. «País: RD»). */
    chipPrefix: string;
    /** Texto cuando no hay ningún valor elegido. */
    empty: string;
    options: string[];
    selected: string[];
}

export const parameterFilters: DemoParameterFilter[] = [
    {
        id: 'pais',
        label: 'País',
        chipPrefix: 'País',
        empty: 'Todos',
        options: ['RD'],
        selected: ['RD'],
    },
    {
        id: 'region',
        label: 'Región',
        chipPrefix: 'Región',
        empty: 'Todas',
        options: [],
        selected: [],
    },
    {
        id: 'provincia',
        label: 'Provincia',
        chipPrefix: 'Provincia',
        empty: 'Todas',
        options: [],
        selected: [],
    },
    {
        id: 'tipo',
        label: 'Tipo de proyecto',
        chipPrefix: 'Tipo',
        empty: 'Todos',
        options: ['Edificación'],
        selected: ['Edificación'],
    },
];

// ═══ Pestañas del proyecto ═══════════════════════════════════════════════

/**
 * Datos de ejemplo de las pestañas del proyecto (design/html/plataforma/06..11-proyecto-*.html).
 * TODO(fase-2): reemplazar por los datos reales del proyecto.
 */

/** Clave del ícono; cada página la traduce a un ícono de lucide-react. */
export type ProjectIconKey =
    | 'document'
    | 'layers'
    | 'database'
    | 'check'
    | 'calendar'
    | 'hash'
    | 'document-plus'
    | 'pin';

// ─── Resumen ────────────────────────────────────────────────────────────────

export interface ProjectSummaryKpi {
    label: string;
    value: string;
    icon: ProjectIconKey;
    hint?: string;
    hintTone?: 'orange' | 'green';
    highlight?: boolean;
}

export interface ProjectSummary {
    kpis: ProjectSummaryKpi[];
    certification: {
        number: string;
        status: { label: string; tone: StatusTone };
    };
    subscription: { plan: string; expires: string };
    progress: { physical: number; financial: number };
    term: { range: string; detail: string };
}

export const projectSummary: ProjectSummary = {
    kpis: [
        {
            label: 'Monto contractual',
            value: '$ 13,500,000.00',
            icon: 'document',
            highlight: true,
        },
        {
            label: 'Monto adendado',
            value: '$ 2,400,000.00',
            icon: 'layers',
            hint: '17.8 % del contractual',
            hintTone: 'orange',
        },
        {
            label: 'Contratado + adenda',
            value: '$ 15,900,000.00',
            icon: 'database',
        },
        {
            label: 'Certificado',
            value: '$ 15,213,000.00',
            icon: 'check',
            hint: '95.7 % del contratado',
            hintTone: 'green',
        },
    ],
    certification: {
        number: 'N.º 8',
        status: { label: 'En revisión', tone: 'rev' },
    },
    subscription: { plan: 'Premium', expires: '31 ene 2027' },
    progress: { physical: 77.6, financial: 75.5 },
    term: {
        range: '15 ene 2026 – 15 mar 2027',
        detail: '14 meses, con adenda N.º 01.',
    },
};

// ─── Certificaciones ────────────────────────────────────────────────────────

export interface ProjectCertification {
    number: number;
    period: string;
    submitted: string;
    approved: string;
    paid: string;
    daysToApprove: string;
    daysToPay: string;
    totalDays: string;
    amount: string;
    accumulated: string;
    physical: string;
    financial: string;
    status: { label: string; tone: StatusTone };
    hasDocument: boolean;
}

export const projectCertifications: ProjectCertification[] = [
    {
        number: 8,
        period: '01 nov – 30 nov 2026',
        submitted: '02 dic 2026',
        approved: '—',
        paid: '—',
        daysToApprove: '—',
        daysToPay: '—',
        totalDays: '—',
        amount: '$ 1,313,000.00',
        accumulated: '$ 15,213,000.00',
        physical: '77.6 %',
        financial: '75.5 %',
        status: { label: 'En revisión', tone: 'rev' },
        hasDocument: false,
    },
    {
        number: 7,
        period: '01 oct – 31 oct 2026',
        submitted: '02 nov 2026',
        approved: '09 nov 2026',
        paid: '—',
        daysToApprove: '7',
        daysToPay: '—',
        totalDays: '—',
        amount: '$ 1,420,000.00',
        accumulated: '$ 13,900,000.00',
        physical: '75.4 %',
        financial: '74.8 %',
        status: { label: 'Aprobada', tone: 'info' },
        hasDocument: true,
    },
    {
        number: 6,
        period: '01 sep – 30 sep 2026',
        submitted: '02 oct 2026',
        approved: '10 oct 2026',
        paid: '18 oct 2026',
        daysToApprove: '8',
        daysToPay: '8',
        totalDays: '16',
        amount: '$ 1,260,000.00',
        accumulated: '$ 12,480,000.00',
        physical: '72.1 %',
        financial: '71.6 %',
        status: { label: 'Pagada', tone: 'ok' },
        hasDocument: true,
    },
    {
        number: 5,
        period: '01 ago – 31 ago 2026',
        submitted: '01 sep 2026',
        approved: '08 sep 2026',
        paid: '17 sep 2026',
        daysToApprove: '7',
        daysToPay: '9',
        totalDays: '16',
        amount: '$ 1,240,000.00',
        accumulated: '$ 11,220,000.00',
        physical: '68.3 %',
        financial: '66.9 %',
        status: { label: 'Pagada', tone: 'ok' },
        hasDocument: true,
    },
    {
        number: 4,
        period: '01 jul – 31 jul 2026',
        submitted: '03 ago 2026',
        approved: '10 ago 2026',
        paid: '17 ago 2026',
        daysToApprove: '7',
        daysToPay: '7',
        totalDays: '14',
        amount: '$ 1,150,000.00',
        accumulated: '$ 9,980,000.00',
        physical: '62.7 %',
        financial: '61.8 %',
        status: { label: 'Pagada', tone: 'ok' },
        hasDocument: true,
    },
    {
        number: 3,
        period: '01 jun – 30 jun 2026',
        submitted: '02 jul 2026',
        approved: '09 jul 2026',
        paid: '16 jul 2026',
        daysToApprove: '7',
        daysToPay: '7',
        totalDays: '14',
        amount: '$ 1,130,000.00',
        accumulated: '$ 8,830,000.00',
        physical: '57.9 %',
        financial: '56.4 %',
        status: { label: 'Pagada', tone: 'ok' },
        hasDocument: true,
    },
];

export const projectCertificationsFooter = { shown: 6, total: 8 };

// ─── Expediente ─────────────────────────────────────────────────────────────

export interface ProjectFolder {
    name: string;
    count: number;
    /** Carpeta abierta: muestra sus archivos debajo. */
    files?: string[];
}

export const projectFileTree = {
    root: 'Expediente · Acueducto Línea Noroeste',
    folders: [
        { name: 'Contratos', count: 3 },
        { name: 'Adendas', count: 2 },
        {
            name: 'Certificaciones',
            count: 8,
            files: [
                'Certif. N.º 8.pdf',
                'Certif. N.º 7.pdf',
                'Certif. N.º 6.pdf',
            ],
        },
        { name: 'Planos', count: 4 },
        { name: 'Estudios', count: 3 },
        { name: 'Diseños', count: 5 },
        { name: 'Correspondencia', count: 4 },
        { name: 'Otros', count: 2 },
    ] satisfies ProjectFolder[],
    selected: 'Certificaciones',
};

export interface ProjectDocument {
    name: string;
    type: string;
    size: string;
    uploaded: string;
    uploadedBy: string;
}

export const projectDocuments: ProjectDocument[] = [
    {
        name: 'Certif. N.º 8.pdf',
        type: 'PDF',
        size: '2.45 MB',
        uploaded: '02 dic 2026',
        uploadedBy: 'Juan Pérez',
    },
    {
        name: 'Certif. N.º 7.pdf',
        type: 'PDF',
        size: '2.47 MB',
        uploaded: '02 nov 2026',
        uploadedBy: 'Juan Pérez',
    },
    {
        name: 'Certif. N.º 6.pdf',
        type: 'PDF',
        size: '2.39 MB',
        uploaded: '02 oct 2026',
        uploadedBy: 'María Santos',
    },
    {
        name: 'Certif. N.º 5.pdf',
        type: 'PDF',
        size: '2.41 MB',
        uploaded: '01 sep 2026',
        uploadedBy: 'María Santos',
    },
    {
        name: 'Certif. N.º 4.pdf',
        type: 'PDF',
        size: '2.36 MB',
        uploaded: '03 ago 2026',
        uploadedBy: 'Carlos Méndez',
    },
    {
        name: 'Certif. N.º 3.pdf',
        type: 'PDF',
        size: '2.40 MB',
        uploaded: '02 jul 2026',
        uploadedBy: 'Carlos Méndez',
    },
    {
        name: 'Certif. N.º 2.pdf',
        type: 'PDF',
        size: '2.38 MB',
        uploaded: '02 jun 2026',
        uploadedBy: 'Juan Pérez',
    },
    {
        name: 'Certif. N.º 1.pdf',
        type: 'PDF',
        size: '2.35 MB',
        uploaded: '04 may 2026',
        uploadedBy: 'Juan Pérez',
    },
];

// ─── Organizaciones ─────────────────────────────────────────────────────────

export interface ProjectOrganization {
    name: string;
    role: string;
    email: string;
    phone: string;
    /** Organización propietaria: insignia «Mi organización» y botón «Invitar». */
    isMine?: boolean;
    expanded?: boolean;
}

export const projectOrganizations: ProjectOrganization[] = [
    {
        name: 'AquaConstrucción, SRL',
        role: 'Contratista',
        email: 'contacto@aquaconstruccion.com',
        phone: '(809) 555-0101',
        isMine: true,
        expanded: true,
    },
    {
        name: 'INAPA',
        role: 'Contratante',
        email: 'proyectos@inapa.gob.do',
        phone: '(809) 555-0202',
    },
    {
        name: 'ConsulTec, SRL',
        role: 'Supervisión',
        email: 'supervision@consultec.com',
        phone: '(809) 555-0303',
    },
    {
        name: 'GeoEstudios, SRL',
        role: 'Diseño',
        email: 'diseno@geoestudios.com',
        phone: '(809) 555-0404',
    },
];

// ─── Etiquetas ──────────────────────────────────────────────────────────────

export interface ProjectTagOption {
    label: string;
    /** Opción bloqueada por estar en uso en otros proyectos. */
    lockedReason?: string;
}

export interface ProjectTag {
    name: string;
    value: string;
    options: ProjectTagOption[];
}

export const projectTags: ProjectTag[] = [
    { name: 'País', value: 'RD', options: [{ label: 'RD' }] },
    { name: 'Región', value: 'Norte', options: [{ label: 'Norte' }] },
    {
        name: 'Provincia',
        value: 'Monte Plata',
        options: [{ label: 'Monte Plata' }],
    },
    {
        name: 'Fuente de financiamiento',
        value: 'BID',
        options: [{ label: 'BID' }],
    },
    {
        name: 'Tipo de proyecto',
        value: 'Acueducto',
        options: [
            { label: 'Acueducto' },
            { label: 'Saneamiento' },
            {
                label: 'Planta de tratamiento',
                lockedReason: 'En uso en 2 proyectos',
            },
            { label: 'Otro', lockedReason: 'En uso en 1 proyecto' },
        ],
    },
];

/** Parámetro cuyo desplegable aparece abierto en el diseño. */
export const projectTagOpenByDefault = 'Tipo de proyecto';

// ─── Información ────────────────────────────────────────────────────────────

export interface ProjectInfoField {
    label: string;
    value: string;
    icon: ProjectIconKey;
    /** Texto gris después del valor. */
    note?: string;
    /** Enlace después del valor. */
    link?: { label: string; href: string };
    editable: boolean;
}

export const projectInfo: ProjectInfoField[] = [
    {
        label: 'Nombre del proyecto',
        value: 'Construcción del Acueducto Línea Noroeste: obras de captación, conducción, planta de tratamiento, tanques de regulación y redes de distribución de agua potable en la zona Noroeste.',
        icon: 'layers',
        editable: true,
    },
    {
        label: 'Descripción',
        value: 'Obras de captación y conducción desde el río Yaque, planta de tratamiento de agua potable, tanques de almacenamiento, estaciones de bombeo y redes de distribución para el suministro de agua potable en la zona Noroeste.',
        icon: 'document',
        editable: true,
    },
    {
        label: 'N.º de contrato',
        value: '01/2026',
        icon: 'hash',
        editable: true,
    },
    {
        label: 'N.º de adenda',
        value: '01',
        icon: 'document-plus',
        editable: false,
    },
    {
        label: 'Monto contractual',
        value: '$ 13,500,000.00',
        icon: 'database',
        editable: false,
    },
    {
        label: 'Monto adendado',
        value: '$ 2,400,000.00',
        icon: 'layers',
        editable: false,
    },
    {
        label: 'Monto contractual + adenda',
        value: '$ 15,900,000.00',
        icon: 'database',
        editable: false,
    },
    {
        label: 'Coordenadas',
        value: '18.4756, -70.5289',
        icon: 'pin',
        link: {
            label: 'Abrir en Google Maps ↗',
            href: 'https://maps.google.com',
        },
        editable: true,
    },
    {
        label: 'Vigencia contractual',
        value: '15 ene 2026 – 15 mar 2027',
        note: '(14 meses)',
        icon: 'calendar',
        editable: true,
    },
];

// ═══ Carrito, balance, ayuda, ajustes y perfil ═══════════════════════════════════════════════

/**
 * Datos de ejemplo del área «cuenta»: carrito, balance, ayuda, ajustes y perfil.
 * TODO(fase-2): reemplazar por datos reales del backend.
 */

/* ------------------------------------------------------------------ Carrito */

export interface PeriodoSuscripcion {
    /** Duración en meses. */
    meses: number;
    /** Texto del selector, p. ej. «2 (6 meses)». */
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

/** Períodos de suscripción: 2, 3 y 4 trimestres con 10, 15 y 20 % de ahorro. */
export const periodos: PeriodoSuscripcion[] = [
    { meses: 6, etiqueta: '2 (6 meses)', descuento: 10 },
    { meses: 9, etiqueta: '3 (9 meses)', descuento: 15 },
    { meses: 12, etiqueta: '4 (12 meses)', descuento: 20 },
];

/** Tarjeta «Ahorro por período de suscripción». */
export const ahorroPorPeriodo: {
    titulo: string;
    meses: string;
    ahorro: string;
}[] = [
    { titulo: '2 trimestres', meses: '6 meses', ahorro: '10 % de ahorro' },
    { titulo: '3 trimestres', meses: '9 meses', ahorro: '15 % de ahorro' },
    {
        titulo: '4 trimestres',
        meses: '12 meses · 1 año',
        ahorro: '20 % de ahorro',
    },
];

export const itemsCarrito: ItemCarrito[] = [
    {
        id: 'lote-1',
        proyecto: 'Lote 1 · Redes Sanitarias',
        vence: '2027-01-31',
        tarifaMensual: 24,
        meses: 6,
    },
    {
        id: 'puente-yuna',
        proyecto: 'Puente Río Yuna',
        vence: '2027-02-28',
        tarifaMensual: 48,
        meses: 6,
    },
];

/* ------------------------------------------------- Facturación · Balance */

export interface ResumenBalance {
    disponible: string;
    creditosSinUsar: string;
    creditosUtilizados: string;
}

export const resumenBalance: ResumenBalance = {
    disponible: 'USD 1,200.00',
    creditosSinUsar: 'USD 2,000.00',
    creditosUtilizados: 'USD 800.00',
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

export const filtrosMovimientos = {
    periodo: 'Últimos 12 meses',
    tipo: 'Todos',
};

export const movimientosBalance: MovimientoBalance[] = [
    {
        id: 1,
        fecha: '01 dic 2026',
        tipo: 'credito',
        concepto: 'Proyecto archivado, 3 meses sin usar',
        proyecto: 'Acueducto Línea Noroeste',
        proyectoSlug: '1',
        meses: 3,
        monto: '+600.00',
    },
    {
        id: 2,
        fecha: '15 nov 2026',
        tipo: 'debito',
        concepto: 'Activación de proyecto (3 meses)',
        proyecto: 'Planta de Tratamiento La Vega',
        proyectoSlug: '1',
        meses: 3,
        monto: '−300.00',
    },
    {
        id: 3,
        fecha: '01 oct 2026',
        tipo: 'credito',
        concepto: 'Proyecto suspendido, 6 meses sin usar',
        proyecto: 'Alcantarillado Boca Chica',
        proyectoSlug: '1',
        meses: 6,
        monto: '+1,200.00',
    },
    {
        id: 4,
        fecha: '10 ago 2026',
        tipo: 'debito',
        concepto: 'Activación de proyecto (3 meses)',
        proyecto: 'Acueducto Línea Noroeste',
        proyectoSlug: '1',
        meses: 3,
        monto: '−300.00',
    },
    {
        id: 5,
        fecha: '01 may 2026',
        tipo: 'credito',
        concepto: 'Proyecto archivado, 3 meses sin usar',
        proyecto: 'Carretera Santo Domingo – Yamasá',
        proyectoSlug: '1',
        meses: 3,
        monto: '+600.00',
    },
];

export const totalMovimientos = 8;

/* -------------------------------------------------------------------- Ayuda */

export const temasPopulares: string[] = [
    '¿Cómo importar un presupuesto desde Excel?',
    '¿Cómo registrar una cubicación?',
    '¿Cómo gestionar modificaciones?',
    '¿Cómo activar o reactivar un proyecto?',
    '¿Cómo funciona la facturación?',
];

export interface RecursoAyuda {
    titulo: string;
    formato: 'PDF' | 'XLSX';
    actualizado: string;
    tamano: string;
}

export const recursosAyuda: RecursoAyuda[] = [
    {
        titulo: 'Manual de usuario · CubicApp',
        formato: 'PDF',
        actualizado: 'dic 2026',
        tamano: '5.2 MB',
    },
    {
        titulo: 'Guía rápida · Primeros pasos',
        formato: 'PDF',
        actualizado: 'dic 2026',
        tamano: '1.4 MB',
    },
    {
        titulo: 'Plantilla de presupuesto de ejemplo',
        formato: 'XLSX',
        actualizado: 'dic 2026',
        tamano: '120 KB',
    },
];

/* ------------------------------------------------------------------ Ajustes */

export type IconoAviso =
    | 'carpeta'
    | 'cohete'
    | 'calendario'
    | 'circulo-x'
    | 'archivo'
    | 'apreton'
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
            {
                id: 'activacion',
                icono: 'cohete',
                aviso: 'Activación de proyectos',
                descripcion: 'Confirmación cuando se activa un proyecto.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'por-vencer',
                icono: 'calendario',
                aviso: 'Suscripción de proyecto próxima a vencer',
                descripcion:
                    'Aviso previo al vencimiento de la suscripción de un proyecto.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'vencida',
                icono: 'circulo-x',
                aviso: 'Suscripción vencida y proyecto suspendido',
                descripcion:
                    'Aviso cuando vence la suscripción y el proyecto queda suspendido.',
                plataforma: true,
                correo: true,
                obligatorio: true,
            },
            {
                id: 'archivado',
                icono: 'archivo',
                aviso: 'Proyecto archivado',
                descripcion: 'Confirmación cuando se archiva un proyecto.',
                plataforma: true,
                correo: true,
            },
        ],
    },
    {
        id: 'conciliacion',
        icono: 'apreton',
        titulo: 'Conciliación',
        avisos: [
            {
                id: 'elaborando',
                icono: 'play',
                aviso: 'Elaborando relación valorada',
                descripcion:
                    'Aviso cuando se inicia la elaboración de una relación valorada.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'revision',
                icono: 'ojo',
                aviso: 'Relación valorada enviada a revisión',
                descripcion:
                    'Aviso cuando una relación valorada entra a revisión.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'devuelta',
                icono: 'alerta',
                aviso: 'Relación valorada devuelta con observaciones',
                descripcion:
                    'Aviso cuando se devuelve con observaciones, indicando el número de veces (por ejemplo, «Devuelta con observaciones (2.ª vez)»).',
                plataforma: true,
                correo: true,
            },
            {
                id: 'atendiendo',
                icono: 'mensaje',
                aviso: 'Atendiendo observaciones',
                descripcion:
                    'Aviso cuando se están atendiendo las observaciones de una relación valorada.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'aprobada',
                icono: 'check',
                aviso: 'Relación valorada conciliada y aprobada',
                descripcion:
                    'Aviso cuando una relación valorada es conciliada y aprobada.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'metrado',
                icono: 'tabla',
                aviso: 'Edición en la hoja de metrado de una partida, luego de aprobar',
                descripcion:
                    'Aviso al editar la hoja de metrado de una partida ya aprobada; en ese caso se somete nuevamente a revisión.',
                plataforma: true,
                correo: true,
            },
        ],
    },
    {
        id: 'relaciones',
        icono: 'capas',
        titulo: 'Relaciones valoradas',
        avisos: [
            {
                id: 'adenda',
                icono: 'adenda',
                aviso: 'Creación de adenda',
                descripcion:
                    'Aviso cuando se registra una nueva adenda en el proyecto.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'pagada',
                icono: 'monedas',
                aviso: 'Relación valorada pagada',
                descripcion:
                    'Confirmación al registrar el pago de una relación valorada.',
                plataforma: true,
                correo: true,
            },
            {
                id: 'presupuesto',
                icono: 'lapiz',
                aviso: 'Modificación en el presupuesto de una relación valorada',
                descripcion:
                    'Aviso ante cambios en el presupuesto de una relación valorada.',
                plataforma: true,
                correo: true,
            },
        ],
    },
    {
        id: 'documentacion',
        icono: 'nube',
        titulo: 'Documentación',
        avisos: [
            {
                id: 'documento',
                icono: 'subir',
                aviso: 'Documento cargado en proyecto',
                descripcion:
                    'Aviso al subir un documento al expediente del proyecto.',
                plataforma: true,
                correo: true,
            },
        ],
    },
    {
        id: 'novedades',
        icono: 'megafono',
        titulo: 'Novedades de la plataforma',
        avisos: [
            {
                id: 'novedades',
                icono: 'megafono',
                aviso: 'Novedades de CubicApp',
                descripcion:
                    'Avisos sobre nuevas funciones, mejoras y actualizaciones de la plataforma.',
                plataforma: true,
                correo: true,
            },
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
    correo: 'oliver@cubicapp.com',
};

export interface PerfilOrganizacion {
    nombre: string;
    siglas: string;
}

export const perfilOrganizacion: PerfilOrganizacion = {
    nombre: 'Constructora Apólito, S.R.L.',
    siglas: 'CA, S.R.L.',
};

export const zonaHoraria = '(UTC−04:00) Santo Domingo';

// ═══ Usuarios y Facturación: contadores de las pestañas ═══════════════════

export const tabCounts = {
    usuarios: 24,
    invitaciones: 2,
};

// ═══ Usuarios ═══════════════════════════════════════════════

// Datos de ejemplo de Usuarios (13-usuarios, 14-usuarios-roles, 15-usuarios-invitaciones).
// TODO(fase-2): reemplazar por datos reales del backend.

export type DemoUserStatus = 'Activo' | 'Pendiente' | 'Inactivo';

export interface DemoUserRole {
    name: string;
    tone: StatusTone;
}

export interface DemoUserRow {
    id: string;
    name: string;
    initials: string;
    /** Color del círculo del avatar (hex del diseño). */
    avatarColor: string;
    email: string;
    role: DemoUserRole;
    projects: string;
    status: DemoUserStatus;
    lastAccess: string;
    selected?: boolean;
}

export interface DemoUserKpi {
    label: string;
    value: number;
    icon?: 'ok' | 'pending' | 'inactive' | 'expired';
}

export const userStatusTone: Record<DemoUserStatus, StatusTone> = {
    Activo: 'ok',
    Pendiente: 'rev',
    Inactivo: 'neu',
};

export const userKpis: DemoUserKpi[] = [
    { label: 'Usuarios totales', value: 24 },
    { label: 'Activos', value: 18, icon: 'ok' },
    { label: 'Pendientes', value: 2, icon: 'pending' },
    { label: 'Inactivos', value: 4, icon: 'inactive' },
];

export const userStatusOptions: DemoUserStatus[] = [
    'Activo',
    'Pendiente',
    'Inactivo',
];

export const userRows: DemoUserRow[] = [
    {
        id: 'oa',
        name: 'Oliver Apólito',
        initials: 'OA',
        avatarColor: '#0066CC',
        email: 'oliver@cubicapp.com',
        role: { name: 'Administrador', tone: 'navy' },
        projects: 'Todos (11)',
        status: 'Activo',
        lastAccess: 'Hoy, 10:24 a. m.',
        selected: true,
    },
    {
        id: 'mr',
        name: 'María Rodríguez',
        initials: 'MR',
        avatarColor: '#7A4FD0',
        email: 'mrodriguez@cubicapp.com',
        role: { name: 'Gestor de proyectos', tone: 'info' },
        projects: '5 proyectos',
        status: 'Activo',
        lastAccess: 'Ayer, 4:18 p. m.',
    },
    {
        id: 'jp',
        name: 'José Pérez',
        initials: 'JP',
        avatarColor: '#0E8A7A',
        email: 'jperez@cubicapp.com',
        role: { name: 'Supervisor', tone: 'rev' },
        projects: '3 proyectos',
        status: 'Activo',
        lastAccess: '29 nov, 9:07 a. m.',
    },
    {
        id: 'as',
        name: 'Ana Sánchez',
        initials: 'AS',
        avatarColor: '#C2410C',
        email: 'asanchez@cubicapp.com',
        role: { name: 'Colaborador', tone: 'ok' },
        projects: '2 proyectos',
        status: 'Pendiente',
        lastAccess: '—',
    },
    {
        id: 'cm',
        name: 'Carlos Méndez',
        initials: 'CM',
        avatarColor: '#5B6575',
        email: 'cmendez@cubicapp.com',
        role: { name: 'Supervisor', tone: 'rev' },
        projects: '2 proyectos',
        status: 'Activo',
        lastAccess: '27 nov, 2:15 p. m.',
    },
];

export const userPagination = {
    summary: 'Mostrando 1–5 de 24 usuarios · Datos de ejemplo',
    pages: 5,
};

// ─── Roles y permisos ───────────────────────────────────────────────────────

export interface DemoRole {
    id: string;
    name: string;
    users: string;
    system?: boolean;
}

/** Valor de una celda de la matriz: permitido, no permitido o no aplica. */
export type DemoPermission = 'yes' | 'no' | 'na';

export interface DemoPermissionGroup {
    module: string;
    rows: {
        name: string;
        values: [
            DemoPermission,
            DemoPermission,
            DemoPermission,
            DemoPermission,
            DemoPermission,
        ];
    }[];
}

export interface DemoRoleDetail {
    roleId: string;
    initials: string;
    avatarColor: string;
    name: string;
    badge: string;
    description: string;
    notice: string;
    permissions: DemoPermissionGroup[];
}

export const rolesSummary = 'Plantillas de acceso · 24 usuarios en total.';

export const roles: DemoRole[] = [
    {
        id: 'administrador',
        name: 'Administrador',
        users: '5 usuarios',
        system: true,
    },
    { id: 'gestor', name: 'Gestor de proyectos', users: '6 usuarios' },
    { id: 'supervisor', name: 'Supervisor', users: '4 usuarios' },
    { id: 'colaborador', name: 'Colaborador', users: '7 usuarios' },
    { id: 'lectura', name: 'Solo lectura', users: '2 usuarios' },
];

export const permissionColumns = [
    'Ver',
    'Crear',
    'Editar',
    'Eliminar',
    'Administrar',
] as const;

/** El diseño solo muestra el detalle del Administrador. */
export const adminRoleDetail: DemoRoleDetail = {
    roleId: 'administrador',
    initials: 'AD',
    avatarColor: '#0066CC',
    name: 'Administrador',
    badge: 'Rol del sistema',
    description:
        'Acceso total a la organización y al panel de control. No editable.',
    notice: 'Los permisos de este rol son fijos. Para personalizarlos, pulsa',
    permissions: [
        {
            module: 'Gestión de usuarios',
            rows: [
                {
                    name: 'Usuarios y directorio',
                    values: ['yes', 'yes', 'yes', 'yes', 'yes'],
                },
                {
                    name: 'Roles y permisos',
                    values: ['yes', 'yes', 'yes', 'yes', 'yes'],
                },
                {
                    name: 'Invitaciones pendientes',
                    values: ['yes', 'yes', 'na', 'yes', 'yes'],
                },
            ],
        },
        {
            module: 'Proyectos (cartera)',
            rows: [
                {
                    name: 'Todos los proyectos de la empresa',
                    values: ['yes', 'yes', 'yes', 'yes', 'yes'],
                },
            ],
        },
        {
            module: 'Facturación y suscripciones',
            rows: [
                {
                    name: 'Balance, compras y métodos de pago',
                    values: ['yes', 'no', 'yes', 'no', 'yes'],
                },
            ],
        },
        {
            module: 'Configuración de la organización',
            rows: [
                {
                    name: 'Perfil de empresa, logo y catálogos',
                    values: ['yes', 'yes', 'yes', 'yes', 'yes'],
                },
            ],
        },
    ],
};

// ─── Invitaciones ───────────────────────────────────────────────────────────

export interface DemoInvitation {
    id: string;
    email: string;
    name: string;
    initials: string;
    avatarColor: string;
    role: DemoUserRole;
    department: string;
    /** El departamento se muestra como enlace (p. ej. «Varios (2)»). */
    departmentIsLink?: boolean;
    sentBy: string;
    sentAt: string;
    expires: string;
    status: string;
    statusTone: StatusTone;
}

export const invitationKpis: DemoUserKpi[] = [
    { label: 'Pendientes', value: 2, icon: 'pending' },
    { label: 'Aceptadas', value: 14, icon: 'ok' },
    { label: 'Expiradas', value: 1, icon: 'expired' },
];

export const invitationFilters = {
    status: 'Pendientes (2)',
    department: 'Todos',
};

export const invitations: DemoInvitation[] = [
    {
        id: 'asanchez',
        email: 'asanchez@cubicapp.com',
        name: 'Ana Sánchez',
        initials: 'AS',
        avatarColor: '#C2410C',
        role: { name: 'Colaborador', tone: 'ok' },
        department: 'Viales',
        sentBy: 'Oliver Apólito',
        sentAt: 'Hoy, 9:15 a. m.',
        expires: 'Expira en 6 días',
        status: 'Pendiente',
        statusTone: 'rev',
    },
    {
        id: 'lramirez',
        email: 'lramirez@cubicapp.com',
        name: 'Luis Ramírez',
        initials: 'LR',
        avatarColor: '#5B6575',
        role: { name: 'Supervisor', tone: 'rev' },
        department: 'Varios (2)',
        departmentIsLink: true,
        sentBy: 'Oliver Apólito',
        sentAt: 'Ayer, 3:40 p. m.',
        expires: 'Expira en 5 días',
        status: 'Pendiente',
        statusTone: 'rev',
    },
];

export const invitationsSummary =
    'Mostrando 1–2 de 2 invitaciones pendientes · Datos de ejemplo';

// ═══ Facturación: historial de compras ═══════════════════════════════════════════════

/**
 * Datos de ejemplo del área «facturación»: historial de compras.
 * El resumen del balance, los movimientos y el carrito están en `demo.ts`.
 * TODO(fase-2): reemplazar por datos reales del backend.
 */

/* ------------------------------------------------------- Historial de compras */

export interface ResumenCompras {
    totalComprado: string;
    comprasCompletadas: number;
    ahorroAcumulado: string;
    /** Ahorro como porcentaje aproximado del total, p. ej. «≈ 8.6 %». */
    ahorroPorcentaje: string;
}

export const resumenCompras: ResumenCompras = {
    totalComprado: '$ 14,820.00',
    comprasCompletadas: 12,
    ahorroAcumulado: '$ 1,386.00',
    ahorroPorcentaje: '≈ 8.6 %',
};

export const filtrosCompras = {
    periodo: 'Últimos 12 meses',
    estado: 'Todos',
};

/** Ícono del método de pago: tarjeta genérica, logotipo de Visa o de Mastercard. */
export type MarcaPago = 'tarjeta' | 'visa' | 'mastercard';

export type EstadoCompra = 'pagado' | 'pendiente' | 'reembolsado';

export interface Compra {
    id: string;
    fecha: string;
    orden: string;
    detalle: string;
    marca: MarcaPago;
    metodo: string;
    plazo: string;
    total: string;
    estado: EstadoCompra;
}

export const compras: Compra[] = [
    {
        id: 'ORD-2026-014',
        fecha: '15 dic 2026',
        orden: 'ORD-2026-014',
        detalle: 'Lote 1 · Redes Sanitarias (6 m) + 1 más',
        marca: 'tarjeta',
        metodo: 'Visa ···· 4417',
        plazo: 'Semestral',
        total: '$ 2,880.00',
        estado: 'pagado',
    },
    {
        id: 'ORD-2026-013',
        fecha: '10 sep 2026',
        orden: 'ORD-2026-013',
        detalle: 'Rehabilitación Camino Vecinal (3 m)',
        marca: 'mastercard',
        metodo: 'Mastercard ···· 0921',
        plazo: 'Trimestral',
        total: '$ 720.00',
        estado: 'pagado',
    },
    {
        id: 'ORD-2026-012',
        fecha: '20 jun 2026',
        orden: 'ORD-2026-012',
        detalle: 'Acueducto Línea Noroeste (12 m)',
        marca: 'visa',
        metodo: 'Visa ···· 4417',
        plazo: 'Anual',
        total: '$ 4,320.00',
        estado: 'pagado',
    },
    {
        id: 'ORD-2026-011',
        fecha: '18 abr 2026',
        orden: 'ORD-2026-011',
        detalle: 'Hospital Municipal Moca (3 m) + 2 más',
        marca: 'tarjeta',
        metodo: 'Balance + tarjeta',
        plazo: 'Trimestral',
        total: '$ 2,160.00',
        estado: 'pendiente',
    },
    {
        id: 'ORD-2026-010',
        fecha: '28 feb 2026',
        orden: 'ORD-2026-010',
        detalle: 'Liceo Técnico La Vega (6 m)',
        marca: 'visa',
        metodo: 'Visa ···· 4417',
        plazo: 'Semestral',
        total: '$ 1,440.00',
        estado: 'pagado',
    },
    {
        id: 'ORD-2026-009',
        fecha: '12 ene 2026',
        orden: 'ORD-2026-009',
        detalle: 'Puente Río Yaque (3 m)',
        marca: 'mastercard',
        metodo: 'Mastercard ···· 0921',
        plazo: 'Trimestral',
        total: '$ 720.00',
        estado: 'reembolsado',
    },
];

export const totalCompras = 12;
export const paginasCompras = 2;
