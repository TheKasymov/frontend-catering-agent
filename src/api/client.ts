import axios from 'axios';

// Базовый URL для Go-backend API
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor для автоматического добавления токена и Tenant-ID к каждому запросу
apiClient.interceptors.request.use(
  (config) => {
    // Безопасное получение данных (проверка на выполнение в браузере)
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token');
      
      // Если токен найден, добавляем заголовок Authorization
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      
      // Устанавливаем X-Tenant-ID (с fall-back на 'default-tenant' по заданию)
      const tenantId = localStorage.getItem('tenant_id') || 'default-tenant';
      config.headers['X-Tenant-ID'] = tenantId;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor для перехвата и обработки глобальных ошибок (например, 401 Unauthorized)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        // Очищаем токен, если сессия истекла
        localStorage.removeItem('access_token');
        // В реальном проекте тут будет редирект на экран логина
        // window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
