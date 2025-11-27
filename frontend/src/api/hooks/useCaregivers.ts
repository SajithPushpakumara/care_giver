import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import {
  Caregiver,
  CaregiverListItem,
  CaregiverFilters,
  ApproveRejectCaregiverRequest,
} from '../../types';
import { useToast } from '../../components/common/ToastProvider';

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';

const QUERY_KEYS = {
  caregivers: ['caregivers'] as const,
  caregiver: (id: number) => ['caregivers', id] as const,
  pending: ['caregivers', 'pending'] as const,
};

// Mock data
const mockCaregivers: CaregiverListItem[] = [
  {
    id: 1,
    fullName: 'John Doe',
    age: 30,
    gender: 'MALE',
    district: 'Colombo',
    contactNumber: '+94 77 123 4567',
    experienceYears: 5,
    status: 'PENDING_REVIEW',
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    fullName: 'Jane Smith',
    age: 28,
    gender: 'FEMALE',
    district: 'Gampaha',
    contactNumber: '+94 77 234 5678',
    experienceYears: 3,
    status: 'APPROVED',
    createdAt: new Date().toISOString(),
  },
];

// Fetch all caregivers with optional filters
export const useCaregivers = (filters?: CaregiverFilters) => {
  return useQuery<CaregiverListItem[]>({
    queryKey: [...QUERY_KEYS.caregivers, filters],
    queryFn: async () => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 500));
        let filtered = [...mockCaregivers];
        
        if (filters?.status) {
          filtered = filtered.filter(c => c.status === filters.status);
        }
        if (filters?.district) {
          filtered = filtered.filter(c => 
            c.district.toLowerCase().includes(filters.district!.toLowerCase())
          );
        }
        if (filters?.search) {
          const searchLower = filters.search.toLowerCase();
          filtered = filtered.filter(c => 
            c.fullName.toLowerCase().includes(searchLower) ||
            c.contactNumber.includes(searchLower) ||
            c.district.toLowerCase().includes(searchLower)
          );
        }
        return filtered;
      }

      const params = new URLSearchParams();
      if (filters?.status) params.append('status', filters.status);
      if (filters?.district) params.append('district', filters.district);
      if (filters?.search) params.append('search', filters.search);
      
      const response = await apiClient.get(`/admin/caregivers?${params.toString()}`);
      const caregivers: Caregiver[] = Array.isArray(response.data) ? response.data : [];
      
      // Map full Caregiver entities to CaregiverListItem
      return caregivers.map(c => ({
        id: c.id,
        fullName: c.fullName || '',
        age: c.age || 0,
        gender: (c.gender as any) || 'MALE',
        district: c.district || '',
        contactNumber: c.contactNumber || '',
        experienceYears: c.experienceYears || 0,
        status: (c.status as any) || 'PENDING_REVIEW',
        createdAt: c.createdAt || new Date().toISOString(),
      }));
    },
    retry: (failureCount, error: any) => {
      // Don't retry on 401/403 (handled by interceptor)
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        return false;
      }
      return failureCount < 1;
    },
  });
};

// Fetch pending caregivers
export const usePendingCaregivers = () => {
  return useQuery<CaregiverListItem[]>({
    queryKey: QUERY_KEYS.pending,
    queryFn: async () => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return mockCaregivers.filter(c => c.status === 'PENDING_REVIEW');
      }

      const response = await apiClient.get('/admin/caregivers/pending');
      const caregivers: Caregiver[] = Array.isArray(response.data) ? response.data : [];
      
      // Map full Caregiver entities to CaregiverListItem
      return caregivers.map(c => ({
        id: c.id,
        fullName: c.fullName || '',
        age: c.age || 0,
        gender: (c.gender as any) || 'MALE',
        district: c.district || '',
        contactNumber: c.contactNumber || '',
        experienceYears: c.experienceYears || 0,
        status: (c.status as any) || 'PENDING_REVIEW',
        createdAt: c.createdAt || new Date().toISOString(),
      }));
    },
    retry: (failureCount, error: any) => {
      // Don't retry on 401/403 (handled by interceptor)
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        return false;
      }
      return failureCount < 1;
    },
  });
};

// Fetch single caregiver by ID
export const useCaregiver = (id: number) => {
  return useQuery<Caregiver>({
    queryKey: QUERY_KEYS.caregiver(id),
    queryFn: async () => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const mockCaregiver: Caregiver = {
          id: id,
          userId: 1,
          fullName: 'John Doe',
          age: 30,
          gender: 'MALE',
          address: '123 Main Street, Colombo',
          district: 'Colombo',
          postalCode: '00100',
          contactNumber: '+94 77 123 4567',
          maritalStatus: 'SINGLE',
          idType: 'NIC',
          idNumber: '123456789V',
          idCopyUrl: 'https://example.com/id-copy.pdf',
          qualificationSummary: 'Certified Caregiver with 5 years of experience in elderly care',
          experienceYears: 5,
          skills: 'Patient Care, Medication Management, First Aid, Physical Therapy',
          languages: 'English, Sinhala, Tamil',
          profileImageUrl: 'https://example.com/profile.jpg',
          cvUrl: 'https://example.com/cv.pdf',
          gramaSevakaCertificateUrl: 'https://example.com/certificate.pdf',
          bankName: 'Commercial Bank',
          bankBranch: 'Colombo',
          accountName: 'John Doe',
          accountNumber: '1234567890',
          status: 'PENDING_REVIEW',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        return mockCaregiver;
      }

      const response = await apiClient.get(`/admin/caregivers/${id}`);
      return response.data;
    },
    enabled: !!id,
    retry: 1,
  });
};

// Approve caregiver
export const useApproveCaregiver = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async ({ 
      id, 
      data 
    }: { 
      id: number; 
      data: ApproveRejectCaregiverRequest 
    }) => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return { id, status: 'APPROVED', ...data };
      }

      const response = await apiClient.post(`/admin/caregivers/${id}/approve`, data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregivers });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pending });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregiver(variables.id) });
      showToast('Caregiver approved successfully', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to approve caregiver', 'error');
    },
  });
};

// Reject caregiver
export const useRejectCaregiver = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async ({ 
      id, 
      data 
    }: { 
      id: number; 
      data: ApproveRejectCaregiverRequest 
    }) => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return { id, status: 'REJECTED', ...data };
      }

      const response = await apiClient.post(`/admin/caregivers/${id}/reject`, data);
      return response.data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregivers });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pending });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregiver(variables.id) });
      showToast('Caregiver rejected successfully', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to reject caregiver', 'error');
    },
  });
};

// Block/Unblock caregiver
export const useToggleBlockCaregiver = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async (id: number) => {
      if (USE_MOCKS) {
        await new Promise(resolve => setTimeout(resolve, 500));
        return { id, status: 'BLOCKED' };
      }

      const response = await apiClient.post(`/admin/caregivers/${id}/toggle-block`);
      return response.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregivers });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.pending });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregiver(data.id) });
      const action = data.status === 'BLOCKED' ? 'blocked' : 'unblocked';
      showToast(`Caregiver ${action} successfully`, 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to update caregiver status', 'error');
    },
  });
};

