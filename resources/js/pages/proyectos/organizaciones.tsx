import { Head } from '@inertiajs/react';
import {
    Building,
    ChevronDown,
    ChevronRight,
    Info,
    Mail,
    Pencil,
    Phone,
    Plus,
    Trash2,
    UserPlus,
} from 'lucide-react';
import { TabCard } from '@/components/cubicapp/proyecto/tab-card';
import { ResponsiveTable } from '@/components/cubicapp/responsive-table';
import type { Column } from '@/components/cubicapp/responsive-table';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import type { ProjectOrganization } from '@/data/demo';
import { projectOrganizations } from '@/data/demo';

const columns: Column<ProjectOrganization>[] = [
    {
        key: 'name',
        header: 'Organización',
        render: (row) => (
            <div className="flex items-center gap-3">
                {/* TODO(fase-2): desplegar los usuarios de la organización */}
                {row.expanded ? (
                    <ChevronDown
                        className="size-4 shrink-0 text-gris"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                ) : (
                    <ChevronRight
                        className="size-4 shrink-0 text-gris"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                )}
                <span className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-md bg-hielo text-enlace">
                    <Building
                        className="size-[22px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                </span>
                <div>
                    <b className="font-bold">{row.name}</b>
                    {row.isMine && (
                        <>
                            <br />
                            <StatusBadge tone="info" className="mt-1">
                                Mi organización
                            </StatusBadge>
                        </>
                    )}
                </div>
            </div>
        ),
    },
    { key: 'role', header: 'Rol en el proyecto', render: (row) => row.role },
    {
        key: 'contact',
        header: 'Contacto',
        mobileFullWidth: true,
        className: 'text-sm',
        render: (row) => (
            <div className="text-sm leading-[normal]">
                <div className="flex items-center gap-2">
                    <Mail
                        className="size-4 shrink-0 text-gris"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    {row.email}
                </div>
                <div className="num mt-1 flex items-center gap-2">
                    <Phone
                        className="size-4 shrink-0 text-gris"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    {row.phone}
                </div>
            </div>
        ),
    },
    {
        key: 'actions',
        header: 'Acciones',
        align: 'right',
        render: (row) => (
            <div className="flex items-center justify-end gap-1.5">
                {/* TODO(fase-2): invitar, editar y quitar del proyecto */}
                {row.isMine && (
                    <button
                        type="button"
                        className="btn btn-outline h-[34px] px-3"
                    >
                        <UserPlus
                            className="size-4"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        Invitar
                    </button>
                )}
                <button type="button" className="icon-btn" aria-label="Editar">
                    <Pencil
                        className="size-4 text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                </button>
                <button
                    type="button"
                    className="icon-btn"
                    aria-label="Quitar del proyecto"
                >
                    <Trash2
                        className="size-4 text-error"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                </button>
            </div>
        ),
    },
];

// TODO(fase-2): cargar las organizaciones del proyecto `projectId`.
export default function ProyectoOrganizaciones({
    projectId: _projectId,
}: {
    projectId: string;
}) {
    return (
        <>
            <Head title="Organizaciones del proyecto" />

            <TabCard
                title="Organizaciones del proyecto"
                description="Organizaciones participantes y su acceso al proyecto."
                actions={
                    // TODO(fase-2): agregar organización
                    <button type="button" className="btn btn-primary">
                        <Plus
                            className="size-[18px]"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                        Nueva organización
                    </button>
                }
            >
                <ResponsiveTable
                    columns={columns}
                    rows={projectOrganizations}
                    rowKey={(row) => row.name}
                    minWidth={760}
                />
                <p className="mt-3.5 flex items-center gap-2.5 rounded-md bg-superficie px-3.5 py-3 text-sm text-gris">
                    <Info
                        className="size-[18px] shrink-0 text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    Las organizaciones invitadas participan sin suscripción
                    propia. Solo la organización propietaria administra los
                    permisos.
                </p>
            </TabCard>
        </>
    );
}
