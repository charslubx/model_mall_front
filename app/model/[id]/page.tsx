"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ShoppingCart, Heart, Share2, Star, User, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

// 模拟数据
const product = {
  id: "1",
  name: "简约纯棉T恤",
  description: "采用优质纯棉面料，柔软舒适，透气性好，简约百搭设计，适合日常休闲穿着。",
  price: 99.0,
  rating: 4.5,
  reviews: 128,
  seller: {
    id: "1",
    name: "时尚优选",
    avatar: "/placeholder.svg?text=时尚",
  },
  images: [
    "/placeholder.svg?text=白色T恤正面",
    "/placeholder.svg?text=白色T恤背面",
    "/placeholder.svg?text=白色T恤细节",
    "/placeholder.svg?text=模特展示",
  ],
  features: ["100%纯棉面料", "圆领设计", "简约百搭", "多色可选", "四季可穿"],
  tags: ["新品", "热卖", "舒适", "休闲", "基础款", "日常", "简约"],
  specifications: {
    material: "100%纯棉",
    size: "S, M, L, XL, XXL",
    color: "白色、黑色、灰色、蓝色",
    care: "30°C机洗，不可漂白，不可烘干",
  },
  colors: [
    { name: "白色", value: "white", bg: "bg-white", border: "border-gray-200" },
    { name: "黑色", value: "black", bg: "bg-black", border: "" },
    { name: "灰色", value: "gray", bg: "bg-gray-400", border: "" },
    { name: "蓝色", value: "blue", bg: "bg-blue-500", border: "" },
  ],
  sizes: ["S", "M", "L", "XL", "XXL"],
  relatedProducts: [
    {
      id: 3,
      name: "轻薄防晒衬衫",
      price: 129.0,
      image: "/placeholder.svg?text=白色衬衫",
    },
    {
      id: 5,
      name: "休闲连帽卫衣",
      price: 189.0,
      image: "/placeholder.svg?text=灰色卫衣",
    },
    {
      id: 9,
      name: "条纹POLO衫",
      price: 119.0,
      image: "/placeholder.svg?text=条纹POLO",
    },
  ],
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const [currentImage, setCurrentImage] = useState(0)
  const [selectedColor, setSelectedColor] = useState(product.colors[0].value)
  const [selectedSize, setSelectedSize] = useState(product.sizes[1])
  const [quantity, setQuantity] = useState(1)

  // 在实际应用中，这里应该使用 params.id 从 API 获取商品数据
  // 为了演示，我们仍然使用硬编码的数据
  const productId = params.id
  console.log(`获取商品数据，ID: ${productId}`)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <Link href="/">
              <Button variant="ghost" className="text-[#0cb1d8] hover:text-[#0a9fc2] transition-colors duration-300">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回商城
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
              商品详情
            </h1>
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-[#0cb1d8] transition-colors duration-300"
              >
                <ShoppingCart className="h-6 w-6" />
              </Button>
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 商品图片部分 - 占5列 */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="w-full h-[500px] bg-gray-50 flex items-center justify-center">
                <img
                  src={product.images[currentImage] || "/placeholder.svg"}
                  alt={`${product.name} - 视图 ${currentImage + 1}`}
                  className="w-full h-full object-contain p-4"
                  onError={(e) => {
                    e.currentTarget.src = "/placeholder.svg?text=服装图片"
                  }}
                />
              </div>
            </div>
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className={`w-20 h-20 bg-gray-100 rounded-md cursor-pointer transition-all duration-300 ${
                    currentImage === index ? "ring-2 ring-[#0cb1d8]" : "opacity-70 hover:opacity-100"
                  }`}
                  onClick={() => setCurrentImage(index)}
                >
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${product.name} - 缩略图 ${index + 1}`}
                    className="w-full h-full object-cover rounded-md"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder.svg?text=缩略图"
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 商品信息部分 - 占4列 */}
          <div className="lg:col-span-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl font-bold">{product.name}</CardTitle>
                <CardDescription>
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-5 h-5 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">({product.reviews} 条评价)</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-gray-700 mb-6">{product.description}</div>

                {/* 颜色选择 */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">颜色</h3>
                  <div className="flex space-x-3">
                    {product.colors.map((color) => (
                      <div
                        key={color.value}
                        className={`w-10 h-10 rounded-full cursor-pointer flex items-center justify-center ${
                          selectedColor === color.value ? "ring-2 ring-[#0cb1d8] ring-offset-2" : ""
                        }`}
                        onClick={() => setSelectedColor(color.value)}
                      >
                        <div className={`w-8 h-8 rounded-full ${color.bg} ${color.border}`} title={color.name}></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 尺码选择 */}
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">尺码</h3>
                  <RadioGroup value={selectedSize} onValueChange={setSelectedSize} className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <div key={size} className="flex items-center">
                        <RadioGroupItem value={size} id={`size-${size}`} className="peer sr-only" />
                        <Label
                          htmlFor={`size-${size}`}
                          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-gray-200 bg-white text-center peer-data-[state=checked]:border-[#0cb1d8] peer-data-[state=checked]:bg-[#0cb1d8] peer-data-[state=checked]:text-white"
                        >
                          {size}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* 数量和价格 */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="h-8 w-8 rounded-md"
                    >
                      -
                    </Button>
                    <span className="w-8 text-center">{quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                      className="h-8 w-8 rounded-md"
                    >
                      +
                    </Button>
                  </div>
                  <span className="text-3xl font-bold text-[#0cb1d8]">¥{product.price.toFixed(2)}</span>
                </div>

                {/* 操作按钮 */}
                <div className="flex space-x-2">
                  <Button className="flex-1 bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out transform hover:scale-105">
                    加入购物车
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                  >
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                  >
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>

                {/* 品牌信息 */}
                <div className="flex items-center space-x-2 mt-6 pt-6 border-t">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={product.seller.avatar || "/placeholder.svg"} alt={product.seller.name} />
                    <AvatarFallback>
                      {product.seller.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold">品牌</div>
                    <Link href={`/seller/${product.seller.id}`} className="text-sm text-[#0cb1d8] hover:underline">
                      {product.seller.name}
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 右侧内容区域 - 占3列 */}
          <div className="lg:col-span-3 space-y-6">
            {/* 商品特点和规格参数 */}
            <Card>
              <CardContent className="p-0">
                <Tabs defaultValue="features">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger
                      value="features"
                      className="rounded-none data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white"
                    >
                      商品特点
                    </TabsTrigger>
                    <TabsTrigger
                      value="specifications"
                      className="rounded-none data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white"
                    >
                      规格参数
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="features" className="p-4">
                    {/* 商品标签 */}
                    <div className="mb-4">
                      <h3 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                        <Tag className="h-4 w-4 mr-1" />
                        商品标签
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {product.tags.map((tag, index) => (
                          <Badge
                            key={index}
                            variant="outline"
                            className="bg-blue-50 text-[#0cb1d8] border-[#0cb1d8] hover:bg-blue-100 transition-colors"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {/* 分隔线 */}
                    <div className="border-t my-4"></div>

                    {/* 商品特点列表 */}
                    <h3 className="text-sm font-medium text-gray-700 mb-2">产品特点</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      {product.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </TabsContent>
                  <TabsContent value="specifications" className="p-4">
                    <dl className="space-y-2">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <dt className="font-semibold">
                            {key === "material"
                              ? "材质"
                              : key === "size"
                                ? "尺码"
                                : key === "color"
                                  ? "颜色"
                                  : key === "care"
                                    ? "洗涤说明"
                                    : key}
                            :
                          </dt>
                          <dd>{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* 相关推荐 */}
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
                  相关推荐
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {product.relatedProducts.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-300 ease-in-out"
                    >
                      <Link href={`/model/${item.id}`} className="flex items-center p-2 group">
                        <div className="w-16 h-16 bg-gray-100 flex-shrink-0 rounded-md overflow-hidden">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.currentTarget.src = "/placeholder.svg?text=服装图片"
                            }}
                          />
                        </div>
                        <div className="ml-3 flex-grow">
                          <h3 className="text-sm font-medium text-gray-900 group-hover:text-[#0cb1d8] transition-colors">
                            {item.name}
                          </h3>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-sm font-bold text-[#0cb1d8]">¥{item.price.toFixed(2)}</span>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-7 w-7 rounded-full text-gray-500 hover:text-[#0cb1d8] hover:bg-blue-50"
                              title="加入购物车"
                            >
                              <ShoppingCart className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
