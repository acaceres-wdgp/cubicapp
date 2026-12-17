import { Head } from '@inertiajs/react';
import { StatCard } from '@/components/cubicapp/stat-card';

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

const orgRows = [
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

export default function AdminDashboard(_props: Props) {
    return (
        <>
            <Head title="Resumen de la plataforma" />

            <div className="flex flex-col gap-6 p-7">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex-1">
                        <h1 className="font-display text-[28px] font-bold">Resumen de la plataforma</h1>
                        <p className="mt-1 text-sm text-gris-tecnico">Diciembre 2026 · Datos de ejemplo</p>
                    </div>
                    <label htmlFor="adm-q" className="sr-only">Buscar</label>
                    <input
                        id="adm-q"
                        placeholder="Buscar organización, usuario o proyecto"
                        className="h-11 w-80 rounded-md border border-borde bg-white px-3.5 text-sm"
                    />
                    {/* TODO(fase-2): asignar créditos funcional */}
                    <button className="h-11 rounded-md bg-navy px-[18px] text-sm font-semibold text-white">Asignar créditos</button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
                    {adminStats.map((s, i) => (
                        <StatCard
                            key={s.label}
                            label={s.label}
                            value={s.value}
                            subtitle={s.subtitle}
                            subtitleColor={s.subtitleColor}
                            className={i === 0 ? 'border-navy bg-navy text-white [&>span]:text-texto-claro-navy' : undefined}
                        />
                    ))}
                </div>

                {/* Organizations table */}
                <div className="overflow-x-auto rounded-lg border border-borde bg-white p-2">
                    <div className="flex flex-wrap items-center gap-3 px-3 py-3">
                        <h2 className="flex-1 font-display text-lg font-medium">Organizaciones (tenants)</h2>
                        <span className="rounded-sm bg-[#E6F1FF] px-2.5 py-1.5 text-[13px] font-medium text-[#0052A3]">Todas</span>
                        <span className="px-2.5 py-1.5 text-[13px] text-gris-tecnico">Con saldo bajo</span>
                        <span className="px-2.5 py-1.5 text-[13px] text-gris-tecnico">Suspendidas</span>
                    </div>
                    <table className="w-full min-w-[820px] border-collapse">
                        <thead>
                            <tr className="bg-hielo">
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Organización</th>
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Tipo</th>
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Usuarios</th>
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Proyectos</th>
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Créditos</th>
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Estado</th>
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Alta</th>
                                <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico"></th>
                            </tr>
                        </thead>
                        <tbody className="tabular-nums">
                            {orgRows.map((o) => (
                                <tr key={o.name} className="border-b border-hielo">
                                    <td className="px-3 py-3 text-sm font-semibold">{o.name}</td>
                                    <td className="px-3 py-3 text-sm">{o.type}</td>
                                    <td className="px-3 py-3 text-sm">{o.users}</td>
                                    <td className="px-3 py-3 text-sm">{o.projects}</td>
                                    <td className="px-3 py-3 text-sm">{o.credits}</td>
                                    <td className="px-3 py-3">
                                        <span className={`inline-block rounded-sm px-2 py-0.5 text-xs font-semibold ${statusStyles[o.status] ?? ''}`}>
                                            {o.status}
                                        </span>
                                    </td>
                                    <td className="px-3 py-3 text-sm">{o.date}</td>
                                    <td className="px-3 py-3 text-sm"><a href="#" className="text-enlace hover:text-enlace-hover">Ver</a></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Credits purchases + Ad spaces */}
                <div className="flex flex-wrap gap-6">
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
