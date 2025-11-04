import axios, { AxiosInstance, AxiosError } from 'axios';
import { toast } from 'sonner';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Request interceptor - Add token to all requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<any>) => {
    if (error.response?.status === 401) {
      // Token expired or invalid - redirect to login
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.location.href = '/login';
      toast.error('Session expired. Please login again.');
    } else if (error.response?.data?.message) {
      toast.error(error.response.data.message);
    } else {
      toast.error('Something went wrong. Please try again.');
    }
    return Promise.reject(error);
  }
);

// Types
export interface User {
  _id: string;
  name: string;
  email: string;
  monthlyIncome?: number;
  phone?: string;
  createdAt: string;
}

export interface Transaction {
  _id: string;
  userId: string;
  transactionDate: string;
  description: string;
  amount: number;
  category: string;
  subcategory?: string;
  transactionType: 'debit' | 'credit';
  paymentMode?: string;
  notes?: string;
  createdAt: string;
}

export interface RiskAssessment {
  _id: string;
  userId: string;
  age: number;
  monthlyIncome: number;
  emiBurdenPercentage: number;
  numberOfDependents: number;
  jobType: 'stable' | 'moderate' | 'variable';
  growthPreference: 'low' | 'medium' | 'high';
  riskScore: number;
  riskProfile: 'Conservative' | 'Moderate' | 'Aggressive';
  assessmentDate: string;
}

export interface DashboardData {
  totalSpending: number;
  totalInvestments: number;
  monthlyIncome: number;
  remainingBalance: number;
}

// Auth API
export const authAPI = {
  register: (data: {
    name: string;
    email: string;
    password: string;
    monthlyIncome?: number;
    phone?: string;
  }) => api.post('/auth/register', data),

  login: (data: { email: string; password: string }) =>
    api.post('/auth/login', data),

  logout: () => api.post('/auth/logout'),

  getMe: () => api.get<{ success: boolean; data: { user: User } }>('/auth/me'),
};

// Transactions API
export const transactionsAPI = {
  getAll: (params?: any) =>
    api.get<{
      success: boolean;
      data: { transactions: Transaction[]; total: number };
    }>('/transactions', { params }),

  create: (data: {
    transactionDate: string;
    description: string;
    amount: number;
    category: string;
    transactionType?: 'debit' | 'credit';
    paymentMode?: string;
    notes?: string;
  }) =>
    api.post<{ success: boolean; data: { transaction: Transaction } }>(
      '/transactions',
      data
    ),

  getById: (id: string) =>
    api.get<{ success: boolean; data: { transaction: Transaction } }>(
      `/transactions/${id}`
    ),

  update: (id: string, data: any) =>
    api.put<{ success: boolean; data: { transaction: Transaction } }>(
      `/transactions/${id}`,
      data
    ),

  delete: (id: string) => api.delete(`/transactions/${id}`),

  getSpendingByCategory: (params?: { month?: number; year?: number }) =>
    api.get<{
      success: boolean;
      data: { spending: Array<{ _id: string; totalAmount: number }> };
    }>('/transactions/spending/by-category', { params }),
};

// Risk Assessment API
export const riskAssessmentAPI = {
  getAll: () =>
    api.get<{ success: boolean; data: { assessments: RiskAssessment[] } }>(
      '/risk-assessments'
    ),

  create: (data: {
    age: number;
    monthlyIncome: number;
    emiBurdenPercentage: number;
    numberOfDependents: number;
    jobType: 'stable' | 'moderate' | 'variable';
    growthPreference: 'low' | 'medium' | 'high';
  }) =>
    api.post<{ success: boolean; data: { assessment: RiskAssessment } }>(
      '/risk-assessments',
      data
    ),

  getLatest: () =>
    api.get<{ success: boolean; data: { assessment: RiskAssessment } }>(
      '/risk-assessments/latest'
    ),
};

// Analytics API
export const analyticsAPI = {
  getDashboard: () =>
    api.get<{ success: boolean; data: DashboardData }>('/analytics/dashboard'),

  getSpendingTrend: (months?: number) =>
    api.get('/analytics/spending-trend', { params: { months } }),
};

// Users API
export const usersAPI = {
  updateProfile: (data: {
    name?: string;
    monthlyIncome?: number;
    phone?: string;
  }) =>
    api.put<{ success: boolean; data: { user: User } }>('/users/profile', data),
};

// ML Model API
export const mlAPI = {
  predictTransactions: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);

    return axios.post('http://127.0.0.1:6000/predict', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

// Add to transactionsAPI
bulkCreate: (transactions: any[]) =>
  api.post('/transactions/bulk', { transactions })

export default api;
