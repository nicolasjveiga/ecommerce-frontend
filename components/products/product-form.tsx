"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

import type { Product, Category } from "@/lib/api"
import { apiClient } from "@/lib/api"

interface ProductFormProps {
  initialData?: Product
  onSubmit: (formData: FormData) => Promise<void>
  isSubmitting: boolean
}

export function ProductForm({ initialData, onSubmit, isSubmitting }: ProductFormProps) {
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [stock, setStock] = useState("")
  const [categoryId, setCategoryId] = useState("")
  const [image, setImage] = useState<File | null>(null)
  const [categories, setCategories] = useState<Category[]>([])

  // Carrega dados iniciais + categorias
  useEffect(() => {
    if (initialData) {
      setName(initialData.name)
      setPrice(initialData.price.toString())
      setStock(initialData.stock.toString())
      setCategoryId(initialData.category_id.toString())
    }

    const fetchCategories = async () => {
      try {
        const data = await apiClient.getCategories()
        setCategories(data)
      } catch (error) {
        console.error("Erro ao carregar categorias", error)
      }
    }

    fetchCategories()
  }, [initialData])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const formData = new FormData()
    formData.append("name", name)
    formData.append("price", price)
    formData.append("stock", stock)
    formData.append("category_id", categoryId)
    if (image) formData.append("image", image)

    await onSubmit(formData)
  }

  return (
    <Card className="shadow-lg border rounded-xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">
          {initialData ? "Editar Produto" : "Adicionar Produto"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="price">Preço</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div>
              <Label htmlFor="stock">Estoque</Label>
              <Input
                id="stock"
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="category_id">Categoria</Label>
            <select
              id="category_id"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
              className="w-full border rounded-md p-2"
            >
              <option value="">Selecione uma categoria</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <Label htmlFor="image">Imagem</Label>
            <Input
              id="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files?.[0] || null)}
            />
          </div>

          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Salvando..." : (initialData ? "Atualizar Produto" : "Salvar Produto")}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
