"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { ProductGrid } from "@/components/products/product-grid"
import { type Category, type Product, apiClient } from "@/lib/api"

export default function CategoryPage() {
  const params = useParams()
  const categoryId = Number(params.id)
  const [category, setCategory] = useState<Category | null>(null)
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchCategoryAndProducts = async () => {
      try {
        const [categoryData, productsData] = await Promise.all([
          apiClient.getCategory(categoryId),
          apiClient.getProducts(),
        ])

        setCategory(categoryData)
        // Filter products by category
        const categoryProducts = productsData.filter((product) => product.category_id === categoryId)
        setProducts(categoryProducts)
      } catch (error) {
        console.error("Error fetching category data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    if (categoryId) {
      fetchCategoryAndProducts()
    }
  }, [categoryId])

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Carregando categoria...</div>
      </div>
    )
  }

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Categoria não encontrada</h1>
          <p className="text-muted-foreground">A categoria que você está procurando não existe.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{category.name}</h1>
        {category.description && <p className="text-muted-foreground text-lg">{category.description}</p>}
        <p className="text-sm text-muted-foreground mt-2">
          {products.length} produto{products.length !== 1 ? "s" : ""} encontrado
          {products.length !== 1 ? "s" : ""}
        </p>
      </div>

      <ProductGrid products={products} />
    </div>
  )
}
