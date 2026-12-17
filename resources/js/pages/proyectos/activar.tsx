import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

type PlanType = 'Básico' | 'Premium';

interface PendingProject {
    id: number;
    name: string;
    location: string;
    amount: string;
    partidas: number;
    plan: PlanType;
    basicCredits: number;
    premiumCredits: number;
}

const initialProjects: PendingProject[] = [
    { id: 1, name: 'Puente peatonal Gurabo', location: 'Santiago · Puente', amount: 'RD$ 22.3 M', partidas: 140, plan: 'Premium', basicCredits: 70, premiumCredits: 110 },
    { id: 2, name: 'Escuela básica Licey', location: 'Santiago · Edificación', amount: 'RD$ 48.7 M', partidas: 310, plan: 'Básico', basicCredits: 80, premiumCredits: 130 },
];

const BALANCE = 340;

function PlanPicker({ value, onChange }: { value: PlanType; onChange: (v: PlanType) => void }) {
    return (
        <div className="inline-flex gap-0.5 rounded-md border border-borde bg-superficie p-[3px]">
            <button
                onClick={() => onChange('Básico')}
                className={`h-10 cursor-pointer rounded-lg px-3.5 text-sm font-semibold ${value === 'Básico' ? 'bg-navy text-white' : 'bg-transparent text-gris-tecnico'}`}
            >
                Básico
            </button>
            <button
                onClick={() => onChange('Premium')}
                className={`h-10 cursor-pointer rounded-lg px-3.5 text-sm font-semibold ${value === 'Premium' ? 'bg-navy text-white' : 'bg-transparent text-gris-tecnico'}`}
            >
                Premium
            </button>
        </div>
    );
}

export default function ActivarProyectos() {
    const [projects, setProjects] = useState(initialProjects);

    const updatePlan = (id: number, plan: PlanType) => {
        setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, plan } : p)));
    };

    const totalCredits = projects.reduce((sum, p) => sum + (p.plan === 'Premium' ? p.premiumCredits : p.basicCredits), 0);
    const remaining = BALANCE - totalCredits;

    return (
        <>
            <Head title="Activar proyectos" />

            <div className="flex flex-col gap-4 px-4 pt-5 pb-8 md:gap-6 md:p-7">
                {/* Breadcrumb + Title */}
                <div>
                    <p className="text-[13px] text-gris-tecnico">
                        <Link href="#" className="text-enlace hover:text-enlace-hover">Panel</Link> / Pendientes de activación
                    </p>
                    <h1 className="mt-1.5 mb-1 font-display text-2xl font-bold md:text-[28px]">Activar proyectos</h1>
                    <p className="text-sm text-gris-tecnico">
                        Elige el plan de cada proyecto importado. Los créditos se calculan con el monto y la cantidad de partidas. Valores de ejemplo.
                    </p>
                </div>

                {/* Plan cards */}
                <div className="flex flex-wrap gap-4">
                    <div className="min-w-0 flex-1 basis-[240px] rounded-lg border border-borde bg-white p-[22px]">
                        <p className="font-display text-xl font-bold">Básico</p>
                        <p className="mt-1 mb-3 text-sm text-gris-tecnico">Por proyecto · cada 3 meses</p>
                        <p className="mb-1.5 text-sm">✓ Plantilla de cubicación completa</p>
                        <p className="mb-1.5 text-sm">✓ Panel y estadísticas</p>
                        <p className="text-sm">✓ Invitar a otras entidades</p>
                    </div>
                    <div className="relative min-w-0 flex-1 basis-[240px] rounded-lg bg-navy p-[22px] text-white">
                        <span className="absolute top-[18px] right-[18px] rounded-sm bg-naranja px-2.5 py-0.5 text-xs font-semibold text-navy">Recomendado</span>
                        <p className="font-display text-xl font-bold">Premium</p>
                        <p className="mt-1 mb-3 text-sm text-texto-claro-navy">Por proyecto · cada 3 meses</p>
                        <p className="mb-1.5 text-sm">✓ Todo lo de Básico</p>
                        <p className="mb-1.5 text-sm">✓ [Funcionalidad premium a definir]</p>
                        <p className="text-sm">✓ [Funcionalidad premium a definir]</p>
                    </div>
                    <div className="min-w-0 flex-1 basis-[240px] rounded-lg bg-hielo p-[22px]">
                        <p className="font-display text-xl font-bold">¿Cómo se calculan?</p>
                        <p className="mt-2 text-sm leading-relaxed">
                            Créditos base del plan, más una parte por el monto del contrato y otra por la cantidad de partidas. Al archivar un proyecto deja de consumir créditos.
                        </p>
                    </div>
                </div>

                {/* Table + Summary */}
                <div className="flex flex-wrap items-start gap-4 md:gap-6">
                    {/* Desktop table */}
                    <div className="hidden min-w-0 flex-[2_1_560px] overflow-x-auto rounded-lg border border-borde bg-white p-2 md:block">
                        <table className="w-full min-w-[640px] border-collapse">
                            <thead>
                                <tr className="bg-hielo">
                                    <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Proyecto importado</th>
                                    <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Monto</th>
                                    <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Partidas</th>
                                    <th className="border-b border-borde px-3 py-2.5 text-left text-xs font-semibold text-gris-tecnico">Plan</th>
                                    <th className="border-b border-borde px-3 py-2.5 text-right text-xs font-semibold text-gris-tecnico">Créditos</th>
                                </tr>
                            </thead>
                            <tbody className="tabular-nums">
                                {projects.map((p) => (
                                    <tr key={p.id} className="border-b border-hielo">
                                        <td className="px-3 py-3">
                                            <span className="text-sm font-semibold">{p.name}</span>
                                            <br />
                                            <span className="text-[13px] text-gris-tecnico">{p.location}</span>
                                        </td>
                                        <td className="px-3 py-3 text-sm">{p.amount}</td>
                                        <td className="px-3 py-3 text-sm">{p.partidas}</td>
                                        <td className="px-3 py-3">
                                            <PlanPicker value={p.plan} onChange={(v) => updatePlan(p.id, v)} />
                                        </td>
                                        <td className="px-3 py-3 text-right text-sm font-semibold">
                                            {p.plan === 'Premium' ? p.premiumCredits : p.basicCredits} créditos
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile cards */}
                    <div className="flex w-full flex-col gap-3 md:hidden">
                        {projects.map((p) => (
                            <div key={p.id} className="rounded-lg border border-borde bg-white p-3.5">
                                <p className="mb-2 text-sm font-semibold">{p.name}</p>
                                <div className="tabular-nums flex flex-col gap-1.5 text-sm">
                                    <div className="flex justify-between"><span className="text-gris-tecnico">Ubicación</span><span>{p.location}</span></div>
                                    <div className="flex justify-between"><span className="text-gris-tecnico">Monto</span><span>{p.amount}</span></div>
                                    <div className="flex justify-between"><span className="text-gris-tecnico">Partidas</span><span>{p.partidas}</span></div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-gris-tecnico">Plan</span>
                                        <PlanPicker value={p.plan} onChange={(v) => updatePlan(p.id, v)} />
                                    </div>
                                    <div className="flex justify-between font-semibold">
                                        <span className="text-gris-tecnico">Créditos</span>
                                        <span>{p.plan === 'Premium' ? p.premiumCredits : p.basicCredits}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Summary card */}
                    <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3 rounded-lg bg-navy p-[22px] text-white">
                        <h2 className="font-display text-lg font-medium">Resumen</h2>
                        <div className="tabular-nums flex justify-between text-sm">
                            <span className="text-texto-claro-navy">Créditos necesarios</span>
                            <b>{totalCredits} créditos</b>
                        </div>
                        <div className="tabular-nums flex justify-between text-sm">
                            <span className="text-texto-claro-navy">Tu saldo</span>
                            <b>{BALANCE}</b>
                        </div>
                        <div className="tabular-nums flex justify-between border-t border-white/15 pt-3 text-sm">
                            <span className="text-texto-claro-navy">Saldo después de activar</span>
                            <b className="text-azul-sobre-oscuro">{remaining} créditos</b>
                        </div>
                        <p className="text-[13px] text-texto-claro-navy">Los proyectos quedan activos por 3 meses desde hoy.</p>
                        {/* TODO(fase-2): activación real */}
                        <a href="#" className="rounded-md bg-naranja py-3.5 text-center font-semibold text-navy no-underline">
                            Activar {projects.length} proyectos
                        </a>
                        <a href="#" className="text-center text-sm font-semibold text-azul-sobre-oscuro">
                            Comprar más créditos
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
