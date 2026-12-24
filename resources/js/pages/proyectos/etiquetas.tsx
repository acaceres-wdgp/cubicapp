import { Head } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { TabCard } from '@/components/cubicapp/proyecto/tab-card';
import { TagSelect } from '@/components/cubicapp/proyecto/tag-select';
import { projectTagOpenByDefault, projectTags } from '@/data/demo';

// TODO(fase-2): cargar los parámetros del proyecto `projectId`.
export default function ProyectoEtiquetas({
    projectId: _projectId,
}: {
    projectId: string;
}) {
    return (
        <>
            <Head title="Etiquetas del proyecto" />

            <TabCard
                title="Etiquetas / parámetros"
                description="Parámetros para clasificar y filtrar la información del proyecto."
                className="pb-[210px]"
                actions={
                    // TODO(fase-2): agregar parámetro
                    <button type="button" className="btn btn-primary">
                        <Plus
                            className="size-[18px]"
                            strokeWidth={2}
                            aria-hidden="true"
                        />
                        Agregar parámetro
                    </button>
                }
            >
                {/* En móvil cada fila es una cuadrícula: nombre y botones arriba, selector debajo a todo el ancho (.m-tags). */}
                <table className="w-full border-collapse text-sm max-md:block">
                    <thead className="max-md:hidden">
                        <tr>
                            <th
                                scope="col"
                                className="rounded-tl-md bg-hielo px-3 py-[11px] text-left text-xs font-semibold whitespace-nowrap text-navy"
                            >
                                Parámetro
                            </th>
                            <th scope="col" className="bg-hielo px-3 py-[11px]">
                                <span className="sr-only">Acciones</span>
                            </th>
                            <th
                                scope="col"
                                className="rounded-tr-md bg-hielo px-3 py-[11px] text-left text-xs font-semibold whitespace-nowrap text-navy"
                            >
                                Valor
                            </th>
                        </tr>
                    </thead>
                    <tbody className="max-md:block">
                        {projectTags.map((tag) => (
                            <tr
                                key={tag.name}
                                className="max-md:grid max-md:grid-cols-[minmax(0,1fr)_auto] max-md:items-center max-md:gap-x-2 max-md:border-b max-md:border-borde max-md:px-1 max-md:py-3"
                            >
                                <td className="border-b border-hielo p-3 align-middle font-semibold max-md:border-0 max-md:p-0 max-md:py-1 max-md:text-[15px]">
                                    {tag.name}
                                </td>
                                <td className="w-[114px] border-b border-hielo p-3 align-middle max-md:w-auto max-md:border-0 max-md:p-0 max-md:py-1">
                                    <div className="flex gap-1.5">
                                        {/* TODO(fase-2): editar y eliminar el parámetro */}
                                        <button
                                            type="button"
                                            className="icon-btn"
                                            aria-label={`Editar ${tag.name}`}
                                        >
                                            <Pencil
                                                className="size-4 text-enlace"
                                                strokeWidth={1.8}
                                                aria-hidden="true"
                                            />
                                        </button>
                                        <button
                                            type="button"
                                            className="icon-btn"
                                            aria-label={`Eliminar ${tag.name}`}
                                        >
                                            <Trash2
                                                className="size-4 text-error"
                                                strokeWidth={1.8}
                                                aria-hidden="true"
                                            />
                                        </button>
                                    </div>
                                </td>
                                <td className="relative w-[48%] border-b border-hielo p-3 align-middle max-md:col-span-2 max-md:block max-md:w-auto max-md:border-0 max-md:p-0 max-md:py-1">
                                    <TagSelect
                                        label={tag.name}
                                        value={tag.value}
                                        options={tag.options}
                                        defaultOpen={
                                            tag.name === projectTagOpenByDefault
                                        }
                                    />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </TabCard>
        </>
    );
}
