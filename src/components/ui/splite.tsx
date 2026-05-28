'use client'

import { Suspense, lazy, useEffect, useRef } from 'react'
const Spline = lazy(() => import('@splinetool/react-spline'))

interface SplineSceneProps {
  scene: string
  className?: string
  mouseTracking?: boolean
}

export function SplineScene({ scene, className, mouseTracking }: SplineSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const splineRef = useRef<any>(null)

  useEffect(() => {
    if (!mouseTracking || !containerRef.current) return

    const handleSplineMouseMove = (e: CustomEvent) => {
      const { x, y } = e.detail

      // Tentar acessar a instância do Spline e aplicar transformação
      if (splineRef.current?.viewer) {
        try {
          // Normalizar coordenadas
          const normalizedX = (x / 100 - 0.5) * 0.5
          const normalizedY = (y / 100 - 0.5) * 0.5

          // Aplicar rotação suave à câmera (aproximadamente)
          // Isto depende da API do Spline — ajuste conforme necessário
          const event = new MouseEvent('mousemove', {
            clientX: window.innerWidth * (x / 100),
            clientY: window.innerHeight * (y / 100),
          })
          splineRef.current?.viewer?.dispatchEvent(event)
        } catch (e) {
          // Silent fail — Spline API pode não estar disponível
        }
      }
    }

    const parent = containerRef.current?.parentElement
    parent?.addEventListener('spline-mouse-move', handleSplineMouseMove as EventListener)

    return () => {
      parent?.removeEventListener('spline-mouse-move', handleSplineMouseMove as EventListener)
    }
  }, [mouseTracking])

  return (
    <div ref={containerRef} className={className}>
      <Suspense
        fallback={
          <div className="w-full h-full flex items-center justify-center">
            <div className="relative">
              <div className="w-10 h-10 rounded-full border border-primary/30 animate-pulse" />
              <div className="absolute inset-0 w-10 h-10 rounded-full border-t border-primary animate-spin" />
            </div>
          </div>
        }
      >
        <Spline
          scene={scene}
          ref={splineRef}
          onLoad={(spline: any) => {
            splineRef.current = spline
          }}
        />
      </Suspense>
    </div>
  )
}
