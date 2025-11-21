'use client'

import { useState } from 'react'
import Image from 'next/image'

interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: string
  available: boolean
  image?: string
}

interface MenuItemCardProps {
  item: MenuItem
  onAddToCart: (item: MenuItem, quantity: number) => void
}

export default function MenuItemCard({ item, onAddToCart }: MenuItemCardProps) {
  const [quantity, setQuantity] = useState(0)
  const [showQuantitySelector, setShowQuantitySelector] = useState(false)

  const handleAddClick = () => {
    if (!item.available) return
    setShowQuantitySelector(true)
  }

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(item, quantity)
      playTickSound()
      setQuantity(0)
      setShowQuantitySelector(false)
    }
  }

  const playTickSound = () => {
    try {
      const audio = new Audio('/sounds/tick.mp3')
      audio.volume = 0.3
      audio.play().catch(() => {})
    } catch (e) {
      // Silently fail if audio not available
    }
  }

  return (
    <div
      className={`rounded-2xl overflow-hidden transition-all duration-300 ${
        item.available
          ? 'bg-white shadow-md hover:shadow-xl hover:scale-105'
          : 'bg-gray-100 opacity-60'
      }`}
      style={{
        animation: 'slideUp 0.5s ease-out forwards',
      }}
    >
      {/* Image */}
      {item.image && (
        <div className="relative w-full h-40 bg-gray-200 overflow-hidden">
          <Image
            src={item.image || "/placeholder.svg"}
            alt={item.name}
            fill
            className={`object-cover transition-transform duration-300 hover:scale-110 ${
              !item.available ? 'grayscale' : ''
            }`}
          />
          {!item.available && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
              <span className="text-white font-semibold text-sm">Unavailable</span>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1" style={{ color: '#3E2723' }}>
          {item.name}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between">
          <span
            className="text-xl font-bold"
            style={{ color: '#8B6F47' }}
          >
            ₹{item.price.toFixed(2)}
          </span>

          {!showQuantitySelector ? (
            <button
              onClick={handleAddClick}
              disabled={!item.available}
              className={`px-4 py-2 rounded-full font-medium text-sm transition-all duration-200 ${
                item.available
                  ? 'text-white hover:shadow-lg'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
              style={{
                backgroundColor: item.available ? '#10B981' : undefined,
              }}
            >
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(0, quantity - 1))}
                className="w-8 h-8 rounded-full flex items-center justify-center font-semibold transition-all hover:scale-110"
                style={{ backgroundColor: '#D7CCC8', color: '#3E2723' }}
              >
                −
              </button>
              <span className="w-8 text-center font-semibold">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full flex items-center justify-center font-semibold text-white transition-all hover:scale-110"
                style={{ backgroundColor: '#8B6F47' }}
              >
                +
              </button>
              <button
                onClick={handleAddToCart}
                className="ml-2 px-3 py-2 rounded-full text-sm font-medium text-white transition-all hover:shadow-lg"
                style={{ backgroundColor: '#10B981' }}
              >
                Add
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
