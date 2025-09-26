"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { type Address, apiClient } from "@/lib/api"
import { AddressForm } from "./address-form"

interface AddressSelectorProps {
  selectedAddressId: number | null
  onAddressSelect: (addressId: number) => void
}

export function AddressSelector({ selectedAddressId, onAddressSelect }: AddressSelectorProps) {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetchAddresses()
  }, [])

  const fetchAddresses = async () => {
    try {
      const data = await apiClient.getAddresses()
      setAddresses(data)
      if (data.length === 0) {
        setShowAddForm(true)
      }
    } catch (error) {
      console.error("Error fetching addresses:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddressCreated = (newAddress: Address) => {
    setAddresses([...addresses, newAddress])
    setShowAddForm(false)
    onAddressSelect(newAddress.id)
  }

  if (isLoading) {
    return <div>Carregando endereços...</div>
  }

  return (
    <div className="space-y-6">
      {addresses.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Selecionar Endereço de Entrega</CardTitle>
          </CardHeader>
          <CardContent>
            <RadioGroup value={selectedAddressId?.toString()} onValueChange={(value) => onAddressSelect(Number(value))}>
              {addresses.map((address) => (
                <div key={address.id} className="flex items-center space-x-2 p-3 border rounded-lg">
                  <RadioGroupItem value={address.id.toString()} id={`address-${address.id}`} />
                  <Label htmlFor={`address-${address.id}`} className="flex-1 cursor-pointer">
                    <div>
                      <p className="font-medium">
                        {address.street}, {address.number}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {address.city}, {address.country}
                      </p>
                    </div>
                  </Label>
                </div>
              ))}
            </RadioGroup>

            <Button variant="outline" onClick={() => setShowAddForm(true)} className="mt-4">
              <Plus className="mr-2 h-4 w-4" />
              Adicionar Novo Endereço
            </Button>
          </CardContent>
        </Card>
      )}

      {showAddForm && <AddressForm onAddressCreated={handleAddressCreated} />}
    </div>
  )
}
