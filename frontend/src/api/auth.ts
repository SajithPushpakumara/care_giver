import apiClient from './client';
import { LoginRequest, LoginResponse, RegisterCaregiverRequest, RegisterCustomerRequest, User } from '../types';

export const authApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    const response = await apiClient.post<LoginResponse>('/auth/login', data);
    return response.data;
  },

  registerCaregiver: async (data: RegisterCaregiverRequest): Promise<User> => {
    const response = await apiClient.post<User>('/auth/register/caregiver', data);
    return response.data;
  },

  registerCustomer: async (data: RegisterCustomerRequest): Promise<User> => {
    const response = await apiClient.post<User>('/auth/register/customer', data);
    return response.data;
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get<User>('/auth/me');
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};









