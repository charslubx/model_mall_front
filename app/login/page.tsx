"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Lock, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LoginPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loginType, setLoginType] = useState<"customer" | "merchant">("customer")

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // 模拟登录请求
    setTimeout(() => {
      setLoading(false)

      // 根据用户类型跳转到不同页面
      if (loginType === "customer") {
        router.push("/")
      } else if (loginType === "merchant") {
        router.push("/merchant")
      }
    }, 1500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0cb1d8] to-[#0a9fc2] rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">衣</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
            智能服饰商城
          </h1>
          <p className="text-gray-500 mt-1">登录您的账户以继续</p>
        </div>

        <Card className="border-none shadow-lg">
          <CardHeader className="pb-4">
            <Tabs defaultValue="customer" className="w-full" onValueChange={(value) => setLoginType(value as any)}>
              <TabsList className="grid grid-cols-2 w-full">
                <TabsTrigger value="customer">客户</TabsTrigger>
                <TabsTrigger value="merchant">商家</TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">邮箱</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input id="email" placeholder="请输入您的邮箱" className="pl-10" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">密码</Label>
                    <Link href="/forgot-password" className="text-sm text-[#0cb1d8] hover:text-[#0a9fc2]">
                      忘记密码?
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="请输入您的密码"
                      className="pl-10"
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" />
                  <Label htmlFor="remember" className="text-sm font-normal">
                    记住我
                  </Label>
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2] hover:from-[#0a9fc2] hover:to-[#0cb1d8] text-white transition-all duration-300 ease-in-out"
                  disabled={loading}
                >
                  {loading ? "登录中..." : "登录"}
                </Button>
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-center pt-0">
            <div className="text-center text-sm text-gray-500 mt-4">
              还没有账户?{" "}
              <Link href="/register" className="text-[#0cb1d8] hover:text-[#0a9fc2] font-medium">
                立即注册
              </Link>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
