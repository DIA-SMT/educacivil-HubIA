import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { HeroRobot } from '@/components/home/hero-robot'

async function getCounts() {
  const [cursos, asistentes] = await Promise.all([
    supabase.from('courses').select('id', { count: 'exact', head: true }),
    supabase.from('ai_guides').select('id', { count: 'exact', head: true }),
  ])
  return { cursos: cursos.count ?? null, asistentes: asistentes.count ?? null }
}

export async function HeroSection() {
  const { cursos, asistentes } = await getCounts()

  const stats = [
    cursos !== null && { value: String(cursos), label: 'Cursos' },
    asistentes !== null && { value: String(asistentes), label: 'Asistentes' },
    { value: 'Gratis', label: 'Con certificado' },
  ].filter(Boolean) as { value: string; label: string }[]

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      {/* Robot 3D de fondo, haz de luz y velo para que el texto se lea */}
      <HeroRobot />

      <div className="pointer-events-none relative z-10 mx-auto flex max-w-7xl flex-col items-center gap-7 px-4 pb-16 pt-28 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-medium text-muted-foreground">
          <span className="mr-2 inline-block h-2 w-2 rounded-full bg-[var(--sun)] align-middle" aria-hidden="true" />
          Una iniciativa de la Dirección de Inteligencia Artificial
        </p>

        <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-7xl">
          Aprendé a usar la <span className="marca-sol">inteligencia artificial</span> a tu ritmo
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl">
          Cursos cortos y gratuitos con certificado de la Municipalidad, y asistentes que te dan una mano con tus
          derechos, las boletas de la casa o ese mensaje que te dio mala espina.
        </p>

        <div className="pointer-events-auto flex flex-col gap-3 sm:flex-row">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Ver los cursos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/ai-guides"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-input bg-card px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Probar un asistente
          </Link>
        </div>

        <dl className="mt-4 grid w-full max-w-xl grid-cols-3 gap-6 border-t border-border pt-7">
          {stats.map((stat) => (
            // dt va primero en el HTML (como pide <dl>) y flex-col-reverse lo muestra abajo del número.
            <div key={stat.label} className="flex flex-col-reverse items-center gap-1">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-2xl font-bold tabular-nums sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <p className="text-sm text-muted-foreground">
          Entrás con tu cuenta de <span className="font-semibold text-foreground">Ciudadano Digital</span>, la misma de los
          trámites de la Muni.
        </p>
      </div>

      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 animate-bounce opacity-50" aria-hidden="true">
        <ChevronDown className="h-5 w-5 text-muted-foreground" />
      </div>
    </section>
  )
}
