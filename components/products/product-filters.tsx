"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { type Category, apiClient } from "@/lib/api"

interface ProductFiltersProps {
  onFiltersChange: (filters: {
    categories: number[]
    priceRange: [number, number]
    inStock: boolean
  }) => void
}

export function ProductFilters({ onFiltersChange }: ProductFiltersProps) {
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategories, setSelectedCategories] = useState<number[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000])
  const [inStock, setInStock] = useState(false)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await apiClient.getCategories()
        setCategories(data)
      } catch (error) {
        console.error("Error fetching categories:", error)
      }
    }

    fetchCategories()
  }, [])

  useEffect(() => {
    onFiltersChange({
      categories: selectedCategories,
      priceRange,
      inStock,
    })
  }, [selectedCategories, priceRange, inStock, onFiltersChange])

  const handleCategoryChange = (categoryId: number, checked: boolean) => {
    if (checked) {
      setSelectedCategories([...selectedCategories, categoryId])
    } else {
      setSelectedCategories(selectedCategories.filter((id) => id !== categoryId))
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filtros</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Categories Filter */}
        <div>
          <Label className="text-base font-medium mb-3 block">Categorias</Label>
          <div className="space-y-2">
            {categories.map((category) => (
              <div key={category.id} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category.id}`}
                  checked={selectedCategories.includes(category.id)}
                  onCheckedChange={(checked) => handleCategoryChange(category.id, checked as boolean)}
                />
                <Label htmlFor={`category-${category.id}`} className="text-sm font-normal">
                  {category.name}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div>
          <Label className="text-base font-medium mb-3 block">Faixa de Preço</Label>
          <div className="px-2">
            <Slider
              value={priceRange}
              onValueChange={(value) => setPriceRange(value as [number, number])}
              max={1000}
              min={0}
              step={10}
              className="mb-2"
            />
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>{formatPrice(priceRange[0])}</span>
              <span>{formatPrice(priceRange[1])}</span>
            </div>
          </div>
        </div>

        {/* Stock Filter */}
        <div>
          <div className="flex items-center space-x-2">
            <Checkbox id="in-stock" checked={inStock} onCheckedChange={(checked) => setInStock(checked as boolean)} />
            <Label htmlFor="in-stock" className="text-sm font-normal">
              Apenas produtos em estoque
            </Label>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
