import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function CtaSection() {
  return (
    <section className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-2xl bg-primary px-6 py-10 text-primary-foreground sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">
            Arrancá hoy con un curso corto
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-primary-foreground/90">
            Es gratis, a tu ritmo y con certificado de la Municipalidad.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/courses"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#0b3d91] transition-colors hover:bg-white/90"
          >
            Ver los cursos
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/ai-guides"
            className="inline-flex items-center justify-center rounded-xl border border-white/50 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/10"
          >
            Probar un asistente
          </Link>
        </div>
      </div>
    </section>
  )
}
