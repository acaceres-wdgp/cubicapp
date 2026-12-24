import { Link } from '@inertiajs/react';
import { UserCog } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import { PageTitle } from '@/components/cubicapp/page-title';
import { useCurrentUrl } from '@/hooks/use-current-url';
import { cn, toUrl } from '@/lib/utils';
import { edit } from '@/routes/profile';
import { edit as editSecurity } from '@/routes/security';
import { index as teams } from '@/routes/teams';
import type { NavItem } from '@/types';

// La pantalla de apariencia queda fuera del menú: el diseño v3 solo tiene tema claro.
const sidebarNavItems: NavItem[] = [
    { title: 'Perfil', href: edit(), icon: null },
    { title: 'Seguridad', href: editSecurity(), icon: null },
    { title: 'Equipos', href: teams(), icon: null },
];

export default function SettingsLayout({ children }: PropsWithChildren) {
    const { isCurrentOrParentUrl } = useCurrentUrl();

    return (
        <>
            <PageTitle
                title="Cuenta"
                subtitle="Datos de acceso, seguridad y equipos de tu cuenta."
                icon={UserCog}
            />

            <nav
                aria-label="Ajustes de la cuenta"
                className="no-scrollbar flex gap-[26px] overflow-x-auto overflow-y-hidden border-b border-borde"
            >
                {sidebarNavItems.map((item) => {
                    const active = isCurrentOrParentUrl(item.href);

                    return (
                        <Link
                            key={toUrl(item.href)}
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            className={cn('tab', active && 'tab-active')}
                        >
                            {item.title}
                        </Link>
                    );
                })}
            </nav>

            <div className="card p-6 max-md:p-4">
                <section className="max-w-xl space-y-12">{children}</section>
            </div>
        </>
    );
}
