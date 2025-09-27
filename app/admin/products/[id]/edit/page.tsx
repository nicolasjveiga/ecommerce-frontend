"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { AdminLayout } from "@/components/admin/admin-layout"
import { useToast } from "@/hooks/use-toast"
import { apiClient, type Product } from "@/lib/api"
import { ProductForm } from "@/components/products/product-form"

export default function AdminProductEditPage() {
  const { id } = useParams()
  const { toast } = useToast()

  const [product, setProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (id) {
      apiClient.getProduct(Number(id))
        .then(setProduct)
        .catch(() => toast({ title: "Erro", description: "Produto não encontrado", variant: "destructive" }))
        .finally(() => setIsLoading(false))
    }
  }, [id])

  const handleUpdate = async (formData: FormData) => {
    try {
      setIsSubmitting(true)
      await apiClient.updateProduct(Number(id), formData)
      toast({
        title: "Produto atualizado",
        description: "Alterações salvas com sucesso!",
      })
    } catch (error) {
      toast({
        title: "Erro ao atualizar produto",
        description: error instanceof Error ? error.message : "Erro desconhecido",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return <AdminLayout><div className="text-center">Carregando...</div></AdminLayout>
  }

  return (
    <AdminLayout>
      <div className="max-w-xl mx-auto">
        {product && (
          <ProductForm
            initialData={product}
            onSubmit={handleUpdate}
            isSubmitting={isSubmitting}
          />
        )}
      </div>
    </AdminLayout>
  )
}
