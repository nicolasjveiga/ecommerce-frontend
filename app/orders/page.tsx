"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"
import { OrderCard } from "@/components/orders/order-card"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Package } from "lucide-react"
import Link from "next/link"
import type { Order } from "@/lib/api"
import { apiClient } from "@/lib/api"

export default function OrdersPage() {
  const { user } = useAuth()
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchOrders()
    }
  }, [user])

  const fetchOrders = async () => {
    try {
      const data = await apiClient.getOrders()
      setOrders(data.sort((a, b) => new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()))
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Faça login para ver seus pedidos</h2>
            <p className="text-muted-foreground mb-6">
              Você precisa estar logado para acessar seu histórico de pedidos.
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
        <div className="text-center">Carregando pedidos...</div>
      </div>
    )
  }

  if (orders.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Nenhum pedido encontrado</h2>
            <p className="text-muted-foreground mb-6">Você ainda não fez nenhum pedido em nossa loja.</p>
            <Link href="/products">
              <Button>Começar a Comprar</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Meus Pedidos</h1>
        <p className="text-muted-foreground">Acompanhe o status dos seus pedidos</p>
      </div>

      <div className="space-y-6">
        {orders.map((order) => (
          <OrderCard key={order.id} order={order} onOrderUpdate={fetchOrders} />
        ))}
      </div>
    </div>
  )
}
