import { Head } from '@inertiajs/react';
import {
    Download,
    FileText,
    Folder,
    Pencil,
    Plus,
    Search,
    Trash2,
    Upload,
} from 'lucide-react';
import { FileTree } from '@/components/cubicapp/proyecto/file-tree';
import { TabCard } from '@/components/cubicapp/proyecto/tab-card';
import { ResponsiveTable } from '@/components/cubicapp/responsive-table';
import type { Column } from '@/components/cubicapp/responsive-table';
import type { ProjectDocument } from '@/data/demo';
import { projectDocuments, projectFileTree } from '@/data/demo';

const columns: Column<ProjectDocument>[] = [
    {
        key: 'name',
        header: (
            <span className="flex items-center gap-[34px]">
                <input
                    type="checkbox"
                    className="size-4 accent-enlace"
                    aria-label="Seleccionar todos"
                />
                Nombre del documento
            </span>
        ),
        render: (row) => (
            <span className="inline-flex items-center gap-2">
                <input
                    type="checkbox"
                    className="mr-7 size-4 accent-enlace max-md:hidden"
                    aria-label={`Seleccionar ${row.name.replace('.pdf', '')}`}
                />
                <FileText
                    className="size-[18px] text-error"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
                {row.name}
            </span>
        ),
    },
    { key: 'type', header: 'Tipo', render: (row) => row.type },
    {
        key: 'size',
        header: 'Tamaño',
        className: 'num',
        render: (row) => row.size,
    },
    {
        key: 'uploaded',
        header: 'Fecha de carga',
        className: 'num',
        render: (row) => row.uploaded,
    },
    {
        key: 'uploadedBy',
        header: 'Cargado por',
        render: (row) => row.uploadedBy,
    },
    {
        key: 'actions',
        header: 'Acciones',
        render: () => (
            <span className="inline-flex gap-1.5">
                {/* TODO(fase-2): descargar y editar el documento */}
                <button
                    type="button"
                    className="icon-btn"
                    aria-label="Descargar"
                >
                    <Download
                        className="size-4 text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                </button>
                <button type="button" className="icon-btn" aria-label="Editar">
                    <Pencil
                        className="size-4 text-enlace"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                </button>
            </span>
        ),
    },
];

// TODO(fase-2): cargar el expediente del proyecto `projectId`.
export default function ProyectoExpediente({
    projectId: _projectId,
}: {
    projectId: string;
}) {
    const selected = projectFileTree.folders.find(
        (folder) => folder.name === projectFileTree.selected,
    );

    return (
        <>
            <Head title="Expediente del proyecto" />

            <TabCard
                title="Expediente del proyecto"
                description="Gestión y organización de documentos por carpetas."
                actions={
                    <>
                        {/* TODO(fase-2): crear carpeta, subir, editar y eliminar */}
                        <button type="button" className="btn btn-primary">
                            <Plus
                                className="size-[18px]"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            Crear carpeta
                        </button>
                        <button type="button" className="btn btn-outline">
                            <Upload
                                className="size-[18px]"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            Subir documentos
                        </button>
                        <button type="button" className="btn btn-outline">
                            <Pencil
                                className="size-[18px]"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            Editar
                        </button>
                        <button
                            type="button"
                            className="btn border border-[#F3B8B8] bg-white text-error"
                        >
                            <Trash2
                                className="size-[18px]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            Eliminar
                        </button>
                    </>
                }
            >
                <div className="flex flex-wrap items-start gap-4 max-md:flex-col max-md:items-stretch">
                    <FileTree
                        root={projectFileTree.root}
                        folders={projectFileTree.folders}
                        selected={projectFileTree.selected}
                    />

                    <div className="flex min-w-0 flex-[1_1_560px] flex-col gap-3 max-md:flex-none">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <Folder
                                className="size-5 text-enlace"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <span className="flex-1">
                                Expediente /{' '}
                                <b className="font-bold">
                                    {selected
                                        ? `${selected.name} (${selected.count})`
                                        : ''}
                                </b>
                            </span>
                            <div className="relative max-md:w-full max-md:flex-[1_1_100%]">
                                <Search
                                    className="pointer-events-none absolute top-[11px] left-2.5 size-[18px] text-gris"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                {/* TODO(fase-2): búsqueda en la carpeta */}
                                <input
                                    type="search"
                                    className="fld w-60 pl-9 max-md:w-full"
                                    aria-label="Buscar en esta carpeta"
                                    placeholder="Buscar en esta carpeta..."
                                />
                            </div>
                        </div>

                        <ResponsiveTable
                            columns={columns}
                            rows={projectDocuments}
                            rowKey={(row) => row.name}
                            minWidth={640}
                        />

                        {/* TODO(fase-2): carga de archivos por arrastre */}
                        <div className="flex items-center justify-center gap-2.5 rounded-[12px] border-2 border-dashed border-icono-sobre-navy bg-superficie p-[18px] text-gris">
                            <Upload
                                className="size-[22px] text-enlace"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <span>
                                Arrastra y suelta archivos aquí, o{' '}
                                <a
                                    href="#"
                                    className="text-enlace underline hover:text-enlace-hover"
                                >
                                    haz clic para seleccionarlos
                                </a>
                            </span>
                        </div>
                    </div>
                </div>
            </TabCard>
        </>
    );
}
