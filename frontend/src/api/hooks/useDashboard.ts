import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../client';
import {
  AdminDashboardStats,
  CaregiverDashboardStats,
  CustomerDashboardStats,
} from '../../types';

const QUERY_KEYS = {
  adminDashboard: ['dashboard', 'admin'] as const,
  caregiverDashboard: ['dashboard', 'caregiver'] as const,
  customerDashboard: ['dashboard', 'customer'] as const,
};

// Fetch admin dashboard stats
export const useAdminDashboard = () => {
  return useQuery<AdminDashboardStats>({
    queryKey: QUERY_KEYS.adminDashboard,
    queryFn: async () => {
      const response = await apiClient.get('/admin/dashboard');
      return response.data;
    },
  });
};

// Fetch caregiver dashboard stats
export const useCaregiverDashboard = () => {
  return useQuery<CaregiverDashboardStats>({
    queryKey: QUERY_KEYS.caregiverDashboard,
    queryFn: async () => {
      const response = await apiClient.get('/caregiver/dashboard');
      return response.data;
    },
  });
};

// Fetch customer dashboard stats
export const useCustomerDashboard = () => {
  return useQuery<CustomerDashboardStats>({
    queryKey: QUERY_KEYS.customerDashboard,
    queryFn: async () => {
      const response = await apiClient.get('/customer/dashboard');
      return response.data;
    },
  });
};

