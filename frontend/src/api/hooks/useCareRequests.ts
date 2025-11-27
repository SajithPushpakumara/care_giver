import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import {
  CareRequest,
  CareRequestFormData,
  CareRequestListItem,
  CareRequestFilters,
} from '../../types';

const QUERY_KEYS = {
  careRequests: ['careRequests'] as const,
  careRequest: (id: number) => ['careRequests', id] as const,
  customerRequests: ['careRequests', 'customer'] as const,
};

// Fetch all care requests (admin)
export const useCareRequests = (filters?: CareRequestFilters) => {
  return useQuery<CareRequestListItem[]>({
    queryKey: [...QUERY_KEYS.careRequests, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.status) params.append('status', filters.status);
      if (filters?.startDate) params.append('startDate', filters.startDate);
      if (filters?.endDate) params.append('endDate', filters.endDate);
      if (filters?.customerId) params.append('customerId', filters.customerId.toString());
      
      const response = await apiClient.get(`/admin/requests?${params.toString()}`);
      return response.data;
    },
  });
};

// Fetch customer's care requests
export const useCustomerCareRequests = () => {
  return useQuery<CareRequestListItem[]>({
    queryKey: QUERY_KEYS.customerRequests,
    queryFn: async () => {
      const response = await apiClient.get('/customer/requests');
      return response.data;
    },
  });
};

// Fetch single care request by ID
export const useCareRequest = (id: number) => {
  return useQuery<CareRequest>({
    queryKey: QUERY_KEYS.careRequest(id),
    queryFn: async () => {
      const response = await apiClient.get(`/care-requests/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

// Create care request (customer)
export const useCreateCareRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CareRequestFormData) => {
      const response = await apiClient.post('/customer/requests', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.customerRequests });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.careRequests });
    },
  });
};

// Cancel care request
export const useCancelCareRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      const response = await apiClient.post(`/care-requests/${id}/cancel`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.careRequests });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.customerRequests });
    },
  });
};

