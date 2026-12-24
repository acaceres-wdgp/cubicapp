import { Form, Head, Link } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TeamInvitationAlert from '@/components/team-invitation-alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { request } from '@/routes/password';
import PasskeyVerify from '@/components/passkey-verify';
import type { TeamInvitationContext } from '@/types';

type Props = {
    status?: string;
    canResetPassword: boolean;
    teamInvitation?: TeamInvitationContext | null;
};

export default function Login({
    status,
    canResetPassword,
    teamInvitation,
}: Props) {
    return (
        <>
            <Head title="Iniciar sesión" />

            {teamInvitation && (
                <TeamInvitationAlert
                    invitation={teamInvitation}
                    action="Log in"
                />
            )}

            <h2 className="mb-2 font-display text-[28px] font-bold">
                Bienvenido de vuelta
            </h2>
            <p className="mb-7 text-gris">Entra a tu panel de control.</p>

            {/* No está en el diseño: se conserva porque las passkeys de Fortify están activas. */}
            <PasskeyVerify
                label="Entrar con passkey"
                loadingLabel="Autenticando..."
                separator="o continúa con tu correo"
            />

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="flex flex-col gap-[18px]"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-1.5">
                            <Label
                                htmlFor="email"
                                className="text-sm font-medium"
                            >
                                Correo electrónico
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                name="email"
                                required
                                autoFocus
                                tabIndex={1}
                                autoComplete="email"
                                placeholder="nombre@empresa.com"
                                className="h-12 rounded-md border-borde px-3.5 text-[15px]"
                            />
                            <InputError message={errors.email} />
                        </div>

                        <div className="grid gap-1.5">
                            <div className="flex items-center justify-between">
                                <Label
                                    htmlFor="password"
                                    className="text-sm font-medium"
                                >
                                    Contraseña
                                </Label>
                                {canResetPassword && (
                                    <Link
                                        href={request()}
                                        className="text-sm text-enlace hover:text-enlace-hover"
                                        tabIndex={5}
                                    >
                                        ¿La olvidaste?
                                    </Link>
                                )}
                            </div>
                            <PasswordInput
                                id="password"
                                name="password"
                                required
                                tabIndex={2}
                                autoComplete="current-password"
                                placeholder="••••••••"
                                className="h-12 rounded-md border-borde px-3.5 text-[15px]"
                            />
                            <InputError message={errors.password} />
                        </div>

                        <div className="flex items-center space-x-2">
                            <Checkbox
                                id="remember"
                                name="remember"
                                tabIndex={3}
                            />
                            <Label
                                htmlFor="remember"
                                className="text-sm text-gris"
                            >
                                Mantener la sesión iniciada
                            </Label>
                        </div>

                        <Button
                            type="submit"
                            className="mt-2 w-full rounded-md bg-navy py-3.5 text-[15px] font-semibold text-white hover:bg-navy/90"
                            tabIndex={4}
                            disabled={processing}
                            data-test="login-button"
                        >
                            {processing && <Spinner />}
                            Entrar
                        </Button>

                        {/* TODO(fase-2): enlace real al admin demo */}
                        <Link
                            href="/admin"
                            className="text-center text-sm text-enlace hover:text-enlace-hover"
                            tabIndex={6}
                        >
                            Entrar como administrador de la plataforma (demo)
                        </Link>
                    </>
                )}
            </Form>

            {status && (
                <div className="mt-4 text-center text-sm font-medium text-exito">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Iniciar sesión',
    description: 'Entra a tu panel de control',
};
