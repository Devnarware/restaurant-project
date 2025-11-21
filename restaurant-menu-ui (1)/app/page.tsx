'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    router.push('/menu/1')
  }, [router])

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F5F5F0 0%, #D7CCC8 100%)' }}>
      <div className="text-center">
        <div className="text-4xl mb-4">☕</div>
        <p className="text-amber-900 font-medium">Loading menu...</p>
      </div>
    </div>
  )
}
