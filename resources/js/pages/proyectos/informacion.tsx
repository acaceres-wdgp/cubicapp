import { Head } from '@inertiajs/react';
import { Pencil } from 'lucide-react';
import { projectIcons } from '@/components/cubicapp/proyecto/icons';
import { TabCard } from '@/components/cubicapp/proyecto/tab-card';
import { projectInfo } from '@/data/demo';

// TODO(fase-2): cargar la información del proyecto `projectId`.
export default function ProyectoInformacion({
    projectId: _projectId,
}: {
    projectId: string;
}) {
    return (
        <>
            <Head title="Información del proyecto" />

            <TabCard
                title="Información del proyecto"
                description="Datos generales y configuración del proyecto."
            >
                {/* En móvil el valor baja debajo del nombre del campo y el botón de editar queda arriba a la derecha (.m-info). */}
                <dl>
                    {projectInfo.map((field) => {
                        const Icon = projectIcons[field.icon];
                        return (
                            <div
                                key={field.label}
                                className="grid grid-cols-[28px_240px_minmax(0,1fr)_40px] items-start gap-3.5 border-b border-hielo px-1 py-3.5 max-md:grid-cols-[24px_minmax(0,1fr)_34px] max-md:gap-y-1.5"
                            >
                                <Icon
                                    className="size-[22px] text-enlace"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                                <dt className="font-bold max-md:col-start-2 max-md:row-start-1">
                                    {field.label}
                                </dt>
                                <dd className="num leading-[1.55] max-md:col-span-2 max-md:col-start-2 max-md:row-start-2">
                                    {field.value}
                                    {field.note && (
                                        <span className="text-gris">
                                            {' '}
                                            {field.note}
                                        </span>
                                    )}
                                    {field.link && (
                                        <>
                                            {' · '}
                                            <a
                                                href={field.link.href}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-enlace underline hover:text-enlace-hover"
                                            >
                                                {field.link.label}
                                            </a>
                                        </>
                                    )}
                                </dd>
                                {field.editable && (
                                    // TODO(fase-2): editar el campo
                                    <button
                                        type="button"
                                        className="icon-btn max-md:col-start-3 max-md:row-start-1"
                                        aria-label={`Editar ${field.label}`}
                                    >
                                        <Pencil
                                            className="size-4 text-enlace"
                                            strokeWidth={1.8}
                                            aria-hidden="true"
                                        />
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </dl>
            </TabCard>
        </>
    );
}
