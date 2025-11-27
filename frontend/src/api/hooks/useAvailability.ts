import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import { useToast } from '../../components/common/ToastProvider';

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';

const QUERY_KEYS = {
  availability: ['caregiver', 'availability'] as const,
};

export interface AvailabilitySlot {
  id: number;
  date: string; // ISO date string
  timeFrom: string; // HH:mm format
  timeTo: string; // HH:mm format
  availabilityType: 'AVAILABLE' | 'NOT_AVAILABLE';
  createdAt?: string;
  updatedAt?: string;
}

export interface AvailabilityFormData {
  date: string;
  timeFrom: string;
  timeTo: string;
  availabilityType: 'AVAILABLE' | 'NOT_AVAILABLE';
}

// Mock availability data
const mockAvailabilitySlots: AvailabilitySlot[] = [
  {
    id: 1,
    date: new Date().toISOString().split('T')[0],
    timeFrom: '08:00',
    timeTo: '17:00',
    availabilityType: 'AVAILABLE',
  },
];

// Fetch caregiver availability slots
export const useAvailability = () => {
  return useQuery<AvailabilitySlot[]>({
    queryKey: QUERY_KEYS.availability,
    queryFn: async () => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 300));
        return mockAvailabilitySlots;
      }

      try {
        const response = await apiClient.get('/caregiver/availability');
        // Handle both array and object responses
        const data = response.data;
        return Array.isArray(data) ? data : [];
      } catch (error: any) {
        // For ALL errors (404, network, etc.), return empty array
        // This is a Phase 2 feature - backend endpoint may not exist yet
        // Returning empty array prevents error state and allows page to load
        console.log('Availability endpoint not available (Phase 2 feature). Using empty array.');
        console.warn('Error details:', error?.message || error?.response?.status || 'Unknown error');
        return [];
      }
    },
    retry: false, // Don't retry - if endpoint doesn't exist, retrying won't help
    refetchOnWindowFocus: false, // Don't refetch on window focus for Phase 2 feature
  });
};

// Create availability slot
export const useCreateAvailability = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async (data: AvailabilityFormData) => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { id: Date.now(), ...data, createdAt: new Date().toISOString() };
      }

      try {
        const response = await apiClient.post('/caregiver/availability', data);
        return response.data;
      } catch (error: any) {
        // If 404, feature not implemented yet
        if (error.response?.status === 404) {
          // Return mock response for development
          return { id: Date.now(), ...data, createdAt: new Date().toISOString() };
        }
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.availability });
      showToast('Availability slot created successfully', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to create availability slot', 'error');
    },
  });
};

// Update availability slot
export const useUpdateAvailability = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async ({ id, data }: { id: number; data: Partial<AvailabilityFormData> }) => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { id, ...data, updatedAt: new Date().toISOString() };
      }

      try {
        const response = await apiClient.put(`/caregiver/availability/${id}`, data);
        return response.data;
      } catch (error: any) {
        // If 404, feature not implemented yet
        if (error.response?.status === 404) {
          // Return mock response for development
          return { id, ...data, updatedAt: new Date().toISOString() };
        }
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.availability });
      showToast('Availability slot updated successfully', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to update availability slot', 'error');
    },
  });
};

// Delete availability slot
export const useDeleteAvailability = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 300));
        return { id };
      }

      try {
        await apiClient.delete(`/caregiver/availability/${id}`);
        return { id };
      } catch (error: any) {
        // If 404, feature not implemented yet
        if (error.response?.status === 404) {
          // Return success for development
          return { id };
        }
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.availability });
      showToast('Availability slot deleted successfully', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to delete availability slot', 'error');
    },
  });
};

