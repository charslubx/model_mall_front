"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, User, Package, CreditCard, Settings, LogOut, Camera } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const orders = [
  {
    id: "1234",
    date: "2023-06-01",
    total: 49.98,
    status: "已送达",
    image: "/placeholder.svg?height=50&width=50&text=科幻",
  },
  {
    id: "5678",
    date: "2023-06-15",
    total: 29.99,
    status: "处理中",
    image: "/placeholder.svg?height=50&width=50&text=奇幻",
  },
  {
    id: "9012",
    date: "2023-06-30",
    total: 79.97,
    status: "已发货",
    image: "/placeholder.svg?height=50&width=50&text=车辆",
  },
]

export default function ProfilePage() {
  const [name, setName] = useState("张三")
  const [email, setEmail] = useState("zhangsan@example.com")
  const [avatar, setAvatar] = useState("/placeholder.svg?height=200&width=200&text=ZS")

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setAvatar(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <Avatar className="w-12 h-12">
                <AvatarImage src={avatar || "/placeholder.svg"} alt={name} />
                <AvatarFallback>
                  {name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
                个人中心
              </h1>
            </div>
            <Link href="/">
              <Button variant="ghost" className="text-[#0cb1d8] hover:text-[#0a9fc2] transition-colors duration-300">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回商城
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="profile" className="space-y-4">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-4 bg-white">
            <TabsTrigger value="profile" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              <User className="mr-2 h-4 w-4" />
              个人资料
            </TabsTrigger>
            <TabsTrigger value="orders" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              <Package className="mr-2 h-4 w-4" />
              订单历史
            </TabsTrigger>
            <TabsTrigger value="payment" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              <CreditCard className="mr-2 h-4 w-4" />
              支付方式
            </TabsTrigger>
            <TabsTrigger value="settings" className="data-[state=active]:bg-[#0cb1d8] data-[state=active]:text-white">
              <Settings className="mr-2 h-4 w-4" />
              设置
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>个人信息</CardTitle>
                <CardDescription>在此更新您的个人详细信息。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col items-center space-y-4">
                  <Avatar className="w-32 h-32">
                    <AvatarImage src={avatar || "/placeholder.svg"} alt={name} />
                    <AvatarFallback>
                      {name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="relative">
                    <Input
                      type="file"
                      id="avatar-upload"
                      className="hidden"
                      accept="image/*"
                      onChange={handleAvatarChange}
                    />
                    <Label
                      htmlFor="avatar-upload"
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-[#0cb1d8] text-white cursor-pointer hover:bg-[#0a9fc2] transition-colors duration-300"
                    >
                      <Camera className="h-5 w-5" />
                    </Label>
                  </div>
                </div>
                <div className="space-y-1">
                  <Label htmlFor="name">姓名</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">电子邮箱</Label>
                  <Input id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out transform hover:scale-105">
                  保存更改
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="orders">
            <Card>
              <CardHeader>
                <CardTitle>订单历史</CardTitle>
                <CardDescription>查看您过去的订单及其状态。</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="grid grid-cols-12 items-center border-b pb-4">
                      <div className="col-span-6 md:col-span-5 flex items-center space-x-4">
                        <img
                          src={order.image || "/placeholder.svg"}
                          alt={`订单 ${order.id}`}
                          className="w-12 h-12 object-cover rounded"
                        />
                        <div>
                          <p className="font-semibold">订单 #{order.id}</p>
                          <p className="text-sm text-gray-500">{order.date}</p>
                        </div>
                      </div>
                      <div className="col-span-3 md:col-span-4 text-right">
                        <p className="font-semibold">¥{order.total.toFixed(2)}</p>
                        <p className="text-sm text-gray-500">{order.status}</p>
                      </div>
                      <div className="col-span-3 flex justify-end">
                        <Link href={`/order/${order.id}`}>
                          <Button
                            size="sm"
                            variant="outline"
                            className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                          >
                            查看详情
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="payment">
            <Card>
              <CardHeader>
                <CardTitle>支付方式</CardTitle>
                <CardDescription>管理您的支付选项。</CardDescription>
              </CardHeader>
              <CardContent>
                <p>您的支付方式将显示在这里。</p>
              </CardContent>
              <CardFooter>
                <Button className="bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out transform hover:scale-105">
                  添加支付方式
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>账户设置</CardTitle>
                <CardDescription>管理您的账户偏好。</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span>邮件通知</span>
                  <Button
                    variant="outline"
                    className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                  >
                    管理
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span>修改密码</span>
                  <Button
                    variant="outline"
                    className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                  >
                    更新
                  </Button>
                </div>
                <div className="flex items-center justify-between">
                  <span>两步验证</span>
                  <Button
                    variant="outline"
                    className="border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                  >
                    启用
                  </Button>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="destructive"
                  className="bg-red-500 hover:bg-red-600 text-white transition-all duration-300 ease-in-out transform hover:scale-105"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  退出登录
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
