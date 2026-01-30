"use client"

import Link from "next/link"
import { ArrowLeft, Package, Truck, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"

// 订单详情的模拟数据
const getOrderDetails = (id: string) => {
  return {
    id,
    date: "2023-06-15",
    status: "已送达",
    total: 546.0,
    items: [
      {
        id: 1,
        name: "简约纯棉T恤",
        price: 99.0,
        quantity: 2,
        image: "/placeholder.svg?height=80&width=80&text=T恤",
      },
      {
        id: 2,
        name: "高腰阔腿牛仔裤",
        price: 159.0,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=牛仔裤",
      },
      {
        id: 3,
        name: "轻薄防晒衬衫",
        price: 129.0,
        quantity: 1,
        image: "/placeholder.svg?height=80&width=80&text=衬衫",
      },
    ],
    shipping: {
      method: "快递配送",
      address: "北京市朝阳区某某街道某某小区1号楼1单元101",
      trackingNumber: "SF1234567890",
    },
    payment: {
      method: "支付宝",
      subtotal: 486.0,
      shipping: 10.0,
      tax: 50.0,
      total: 546.0,
    },
    timeline: [
      { date: "2023-06-15 09:30", status: "订单已下", icon: Package },
      { date: "2023-06-15 10:15", status: "商品出库", icon: Truck },
      { date: "2023-06-15 18:45", status: "已送达", icon: CheckCircle },
    ],
  }
}

export default function OrderDetailsPage({ params }: { params: { id: string } }) {
  const order = getOrderDetails(params.id)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <Link href="/profile">
              <Button variant="ghost" className="text-[#0cb1d8] hover:text-[#0a9fc2] transition-colors duration-300">
                <ArrowLeft className="mr-2 h-4 w-4" />
                返回个人中心
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
              订单详情
            </h1>
            <div className="w-[100px]"></div> {/* 用于居中的占位元素 */}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 订单摘要 */}
          <div className="md:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>订单 #{order.id}</CardTitle>
                    <CardDescription>下单日期: {order.date}</CardDescription>
                  </div>
                  <Badge className="bg-[#0cb1d8]">{order.status}</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* 订单商品 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">订单商品</h3>
                    <div className="space-y-4">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex items-center space-x-4 border-b pb-4">
                          <img
                            src={item.image || "/placeholder.svg"}
                            alt={item.name}
                            className="w-16 h-16 object-cover rounded"
                          />
                          <div className="flex-grow">
                            <h4 className="font-medium">{item.name}</h4>
                            <p className="text-sm text-gray-500">数量: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">¥{item.price.toFixed(2)}</p>
                            <p className="text-sm text-gray-500">¥{(item.price * item.quantity).toFixed(2)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 订单时间线 */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4">订单进度</h3>
                    <div className="space-y-4">
                      {order.timeline.map((event, index) => (
                        <div key={index} className="flex items-start">
                          <div className="mr-4 bg-[#0cb1d8] p-2 rounded-full text-white">
                            {event.icon && <event.icon className="h-5 w-5" />}
                          </div>
                          <div>
                            <p className="font-medium">{event.status}</p>
                            <p className="text-sm text-gray-500">{event.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* 订单详情侧边栏 */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>订单摘要</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* 支付信息 */}
                  <div>
                    <h3 className="font-semibold mb-2">支付信息</h3>
                    <p className="text-sm">支付方式: {order.payment.method}</p>
                    <div className="mt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>商品小计</span>
                        <span>¥{order.payment.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>运费</span>
                        <span>¥{order.payment.shipping.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>税费</span>
                        <span>¥{order.payment.tax.toFixed(2)}</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between font-semibold">
                        <span>总计</span>
                        <span>¥{order.payment.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* 配送信息 */}
                  <div>
                    <h3 className="font-semibold mb-2">配送信息</h3>
                    <p className="text-sm">配送方式: {order.shipping.method}</p>
                    <p className="text-sm">收货地址: {order.shipping.address}</p>
                    {order.shipping.trackingNumber !== "不适用" && (
                      <p className="text-sm">物流单号: {order.shipping.trackingNumber}</p>
                    )}
                  </div>

                  {/* 操作按钮 */}
                  <div className="space-y-2">
                    <Button
                      variant="outline"
                      className="w-full border-[#0cb1d8] text-[#0cb1d8] hover:bg-[#0cb1d8] hover:text-white transition-all duration-300 ease-in-out"
                    >
                      需要帮助？
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
