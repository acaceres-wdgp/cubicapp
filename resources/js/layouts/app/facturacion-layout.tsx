import { CreditCard, Database, ShoppingCart } from 'lucide-react';
import type { ReactNode } from 'react';
import { TabbedPage } from '@/components/cubicapp/tabbed-page';

/** Encabezado y pestañas de Facturación: Balance e Historial de compras. */
export default function FacturacionLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <TabbedPage
            title="Facturación"
            subtitle="Créditos, movimientos y compras de suscripciones de tu cuenta en CubicApp."
            icon={CreditCard}
            tabs={[
                { href: '/facturacion', label: 'Balance', icon: Database },
                {
                    href: '/facturacion/historial',
                    label: 'Historial de compras',
                    icon: ShoppingCart,
                },
            ]}
        >
            {children}
        </TabbedPage>
    );
}
