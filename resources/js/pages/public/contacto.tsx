import { Head } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    ArrowRight,
    CircleHelp,
    ExternalLink,
    Headphones,
    Layers,
    Lightbulb,
    Mail,
    MessageCircle,
    Send,
} from 'lucide-react';
import { CtaLink } from '@/components/cubicapp/public/cta-link';
import { FeatureIcon } from '@/components/cubicapp/public/feature-icon';
import { PageHero } from '@/components/cubicapp/public/page-hero';
import { contactInfo } from '@/data/demo';

const topics: { title: string; text: string; icon: LucideIcon }[] = [
    {
        title: 'Soporte',
        text: 'Asistencia en el uso de la plataforma.',
        icon: Headphones,
    },
    {
        title: 'Consultas comerciales',
        text: 'Información de planes y funcionalidades.',
        icon: Layers,
    },
    {
        title: 'Sugerencias',
        text: 'Tus ideas nos ayudan a seguir mejorando.',
        icon: Lightbulb,
    },
];

const field =
    'block h-12 w-full rounded-md border border-borde bg-white px-3.5 text-[15px] text-navy outline-none focus-visible:border-enlace focus-visible:ring-2 focus-visible:ring-enlace/20';
const fieldLabel = 'mb-1.5 block text-[14px] font-semibold';
const channelLink =
    'flex items-center justify-center gap-2 rounded-md border border-enlace bg-white p-3 font-semibold text-enlace no-underline hover:text-enlace-hover';

function Required() {
    return (
        <span className="text-error" aria-hidden="true">
            *
        </span>
    );
}

export default function Contacto() {
    return (
        <>
            <Head title="Contacto" />
            <PageHero
                title="Contacto"
                subtitle="Estamos aquí para ayudarte."
                crumbs={['Recursos', 'Contacto']}
            />

            <section className="px-6 pt-16 pb-14 leading-[normal] max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-start gap-10">
                    <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-7 max-md:flex-[1_1_100%]">
                        <div className="flex items-start gap-5">
                            <FeatureIcon icon={MessageCircle} />
                            <div className="min-w-0">
                                <h2 className="mt-0 mb-2 font-display text-[32px] font-bold max-md:text-[26px]">
                                    ¿Cómo podemos{' '}
                                    <span className="text-azul-cubo">
                                        ayudarte
                                    </span>
                                    ?
                                </h2>
                                <p className="m-0 leading-[1.6] text-gris">
                                    Ponte en contacto con nuestro equipo para
                                    consultas, asistencia o información sobre
                                    CubicApp.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 max-md:grid-cols-1">
                            <div className="flex flex-col gap-3.5 rounded-lg bg-hielo p-6 max-md:p-5">
                                <div className="flex items-center gap-3.5">
                                    <FeatureIcon
                                        icon={MessageCircle}
                                        size="md"
                                    />
                                    <div>
                                        <b className="font-display text-[19px] font-bold">
                                            WhatsApp
                                        </b>
                                        <p className="mt-0.5 mb-0 text-[14px] text-gris">
                                            Atención directa y consultas
                                            rápidas.
                                        </p>
                                    </div>
                                </div>
                                <a
                                    href={contactInfo.whatsappUrl}
                                    className={channelLink}
                                >
                                    Contactar por WhatsApp
                                    <ExternalLink
                                        className="size-4"
                                        strokeWidth={2}
                                        aria-hidden="true"
                                    />
                                </a>
                            </div>
                            <div className="flex flex-col gap-3.5 rounded-lg bg-hielo p-6 max-md:p-5">
                                <div className="flex items-center gap-3.5">
                                    <FeatureIcon icon={Mail} size="md" />
                                    <div>
                                        <b className="font-display text-[19px] font-bold">
                                            Correo electrónico
                                        </b>
                                        <p className="mt-0.5 mb-0 text-[14px] text-gris">
                                            Consultas generales, comerciales y
                                            de soporte.
                                        </p>
                                    </div>
                                </div>
                                <a
                                    href={`mailto:${contactInfo.email}`}
                                    className={channelLink}
                                >
                                    <Mail
                                        className="size-4"
                                        strokeWidth={2}
                                        aria-hidden="true"
                                    />
                                    {contactInfo.email}
                                </a>
                            </div>
                        </div>

                        <div className="flex flex-col gap-[18px] border-t border-borde pt-6">
                            {topics.map(({ title, text, icon: Icon }) => (
                                <div
                                    key={title}
                                    className="flex items-start gap-3.5"
                                >
                                    <Icon
                                        className="size-[26px] shrink-0 text-azul-cubo"
                                        strokeWidth={1.8}
                                        aria-hidden="true"
                                    />
                                    <div>
                                        <b className="font-bold">{title}</b>
                                        <p className="mt-0.5 mb-0 text-gris">
                                            {text}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* TODO(fase-2): el formulario es solo visual; falta el envío al backend y la validación */}
                    <form
                        className="relative flex min-w-0 flex-[1_1_440px] flex-col gap-4 overflow-hidden rounded-xl border border-borde bg-white p-8 shadow-elevated max-md:flex-[1_1_100%] max-md:p-5"
                        onSubmit={(event) => event.preventDefault()}
                    >
                        <div className="absolute inset-x-0 top-0 h-1.5 bg-naranja" />
                        <div className="flex items-start gap-3.5">
                            <Send
                                className="size-7 shrink-0 text-naranja"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            <div>
                                <h2 className="m-0 font-display text-[26px] font-bold">
                                    Envíanos un mensaje
                                </h2>
                                <p className="mt-1 mb-0 text-[14px] leading-[1.5] text-gris">
                                    Completa el formulario y te responderemos a
                                    la mayor brevedad.
                                </p>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="c-nombre" className={fieldLabel}>
                                Nombre <Required />
                            </label>
                            <input
                                id="c-nombre"
                                placeholder="Tu nombre"
                                required
                                className={field}
                            />
                        </div>
                        <div>
                            <label htmlFor="c-correo" className={fieldLabel}>
                                Correo electrónico <Required />
                            </label>
                            <input
                                id="c-correo"
                                type="email"
                                placeholder="nombre@empresa.com"
                                required
                                className={field}
                            />
                        </div>
                        <div>
                            <label htmlFor="c-asunto" className={fieldLabel}>
                                Asunto <Required />
                            </label>
                            <select
                                id="c-asunto"
                                required
                                defaultValue=""
                                className={field}
                            >
                                <option value="" disabled>
                                    Selecciona un asunto
                                </option>
                                {contactInfo.subjects.map((subject) => (
                                    <option key={subject}>{subject}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="c-msg" className={fieldLabel}>
                                Mensaje <Required />
                            </label>
                            <textarea
                                id="c-msg"
                                rows={4}
                                placeholder="Escribe tu consulta..."
                                required
                                className={`${field} h-28 resize-y py-3`}
                            />
                        </div>
                        <label
                            htmlFor="c-privacidad"
                            className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-gris"
                        >
                            <input
                                id="c-privacidad"
                                type="checkbox"
                                className="mt-[3px] size-[18px] shrink-0 accent-enlace"
                            />
                            <span>
                                {/* TODO(fase-2): enlazar la política de privacidad */}
                                Acepto la{' '}
                                <a
                                    href="#"
                                    className="text-enlace underline hover:text-enlace-hover"
                                >
                                    Política de privacidad
                                </a>{' '}
                                y el tratamiento de mis datos personales de
                                acuerdo con dicha política.
                            </span>
                        </label>
                        {/* TODO(fase-2): enviar el mensaje */}
                        <button
                            type="button"
                            className="flex h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-md border-0 bg-naranja text-[16px] font-semibold text-navy hover:brightness-105"
                        >
                            <Send
                                className="size-[18px]"
                                strokeWidth={2}
                                aria-hidden="true"
                            />
                            Enviar mensaje
                        </button>
                    </form>
                </div>
            </section>

            <section className="px-6 pb-20 leading-[normal] max-md:px-4 max-md:py-12">
                <div className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-5 rounded-[20px] bg-hielo px-8 py-[26px] max-md:flex-col max-md:items-stretch max-md:p-5">
                    <FeatureIcon
                        icon={CircleHelp}
                        className="max-md:self-start"
                    />
                    <div className="min-w-0 flex-[1_1_380px] max-md:flex-none">
                        <p className="m-0 font-display text-[22px] font-bold">
                            ¿Tienes dudas sobre CubicApp?
                        </p>
                        <p className="mt-1 mb-0 text-gris">
                            Consulta las preguntas frecuentes: ahí están las
                            respuestas a las consultas más comunes.
                        </p>
                    </div>
                    <CtaLink
                        href="/preguntas-frecuentes"
                        variant="outline-blue"
                    >
                        Ir a FAQs
                        <ArrowRight className="size-[18px]" strokeWidth={2} />
                    </CtaLink>
                </div>
            </section>
        </>
    );
}
