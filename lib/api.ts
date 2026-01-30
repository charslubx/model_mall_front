/**
 * API服务模块
 * 该文件提供了与后端交互的各类业务接口封装示例
 */

import { http } from './axios';

/**
 * 用户相关数据类型定义
 */
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  role: string;
}

export interface LoginParams {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

/**
 * 模型相关数据类型定义
 */
export interface Model {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  tags: string[];
  images: string[];
  seller: {
    id: string;
    name: string;
  };
}

export interface ModelListParams {
  page?: number;
  pageSize?: number;
  category?: string;
  keyword?: string;
  sortBy?: string;
}

export interface PageResponse<T> {
  list: T[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * 订单相关数据类型定义
 */
export interface Order {
  id: string;
  orderNo: string;
  modelId: string;
  modelName: string;
  price: number;
  status: string;
  createdAt: string;
}

/**
 * 用户认证相关API
 */
export const authApi = {
  /**
   * 用户登录接口
   * @param params 登录参数
   * @returns 登录响应数据
   */
  login: (params: LoginParams) => {
    return http.post<LoginResponse>('/auth/login', params);
  },

  /**
   * 用户注册接口
   * @param params 注册参数
   * @returns 注册响应数据
   */
  register: (params: any) => {
    return http.post<LoginResponse>('/auth/register', params);
  },

  /**
   * 用户登出接口
   */
  logout: () => {
    return http.post('/auth/logout');
  },

  /**
   * 获取当前用户信息
   * @returns 用户信息
   */
  getCurrentUser: () => {
    return http.get<User>('/auth/user');
  },

  /**
   * 刷新访问令牌
   * @returns 新的令牌
   */
  refreshToken: () => {
    return http.post<{ token: string }>('/auth/refresh');
  },
};

/**
 * 模型相关API
 */
export const modelApi = {
  /**
   * 获取模型列表
   * @param params 查询参数
   * @returns 分页模型数据
   */
  getModelList: (params?: ModelListParams) => {
    return http.get<PageResponse<Model>>('/models', { params });
  },

  /**
   * 获取模型详情
   * @param id 模型ID
   * @returns 模型详细信息
   */
  getModelDetail: (id: string) => {
    return http.get<Model>(`/models/${id}`);
  },

  /**
   * 创建模型
   * @param data 模型数据
   * @returns 创建结果
   */
  createModel: (data: Partial<Model>) => {
    return http.post<Model>('/models', data);
  },

  /**
   * 更新模型信息
   * @param id 模型ID
   * @param data 更新数据
   * @returns 更新结果
   */
  updateModel: (id: string, data: Partial<Model>) => {
    return http.put<Model>(`/models/${id}`, data);
  },

  /**
   * 删除模型
   * @param id 模型ID
   * @returns 删除结果
   */
  deleteModel: (id: string) => {
    return http.delete(`/models/${id}`);
  },

  /**
   * 上传模型文件
   * @param file 文件对象
   * @returns 文件上传响应
   */
  uploadModelFile: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return http.upload<{ url: string }>('/models/upload', formData);
  },
};

/**
 * 订单相关API
 */
export const orderApi = {
  /**
   * 创建订单
   * @param data 订单数据
   * @returns 订单信息
   */
  createOrder: (data: { modelId: string; quantity: number }) => {
    return http.post<Order>('/orders', data);
  },

  /**
   * 获取订单列表
   * @param params 查询参数
   * @returns 订单列表
   */
  getOrderList: (params?: { page?: number; pageSize?: number; status?: string }) => {
    return http.get<PageResponse<Order>>('/orders', { params });
  },

  /**
   * 获取订单详情
   * @param id 订单ID
   * @returns 订单详细信息
   */
  getOrderDetail: (id: string) => {
    return http.get<Order>(`/orders/${id}`);
  },

  /**
   * 取消订单
   * @param id 订单ID
   * @returns 取消结果
   */
  cancelOrder: (id: string) => {
    return http.put(`/orders/${id}/cancel`);
  },
};

/**
 * 用户个人资料相关API
 */
export const userApi = {
  /**
   * 获取用户个人资料
   * @returns 用户信息
   */
  getProfile: () => {
    return http.get<User>('/user/profile');
  },

  /**
   * 更新用户个人资料
   * @param data 更新数据
   * @returns 更新结果
   */
  updateProfile: (data: Partial<User>) => {
    return http.put<User>('/user/profile', data);
  },

  /**
   * 上传用户头像
   * @param file 头像文件
   * @returns 头像URL
   */
  uploadAvatar: (file: File) => {
    const formData = new FormData();
    formData.append('avatar', file);
    return http.upload<{ url: string }>('/user/avatar', formData);
  },

  /**
   * 修改密码
   * @param data 密码数据
   * @returns 修改结果
   */
  changePassword: (data: { oldPassword: string; newPassword: string }) => {
    return http.put('/user/password', data);
  },
};

/**
 * 购物车相关API
 */
export const cartApi = {
  /**
   * 获取购物车列表
   * @returns 购物车商品列表
   */
  getCartItems: () => {
    return http.get<any[]>('/cart');
  },

  /**
   * 添加商品到购物车
   * @param modelId 模型ID
   * @returns 添加结果
   */
  addToCart: (modelId: string) => {
    return http.post('/cart', { modelId });
  },

  /**
   * 从购物车移除商品
   * @param itemId 商品项ID
   * @returns 移除结果
   */
  removeFromCart: (itemId: string) => {
    return http.delete(`/cart/${itemId}`);
  },

  /**
   * 清空购物车
   * @returns 清空结果
   */
  clearCart: () => {
    return http.delete('/cart');
  },
};

/**
 * 商家相关API
 */
export const merchantApi = {
  /**
   * 获取商家信息
   * @param id 商家ID
   * @returns 商家信息
   */
  getMerchantInfo: (id: string) => {
    return http.get<any>(`/merchants/${id}`);
  },

  /**
   * 获取商家的模型列表
   * @param id 商家ID
   * @param params 查询参数
   * @returns 模型列表
   */
  getMerchantModels: (id: string, params?: ModelListParams) => {
    return http.get<PageResponse<Model>>(`/merchants/${id}/models`, { params });
  },
};

