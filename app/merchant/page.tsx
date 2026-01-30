"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  Tag,
  Upload,
  Loader2,
  CheckCircle,
  XCircle,
  BarChart3,
  Package,
  Settings,
  LogOut,
  Clock,
  CheckCheck,
  Truck,
  AlertTriangle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import { LineChart } from "@/components/ui/line-chart"

// 模拟商户数据
const merchantData = {
  id: "m123",
  name: "时尚优选",
  avatar: "/placeholder.svg?text=时尚",
  productsCount: 128,
  salesCount: 1024,
  revenue: 98765.43,
}

// 模拟商品数据
const products = [
  {
    id: "p1",
    name: "简约纯棉T恤",
    category: "上衣",
    price: 99.0,
    stock: 120,
    status: "在售",
    image: "/placeholder.svg?text=白色T恤",
    tags: ["新品", "热卖", "舒适", "休闲", "基础款"],
  },
  {
    id: "p2",
    name: "高腰阔腿牛仔裤",
    category: "裤装",
    price: 159.0,
    stock: 85,
    status: "在售",
    image: "/placeholder.svg?text=牛仔裤",
    tags: ["热卖", "时尚", "百搭", "修身"],
  },
  {
    id: "p3",
    name: "轻薄防晒衬衫",
    category: "上衣",
    price: 129.0,
    stock: 64,
    status: "在售",
    image: "/placeholder.svg?text=衬衫",
    tags: ["夏季", "防晒", "轻薄", "透气"],
  },
  {
    id: "p4",
    name: "百褶半身裙",
    category: "裙装",
    price: 149.0,
    stock: 42,
    status: "在售",
    image: "/placeholder.svg?text=半身裙",
    tags: ["优雅", "百搭", "时尚", "女神"],
  },
  {
    id: "p5",
    name: "休闲连帽卫衣",
    category: "外套",
    price: 189.0,
    stock: 0,
    status: "缺货",
    image: "/placeholder.svg?text=卫衣",
    tags: ["舒适", "休闲", "保暖", "青春"],
  },
]

// 模拟订单数据
const orders = [
  {
    id: "ORD20230001",
    customer: {
      name: "张三",
      avatar: "/placeholder.svg?text=张三",
    },
    date: "2023-05-15 14:30",
    status: "已完成",
    total: 258.0,
    items: [
      { id: "p1", name: "简约纯棉T恤", quantity: 2, price: 99.0 },
      { id: "p3", name: "轻薄防晒衬衫", quantity: 1, price: 129.0 },
    ],
    payment: "支付宝",
    address: "北京市朝阳区某某街道1号",
  },
  {
    id: "ORD20230002",
    customer: {
      name: "李四",
      avatar: "/placeholder.svg?text=李四",
    },
    date: "2023-05-16 09:45",
    status: "已发货",
    total: 159.0,
    items: [{ id: "p2", name: "高腰阔腿牛仔裤", quantity: 1, price: 159.0 }],
    payment: "微信支付",
    address: "上海市浦东新区某某路2号",
  },
  {
    id: "ORD20230003",
    customer: {
      name: "王五",
      avatar: "/placeholder.svg?text=王五",
    },
    date: "2023-05-16 16:20",
    status: "待发货",
    total: 149.0,
    items: [{ id: "p4", name: "百褶半身裙", quantity: 1, price: 149.0 }],
    payment: "银联",
    address: "广州市天河区某某大道3号",
  },
  {
    id: "ORD20230004",
    customer: {
      name: "赵六",
      avatar: "/placeholder.svg?text=赵六",
    },
    date: "2023-05-17 11:05",
    status: "待付款",
    total: 297.0,
    items: [{ id: "p1", name: "简约纯棉T恤", quantity: 3, price: 99.0 }],
    payment: "待支付",
    address: "深圳市南山区某某街4号",
  },
  {
    id: "ORD20230005",
    customer: {
      name: "钱七",
      avatar: "/placeholder.svg?text=钱七",
    },
    date: "2023-05-17 15:40",
    status: "已取消",
    total: 189.0,
    items: [{ id: "p5", name: "休闲连帽卫衣", quantity: 1, price: 189.0 }],
    payment: "已退款",
    address: "成都市武侯区某某路5号",
  },
]

// 模拟分类数据
const categories = ["上衣", "裤装", "裙装", "外套", "鞋履", "配饰"]

// 模拟销售数据
const salesData = {
  daily: [
    { date: "05-11", sales: 1200 },
    { date: "05-12", sales: 1800 },
    { date: "05-13", sales: 1500 },
    { date: "05-14", sales: 2200 },
    { date: "05-15", sales: 2500 },
    { date: "05-16", sales: 2100 },
    { date: "05-17", sales: 2800 },
  ],
  categorySales: [
    { category: "上衣", sales: 42, percentage: 35 },
    { category: "裤装", sales: 28, percentage: 23 },
    { category: "裙装", sales: 18, percentage: 15 },
    { category: "外套", sales: 15, percentage: 12 },
    { category: "鞋履", sales: 10, percentage: 8 },
    { category: "配饰", sales: 8, percentage: 7 },
  ],
  topProducts: [
    { id: "p1", name: "简约纯棉T恤", sales: 120, revenue: 11880 },
    { id: "p2", name: "高腰阔腿牛仔裤", sales: 85, revenue: 13515 },
    { id: "p3", name: "轻薄防晒衬衫", sales: 64, revenue: 8256 },
    { id: "p4", name: "百褶半身裙", sales: 42, revenue: 6258 },
    { id: "p5", name: "休闲连帽卫衣", sales: 38, revenue: 7182 },
  ],
}

// 将数据转换为LineChart组件所需的格式
const salesChartData = salesData.daily.map((item) => ({
  label: item.date,
  value: item.sales,
}))

export default function MerchantDashboard() {
  const [activeTab, setActiveTab] = useState("products")
  const [showUploadForm, setShowUploadForm] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [isGeneratingTags, setIsGeneratingTags] = useState(false)
  const [generatedTags, setGeneratedTags] = useState<string[]>([])
  const [productForm, setProductForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
  })
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState("7days")

  // 处理图片上传
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // 在实际应用中，这里应该上传图片到服务器
      // 这里我们只是创建一个本地URL用于预览
      const imageUrl = URL.createObjectURL(file)
      setUploadedImage(imageUrl)
      setGeneratedTags([]) // 清空之前生成的标签
    }
  }

  // 模拟AI生成标签
  const generateTags = () => {
    if (!uploadedImage) return

    setIsGeneratingTags(true)

    // 模拟API调用延迟
    setTimeout(() => {
      // 根据不同类别生成不同的标签
      const categoryTags: Record<string, string[]> = {
        上衣: ["舒适", "透气", "百搭", "简约", "时尚", "休闲"],
        裤装: ["修身", "显瘦", "百搭", "时尚", "休闲", "弹力"],
        裙装: ["优雅", "女神", "百搭", "时尚", "甜美", "气质"],
        外套: ["保暖", "时尚", "百搭", "休闲", "厚实", "防风"],
        鞋履: ["舒适", "百搭", "时尚", "耐磨", "轻便", "防滑"],
        配饰: ["精致", "百搭", "时尚", "点缀", "优雅", "个性"],
      }

      // 获取当前选择的类别的标签，如果没有选择类别则使用随机标签
      const category = productForm.category || categories[Math.floor(Math.random() * categories.length)]
      const baseTags = categoryTags[category] || ["时尚", "百搭", "热卖"]

      // 随机选择4-6个标签
      const tagCount = Math.floor(Math.random() * 3) + 4 // 4到6个标签
      const shuffledTags = [...baseTags].sort(() => 0.5 - Math.random())
      const selectedTags = shuffledTags.slice(0, tagCount)

      // 添加一些通用标签
      if (Math.random() > 0.5) selectedTags.push("新品")
      if (Math.random() > 0.7) selectedTags.push("热卖")

      setGeneratedTags(selectedTags)
      setIsGeneratingTags(false)
    }, 2000) // 模拟2秒的处理时间
  }

  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setProductForm({
      ...productForm,
      [name]: value,
    })
  }

  // 处理类别选择
  const handleCategoryChange = (value: string) => {
    setProductForm({
      ...productForm,
      category: value,
    })
  }

  // 处理表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 在实际应用中，这里应该将数据提交到服务器
    alert("商品已成功保存！")
    setShowUploadForm(false)
    setUploadedImage(null)
    setGeneratedTags([])
    setProductForm({
      name: "",
      category: "",
      price: "",
      stock: "",
      description: "",
    })
  }

  // 获取订单状态对应的样式
  const getOrderStatusStyle = (status: string) => {
    switch (status) {
      case "已完成":
        return {
          bg: "bg-green-100",
          text: "text-green-800",
          hover: "hover:bg-green-200",
          icon: <CheckCheck className="h-4 w-4 mr-1" />,
        }
      case "已发货":
        return {
          bg: "bg-blue-100",
          text: "text-blue-800",
          hover: "hover:bg-blue-200",
          icon: <Truck className="h-4 w-4 mr-1" />,
        }
      case "待发货":
        return {
          bg: "bg-amber-100",
          text: "text-amber-800",
          hover: "hover:bg-amber-200",
          icon: <Package className="h-4 w-4 mr-1" />,
        }
      case "待付款":
        return {
          bg: "bg-purple-100",
          text: "text-purple-800",
          hover: "hover:bg-purple-200",
          icon: <Clock className="h-4 w-4 mr-1" />,
        }
      case "已取消":
        return {
          bg: "bg-red-100",
          text: "text-red-800",
          hover: "hover:bg-red-200",
          icon: <XCircle className="h-4 w-4 mr-1" />,
        }
      default:
        return {
          bg: "bg-gray-100",
          text: "text-gray-800",
          hover: "hover:bg-gray-200",
          icon: null,
        }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 商户端顶部导航 */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={merchantData.avatar || "/placeholder.svg"} alt={merchantData.name} />
                <AvatarFallback>{merchantData.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
                  商户中心
                </h1>
                <p className="text-gray-500 text-sm">欢迎回来，{merchantData.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" className="text-[#0cb1d8] hover:text-[#0a9fc2] transition-colors duration-300">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  返回商城
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-[#0cb1d8] transition-colors duration-300"
              >
                <Settings className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-gray-600 hover:text-red-500 transition-colors duration-300"
              >
                <LogOut className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 商户数据概览 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-700">商品总数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Package className="h-8 w-8 text-[#0cb1d8] mr-3" />
                <span className="text-3xl font-bold">{merchantData.productsCount}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-700">总销量</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-[#0cb1d8] mr-3" />
                <span className="text-3xl font-bold">{merchantData.salesCount}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg font-medium text-gray-700">总收入</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <span className="text-3xl font-bold">
                  ¥
                  {merchantData.revenue.toLocaleString("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 主要内容区域 */}
        <Tabs defaultValue="products" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="products" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              商品管理
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              订单管理
            </TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              数据分析
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            {!showUploadForm ? (
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>商品列表</CardTitle>
                    <Button
                      onClick={() => setShowUploadForm(true)}
                      className="bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out"
                    >
                      <Plus className="mr-2 h-4 w-4" />
                      上传新商品
                    </Button>
                  </div>
                  <CardDescription>管理您的所有商品</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center mb-6">
                    <div className="relative w-64">
                      <Input
                        type="text"
                        placeholder="搜索商品..."
                        className="pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 focus:border-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out"
                      />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Filter className="h-5 w-5 text-[#0cb1d8]" />
                      <Select defaultValue="all">
                        <SelectTrigger className="w-[180px] border-2 border-[#0cb1d8] text-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out">
                          <SelectValue placeholder="商品分类" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">全部分类</SelectItem>
                          {categories.map((category) => (
                            <SelectItem key={category} value={category.toLowerCase()}>
                              {category}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="w-[80px]">图片</TableHead>
                          <TableHead>商品名称</TableHead>
                          <TableHead>分类</TableHead>
                          <TableHead>价格</TableHead>
                          <TableHead>库存</TableHead>
                          <TableHead>状态</TableHead>
                          <TableHead>标签</TableHead>
                          <TableHead className="text-right">操作</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {products.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell>
                              <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden">
                                <img
                                  src={product.image || "/placeholder.svg"}
                                  alt={product.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.src = "/placeholder.svg?text=商品图片"
                                  }}
                                />
                              </div>
                            </TableCell>
                            <TableCell className="font-medium">{product.name}</TableCell>
                            <TableCell>{product.category}</TableCell>
                            <TableCell>¥{product.price.toFixed(2)}</TableCell>
                            <TableCell>{product.stock}</TableCell>
                            <TableCell>
                              <Badge
                                variant={product.status === "在售" ? "default" : "secondary"}
                                className={
                                  product.status === "在售"
                                    ? "bg-green-100 text-green-800 hover:bg-green-200"
                                    : "bg-red-100 text-red-800 hover:bg-red-200"
                                }
                              >
                                {product.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-wrap gap-1">
                                {product.tags.slice(0, 2).map((tag, index) => (
                                  <Badge
                                    key={index}
                                    variant="outline"
                                    className="bg-blue-50 text-[#0cb1d8] border-[#0cb1d8] hover:bg-blue-100 transition-colors text-xs"
                                  >
                                    {tag}
                                  </Badge>
                                ))}
                                {product.tags.length > 2 && (
                                  <Badge
                                    variant="outline"
                                    className="bg-gray-100 text-gray-600 border-gray-300 hover:bg-gray-200 transition-colors text-xs"
                                  >
                                    +{product.tags.length - 2}
                                  </Badge>
                                )}
                              </div>
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end space-x-2">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-blue-600 hover:text-blue-800 hover:bg-blue-100"
                                >
                                  <Eye className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-amber-600 hover:text-amber-800 hover:bg-amber-100"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-red-600 hover:text-red-800 hover:bg-red-100"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>上传新商品</CardTitle>
                    <Button
                      variant="outline"
                      onClick={() => setShowUploadForm(false)}
                      className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                    >
                      返回商品列表
                    </Button>
                  </div>
                  <CardDescription>填写商品信息并上传图片</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* 左侧：商品信息表单 */}
                      <div className="space-y-4">
                        <div>
                          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            商品名称 <span className="text-red-500">*</span>
                          </label>
                          <Input
                            id="name"
                            name="name"
                            value={productForm.name}
                            onChange={handleInputChange}
                            placeholder="请输入商品名称"
                            required
                          />
                        </div>

                        <div>
                          <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            商品分类 <span className="text-red-500">*</span>
                          </label>
                          <Select value={productForm.category} onValueChange={handleCategoryChange}>
                            <SelectTrigger>
                              <SelectValue placeholder="选择商品分类" />
                            </SelectTrigger>
                            <SelectContent>
                              {categories.map((category) => (
                                <SelectItem key={category} value={category}>
                                  {category}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                              价格 (¥) <span className="text-red-500">*</span>
                            </label>
                            <Input
                              id="price"
                              name="price"
                              type="number"
                              min="0"
                              step="0.01"
                              value={productForm.price}
                              onChange={handleInputChange}
                              placeholder="0.00"
                              required
                            />
                          </div>
                          <div>
                            <label htmlFor="stock" className="block text-sm font-medium text-gray-700 mb-1">
                              库存数量 <span className="text-red-500">*</span>
                            </label>
                            <Input
                              id="stock"
                              name="stock"
                              type="number"
                              min="0"
                              value={productForm.stock}
                              onChange={handleInputChange}
                              placeholder="0"
                              required
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                            商品描述
                          </label>
                          <textarea
                            id="description"
                            name="description"
                            value={productForm.description}
                            onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                            rows={4}
                            className="w-full rounded-md border border-gray-300 p-2 focus:border-[#0cb1d8] focus:ring-[#0cb1d8]"
                            placeholder="请输入商品描述..."
                          />
                        </div>
                      </div>

                      {/* 右侧：图片上传和标签生成 */}
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            商品图片 <span className="text-red-500">*</span>
                          </label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                            {!uploadedImage ? (
                              <div className="space-y-2">
                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="text-sm text-gray-600">点击上传或拖拽图片到此处</div>
                                <Input
                                  id="image-upload"
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={handleImageUpload}
                                />
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => document.getElementById("image-upload")?.click()}
                                  className="mt-2"
                                >
                                  选择图片
                                </Button>
                              </div>
                            ) : (
                              <div className="space-y-2">
                                <div className="relative w-full h-48 bg-gray-100 rounded-md overflow-hidden">
                                  <img
                                    src={uploadedImage || "/placeholder.svg"}
                                    alt="商品预览"
                                    className="w-full h-full object-contain"
                                  />
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="sm"
                                    className="absolute top-2 right-2"
                                    onClick={() => setUploadedImage(null)}
                                  >
                                    <XCircle className="h-4 w-4" />
                                  </Button>
                                </div>
                                <div className="text-sm text-gray-600">图片已上传，点击下方按钮生成标签</div>
                              </div>
                            )}
                          </div>
                        </div>

                        {uploadedImage && (
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <label className="block text-sm font-medium text-gray-700">
                                <div className="flex items-center">
                                  <Tag className="h-4 w-4 mr-1" />
                                  AI自动生成标签
                                </div>
                              </label>
                              <Button
                                type="button"
                                onClick={generateTags}
                                disabled={isGeneratingTags || generatedTags.length > 0}
                                className="bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out"
                              >
                                {isGeneratingTags ? (
                                  <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    生成中...
                                  </>
                                ) : generatedTags.length > 0 ? (
                                  <>
                                    <CheckCircle className="mr-2 h-4 w-4" />
                                    已生成
                                  </>
                                ) : (
                                  "生成标签"
                                )}
                              </Button>
                            </div>

                            {isGeneratingTags && (
                              <div className="bg-blue-50 p-4 rounded-md">
                                <div className="flex items-center justify-center space-x-2">
                                  <Loader2 className="h-5 w-5 text-[#0cb1d8] animate-spin" />
                                  <span className="text-[#0cb1d8]">AI正在分析图片并生成标签...</span>
                                </div>
                              </div>
                            )}

                            {generatedTags.length > 0 && (
                              <div className="bg-blue-50 p-4 rounded-md">
                                <div className="flex items-center mb-2">
                                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                                  <span className="text-green-600 font-medium">标签生成成功！</span>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                  {generatedTags.map((tag, index) => (
                                    <Badge
                                      key={index}
                                      variant="outline"
                                      className="bg-blue-50 text-[#0cb1d8] border-[#0cb1d8] hover:bg-blue-100 transition-colors"
                                    >
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                                <p className="text-xs text-gray-500 mt-2">
                                  这些标签将帮助买家更容易找到您的商品。您可以在保存商品后编辑这些标签。
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex justify-end space-x-2">
                      <Button type="button" variant="outline" onClick={() => setShowUploadForm(false)}>
                        取消
                      </Button>
                      <Button
                        type="submit"
                        className="bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out"
                      >
                        保存商品
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>订单管理</CardTitle>
                    <CardDescription>查看和管理您的所有订单</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-[180px] border-2 border-[#0cb1d8] text-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out">
                        <SelectValue placeholder="订单状态" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部状态</SelectItem>
                        <SelectItem value="pending-payment">待付款</SelectItem>
                        <SelectItem value="pending-shipment">待发货</SelectItem>
                        <SelectItem value="shipped">已发货</SelectItem>
                        <SelectItem value="completed">已完成</SelectItem>
                        <SelectItem value="cancelled">已取消</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="relative w-64">
                      <Input
                        type="text"
                        placeholder="搜索订单..."
                        className="pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 focus:border-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out"
                      />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {selectedOrder ? (
                  // 订单详情视图
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Button
                        variant="outline"
                        onClick={() => setSelectedOrder(null)}
                        className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        返回订单列表
                      </Button>
                      <h3 className="text-xl font-bold">
                        订单详情:{" "}
                        <span className="text-[#0cb1d8]">{orders.find((order) => order.id === selectedOrder)?.id}</span>
                      </h3>
                    </div>

                    {/* 订单信息 */}
                    {(() => {
                      const order = orders.find((o) => o.id === selectedOrder)
                      if (!order) return null

                      const statusStyle = getOrderStatusStyle(order.status)

                      return (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* 订单基本信息 */}
                          <Card className="md:col-span-2">
                            <CardHeader>
                              <CardTitle className="text-lg">订单信息</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-gray-500">订单编号</p>
                                  <p className="font-medium">{order.id}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">下单时间</p>
                                  <p className="font-medium">{order.date}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">订单状态</p>
                                  <Badge
                                    className={`${statusStyle.bg} ${statusStyle.text} ${statusStyle.hover} flex w-fit items-center`}
                                  >
                                    {statusStyle.icon}
                                    {order.status}
                                  </Badge>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">支付方式</p>
                                  <p className="font-medium">{order.payment}</p>
                                </div>
                              </div>

                              <div className="pt-4 border-t">
                                <p className="text-sm text-gray-500 mb-2">收货信息</p>
                                <div className="flex items-start">
                                  <div className="mr-3">
                                    <Avatar className="h-10 w-10">
                                      <AvatarImage
                                        src={order.customer.avatar || "/placeholder.svg"}
                                        alt={order.customer.name}
                                      />
                                      <AvatarFallback>{order.customer.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                  </div>
                                  <div>
                                    <p className="font-medium">{order.customer.name}</p>
                                    <p className="text-gray-600">{order.address}</p>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* 订单金额信息 */}
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">金额信息</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="flex justify-between">
                                <span className="text-gray-600">商品总额</span>
                                <span>¥{order.total.toFixed(2)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">运费</span>
                                <span>¥0.00</span>
                              </div>
                              <div className="flex justify-between pt-2 border-t">
                                <span className="font-medium">订单总额</span>
                                <span className="font-bold text-[#0cb1d8]">¥{order.total.toFixed(2)}</span>
                              </div>
                            </CardContent>
                            <CardFooter className="flex justify-center border-t pt-4">
                              {order.status === "待发货" && (
                                <Button className="w-full bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out">
                                  <Truck className="mr-2 h-4 w-4" />
                                  发货
                                </Button>
                              )}
                              {order.status === "待付款" && (
                                <Button
                                  variant="outline"
                                  className="w-full border-red-500 text-red-500 hover:bg-red-50"
                                >
                                  <AlertTriangle className="mr-2 h-4 w-4" />
                                  提醒付款
                                </Button>
                              )}
                            </CardFooter>
                          </Card>

                          {/* 订单商品列表 */}
                          <Card className="md:col-span-3">
                            <CardHeader>
                              <CardTitle className="text-lg">商品信息</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <Table>
                                <TableHeader>
                                  <TableRow>
                                    <TableHead className="w-[80px]">商品图片</TableHead>
                                    <TableHead>商品名称</TableHead>
                                    <TableHead className="text-right">单价</TableHead>
                                    <TableHead className="text-right">数量</TableHead>
                                    <TableHead className="text-right">小计</TableHead>
                                  </TableRow>
                                </TableHeader>
                                <TableBody>
                                  {order.items.map((item) => {
                                    const productInfo = products.find((p) => p.id === item.id)
                                    return (
                                      <TableRow key={item.id}>
                                        <TableCell>
                                          <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden">
                                            <img
                                              src={productInfo?.image || "/placeholder.svg"}
                                              alt={item.name}
                                              className="w-full h-full object-cover"
                                              onError={(e) => {
                                                e.currentTarget.src = "/placeholder.svg?text=商品图片"
                                              }}
                                            />
                                          </div>
                                        </TableCell>
                                        <TableCell className="font-medium">{item.name}</TableCell>
                                        <TableCell className="text-right">¥{item.price.toFixed(2)}</TableCell>
                                        <TableCell className="text-right">{item.quantity}</TableCell>
                                        <TableCell className="text-right font-bold">
                                          ¥{(item.price * item.quantity).toFixed(2)}
                                        </TableCell>
                                      </TableRow>
                                    )
                                  })}
                                </TableBody>
                              </Table>
                            </CardContent>
                          </Card>
                        </div>
                      )
                    })()}
                  </div>
                ) : (
                  // 订单列表视图
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>订单编号</TableHead>
                          <TableHead>客户</TableHead>
                          <TableHead>下单时间</TableHead>
                          <TableHead>订单金额</TableHead>
                          <TableHead>订单状态</TableHead>
                          <TableHead>支付方式</TableHead>
                          <TableHead className="text-right">操作</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {orders.map((order) => {
                          const statusStyle = getOrderStatusStyle(order.status)
                          return (
                            <TableRow key={order.id}>
                              <TableCell className="font-medium">{order.id}</TableCell>
                              <TableCell>
                                <div className="flex items-center">
                                  <Avatar className="h-6 w-6 mr-2">
                                    <AvatarImage
                                      src={order.customer.avatar || "/placeholder.svg"}
                                      alt={order.customer.name}
                                    />
                                    <AvatarFallback>{order.customer.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  {order.customer.name}
                                </div>
                              </TableCell>
                              <TableCell>{order.date}</TableCell>
                              <TableCell>¥{order.total.toFixed(2)}</TableCell>
                              <TableCell>
                                <Badge
                                  className={`${statusStyle.bg} ${statusStyle.text} ${statusStyle.hover} flex w-fit items-center`}
                                >
                                  {statusStyle.icon}
                                  {order.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{order.payment}</TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end space-x-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-[#0cb1d8] hover:text-[#0a9fc2] hover:bg-blue-50"
                                    onClick={() => setSelectedOrder(order.id)}
                                  >
                                    查看详情
                                  </Button>
                                  {order.status === "待发货" && (
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      className="text-green-600 hover:text-green-800 hover:bg-green-50"
                                    >
                                      发货
                                    </Button>
                                  )}
                                </div>
                              </TableCell>
                            </TableRow>
                          )
                        })}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-center">
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious href="#" />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#" isActive>
                        1
                      </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">2</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationLink href="#">3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext href="#" />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </CardFooter>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 销售趋势图 */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>销售趋势</CardTitle>
                    <Select defaultValue={timeRange} onValueChange={setTimeRange}>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="时间范围" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7days">最近7天</SelectItem>
                        <SelectItem value="30days">最近30天</SelectItem>
                        <SelectItem value="90days">最近90天</SelectItem>
                        <SelectItem value="year">今年</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="h-80">
                    <LineChart data={salesChartData} height={320} title="销售额" yAxisLabel="销售额" color="#0cb1d8" />
                  </div>
                </CardContent>
              </Card>

              {/* 分类销售占比 */}
              <Card>
                <CardHeader>
                  <CardTitle>分类销售占比</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {salesData.categorySales.map((category, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{category.category}</span>
                          <span className="text-sm text-gray-500">
                            {category.sales}件 ({category.percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]"
                            style={{ width: `${category.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 热销商品 */}
              <Card>
                <CardHeader>
                  <CardTitle>热销商品</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {salesData.topProducts.map((product, index) => (
                      <div key={index} className="flex items-center">
                        <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-[#0cb1d8] text-white rounded-full mr-3">
                          {index + 1}
                        </div>
                        <div className="flex-grow">
                          <div className="font-medium">{product.name}</div>
                          <div className="text-sm text-gray-500">
                            销量: {product.sales}件 | 收入: ¥{product.revenue.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
