"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LayoutDashboard, Package, ShoppingCart, Users, Tag, Percent, Settings } from "lucide-react"

const adminNavItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    roles: ["ADMIN", "MODERATOR"],
  },
  {
    title: "Produtos",
    href: "/admin/products",
    icon: Package,
    roles: ["ADMIN", "MODERATOR"],
  },
  {
    title: "Pedidos",
    href: "/admin/orders",
    icon: ShoppingCart,
    roles: ["ADMIN", "MODERATOR"],
  },
  {
    title: "Categorias",
    href: "/admin/categories",
    icon: Tag,
    roles: ["ADMIN"],
  },
  {
    title: "Usuários",
    href: "/admin/users",
    icon: Users,
    roles: ["ADMIN"],
  },
  {
    title: "Descontos",
    href: "/admin/discounts",
    icon: Percent,
    roles: ["ADMIN"],
  },
  {
    title: "Configurações",
    href: "/admin/settings",
    icon: Settings,
    roles: ["ADMIN"],
  },
]

interface AdminSidebarProps {
  userRole: "ADMIN" | "MODERATOR" | "USER"
}

export function AdminSidebar({ userRole }: AdminSidebarProps) {
  const pathname = usePathname()

  const filteredNavItems = adminNavItems.filter((item) => item.roles.includes(userRole))

  return (
    <Card className="h-full">
      <CardContent className="p-6">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold mb-4">Painel Administrativo</h2>
          {filteredNavItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href

            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={isActive ? "default" : "ghost"}
                  className={cn("w-full justify-start", isActive && "bg-primary text-primary-foreground")}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {item.title}
                </Button>
              </Link>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
