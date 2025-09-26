import { Badge } from "@/components/ui/badge"
import type { Order } from "@/lib/api"

interface OrderStatusBadgeProps {
  status: Order["status"]
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const getStatusConfig = (status: Order["status"]) => {
    switch (status) {
      case "PENDING":
        return { label: "Pendente", variant: "secondary" as const }
      case "PROCESSING":
        return { label: "Processando", variant: "default" as const }
      case "SHIPPED":
        return { label: "Enviado", variant: "outline" as const }
      case "COMPLETED":
        return { label: "Entregue", variant: "default" as const }
      case "CANCELED":
        return { label: "Cancelado", variant: "destructive" as const }
      default:
        return { label: status, variant: "secondary" as const }
    }
  }

  const config = getStatusConfig(status)

  return <Badge variant={config.variant}>{config.label}</Badge>
}
