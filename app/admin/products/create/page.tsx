"use client"

import { useState } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { useToast } from "@/hooks/use-toast"
import { apiClient } from "@/lib/api"
import { ProductForm } from "@/components/products/product-form"

export default function AdminProductCreatePage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCreate = async (formData: FormData) => {
    try {
      setIsSubmitting(true)
      await apiClient.createProduct(formData)
      toast({ title: "Produto criado", description: "Produto adicionado com sucesso!" })
    } catch (error) {
      toast({
        title: "Erro ao criar produto",
        description: error instanceof Error ? error.message : "Erro desconhecido",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AdminLayout>
      <div className="max-w-xl mx-auto">
        <ProductForm onSubmit={handleCreate} isSubmitting={isSubmitting} />
      </div>
    </AdminLayout>
  )
}
