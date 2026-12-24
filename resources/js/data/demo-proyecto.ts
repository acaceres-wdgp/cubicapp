/**
 * Datos de ejemplo de las pestañas del proyecto (design/html/plataforma/06..11-proyecto-*.html).
 * TODO(fase-2): reemplazar por los datos reales del proyecto.
 */

import type { StatusTone } from '@/components/cubicapp/status-badge';

/** Clave del ícono; cada página la traduce a un ícono de lucide-react. */
export type ProjectIconKey = 'document' | 'layers' | 'database' | 'check' | 'calendar' | 'hash' | 'document-plus' | 'pin';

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
    certification: { number: string; status: { label: string; tone: StatusTone } };
    subscription: { plan: string; expires: string };
    progress: { physical: number; financial: number };
    term: { range: string; detail: string };
}

export const projectSummary: ProjectSummary = {
    kpis: [
        { label: 'Monto contractual', value: '$ 13,500,000.00', icon: 'document', highlight: true },
        { label: 'Monto adendado', value: '$ 2,400,000.00', icon: 'layers', hint: '17.8 % del contractual', hintTone: 'orange' },
        { label: 'Contratado + adenda', value: '$ 15,900,000.00', icon: 'database' },
        { label: 'Certificado', value: '$ 15,213,000.00', icon: 'check', hint: '95.7 % del contratado', hintTone: 'green' },
    ],
    certification: { number: 'N.º 8', status: { label: 'En revisión', tone: 'rev' } },
    subscription: { plan: 'Premium', expires: '31 ene 2027' },
    progress: { physical: 77.6, financial: 75.5 },
    term: { range: '15 ene 2026 – 15 mar 2027', detail: '14 meses, con adenda N.º 01.' },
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
    { number: 8, period: '01 nov – 30 nov 2026', submitted: '02 dic 2026', approved: '—', paid: '—', daysToApprove: '—', daysToPay: '—', totalDays: '—', amount: '$ 1,313,000.00', accumulated: '$ 15,213,000.00', physical: '77.6 %', financial: '75.5 %', status: { label: 'En revisión', tone: 'rev' }, hasDocument: false },
    { number: 7, period: '01 oct – 31 oct 2026', submitted: '02 nov 2026', approved: '09 nov 2026', paid: '—', daysToApprove: '7', daysToPay: '—', totalDays: '—', amount: '$ 1,420,000.00', accumulated: '$ 13,900,000.00', physical: '75.4 %', financial: '74.8 %', status: { label: 'Aprobada', tone: 'info' }, hasDocument: true },
    { number: 6, period: '01 sep – 30 sep 2026', submitted: '02 oct 2026', approved: '10 oct 2026', paid: '18 oct 2026', daysToApprove: '8', daysToPay: '8', totalDays: '16', amount: '$ 1,260,000.00', accumulated: '$ 12,480,000.00', physical: '72.1 %', financial: '71.6 %', status: { label: 'Pagada', tone: 'ok' }, hasDocument: true },
    { number: 5, period: '01 ago – 31 ago 2026', submitted: '01 sep 2026', approved: '08 sep 2026', paid: '17 sep 2026', daysToApprove: '7', daysToPay: '9', totalDays: '16', amount: '$ 1,240,000.00', accumulated: '$ 11,220,000.00', physical: '68.3 %', financial: '66.9 %', status: { label: 'Pagada', tone: 'ok' }, hasDocument: true },
    { number: 4, period: '01 jul – 31 jul 2026', submitted: '03 ago 2026', approved: '10 ago 2026', paid: '17 ago 2026', daysToApprove: '7', daysToPay: '7', totalDays: '14', amount: '$ 1,150,000.00', accumulated: '$ 9,980,000.00', physical: '62.7 %', financial: '61.8 %', status: { label: 'Pagada', tone: 'ok' }, hasDocument: true },
    { number: 3, period: '01 jun – 30 jun 2026', submitted: '02 jul 2026', approved: '09 jul 2026', paid: '16 jul 2026', daysToApprove: '7', daysToPay: '7', totalDays: '14', amount: '$ 1,130,000.00', accumulated: '$ 8,830,000.00', physical: '57.9 %', financial: '56.4 %', status: { label: 'Pagada', tone: 'ok' }, hasDocument: true },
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
        { name: 'Certificaciones', count: 8, files: ['Certif. N.º 8.pdf', 'Certif. N.º 7.pdf', 'Certif. N.º 6.pdf'] },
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
    { name: 'Certif. N.º 8.pdf', type: 'PDF', size: '2.45 MB', uploaded: '02 dic 2026', uploadedBy: 'Juan Pérez' },
    { name: 'Certif. N.º 7.pdf', type: 'PDF', size: '2.47 MB', uploaded: '02 nov 2026', uploadedBy: 'Juan Pérez' },
    { name: 'Certif. N.º 6.pdf', type: 'PDF', size: '2.39 MB', uploaded: '02 oct 2026', uploadedBy: 'María Santos' },
    { name: 'Certif. N.º 5.pdf', type: 'PDF', size: '2.41 MB', uploaded: '01 sep 2026', uploadedBy: 'María Santos' },
    { name: 'Certif. N.º 4.pdf', type: 'PDF', size: '2.36 MB', uploaded: '03 ago 2026', uploadedBy: 'Carlos Méndez' },
    { name: 'Certif. N.º 3.pdf', type: 'PDF', size: '2.40 MB', uploaded: '02 jul 2026', uploadedBy: 'Carlos Méndez' },
    { name: 'Certif. N.º 2.pdf', type: 'PDF', size: '2.38 MB', uploaded: '02 jun 2026', uploadedBy: 'Juan Pérez' },
    { name: 'Certif. N.º 1.pdf', type: 'PDF', size: '2.35 MB', uploaded: '04 may 2026', uploadedBy: 'Juan Pérez' },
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
    { name: 'AquaConstrucción, SRL', role: 'Contratista', email: 'contacto@aquaconstruccion.com', phone: '(809) 555-0101', isMine: true, expanded: true },
    { name: 'INAPA', role: 'Contratante', email: 'proyectos@inapa.gob.do', phone: '(809) 555-0202' },
    { name: 'ConsulTec, SRL', role: 'Supervisión', email: 'supervision@consultec.com', phone: '(809) 555-0303' },
    { name: 'GeoEstudios, SRL', role: 'Diseño', email: 'diseno@geoestudios.com', phone: '(809) 555-0404' },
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
    { name: 'Provincia', value: 'Monte Plata', options: [{ label: 'Monte Plata' }] },
    { name: 'Fuente de financiamiento', value: 'BID', options: [{ label: 'BID' }] },
    {
        name: 'Tipo de proyecto',
        value: 'Acueducto',
        options: [
            { label: 'Acueducto' },
            { label: 'Saneamiento' },
            { label: 'Planta de tratamiento', lockedReason: 'En uso en 2 proyectos' },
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
    { label: 'N.º de contrato', value: '01/2026', icon: 'hash', editable: true },
    { label: 'N.º de adenda', value: '01', icon: 'document-plus', editable: false },
    { label: 'Monto contractual', value: '$ 13,500,000.00', icon: 'database', editable: false },
    { label: 'Monto adendado', value: '$ 2,400,000.00', icon: 'layers', editable: false },
    { label: 'Monto contractual + adenda', value: '$ 15,900,000.00', icon: 'database', editable: false },
    {
        label: 'Coordenadas',
        value: '18.4756, -70.5289',
        icon: 'pin',
        link: { label: 'Abrir en Google Maps ↗', href: 'https://maps.google.com' },
        editable: true,
    },
    { label: 'Vigencia contractual', value: '15 ene 2026 – 15 mar 2027', note: '(14 meses)', icon: 'calendar', editable: true },
];
