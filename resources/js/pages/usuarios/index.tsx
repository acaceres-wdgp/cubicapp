import { Head } from '@inertiajs/react';
import { Columns3, Download, Ellipsis } from 'lucide-react';
import { useState } from 'react';
import { Pagination } from '@/components/cubicapp/pagination';
import {
    ResponsiveTable,
    type Column,
} from '@/components/cubicapp/responsive-table';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import {
    ColumnsDropdown,
    FilterDropdown,
    InviteUserButton,
    MiniKpi,
    SearchField,
    UserAvatar,
} from '@/components/cubicapp/usuarios/shared';
import {
    roles,
    userKpis,
    userPagination,
    userRows,
    userStatusOptions,
    userStatusTone,
    type DemoUserRow,
} from '@/data/demo';

const ALL = 'Todos';

const optionalColumns = [
    { key: 'email', label: 'Correo' },
    { key: 'role', label: 'Rol' },
    { key: 'projects', label: 'Proyectos' },
    { key: 'status', label: 'Estado' },
    { key: 'lastAccess', label: 'Último acceso' },
];

export default function Usuarios() {
    const [status, setStatus] = useState(ALL);
    const [role, setRole] = useState(ALL);
    const [page, setPage] = useState(1);
    const [visible, setVisible] = useState<Record<string, boolean>>(() =>
        Object.fromEntries(optionalColumns.map((column) => [column.key, true])),
    );
    const [selected, setSelected] = useState<Record<string, boolean>>(() =>
        Object.fromEntries(
            userRows.map((row) => [row.id, Boolean(row.selected)]),
        ),
    );
    const allSelected = userRows.every((row) => selected[row.id]);

    const columns: Column<DemoUserRow>[] = [
        {
            key: 'name',
            header: (
                <span className="inline-flex items-center gap-[30px]">
                    <input
                        type="checkbox"
                        aria-label="Seleccionar todos"
                        className="ml-1 size-[18px] accent-enlace"
                        checked={allSelected}
                        onChange={() =>
                            setSelected(
                                Object.fromEntries(
                                    userRows.map((row) => [
                                        row.id,
                                        !allSelected,
                                    ]),
                                ),
                            )
                        }
                    />
                    Nombre
                </span>
            ),
            className: 'whitespace-nowrap',
            render: (row) => (
                <span className="inline-flex items-center gap-[30px]">
                    <input
                        type="checkbox"
                        aria-label={`Seleccionar a ${row.name}`}
                        className="ml-1 size-[18px] accent-enlace max-md:hidden"
                        checked={selected[row.id]}
                        onChange={() =>
                            setSelected((current) => ({
                                ...current,
                                [row.id]: !current[row.id],
                            }))
                        }
                    />
                    <span className="inline-flex items-center gap-2.5">
                        <UserAvatar
                            initials={row.initials}
                            color={row.avatarColor}
                        />
                        <b className="font-semibold">{row.name}</b>
                    </span>
                </span>
            ),
        },
        { key: 'email', header: 'Correo', render: (row) => row.email },
        {
            key: 'role',
            header: 'Rol',
            render: (row) => (
                <StatusBadge tone={row.role.tone}>{row.role.name}</StatusBadge>
            ),
        },
        {
            key: 'projects',
            header: 'Proyectos',
            className: 'whitespace-nowrap',
            render: (row) => row.projects,
        },
        {
            key: 'status',
            header: 'Estado',
            render: (row) => (
                <StatusBadge tone={userStatusTone[row.status]}>
                    {row.status}
                </StatusBadge>
            ),
        },
        {
            key: 'lastAccess',
            header: 'Último acceso',
            className: 'num whitespace-nowrap',
            render: (row) => row.lastAccess,
        },
        {
            key: 'actions',
            header: '',
            render: (row) => (
                // TODO(fase-2): menú de acciones del usuario
                <button
                    type="button"
                    className="icon-btn border-0"
                    aria-label={`Acciones para ${row.name}`}
                >
                    <Ellipsis
                        className="size-[18px]"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                </button>
            ),
        },
    ];

    return (
        <>
            <Head title="Usuarios" />

            <div className="flex flex-wrap items-center gap-3.5 max-md:flex-col max-md:items-stretch">
                <div className="grid min-w-0 flex-[1_1_700px] grid-cols-4 gap-3.5 max-md:flex-auto max-md:grid-cols-2">
                    {userKpis.map((kpi) => (
                        <MiniKpi key={kpi.label} kpi={kpi} />
                    ))}
                </div>
                <InviteUserButton />
            </div>

            <div className="card p-5">
                <div className="mb-3.5 flex flex-wrap items-center gap-2.5 max-md:flex-col max-md:items-stretch">
                    <SearchField
                        placeholder="Buscar por nombre o correo..."
                        label="Buscar usuarios"
                    />
                    <div className="flex flex-wrap gap-2 max-md:w-full">
                        <FilterDropdown
                            label="Estado"
                            value={status}
                            options={[ALL, ...userStatusOptions]}
                            onChange={setStatus}
                        />
                        <FilterDropdown
                            label="Rol"
                            value={role}
                            options={[ALL, ...roles.map((item) => item.name)]}
                            onChange={setRole}
                        />
                        <ColumnsDropdown
                            icon={Columns3}
                            columns={optionalColumns}
                            visible={visible}
                            onToggle={(key) =>
                                setVisible((current) => ({
                                    ...current,
                                    [key]: !current[key],
                                }))
                            }
                        />
                        {/* TODO(fase-2): descargar la lista de usuarios */}
                        <button
                            type="button"
                            className="icon-btn size-[42px] max-md:flex-[1_1_calc(50%-4px)]"
                            aria-label="Descargar lista"
                        >
                            <Download
                                className="size-[18px]"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                        </button>
                    </div>
                </div>

                <ResponsiveTable
                    columns={columns.filter(
                        (column) => visible[column.key] !== false,
                    )}
                    rows={userRows}
                    rowKey={(row) => row.id}
                    minWidth={940}
                />

                {/* Cambiar de página es solo visual: los datos de ejemplo no cambian. */}
                <Pagination
                    summary={userPagination.summary}
                    pages={userPagination.pages}
                    current={page}
                    onChange={setPage}
                />
            </div>
        </>
    );
}
