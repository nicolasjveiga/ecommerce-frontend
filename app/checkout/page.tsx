"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { AddressSelector } from "@/components/checkout/address-selector"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { apiClient } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

export default function CheckoutPage() {
  const { user } = useAuth()
  const { cartItems, cartTotal, clearCart } = useCart()
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">Login necessário</h2>
            <p className="text-muted-foreground mb-6">Você precisa estar logado para finalizar a compra.</p>
            <Link href="/login">
              <Button>Fazer Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">Carrinho vazio</h2>
            <p className="text-muted-foreground mb-6">Adicione produtos ao seu carrinho antes de finalizar a compra.</p>
            <Link href="/products">
              <Button>Ver Produtos</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  const handlePlaceOrder = async () => {
    if (!selectedAddressId) {
      toast({
        title: "Endereço necessário",
        description: "Selecione um endereço de entrega para continuar.",
        variant: "destructive",
      })
      return
    }

    setIsProcessing(true)

    try {
      const order = await apiClient.createOrder(selectedAddressId)
      await clearCart()

      toast({
        title: "Pedido realizado",
        description: `Seu pedido #${order.id} foi criado com sucesso!`,
      })

      router.push(`/orders`)
    } catch (error) {
      console.error("Error placing order:", error)
      toast({
        title: "Erro ao finalizar pedido",
        description: "Ocorreu um erro ao tentar finalizar seu pedido. Tente novamente.",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
  }


  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const shipping = cartTotal > 100 ? 0 : 15
  const finalTotal = cartTotal + shipping

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Finalizar Compra</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <AddressSelector selectedAddressId={selectedAddressId} onAddressSelect={setSelectedAddressId} />

          <Card>
            <CardHeader>
              <CardTitle>Resumo dos Itens</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.quantity}x {formatPrice(item.product.price)}
                      </p>
                    </div>
                    <p className="font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Total do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatPrice(cartTotal)}</span>
              </div>

              <div className="flex justify-between">
                <span>Frete</span>
                <span>{shipping === 0 ? "Grátis" : formatPrice(shipping)}</span>
              </div>

              <Separator />

              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{formatPrice(finalTotal)}</span>
              </div>

              <Button
                onClick={handlePlaceOrder}
                disabled={!selectedAddressId || isProcessing}
                className="w-full"
                size="lg"
              >
                {isProcessing ? "Processando..." : "Finalizar Pedido"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
