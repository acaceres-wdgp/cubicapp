// ---------------------------------------------------------------------------
// Mock data for CubicApp dashboards (contractor & admin)
// ---------------------------------------------------------------------------

export interface MockProject {
    id: number;
    name: string;
    group: string;
    role: 'Contratista' | 'Supervisión';
    contractual: string;
    cubicado: string;
    adendado: string;
    fisica: string;
    lastCubication: {
        number: number;
        status: 'aprobada' | 'en conciliación' | 'sometida' | 'pagada';
    };
}

export interface MockStat {
    label: string;
    value: string;
    subtitle?: string;
    subtitleColor?: string;
    progress?: { value: number; color: string };
}

export interface MockOrganization {
    id: number;
    name: string;
    plan: string;
    users: number;
    projects: number;
    credits: number;
    status: 'Activa' | 'Saldo bajo' | 'Suspendida';
}

export interface MockPendingProject {
    id: number;
    name: string;
    partidas: number;
    plan: 'Básico' | 'Premium';
    credits: number;
}

export interface MockCreditPurchase {
    id: number;
    org: string;
    credits: number;
    amount: string;
    date: string;
    method: string;
}

// ---------------------------------------------------------------------------
// Contractor dashboard
// ---------------------------------------------------------------------------

export const projects: MockProject[] = [
    {
        id: 1,
        name: 'Puente río Yaque del Norte',
        group: 'Grupo Acueductos',
        role: 'Contratista',
        contractual: 'RD$ 184.5 M',
        cubicado: 'RD$ 112.3 M',
        adendado: '8.4 %',
        fisica: '61 %',
        lastCubication: { number: 7, status: 'aprobada' },
    },
    {
        id: 2,
        name: 'Hospital Municipal Moca',
        group: 'Grupo Edificaciones',
        role: 'Contratista',
        contractual: 'RD$ 226.0 M',
        cubicado: 'RD$ 98.7 M',
        adendado: '12.1 %',
        fisica: '44 %',
        lastCubication: { number: 4, status: 'en conciliación' },
    },
    {
        id: 3,
        name: 'Acueducto Línea Noroeste',
        group: 'Grupo Acueductos',
        role: 'Supervisión',
        contractual: 'RD$ 158.2 M',
        cubicado: 'RD$ 121.6 M',
        adendado: '4.0 %',
        fisica: '77 %',
        lastCubication: { number: 9, status: 'sometida' },
    },
    {
        id: 4,
        name: 'Liceo Técnico La Vega',
        group: 'Grupo Edificaciones',
        role: 'Contratista',
        contractual: 'RD$ 96.4 M',
        cubicado: 'RD$ 51.0 M',
        adendado: '6.5 %',
        fisica: '53 %',
        lastCubication: { number: 5, status: 'pagada' },
    },
];

export const dashboardStats: MockStat[] = [
    {
        label: 'Monto contractual',
        value: 'RD$ 742.8 M',
        subtitle: 'Base de 5 contratos',
    },
    {
        label: 'Monto cubicado',
        value: 'RD$ 418.1 M',
        subtitle: '+RD$ 36.2 M este mes',
        subtitleColor: 'text-exito',
    },
    {
        label: 'Monto adendado',
        value: 'RD$ 61.0 M',
        subtitle: '8.2 % del monto base',
        subtitleColor: 'text-naranja-texto',
    },
    {
        label: 'Ejecución física',
        value: '58.4 %',
        progress: { value: 58, color: 'bg-azul-cubo' },
    },
    {
        label: 'Ejecución financiera',
        value: '52.1 %',
        progress: { value: 52, color: 'bg-naranja' },
    },
];

// ---------------------------------------------------------------------------
// Admin dashboard
// ---------------------------------------------------------------------------

export const organizations: MockOrganization[] = [
    {
        id: 1,
        name: 'Constructora Hidalgo',
        plan: 'Premium',
        users: 12,
        projects: 8,
        credits: 340,
        status: 'Activa',
    },
    {
        id: 2,
        name: 'Supervisora Norte',
        plan: 'Premium',
        users: 8,
        projects: 5,
        credits: 85,
        status: 'Saldo bajo',
    },
    {
        id: 3,
        name: 'Ingeniería MRD',
        plan: 'Básico',
        users: 4,
        projects: 3,
        credits: 120,
        status: 'Activa',
    },
    {
        id: 4,
        name: 'Consorcio Puentes RD',
        plan: 'Premium',
        users: 15,
        projects: 11,
        credits: 0,
        status: 'Suspendida',
    },
    {
        id: 5,
        name: 'MOPC – Dirección Regional Norte',
        plan: 'Básico',
        users: 6,
        projects: 4,
        credits: 200,
        status: 'Activa',
    },
];

export const pendingProjects: MockPendingProject[] = [
    {
        id: 1,
        name: 'Planta potabilizadora Licey',
        partidas: 142,
        plan: 'Premium',
        credits: 120,
    },
    {
        id: 2,
        name: 'Hospital Municipal Moca – Fase 2',
        partidas: 88,
        plan: 'Básico',
        credits: 70,
    },
];

export const creditPurchases: MockCreditPurchase[] = [
    {
        id: 1,
        org: 'Constructora Hidalgo',
        credits: 200,
        amount: 'RD$ 40,000',
        date: '2026-12-10',
        method: 'Tarjeta de crédito',
    },
    {
        id: 2,
        org: 'MOPC – Dirección Regional Norte',
        credits: 100,
        amount: 'RD$ 20,000',
        date: '2026-12-08',
        method: 'Transferencia bancaria',
    },
    {
        id: 3,
        org: 'Ingeniería MRD',
        credits: 50,
        amount: 'RD$ 10,000',
        date: '2026-12-05',
        method: 'Tarjeta de crédito',
    },
];

export const adminStats: MockStat[] = [
    {
        label: 'Organizaciones activas',
        value: '5',
        subtitle: '1 con saldo bajo',
        subtitleColor: 'text-alerta-texto',
    },
    {
        label: 'Proyectos activos',
        value: '31',
        subtitle: '2 pendientes de activación',
    },
    {
        label: 'Usuarios registrados',
        value: '45',
        subtitle: '+3 esta semana',
        subtitleColor: 'text-exito',
    },
    {
        label: 'Créditos vendidos (mes)',
        value: '350',
        subtitle: 'RD$ 70,000 facturados',
    },
    {
        label: 'Créditos consumidos (mes)',
        value: '280',
        progress: { value: 80, color: 'bg-azul-cubo' },
    },
];
