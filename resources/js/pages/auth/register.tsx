import { Form, Head } from '@inertiajs/react';
import { useRef } from 'react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TeamInvitationAlert from '@/components/team-invitation-alert';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/register';
import type { TeamInvitationContext } from '@/types';

type Props = {
    passwordRules: string;
    teamInvitation?: TeamInvitationContext | null;
};

export default function Register({ passwordRules, teamInvitation }: Props) {
    const firstNameRef = useRef<HTMLInputElement>(null);
    const lastNameRef = useRef<HTMLInputElement>(null);

    return (
        <>
            <Head title="Crear cuenta" />

            <h2 className="mb-2 font-display text-2xl font-bold md:text-[28px]">Crea tu cuenta gratis</h2>
            <p className="mb-7 text-gris-tecnico">Sin suscripción. Pagas con créditos solo al activar un proyecto.</p>

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="flex flex-col gap-4"
                onSubmit={(e) => {
                    // Combine first + last name into the name field
                    const form = e.currentTarget;
                    const nameInput = form.querySelector<HTMLInputElement>('input[name="name"]');
                    if (nameInput && firstNameRef.current && lastNameRef.current) {
                        nameInput.value = `${firstNameRef.current.value} ${lastNameRef.current.value}`.trim();
                    }
                }}
            >
                {({ processing, errors }) => (
                    <>
                        {teamInvitation && (
                            <TeamInvitationAlert
                                invitation={teamInvitation}
                                action="Register"
                            />
                        )}

                        <input type="hidden" name="name" />

                        <div className="flex gap-3">
                            <div className="flex-1">
                                <Label htmlFor="first_name" className="mb-1.5 block text-sm font-medium">Nombre</Label>
                                <Input
                                    id="first_name"
                                    ref={firstNameRef}
                                    type="text"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    className="h-12 rounded-md border-borde px-3.5 text-[15px]"
                                />
                            </div>
                            <div className="flex-1">
                                <Label htmlFor="last_name" className="mb-1.5 block text-sm font-medium">Apellido</Label>
                                <Input
                                    id="last_name"
                                    ref={lastNameRef}
                                    type="text"
                                    required
                                    tabIndex={2}
                                    className="h-12 rounded-md border-borde px-3.5 text-[15px]"
                                />
                            </div>
                        </div>
                        <InputError message={errors.name} />

                        <div className="grid gap-1.5">
                            <Label htmlFor="email" className="text-sm font-medium">Correo electrónico</Label>
                            <Input
                                id="email"
                                type="email"
                                required
                                tabIndex={3}
                                autoComplete="email"
                                name="email"
                                placeholder="nombre@empresa.com"
                                className="h-12 rounded-md border-borde px-3.5 text-[15px]"
                            />
                            <InputError message={errors.email} />
                        </div>

                        <div className="grid gap-1.5">
                            <Label htmlFor="password" className="text-sm font-medium">Contraseña</Label>
                            <PasswordInput
                                id="password"
                                required
                                tabIndex={4}
                                autoComplete="new-password"
                                name="password"
                                placeholder="Mínimo 8 caracteres"
                                passwordrules={passwordRules}
                                className="h-12 rounded-md border-borde px-3.5 text-[15px]"
                            />
                            <InputError message={errors.password} />
                        </div>

                        {/* Hidden password_confirmation - same as password for simplicity */}
                        <input type="hidden" name="password_confirmation" />

                        <div className="grid gap-1.5">
                            <Label htmlFor="organization" className="text-sm font-medium">
                                Organización <span className="font-normal text-gris-tecnico">(opcional)</span>
                            </Label>
                            <Input
                                id="organization"
                                tabIndex={5}
                                placeholder="Empresa o institución que representas"
                                className="h-12 rounded-md border-borde px-3.5 text-[15px]"
                            />
                            {/* TODO(fase-2): guardar organización en el backend */}
                        </div>

                        <label className="flex items-start gap-2 text-sm leading-relaxed text-gris-tecnico">
                            <Checkbox className="mt-0.5" tabIndex={6} />
                            <span>
                                Acepto los <a href="#" className="text-enlace hover:text-enlace-hover">términos</a> y la <a href="#" className="text-enlace hover:text-enlace-hover">política de privacidad</a>
                            </span>
                        </label>

                        <Button
                            type="submit"
                            className="mt-1 w-full rounded-md bg-navy py-3.5 text-[15px] font-semibold text-white hover:bg-navy/90"
                            tabIndex={7}
                            data-test="register-user-button"
                        >
                            {processing && <Spinner />}
                            Crear cuenta
                        </Button>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Crear cuenta',
    description: 'Sin suscripción. Pagas con créditos solo al activar un proyecto.',
};
