import { SectionHeader } from '@/components/home/section-header'

const steps = [
  {
    title: 'Entrás con Ciudadano Digital',
    text: 'Usás la misma cuenta de los trámites de la Municipalidad. Si todavía no tenés, la creás gratis en Ciudad Digital.',
  },
  {
    title: 'Hacés el curso a tu ritmo',
    text: 'Mirás los videos cuando puedas, descargás los materiales y respondés las preguntas de cada clase. Tu avance queda guardado.',
  },
  {
    title: 'Descargás tu certificado',
    text: 'Al terminar, el certificado sale con tu nombre y un código QR para que cualquiera pueda verificar que es válido.',
  },
]

export function MethodologySection() {
  return (
    <section id="como-funciona" className="border-y border-border bg-muted/40 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader eyebrow="Cómo funciona" title="Tres pasos y listo" />

        <ol className="grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="relative md:pr-6">
              <span
                className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary text-base font-bold text-primary"
                aria-hidden="true"
              >
                {i + 1}
              </span>
              {i < steps.length - 1 && (
                <span className="absolute left-12 right-0 top-5 hidden h-px bg-border md:block" aria-hidden="true" />
              )}
              <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
