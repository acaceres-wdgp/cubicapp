import { Head } from '@inertiajs/react';
import { Download, Filter, PanelsTopLeft, Search } from 'lucide-react';
import { TabCard } from '@/components/cubicapp/proyecto/tab-card';
import { ResponsiveTable } from '@/components/cubicapp/responsive-table';
import type { Column } from '@/components/cubicapp/responsive-table';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import type { ProjectCertification } from '@/data/demo';
import {
    projectCertifications,
    projectCertificationsFooter,
} from '@/data/demo';

const twoLines = (first: string, second: string) => (
    <>
        {first}
        <br />
        {second}
    </>
);

const columns: Column<ProjectCertification>[] = [
    {
        key: 'number',
        header: 'N.º',
        className: 'num font-bold',
        render: (row) => (
            <span className="num font-bold">
                <span className="md:hidden">Certificación N.º </span>
                {row.number}
            </span>
        ),
    },
    {
        key: 'period',
        header: 'Período',
        className: 'num whitespace-nowrap',
        render: (row) => row.period,
    },
    {
        key: 'submitted',
        header: 'Fecha sometida',
        className: 'num whitespace-nowrap',
        render: (row) => row.submitted,
    },
    {
        key: 'approved',
        header: 'Fecha aprobada',
        className: 'num whitespace-nowrap',
        render: (row) => row.approved,
    },
    {
        key: 'paid',
        header: 'Fecha de pago',
        className: 'num whitespace-nowrap',
        render: (row) => row.paid,
    },
    {
        key: 'daysToApprove',
        header: twoLines('Días para', 'aprobarse'),
        mobileLabel: 'Días para aprobarse',
        align: 'right',
        hideOnMobile: true,
        render: (row) => row.daysToApprove,
    },
    {
        key: 'daysToPay',
        header: twoLines('Días para', 'pagarse'),
        mobileLabel: 'Días para pagarse',
        align: 'right',
        hideOnMobile: true,
        render: (row) => row.daysToPay,
    },
    {
        key: 'totalDays',
        header: twoLines('Días', 'totales'),
        mobileLabel: 'Días totales',
        align: 'right',
        hideOnMobile: true,
        render: (row) => row.totalDays,
    },
    {
        key: 'amount',
        header: twoLines('Monto', 'certificado'),
        mobileLabel: 'Monto certificado',
        align: 'right',
        render: (row) => row.amount,
    },
    {
        key: 'accumulated',
        header: twoLines('Monto', 'acumulado'),
        mobileLabel: 'Monto acumulado',
        align: 'right',
        render: (row) => row.accumulated,
    },
    {
        key: 'physical',
        header: twoLines('Avance', 'físico'),
        mobileLabel: 'Avance físico',
        align: 'right',
        render: (row) => (
            <span className="font-semibold text-info">{row.physical}</span>
        ),
    },
    {
        key: 'financial',
        header: twoLines('Avance', 'financiero'),
        mobileLabel: 'Avance financiero',
        align: 'right',
        render: (row) => (
            <span className="font-semibold text-naranja-texto">
                {row.financial}
            </span>
        ),
    },
    {
        key: 'status',
        header: 'Estado',
        render: (row) => (
            <StatusBadge tone={row.status.tone}>{row.status.label}</StatusBadge>
        ),
    },
    {
        key: 'document',
        header: 'Documento',
        render: (row) =>
            row.hasDocument ? (
                // TODO(fase-2): descargar el PDF de la certificación
                <a href="#" className="btn btn-outline h-8 px-2.5 text-[13px]">
                    <Download
                        className="size-4 text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    PDF
                </a>
            ) : (
                <span className="text-deshabilitado">—</span>
            ),
    },
];

// TODO(fase-2): cargar las certificaciones del proyecto `projectId`.
export default function ProyectoCertificaciones({
    projectId: _projectId,
}: {
    projectId: string;
}) {
    return (
        <>
            <Head title="Certificaciones del proyecto" />

            <TabCard
                title="Certificaciones"
                description="Listado de certificaciones del proyecto con su estado, fechas, montos y avances."
                actions={
                    <>
                        <div className="m-full relative">
                            <Search
                                className="pointer-events-none absolute top-[11px] left-3 size-[18px] text-gris"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            {/* TODO(fase-2): búsqueda */}
                            <input
                                type="search"
                                className="fld w-[260px] pl-[38px] max-md:w-full"
                                aria-label="Buscar en certificaciones"
                                placeholder="Buscar en certificaciones..."
                            />
                        </div>
                        {/* TODO(fase-2): filtros y exportación */}
                        <button type="button" className="btn btn-outline">
                            <Filter
                                className="size-[18px]"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            Filtros (0)
                        </button>
                        <button type="button" className="btn btn-outline">
                            <PanelsTopLeft
                                className="size-[18px]"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            Exportar a Excel
                        </button>
                    </>
                }
            >
                <ResponsiveTable
                    columns={columns}
                    rows={projectCertifications}
                    rowKey={(row) => row.number}
                    minWidth={1280}
                />
                <p className="mt-3 text-[13px] text-gris">
                    Mostrando {projectCertificationsFooter.shown} de{' '}
                    {projectCertificationsFooter.total} certificaciones · Datos
                    de ejemplo
                </p>
            </TabCard>
        </>
    );
}
