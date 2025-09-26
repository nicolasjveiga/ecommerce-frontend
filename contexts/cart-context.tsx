"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { type CartItem, apiClient } from "@/lib/api"
import { useAuth } from "./auth-context"

interface CartContextType {
  cartItems: CartItem[]
  cartCount: number
  cartTotal: number
  refreshCart: () => Promise<void>
  updateQuantity: (cartItemId: number, quantity: number) => Promise<void>
  removeItem: (cartItemId: number) => Promise<void>
  clearCart: () => Promise<void>
  isLoading: boolean
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const { user } = useAuth()

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0)

  const refreshCart = async () => {
    if (!user) {
      setCartItems([])
      return
    }

    setIsLoading(true)
    try {
      const items = await apiClient.getCart()
      setCartItems(items)
    } catch (error) {
      console.error("Error fetching cart:", error)
      setCartItems([])
    } finally {
      setIsLoading(false)
    }
  }

  const updateQuantity = async (cartItemId: number, quantity: number) => {
    try {
      await apiClient.updateCartItem(cartItemId, quantity)
      await refreshCart()
    } catch (error) {
      console.error("Error updating cart item:", error)
      throw error
    }
  }

  const removeItem = async (cartItemId: number) => {
    try {
      await apiClient.removeFromCart(cartItemId)
      await refreshCart()
    } catch (error) {
      console.error("Error removing cart item:", error)
      throw error
    }
  }

  const clearCart = async () => {
    try {
      await apiClient.clearCart()
      await refreshCart()
    } catch (error) {
      console.error("Error clearing cart:", error)
      throw error
    }
  }

  useEffect(() => {
    refreshCart()
  }, [user])

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        refreshCart,
        updateQuantity,
        removeItem,
        clearCart,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
