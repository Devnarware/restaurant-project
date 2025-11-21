'use client'

import { useState, useRef, useEffect } from 'react'

interface CategoryTabsProps {
  categories: string[]
  onCategoryChange: (category: string) => void
}

export default function CategoryTabs({ categories, onCategoryChange }: CategoryTabsProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [underlineStyle, setUnderlineStyle] = useState<{ left: number; width: number }>({ left: 0, width: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (activeRef.current && containerRef.current) {
      const active = activeRef.current
      const container = containerRef.current
      
      setUnderlineStyle({
        left: active.offsetLeft - container.offsetLeft,
        width: active.offsetWidth,
      })
    }
  }, [activeCategory])

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    onCategoryChange(category)
  }

  return (
    <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md border-b border-amber-100 shadow-sm">
      <div 
        ref={containerRef}
        className="flex gap-2 overflow-x-auto px-4 py-3 relative"
      >
        {categories.map((category) => (
          <button
            key={category}
            ref={activeCategory === category ? activeRef : null}
            onClick={() => handleCategoryChange(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
              activeCategory === category
                ? 'text-white scale-105'
                : 'text-amber-900 bg-white hover:bg-amber-50'
            }`}
            style={{
              backgroundColor: activeCategory === category ? '#8B6F47' : undefined,
            }}
          >
            {category}
          </button>
        ))}
        
        {/* Animated underline */}
        <div
          className="absolute bottom-0 h-1 transition-all duration-300"
          style={{
            backgroundColor: '#10B981',
            left: `${underlineStyle.left + 16}px`,
            width: `${underlineStyle.width - 32}px`,
          }}
        />
      </div>
    </div>
  )
}
