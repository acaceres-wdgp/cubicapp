import { Mail, ShieldCheck, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { TabbedPage } from '@/components/cubicapp/tabbed-page';
import { shell, tabCounts } from '@/data/demo';

/** Encabezado y pestañas de Usuarios: Usuarios, Roles y permisos, Invitaciones. */
export default function UsuariosLayout({ children }: { children: ReactNode }) {
    return (
        <TabbedPage
            title="Usuarios"
            subtitle={`Administra los usuarios, roles y permisos del panel de control de ${shell.organization.name}`}
            icon={Users}
            tabs={[
                {
                    href: '/usuarios',
                    label: `Usuarios (${tabCounts.usuarios})`,
                    icon: Users,
                },
                {
                    href: '/usuarios/roles',
                    label: 'Roles y permisos',
                    icon: ShieldCheck,
                },
                {
                    href: '/usuarios/invitaciones',
                    label: `Invitaciones (${tabCounts.invitaciones})`,
                    icon: Mail,
                },
            ]}
        >
            {children}
        </TabbedPage>
    );
}
