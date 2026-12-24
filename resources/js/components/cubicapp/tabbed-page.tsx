import { Link, usePage } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { IconBox } from '@/components/cubicapp/icon-box';
import { cn } from '@/lib/utils';

export interface TabbedPageTab {
    href: string;
    label: string;
    icon: LucideIcon;
}

interface TabbedPageProps {
    title: string;
    subtitle: ReactNode;
    icon: LucideIcon;
    tabs: TabbedPageTab[];
    children: ReactNode;
}

/**
 * Título con ícono y barra de pestañas con subrayado naranja (Usuarios y Facturación).
 * Cada pestaña es un enlace de Inertia; la activa es la que coincide con la URL actual.
 */
export function TabbedPage({
    title,
    subtitle,
    icon,
    tabs,
    children,
}: TabbedPageProps) {
    const { url } = usePage();
    const path = url.split('?')[0].replace(/\/$/, '');

    return (
        <>
            <div className="flex min-w-0 items-center gap-4">
                <IconBox icon={icon} variant="navy" size="lg" />
                <div className="min-w-0">
                    <h1 className="font-display text-[28px] leading-tight font-bold max-md:text-2xl">
                        {title}
                    </h1>
                    <p className="mt-0.5 text-gris">{subtitle}</p>
                </div>
            </div>

            <nav
                aria-label="Secciones"
                className="no-scrollbar flex gap-[26px] overflow-x-auto overflow-y-hidden border-b border-borde"
            >
                {tabs.map(({ href, label, icon: Icon }) => {
                    const active = path === href;

                    return (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? 'page' : undefined}
                            className={cn('tab', active && 'tab-active')}
                        >
                            <Icon
                                className="size-[18px]"
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            {children}
        </>
    );
}
