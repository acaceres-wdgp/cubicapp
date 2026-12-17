import { Link, usePage } from '@inertiajs/react';
import {
    BarChart3,
    Building2,
    CircleDollarSign,
    ClipboardList,
    Cog,
    FolderKanban,
    Megaphone,
    Ruler,
    Shield,
    Users,
} from 'lucide-react';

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

    return (
        <div className="flex min-h-svh flex-wrap font-sans text-navy">
            {/* Sidebar */}
            <aside className="flex w-[260px] flex-col gap-5 bg-navy p-5 px-4 text-white max-lg:hidden">
                <div className="flex flex-col gap-2.5">
                    <img src="/brand/cubicapp-horizontal-fondo-oscuro.svg" alt="CubicApp" className="h-[30px] self-start" />
                    <span className="self-start rounded-sm bg-naranja px-2.5 py-1 text-xs font-semibold text-navy">
                        Administración de la plataforma
                    </span>
                </div>
                <nav className="flex flex-col gap-0.5">
                    {navItems.map((item) => {
                        const isActive = item.href === '/admin'; // TODO(fase-2): proper route matching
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
            <main className="min-w-0 flex-[999_1_560px] bg-superficie">
                {children}
            </main>
        </div>
    );
}
