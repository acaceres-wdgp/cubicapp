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
    organization: { name: 'Constructora OR, SRL', initials: 'OR' },
    user: { name: 'Oliver Apólito', initials: 'OA', email: 'oliver@constructoraor.com' },
    notifications: 1,
    cartItems: 2,
    expiringSubscription: { count: 1, project: 'Lote 1 · Redes Sanitarias', date: '31 ene 2027' },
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
        { name: 'Constructora Hidalgo', role: 'Contratista', projects: 4, color: 'blue' },
        { name: 'Supervisora Norte', role: 'Supervisión', projects: 2, color: 'orange' },
    ],
};
