import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface TabCardProps {
    title: string;
    description: string;
    /** Botones del encabezado. En móvil van de dos en dos; los que llevan `m-full` (o el último impar) ocupan todo el ancho. */
    actions?: ReactNode;
    children: ReactNode;
    className?: string;
}

/**
 * Tarjeta de una pestaña del proyecto: título Poppins de 22 px, descripción y acciones a la derecha
 * (como `.card` + `.m-stack` + `.m-btns` del diseño). `SectionCard` usa un título de 18 px, por eso es local.
 */
export function TabCard({
    title,
    description,
    actions,
    children,
    className,
}: TabCardProps) {
    return (
        <section className={cn('card p-5', className)}>
            <div className="mb-3.5 flex flex-wrap items-end gap-3 max-md:flex-col max-md:items-stretch">
                <div className="min-w-0 flex-[1_1_320px] leading-[normal] max-md:flex-none">
                    <h2 className="font-display text-[22px] leading-tight font-bold">
                        {title}
                    </h2>
                    <p className="mt-0.5 text-sm text-gris">{description}</p>
                </div>
                {actions && (
                    <div className="flex flex-wrap items-center gap-2 max-md:w-full max-md:[&>*]:flex-[1_1_calc(50%-4px)] max-md:[&>*]:justify-center max-md:[&>.m-full]:basis-full max-md:[&>:last-child:nth-child(odd)]:basis-full">
                        {actions}
                    </div>
                )}
            </div>
            {children}
        </section>
    );
}
