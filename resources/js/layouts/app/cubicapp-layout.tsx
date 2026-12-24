import { Link, router, usePage } from '@inertiajs/react';
import type { LucideIcon } from 'lucide-react';
import {
    Bell,
    ChevronDown,
    CircleHelp,
    CreditCard,
    Globe,
    House,
    Layers,
    LogOut,
    Menu,
    ShoppingCart,
    Sun,
    UserRound,
    Users,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useState } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetTitle,
} from '@/components/ui/sheet';
import { shell } from '@/data/demo';
import { cn } from '@/lib/utils';
import { dashboard, logout } from '@/routes';

interface NavItem {
    title: string;
    href: string;
    icon: LucideIcon;
    /** Prefijo de URL que marca el ítem como activo. */
    match?: string;
}

function useNavItems(): NavItem[] {
    const { currentTeam } = usePage().props;
    const dashboardUrl = currentTeam ? dashboard(currentTeam.slug).url : '/';

    return [
        {
            title: 'Panel de control',
            href: dashboardUrl,
            icon: House,
            match: '/dashboard',
        },
        { title: 'Proyectos', href: '/proyectos', icon: Layers },
        { title: 'Usuarios', href: '/usuarios', icon: Users },
        { title: 'Facturación', href: '/facturacion', icon: CreditCard },
        { title: 'Ayuda', href: '/ayuda', icon: CircleHelp },
        { title: 'Ajustes', href: '/ajustes', icon: Sun },
    ];
}

function isActive(url: string, item: NavItem) {
    if (item.href === '#') {
        return false;
    }

    const path = url.split('?')[0];

    return item.match
        ? path.endsWith(item.match)
        : path === item.href || path.startsWith(`${item.href}/`);
}

function SidebarContentBlock({ onNavigate }: { onNavigate?: () => void }) {
    const { url } = usePage();
    const items = useNavItems();
    const { organization, expiringSubscription } = shell;

    return (
        <>
            {/* TODO(fase-2): selector real de organización */}
            <button
                type="button"
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-md border border-azul-sobre-oscuro/30 bg-white/[.08] px-3 py-2.5 text-left text-white"
            >
                <span className="flex size-8 flex-none items-center justify-center rounded-[8px] bg-naranja text-[13px] font-bold text-navy">
                    {organization.initials}
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">
                        {organization.name}
                    </span>
                    <span className="text-xs text-claro-sobre-navy">
                        Cambiar organización
                    </span>
                </span>
                <ChevronDown
                    className="size-4 text-claro-sobre-navy"
                    strokeWidth={2}
                />
            </button>

            <nav className="flex flex-col gap-0.5" aria-label="Menú principal">
                {items.map((item) => {
                    const active = isActive(url, item);
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.title}
                            href={item.href}
                            onClick={onNavigate}
                            aria-current={active ? 'page' : undefined}
                            className={cn(
                                'flex items-center gap-3 rounded-md px-3 py-2.5 text-[15px] font-medium text-white no-underline hover:bg-white/[.08] hover:text-white',
                                active && 'bg-enlace hover:bg-enlace',
                            )}
                        >
                            <Icon
                                className={cn(
                                    'size-5',
                                    active
                                        ? 'text-white'
                                        : 'text-icono-sobre-navy',
                                )}
                                strokeWidth={1.8}
                                aria-hidden="true"
                            />
                            {item.title}
                        </Link>
                    );
                })}
            </nav>

            <div className="mt-auto rounded-[12px] border border-azul-sobre-oscuro/25 bg-white/[.06] p-3.5 text-[13px] leading-normal text-claro-sobre-navy">
                <b className="mb-1 block text-white">
                    {expiringSubscription.count} suscripción por vencer
                </b>
                {expiringSubscription.project} vence el{' '}
                {expiringSubscription.date}.{' '}
                <Link
                    href="/carrito"
                    onClick={onNavigate}
                    className="mt-2.5 inline-flex font-semibold text-naranja no-underline hover:text-naranja"
                >
                    Renovar ›
                </Link>
            </div>
        </>
    );
}

function CountButton({
    href,
    label,
    count,
    icon: Icon,
    onNavy = false,
}: {
    href: string;
    label: string;
    count?: number;
    icon: LucideIcon;
    onNavy?: boolean;
}) {
    return (
        <Link
            href={href}
            aria-label={label}
            className={cn(
                'topbar-btn',
                onNavy &&
                    'size-[38px] text-white hover:bg-white/10 hover:text-white',
            )}
        >
            <Icon
                className="size-[21px]"
                strokeWidth={1.8}
                aria-hidden="true"
            />
            {count ? <span className="count-badge">{count}</span> : null}
        </Link>
    );
}

function LanguageButton() {
    const { locale, supportedLocales } = usePage().props;
    const names: Record<string, string> = { es: 'español', en: 'English' };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label={`Idioma: ${names[locale] ?? locale}`}
                    className="topbar-btn h-9 w-auto gap-1.5 border border-borde px-2.5 text-[13px] font-semibold"
                >
                    <Globe
                        className="size-[18px]"
                        strokeWidth={1.8}
                        aria-hidden="true"
                    />
                    {locale.toUpperCase()}
                    <ChevronDown
                        className="size-3.5"
                        strokeWidth={2}
                        aria-hidden="true"
                    />
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                {supportedLocales.map((code) => (
                    <DropdownMenuItem
                        key={code}
                        onSelect={() =>
                            router.put(
                                '/locale',
                                { locale: code },
                                { preserveScroll: true },
                            )
                        }
                    >
                        {code.toUpperCase()} · {names[code] ?? code}
                    </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

const menuItemClass =
    'flex cursor-pointer items-center gap-2.5 rounded-[8px] px-3 py-2.5 text-sm text-navy focus:bg-superficie focus:text-navy';

/** Avatar con menú de usuario: nombre y correo, Perfil y Cerrar sesión. */
function UserMenu({ size }: { size: 'sm' | 'md' }) {
    const { user } = shell;

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    aria-label="Menú de usuario"
                    className={cn(
                        'inline-flex cursor-pointer items-center justify-center rounded-full bg-enlace font-bold text-white data-[state=open]:shadow-[0_0_0_3px_#BFDBFF]',
                        size === 'md'
                            ? 'ml-2 size-[38px] text-sm'
                            : 'mr-1.5 ml-1 size-[34px] text-[13px]',
                    )}
                >
                    {user.initials}
                </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
                align="end"
                sideOffset={8}
                className="w-[220px] rounded-[12px] border-borde p-1.5 font-sans text-navy shadow-[0_8px_24px_rgba(11,42,91,.14)]"
            >
                <DropdownMenuLabel className="mb-1 border-b border-hielo px-3 pt-2.5 pb-3 font-normal">
                    <b className="block text-sm">{user.name}</b>
                    <span className="text-xs text-gris">{user.email}</span>
                </DropdownMenuLabel>
                <DropdownMenuItem asChild className={menuItemClass}>
                    <Link href="/perfil">
                        <UserRound
                            className="size-[18px] text-navy"
                            strokeWidth={1.8}
                        />
                        Perfil
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild className={menuItemClass}>
                    <Link
                        href={logout()}
                        as="button"
                        className="w-full"
                        onClick={() => router.flushAll()}
                        data-test="logout-button"
                    >
                        <LogOut
                            className="size-[18px] -scale-x-100 text-navy"
                            strokeWidth={1.8}
                        />
                        Cerrar sesión
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

/**
 * Layout de la plataforma: barra lateral navy y barra superior blanca en escritorio.
 * En móvil hay una sola barra navy con logo, notificaciones, carrito, avatar y menú.
 */
export default function CubicAppLayout({ children }: { children: ReactNode }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const { currentTeam } = usePage().props;
    const homeUrl = currentTeam ? dashboard(currentTeam.slug).url : '/';
    const { notifications, cartItems } = shell;

    return (
        <div className="flex min-h-svh bg-superficie font-sans text-navy max-md:flex-col">
            {/* Escritorio: barra lateral */}
            {/* La columna navy ocupa todo el alto de la página; su contenido queda fijo al desplazar. */}
            <aside className="w-64 flex-none bg-navy text-white max-md:hidden">
                <div className="sticky top-0 flex h-svh flex-col gap-[18px] overflow-y-auto px-3.5 py-5">
                    <Link href={homeUrl} className="px-2 py-1">
                        <img
                            src="/brand/cubicapp-horizontal-fondo-oscuro.svg"
                            alt="CubicApp"
                            className="block h-8"
                        />
                    </Link>
                    <SidebarContentBlock />
                </div>
            </aside>

            {/* Móvil: barra navy única */}
            <header className="sticky top-0 z-30 flex items-center gap-0.5 bg-navy px-4 py-3 md:hidden">
                <Link href={homeUrl} className="mr-auto">
                    <img
                        src="/brand/cubicapp-horizontal-fondo-oscuro.svg"
                        alt="CubicApp"
                        className="block h-7"
                    />
                </Link>
                {/* TODO(fase-2): centro de notificaciones */}
                <CountButton
                    href="#"
                    label={`Notificaciones, ${notifications} nueva`}
                    count={notifications}
                    icon={Bell}
                    onNavy
                />
                <CountButton
                    href="/carrito"
                    label={`Carrito, ${cartItems} proyectos`}
                    count={cartItems}
                    icon={ShoppingCart}
                    onNavy
                />
                <UserMenu size="sm" />
                <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    aria-label="Abrir menú"
                    aria-expanded={menuOpen}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-md border border-azul-sobre-oscuro/40 bg-transparent text-white"
                >
                    <Menu className="size-5" strokeWidth={2} />
                </button>
            </header>

            <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                <SheetContent
                    side="left"
                    className="w-[290px] gap-[18px] border-0 bg-navy px-3.5 py-5 text-white [&>button:last-child]:text-white"
                >
                    <SheetTitle className="px-2 py-1">
                        <img
                            src="/brand/cubicapp-horizontal-fondo-oscuro.svg"
                            alt="CubicApp"
                            className="block h-8"
                        />
                    </SheetTitle>
                    <SheetDescription className="sr-only">
                        Menú principal de CubicApp
                    </SheetDescription>
                    <SidebarContentBlock
                        onNavigate={() => setMenuOpen(false)}
                    />
                </SheetContent>
            </Sheet>

            <div className="flex min-w-0 flex-1 flex-col">
                {/* Escritorio: barra superior */}
                <header className="flex h-16 items-center justify-end gap-1.5 border-b border-borde bg-white px-7 max-md:hidden">
                    <LanguageButton />
                    <CountButton
                        href="/ayuda"
                        label="Ayuda"
                        icon={CircleHelp}
                    />
                    {/* TODO(fase-2): centro de notificaciones */}
                    <CountButton
                        href="#"
                        label={`Notificaciones, ${notifications} nueva`}
                        count={notifications}
                        icon={Bell}
                    />
                    <CountButton
                        href="/carrito"
                        label={`Carrito, ${cartItems} proyectos`}
                        count={cartItems}
                        icon={ShoppingCart}
                    />
                    <UserMenu size="md" />
                </header>

                <main className="flex flex-1 flex-col gap-5 px-8 pt-7 pb-10 max-md:gap-4 max-md:px-4 max-md:pt-5 max-md:pb-8 [&>*]:min-w-0">
                    {children}
                </main>
            </div>
        </div>
    );
}
