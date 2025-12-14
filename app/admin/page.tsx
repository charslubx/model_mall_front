"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Users,
  ShoppingBag,
  Settings,
  LogOut,
  Search,
  Ban,
  CheckCircle,
  DollarSign,
  Package,
  UserCheck,
  Store,
  User,
  Calendar,
  Clock,
  ArrowLeft,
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
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { LineChart } from "@/components/ui/line-chart"

// 模拟系统数据
const systemData = {
  totalUsers: 2568,
  totalMerchants: 156,
  totalCustomers: 2412,
  totalOrders: 15689,
  totalRevenue: 1256789.45,
  totalProducts: 8754,
}

// 模拟用户数据
const users = [
  {
    id: "u1",
    name: "张三",
    email: "zhangsan@example.com",
    type: "客户",
    status: "正常",
    registerDate: "2023-01-15",
    lastLogin: "2023-05-17 14:30",
    avatar: "/placeholder.svg?text=张三",
  },
  {
    id: "u2",
    name: "李四",
    email: "lisi@example.com",
    type: "客户",
    status: "正常",
    registerDate: "2023-02-20",
    lastLogin: "2023-05-16 09:45",
    avatar: "/placeholder.svg?text=李四",
  },
  {
    id: "u3",
    name: "王五",
    email: "wangwu@example.com",
    type: "客户",
    status: "禁用",
    registerDate: "2023-03-10",
    lastLogin: "2023-04-25 16:20",
    avatar: "/placeholder.svg?text=王五",
  },
  {
    id: "m1",
    name: "时尚优选",
    email: "fashion@example.com",
    type: "商户",
    status: "正常",
    registerDate: "2022-12-05",
    lastLogin: "2023-05-17 10:15",
    avatar: "/placeholder.svg?text=时尚",
  },
  {
    id: "m2",
    name: "潮流服饰",
    email: "trendy@example.com",
    type: "商户",
    status: "正常",
    registerDate: "2023-01-08",
    lastLogin: "2023-05-16 11:30",
    avatar: "/placeholder.svg?text=潮流",
  },
]

// 模拟标签数据
const tagAnalytics = {
  topTags: [
    { name: "舒适", count: 1245, percentage: 18 },
    { name: "时尚", count: 1120, percentage: 16 },
    { name: "百搭", count: 980, percentage: 14 },
    { name: "休闲", count: 865, percentage: 12 },
    { name: "新品", count: 750, percentage: 11 },
    { name: "热卖", count: 680, percentage: 10 },
    { name: "简约", count: 520, percentage: 7 },
    { name: "其他", count: 840, percentage: 12 },
  ],
  tagsByCategory: [
    { category: "上衣", topTags: ["舒适", "透气", "百搭", "简约"] },
    { category: "裤装", topTags: ["修身", "显瘦", "百搭", "时尚"] },
    { category: "裙装", topTags: ["优雅", "女神", "百搭", "时尚"] },
    { category: "外套", topTags: ["保暖", "时尚", "百搭", "休闲"] },
    { category: "鞋履", topTags: ["舒适", "百搭", "时尚", "耐磨"] },
  ],
  tagGrowth: [
    { name: "新品", growth: 25 },
    { name: "时尚", growth: 15 },
    { name: "舒适", growth: 10 },
    { name: "百搭", growth: 8 },
    { name: "简约", growth: 5 },
  ],
}

// 模拟订单分析数据
const orderAnalytics = {
  ordersByStatus: [
    { status: "已完成", count: 9845, percentage: 62 },
    { status: "已发货", count: 2568, percentage: 16 },
    { status: "待发货", count: 1256, percentage: 8 },
    { status: "待付款", count: 1100, percentage: 7 },
    { status: "已取消", count: 920, percentage: 6 },
  ],
  ordersByPayment: [
    { method: "支付宝", count: 7845, percentage: 50 },
    { method: "微信支付", count: 6258, percentage: 40 },
    { method: "银联", count: 1256, percentage: 8 },
    { method: "其他", count: 330, percentage: 2 },
  ],
  recentSales: [
    { date: "05-11", sales: 125689 },
    { date: "05-12", sales: 138456 },
    { date: "05-13", sales: 142789 },
    { date: "05-14", sales: 156234 },
    { date: "05-15", sales: 168975 },
    { date: "05-16", sales: 159876 },
    { date: "05-17", sales: 172345 },
  ],
  topCategories: [
    { category: "上衣", sales: 456789, percentage: 36 },
    { category: "裤装", sales: 325678, percentage: 26 },
    { category: "裙装", sales: 198765, percentage: 16 },
    { category: "外套", sales: 156789, percentage: 12 },
    { category: "鞋履", sales: 98765, percentage: 8 },
    { category: "配饰", sales: 25678, percentage: 2 },
  ],
}

// 模拟用户增长数据
const userGrowth = [
  { date: "05-11", customers: 45, merchants: 3 },
  { date: "05-12", customers: 52, merchants: 2 },
  { date: "05-13", customers: 48, merchants: 4 },
  { date: "05-14", customers: 61, merchants: 3 },
  { date: "05-15", customers: 58, merchants: 5 },
  { date: "05-16", customers: 64, merchants: 2 },
  { date: "05-17", customers: 72, merchants: 6 },
]

// 将数据转换为LineChart组件所需的格式
const salesChartData = orderAnalytics.recentSales.map((item) => ({
  label: item.date,
  value: item.sales,
}))

// 准备用户增长趋势的折线图数据
const userGrowthChartData = userGrowth.map((item) => ({
  label: item.date,
  customers: item.customers,
  merchants: item.merchants,
}))

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [selectedUser, setSelectedUser] = useState<string | null>(null)
  const [timeRange, setTimeRange] = useState("7days")

  // 获取用户状态对应的样式
  const getUserStatusStyle = (status: string) => {
    switch (status) {
      case "正常":
        return {
          bg: "bg-green-100",
          text: "text-green-800",
          hover: "hover:bg-green-200",
          icon: <CheckCircle className="h-4 w-4 mr-1" />,
        }
      case "禁用":
        return {
          bg: "bg-red-100",
          text: "text-red-800",
          hover: "hover:bg-red-200",
          icon: <Ban className="h-4 w-4 mr-1" />,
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

  // 切换用户状态
  const toggleUserStatus = (userId: string) => {
    // 在实际应用中，这里应该调用API来更改用户状态
    console.log(`切换用户 ${userId} 的状态`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 管理员顶部导航 */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#0cb1d8] to-[#0a9fc2] rounded-full flex items-center justify-center">
                <Settings className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
                  系统管理后台
                </h1>
                <p className="text-gray-500 text-sm">超级管理员</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" className="text-[#0cb1d8] hover:text-[#0a9fc2] transition-colors duration-300">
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
        {/* 系统数据概览 */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">总用户数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Users className="h-6 w-6 text-[#0cb1d8] mr-2" />
                <span className="text-2xl font-bold">{systemData.totalUsers.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">商户数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Store className="h-6 w-6 text-[#0cb1d8] mr-2" />
                <span className="text-2xl font-bold">{systemData.totalMerchants.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">客户数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <User className="h-6 w-6 text-[#0cb1d8] mr-2" />
                <span className="text-2xl font-bold">{systemData.totalCustomers.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">总订单数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <ShoppingBag className="h-6 w-6 text-[#0cb1d8] mr-2" />
                <span className="text-2xl font-bold">{systemData.totalOrders.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">总商品数</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Package className="h-6 w-6 text-[#0cb1d8] mr-2" />
                <span className="text-2xl font-bold">{systemData.totalProducts.toLocaleString()}</span>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">总收入</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <DollarSign className="h-6 w-6 text-[#0cb1d8] mr-2" />
                <span className="text-2xl font-bold">
                  ¥{systemData.totalRevenue.toLocaleString("zh-CN", { maximumFractionDigits: 0 })}
                </span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 主要内容区域 */}
        <Tabs defaultValue="dashboard" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="dashboard" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              系统概览
            </TabsTrigger>
            <TabsTrigger value="users" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              用户管理
            </TabsTrigger>
            <TabsTrigger value="tags" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              标签分析
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              订单分析
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 销售趋势图 */}
              <Card className="md:col-span-2">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>系统销售趋势</CardTitle>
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

              {/* 用户增长趋势 */}
              <Card>
                <CardHeader>
                  <CardTitle>用户增长趋势</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-60">
                    <LineChart
                      data={userGrowthChartData.map((item) => ({
                        label: item.label,
                        value: item.customers,
                      }))}
                      height={240}
                      title="客户"
                      yAxisLabel="用户数"
                      color="#0cb1d8"
                      secondaryData={userGrowthChartData.map((item) => ({
                        label: item.label,
                        value: item.merchants,
                      }))}
                      secondaryTitle="商户"
                      secondaryColor="#0a9fc2"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* 销售分类占比 */}
              <Card>
                <CardHeader>
                  <CardTitle>销售分类占比</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orderAnalytics.topCategories.map((category, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{category.category}</span>
                          <span className="text-sm text-gray-500">
                            ¥{(category.sales / 1000).toFixed(0)}k ({category.percentage}%)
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
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>用户管理</CardTitle>
                    <CardDescription>查看和管理系统中的所有用户</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Select defaultValue="all">
                      <SelectTrigger className="w-[180px] border-2 border-[#0cb1d8] text-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out">
                        <SelectValue placeholder="用户类型" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">全部用户</SelectItem>
                        <SelectItem value="customer">客户</SelectItem>
                        <SelectItem value="merchant">商户</SelectItem>
                      </SelectContent>
                    </Select>
                    <div className="relative w-64">
                      <Input
                        type="text"
                        placeholder="搜索用户..."
                        className="pl-10 pr-4 py-2 rounded-full border-2 border-gray-200 focus:border-[#0cb1d8] focus:ring-[#0cb1d8] transition-all duration-300 ease-in-out"
                      />
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {selectedUser ? (
                  // 用户详情视图
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <Button
                        variant="outline"
                        onClick={() => setSelectedUser(null)}
                        className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                      >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        返回用户列表
                      </Button>
                      <h3 className="text-xl font-bold">
                        用户详情:{" "}
                        <span className="text-[#0cb1d8]">{users.find((user) => user.id === selectedUser)?.name}</span>
                      </h3>
                    </div>

                    {/* 用户信息 */}
                    {(() => {
                      const user = users.find((u) => u.id === selectedUser)
                      if (!user) return null

                      const statusStyle = getUserStatusStyle(user.status)

                      return (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* 用户基本信息 */}
                          <Card className="md:col-span-2">
                            <CardHeader>
                              <CardTitle className="text-lg">用户信息</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="flex items-center space-x-4">
                                <Avatar className="h-20 w-20">
                                  <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                  <h3 className="text-xl font-bold">{user.name}</h3>
                                  <p className="text-gray-500">{user.email}</p>
                                  <div className="flex items-center mt-2">
                                    <Badge
                                      className={`${statusStyle.bg} ${statusStyle.text} ${statusStyle.hover} flex items-center mr-2`}
                                    >
                                      {statusStyle.icon}
                                      {user.status}
                                    </Badge>
                                    <Badge variant="outline" className="bg-gray-100">
                                      {user.type}
                                    </Badge>
                                  </div>
                                </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                                <div>
                                  <p className="text-sm text-gray-500">注册日期</p>
                                  <p className="font-medium">{user.registerDate}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-500">最后登录</p>
                                  <p className="font-medium">{user.lastLogin}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* 用户操作 */}
                          <Card>
                            <CardHeader>
                              <CardTitle className="text-lg">用户操作</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                              <div className="flex items-center justify-between">
                                <span className="font-medium">用户状态</span>
                                <div className="flex items-center space-x-2">
                                  <Switch
                                    id="user-status"
                                    checked={user.status === "正常"}
                                    onCheckedChange={() => toggleUserStatus(user.id)}
                                  />
                                  <Label htmlFor="user-status">{user.status === "正常" ? "正常" : "禁用"}</Label>
                                </div>
                              </div>

                              <div className="pt-4 border-t">
                                <Button
                                  variant="outline"
                                  className={`w-full ${
                                    user.status === "正常"
                                      ? "border-red-500 text-red-500 hover:bg-red-50"
                                      : "border-green-500 text-green-500 hover:bg-green-50"
                                  }`}
                                  onClick={() => toggleUserStatus(user.id)}
                                >
                                  {user.status === "正常" ? (
                                    <>
                                      <Ban className="mr-2 h-4 w-4" />
                                      禁用用户
                                    </>
                                  ) : (
                                    <>
                                      <UserCheck className="mr-2 h-4 w-4" />
                                      解除禁用
                                    </>
                                  )}
                                </Button>
                              </div>
                            </CardContent>
                          </Card>

                          {/* 用户活动记录 */}
                          <Card className="md:col-span-3">
                            <CardHeader>
                              <CardTitle className="text-lg">活动记录</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-4">
                                <div className="flex items-center">
                                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                                    <Clock className="h-5 w-5 text-blue-600" />
                                  </div>
                                  <div>
                                    <p className="font-medium">用户登录</p>
                                    <p className="text-sm text-gray-500">{user.lastLogin}</p>
                                  </div>
                                </div>
                                <div className="flex items-center">
                                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                    <Calendar className="h-5 w-5 text-green-600" />
                                  </div>
                                  <div>
                                    <p className="font-medium">用户注册</p>
                                    <p className="text-sm text-gray-500">{user.registerDate}</p>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      )
                    })()}
                  </div>
                ) : (
                  // 用户列表视图
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>用户</TableHead>
                          <TableHead>邮箱</TableHead>
                          <TableHead>类型</TableHead>
                          <TableHead>状态</TableHead>
                          <TableHead>注册日期</TableHead>
                          <TableHead>最后登录</TableHead>
                          <TableHead className="text-right">操作</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {users.map((user) => {
                          const statusStyle = getUserStatusStyle(user.status)
                          return (
                            <TableRow key={user.id}>
                              <TableCell>
                                <div className="flex items-center">
                                  <Avatar className="h-8 w-8 mr-2">
                                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  <span className="font-medium">{user.name}</span>
                                </div>
                              </TableCell>
                              <TableCell>{user.email}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="bg-gray-100">
                                  {user.type}
                                </Badge>
                              </TableCell>
                              <TableCell>
                                <Badge
                                  className={`${statusStyle.bg} ${statusStyle.text} ${statusStyle.hover} flex w-fit items-center`}
                                >
                                  {statusStyle.icon}
                                  {user.status}
                                </Badge>
                              </TableCell>
                              <TableCell>{user.registerDate}</TableCell>
                              <TableCell>{user.lastLogin}</TableCell>
                              <TableCell className="text-right">
                                <div className="flex justify-end space-x-2">
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="text-[#0cb1d8] hover:text-[#0a9fc2] hover:bg-blue-50"
                                    onClick={() => setSelectedUser(user.id)}
                                  >
                                    查看详情
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className={
                                      user.status === "正常"
                                        ? "text-red-600 hover:text-red-800 hover:bg-red-50"
                                        : "text-green-600 hover:text-green-800 hover:bg-green-50"
                                    }
                                    onClick={() => toggleUserStatus(user.id)}
                                  >
                                    {user.status === "正常" ? "禁用" : "解禁"}
                                  </Button>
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

          <TabsContent value="tags">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 热门标签分布 */}
              <Card>
                <CardHeader>
                  <CardTitle>热门标签分布</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tagAnalytics.topTags.map((tag, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{tag.name}</span>
                          <span className="text-sm text-gray-500">
                            {tag.count} ({tag.percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]"
                            style={{ width: `${tag.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 标签增长趋势 */}
              <Card>
                <CardHeader>
                  <CardTitle>标签增长趋势</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tagAnalytics.tagGrowth.map((tag, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{tag.name}</span>
                          <span className="text-sm text-green-500">+{tag.growth}%</span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-green-400 to-green-500"
                            style={{ width: `${tag.growth * 4}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 分类标签分布 */}
              <Card className="md:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base"></CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {tagAnalytics.tagsByCategory.map((category, index) => (
                      <Card key={index} className="border shadow-sm">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base">{category.category}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="flex flex-wrap gap-2">
                            {category.topTags.map((tag, tagIndex) => (
                              <Badge
                                key={tagIndex}
                                variant="outline"
                                className="bg-blue-50 text-[#0cb1d8] border-[#0cb1d8]"
                              >
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="orders">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 订单状态分布 */}
              <Card>
                <CardHeader>
                  <CardTitle>订单状态分布</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orderAnalytics.ordersByStatus.map((status, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{status.status}</span>
                          <span className="text-sm text-gray-500">
                            {status.count} ({status.percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]"
                            style={{ width: `${status.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* 支付方式分布 */}
              <Card>
                <CardHeader>
                  <CardTitle>支付方式分布</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orderAnalytics.ordersByPayment.map((payment, index) => (
                      <div key={index}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium">{payment.method}</span>
                          <span className="text-sm text-gray-500">
                            {payment.count} ({payment.percentage}%)
                          </span>
                        </div>
                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-400 to-purple-500"
                            style={{ width: `${payment.percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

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
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
