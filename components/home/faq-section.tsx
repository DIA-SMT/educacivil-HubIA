'use client'

import { useId, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SectionHeader } from '@/components/home/section-header'

const faqs = [
  {
    q: '¿Tiene algún costo?',
    a: 'No. Los cursos, los certificados y los asistentes son gratuitos. Es una iniciativa de la Dirección de Inteligencia Artificial de la Municipalidad de San Miguel de Tucumán.',
  },
  {
    q: '¿Cómo ingreso?',
    a: 'Con tu cuenta de Ciudadano Digital, la misma que usás para los trámites de la Muni. Si todavía no tenés, la creás en Ciudad Digital y después entrás a Hub IA con esos datos.',
  },
  {
    q: '¿Necesito saber de tecnología?',
    a: 'No. Los cursos arrancan desde cero y explican todo con ejemplos de la vida diaria. Cada curso indica su nivel para que elijas por dónde empezar.',
  },
  {
    q: '¿Se guarda mi avance?',
    a: 'Sí. Tu progreso queda guardado en tu cuenta, así que podés empezar en la compu y seguir desde el celular.',
  },
  {
    q: '¿Qué validez tiene el certificado?',
    a: 'Lo emite la plataforma de la Municipalidad con tu nombre y DNI, y certifica que completaste el curso. Trae un código QR para que cualquiera pueda verificarlo en línea.',
  },
  {
    q: '¿Qué son los Asistentes ciudadanIA?',
    a: 'Son chats con inteligencia artificial que te orientan sobre un tema: tus derechos, estafas digitales, gastos de la casa o cocina. Pueden equivocarse, así que para trámites y reclamos te derivan a Migue o a Ciudad Digital. Nunca compartas claves ni datos bancarios.',
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeader eyebrow="Preguntas frecuentes" title="Lo que más nos consultan" align="center" />

        <div className="divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((faq, idx) => {
            const isOpen = open === idx
            const panelId = `${baseId}-panel-${idx}`
            return (
              <div key={faq.q}>
                <h3>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    onClick={() => setOpen(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="text-base font-semibold text-foreground">{faq.q}</span>
                    <ChevronDown
                      className={cn('h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200', isOpen && 'rotate-180')}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div id={panelId} className="px-5 pb-5 leading-relaxed text-muted-foreground sm:px-6">
                    {faq.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
