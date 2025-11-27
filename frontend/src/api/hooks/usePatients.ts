import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import { Patient, PatientFormData } from '../../types';

const QUERY_KEYS = {
  patients: ['patients'] as const,
  patient: (id: number) => ['patients', id] as const,
};

// Fetch all patients for current customer
export const usePatients = () => {
  return useQuery<Patient[]>({
    queryKey: QUERY_KEYS.patients,
    queryFn: async () => {
      const response = await apiClient.get('/customer/patients');
      return response.data;
    },
  });
};

// Fetch single patient by ID
export const usePatient = (id: number) => {
  return useQuery<Patient>({
    queryKey: QUERY_KEYS.patient(id),
    queryFn: async () => {
      const response = await apiClient.get(`/customer/patients/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

// Create patient
export const useCreatePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: PatientFormData) => {
      const response = await apiClient.post('/customer/patients', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.patients });
    },
  });
};

// Update patient
export const useUpdatePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: PatientFormData }) => {
      const response = await apiClient.put(`/customer/patients/${id}`, data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.patients });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.patient(variables.id) });
    },
  });
};

// Delete patient
export const useDeletePatient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: number) => {
      await apiClient.delete(`/customer/patients/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.patients });
    },
  });
};

