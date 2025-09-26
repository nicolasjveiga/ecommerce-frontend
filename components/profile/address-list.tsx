"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, MapPin } from "lucide-react"
import { AddressForm } from "@/components/checkout/address-form"
import { apiClient, type Address } from "@/lib/api"
import { useToast } from "@/hooks/use-toast"

export function AddressList() {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingAddress, setEditingAddress] = useState<Address | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchAddresses()
  }, [])

  const fetchAddresses = async () => {
    try {
      const data = await apiClient.getAddresses()
      setAddresses(data)
    } catch (error) {
      console.error("Error fetching addresses:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddressCreated = (newAddress: Address) => {
    setAddresses([...addresses, newAddress])
    setShowAddForm(false)
  }

  const handleDeleteAddress = async (addressId: number) => {
    if (!confirm("Tem certeza que deseja excluir este endereço?")) {
      return
    }

    try {
      await apiClient.deleteAddress(addressId)
      setAddresses(addresses.filter((addr) => addr.id !== addressId))
      toast({
        title: "Endereço excluído",
        description: "O endereço foi removido com sucesso.",
      })
    } catch (error) {
      toast({
        title: "Erro",
        description: "Não foi possível excluir o endereço.",
        variant: "destructive",
      })
    }
  }

  if (isLoading) {
    return <div>Carregando endereços...</div>
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center">
              <MapPin className="mr-2 h-5 w-5" />
              Meus Endereços
            </CardTitle>
            <Button onClick={() => setShowAddForm(true)} disabled={showAddForm}>
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Endereço
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {addresses.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              Nenhum endereço cadastrado. Adicione um endereço para facilitar suas compras.
            </p>
          ) : (
            <div className="space-y-4">
              {addresses.map((address) => (
                <div key={address.id} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium">
                        {address.street}, {address.number}
                      </p>
                      <p className="text-muted-foreground">
                        {address.city}, {address.country}
                      </p>
                      <Badge variant="outline" className="mt-2">
                        ID: {address.id}
                      </Badge>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" onClick={() => setEditingAddress(address)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => handleDeleteAddress(address.id)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {showAddForm && <AddressForm onAddressCreated={handleAddressCreated} />}

      {editingAddress && (
        <Card>
          <CardHeader>
            <CardTitle>Editar Endereço</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">Funcionalidade de edição será implementada em breve.</p>
            <Button variant="outline" onClick={() => setEditingAddress(null)}>
              Cancelar
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
