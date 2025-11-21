/**
 * Order Service - Stubbed for backend integration
 * Replace these functions with actual API calls to your backend
 */

export interface OrderItem {
  id: number
  name: string
  price: number
  quantity: number
}

export interface OrderPayload {
  tableId: string | number
  items: OrderItem[]
}

/**
 * Submit order to backend
 * Currently stubbed - implement with your API endpoint
 * 
 * Example:
 * POST /api/orders
 * Body: { tableId, items }
 * Response: { orderId, status, estimatedTime }
 */
export async function submitOrder({ tableId, items }: OrderPayload) {
  console.log('[Order Service] Submitting order:', { tableId, items })
  
  // TODO: Replace with actual API call
  // const response = await fetch('/api/orders', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ tableId, items }),
  // })
  // return response.json()
  
  // Stub response
  return {
    success: true,
    orderId: `ORD-${Date.now()}`,
    status: 'pending',
    message: 'Order submitted successfully (stub)',
  }
}

/**
 * Fetch menu items from backend
 * GET /api/menu → returns array of menu items
 */
export async function fetchMenuItems() {
  try {
    const response = await fetch('/api/menu')
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`)
    }
    
    const contentType = response.headers.get('content-type')
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Invalid content type - not JSON')
    }
    
    return await response.json()
  } catch (error) {
    console.log('[v0] Menu API not available, using sample data:', error)
    return getSampleMenu()
  }
}

/**
 * Sample menu for development/preview
 * Replace with real menu items from your backend
 * Updated prices to INR (Indian Rupees)
 */
function getSampleMenu() {
  return [
    {
      id: 1,
      name: 'Espresso',
      description: 'Rich, concentrated coffee shot',
      price: 150,
      category: 'Coffee',
      available: true,
      image: '/espresso-shot.png',
    },
    {
      id: 2,
      name: 'Cappuccino',
      description: 'Espresso with steamed milk and foam',
      price: 220,
      category: 'Coffee',
      available: true,
      image: '/frothy-cappuccino.png',
    },
    {
      id: 3,
      name: 'Latte',
      description: 'Creamy espresso with warm milk',
      price: 250,
      category: 'Coffee',
      available: true,
      image: '/latte-art.png',
    },
    {
      id: 4,
      name: 'Croissant',
      description: 'Buttery, flaky pastry',
      price: 180,
      category: 'Pastries',
      available: true,
      image: '/golden-croissant.png',
    },
    {
      id: 5,
      name: 'Chocolate Cake',
      description: 'Rich chocolate dessert',
      price: 280,
      category: 'Pastries',
      available: true,
      image: '/decadent-chocolate-cake.png',
    },
    {
      id: 6,
      name: 'Iced Coffee',
      description: 'Cold brew with ice',
      price: 200,
      category: 'Cold Drinks',
      available: false,
      image: '/iced-coffee-refreshment.png',
    },
  ]
}
