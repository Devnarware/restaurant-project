'use client'

import { useState, useEffect, useCallback } from 'react'
import SplashScreen from '@/components/splash-screen'
import CategoryTabs from '@/components/category-tabs'
import MenuItemCard from '@/components/menu-item-card'
import CartDrawer from '@/components/cart-drawer'
import { fetchMenuItems, submitOrder, OrderItem } from '@/utils/order-service'

interface MenuItem {
  id: number
  name: string
  description: string
  price: number
  category: string
  available: boolean
  image?: string
}

export default function MenuPage({ params }: { params: { tableId: string } }) {
  const [showSplash, setShowSplash] = useState(true)
  const [menuReady, setMenuReady] = useState(false)
  const [menuItems, setMenuItems] = useState<MenuItem[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [cartItems, setCartItems] = useState<OrderItem[]>([])

  useEffect(() => {
    const loadMenu = async () => {
      try {
        const items = await fetchMenuItems()
        setMenuItems(items)
        setSelectedCategory(items.length > 0 ? 'All' : '')
      } catch (error) {
        console.error('Failed to load menu:', error)
      } finally {
        setLoading(false)
      }
    }

    loadMenu()
  }, [])

  const categories = menuItems.length > 0
    ? ['All', ...new Set(menuItems.map(item => item.category))]
    : []

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory)

  const handleAddToCart = useCallback((item: MenuItem, quantity: number) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(ci => ci.id === item.id)
      
      if (existingItem) {
        return prevItems.map(ci =>
          ci.id === item.id
            ? { ...ci, quantity: ci.quantity + quantity }
            : ci
        )
      } else {
        return [
          ...prevItems,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            quantity,
          },
        ]
      }
    })
  }, [])

  const handleQuantityChange = useCallback((itemId: number, quantity: number) => {
    setCartItems(prevItems =>
      quantity === 0
        ? prevItems.filter(item => item.id !== itemId)
        : prevItems.map(item =>
            item.id === itemId ? { ...item, quantity } : item
          )
    )
  }, [])

  const handleSubmitOrder = useCallback(async (items: OrderItem[]) => {
    try {
      const result = await submitOrder({
        tableId: params.tableId,
        items,
      })
      console.log('Order submitted:', result)
      setCartItems([])
    } catch (error) {
      console.error('Failed to submit order:', error)
    }
  }, [params.tableId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #F5F5F0 0%, #D7CCC8 100%)' }}>
        <div className="text-center">
          <div className="text-4xl mb-4">☕</div>
          <p className="text-amber-900 font-medium">Loading menu...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <SplashScreen onComplete={() => {
        setShowSplash(false)
        setMenuReady(true)
      }} />

      {!showSplash && (
        <div className={`min-h-screen bg-white pb-20 ${menuReady ? 'animate-zoomIn' : ''}`}>
          {/* Header */}
          <header className="sticky top-0 z-20 bg-white border-b border-amber-100 shadow-sm">
            <div className="px-4 py-6 max-w-4xl mx-auto">
              <h1 className="text-3xl font-bold" style={{ color: '#3E2723' }}>
                Menu
              </h1>
              <p className="text-sm mt-1" style={{ color: '#8B6F47' }}>
                Table #{params.tableId}
              </p>
            </div>
          </header>

          {/* Category Tabs */}
          {categories.length > 0 && (
            <CategoryTabs
              categories={categories}
              onCategoryChange={setSelectedCategory}
            />
          )}

          {/* Menu Items Grid */}
          <main className="px-4 py-6 max-w-4xl mx-auto">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-400">No items available</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredItems.map((item, index) => (
                  <div key={item.id} style={{ animationDelay: `${index * 0.1}s` }} className="animate-slideUp">
                    <MenuItemCard
                      item={item}
                      onAddToCart={handleAddToCart}
                    />
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      )}

      {/* Cart Drawer */}
      <CartDrawer
        items={cartItems}
        onQuantityChange={handleQuantityChange}
        onSubmitOrder={handleSubmitOrder}
      />
    </>
  )
}
