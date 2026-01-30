# Axios 封装使用说明文档

本文档详细阐述了项目中axios HTTP客户端的封装架构与使用方法。

## 核心架构设计

### 1. 基础配置

axios实例通过环境变量进行基础URL配置，支持开发与生产环境的灵活切换：

```typescript
// 在 .env.local 文件中配置
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api
```

### 2. 拦截器机制

#### 请求拦截器
请求拦截器自动完成以下功能处理流程：
- 从本地存储中提取认证令牌并注入请求头部
- 在开发环境下输出详细的请求日志信息
- 支持通过配置选项跳过特定请求的令牌注入

#### 响应拦截器
响应拦截器实现统一的响应处理逻辑：
- 基于业务状态码进行成功与失败判断
- 自动处理认证失效等常见业务异常场景
- 网络层面错误的统一捕获与处理机制

### 3. 错误处理体系

实现了分层的错误处理架构：
- **业务错误层**：处理后端返回的业务逻辑错误码
- **网络错误层**：处理HTTP协议层面的各类异常状态
- **配置错误层**：捕获请求配置阶段的参数错误

## 基础使用方法

### GET 请求示例

```typescript
import { http } from '@/lib/axios';

// 简单GET请求
const data = await http.get('/api/users');

// 携带查询参数的GET请求
const users = await http.get('/api/users', {
  params: { page: 1, pageSize: 10 }
});
```

### POST 请求示例

```typescript
// 提交JSON数据
const result = await http.post('/api/login', {
  username: 'user@example.com',
  password: 'password123'
});

// 跳过错误处理器的特殊请求
const data = await http.post('/api/test', payload, {
  skipErrorHandler: true
});
```

### 文件上传操作

```typescript
const handleFileUpload = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await http.upload('/api/upload', formData);
  return response;
};
```

### 文件下载操作

```typescript
const downloadFile = async (fileId: string) => {
  const blob = await http.download(`/api/files/${fileId}`);
  
  // 创建下载链接并触发下载
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'filename.pdf';
  link.click();
  window.URL.revokeObjectURL(url);
};
```

## 在组件中的应用

### React Server Component 使用示例

```typescript
import { modelApi } from '@/lib/api';

export default async function ModelsPage() {
  const models = await modelApi.getModelList({
    page: 1,
    pageSize: 20
  });
  
  return (
    <div>
      {models.list.map(model => (
        <div key={model.id}>{model.name}</div>
      ))}
    </div>
  );
}
```

### Client Component 使用示例

```typescript
'use client';

import { useState, useEffect } from 'react';
import { modelApi } from '@/lib/api';

export default function ModelList() {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    const fetchModels = async () => {
      try {
        const data = await modelApi.getModelList();
        setModels(data.list);
      } catch (error) {
        console.error('获取模型列表失败:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchModels();
  }, []);
  
  if (loading) return <div>加载中...</div>;
  
  return (
    <div>
      {models.map(model => (
        <div key={model.id}>{model.name}</div>
      ))}
    </div>
  );
}
```

### 表单提交处理示例

```typescript
'use client';

import { useState } from 'react';
import { authApi } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await authApi.login(formData);
      
      // 存储认证令牌
      localStorage.setItem('token', response.token);
      
      // 跳转到主页
      router.push('/');
    } catch (error) {
      console.error('登录失败:', error);
    }
  };
  
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={formData.username}
        onChange={e => setFormData({...formData, username: e.target.value})}
      />
      <input
        type="password"
        value={formData.password}
        onChange={e => setFormData({...formData, password: e.target.value})}
      />
      <button type="submit">登录</button>
    </form>
  );
}
```

## 高级配置选项

### 自定义请求配置

```typescript
// 跳过自动添加认证令牌
const publicData = await http.get('/api/public', {
  skipAuthToken: true
});

// 跳过统一错误处理
const data = await http.post('/api/test', payload, {
  skipErrorHandler: true
});

// 设置自定义超时时间
const data = await http.get('/api/slow-endpoint', {
  timeout: 30000
});

// 添加自定义请求头
const data = await http.post('/api/data', payload, {
  headers: {
    'X-Custom-Header': 'custom-value'
  }
});
```

### TypeScript 类型支持

```typescript
// 定义响应数据类型
interface UserProfile {
  id: string;
  name: string;
  email: string;
}

// 使用泛型指定返回类型
const profile = await http.get<UserProfile>('/api/profile');
// profile 的类型为 UserProfile

// API 函数中的类型定义
export const getUserById = (id: string) => {
  return http.get<UserProfile>(`/api/users/${id}`);
};
```

## 认证机制

### 令牌管理流程

系统实现了基于JWT的认证机制，其工作流程如下：

1. 用户登录成功后，系统将访问令牌存储至本地存储空间
2. 请求拦截器自动从本地存储提取令牌并添加至请求头部
3. 当服务器返回401未授权状态时，系统自动清除本地令牌并重定向至登录页面

```typescript
// 登录处理
const login = async (credentials) => {
  const response = await authApi.login(credentials);
  localStorage.setItem('token', response.token);
};

// 登出处理
const logout = async () => {
  await authApi.logout();
  localStorage.removeItem('token');
  router.push('/login');
};

// 检查认证状态
const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};
```

## 错误处理最佳实践

```typescript
const fetchData = async () => {
  try {
    const data = await modelApi.getModelList();
    // 处理成功响应
    return data;
  } catch (error: any) {
    // 业务逻辑错误
    if (error.response?.data?.code) {
      const errorCode = error.response.data.code;
      switch(errorCode) {
        case 404:
          console.error('资源未找到');
          break;
        case 403:
          console.error('权限不足');
          break;
        default:
          console.error('请求失败:', error.response.data.message);
      }
    }
    // 网络错误
    else if (error.request) {
      console.error('网络连接失败');
    }
    // 其他错误
    else {
      console.error('请求配置错误:', error.message);
    }
    
    throw error; // 向上层传递错误
  }
};
```

## 环境配置说明

创建 `.env.local` 文件并配置以下环境变量：

```bash
# API 基础地址
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080/api

# 开发环境
NODE_ENV=development
```

对于生产环境，创建 `.env.production` 文件：

```bash
# 生产环境 API 地址
NEXT_PUBLIC_API_BASE_URL=https://api.production.com/api

# 生产环境标识
NODE_ENV=production
```

## 注意事项

1. 所有API请求应当定义在 `lib/api.ts` 文件中，保持代码组织的规范性与可维护性
2. 使用TypeScript类型定义确保类型安全性，避免运行时类型错误
3. 敏感信息如访问令牌应当存储在安全的存储介质中，避免XSS攻击风险
4. 在服务端组件中使用API时需注意Next.js的缓存策略配置
5. 生产环境中应当关闭详细的请求日志输出，避免信息泄露
6. 文件上传操作需要注意文件大小限制与格式验证
7. 长时间运行的请求应当设置合理的超时时间参数

