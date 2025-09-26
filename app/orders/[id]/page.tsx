"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Image from "next/image"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { OrderStatusBadge } from "@/components/orders/order-status-badge"
import { ArrowLeft, Package, MapPin } from "lucide-react"
import Link from "next/link"
import type { Order, Address } from "@/lib/api"
import { apiClient } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export default function OrderDetailsPage() {
  const params = useParams()
  const orderId = Number(params.id)
  const { user } = useAuth()
  const [order, setOrder] = useState<Order | null>(null)
  const [address, setAddress] = useState<Address | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    if (user && orderId) {
      fetchOrderDetails()
    }
  }, [user, orderId])

  const fetchOrderDetails = async () => {
    try {
      const orderData = await apiClient.getOrder(orderId)
      setOrder(orderData)

      // Fetch address details
      const addresses = await apiClient.getAddresses()
      const orderAddress = addresses.find((addr) => addr.id === orderData.address_id)
      setAddress(orderAddress || null)
    } catch (error) {
      console.error("Error fetching order details:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancelOrder = async () => {
    if (!order || !confirm("Tem certeza que deseja cancelar este pedido?")) {
      return
    }

    try {
      await apiClient.cancelOrder(order.id)
      toast({
        title: "Pedido cancelado",
        description: "Seu pedido foi cancelado com sucesso.",
      })
      fetchOrderDetails()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível cancelar o pedido.",
        variant: "destructive",
      })
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold mb-2">Login necessário</h2>
            <p className="text-muted-foreground mb-6">Você precisa estar logado para ver detalhes do pedido.</p>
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
        <div className="text-center">Carregando detalhes do pedido...</div>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Pedido não encontrado</h1>
          <p className="text-muted-foreground mb-6">O pedido que você está procurando não existe.</p>
          <Link href="/orders">
            <Button>Ver Todos os Pedidos</Button>
          </Link>
        </div>
      </div>
    )
  }

  const canCancelOrder = order.status === "PENDING" || order.status === "PROCESSING"

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link href="/orders">
          <Button variant="ghost" className="mb-4">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar aos Pedidos
          </Button>
        </Link>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Pedido #{order.id}</h1>
            <p className="text-muted-foreground">Realizado em {formatDate(order.orderDate)}</p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="mr-2 h-5 w-5" />
                Itens do Pedido
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="relative w-16 h-16 flex-shrink-0">
                      <Image
                        src={item.image || `/placeholder.svg?height=64&width=64&query=${encodeURIComponent(item.name)}`}
                        alt={item.name}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        <Badge variant="secondary" className="mr-2">
                          {item.category}
                        </Badge>
                        Quantidade: {item.quantity}
                      </p>
                      <p className="text-sm text-muted-foreground">Preço unitário: {formatPrice(item.unitPrice)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatPrice(item.unitPrice * item.quantity)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Delivery Address */}
          {address && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="mr-2 h-5 w-5" />
                  Endereço de Entrega
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <p className="font-medium">
                    {address.street}, {address.number}
                  </p>
                  <p className="text-muted-foreground">
                    {address.city}, {address.country}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(order.totalAmount - 15)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Frete</span>
                  <span>{order.totalAmount > 100 ? "Grátis" : formatPrice(15)}</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>{formatPrice(order.totalAmount)}</span>
              </div>

              {canCancelOrder && (
                <Button variant="destructive" onClick={handleCancelOrder} className="w-full">
                  Cancelar Pedido
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
