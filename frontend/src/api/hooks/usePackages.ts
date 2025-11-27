import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import { Package, PackageFormData } from '../../types';

const QUERY_KEYS = {
  packages: ['packages'] as const,
  package: (id: number) => ['packages', id] as const,
  active: ['packages', 'active'] as const,
};

// Fetch all packages (admin)
export const usePackages = () => {
  return useQuery<Package[]>({
    queryKey: QUERY_KEYS.packages,
    queryFn: async () => {
      const response = await apiClient.get('/admin/packages');
      return response.data;
    },
  });
};

// Fetch active packages (for customer selection)
export const useActivePackages = () => {
  return useQuery<Package[]>({
    queryKey: QUERY_KEYS.active,
    queryFn: async () => {
      const response = await apiClient.get('/packages/active');
      return response.data;
    },
  });
};

// Fetch single package by ID
export const usePackage = (id: number) => {
  return useQuery<Package>({
    queryKey: QUERY_KEYS.package(id),
    queryFn: async () => {
      const response = await apiClient.get(`/admin/packages/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

// Create package
export const useCreatePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: PackageFormData) => {
      const response = await apiClient.post('/admin/packages', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.packages });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.active });
    },
  });
};

// Update package
export const useUpdatePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: PackageFormData }) => {
      const response = await apiClient.put(`/admin/packages/${id}`, data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.packages });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.package(variables.id) });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.active });
    },
  });
};

// Delete package
export const useDeletePackage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/admin/packages/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.packages });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.active });
    },
  });
};

