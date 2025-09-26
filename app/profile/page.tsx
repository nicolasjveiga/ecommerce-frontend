"use client"

import { useAuth } from "@/contexts/auth-context"
import { ProfileForm } from "@/components/profile/profile-form"
import { AddressList } from "@/components/profile/address-list"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { User, MapPin, Package } from "lucide-react"
import Link from "next/link"

export default function ProfilePage() {
  const { user } = useAuth()

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-md mx-auto">
          <CardContent className="p-8 text-center">
            <User className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Faça login para ver seu perfil</h2>
            <p className="text-muted-foreground mb-6">Você precisa estar logado para acessar seu perfil.</p>
            <Link href="/login">
              <Button>Fazer Login</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Meu Perfil</h1>
        <div className="flex items-center space-x-2">
          <p className="text-muted-foreground">Bem-vindo, {user.name}!</p>
          <Badge variant={user.role === "ADMIN" ? "default" : user.role === "MODERATOR" ? "secondary" : "outline"}>
            {user.role}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <ProfileForm />
          <AddressList />
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Ações Rápidas</h3>
              <div className="space-y-3">
                <Link href="/orders" className="block">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Package className="mr-2 h-4 w-4" />
                    Meus Pedidos
                  </Button>
                </Link>
                <Link href="/cart" className="block">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <MapPin className="mr-2 h-4 w-4" />
                    Meu Carrinho
                  </Button>
                </Link>
                {(user.role === "ADMIN" || user.role === "MODERATOR") && (
                  <Link href="/admin" className="block">
                    <Button variant="outline" className="w-full justify-start bg-transparent">
                      <User className="mr-2 h-4 w-4" />
                      Painel Admin
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">Informações da Conta</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email:</span>
                  <span>{user.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tipo de Conta:</span>
                  <Badge variant="outline">{user.role}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">ID do Usuário:</span>
                  <span>{user.id}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
