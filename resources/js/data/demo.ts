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
// Datos de ejemplo del panel de control y de la lista de proyectos (diseño v3).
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
    shown: number;
    total: number;
    /** Chips visibles en la barra de filtros. */
    chips: string[];
    /** Filtros activos que no caben en la barra («+1 filtro más»). */
    hiddenCount: number;
}

export const panelFilters: DemoPanelFilterSummary = {
    shown: 5,
    total: 11,
    chips: ['País: RD', 'Tipo: Edificación', 'Ejec. física ≥ 70 %'],
    hiddenCount: 1,
};

export type DemoKpiIcon = 'contract' | 'addendum' | 'total' | 'certified';

export interface DemoKpi {
    icon: DemoKpiIcon;
    label: string;
    value: string;
    hint: string;
    hintTone: 'neutral' | 'orange' | 'green';
    highlight?: boolean;
}

export const panelKpis: DemoKpi[] = [
    {
        icon: 'contract',
        label: 'Monto contractual',
        value: '$ 52,850,000.00',
        hint: 'Suma de 5 contratos',
        hintTone: 'neutral',
        highlight: true,
    },
    {
        icon: 'addendum',
        label: 'Monto adendado',
        value: '$ 6,340,000.00',
        hint: '12.0 % del contractual',
        hintTone: 'orange',
    },
    {
        icon: 'total',
        label: 'Contratado + adendado',
        value: '$ 59,190,000.00',
        hint: 'Base para el avance financiero',
        hintTone: 'neutral',
    },
    {
        icon: 'certified',
        label: 'Certificado',
        value: '$ 40,285,500.00',
        hint: '68.1 % del contratado',
        hintTone: 'green',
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
}

export interface DemoCertificationStates {
    total: number;
    states: DemoCertificationState[];
}

export const certificationStates: DemoCertificationStates = {
    total: 47,
    states: [
        { label: 'En preparación', percent: 40, color: '#0A84FF' },
        { label: 'En revisión', percent: 15, color: '#F5A000' },
        { label: 'Aprobadas', percent: 30, color: '#17692F' },
        { label: 'Con observaciones', percent: 10, color: '#C62828' },
        { label: 'Certificadas', percent: 5, color: '#0B2A5B' },
    ],
};

export const panelProgress = {
    physical: 78.9,
    financial: 76.3,
};

export type DemoActivityKind = 'approved' | 'addendum' | 'invited' | 'review';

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
        contractor: 'Constructora OR, SRL',
        contractAmount: '$ 22,600,000.00',
        certified: '$ 15,130,000.00',
        physical: 81.2,
        status: { label: 'Aprobada', tone: 'ok' },
    },
    {
        id: '1',
        name: 'Liceo Técnico La Vega',
        contractor: 'Constructora OR, SRL',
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
        contractor: 'Constructora OR, SRL',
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
            'Constructora OR, SRL',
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

export interface DemoRangeFilter {
    id: 'physical' | 'financial';
    label: string;
    min: string;
    max: string;
}

export const rangeFilters: DemoRangeFilter[] = [
    { id: 'physical', label: 'Ejec. física', min: '70.0 %', max: '100.0 %' },
    {
        id: 'financial',
        label: 'Ejec. financiera',
        min: '60.0 %',
        max: '90.0 %',
    },
];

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
export const ahorroPorPeriodo: {
    titulo: string;
    meses: string;
    ahorro: string;
}[] = [
    { titulo: '2 trimestres', meses: '6 meses', ahorro: '10 % de ahorro' },
    { titulo: '3 trimestres', meses: '9 meses', ahorro: '15 % de ahorro' },
    { titulo: '4 trimestres', meses: '12 meses', ahorro: '20 % de ahorro' },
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
                aviso: 'Suscripción próxima a vencer',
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
                    'Aviso cuando vence la suscripción y el proyecto queda en modo consulta.',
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
        icono: 'usuarios',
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
                aviso: 'Devuelta con observaciones',
                descripcion:
                    'Indica el número de veces, por ejemplo «Devuelta con observaciones (2.ª vez)».',
                plataforma: true,
                correo: true,
            },
            {
                id: 'atendiendo',
                icono: 'mensaje',
                aviso: 'Atendiendo observaciones',
                descripcion:
                    'Aviso cuando se atienden las observaciones de una relación valorada.',
                plataforma: false,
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
                aviso: 'Edición de hoja de metrado tras aprobar',
                descripcion:
                    'Aviso al editar la hoja de metrado de una partida ya aprobada (vuelve a revisión).',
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
                aviso: 'Modificación del presupuesto',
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
                aviso: 'Documento cargado en el proyecto',
                descripcion:
                    'Aviso al subir un documento al expediente del proyecto.',
                plataforma: false,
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
                descripcion: 'Nuevas funciones, mejoras y actualizaciones.',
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

// ═══ Usuarios y Facturación: contadores de las pestañas ═══════════════════

export const tabCounts = {
    usuarios: 24,
    invitaciones: 2,
};
