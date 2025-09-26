"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { type Category, apiClient } from "@/lib/api"

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        console.log("[v0] Fetching categories...")
        const response = await apiClient.getCategories()
        console.log("[v0] Categories response:", response)

        let categoriesData: Category[] = []

        if (Array.isArray(response)) {
          categoriesData = response
        } else if (response && typeof response === "object" && "data" in response) {
          categoriesData = Array.isArray(response.data) ? response.data : []
        } else if (response && typeof response === "object" && "categories" in response) {
          categoriesData = Array.isArray(response.categories) ? response.categories : []
        }

        console.log("[v0] Processed categories data:", categoriesData)
        setCategories(categoriesData)
        setError(null)
      } catch (error) {
        console.error("[v0] Error fetching categories:", error)
        setError("Erro ao carregar categorias. Tente novamente.")
        setCategories([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchCategories()
  }, [])

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">Carregando categorias...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center text-red-600">{error}</div>
      </div>
    )
  }

  if (!categories || categories.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Categorias</h1>
          <p className="text-muted-foreground">Explore nossos produtos por categoria</p>
        </div>
        <div className="text-center text-muted-foreground">Nenhuma categoria encontrada.</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-4">Categorias</h1>
        <p className="text-muted-foreground">Explore nossos produtos por categoria</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <Link key={category.id} href={`/categories/${category.id}`}>
            <Card className="hover:shadow-lg transition-shadow duration-200 h-full">
              <CardHeader>
                <CardTitle>{category.name}</CardTitle>
                {category.description && <CardDescription>{category.description}</CardDescription>}
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">Clique para ver produtos desta categoria</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
