import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { createServiceClient } from '@/utils/supabase/service'
import { adminUpdateUserProfile, setUserAdminRole } from '@/app/admin/actions'
import { AlertTriangle, CheckCircle2, Shield, ShieldOff } from 'lucide-react'

export const revalidate = 0

interface Props {
    params: Promise<{ id: string }>
    searchParams: Promise<{ error?: string; saved?: string }>
}

const errorMessages: Record<string, string> = {
    invalid: 'Datos inválidos: nombre y apellido deben tener al menos 2 letras, y el DNI entre 7 y 9 dígitos sin puntos.',
    dni_taken: 'Ese DNI ya está registrado en otra cuenta.',
    save_error: 'No pudimos guardar los cambios.',
    rol_propio: 'No podés sacarte el acceso de administrador a vos mismo. Pedíselo a otro admin.',
    ultimo_admin: 'Es el único administrador: antes de quitarle el acceso, dáselo a otra persona.',
}

const savedMessages: Record<string, string> = {
    '1': 'Datos actualizados.',
    admin_dado: 'Listo: ahora tiene acceso al panel de administración.',
    admin_quitado: 'Listo: ya no tiene acceso al panel de administración.',
}

export default async function AdminEditUserPage({ params, searchParams }: Props) {
    const { id } = await params
    const { error, saved } = await searchParams

    const supabase = await createClient()
    const { data: user } = await supabase
        .from('profiles')
        .select('id, email, full_name, first_name, last_name, dni, profile_locked_at, role')
        .eq('id', id)
        .single()

    if (!user) notFound()

    const { data: { user: me } } = await supabase.auth.getUser()
    const isSelf = me?.id === user.id
    const isAdminUser = user.role === 'admin'
    // El perfil guarda el mail real que manda Ciudad Digital; el de la cuenta de acceso
    // es el interno (cidituc-<id>@…). Para saber cómo entra, se mira la cuenta de acceso.
    const { data: cuenta } = await createServiceClient().auth.admin.getUserById(user.id)
    const esCuentaCidituc = (cuenta?.user?.email ?? '').startsWith('cidituc-')

    const updateWithId = adminUpdateUserProfile.bind(null, id)
    const toggleAdmin = setUserAdminRole.bind(null, id, !isAdminUser)

    return (
        <div className="space-y-6 max-w-2xl">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">Editar usuario</h1>
                    <p className="text-muted-foreground mt-2 text-sm">{user.email}</p>
                </div>
                <Link
                    href="/admin/users"
                    className="px-4 py-2 rounded-xl border border-border text-sm hover:bg-muted/40"
                >
                    Volver
                </Link>
            </div>

            {saved && (
                <div className="flex items-start gap-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl p-4">
                    <CheckCircle2 className="w-5 h-5 mt-0.5" />
                    <div className="text-sm">{savedMessages[saved] ?? savedMessages['1']}</div>
                </div>
            )}

            {error && errorMessages[error] && (
                <div className="flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl p-4">
                    <AlertTriangle className="w-5 h-5 mt-0.5" />
                    <div className="text-sm">{errorMessages[error]}</div>
                </div>
            )}

            <form action={updateWithId} className="bg-card border border-border/50 rounded-2xl p-6 space-y-5">
                <div className="space-y-2">
                    <label htmlFor="first_name" className="text-sm font-medium">Nombre/s</label>
                    <input
                        id="first_name"
                        name="first_name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        defaultValue={user.first_name || ''}
                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:border-primary/60"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="last_name" className="text-sm font-medium">Apellido/s</label>
                    <input
                        id="last_name"
                        name="last_name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        defaultValue={user.last_name || ''}
                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:border-primary/60"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="dni" className="text-sm font-medium">DNI</label>
                    <input
                        id="dni"
                        name="dni"
                        type="text"
                        required
                        inputMode="numeric"
                        pattern="\d{7,9}"
                        defaultValue={user.dni || ''}
                        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border text-sm focus:outline-none focus:border-primary/60"
                    />
                </div>

                {user.profile_locked_at && (
                    <label className="flex items-start gap-3 pt-2 cursor-pointer">
                        <input
                            type="checkbox"
                            name="unlock"
                            className="mt-1 w-4 h-4 rounded border-border bg-muted/50 text-primary"
                        />
                        <span className="text-sm text-muted-foreground">
                            Desbloquear el perfil del usuario después de guardar (le permite volver a editarlo
                            desde su cuenta).
                        </span>
                    </label>
                )}

                <button
                    type="submit"
                    className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90"
                >
                    Guardar cambios
                </button>
            </form>

            {/* Acceso al panel de administración */}
            <section className="bg-card border border-border/50 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                    {isAdminUser ? (
                        <Shield className="w-5 h-5 mt-0.5 text-red-400" aria-hidden="true" />
                    ) : (
                        <ShieldOff className="w-5 h-5 mt-0.5 text-muted-foreground" aria-hidden="true" />
                    )}
                    <div>
                        <h2 className="font-semibold">Acceso de administrador</h2>
                        <p className="text-sm text-muted-foreground mt-1">
                            {isAdminUser
                                ? 'Esta cuenta puede entrar al panel de administración.'
                                : 'Esta cuenta no tiene acceso al panel de administración.'}{' '}
                            {esCuentaCidituc
                                ? 'Entra con su Ciudadano Digital y ve el panel en su menú de usuario.'
                                : 'Entra con mail y contraseña por /login.'}
                        </p>
                    </div>
                </div>

                {isAdminUser && isSelf ? (
                    <p className="text-xs text-muted-foreground">
                        Es tu propia cuenta: para quitarte el acceso, pedíselo a otro administrador.
                    </p>
                ) : (
                    <form action={toggleAdmin}>
                        <button
                            type="submit"
                            className={
                                isAdminUser
                                    ? 'w-full py-3 rounded-xl border border-red-500/40 text-red-300 font-semibold text-sm hover:bg-red-500/10'
                                    : 'w-full py-3 rounded-xl border border-border font-semibold text-sm hover:bg-muted/40'
                            }
                        >
                            {isAdminUser ? 'Quitar acceso de administrador' : 'Dar acceso de administrador'}
                        </button>
                    </form>
                )}
            </section>
        </div>
    )
}
