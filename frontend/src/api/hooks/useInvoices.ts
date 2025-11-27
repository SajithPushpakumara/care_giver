import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import {
  Invoice,
  InvoiceListItem,
  InvoiceFilters,
  UpdateInvoicePaymentRequest,
} from '../../types';

const QUERY_KEYS = {
  invoices: ['invoices'] as const,
  invoice: (id: number) => ['invoices', id] as const,
  customerInvoices: ['invoices', 'customer'] as const,
};

// Fetch all invoices (admin)
export const useInvoices = (filters?: InvoiceFilters) => {
  return useQuery<InvoiceListItem[]>({
    queryKey: [...QUERY_KEYS.invoices, filters],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters?.paymentStatus) params.append('paymentStatus', filters.paymentStatus);
      if (filters?.startDate) params.append('startDate', filters.startDate);
      if (filters?.endDate) params.append('endDate', filters.endDate);
      if (filters?.customerId) params.append('customerId', filters.customerId.toString());
      
      const response = await apiClient.get(`/admin/invoices?${params.toString()}`);
      return response.data;
    },
  });
};

// Fetch customer's invoices
export const useCustomerInvoices = () => {
  return useQuery<InvoiceListItem[]>({
    queryKey: QUERY_KEYS.customerInvoices,
    queryFn: async () => {
      const response = await apiClient.get('/customer/invoices');
      return response.data;
    },
  });
};

// Fetch single invoice by ID
export const useInvoice = (id: number) => {
  return useQuery<Invoice>({
    queryKey: QUERY_KEYS.invoice(id),
    queryFn: async () => {
      const response = await apiClient.get(`/invoices/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

// Update invoice payment status
export const useUpdateInvoicePayment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      id, 
      data 
    }: { 
      id: number; 
      data: UpdateInvoicePaymentRequest 
    }) => {
      const response = await apiClient.patch(`/admin/invoices/${id}/payment`, data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.invoices });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.invoice(variables.id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.customerInvoices });
    },
  });
};

