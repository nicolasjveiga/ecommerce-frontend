"use client"

import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { CartItemComponent } from "@/components/cart/cart-item"
import { CartSummary } from "@/components/cart/cart-summary"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { useEffect } from "react"

export default function CartPage() {
  const { user } = useAuth()
  const { cartItems, isLoading, clearCart, refreshCart } = useCart()

  useEffect(() => {
      refreshCart()
  }, [])

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Faça login para ver seu carrinho</h2>
            <p className="text-muted-foreground mb-6">
              Você precisa estar logado para acessar seu carrinho de compras.
            </p>
            <Link href="/login">
              <Button>Fazer Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Carregando carrinho...</div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h2>
            <p className="text-muted-foreground mb-6">Adicione alguns produtos ao seu carrinho para continuar.</p>
            <Link href="/products">
              <Button>Ver Produtos</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handleClearCart = async () => {
    if (confirm("Tem certeza que deseja limpar todo o carrinho?")) {
      try {
        await clearCart()
      } catch (error) {
        console.error("Error clearing cart:", error)
      }
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Meu Carrinho</h1>
        <Button variant="outline" onClick={handleClearCart}>
          Limpar Carrinho
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <CartItemComponent key={item.id} item={item} />
          ))}
        </div>

        <div className="lg:col-span-1">
          <CartSummary />
        </div>
      </div>
    </div>
  )
}
