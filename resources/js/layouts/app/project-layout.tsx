import { Link, usePage } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import { FileText, Folder, House, Info, Sheet, Tag, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { StatusBadge } from '@/components/cubicapp/status-badge';
import { projectHeader } from '@/data/demo';
import { cn } from '@/lib/utils';

const tabs: { segment: string; label: string; icon: LucideIcon }[] = [
    { segment: 'resumen', label: 'Resumen', icon: House },
    { segment: 'certificaciones', label: 'Certificaciones', icon: FileText },
    { segment: 'expediente', label: 'Expediente', icon: Folder },
    { segment: 'organizaciones', label: 'Organizaciones', icon: Users },
    { segment: 'etiquetas', label: 'Etiquetas', icon: Tag },
    { segment: 'informacion', label: 'Información', icon: Info },
];

/** Encabezado del proyecto (migas, título, estado, contrato, botón naranja) y barra de pestañas. */
export default function ProjectLayout({ children }: { children: ReactNode }) {
    const { url, props } = usePage<{ projectId?: string }>();
    // TODO(fase-2): leer el proyecto real de las props.
    const project = projectHeader;
    const id = props.projectId ?? project.slug;
    const current = url.split('?')[0].split('/').pop();

    return (
        <>
            <p className="text-sm text-gris">
                <Link
                    href="/proyectos"
                    className="text-enlace underline hover:text-enlace-hover"
                >
                    Proyectos
                </Link>{' '}
                › <span className="text-navy">{project.name}</span>
            </p>

            <div className="flex flex-wrap items-start gap-4 max-md:flex-col max-md:items-stretch">
                <div className="min-w-0 flex-[1_1_480px] max-md:flex-none">
                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="font-display text-[30px] leading-tight font-bold max-md:text-2xl">
                            {project.name}
                        </h1>
                        <StatusBadge tone={project.status.tone} size="md">
                            {project.status.label}
                        </StatusBadge>
                    </div>
                    <p className="num mt-1.5 text-sm text-gris">
                        ID: {project.id} <span className="text-borde">|</span>{' '}
                        Contratista:{' '}
                        <b className="font-semibold text-navy">
                            {project.contractor}
                        </b>{' '}
                        <span className="text-borde">|</span> Contratante:{' '}
                        <b className="font-semibold text-navy">
                            {project.client}
                        </b>
                    </p>
                </div>
                {/* TODO(fase-2): Relación Valorada */}
                <a href="#" className="btn btn-orange max-md:justify-center">
                    <Sheet
                        className="size-[18px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    Ir a Relación Valorada
                </a>
            </div>

            <nav
                aria-label="Secciones del proyecto"
                className="no-scrollbar flex gap-[26px] overflow-x-auto overflow-y-hidden border-b border-borde"
            >
                {tabs.map(({ segment, label, icon: Icon }) => (
                    <Link
                        key={segment}
                        href={`/proyectos/${id}/${segment}`}
                        aria-current={current === segment ? 'page' : undefined}
                        className={cn(
                            'tab',
                            current === segment && 'tab-active',
                        )}
                        preserveScroll
                    >
                        <Icon
                            className="size-[18px]"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        {label}
                    </Link>
                ))}
            </nav>

            {children}
        </>
    );
}
