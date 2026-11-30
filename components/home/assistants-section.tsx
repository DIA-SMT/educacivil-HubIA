import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { getGuideMeta } from '@/lib/ai-guides/meta'
import { SectionHeader } from '@/components/home/section-header'
import { cn } from '@/lib/utils'

export async function AssistantsSection() {
  const { data: guides } = await supabase
    .from('ai_guides')
    .select('id, slug, title, objective, category')
    .order('created_at', { ascending: true })

  if (!guides?.length) return null

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Asistentes"
          title="Una mano para cosas de todos los días"
          description="Cada asistente sabe de un tema y te responde en criollo. Para trámites y reclamos, te derivan a los canales oficiales de la Muni."
          action={
            <Link
              href="/ai-guides"
              className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
            >
              Ver todos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <ul className="grid gap-4 sm:grid-cols-2">
          {guides.map((guide) => {
            const meta = getGuideMeta(guide)
            const Icon = meta.icon
            return (
              <li key={guide.id}>
                <Link
                  href={`/ai-guides/${guide.slug}`}
                  className="group flex h-full gap-4 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-6"
                >
                  <span
                    className={cn(
                      'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                      meta.accent.soft,
                      meta.accent.border,
                      meta.accent.text,
                    )}
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="font-semibold group-hover:text-primary">{guide.title}</span>
                      <span className="shrink-0 text-xs text-muted-foreground">{guide.category}</span>
                    </span>
                    {meta.starters[0] && (
                      <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                        Por ejemplo: “{meta.starters[0]}”
                      </span>
                    )}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
