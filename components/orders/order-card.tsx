"use client"

import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { OrderStatusBadge } from "./order-status-badge"
import type { Order } from "@/lib/api"
import { apiClient } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

interface OrderCardProps {
  order: Order
  onOrderUpdate?: () => void
}

export function OrderCard({ order, onOrderUpdate }: OrderCardProps) {
  const { toast } = useToast()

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

  const handleCancelOrder = async () => {
    if (!confirm("Tem certeza que deseja cancelar este pedido?")) {
      return
    }

    try {
      await apiClient.cancelOrder(order.id)
      toast({
        title: "Pedido cancelado",
        description: "Seu pedido foi cancelado com sucesso.",
      })
      onOrderUpdate?.()
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível cancelar o pedido.",
        variant: "destructive",
      })
    }
  }

  const canCancelOrder = order.status === "PENDING" || order.status === "PROCESSING"

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Pedido #{order.id}</CardTitle>
          <OrderStatusBadge status={order.status} />
        </div>
        <p className="text-sm text-muted-foreground">Realizado em {formatDate(order.orderDate)}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          {order.items.slice(0, 3).map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src={item.image || `/placeholder.svg?height=48&width=48&query=${encodeURIComponent(item.name)}`}
                  alt={item.name}
                  fill
                  className="object-cover rounded"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium line-clamp-1">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.quantity}x {formatPrice(item.unitPrice)}
                </p>
              </div>
            </div>
          ))}
          {order.items.length > 3 && (
            <p className="text-sm text-muted-foreground">+{order.items.length - 3} outros itens</p>
          )}
        </div>

        <Separator />

        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold text-lg">{formatPrice(order.totalAmount)}</p>
            <p className="text-sm text-muted-foreground">{order.items.length} itens</p>
          </div>
          <div className="flex space-x-2">
            <Link href={`/orders/${order.id}`}>
              <Button variant="outline" size="sm">
                Ver Detalhes
              </Button>
            </Link>
            {canCancelOrder && (
              <Button variant="destructive" size="sm" onClick={handleCancelOrder}>
                Cancelar
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
