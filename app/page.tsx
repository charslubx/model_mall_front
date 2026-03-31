"use client"

import { useState } from "react"
import { Search, ShoppingCart, User, Filter } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Carousel } from "@/components/carousel"
import { products as allProducts } from "@/lib/mockData"

const categories = ["全部", "上衣", "裤装", "裙装", "外套", "鞋履", "配饰"]

export default function ClothingMarketplace() {
  const [activeCategory, setActiveCategory] = useState("全部")
  const [sortBy, setSortBy] = useState("")

  const filtered = allProducts
    .filter((p) => activeCategory === "全部" || p.category === activeCategory)
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.priceNum - b.priceNum
      if (sortBy === "price-desc") return b.priceNum - a.priceNum
      if (sortBy === "name-asc") return a.name.localeCompare(b.name)
      if (sortBy === "name-desc") return b.name.localeCompare(a.name)
      return 0
    })

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#0cb1d8] to-[#0a9fc2] rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xl">衣</span>
              </div>
              <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
                智能服饰商城
              </h1>
            </Link>
            <div className="flex items-center space-x-6">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="搜索服饰..."
                  className="w-64 pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 focus:border-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              </div>
              <Link href="/cart">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-600 hover:text-[#0cb1d8] transition-colors duration-300"
                >
                  <ShoppingCart className="h-6 w-6" />
                </Button>
              </Link>
              <Link href="/profile">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-600 hover:text-[#0cb1d8] transition-colors duration-300"
                >
                  <User className="h-6 w-6" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Carousel />

        <div className="flex justify-between items-center mb-8">
          <div className="flex space-x-4 overflow-x-auto pb-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                onClick={() => setActiveCategory(category)}
                className={`border-2 border-[#0cb1d8] transition-all duration-300 ease-in-out transform hover:scale-105 ${
                  activeCategory === category
                    ? "bg-[#0cb1d8] text-white"
                    : "text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-[#0cb1d8]" />
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px] border-2 border-[#0cb1d8] text-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out">
                <SelectValue placeholder="排序方式" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="price-asc">价格: 从低到高</SelectItem>
                <SelectItem value="price-desc">价格: 从高到低</SelectItem>
                <SelectItem value="name-asc">名称: A 到 Z</SelectItem>
                <SelectItem value="name-desc">名称: Z 到 A</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-all duration-300 ease-in-out"
            >
              <div
                className="cursor-pointer"
                onClick={() => {
                  window.location.href = `/model/${product.id}`
                }}
              >
                <div className="w-full h-64 bg-gray-100 flex items-center justify-center">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg?text=服装图片"
                    }}
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.category}</p>
                  <span className="text-lg font-bold text-gray-900 block mt-2">{product.price}</span>
                </div>
              </div>
              <div className="px-4 pb-4">
                <Link
                  href={`/seller/${product.seller.id}`}
                  className="text-sm text-[#0cb1d8] hover:underline block mb-2"
                >
                  {product.seller.name}
                </Link>
                <Button
                  size="sm"
                  className="w-full bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                  加入购物车
                </Button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
