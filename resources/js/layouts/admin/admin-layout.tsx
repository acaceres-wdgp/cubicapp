import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    Building2,
    CircleDollarSign,
    ClipboardList,
    Cog,
    FolderKanban,
    Megaphone,
    Menu,
    Ruler,
    Shield,
    Users,
    X,
} from 'lucide-react';
import { useEffect, useState } from 'react';

const navItems = [
    { title: 'Resumen', href: '/admin', icon: BarChart3 },
    { title: 'Organizaciones', href: '#', icon: Building2 },
    { title: 'Usuarios', href: '#', icon: Users },
    { title: 'Proyectos', href: '#', icon: FolderKanban },
    { title: 'Créditos y pagos', href: '#', icon: CircleDollarSign },
    { title: 'Planes y tarifas', href: '#', icon: ClipboardList },
    { title: 'Anuncios', href: '#', icon: Megaphone },
    { title: 'Unidades y hojas de soporte', href: '#', icon: Ruler },
    { title: 'Auditoría', href: '#', icon: Shield },
    { title: 'Ajustes', href: '#', icon: Cog },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const { auth } = usePage().props;
    const user = auth.user;
    const initials = user
        ? user.name
              .split(' ')
              .map((w: string) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()
        : 'AD';

    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (!mobileOpen) return;
        const mq = window.matchMedia('(min-width: 1024px)');
        const close = () => mq.matches && setMobileOpen(false);
        mq.addEventListener('change', close);
        return () => mq.removeEventListener('change', close);
    }, [mobileOpen]);

    return (
        <div className="flex min-h-svh flex-col font-sans text-navy lg:flex-row">
            {/* Mobile top bar */}
            <header className="flex items-center gap-3 bg-navy px-4 py-3 text-white lg:hidden">
                <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp" className="h-7" />
                <span className="rounded-sm bg-naranja px-2 py-0.5 text-xs font-semibold text-navy">Admin</span>
                <button
                    type="button"
                    onClick={() => setMobileOpen((v) => !v)}
                    aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
                    className="ml-auto flex size-11 items-center justify-center rounded-md border border-azul-sobre-oscuro/40 text-white"
                >
                    {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
                </button>
            </header>

            {/* Mobile slide-out nav */}
            {mobileOpen && (
                <div className="fixed inset-0 z-50 flex lg:hidden" onClick={() => setMobileOpen(false)}>
                    <div className="absolute inset-0 bg-black/40" />
                    <nav
                        className="relative flex w-[280px] flex-col gap-4 overflow-y-auto bg-navy p-5 text-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex flex-col gap-2.5">
                            <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp" className="h-[30px] self-start" />
                            <span className="self-start rounded-sm bg-naranja px-2.5 py-1 text-xs font-semibold text-navy">
                                Admin
                            </span>
                        </div>
                        <div className="flex flex-col gap-0.5">
                            {navItems.map((item) => {
                                const isActive = item.href === '/admin';
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.title}
                                        href={item.href}
                                        onClick={() => setMobileOpen(false)}
                                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium no-underline ${
                                            isActive ? 'bg-enlace text-white' : 'text-white hover:bg-white/10'
                                        }`}
                                    >
                                        <Icon className="h-4 w-4" strokeWidth={1.8} />
                                        {item.title}
                                    </Link>
                                );
                            })}
                        </div>
                        <div className="mt-auto flex items-center gap-2.5 border-t border-white/12 pt-4">
                            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-azul-sobre-oscuro text-[13px] font-semibold text-navy">
                                {initials}
                            </span>
                            <span className="text-sm">
                                <b className="block">{user?.name ?? 'Admin'}</b>
                                <span className="text-xs text-texto-claro-navy">Superadmin</span>
                            </span>
                        </div>
                    </nav>
                </div>
            )}

            {/* Desktop sidebar */}
            <aside className="hidden w-[260px] flex-col gap-5 bg-navy p-5 px-4 text-white lg:flex">
                <div className="flex flex-col gap-2.5">
                    <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp" className="h-[30px] self-start" />
                    <span className="self-start rounded-sm bg-naranja px-2.5 py-1 text-xs font-semibold text-navy">
                        Administración de la plataforma
                    </span>
                </div>
                <nav className="flex flex-col gap-0.5">
                    {navItems.map((item) => {
                        const isActive = item.href === '/admin';
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium no-underline ${
                                    isActive ? 'bg-enlace text-white' : 'text-white hover:bg-white/10'
                                }`}
                            >
                                <Icon className="h-4 w-4" strokeWidth={1.8} />
                                {item.title}
                            </Link>
                        );
                    })}
                </nav>
                <div className="mt-auto flex items-center gap-2.5 border-t border-white/12 pt-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-azul-sobre-oscuro text-[13px] font-semibold text-navy">
                        {initials}
                    </span>
                    <span className="text-sm">
                        <b className="block">{user?.name ?? 'Admin'}</b>
                        <span className="text-xs text-texto-claro-navy">Superadmin</span>
                    </span>
                </div>
            </aside>

            {/* Main content */}
            <main className="min-w-0 flex-1 bg-superficie">
                {children}
            </main>
        </div>
    );
}
