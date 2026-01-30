"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Minus, Plus, Trash2, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const initialCartItems = [
  {
    id: 1,
    name: "简约纯棉T恤",
    price: 99.0,
    quantity: 2,
    color: "白色",
    size: "M",
    image: "/placeholder.svg?text=白色T恤",
  },
  {
    id: 2,
    name: "高腰阔腿牛仔裤",
    price: 159.0,
    quantity: 1,
    color: "蓝色",
    size: "L",
    image: "/placeholder.svg?text=牛仔裤",
  },
  {
    id: 5,
    name: "休闲连帽卫衣",
    price: 189.0,
    quantity: 1,
    color: "灰色",
    size: "XL",
    image: "/placeholder.svg?text=连帽卫衣",
  },
]

export default function CartPage() {
  const [items, setItems] = useState(initialCartItems)

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = 10.0 // 固定运费
  const tax = subtotal * 0.1 // 假设10%税费
  const total = subtotal + shipping + tax

  const updateQuantity = (id: number, newQuantity: number) => {
    setItems(items.map((item) => (item.id === id ? { ...item, quantity: Math.max(1, newQuantity) } : item)))
  }

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-gray-600 hover:text-[#0cb1d8] transition-colors duration-300"
                >
                  <ArrowLeft className="h-6 w-6" />
                </Button>
              </Link>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
                购物车
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <ShoppingCart className="h-6 w-6 text-[#0cb1d8]" />
              <span className="text-lg font-semibold text-gray-700">
                {items.reduce((sum, item) => sum + item.quantity, 0)} 件商品
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            {items.length > 0 ? (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md mb-4 p-4 flex items-center transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-24 h-24 bg-gray-100 flex items-center justify-center mr-4 rounded">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover rounded"
                      onError={(e) => {
                        e.currentTarget.src = "/placeholder.svg?text=服装图片"
                      }}
                    />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                    <p className="text-sm text-gray-500">
                      颜色: {item.color} | 尺码: {item.size}
                    </p>
                    <p className="text-[#0cb1d8] font-medium">¥{item.price.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      <Input
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, Number.parseInt(e.target.value) || 1)}
                        className="w-16 mx-2 text-center"
                        min="1"
                      />
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-red-500 hover:text-red-700 hover:bg-red-100 transition-all duration-300 ease-in-out"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <ShoppingCart className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">您的购物车是空的</h3>
                <p className="text-gray-500 mb-6">去浏览一些商品，添加到购物车吧！</p>
                <Link href="/">
                  <Button className="bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out transform hover:scale-105">
                    继续购物
                  </Button>
                </Link>
              </div>
            )}
          </div>
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-semibold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
                订单摘要
              </h2>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">商品小计</span>
                <span className="font-medium">¥{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">运费</span>
                <span className="font-medium">¥{shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">税费</span>
                <span className="font-medium">¥{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-lg mt-4 pt-4 border-t">
                <span>总计</span>
                <span>¥{total.toFixed(2)}</span>
              </div>
              <Button className="w-full mt-6 bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out transform hover:scale-105">
                结算
              </Button>
              <div className="mt-4 text-center">
                <Link href="/" className="text-sm text-[#0cb1d8] hover:underline">
                  继续购物
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
