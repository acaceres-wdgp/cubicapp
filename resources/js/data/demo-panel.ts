// ---------------------------------------------------------------------------
// Datos de ejemplo del panel de control y de la lista de proyectos (diseño v3).
// Se fusionarán en demo.ts. TODO(fase-2): reemplazar por props de Inertia.
// ---------------------------------------------------------------------------

export type DemoTone = 'ok' | 'rev' | 'info' | 'err' | 'neu' | 'orange' | 'navy';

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
    { icon: 'contract', label: 'Monto contractual', value: '$ 52,850,000.00', hint: 'Suma de 5 contratos', hintTone: 'neutral', highlight: true },
    { icon: 'addendum', label: 'Monto adendado', value: '$ 6,340,000.00', hint: '12.0 % del contractual', hintTone: 'orange' },
    { icon: 'total', label: 'Contratado + adendado', value: '$ 59,190,000.00', hint: 'Base para el avance financiero', hintTone: 'neutral' },
    { icon: 'certified', label: 'Certificado', value: '$ 40,285,500.00', hint: '68.1 % del contratado', hintTone: 'green' },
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
    { kind: 'approved', title: 'Certificación N.º 7 aprobada', project: 'Puente Río Yaque', when: 'Hoy, 4:37 p. m.' },
    { kind: 'addendum', title: 'Adenda registrada', project: 'Acueducto Línea Noroeste', when: 'Ayer, 11:18 a. m.' },
    { kind: 'invited', title: 'Usuario invitado', project: 'Liceo Técnico La Vega', when: '30 nov, 2:15 p. m.' },
    { kind: 'review', title: 'Certificación N.º 6 en revisión', project: 'Hospital Municipal Moca', when: '29 nov, 4:20 p. m.' },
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
    { id: 'edificaciones', name: 'Departamento de Edificaciones', count: 5, projects: [] },
    { id: 'viales', name: 'Departamento de Viales', count: 2, projects: [] },
    { id: 'otros', name: 'Otros departamentos', count: 2, projects: [] },
    { id: 'sin-asignar', name: 'Sin asignar', count: 2, projects: [] },
];

/** Estado inicial del árbol: departamentos desplegados y seleccionado. */
export const departmentTreeDefaults = {
    expanded: ['acueductos'],
    selected: 'edificaciones',
};

export type DemoTemplateStateIcon = 'all' | 'active' | 'pending' | 'suspended' | 'archived';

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
    { id: '1', name: 'Hospital Municipal Moca', contractor: 'Constructora OR, SRL', contractAmount: '$ 22,600,000.00', certified: '$ 15,130,000.00', physical: 81.2, status: { label: 'Aprobada', tone: 'ok' } },
    { id: '1', name: 'Liceo Técnico La Vega', contractor: 'Constructora OR, SRL', contractAmount: '$ 9,640,000.00', certified: '$ 7,120,000.00', physical: 76.4, status: { label: 'En revisión', tone: 'rev' } },
    { id: '1', name: 'Centro de Salud Moca', contractor: 'EdiCaribe, SRL', contractAmount: '$ 8,250,000.00', certified: '$ 6,150,000.00', physical: 74.9, status: { label: 'En preparación', tone: 'info' } },
    { id: '1', name: 'Escuela Básica Licey', contractor: 'Constructora OR, SRL', contractAmount: '$ 6,420,000.00', certified: '$ 4,880,000.00', physical: 72.3, status: { label: 'Con observaciones', tone: 'err' } },
    { id: '1', name: 'Edificio Gobernación', contractor: 'Obras del Norte, SRL', contractAmount: '$ 5,940,000.00', certified: '$ 4,310,000.00', physical: 70.4, status: { label: 'Certificada', tone: 'navy' } },
];

// ─── Panel de filtros de proyectos ──────────────────────────────────────────

export interface DemoSelectFilter {
    id: string;
    label: string;
    /** Primera opción = sin filtro. */
    options: string[];
}

export const generalFilters: DemoSelectFilter[] = [
    { id: 'contratista', label: 'Contratista', options: ['Todos', 'Constructora OR, SRL', 'EdiCaribe, SRL', 'Obras del Norte, SRL'] },
    { id: 'contratante', label: 'Contratante', options: ['Todos'] },
    { id: 'supervision', label: 'Supervisión', options: ['Todos'] },
    { id: 'estado', label: 'Estado (certificación)', options: ['Todos los estados', 'En preparación', 'En revisión', 'Aprobada', 'Con observaciones', 'Certificada'] },
];

export interface DemoRangeFilter {
    id: 'physical' | 'financial';
    label: string;
    min: string;
    max: string;
}

export const rangeFilters: DemoRangeFilter[] = [
    { id: 'physical', label: 'Ejec. física', min: '70.0 %', max: '100.0 %' },
    { id: 'financial', label: 'Ejec. financiera', min: '60.0 %', max: '90.0 %' },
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
    { id: 'pais', label: 'País', chipPrefix: 'País', empty: 'Todos', options: ['RD'], selected: ['RD'] },
    { id: 'region', label: 'Región', chipPrefix: 'Región', empty: 'Todas', options: [], selected: [] },
    { id: 'provincia', label: 'Provincia', chipPrefix: 'Provincia', empty: 'Todas', options: [], selected: [] },
    { id: 'tipo', label: 'Tipo de proyecto', chipPrefix: 'Tipo', empty: 'Todos', options: ['Edificación'], selected: ['Edificación'] },
];
