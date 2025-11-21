'use client'

import { useState, useEffect } from 'react'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
}

interface CartDrawerProps {
  items: CartItem[]
  onQuantityChange: (itemId: number, quantity: number) => void
  onSubmitOrder: (items: CartItem[]) => void
}

export default function CartDrawer({ items, onQuantityChange, onSubmitOrder }: CartDrawerProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)

  const handleSubmitOrder = () => {
    if (items.length === 0) return
    onSubmitOrder(items)
    playBellSound()
    setShowSuccess(true)
    setTimeout(() => {
      setShowSuccess(false)
      setIsOpen(false)
    }, 2000)
  }

  const playBellSound = () => {
    try {
      const audio = new Audio('/sounds/bell.mp3')
      audio.volume = 0.5
      audio.play().catch(() => {})
    } catch (e) {
      // Silently fail if audio not available
    }
  }

  return (
    <>
      {/* Cart Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-xl flex items-center justify-center text-white font-bold text-2xl z-40 transition-all duration-200 hover:scale-110 active:scale-95"
        style={{ backgroundColor: '#8B6F47' }}
        aria-label={`Cart with ${itemCount} items`}
      >
        <span>🛒</span>
        {itemCount > 0 && (
          <span
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white animate-pulse"
            style={{ backgroundColor: '#10B981' }}
          >
            {itemCount}
          </span>
        )}
      </button>

      {/* Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ maxHeight: '80vh' }}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-amber-100">
            <h2 className="text-xl font-bold" style={{ color: '#3E2723' }}>
              Your Order
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl text-gray-400 hover:text-gray-600 transition-colors"
              aria-label="Close cart"
            >
              ×
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {items.length === 0 ? (
              <p className="text-center text-gray-400 py-8">Cart is empty</p>
            ) : (
              items.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-amber-50 p-3 rounded-lg hover:bg-amber-100 transition-colors">
                  <div className="flex-1">
                    <p className="font-medium" style={{ color: '#3E2723' }}>
                      {item.name}
                    </p>
                    <p className="text-sm text-gray-600">₹{item.price} each</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onQuantityChange(item.id, Math.max(0, item.quantity - 1))}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold transition-all hover:scale-110"
                      style={{ backgroundColor: '#D7CCC8', color: '#3E2723' }}
                      aria-label={`Decrease ${item.name}`}
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => onQuantityChange(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-semibold text-white transition-all hover:scale-110"
                      style={{ backgroundColor: '#8B6F47' }}
                      aria-label={`Increase ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Total & Checkout */}
          {items.length > 0 && (
            <div className="border-t border-amber-100 p-6 space-y-3">
              <div className="flex items-center justify-between text-lg font-bold">
                <span style={{ color: '#3E2723' }}>Total:</span>
                <span style={{ color: '#8B6F47' }}>₹{total}</span>
              </div>
              <button
                onClick={handleSubmitOrder}
                className="w-full py-3 rounded-full font-semibold text-white transition-all duration-200 hover:shadow-lg active:scale-95"
                style={{ backgroundColor: '#10B981' }}
              >
                Place Order
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Success Animation */}
      {showSuccess && (
        <div
          className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          style={{ animation: 'fadeInScale 0.6s ease-out' }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center text-5xl"
            style={{ backgroundColor: '#10B981', boxShadow: '0 0 40px rgba(16, 185, 129, 0.6)' }}
          >
            ✓
          </div>
        </div>
      )}
    </>
  )
}
