import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { CourseCard } from '@/components/course-card'
import { SectionHeader } from '@/components/home/section-header'
import { getCourseStatsMap, mergeCourseStats } from '@/lib/course-stats'

export async function FeaturedCourses() {
  // Todos los cursos: primero los marcados con etiqueta (Popular, Nuevo…), después los
  // que más alumnos tienen. Antes solo se mostraban los etiquetados y, si ninguno tenía
  // etiqueta, la sección quedaba vacía.
  const { data: coursesRaw } = await supabase
    .from('courses')
    .select('id, slug, title, subtitle, category, level, duration, badge, thumbnail, description, instructor, rating, students, ai_guide_slug')

  const statsMap = await getCourseStatsMap()
  const featured = mergeCourseStats(coursesRaw || [], statsMap)
    .sort((a, b) => Number(!!b.badge) - Number(!!a.badge) || b.students - a.students)
    .slice(0, 3)

  if (featured.length === 0) return null

  return (
    <section className="border-y border-border bg-muted/40 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Cursos"
          title="Para empezar"
          description="Cursos cortos, a tu ritmo y desde cero."
          action={
            <Link
              href="/courses"
              className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
            >
              Ver todos los cursos
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((course) => (
            <CourseCard key={course.id} course={course as any} />
          ))}
        </div>
      </div>
    </section>
  )
}
