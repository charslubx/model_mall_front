import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

/**
 * 统一响应数据结构接口定义
 */
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  timestamp?: number;
}

/**
 * 请求配置扩展接口
 */
export interface RequestConfig extends AxiosRequestConfig {
  skipErrorHandler?: boolean; // 是否跳过统一错误处理
  skipAuthToken?: boolean;    // 是否跳过自动添加认证token
  params?: any;               // 查询参数
  headers?: any;              // 请求头
}

/**
 * Axios实例配置常量定义
 */
const API_CONFIG = {
  baseURL: (typeof process !== 'undefined' ? process.env.NEXT_PUBLIC_API_BASE_URL : undefined) || 'http://localhost:8080/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
} as const;

/**
 * 创建axios实例并配置基础参数
 */
const axiosInstance: AxiosInstance = axios.create(API_CONFIG);

/**
 * 请求拦截器实现
 * 用于在请求发送前进行统一处理，包括添加认证令牌、请求日志记录等
 */
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const customConfig = config as RequestConfig;
    
    // 从本地存储中获取认证令牌并添加到请求头
    if (!customConfig.skipAuthToken) {
      const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    // 开发环境下输出请求信息便于调试
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log('📤 发送请求:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        params: config.params,
        data: config.data,
      });
    }

    return config;
  },
  (error: any) => {
    console.error('❌ 请求拦截器错误:', error);
    return Promise.reject(error);
  }
);

/**
 * 响应拦截器实现
 * 用于统一处理响应数据、错误码判断和异常情况处理
 */
axiosInstance.interceptors.response.use(
  (response: AxiosResponse<ApiResponse>) => {
    const { data, config } = response;
    const customConfig = config as RequestConfig;

    // 开发环境下输出响应信息
    if (typeof process !== 'undefined' && process.env.NODE_ENV === 'development') {
      console.log('📥 接收响应:', {
        url: config.url,
        status: response.status,
        data: data,
      });
    }

    // 根据业务状态码进行判断和处理
    if (data.code === 0 || data.code === 200) {
      return response;
    }

    // 业务错误处理
    if (!customConfig.skipErrorHandler) {
      handleBusinessError(data.code, data.message);
    }

    return Promise.reject(new Error(data.message || '请求失败'));
  },
  (error: any) => {
    const customConfig = error.config as RequestConfig;
    
    // 统一错误处理
    if (!customConfig?.skipErrorHandler) {
      handleNetworkError(error);
    }

    return Promise.reject(error);
  }
);

/**
 * 业务错误码处理函数
 * @param code 错误码
 * @param message 错误信息
 */
function handleBusinessError(code: number, message: string) {
  switch (code) {
    case 401:
      // 未授权，清除本地令牌并跳转到登录页面
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      console.error('🔐 认证失败，请重新登录');
      break;
    case 403:
      console.error('🚫 权限不足，无法访问该资源');
      break;
    case 404:
      console.error('🔍 请求的资源不存在');
      break;
    case 500:
      console.error('💥 服务器内部错误');
      break;
    default:
      console.error(`⚠️ 业务错误 [${code}]:`, message);
  }
}

/**
 * 网络错误处理函数
 * @param error axios错误对象
 */
function handleNetworkError(error: any) {
  if (error.response) {
    // 服务器返回了错误状态码
    const { status, data } = error.response;
    switch (status) {
      case 400:
        console.error('❌ 请求参数错误:', data?.message);
        break;
      case 401:
        console.error('🔐 未授权，请登录');
        if (typeof window !== 'undefined') {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }
        break;
      case 403:
        console.error('🚫 禁止访问');
        break;
      case 404:
        console.error('🔍 请求地址不存在');
        break;
      case 500:
        console.error('💥 服务器错误');
        break;
      case 502:
        console.error('🔌 网关错误');
        break;
      case 503:
        console.error('⏸️ 服务不可用');
        break;
      default:
        console.error(`⚠️ HTTP错误 [${status}]:`, data?.message || error.message);
    }
  } else if (error.request) {
    // 请求已发出但没有收到响应
    console.error('📡 网络连接失败，请检查网络设置');
  } else {
    // 请求配置出错
    console.error('⚙️ 请求配置错误:', error.message);
  }
}

/**
 * 封装的HTTP请求方法集合
 */
export const http = {
  /**
   * GET请求方法
   * @param url 请求地址
   * @param config 请求配置
   * @returns Promise<T>
   */
  get: <T = any>(url: string, config?: RequestConfig): Promise<T> => {
    return axiosInstance.get<ApiResponse<T>>(url, config).then((res: AxiosResponse<ApiResponse<T>>) => res.data.data);
  },

  /**
   * POST请求方法
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns Promise<T>
   */
  post: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> => {
    return axiosInstance.post<ApiResponse<T>>(url, data, config).then((res: AxiosResponse<ApiResponse<T>>) => res.data.data);
  },

  /**
   * PUT请求方法
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns Promise<T>
   */
  put: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> => {
    return axiosInstance.put<ApiResponse<T>>(url, data, config).then((res: AxiosResponse<ApiResponse<T>>) => res.data.data);
  },

  /**
   * DELETE请求方法
   * @param url 请求地址
   * @param config 请求配置
   * @returns Promise<T>
   */
  delete: <T = any>(url: string, config?: RequestConfig): Promise<T> => {
    return axiosInstance.delete<ApiResponse<T>>(url, config).then((res: AxiosResponse<ApiResponse<T>>) => res.data.data);
  },

  /**
   * PATCH请求方法
   * @param url 请求地址
   * @param data 请求数据
   * @param config 请求配置
   * @returns Promise<T>
   */
  patch: <T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> => {
    return axiosInstance.patch<ApiResponse<T>>(url, data, config).then((res: AxiosResponse<ApiResponse<T>>) => res.data.data);
  },

  /**
   * 上传文件方法
   * @param url 请求地址
   * @param formData 表单数据
   * @param config 请求配置
   * @returns Promise<T>
   */
  upload: <T = any>(url: string, formData: FormData, config?: RequestConfig): Promise<T> => {
    return axiosInstance.post<ApiResponse<T>>(url, formData, {
      ...config,
      headers: {
        'Content-Type': 'multipart/form-data',
        ...(config?.headers || {}),
      },
    } as RequestConfig).then((res: AxiosResponse<ApiResponse<T>>) => res.data.data);
  },

  /**
   * 下载文件方法
   * @param url 请求地址
   * @param config 请求配置
   * @returns Promise<Blob>
   */
  download: (url: string, config?: RequestConfig): Promise<Blob> => {
    return axiosInstance.get<Blob>(url, {
      ...config,
      responseType: 'blob',
    }).then((res: AxiosResponse<Blob>) => res.data);
  },
};

/**
 * 导出axios实例供特殊场景使用
 */
export default axiosInstance;

