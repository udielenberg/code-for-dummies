import axios from 'axios';
import {
  LoginRequest,
  LoginResponse,
  Payment,
  CreatePaymentRequest,
} from './types';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/login', credentials);
    return response.data;
  },
};

export const paymentAPI = {
  createPayment: async (
    payment: CreatePaymentRequest
  ): Promise<Payment> => {
    const response = await api.post<Payment>('/payments', payment);
    return response.data;
  },

  getPayments: async (participantId?: number): Promise<Payment[]> => {
    const params = participantId ? { participantId } : {};
    const response = await api.get<Payment[]>('/payments', { params });
    return response.data;
  },

  getPayment: async (paymentId: string): Promise<Payment> => {
    const response = await api.get<Payment>(`/payments/${paymentId}`);
    return response.data;
  },

  payShare: async (paymentId: string): Promise<Payment> => {
    const response = await api.put<Payment>(`/payments/${paymentId}/pay`);
    return response.data;
  },
};
