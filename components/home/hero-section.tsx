import Link from 'next/link'
import { ArrowRight, Award, PiggyBank } from 'lucide-react'
import { supabase } from '@/lib/supabase'

async function getCounts() {
  const [cursos, asistentes, primerCurso] = await Promise.all([
    supabase.from('courses').select('id', { count: 'exact', head: true }),
    supabase.from('ai_guides').select('id', { count: 'exact', head: true }),
    supabase.from('courses').select('title').order('students', { ascending: false }).limit(1).maybeSingle(),
  ])
  return {
    cursos: cursos.count ?? null,
    asistentes: asistentes.count ?? null,
    cursoEjemplo: primerCurso.data?.title ?? 'ABC de Inteligencia Artificial',
  }
}

export async function HeroSection() {
  const { cursos, asistentes, cursoEjemplo } = await getCounts()

  return (
    <section className="border-b border-border pt-28 pb-16 sm:pt-32 sm:pb-24">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--sun)]" aria-hidden="true" />
            Una iniciativa de la Dirección de Inteligencia Artificial
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl xl:text-6xl">
            Aprendé a usar la <span className="marca-sol">inteligencia artificial</span> a tu ritmo
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Cursos cortos y gratuitos con certificado de la Municipalidad, y asistentes que te dan una mano con tus
            derechos, las boletas de la casa o ese mensaje que te dio mala espina.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6 border-t border-border pt-6">
            {cursos !== null && (
              <div>
                <dt className="text-sm text-muted-foreground">Cursos</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums">{cursos}</dd>
              </div>
            )}
            {asistentes !== null && (
              <div>
                <dt className="text-sm text-muted-foreground">Asistentes</dt>
                <dd className="mt-1 text-2xl font-bold tabular-nums">{asistentes}</dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-muted-foreground">Costo</dt>
              <dd className="mt-1 text-2xl font-bold">Gratis</dd>
            </div>
          </dl>
          <p className="mt-5 text-sm text-muted-foreground">
            Entrás con tu cuenta de <span className="font-semibold text-foreground">Ciudadano Digital</span>, la misma de
            los trámites de la Muni.
          </p>
        </div>

        <HeroPreview cursoEjemplo={cursoEjemplo} />
      </div>
    </section>
  )
}

/** Vista del producto (decorativa): un asistente respondiendo y un curso en marcha. */
function HeroPreview({ cursoEjemplo }: { cursoEjemplo: string }) {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none" aria-hidden="true">
      <div className="rounded-2xl border border-border bg-card shadow-card">
        <div className="flex items-center gap-3 border-b border-border px-5 py-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
            <PiggyBank className="h-[18px] w-[18px]" />
          </div>
          <div>
            <p className="text-sm font-semibold">Cuida tu bolsillo</p>
            <p className="text-xs text-muted-foreground">Asistente ciudadanIA</p>
          </div>
        </div>
        <div className="space-y-4 px-5 py-5 text-[15px] leading-relaxed">
          <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-tr-md bg-primary px-4 py-2.5 text-primary-foreground">
            La boleta de luz me vino el doble que el mes pasado
          </div>
          <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-border bg-background px-4 py-3">
            Pasa mucho en verano: el aire acondicionado dispara el consumo. Fijate en la boleta los{' '}
            <span className="font-semibold">kWh de este mes y del anterior</span> y lo vemos juntos.
          </div>
        </div>
      </div>

      <div className="relative -mt-6 ml-6 mr-10 rounded-2xl border border-border bg-card p-5 shadow-card sm:ml-12">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">Curso en marcha</p>
        <p className="mt-1 font-semibold">{cursoEjemplo}</p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-3/4 rounded-full bg-primary" />
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
          <Award className="h-4 w-4 text-primary" />
          Al terminar, certificado con código QR
        </p>
      </div>
    </div>
  )
}
