/**
 * Datos de ejemplo del sitio web público (diseño v3, design/html/web/*).
 * Todo es de ejemplo hasta la fase 2.
 */

/* ───────── Inicio ───────── */

export interface HeroKpi {
    label: string;
    value: string;
}

export interface HeroProject {
    name: string;
    badge: string;
    kpis: HeroKpi[];
    physicalProgress: string;
    financialProgress: string;
}

export const heroProject: HeroProject = {
    name: 'Puente sobre río Yaque del Norte',
    badge: 'Cubicación 7 aprobada',
    kpis: [
        { label: 'Monto contractual', value: 'RD$ 184.5 M' },
        { label: 'Cubicado', value: 'RD$ 112.3 M' },
        { label: 'Adendado', value: '+8.4 %' },
    ],
    physicalProgress: '61 %',
    financialProgress: '54 %',
};

/** Puntos de las curvas del gráfico del héroe (viewBox 480 × 150). */
export const heroChart = {
    physical: '0,138 60,128 120,112 180,96 240,78 300,64 340,56',
    physicalTrend: '340,56 400,44 480,30',
    financial: '0,139 60,133 120,121 180,108 240,94 300,82 340,74',
    physicalPoint: { x: 340, y: 56 },
    financialPoint: { x: 340, y: 74 },
};

/** Tarifa mínima mensual por proyecto. */
export const minMonthlyFee = 'USD 24';

/* ───────── Nosotros ───────── */

export interface ValuationRow {
    item: string;
    description: string;
    unit: string;
    quantity: string;
    price: string;
    amount: string;
}

export interface ValuationSample {
    title: string;
    rows: ValuationRow[];
    physicalProgress: { label: string; percent: number };
    financialProgress: { label: string; percent: number };
}

export const valuationSample: ValuationSample = {
    title: 'Relación valorada · Período 03',
    rows: [
        { item: '1.1', description: 'Excavación', unit: 'm³', quantity: '320.00', price: '12.50', amount: '4,000.00' },
        { item: '1.2', description: 'Relleno compactado', unit: 'm³', quantity: '280.00', price: '10.18', amount: '2,850.00' },
        { item: '1.3', description: "Hormigón f'c 210 kg/cm²", unit: 'm³', quantity: '99.00', price: '138.42', amount: '13,703.58' },
    ],
    physicalProgress: { label: '78.6 %', percent: 79 },
    financialProgress: { label: '81.5 %', percent: 82 },
};

/* ───────── Contacto ───────── */

export const contactInfo = {
    email: 'info@cubicapp.com',
    // TODO(fase-2): número real de WhatsApp
    whatsappUrl: 'https://wa.me/',
    subjects: ['Soporte', 'Consulta comercial', 'Sugerencia'],
};

export const socialLinks = {
    // TODO(fase-2): enlaces reales del canal de YouTube y de Instagram
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
};

/* ───────── Preguntas frecuentes ───────── */

export type FaqCategoryIcon = 'pagos' | 'presupuestos' | 'colaboracion' | 'suscripcion' | 'ayuda';

export interface FaqItem {
    number: number;
    question: string;
    /**
     * El diseño (05-faqs.html) solo trae la respuesta de la pregunta 1.
     * TODO(contenido): faltan las respuestas de las preguntas 2 a 19.
     */
    answer?: string;
}

export interface FaqCategory {
    title: string;
    icon: FaqCategoryIcon;
    items: FaqItem[];
}

export const faqCategories: FaqCategory[] = [
    {
        title: 'Tarifas y pagos',
        icon: 'pagos',
        items: [
            {
                number: 1,
                question: '¿Cómo se calcula el precio de CubicApp?',
                answer: 'El precio se calcula según el monto contractual de la obra y la cantidad de partidas del presupuesto. CubicApp define una tarifa mensual ajustada a las características de cada proyecto, desde USD 24 mensuales por proyecto.',
            },
            { number: 2, question: '¿Cuál es el período mínimo de contratación?' },
            { number: 3, question: '¿Puedo agregar partidas o aumentar el monto contractual sin pagar más?' },
            { number: 4, question: '¿Quién puede realizar el pago de un proyecto?' },
            { number: 5, question: '¿Qué pasa si pago por adelantado y la obra termina o se paraliza antes?' },
        ],
    },
    {
        title: 'Presupuestos y proyectos',
        icon: 'presupuestos',
        items: [
            { number: 6, question: '¿Qué formato debe tener el presupuesto para crear un proyecto?' },
            { number: 7, question: '¿Puedo adaptar la plantilla a la forma de trabajo de mi empresa?' },
            { number: 8, question: '¿Puedo modificar el presupuesto después de crear el proyecto?' },
            { number: 9, question: '¿Puedo gestionar varios proyectos desde una misma cuenta?' },
        ],
    },
    {
        title: 'Colaboración y permisos',
        icon: 'colaboracion',
        items: [
            { number: 10, question: '¿Cuántos usuarios pueden entrar a un proyecto y se cobra por usuario?' },
            { number: 11, question: '¿Pueden trabajar varias empresas o profesionales en un mismo proyecto?' },
            { number: 12, question: '¿Cada empresa necesita una suscripción para participar en un proyecto?' },
            { number: 13, question: '¿Quién controla los permisos de un proyecto?' },
            { number: 14, question: '¿Las empresas invitadas pueden invitar a su propio equipo?' },
        ],
    },
    {
        title: 'Suscripción y continuidad del servicio',
        icon: 'suscripcion',
        items: [
            { number: 15, question: '¿Qué ocurre si la obra se detiene o vence la suscripción? ¿Se borra la información?' },
            { number: 16, question: '¿Cómo reactivo un proyecto tras suspender la suscripción?' },
            { number: 17, question: '¿Qué pasa cuando finaliza el proyecto?' },
            { number: 18, question: '¿Qué sucede si una empresa sale del proyecto?' },
        ],
    },
    {
        title: 'Ayuda y recursos',
        icon: 'ayuda',
        items: [{ number: 19, question: '¿Dónde puedo encontrar manuales y videos tutoriales sobre el uso de CubicApp?' }],
    },
];
