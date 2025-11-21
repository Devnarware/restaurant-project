'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [isVisible, setIsVisible] = useState(true)
  const [isZooming, setIsZooming] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsZooming(true)
      setTimeout(() => {
        setIsVisible(false)
        setTimeout(() => onComplete(), 300)
      }, 600)
    }, 2500)

    return () => clearTimeout(timer)
  }, [onComplete])

  if (!isVisible) return null

  return (
    <div
      className={`fixed inset-0 z-50 w-screen h-screen flex items-center justify-center transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      } ${isZooming ? 'animate-zoomOut' : ''}`}
      style={{
        background: '#FFFFFF',
      }}
    >
      <div className="relative flex items-center justify-center">
        <div
          className="absolute inset-0 rounded-full animate-glowExpand"
          style={{
            background: 'radial-gradient(circle, rgba(139, 111, 71, 0.2) 0%, transparent 70%)',
            width: '280px',
            height: '280px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        <div
          className="absolute inset-0 rounded-full animate-glowPulse"
          style={{
            background: 'radial-gradient(circle, rgba(139, 111, 71, 0.3) 0%, transparent 70%)',
            width: '200px',
            height: '200px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        <div className="relative w-64 h-64 flex items-center justify-center animate-floatBounce">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/CoffeeCounter-g8jk8PPKl5eOE2m2xv1qoXdbWzALcl.jpeg"
            alt="CoffeeCounter Logo"
            width={256}
            height={256}
            priority
            className={`object-contain drop-shadow-2xl animate-smoothScale ${isZooming ? 'animate-zoomOutLogo' : ''}`}
          />
        </div>

        <div
          className="absolute inset-0 rounded-full opacity-0 animate-shimmer"
          style={{
            background: 'linear-gradient(45deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
            width: '280px',
            height: '280px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
      </div>
    </div>
  )
}
