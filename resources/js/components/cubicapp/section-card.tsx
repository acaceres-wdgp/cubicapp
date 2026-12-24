import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionCardProps {
    title?: ReactNode;
    description?: ReactNode;
    actions?: ReactNode;
    children: ReactNode;
    className?: string;
    bodyClassName?: string;
}

/** Tarjeta con encabezado (título, descripción) y acciones. En móvil las acciones van de dos en dos. */
export function SectionCard({
    title,
    description,
    actions,
    children,
    className,
    bodyClassName,
}: SectionCardProps) {
    return (
        <section className={cn('card p-5 max-md:p-4', className)}>
            {(title || actions) && (
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3 max-md:flex-col max-md:items-stretch">
                    <div className="min-w-0">
                        {title && (
                            <h2 className="font-display text-lg font-medium">
                                {title}
                            </h2>
                        )}
                        {description && (
                            <p className="mt-1 text-sm text-gris">
                                {description}
                            </p>
                        )}
                    </div>
                    {actions && (
                        <div className="flex flex-wrap gap-2 max-md:w-full max-md:[&>*]:flex-[1_1_calc(50%-4px)] max-md:[&>*]:justify-center max-md:[&>:last-child:nth-child(odd)]:basis-full">
                            {actions}
                        </div>
                    )}
                </div>
            )}
            <div className={bodyClassName}>{children}</div>
        </section>
    );
}
