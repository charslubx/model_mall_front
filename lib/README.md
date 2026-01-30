# Axios HTTP 客户端封装文档

本项目实现了一个功能完整、类型安全的axios HTTP客户端封装，用于与后端API进行高效通信。

## 文件结构

```
lib/
├── axios.ts           # axios核心封装文件
├── api.ts             # API接口定义文件
└── axios-usage.md     # 详细使用文档
```

## 快速开始

### 1. 安装依赖

```bash
pnpm add axios
```

### 2. 配置环境变量

在项目根目录创建 `.env.local` 文件：

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

### 3. 基础使用

```typescript
import { http } from '@/lib/axios';

// GET 请求
const users = await http.get('/users');

// POST 请求
const result = await http.post('/login', {
  username: 'user',
  password: 'pass123'
});
```

## 核心特性

### 自动化认证管理
系统自动从本地存储获取JWT令牌并注入请求头，当认证失效时自动重定向至登录页面，无需手动处理令牌的添加与管理逻辑。

### 统一响应处理
实现了标准化的响应数据结构处理机制，自动解析后端返回的数据格式，并基于业务状态码进行成功与失败判断。

### 分层错误处理
建立了三层错误处理架构，包括业务逻辑层错误、HTTP协议层错误以及请求配置错误，每层都有针对性的处理策略。

### TypeScript类型支持
所有接口都提供完整的TypeScript类型定义，支持泛型参数指定响应数据类型，确保开发过程中的类型安全性。

### 请求拦截机制
在请求发送前自动执行令牌注入、日志记录等操作，支持通过配置参数跳过特定请求的自动处理逻辑。

### 响应拦截机制
统一处理所有响应数据，自动进行状态码判断、错误处理以及数据提取，简化业务代码的复杂度。

## API接口定义示例

项目提供了完整的API接口封装示例，涵盖用户认证、模型管理、订单处理等多个业务模块：

```typescript
import { authApi, modelApi, orderApi } from '@/lib/api';

// 用户登录
const loginResponse = await authApi.login({
  username: 'user@example.com',
  password: 'password123'
});

// 获取模型列表
const models = await modelApi.getModelList({
  page: 1,
  pageSize: 20,
  category: 'AI模型'
});

// 创建订单
const order = await orderApi.createOrder({
  modelId: 'model-123',
  quantity: 1
});
```

## 文件上传与下载

### 文件上传实现

```typescript
import { http } from '@/lib/axios';

const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await http.upload('/upload', formData);
  return response;
};
```

### 文件下载实现

```typescript
const downloadFile = async (fileId: string) => {
  const blob = await http.download(`/files/${fileId}`);
  
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'document.pdf';
  link.click();
  window.URL.revokeObjectURL(url);
};
```

## 高级配置选项

### 跳过自动令牌注入

```typescript
const publicData = await http.get('/public/data', {
  skipAuthToken: true
});
```

### 跳过统一错误处理

```typescript
const data = await http.post('/test', payload, {
  skipErrorHandler: true
});
```

### 自定义超时时间

```typescript
const data = await http.get('/slow-endpoint', {
  timeout: 30000
});
```

### 添加自定义请求头

```typescript
const data = await http.post('/data', payload, {
  headers: {
    'X-Custom-Header': 'value'
  }
});
```

## 在Next.js中的应用

### Server Component

```typescript
import { modelApi } from '@/lib/api';

export default async function Page() {
  const models = await modelApi.getModelList();
  
  return (
    <div>
      {models.list.map(model => (
        <div key={model.id}>{model.name}</div>
      ))}
    </div>
  );
}
```

### Client Component

```typescript
'use client';

import { useState, useEffect } from 'react';
import { modelApi } from '@/lib/api';

export default function ModelList() {
  const [models, setModels] = useState([]);
  
  useEffect(() => {
    modelApi.getModelList().then(data => {
      setModels(data.list);
    });
  }, []);
  
  return (
    <div>
      {models.map(model => (
        <div key={model.id}>{model.name}</div>
      ))}
    </div>
  );
}
```

## 错误处理最佳实践

```typescript
try {
  const data = await modelApi.getModelList();
  // 处理成功响应
} catch (error: any) {
  if (error.response?.data?.code === 404) {
    console.error('资源未找到');
  } else if (error.response?.data?.code === 403) {
    console.error('权限不足');
  } else if (error.request) {
    console.error('网络连接失败');
  } else {
    console.error('请求配置错误');
  }
}
```

## 类型定义说明

### 统一响应结构

```typescript
interface ApiResponse<T> {
  code: number;      // 业务状态码
  message: string;   // 响应消息
  data: T;          // 响应数据
  timestamp?: number; // 时间戳
}
```

### 请求配置扩展

```typescript
interface RequestConfig extends AxiosRequestConfig {
  skipErrorHandler?: boolean; // 跳过错误处理
  skipAuthToken?: boolean;    // 跳过令牌注入
  params?: any;               // 查询参数
  headers?: any;              // 请求头
}
```

## 环境配置

开发环境 (`.env.local`):
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
NODE_ENV=development
```

生产环境 (`.env.production`):
```
NEXT_PUBLIC_API_BASE_URL=https://api.production.com/api
NODE_ENV=production
```

## 注意事项

1. **依赖安装**: 使用前需先执行 `pnpm add axios` 安装axios库
2. **环境变量**: 必须配置 `NEXT_PUBLIC_API_BASE_URL` 环境变量
3. **类型定义**: 建议为所有API接口定义完整的TypeScript类型
4. **令牌安全**: 生产环境需考虑更安全的令牌存储方案
5. **错误处理**: 关键业务逻辑应自行捕获并处理错误
6. **日志输出**: 生产环境会自动关闭详细日志输出
7. **超时配置**: 默认超时时间为15秒，长耗时请求需单独配置

## 贡献指南

如需扩展新的API接口，请遵循以下规范：

1. 在 `lib/api.ts` 中定义接口函数
2. 为请求和响应数据定义完整类型
3. 使用适当的HTTP方法(GET/POST/PUT/DELETE)
4. 添加详细的JSDoc注释说明
5. 处理可能的异常情况

## 更多信息

详细的使用说明和示例代码请参阅 `lib/axios-usage.md` 文档。

