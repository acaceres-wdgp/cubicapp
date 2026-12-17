import { Link, usePage } from '@inertiajs/react';
import { Bell, CreditCard, LayoutGrid, Settings, Shield } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { LanguageSwitcher } from '@/components/language-switcher';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { TeamSwitcher } from '@/components/team-switcher';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { projects } from '@/data/mock';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const page = usePage();
    const dashboardUrl = page.props.currentTeam
        ? dashboard(page.props.currentTeam.slug)
        : '/';

    const mainNavItems: NavItem[] = [
        {
            title: 'Panel',
            href: dashboardUrl,
            icon: LayoutGrid,
        },
        {
            title: 'Notificaciones',
            href: '#', // TODO(fase-2)
            icon: Bell,
        },
        {
            title: 'Créditos',
            href: '#', // TODO(fase-2)
            icon: CreditCard,
        },
        {
            title: 'Perfil y ajustes',
            href: '#', // TODO(fase-2)
            icon: Settings,
        },
        ...(page.props.isSuperAdmin
            ? [{ title: 'Super admin', href: '/admin', icon: Shield }]
            : []),
    ];

    // Group projects by group name
    const groups = projects.reduce(
        (acc, p) => {
            if (!acc[p.group]) acc[p.group] = [];
            acc[p.group].push(p);
            return acc;
        },
        {} as Record<string, typeof projects>,
    );

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboardUrl} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <TeamSwitcher />
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />

                {/* Projects section */}
                <SidebarGroup>
                    <div className="flex items-center justify-between px-2">
                        <SidebarGroupLabel className="text-xs font-semibold tracking-[0.4px] text-texto-claro-navy uppercase">
                            PROYECTOS
                        </SidebarGroupLabel>
                        {/* TODO(fase-2): crear plantilla */}
                        <button
                            aria-label="Nueva plantilla"
                            className="flex h-7 w-7 items-center justify-center rounded-sm border border-azul-sobre-oscuro/40 text-lg leading-none text-azul-sobre-oscuro"
                        >
                            +
                        </button>
                    </div>
                    <SidebarMenu>
                        {Object.entries(groups).map(([groupName, groupProjects]) => (
                            <div key={groupName}>
                                <p className="px-4 py-1.5 text-[13px] text-texto-claro-navy">▾ {groupName}</p>
                                {groupProjects.map((p) => (
                                    <SidebarMenuItem key={p.id}>
                                        <SidebarMenuButton asChild className="pl-5">
                                            <a href="#" className="flex items-center gap-2.5">
                                                <span className="h-2 w-2 rounded-[2px] bg-azul-sobre-oscuro" />
                                                <span>{p.name}</span>
                                            </a>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </div>
                        ))}
                        <div className="mt-2 border-t border-white/12 pt-2">
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <Link href="/proyectos/activar" className="flex items-center justify-between">
                                        <span>Pendientes de activación</span>
                                        <span className="rounded-full bg-naranja-fondo px-2 py-0.5 text-xs font-semibold text-naranja-texto">2</span>
                                    </Link>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                            <SidebarMenuItem>
                                <SidebarMenuButton asChild>
                                    <a href="#" className="flex items-center justify-between">
                                        <span>Archivados</span>
                                        <span className="text-xs text-texto-claro-navy">7</span>
                                    </a>
                                </SidebarMenuButton>
                            </SidebarMenuItem>
                        </div>
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarContent>

            <SidebarFooter>
                <LanguageSwitcher />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
