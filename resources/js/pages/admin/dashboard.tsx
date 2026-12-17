import { Head } from '@inertiajs/react';
import { useTranslation } from '@/hooks/use-translation';

type AdminTeam = {
    id: number;
    name: string;
    slug: string;
    is_personal: boolean;
    members_count: number;
    created_at: string;
};

type Props = {
    stats: { teams: number; users: number };
    teams: AdminTeam[];
};

export default function AdminDashboard({ stats, teams }: Props) {
    const { t, locale } = useTranslation();

    return (
        <>
            <Head title={t('Super admin')} />
            <div className="flex flex-1 flex-col gap-4 p-4">
                <div className="grid gap-4 md:grid-cols-2">
                    <StatCard label={t('Teams')} value={stats.teams} />
                    <StatCard label={t('Users')} value={stats.users} />
                </div>

                <div className="overflow-x-auto rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                    <h2 className="px-4 pt-4 text-sm font-medium">
                        {t('Latest teams')}
                    </h2>
                    <table className="w-full text-left text-sm">
                        <thead className="text-muted-foreground">
                            <tr>
                                <th className="px-4 py-2 font-medium">
                                    {t('Name')}
                                </th>
                                <th className="px-4 py-2 font-medium">
                                    {t('Members')}
                                </th>
                                <th className="px-4 py-2 font-medium">
                                    {t('Type')}
                                </th>
                                <th className="px-4 py-2 font-medium">
                                    {t('Created')}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {teams.map((team) => (
                                <tr key={team.id} className="border-t">
                                    <td className="px-4 py-2">{team.name}</td>
                                    <td className="px-4 py-2">
                                        {team.members_count}
                                    </td>
                                    <td className="px-4 py-2">
                                        {team.is_personal
                                            ? t('Personal')
                                            : t('Shared')}
                                    </td>
                                    <td className="px-4 py-2">
                                        {new Date(
                                            team.created_at,
                                        ).toLocaleDateString(locale)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}

function StatCard({ label, value }: { label: string; value: number }) {
    return (
        <div className="rounded-xl border border-sidebar-border/70 p-4 dark:border-sidebar-border">
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-3xl font-semibold">{value}</p>
        </div>
    );
}

AdminDashboard.layout = () => ({
    breadcrumbs: [{ title: 'Super admin', href: '/admin' }],
});
