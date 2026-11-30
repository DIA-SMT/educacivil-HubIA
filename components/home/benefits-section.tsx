import Link from 'next/link'
import { ArrowRight, GraduationCap, MessagesSquare, ShieldCheck } from 'lucide-react'
import { SectionHeader } from '@/components/home/section-header'

const items = [
  {
    icon: GraduationCap,
    title: 'Cursos con certificado',
    text: 'Videos cortos, materiales para descargar y preguntas para repasar. Cuando terminás, descargás un certificado de la Municipalidad con un código QR para verificarlo.',
    href: '/courses',
    cta: 'Ver los cursos',
  },
  {
    icon: MessagesSquare,
    title: 'Asistentes para el día a día',
    text: 'Chats con inteligencia artificial que te orientan sobre tus derechos, revisan mensajes sospechosos, te explican las boletas o te ayudan a cocinar con lo que hay.',
    href: '/ai-guides',
    cta: 'Conocer los asistentes',
  },
  {
    icon: ShieldCheck,
    title: 'Con tu cuenta de Ciudadano Digital',
    text: 'Entrás con la misma cuenta que usás para los trámites de la Muni. Tu avance queda guardado y podés seguir desde el celular o la compu.',
    href: '/signin',
    cta: 'Ingresar',
  },
]

export function BenefitsSection() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Qué vas a encontrar"
          title="Herramientas simples para aprovechar la IA"
          description="Pensadas para vecinas y vecinos de San Miguel de Tucumán, sin conocimientos previos."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {items.map(({ icon: Icon, title, text, href, cta }) => (
            <article key={title} className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-7">
              <Icon className="h-7 w-7 text-primary" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{text}</p>
              <Link
                href={href}
                className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
              >
                {cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
