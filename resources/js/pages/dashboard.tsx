import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { CreditsCard } from '@/components/cubicapp/credits-card';
import { ResponsiveTable, type TableColumn } from '@/components/cubicapp/legacy/responsive-table';
import { StatCard } from '@/components/cubicapp/legacy/stat-card';
import { StatusBadge } from '@/components/cubicapp/legacy/status-badge';
import PendingInvitationsModal from '@/components/pending-invitations-modal';
import { dashboardStats, projects, type MockProject } from '@/data/mock';
import { dashboard } from '@/routes';
import type { DashboardInvitation } from '@/types';

function BarChart() {
    return (
        <div className="rounded-lg border border-borde bg-white p-5">
            <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-medium">Cubicado acumulado vs. programado</h2>
                <span className="text-[13px] text-gris-tecnico">Ene – Dic 2026</span>
            </div>
            <svg viewBox="0 0 640 220" className="h-auto w-full" role="img" aria-label="Gráfico de barras mensuales de monto cubicado con línea de programado">
                <g stroke="#EAF1FA"><line x1="40" y1="20" x2="640" y2="20" /><line x1="40" y1="80" x2="640" y2="80" /><line x1="40" y1="140" x2="640" y2="140" /></g>
                <line x1="40" y1="200" x2="640" y2="200" stroke="#D9E0EA" />
                <g fontSize="11" fill="#5B6575" fontFamily="Inter"><text x="0" y="24">400M</text><text x="0" y="84">270M</text><text x="0" y="144">130M</text></g>
                <g fill="#0A84FF">
                    <rect x="56" y="186" width="30" height="14" rx="4" />
                    <rect x="106" y="174" width="30" height="26" rx="4" />
                    <rect x="156" y="160" width="30" height="40" rx="4" />
                    <rect x="206" y="146" width="30" height="54" rx="4" />
                    <rect x="256" y="128" width="30" height="72" rx="4" />
                    <rect x="306" y="112" width="30" height="88" rx="4" />
                    <rect x="356" y="96" width="30" height="104" rx="4" />
                    <rect x="406" y="84" width="30" height="116" rx="4" />
                    <rect x="456" y="66" width="30" height="134" rx="4" />
                    <rect x="506" y="50" width="30" height="150" rx="4" />
                    <rect x="556" y="36" width="30" height="164" rx="4" fill="#FF8A00" />
                </g>
                <polyline points="71,184 121,170 171,154 221,138 271,120 321,102 371,86 421,70 471,54 521,40 571,28 621,18" fill="none" stroke="#0B2A5B" strokeWidth="2" strokeDasharray="5 5" />
            </svg>
            <div className="mt-2 flex gap-5 text-[13px] text-gris-tecnico">
                <span>■ <span className="text-azul-cubo">Cubicado</span></span>
                <span>■ <span className="text-naranja-texto">Mes en curso</span></span>
                <span>- - Programado</span>
            </div>
        </div>
    );
}

const projectColumns: TableColumn<MockProject>[] = [
    { key: 'name', header: 'Proyecto', render: (p) => p.name, titleColumn: true },
    { key: 'role', header: 'Rol', render: (p) => p.role },
    { key: 'contractual', header: 'Contractual', render: (p) => p.contractual },
    { key: 'cubicado', header: 'Cubicado', render: (p) => p.cubicado },
    { key: 'adendado', header: 'Adendado', render: (p) => p.adendado },
    { key: 'fisica', header: 'Física', render: (p) => p.fisica },
    {
        key: 'lastCubication',
        header: 'Última cubicación',
        render: (p) => (
            <StatusBadge status={p.lastCubication.status}>
                N.º {p.lastCubication.number} {p.lastCubication.status}
            </StatusBadge>
        ),
    },
];

type Props = {
    pendingInvitations?: DashboardInvitation[];
};

export default function Dashboard({ pendingInvitations = [] }: Props) {
    const [showInvitations, setShowInvitations] = useState(
        pendingInvitations.length > 0,
    );

    return (
        <>
            <Head title="Panel de control" />
            <PendingInvitationsModal
                invitations={pendingInvitations}
                open={pendingInvitations.length > 0 && showInvitations}
                onOpenChange={setShowInvitations}
            />

            <div className="flex flex-col gap-4 px-4 pt-5 pb-8 md:gap-6 md:p-7">
                {/* Header */}
                <div className="flex flex-wrap items-center gap-3 md:gap-4">
                    <div className="w-full md:w-auto md:flex-1">
                        <h1 className="font-display text-2xl font-bold md:text-[28px]">Panel de control</h1>
                        <p className="mt-1 text-sm text-gris-tecnico">Todos los grupos · 5 proyectos activos · Datos de ejemplo</p>
                    </div>
                    {/* TODO(fase-2): filtros e importación funcionales */}
                    <button className="h-10 rounded-md border border-borde bg-white px-4 text-[13px] font-medium text-navy md:h-11 md:text-sm">Filtros · 2</button>
                    <button className="h-10 rounded-md border border-borde bg-white px-4 text-[13px] font-medium text-navy md:h-11 md:text-sm">Importar desde Excel</button>
                    <button className="h-10 rounded-md bg-navy px-4 text-[13px] font-semibold text-white md:h-11 md:px-[18px] md:text-sm">Nueva plantilla</button>
                </div>

                {/* Filter tags */}
                <div className="flex flex-wrap gap-2">
                    <span className="rounded-sm bg-[#E6F1FF] px-2.5 py-1.5 text-[13px] font-medium text-[#0052A3]">Rol: Contratista ✕</span>
                    <span className="rounded-sm bg-[#E6F1FF] px-2.5 py-1.5 text-[13px] font-medium text-[#0052A3]">Provincia: Santiago, La Vega, Espaillat ✕</span>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-2.5 md:gap-4 lg:grid-cols-5">
                    {dashboardStats.map((s, i) => (
                        <StatCard
                            key={s.label}
                            {...s}
                            className={`max-md:p-3.5 max-md:[&>p]:text-[19px] ${i === dashboardStats.length - 1 && dashboardStats.length % 2 !== 0 ? 'max-md:col-span-2' : ''}`}
                        />
                    ))}
                </div>

                {/* Chart + Credits */}
                <div className="flex flex-wrap gap-4 md:gap-6">
                    <div className="min-w-0 flex-[2_1_520px]">
                        <BarChart />
                    </div>
                    <div className="min-w-0 flex-[1_1_280px]">
                        <CreditsCard
                            available={340}
                            inUse={560}
                            activeProjects={5}
                            pendingProjects={2}
                            pendingCredits={190}
                        />
                    </div>
                </div>

                {/* Projects table / cards */}
                <ResponsiveTable columns={projectColumns} data={projects} keyField="id" />
            </div>
        </>
    );
}

Dashboard.layout = (props: { currentTeam?: { slug: string } | null }) => ({
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: props.currentTeam ? dashboard(props.currentTeam.slug) : '/',
        },
    ],
});
