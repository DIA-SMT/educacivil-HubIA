'use client'

import { useEffect, useRef, useState } from 'react'
import type { Application } from '@splinetool/runtime'
import { SplineScene } from '@/components/ui/spline-scene'
import { Spotlight } from '@/components/ui/spotlight'

type Rotation = { x: number; y: number; z: number }

/**
 * Fondo de la portada: el robot 3D (Spline) que sigue al mouse, el haz de luz y un velo
 * para que el texto de encima se lea bien. Se desmonta al scrollear para liberar la GPU.
 */
export function HeroRobot() {
  const [showSpline, setShowSpline] = useState(true)

  const objectsRef = useRef<{
    head: any
    head2: any
    neck: any
    baseRotations: { head: Rotation | null; head2: Rotation | null; neck: Rotation | null }
  }>({
    head: null,
    head2: null,
    neck: null,
    baseRotations: { head: null, head2: null, neck: null },
  })

  const mouse = useRef({ x: 0, y: 0 })

  // Desmonta el canvas WebGL cuando el hero sale de la vista para liberar GPU
  useEffect(() => {
    const onScroll = () => setShowSpline(window.scrollY < window.innerHeight * 0.9)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleSplineLoad(spline: Application) {
    const head = spline.findObjectByName('HEAD')
    const head2 = spline.findObjectByName('HEAD 2')
    const neck = spline.findObjectByName('NECK')

    objectsRef.current.head = head
    objectsRef.current.head2 = head2
    objectsRef.current.neck = neck

    if (head) objectsRef.current.baseRotations.head = { x: head.rotation.x, y: head.rotation.y, z: head.rotation.z }
    if (head2) objectsRef.current.baseRotations.head2 = { x: head2.rotation.x, y: head2.rotation.y, z: head2.rotation.z }
    if (neck) objectsRef.current.baseRotations.neck = { x: neck.rotation.x, y: neck.rotation.y, z: neck.rotation.z }

    // Evitar el scroll automático que Spline provoca al cargar (roba el foco)
    setTimeout(() => {
      window.scrollTo(0, 0)
      if (document.activeElement?.tagName === 'CANVAS') {
        ;(document.activeElement as HTMLElement).blur()
      }
    }, 10)
  }

  useEffect(() => {
    // Restaurar el scroll a top inmediatamente al montar
    window.scrollTo(0, 0)

    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1
      const y = (e.clientY / window.innerHeight) * 2 - 1
      mouse.current = { x, y }
    }
    window.addEventListener('mousemove', handleMouseMove)

    let animationFrameId = 0
    const lerp = (start: number, end: number, t: number) => start * (1 - t) + end * t

    const animate = () => {
      const { head, head2, neck, baseRotations } = objectsRef.current

      // Multiplicador alto para que reaccione bastante con mínimo movimiento
      let targetRotationY = mouse.current.x * 2.5
      let targetRotationX = mouse.current.y * 2.5

      // Limitar el ángulo máximo para que no gire completamente hacia atrás
      const maxAngle = 1.2
      targetRotationY = Math.max(-maxAngle, Math.min(maxAngle, targetRotationY))
      targetRotationX = Math.max(-maxAngle, Math.min(maxAngle, targetRotationX))

      const lerpSpeed = 0.6

      if (head && baseRotations.head) {
        head.rotation.y = lerp(head.rotation.y, baseRotations.head.y + targetRotationY, lerpSpeed)
        head.rotation.x = lerp(head.rotation.x, baseRotations.head.x + targetRotationX, lerpSpeed)
      }
      if (head2 && baseRotations.head2) {
        head2.rotation.y = lerp(head2.rotation.y, baseRotations.head2.y + targetRotationY, lerpSpeed)
        head2.rotation.x = lerp(head2.rotation.x, baseRotations.head2.x + targetRotationX, lerpSpeed)
      }
      if (neck && baseRotations.neck) {
        neck.rotation.y = lerp(neck.rotation.y, baseRotations.neck.y + targetRotationY * 0.5, lerpSpeed)
        neck.rotation.x = lerp(neck.rotation.x, baseRotations.neck.x + targetRotationX * 0.5, lerpSpeed)
      }

      animationFrameId = requestAnimationFrame(animate)
    }
    animate()

    // Pausa/reanuda el loop de animación según si el hero es visible
    const handleScroll = () => {
      const heroVisible = window.scrollY < window.innerHeight
      if (!heroVisible && animationFrameId !== 0) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = 0
      } else if (heroVisible && animationFrameId === 0) {
        animate()
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <>
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="oklch(0.72 0.2 210)" />
      <div className="absolute inset-0 z-0" aria-hidden="true">
        {showSpline && (
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="h-full w-full"
            onLoad={handleSplineLoad}
          />
        )}
        <div className="hero-scrim pointer-events-none absolute inset-0" />
        {/* En el celular el texto ocupa todo el ancho, encima de la cara del robot: un poco más de velo. */}
        <div className="pointer-events-none absolute inset-0 bg-background/40 sm:hidden" />
      </div>
    </>
  )
}
