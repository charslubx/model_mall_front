# 商品颜色管理功能 - 支持独立图片

## 设计理念

在实际的电商场景中，不同颜色的商品通常需要展示不同的实拍图片。例如：
- 红色T恤需要展示红色的商品照片
- 蓝色T恤需要展示蓝色的商品照片

因此，颜色选项不仅仅是一个简单的"色值"，而是一个完整的商品规格，包含：
- 颜色名称和色值（用于UI展示）
- 专属的商品图片
- 可选的独立库存
- 可选的独立价格

## 功能特性

### 1. 为每个颜色上传独立图片

每个颜色选项都可以上传专属的商品图片，展示该颜色的实际效果。

**使用场景：**
- 服装：不同颜色的衣服需要不同的模特照
- 数码产品：不同配色的手机壳展示不同外观
- 家居用品：不同颜色的抱枕展示不同搭配效果

### 2. 独立库存管理（可选）

可以为每个颜色设置独立的库存数量。

**使用场景：**
- 某些颜色更受欢迎，库存充足
- 某些颜色是限量版，库存较少
- 不同颜色的库存由不同供应商提供

**注意：** 如果不设置独立库存，则使用商品的默认库存。

### 3. 差异化定价（可选）

可以为特殊颜色设置不同的价格。

**使用场景：**
- 特殊配色（如玫瑰金、钛金色）价格更高
- 限量版颜色加价销售
- 成本较高的颜色定价更高

**注意：** 如果不设置独立价格，则使用商品的默认价格。

## 数据结构

### ColorOption 接口定义

```typescript
interface ColorOption {
  name: string;        // 颜色名称，如"天空蓝"
  value: string;       // 颜色标识符，如"sky-blue"
  hex: string;         // 十六进制色值，如"#87CEEB"，用于UI展示
  image?: string;      // 该颜色的商品图片URL（可选）
  stock?: number;      // 该颜色的独立库存（可选）
  price?: number;      // 该颜色的独立价格（可选）
}
```

### 提交数据示例

```json
{
  "name": "纯棉短袖T恤",
  "category": "上衣",
  "price": 99.00,
  "stock": 500,
  "description": "舒适透气的纯棉面料",
  "images": ["https://cdn.example.com/default.jpg"],
  "tags": ["舒适", "百搭", "新品"],
  "colors": [
    {
      "name": "经典黑",
      "value": "classic-black",
      "hex": "#000000",
      "image": "https://cdn.example.com/black-tshirt.jpg",
      "stock": 200
    },
    {
      "name": "纯净白",
      "value": "pure-white",
      "hex": "#FFFFFF",
      "image": "https://cdn.example.com/white-tshirt.jpg",
      "stock": 180
    },
    {
      "name": "天空蓝",
      "value": "sky-blue",
      "hex": "#87CEEB",
      "image": "https://cdn.example.com/blue-tshirt.jpg",
      "stock": 120,
      "price": 109.00
    }
  ],
  "sizes": ["S", "M", "L", "XL"]
}
```

## 用户操作流程

### 添加颜色选项

1. **点击"添加颜色"按钮**
   - 打开颜色配置模态框

2. **填写颜色信息**
   - 输入颜色名称（必填）：如"天空蓝"、"玫瑰红"
   - 选择颜色色值：可使用颜色选择器或直接输入十六进制值

3. **上传颜色图片**
   - 点击上传区域选择该颜色的商品图片
   - 支持 JPG、PNG、GIF、WebP 等格式
   - 图片会自动上传到服务器

4. **设置独立属性（可选）**
   - 库存数量：如果该颜色有独立库存，填写具体数量
   - 价格：如果该颜色价格不同，填写具体价格
   - 留空则使用商品默认值

5. **确认添加**
   - 点击"确认添加"按钮
   - 颜色选项添加到商品配置中

### 管理已添加的颜色

#### 查看颜色列表
- 每个颜色显示为一个卡片
- 包含颜色图片、名称、色值、库存、价格等信息
- 一目了然地查看所有颜色配置

#### 更新颜色图片
- 鼠标悬停在颜色图片上
- 出现上传按钮，点击可重新上传图片
- 新图片会替换原有图片

#### 删除颜色
- 点击颜色卡片右上角的删除按钮
- 确认后从列表中移除

### 快速添加常用颜色

**适用场景：** 首次添加颜色时

系统提供10种预定义颜色模板：
- 黑色、白色、红色、蓝色、绿色
- 黄色、粉色、灰色、棕色、紫色

**操作方式：**
1. 在空白状态下，底部显示快速添加按钮
2. 点击任意颜色，自动填充颜色名称和色值
3. 只需上传图片和设置其他属性即可

## UI 设计说明

### 颜色卡片布局

```
┌─────────────────────────────────────────┐
│ [图片]  [颜色名称]           [删除按钮] │
│  80px   天空蓝 ●                    ✕   │
│  ×      库存: 120 件                    │
│  80px   价格: ¥109.00                   │
└─────────────────────────────────────────┘
```

### 图片上传区域

**未上传状态：**
```
┌─────────────┐
│      ↑      │
│   上传图片   │
└─────────────┘
```

**已上传状态（鼠标悬停）：**
```
┌─────────────┐
│   [图片]    │
│   ↑ 更换    │  ← 半透明遮罩
└─────────────┘
```

### 添加颜色模态框

- 宽度：max-width: 448px (28rem)
- 背景遮罩：黑色半透明 50%
- 居中显示
- 支持 ESC 键关闭

## 前端实现细节

### 状态管理

```typescript
// 已选颜色列表（扩展结构）
const [selectedColors, setSelectedColors] = useState<Array<{
  name: string, 
  value: string, 
  hex: string,
  image?: string,
  stock?: number,
  price?: number
}>>([])

// 模态框状态
const [showColorModal, setShowColorModal] = useState(false)

// 新颜色表单
const [newColorForm, setNewColorForm] = useState({
  name: "",
  hex: "#000000",
  image: "",
  stock: "",
  price: ""
})

// 上传状态
const [colorImageUploading, setColorImageUploading] = useState<string | null>(null)
```

### 核心函数

#### 打开添加颜色模态框
```typescript
const handleOpenColorModal = (colorTemplate?: {name: string, hex: string}) => {
  if (colorTemplate) {
    // 使用预定义颜色模板
    setNewColorForm({
      ...newColorForm,
      name: colorTemplate.name,
      hex: colorTemplate.hex
    })
  }
  setShowColorModal(true)
}
```

#### 上传颜色图片
```typescript
const handleColorImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0]
  if (!file) return
  
  try {
    setColorImageUploading('new')
    const result = await uploadApi.uploadImage(file)
    setNewColorForm({
      ...newColorForm,
      image: result.url
    })
    toast.success('图片上传成功')
  } catch (error: any) {
    toast.error('图片上传失败', {
      description: error.message
    })
  } finally {
    setColorImageUploading(null)
  }
}
```

#### 添加颜色
```typescript
const handleAddColor = () => {
  if (!newColorForm.name.trim()) {
    toast.error('请输入颜色名称')
    return
  }
  
  const newColor = {
    name: newColorForm.name,
    value: newColorForm.name.toLowerCase().replace(/\s+/g, '-'),
    hex: newColorForm.hex,
    image: newColorForm.image || undefined,
    stock: newColorForm.stock ? parseInt(newColorForm.stock) : undefined,
    price: newColorForm.price ? parseFloat(newColorForm.price) : undefined
  }
  
  setSelectedColors([...selectedColors, newColor])
  handleCloseColorModal()
  toast.success('颜色添加成功')
}
```

#### 更新已有颜色的图片
```typescript
const handleUpdateColorImage = async (
  colorValue: string, 
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0]
  if (!file) return
  
  try {
    setColorImageUploading(colorValue)
    const result = await uploadApi.uploadImage(file)
    
    setSelectedColors(selectedColors.map(color => 
      color.value === colorValue 
        ? { ...color, image: result.url }
        : color
    ))
    
    toast.success('颜色图片更新成功')
  } catch (error: any) {
    toast.error('图片上传失败')
  } finally {
    setColorImageUploading(null)
  }
}
```

## 后端接口要求

### 接受的数据格式

```typescript
POST /api/products
Content-Type: application/json

{
  // ... 其他商品字段
  "colors": [
    {
      "name": string,        // 必填
      "value": string,       // 必填
      "hex": string,         // 必填
      "image": string,       // 可选
      "stock": number,       // 可选
      "price": number        // 可选
    }
  ]
}
```

### 字段验证规则

| 字段 | 类型 | 必填 | 验证规则 |
|------|------|------|----------|
| name | string | 是 | 长度 1-50 字符 |
| value | string | 是 | 长度 1-100 字符，建议使用 kebab-case |
| hex | string | 是 | 符合十六进制颜色格式 #RRGGBB |
| image | string | 否 | 有效的图片 URL |
| stock | number | 否 | 大于等于 0 的整数 |
| price | number | 否 | 大于 0 的数字，最多两位小数 |

### 业务逻辑建议

#### SKU 库存管理
- 如果颜色设置了独立库存，使用该值
- 如果没有设置，使用商品默认库存
- 在订单生成时，减少对应颜色的库存

#### 价格计算
- 如果颜色设置了独立价格，显示该价格
- 如果没有设置，显示商品默认价格
- 在订单计算时使用实际选择的颜色价格

#### 图片展示优先级
1. 如果用户选择了某个颜色，展示该颜色的专属图片
2. 如果该颜色没有专属图片，展示商品默认图片
3. 在商品列表中，默认展示第一个颜色的图片（如果有）

## 与尺码的组合

### SKU 矩阵

如果同时使用颜色和尺码，会形成 SKU 矩阵：

```
       S    M    L    XL
黑色   SKU1 SKU2 SKU3 SKU4
白色   SKU5 SKU6 SKU7 SKU8
蓝色   SKU9 SKU10 SKU11 SKU12
```

### 未来扩展方向

**完整的 SKU 管理系统：**
- 每个颜色+尺码组合独立管理
- 每个 SKU 独立设置库存和价格
- SKU 编码自动生成
- 批量导入 SKU 数据

**当前版本的限制：**
- 颜色可以设置独立库存和价格
- 尺码共享颜色的库存和价格
- 适用于大多数基础电商场景

## 最佳实践

### 图片要求

1. **尺寸建议：** 800x800 像素或更高
2. **格式建议：** JPG（文件小）或 PNG（支持透明）
3. **文件大小：** 建议不超过 2MB
4. **背景：** 纯色背景或透明背景效果更好
5. **一致性：** 所有颜色使用相同角度和光线的照片

### 颜色命名规范

**推荐方式：**
- ✅ 天空蓝、玫瑰红、经典黑
- ✅ 钛金色、玫瑰金、深空灰
- ✅ 薄荷绿、樱花粉、象牙白

**避免使用：**
- ❌ 颜色1、颜色2
- ❌ #000000、#FFFFFF
- ❌ RGB值、CMYK值

### 库存设置建议

**场景一：统一库存**
- 不设置颜色独立库存
- 所有颜色共享总库存
- 适用于小批量或预售商品

**场景二：独立库存**
- 为每个颜色设置独立库存
- 准确反映实际库存情况
- 适用于常规销售商品

### 价格设置建议

**常规商品：**
- 不设置颜色独立价格
- 所有颜色同价
- 简化定价策略

**特殊商品：**
- 为特殊颜色设置独立价格
- 如限量版、特殊工艺
- 提高产品溢价空间

## 测试要点

### 功能测试
- [ ] 添加单个颜色
- [ ] 添加多个颜色
- [ ] 为颜色上传图片
- [ ] 更新颜色图片
- [ ] 删除颜色
- [ ] 使用快速添加功能
- [ ] 设置颜色独立库存
- [ ] 设置颜色独立价格
- [ ] 不设置独立属性提交

### 边界测试
- [ ] 颜色名称为空
- [ ] 颜色名称重复
- [ ] 图片上传失败
- [ ] 图片格式不支持
- [ ] 图片文件过大
- [ ] 库存为负数
- [ ] 价格为负数
- [ ] 模态框快速连续打开关闭

### 用户体验测试
- [ ] 图片上传有加载动画
- [ ] 操作有成功/失败提示
- [ ] 颜色卡片显示完整信息
- [ ] 鼠标悬停有视觉反馈
- [ ] 模态框可用 ESC 关闭
- [ ] 删除有二次确认（toast）

## 常见问题

### Q: 为什么颜色需要上传图片？
A: 在电商场景中，用户需要看到实际颜色的效果。比如一件红色的衣服，用户想看红色穿起来是什么样子，而不是只看一个红色的色块。

### Q: 如果不上传颜色图片会怎样？
A: 系统会使用商品的默认图片。但这样用户在选择不同颜色时，看到的都是同一张图片，体验不佳。

### Q: 必须为每个颜色设置独立库存吗？
A: 不必须。如果不设置，所有颜色共享商品的默认库存。但建议设置独立库存，以便更准确地管理销售。

### Q: 颜色的 value 字段有什么用？
A: value 是颜色的唯一标识符，用于程序内部识别。name 可能会改变（如"天空蓝"改成"浅蓝色"），但 value 应该保持不变。

### Q: 可以修改已添加的颜色信息吗？
A: 当前版本只支持更新颜色图片。如需修改其他信息，需要删除后重新添加。未来版本会增加完整的编辑功能。

## 更新日志

- 2026-01-21: 重新设计颜色管理功能，支持为每个颜色上传独立图片、设置独立库存和价格
