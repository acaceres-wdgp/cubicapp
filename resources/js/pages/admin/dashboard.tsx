import { Head } from '@inertiajs/react';
import { ResponsiveTable, type TableColumn } from '@/components/cubicapp/legacy/responsive-table';
import { StatCard } from '@/components/cubicapp/legacy/stat-card';

type AdminTeam = {
    id: number;
    name: string;
    slug: string;
    is_personal: boolean;
    members_count: number;
    created_at: string;
};

type Props = {
    stats: { teams: number; users: number };
    teams: AdminTeam[];
};

const adminStats = [
    { label: 'Organizaciones', value: '128', subtitle: '+9 este mes', subtitleColor: 'text-azul-sobre-oscuro', navy: true },
    { label: 'Usuarios registrados', value: '1,942', subtitle: '612 activos en 30 días' },
    { label: 'Proyectos activos', value: '347', subtitle: '41 pendientes de activación', subtitleColor: 'text-naranja-texto' },
    { label: 'Créditos vendidos (mes)', value: '18,400', subtitle: '+14 % vs. noviembre', subtitleColor: 'text-exito' },
    { label: 'Ingresos (mes)', value: 'US$ [MONTO]', subtitle: 'Según tarifa por crédito' },
];

interface OrgRow {
    name: string;
    type: string;
    users: number;
    projects: string;
    credits: string;
    status: string;
    date: string;
}

const orgRows: OrgRow[] = [
    { name: 'Constructora Hidalgo', type: 'Contratista', users: 24, projects: '5 activos · 2 pend.', credits: '340', status: 'Activa', date: '12 mar 2026' },
    { name: 'Ministerio de Obras (Regional Norte)', type: 'Contratante', users: 61, projects: '38 activos', credits: '2,120', status: 'Activa', date: '02 feb 2026' },
    { name: 'Supervisora Norte SRL', type: 'Supervisión', users: 9, projects: '11 activos', credits: '40', status: 'Saldo bajo', date: '21 abr 2026' },
    { name: 'Ingeniería Cibao', type: 'Contratista', users: 6, projects: '0 activos · 3 pend.', credits: '0', status: 'Sin activar', date: '08 dic 2026' },
    { name: 'Obras Atlántico', type: 'Contratista', users: 14, projects: '4 paralizados', credits: '120', status: 'Suspendida', date: '30 may 2026' },
];

const statusStyles: Record<string, string> = {
    Activa: 'bg-exito-fondo text-exito',
    'Saldo bajo': 'bg-alerta-fondo text-alerta-texto',
    'Sin activar': 'bg-superficie text-gris-tecnico border border-borde',
    Suspendida: 'bg-error-fondo text-error',
};

const creditPurchases = [
    { org: 'Ministerio de Obras (Regional Norte)', amount: '+1,500' },
    { org: 'Constructora Hidalgo', amount: '+400' },
    { org: 'Supervisora Norte SRL', amount: '+200' },
];

const orgColumns: TableColumn<OrgRow>[] = [
    { key: 'name', header: 'Organización', render: (o) => o.name, titleColumn: true },
    { key: 'type', header: 'Tipo', render: (o) => o.type },
    { key: 'users', header: 'Usuarios', render: (o) => o.users },
    { key: 'projects', header: 'Proyectos', render: (o) => o.projects },
    { key: 'credits', header: 'Créditos', render: (o) => o.credits },
    {
        key: 'status',
        header: 'Estado',
        render: (o) => (
            <span className={`inline-block rounded-sm px-2 py-0.5 text-xs font-semibold ${statusStyles[o.status] ?? ''}`}>
                {o.status}
            </span>
        ),
    },
    { key: 'date', header: 'Alta', render: (o) => o.date },
    { key: 'action', header: '', render: () => <a href="#" className="text-enlace hover:text-enlace-hover">Ver</a> },
];

export default function AdminDashboard(_props: Props) {
    return (
        <>
            <Head title="Resumen de la plataforma" />

            <div className="flex flex-col gap-4 px-4 pt-5 pb-8 md:gap-6 md:p-7">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-3 md:gap-4">
                    <div className="w-full md:w-auto md:flex-1">
                        <h1 className="font-display text-2xl font-bold md:text-[28px]">Resumen de la plataforma</h1>
                        <p className="mt-1 text-sm text-gris-tecnico">Diciembre 2026 · Datos de ejemplo</p>
                    </div>
                    <label htmlFor="adm-q" className="sr-only">Buscar</label>
                    <input
                        id="adm-q"
                        placeholder="Buscar organización, usuario o proyecto"
                        className="h-10 w-full rounded-md border border-borde bg-white px-3.5 text-sm md:h-11 md:w-80"
                    />
                    {/* TODO(fase-2): asignar créditos funcional */}
                    <button className="h-10 rounded-md bg-navy px-4 text-[13px] font-semibold text-white md:h-11 md:px-[18px] md:text-sm">Asignar créditos</button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-5">
                    {adminStats.map((s, i) => (
                        <StatCard
                            key={s.label}
                            label={s.label}
                            value={s.value}
                            subtitle={s.subtitle}
                            subtitleColor={s.subtitleColor}
                            className={`max-md:p-3.5 max-md:[&>p]:text-[19px] ${i === 0 ? 'border-navy bg-navy text-white [&>span]:text-texto-claro-navy' : ''} ${i === adminStats.length - 1 && adminStats.length % 2 !== 0 ? 'max-md:col-span-2' : ''}`}
                        />
                    ))}
                </div>

                {/* Organizations table with filter tabs */}
                <div>
                    <div className="mb-3 flex flex-wrap items-center gap-3">
                        <h2 className="flex-1 font-display text-lg font-medium">Organizaciones (tenants)</h2>
                        <span className="rounded-sm bg-[#E6F1FF] px-2.5 py-1.5 text-[13px] font-medium text-[#0052A3]">Todas</span>
                        <span className="px-2.5 py-1.5 text-[13px] text-gris-tecnico">Con saldo bajo</span>
                        <span className="px-2.5 py-1.5 text-[13px] text-gris-tecnico">Suspendidas</span>
                    </div>
                    <ResponsiveTable columns={orgColumns} data={orgRows} keyField="name" />
                </div>

                {/* Credits purchases + Ad spaces */}
                <div className="flex flex-wrap gap-4 md:gap-6">
                    <div className="min-w-0 flex-[1_1_360px] rounded-lg bg-navy p-5 text-white">
                        <h2 className="mb-3 font-display text-lg font-medium">Compras de créditos recientes</h2>
                        <div className="tabular-nums flex flex-col gap-2.5 text-sm">
                            {creditPurchases.map((p) => (
                                <div key={p.org} className="flex justify-between">
                                    <span>{p.org}</span>
                                    <b>{p.amount}</b>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="min-w-0 flex-[1_1_360px] rounded-lg border border-borde bg-white p-5">
                        <h2 className="mb-3 font-display text-lg font-medium">Espacios de anuncio</h2>
                        <div className="flex flex-col gap-2.5 text-sm">
                            <div className="flex justify-between">
                                <span>Landing · banner principal</span>
                                <span className="font-semibold text-exito">Ocupado hasta 31 ene</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Panel · lateral</span>
                                <span className="text-gris-tecnico">Disponible</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
