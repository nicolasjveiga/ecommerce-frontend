"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Minus, Plus, Trash2 } from "lucide-react"
import type { CartItem } from "@/lib/api"
import { useCart } from "@/contexts/cart-context"
import { useToast } from "@/hooks/use-toast"

interface CartItemProps {
  item: CartItem
}

export function CartItemComponent({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()
  const { toast } = useToast()

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  const handleUpdateQuantity = async (newQuantity: number) => {
    if (newQuantity < 1) return

    try {
      await updateQuantity(item.id, newQuantity)
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível atualizar a quantidade.",
        variant: "destructive",
      })
    }
  }

  const handleRemoveItem = async () => {
    try {
      await removeItem(item.id)
      toast({
        title: "Item removido",
        description: "O produto foi removido do seu carrinho.",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível remover o item.",
        variant: "destructive",
      })
    }
  }

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center space-x-4">
          <div className="relative w-16 h-16 flex-shrink-0">
            <Image
              src={
                item.product.image ||
                `/placeholder.svg?height=64&width=64&query=${encodeURIComponent(item.product.name)}`
              }
              alt={item.product.name}
              fill
              className="object-cover rounded"
            />
          </div>

          <div className="flex-1 min-w-0">
            <Link href={`/products/${item.product.id}`}>
              <h3 className="font-medium hover:text-primary transition-colors line-clamp-1">{item.product.name}</h3>
            </Link>
            <p className="text-sm text-muted-foreground">{item.product.category}</p>
            <p className="font-semibold text-primary">{formatPrice(item.product.price)}</p>
          </div>

          <div className="flex items-center space-x-2">
            <Button variant="outline" size="icon" onClick={() => handleUpdateQuantity(item.quantity - 1)}>
              <Minus className="h-4 w-4" />
            </Button>
            <span className="w-8 text-center font-medium">{item.quantity}</span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleUpdateQuantity(item.quantity + 1)}
              disabled={item.quantity >= item.product.stock}
            >
              <Plus className="h-4 w-4" />
            </Button>
          </div>

          <div className="text-right">
            <p className="font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemoveItem}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
