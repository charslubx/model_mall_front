# 商户仪表盘接口文档

## 接口概述

商户仪表盘页面顶部的数据统计卡片（商品总数、总销量、总收入）已完成前端对接，通过调用 `/api/merchant/dashboard` 接口获取实时数据。

## 前端实现状态 ✅

### 1. API 调用
```typescript
// 位置：app/merchant/page.tsx
useEffect(() => {
  const loadMerchantData = async () => {
    try {
      setLoading(true)
      const [profile, dashboard] = await Promise.all([
        merchantApi.getProfile(),
        merchantApi.getDashboard()  // 调用仪表盘接口
      ])
      setMerchantData(profile)
      setDashboardData(dashboard)
    } catch (error: any) {
      console.error('加载商户数据失败:', error)
      toast.error('加载商户数据失败', {
        description: error.response?.data?.message || error.message
      })
    } finally {
      setLoading(false)
    }
  }
  
  loadMerchantData()
}, [])
```

### 2. 数据展示
```typescript
// 商品总数
<span className="text-3xl font-bold">
  {dashboardData?.productsCount || 0}
</span>

// 总销量
<span className="text-3xl font-bold">
  {dashboardData?.salesCount || 0}
</span>

// 总收入
<span className="text-3xl font-bold">
  ¥{(dashboardData?.revenue || 0).toLocaleString("zh-CN", { 
    minimumFractionDigits: 2, 
    maximumFractionDigits: 2 
  })}
</span>
```

## 后端接口规范

### 接口地址
```
GET /api/merchant/dashboard
```

### 请求头
```
Authorization: Bearer {token}
```

### 响应数据结构
```typescript
{
  "productsCount": number,      // 商品总数
  "salesCount": number,          // 总销量
  "revenue": number,             // 总收入（单位：元）
  "ordersCount": number,         // 订单总数
  "pendingOrders": number,       // 待处理订单数
  "todaySales": number,          // 今日销售额
  "todayOrders": number          // 今日订单数
}
```

### 响应示例
```json
{
  "code": 200,
  "message": "success",
  "data": {
    "productsCount": 128,
    "salesCount": 1024,
    "revenue": 98765.43,
    "ordersCount": 856,
    "pendingOrders": 12,
    "todaySales": 3580.50,
    "todayOrders": 25
  }
}
```

### 错误响应
```json
{
  "code": 401,
  "message": "未授权访问"
}
```

```json
{
  "code": 500,
  "message": "服务器内部错误"
}
```

## 字段说明

| 字段名 | 类型 | 说明 | 是否必填 | 前端使用情况 |
|--------|------|------|----------|--------------|
| productsCount | number | 商户商品总数 | 是 | ✅ 已使用（商品总数卡片） |
| salesCount | number | 商品总销量 | 是 | ✅ 已使用（总销量卡片） |
| revenue | number | 总收入金额 | 是 | ✅ 已使用（总收入卡片） |
| ordersCount | number | 订单总数 | 是 | ⚠️ 预留字段，暂未显示 |
| pendingOrders | number | 待处理订单数 | 是 | ⚠️ 预留字段，暂未显示 |
| todaySales | number | 今日销售额 | 是 | ⚠️ 预留字段，暂未显示 |
| todayOrders | number | 今日订单数 | 是 | ⚠️ 预留字段，暂未显示 |

## 业务逻辑要求

### 1. 数据计算规则
- **productsCount**: 统计当前商户名下所有商品数量（包括在售和下架的）
- **salesCount**: 统计所有已完成订单中该商户商品的总销量
- **revenue**: 统计所有已完成订单中该商户商品的总销售额（实付金额）
- **ordersCount**: 统计该商户相关的订单总数（所有状态）
- **pendingOrders**: 统计待处理订单数（待付款 + 待发货）
- **todaySales**: 统计今日（当天00:00-23:59）的销售额
- **todayOrders**: 统计今日的订单数

### 2. 权限验证
- 需要验证请求用户是否为商户身份
- 只能查看自己的数据统计，不能查看其他商户的数据

### 3. 性能考虑
- 建议对统计数据进行缓存（如 Redis），缓存时间 5-10 分钟
- 对于大数据量场景，可以考虑异步计算并定时更新

## 测试要点

### 1. 功能测试
- [ ] 验证商品总数统计准确性
- [ ] 验证总销量统计准确性
- [ ] 验证总收入计算准确性（含小数点）
- [ ] 验证今日数据统计准确性（跨日测试）

### 2. 权限测试
- [ ] 未登录用户访问返回 401
- [ ] 非商户用户访问返回 403
- [ ] 商户只能看到自己的数据

### 3. 边界测试
- [ ] 新注册商户（无商品、无订单）数据为 0
- [ ] 大数据量商户的响应时间

## 前端错误处理

前端已实现完整的错误处理机制：

```typescript
try {
  const dashboard = await merchantApi.getDashboard()
  setDashboardData(dashboard)
} catch (error: any) {
  console.error('加载商户数据失败:', error)
  toast.error('加载商户数据失败', {
    description: error.response?.data?.message || error.message
  })
}
```

## 加载状态

前端已实现骨架屏加载状态，在数据加载期间显示友好的加载动画：

```typescript
if (loading) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <Skeleton className="h-32" />
      <Skeleton className="h-32" />
      <Skeleton className="h-32" />
    </div>
  )
}
```

## 相关接口

- `/api/merchant/profile` - 获取商户基本信息（名称、头像等）
- `/api/merchant/analytics` - 获取数据分析详情（销售趋势、分类销售等）
- `/api/merchant/products` - 获取商户商品列表
- `/api/merchant/orders` - 获取商户订单列表

## 更新日志

- 2026-01-21: 前端完成接口对接，等待后端实现
