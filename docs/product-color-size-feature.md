# 商品颜色和尺码功能说明

## 功能概述

已为商品创建表单添加了完整的颜色和尺码选择功能，解决了 `type mismatch for field "colors"` 错误，并满足商品多规格管理的业务需求。

## 新增功能

### 1. 颜色选择功能

#### 预定义颜色
系统预置了10种常用颜色供快速选择：
- 黑色 (#000000)
- 白色 (#FFFFFF)
- 红色 (#FF0000)
- 蓝色 (#0000FF)
- 绿色 (#00FF00)
- 黄色 (#FFFF00)
- 粉色 (#FFC0CB)
- 灰色 (#808080)
- 棕色 (#A52A2A)
- 紫色 (#800080)

#### 自定义颜色
商户可以添加自定义颜色：
- 输入颜色名称（如"天空蓝"、"玫瑰红"）
- 通过颜色选择器选择具体色值
- 点击添加按钮即可将自定义颜色加入选项

#### 颜色管理
- 支持多选：可同时选择多个颜色
- 可视化显示：每个颜色都显示对应的色块
- 快速删除：点击已选颜色上的 × 按钮即可移除

### 2. 尺码选择功能

#### 预定义尺码
系统提供标准服装尺码选项：
- XS（特小号）
- S（小号）
- M（中号）
- L（大号）
- XL（特大号）
- XXL（超大号）
- XXXL（超超大号）

#### 尺码管理
- 多选支持：可选择多个尺码
- 视觉反馈：已选尺码高亮显示
- 已选展示：底部展示所有已选尺码

## 数据结构

### 颜色数据格式（ColorOption）
```typescript
interface ColorOption {
  name: string;    // 颜色名称，如"黑色"
  value: string;   // 颜色值，如"black"
  hex: string;     // 十六进制色值，如"#000000"
}
```

### 尺码数据格式
```typescript
sizes: string[]    // 尺码数组，如["S", "M", "L"]
```

### 提交数据示例
```json
{
  "name": "纯棉T恤",
  "category": "上衣",
  "price": 99.00,
  "stock": 120,
  "description": "舒适纯棉面料",
  "images": ["https://cdn.example.com/image.jpg"],
  "tags": ["舒适", "百搭", "新品"],
  "colors": [
    {
      "name": "黑色",
      "value": "black",
      "hex": "#000000"
    },
    {
      "name": "白色",
      "value": "white",
      "hex": "#FFFFFF"
    },
    {
      "name": "天空蓝",
      "value": "sky-blue",
      "hex": "#87CEEB"
    }
  ],
  "sizes": ["S", "M", "L", "XL"]
}
```

## 使用流程

### 创建带颜色尺码的商品

1. **填写基本信息**
   - 输入商品名称、选择分类
   - 设置价格和库存
   - 填写商品描述

2. **上传商品图片**
   - 点击上传按钮选择图片
   - 等待图片上传完成

3. **选择商品颜色**
   - 方式一：点击预定义颜色按钮快速选择
   - 方式二：输入自定义颜色名称和色值，点击添加
   - 可选择多个颜色，点击 × 删除不需要的颜色

4. **选择商品尺码**
   - 点击需要的尺码按钮（可多选）
   - 已选尺码会高亮显示

5. **生成AI标签（可选）**
   - 在上传图片并选择分类后
   - 点击"生成标签"按钮

6. **提交保存**
   - 确认所有信息无误后点击"保存商品"

## 前端实现细节

### 状态管理
```typescript
// 已选颜色
const [selectedColors, setSelectedColors] = useState<Array<{
  name: string, 
  value: string, 
  hex: string
}>>([])

// 已选尺码
const [selectedSizes, setSelectedSizes] = useState<string[]>([])

// 自定义颜色输入
const [customColorName, setCustomColorName] = useState("")
const [customColorHex, setCustomColorHex] = useState("#000000")
```

### 核心函数

#### 颜色切换
```typescript
const handleColorToggle = (color: ColorOption) => {
  const isSelected = selectedColors.some(c => c.value === color.value)
  if (isSelected) {
    setSelectedColors(selectedColors.filter(c => c.value !== color.value))
  } else {
    setSelectedColors([...selectedColors, color])
  }
}
```

#### 添加自定义颜色
```typescript
const handleAddCustomColor = () => {
  if (!customColorName.trim()) {
    toast.error('请输入颜色名称')
    return
  }
  
  const customColor = {
    name: customColorName,
    value: customColorName.toLowerCase().replace(/\s+/g, '-'),
    hex: customColorHex
  }
  
  // 检查重复
  if (selectedColors.some(c => c.value === customColor.value)) {
    toast.error('该颜色已存在')
    return
  }
  
  setSelectedColors([...selectedColors, customColor])
  setCustomColorName("")
  setCustomColorHex("#000000")
  toast.success('颜色添加成功')
}
```

#### 尺码切换
```typescript
const handleSizeToggle = (size: string) => {
  if (selectedSizes.includes(size)) {
    setSelectedSizes(selectedSizes.filter(s => s !== size))
  } else {
    setSelectedSizes([...selectedSizes, size])
  }
}
```

### 表单提交
```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  
  const productData = {
    name: productForm.name,
    category: productForm.category,
    price: parseFloat(productForm.price),
    stock: parseInt(productForm.stock),
    description: productForm.description,
    images: [uploadedImageUrl],
    tags: generatedTags,
    colors: selectedColors.length > 0 ? selectedColors : undefined,
    sizes: selectedSizes.length > 0 ? selectedSizes : undefined,
  }
  
  await productApi.createProduct(productData)
}
```

## UI 设计说明

### 颜色选择区域
- 使用色块 + 文字的方式展示颜色选项
- 已选颜色使用蓝色边框和背景高亮
- 自定义颜色区域使用灰色背景区分

### 尺码选择区域
- 使用按钮式设计，符合电商习惯
- 已选尺码蓝色高亮显示
- 底部展示已选尺码的徽章列表

### 交互反馈
- 颜色/尺码切换时有过渡动画
- 添加/删除操作有 toast 提示
- 鼠标悬停时有视觉反馈

## 验证规则

### 可选字段
- 颜色和尺码都是**可选字段**
- 如果不选择，提交时这些字段为 `undefined`
- 适用于不需要规格的商品（如数码产品、书籍等）

### 必选字段保持不变
- 商品名称
- 商品分类
- 价格
- 库存
- 商品图片

## 后端接口要求

### 接受的数据格式
```typescript
{
  // ... 其他字段
  colors?: Array<{
    name: string;
    value: string;
    hex: string;
  }>;
  sizes?: string[];
}
```

### 注意事项
1. `colors` 字段类型必须匹配 `ColorOption[]` 结构
2. `sizes` 字段是字符串数组
3. 两个字段都是可选的（Optional）
4. 后端应验证颜色名称和尺码的有效性

## 扩展建议

### 未来可扩展功能
1. **尺码对照表**：添加尺码与具体尺寸的对照说明
2. **库存分配**：按颜色和尺码分别设置库存
3. **价格差异**：不同规格设置不同价格
4. **批量导入**：通过 Excel 批量导入多规格商品
5. **图片关联**：为不同颜色上传对应的商品图片

## 问题排查

### 类型不匹配错误
如果出现 `type mismatch for field "colors"` 错误：
1. 检查 colors 数组中的对象是否包含 name、value、hex 三个字段
2. 确认 hex 值格式正确（以 # 开头的十六进制颜色代码）
3. 验证后端接口是否正确解析 ColorOption 类型

### 数据未提交
如果颜色/尺码数据未正确提交：
1. 在浏览器开发者工具中查看 Network 请求
2. 检查 payload 中是否包含 colors 和 sizes 字段
3. 确认表单提交前 selectedColors 和 selectedSizes 状态有值

## 测试建议

### 功能测试
- [ ] 选择单个颜色
- [ ] 选择多个颜色
- [ ] 添加自定义颜色
- [ ] 删除已选颜色
- [ ] 选择单个尺码
- [ ] 选择多个尺码
- [ ] 取消选择尺码
- [ ] 不选择颜色和尺码提交
- [ ] 只选择颜色提交
- [ ] 只选择尺码提交
- [ ] 同时选择颜色和尺码提交

### 边界测试
- [ ] 自定义颜色名称为空
- [ ] 添加重复的颜色
- [ ] 快速连续点击颜色按钮
- [ ] 删除所有已选颜色后再添加
- [ ] 表单重置后状态清空

## 更新日志

- 2026-01-21: 添加颜色和尺码选择功能，解决类型不匹配问题
