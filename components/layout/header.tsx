"use client"

import { useState } from "react"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { useCart } from "@/contexts/cart-context"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, User, LogOut } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu"

export function Header() {
  const { user, logout } = useAuth()
  const { cartCount } = useCart()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">E</span>
          </div>
          <span className="font-bold text-xl">ECommerce</span>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link href="/products" className="text-foreground/80 hover:text-primary transition-colors">
            Produtos
          </Link>
          <Link href="/categories" className="text-foreground/80 hover:text-primary transition-colors">
            Categorias
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Link href="/cart">
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>

          {user ? (
            <DropdownMenu open={open} onOpenChange={(val) => {
              console.log("Dropdown open:", val)
              setOpen(val)
            }}>
              <DropdownMenuTrigger>
                <Button
                  aria-expanded={open}
                  aria-controls="user-menu"
                  aria-haspopup="menu"
                  variant="ghost"
                  size="icon"
                >
                  <User className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>

              {/* Portal para renderizar no body (evita clipping) */}
              <DropdownMenuPortal>
                <DropdownMenuContent
                  id="user-menu"
                  data-test="debug-dropdown"
                  side="bottom"
                  align="end"
                  className="w-48 z-[9999] bg-popover border rounded-md shadow-md"
                >
                  <DropdownMenuItem>
                    <Link href="/profile">Meu Perfil</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/orders">Meus Pedidos</Link>
                  </DropdownMenuItem>
                  {(user.role === "ADMIN" || user.role === "MODERATOR") && (
                    <DropdownMenuItem>
                      <Link href="/admin">Painel Admin</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenuPortal>
            </DropdownMenu>
          ) : (
            <div className="flex items-center space-x-2">
              <Link href="/login">
                <Button variant="ghost">Entrar</Button>
              </Link>
              <Link href="/register">
                <Button>Cadastrar</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
