import Link from 'next/link'
import Image from 'next/image'
import { ExternalLink } from 'lucide-react'
import { CIUDAD_DIGITAL_URL, MIGUE_TELEGRAM_URL } from '@/lib/ai-guides/canales'

const plataforma = [
  { href: '/courses', label: 'Cursos' },
  { href: '/ai-guides', label: 'Asistentes ciudadanIA' },
  { href: '/#como-funciona', label: 'Cómo funciona' },
  { href: '/profile', label: 'Mi perfil y certificados' },
]

const municipalidad = [
  { href: CIUDAD_DIGITAL_URL, label: 'Ciudad Digital' },
  { href: MIGUE_TELEGRAM_URL, label: 'Migue, el asistente de la Muni' },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Hub IA, inicio">
              <Image src="/logoMuni-sm.png" alt="" width={36} height={36} className="h-9 w-9" />
              <span className="text-xl font-bold tracking-tight">Hub IA</span>
            </Link>
            <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
              Cursos y asistentes de inteligencia artificial para vecinas y vecinos de San Miguel de Tucumán. Una
              iniciativa de la Dirección de Inteligencia Artificial de la Municipalidad.
            </p>
          </div>

          <nav aria-label="Plataforma">
            <h3 className="text-sm font-semibold">Plataforma</h3>
            <ul className="mt-4 space-y-3">
              {plataforma.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Municipalidad">
            <h3 className="text-sm font-semibold">Trámites y consultas</h3>
            <ul className="mt-4 space-y-3">
              {municipalidad.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="sr-only">(se abre en otra pestaña)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Municipalidad de San Miguel de Tucumán · Dirección de Inteligencia Artificial
          </p>
          <Image
            src="/DireccionIAlogo.png"
            alt="Dirección de Inteligencia Artificial"
            width={526}
            height={220}
            className="h-8 w-auto opacity-90 dark:opacity-80"
          />
        </div>
      </div>
    </footer>
  )
}
