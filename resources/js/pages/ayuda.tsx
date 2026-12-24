import { Head, Link } from '@inertiajs/react';
import {
    BookOpen,
    ChevronRight,
    CircleHelp,
    Download,
    FileText,
    Flame,
    Headphones,
    MonitorPlay,
    Search,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { PageTitle } from '@/components/cubicapp/page-title';
import { recursosAyuda, temasPopulares } from '@/data/demo';
import { cn } from '@/lib/utils';
import { contacto, faqs } from '@/routes/public';

const normalizar = (texto: string) =>
    texto
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();

interface TarjetaProps {
    icon: LucideIcon;
    titulo: string;
    texto: string;
    boton: ReactNode;
    destacada?: boolean;
}

function Tarjeta({
    icon: Icono,
    titulo,
    texto,
    boton,
    destacada = false,
}: TarjetaProps) {
    return (
        <div
            className={cn(
                'card flex flex-col gap-2.5 p-[22px] max-md:p-3.5',
                destacada && 'border-navy bg-navy text-white',
            )}
        >
            <Icono
                className={cn(
                    'size-[30px]',
                    destacada ? 'text-azul-sobre-oscuro' : 'text-enlace',
                )}
                strokeWidth={1.8}
                aria-hidden="true"
            />
            <h2 className="mt-1 font-display text-[19px] font-bold">
                {titulo}
            </h2>
            <p
                className={cn(
                    'flex-1 leading-normal',
                    destacada ? 'text-claro-sobre-navy' : 'text-gris',
                )}
            >
                {texto}
            </p>
            {boton}
        </div>
    );
}

const chevron = (
    <ChevronRight className="size-4" strokeWidth={2} aria-hidden="true" />
);

export default function Ayuda() {
    const [consulta, setConsulta] = useState('');
    const filtro = normalizar(consulta.trim());
    const temas = temasPopulares.filter((tema) =>
        normalizar(tema).includes(filtro),
    );
    const recursos = recursosAyuda.filter((recurso) =>
        normalizar(recurso.titulo).includes(filtro),
    );

    return (
        <>
            <Head title="Ayuda" />

            <PageTitle
                icon={CircleHelp}
                title="Ayuda"
                subtitle="Guías, tutoriales, preguntas frecuentes y soporte."
            />

            <div className="relative">
                <Search
                    className="pointer-events-none absolute top-[15px] left-4 size-[22px] text-gris"
                    strokeWidth={1.8}
                    aria-hidden="true"
                />
                <label htmlFor="buscar-ayuda" className="sr-only">
                    Buscar ayuda
                </label>
                <input
                    id="buscar-ayuda"
                    type="search"
                    className="fld h-[52px] w-full pl-[50px] text-[15px] placeholder:text-gris"
                    placeholder="Busca un tema, guía o tutorial (ej. importar presupuesto, cubicaciones, exportar a Excel)"
                    value={consulta}
                    onChange={(e) => setConsulta(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-4 gap-3.5 max-md:grid-cols-1 max-md:gap-2.5">
                <Tarjeta
                    icon={BookOpen}
                    titulo="Guías de uso"
                    texto="Manuales paso a paso de las principales funciones."
                    boton={
                        // TODO(fase-2): enlazar a las guías
                        <a href="#" className="btn btn-outline justify-between">
                            Ver guías{chevron}
                        </a>
                    }
                />
                <Tarjeta
                    icon={MonitorPlay}
                    titulo="Videos tutoriales"
                    texto="Explicaciones prácticas de los procesos más comunes."
                    boton={
                        // TODO(fase-2): enlazar a los videos
                        <a href="#" className="btn btn-outline justify-between">
                            Ver videos{chevron}
                        </a>
                    }
                />
                <Tarjeta
                    icon={CircleHelp}
                    titulo="Preguntas frecuentes"
                    texto="Respuestas a las consultas más habituales."
                    boton={
                        <Link
                            href={faqs()}
                            className="btn btn-outline justify-between"
                        >
                            Ver FAQs{chevron}
                        </Link>
                    }
                />
                <Tarjeta
                    icon={Headphones}
                    titulo="Soporte"
                    texto="Contáctanos para ayudarte con dudas o incidencias."
                    destacada
                    boton={
                        <Link
                            href={contacto()}
                            className="btn btn-orange justify-between"
                        >
                            Contactar soporte{chevron}
                        </Link>
                    }
                />
            </div>

            <div className="flex flex-wrap gap-5 max-md:flex-col">
                <section className="card min-w-0 flex-[1_1_420px] p-5 max-md:flex-none">
                    <h2 className="mb-1.5 flex items-center gap-2 font-display text-lg font-medium">
                        <Flame
                            className="size-5 text-naranja"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        Temas populares
                    </h2>
                    {temas.map((tema) => (
                        // TODO(fase-2): enlazar al artículo
                        <a
                            key={tema}
                            href="#"
                            className="flex items-center justify-between gap-3 border-b border-hielo px-1 py-3 text-navy no-underline hover:text-enlace"
                        >
                            {tema}
                            <ChevronRight
                                className="size-4 flex-none text-gris"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                        </a>
                    ))}
                </section>

                <section className="card min-w-0 flex-[1_1_420px] p-5 max-md:flex-none">
                    <h2 className="mb-1.5 flex items-center gap-2 font-display text-lg font-medium">
                        <FileText
                            className="size-5 text-enlace"
                            strokeWidth={1.8}
                            aria-hidden="true"
                        />
                        Manuales y recursos
                    </h2>
                    {recursos.map((recurso) => (
                        <div
                            key={recurso.titulo}
                            className="flex items-center gap-3 border-b border-hielo px-1 py-3"
                        >
                            <span
                                className={cn(
                                    'flex size-10 flex-none items-center justify-center rounded-[8px] text-[11px] font-bold text-white',
                                    recurso.formato === 'PDF'
                                        ? 'bg-error'
                                        : 'bg-exito',
                                )}
                            >
                                {recurso.formato}
                            </span>
                            <div className="min-w-0 flex-1">
                                <b>{recurso.titulo}</b>
                                <p className="num mt-0.5 text-[13px] text-gris">
                                    Actualizado: {recurso.actualizado} ·{' '}
                                    {recurso.tamano}
                                </p>
                            </div>
                            {/* TODO(fase-2): descargar el archivo */}
                            <button
                                type="button"
                                className="icon-btn"
                                aria-label={`Descargar ${recurso.titulo}`}
                            >
                                <Download
                                    className="size-4 text-enlace"
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </button>
                        </div>
                    ))}
                </section>
            </div>
        </>
    );
}
