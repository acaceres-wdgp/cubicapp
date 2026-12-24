import { Head } from '@inertiajs/react';
import { Ellipsis } from 'lucide-react';
import { useState } from 'react';
import {
    ResponsiveTable,
    type Column,
} from '@/components/cubicapp/responsive-table';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import {
    FilterDropdown,
    InviteUserButton,
    MiniKpi,
    SearchField,
    UserAvatar,
} from '@/components/cubicapp/usuarios/shared';
import { departments } from '@/data/demo';
import {
    invitationFilters,
    invitationKpis,
    invitations,
    invitationsSummary,
    type DemoInvitation,
} from '@/data/demo';

const columns: Column<DemoInvitation>[] = [
    {
        key: 'email',
        header: 'Correo electrónico',
        render: (row) => (
            <span className="inline-flex items-center gap-2.5">
                <UserAvatar initials={row.initials} color={row.avatarColor} />
                <span className="min-w-0 leading-[normal]">
                    <b className="block font-semibold">{row.email}</b>
                    <span className="text-[13px] text-gris">{row.name}</span>
                </span>
            </span>
        ),
    },
    {
        key: 'role',
        header: 'Rol asignado',
        render: (row) => (
            <StatusBadge tone={row.role.tone}>{row.role.name}</StatusBadge>
        ),
    },
    {
        key: 'department',
        header: 'Departamento',
        render: (row) =>
            row.departmentIsLink ? (
                // TODO(fase-2): mostrar los departamentos de la invitación
                <a
                    href="#"
                    className="text-enlace underline hover:text-enlace-hover"
                >
                    {row.department}
                </a>
            ) : (
                row.department
            ),
    },
    {
        key: 'sentBy',
        header: 'Enviada por',
        className: 'whitespace-nowrap',
        render: (row) => row.sentBy,
    },
    {
        key: 'sentAt',
        header: 'Fecha de envío / expira',
        className: 'whitespace-nowrap',
        mobileFullWidth: true,
        render: (row) => (
            <span className="block leading-[normal]">
                <span className="num block">{row.sentAt}</span>
                <span className="text-xs text-gris">{row.expires}</span>
            </span>
        ),
    },
    {
        key: 'status',
        header: 'Estado',
        render: (row) => (
            <StatusBadge tone={row.statusTone}>{row.status}</StatusBadge>
        ),
    },
    {
        key: 'actions',
        header: 'Acciones',
        className: 'whitespace-nowrap',
        render: () => (
            <span className="inline-flex items-center gap-3.5">
                {/* TODO(fase-2): reenviar y cancelar la invitación */}
                <a
                    href="#"
                    className="font-semibold text-enlace underline hover:text-enlace-hover"
                >
                    Reenviar
                </a>
                <a href="#" className="font-semibold text-error underline">
                    Cancelar
                </a>
                <button
                    type="button"
                    className="icon-btn border-0"
                    aria-label="Más acciones"
                >
                    <Ellipsis
                        className="size-[18px]"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                </button>
            </span>
        ),
    },
];

export default function UsuariosInvitaciones() {
    const [status, setStatus] = useState(invitationFilters.status);
    const [department, setDepartment] = useState(invitationFilters.department);
    const statusOptions = [
        invitationFilters.status,
        ...invitationKpis
            .filter((kpi) => !invitationFilters.status.startsWith(kpi.label))
            .map((kpi) => `${kpi.label} (${kpi.value})`),
    ];

    return (
        <>
            <Head title="Invitaciones" />

            <div className="flex flex-wrap items-center gap-3.5 max-md:flex-col max-md:items-stretch">
                <div className="grid min-w-0 flex-[1_1_600px] grid-cols-[repeat(3,minmax(0,220px))] gap-3.5 max-md:flex-auto max-md:grid-cols-2">
                    {invitationKpis.map((kpi) => (
                        <MiniKpi key={kpi.label} kpi={kpi} />
                    ))}
                </div>
                <InviteUserButton />
            </div>

            <div className="card p-5">
                <div className="mb-3.5 flex flex-wrap items-center gap-2.5 max-md:flex-col max-md:items-stretch">
                    <SearchField
                        placeholder="Buscar invitación por correo..."
                        label="Buscar invitaciones"
                    />
                    <div className="flex flex-wrap gap-2 max-md:w-full">
                        <FilterDropdown
                            label="Estado"
                            value={status}
                            options={statusOptions}
                            onChange={setStatus}
                        />
                        <FilterDropdown
                            label="Departamento"
                            value={department}
                            options={[
                                invitationFilters.department,
                                ...departments.map((item) => item.name),
                            ]}
                            onChange={setDepartment}
                        />
                    </div>
                </div>

                <ResponsiveTable
                    columns={columns}
                    rows={invitations}
                    rowKey={(row) => row.id}
                    minWidth={960}
                />

                <p className="mt-3 text-[13px] text-gris">
                    {invitationsSummary}
                </p>
            </div>
        </>
    );
}
