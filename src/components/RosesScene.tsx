import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import gsap from 'gsap'
import roseBouquetImg from '../assets/rose-bouquet.png'
import './RosesScene.css'

export interface RosesSceneProps {
  message?: string
  onRestart?: () => void
}

export function RosesScene({
  message = 'Para la más hermosa del mundo',
  onRestart,
}: RosesSceneProps) {
  const containerRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const bouquetRef = useRef<HTMLDivElement>(null)
  const fireBurstRef = useRef<(() => void) | null>(null)

  // Efecto continuo de rosas y pétalos cayendo con canvas-confetti
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const roseConfetti = confetti.create(canvas, {
      resize: true,
      useWorker: false,
    })

    const roseShape = confetti.shapeFromText({ text: '🌹', scalar: 2.2 })
    const petalShape = confetti.shapeFromPath({
      path: 'M12 2C7 5 3 10 5 16C7 21 13 22 17 18C21 14 19 6 12 2Z',
    })

    const palette = ['#e79d9b', '#f2b6b4', '#d44d5c', '#b83344', '#f7d1d0']

    // Lluvia inicial suave
    roseConfetti({
      particleCount: 16,
      spread: 110,
      startVelocity: 12,
      gravity: 0.35,
      ticks: 340,
      scalar: 1.3,
      origin: { x: 0.5, y: -0.05 },
      shapes: [roseShape, petalShape],
      colors: palette,
    })

    const intervalId = window.setInterval(() => {
      const fromLeft = Math.random() > 0.5
      roseConfetti({
        particleCount: 2,
        angle: fromLeft ? 280 : 260,
        spread: 45,
        startVelocity: 6 + Math.random() * 8,
        gravity: 0.28 + Math.random() * 0.14,
        drift: (Math.random() - 0.5) * 0.9,
        ticks: 360,
        scalar: 1.15 + Math.random() * 0.45,
        origin: { x: Math.random(), y: -0.08 },
        shapes: [roseShape, petalShape, petalShape],
        colors: palette,
      })
    }, 420)

    fireBurstRef.current = () => {
      roseConfetti({
        particleCount: 20,
        spread: 78,
        startVelocity: 24,
        gravity: 0.45,
        ticks: 260,
        scalar: 1.35,
        origin: { x: 0.5, y: 0.46 },
        shapes: [roseShape, petalShape],
        colors: palette,
      })
    }

    return () => {
      window.clearInterval(intervalId)
      roseConfetti.reset()
    }
  }, [])

  // Animaciones de entrada y flotación suave del ramo con GSAP
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.from('.roses-bouquet-wrap', {
        y: 32,
        scale: 0.88,
        autoAlpha: 0,
        duration: 0.9,
        ease: 'back.out(1.25)',
      })
        .from(
          '.roses-message',
          {
            y: 18,
            autoAlpha: 0,
            duration: 0.65,
          },
          0.4
        )
        .from(
          '.roses-footer',
          {
            y: 12,
            autoAlpha: 0,
            duration: 0.5,
          },
          0.65
        )

      gsap.to('.roses-bouquet-float', {
        y: -8,
        rotation: 1.1,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        transformOrigin: 'center bottom',
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  const handleBouquetTap = () => {
    fireBurstRef.current?.()
    if (!bouquetRef.current) return
    gsap.fromTo(
      bouquetRef.current,
      { scale: 0.94 },
      {
        scale: 1,
        duration: 0.6,
        ease: 'elastic.out(1, 0.45)',
      }
    )
  }

  return (
    <section
      ref={containerRef}
      className="roses-scene"
      aria-label="Ramo de rosas"
    >
      <canvas
        ref={canvasRef}
        className="roses-confetti-canvas"
        aria-hidden="true"
      />

      <div className="roses-content">
        <div
          ref={bouquetRef}
          className="roses-bouquet-wrap"
          onClick={handleBouquetTap}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleBouquetTap()
            }
          }}
          aria-label="Tocar el ramo de rosas"
        >
          <div className="roses-bouquet-glow" aria-hidden="true" />
          <div className="roses-bouquet-float">
            <img
              src={roseBouquetImg}
              alt="Ramo realista de rosas rojas y rosadas envuelto en papel elegante con moño de satín cobre"
              className="roses-bouquet-img"
              draggable={false}
            />
          </div>
        </div>

        <h1 className="roses-message">{message}</h1>

        {onRestart && (
          <footer className="roses-footer">
            <button
              type="button"
              className="roses-restart-btn"
              onClick={onRestart}
            >
              Volver al inicio
            </button>
          </footer>
        )}
      </div>
    </section>
  )
}
