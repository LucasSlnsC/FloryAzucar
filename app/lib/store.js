'use client'

import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)

function getInitialCart() {
  if (typeof window === 'undefined') {
    return []
  }

  const saved = window.localStorage.getItem('flor-y-azucar-cart')

  if (!saved) {
    return []
  }

  try {
    return JSON.parse(saved)
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(getInitialCart)

  function updateCart(nextItems) {
    setItems(nextItems)

    if (typeof window !== 'undefined') {
      window.localStorage.setItem('flor-y-azucar-cart', JSON.stringify(nextItems))
    }
  }

  function addItem(product) {
    const exists = items.find(function (i) {
      return i.id === product.id
    })

    if (exists) {
      const nextItems = items.map(function (i) {
        return i.id === product.id ? { ...i, qty: i.qty + 1 } : i
      })
      updateCart(nextItems)
      return
    }

    const nextItems = [...items, { ...product, qty: 1 }]
    updateCart(nextItems)
  }

  function removeItem(id) {
    const nextItems = items.filter(function (i) {
      return i.id !== id
    })
    updateCart(nextItems)
  }

  function changeQty(id, delta) {
    const nextItems = items
      .map(function (i) {
        return i.id === id ? { ...i, qty: i.qty + delta } : i
      })
      .filter(function (i) {
        return i.qty > 0
      })

    updateCart(nextItems)
  }

  function clearCart() {
    updateCart([])
  }

  const total = useMemo(function () {
    return items.reduce(function (sum, i) {
      return sum + i.price * i.qty
    }, 0)
  }, [items])

  const count = useMemo(function () {
    return items.reduce(function (sum, i) {
      return sum + i.qty
    }, 0)
  }, [items])

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        changeQty,
        clearCart,
        total,
        count,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)

  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider')
  }

  return context
}