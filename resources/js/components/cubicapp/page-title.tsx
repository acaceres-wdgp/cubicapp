import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { IconBox } from '@/components/cubicapp/icon-box';
import { cn } from '@/lib/utils';

interface PageTitleProps {
    title: ReactNode;
    subtitle?: ReactNode;
    icon?: LucideIcon;
    actions?: ReactNode;
    className?: string;
}

/** Título de página: ícono en cuadro navy, título, subtítulo y acciones (en móvil las acciones bajan). */
export function PageTitle({
    title,
    subtitle,
    icon,
    actions,
    className,
}: PageTitleProps) {
    return (
        <div
            className={cn(
                'flex flex-wrap items-center gap-4 max-md:flex-col max-md:items-stretch',
                className,
            )}
        >
            <div className="flex min-w-0 flex-[1_1_420px] items-center gap-4 max-md:flex-none">
                {icon && <IconBox icon={icon} variant="navy" size="lg" />}
                <div className="min-w-0">
                    <h1 className="font-display text-[30px] leading-tight font-bold max-md:text-2xl">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="mt-1.5 text-[15px] text-gris">
                            {subtitle}
                        </p>
                    )}
                </div>
            </div>
            {actions && (
                <div className="flex flex-wrap gap-2 max-md:w-full max-md:[&>*]:flex-[1_1_calc(50%-4px)] max-md:[&>*]:justify-center">
                    {actions}
                </div>
            )}
        </div>
    );
}
