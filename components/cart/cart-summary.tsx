"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/contexts/cart-context"
import Link from "next/link"

export function CartSummary() {
  const { cartItems, cartTotal, cartCount } = useCart()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const shipping = cartTotal > 100 ? 0 : 15
  const finalTotal = cartTotal + shipping

  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumo do Pedido</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between">
          <span>
            Subtotal ({cartCount} {cartCount === 1 ? "item" : "itens"})
          </span>
          <span>{formatPrice(cartTotal)}</span>
        </div>

        <div className="flex justify-between">
          <span>Frete</span>
          <span>{shipping === 0 ? "Grátis" : formatPrice(shipping)}</span>
        </div>

        {cartTotal > 100 && <p className="text-sm text-green-600">🎉 Frete grátis para pedidos acima de R$ 100!</p>}

        <Separator />

        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>{formatPrice(finalTotal)}</span>
        </div>

        <Link href="/checkout" className="block">
          <Button className="w-full" size="lg" disabled={cartItems.length === 0}>
            Finalizar Compra
          </Button>
        </Link>

        <Link href="/products" className="block">
          <Button variant="outline" className="w-full bg-transparent">
            Continuar Comprando
          </Button>
        </Link>
      </CardContent>
    </Card>
  )
}
