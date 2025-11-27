import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import {
  Assignment,
  AssignmentFormData,
  AssignmentListItem,
} from '../../types';

const QUERY_KEYS = {
  assignments: ['assignments'] as const,
  assignment: (id: number) => ['assignments', id] as const,
  caregiverAssignments: ['assignments', 'caregiver'] as const,
};

// Fetch all assignments (admin)
export const useAssignments = () => {
  return useQuery<AssignmentListItem[]>({
    queryKey: QUERY_KEYS.assignments,
    queryFn: async () => {
      const response = await apiClient.get('/admin/assignments');
      return response.data;
    },
  });
};

// Fetch caregiver's assignments
export const useCaregiverAssignments = () => {
  return useQuery<AssignmentListItem[]>({
    queryKey: QUERY_KEYS.caregiverAssignments,
    queryFn: async () => {
      const response = await apiClient.get('/caregiver/assignments');
      return response.data;
    },
  });
};

// Fetch single assignment by ID
export const useAssignment = (id: number) => {
  return useQuery<Assignment>({
    queryKey: QUERY_KEYS.assignment(id),
    queryFn: async () => {
      const response = await apiClient.get(`/assignments/${id}`);
      return response.data;
    },
    enabled: !!id,
  });
};

// Create assignment (admin assigns caregiver to request)
export const useCreateAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      requestId, 
      data 
    }: { 
      requestId: number; 
      data: AssignmentFormData 
    }) => {
      const response = await apiClient.post(`/admin/requests/${requestId}/assign`, data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.assignments });
      queryClient.invalidateQueries({ queryKey: ['careRequests'] });
    },
  });
};

// Update assignment status
export const useUpdateAssignmentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      id, 
      status 
    }: { 
      id: number; 
      status: string 
    }) => {
      const response = await apiClient.patch(`/admin/assignments/${id}/status`, { status });
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.assignments });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.assignment(variables.id) });
    },
  });
};

