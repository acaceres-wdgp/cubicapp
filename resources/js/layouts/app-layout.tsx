import CubicAppLayout from '@/layouts/app/cubicapp-layout';
import type { BreadcrumbItem } from '@/types';

export default function AppLayout({
    children,
}: {
    /** Se conserva por compatibilidad con las páginas del kit; el diseño v3 no usa migas en la barra superior. */
    breadcrumbs?: BreadcrumbItem[];
    children: React.ReactNode;
}) {
    return <CubicAppLayout>{children}</CubicAppLayout>;
}
