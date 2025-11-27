import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '../client';
import { Caregiver, CaregiverProfileUpdateRequest } from '../../types';
import { useToast } from '../../components/common/ToastProvider';

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';

const QUERY_KEYS = {
  caregiverProfile: ['caregiver', 'profile'] as const,
};

// Mock caregiver profile data
const mockCaregiverProfile: Caregiver = {
  id: 1,
  userId: 1,
  fullName: 'John Doe',
  age: 30,
  gender: 'MALE',
  address: '123 Main Street',
  district: 'Colombo',
  postalCode: '00100',
  contactNumber: '+94 77 123 4567',
  maritalStatus: 'SINGLE',
  idType: 'NIC',
  idNumber: '123456789V',
  qualificationSummary: 'Certified Caregiver with 5 years experience',
  experienceYears: 5,
  skills: 'Patient Care, Medication Management, First Aid',
  languages: 'English, Sinhala, Tamil',
  bankName: 'Commercial Bank',
  bankBranch: 'Colombo',
  accountName: 'John Doe',
  accountNumber: '1234567890',
  status: 'PENDING_REVIEW',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

// Fetch current caregiver's own profile
export const useGetCaregiverProfile = () => {
  return useQuery<Caregiver>({
    queryKey: QUERY_KEYS.caregiverProfile,
    queryFn: async () => {
      if (USE_MOCKS) {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 500));
        return mockCaregiverProfile;
      }

      try {
        const response = await apiClient.get('/caregiver/profile');
        return response.data;
      } catch (error: any) {
        // If 404, caregiver profile might not exist yet (new registration)
        if (error.response?.status === 404) {
          throw new Error('Profile not found. Please complete your registration.');
        }
        throw error;
      }
    },
    retry: (failureCount, error: any) => {
      // Don't retry on 401/403/404
      if (error?.response?.status === 401 || 
          error?.response?.status === 403 || 
          error?.response?.status === 404) {
        return false;
      }
      return failureCount < 2;
    },
  });
};

// Update caregiver profile
export const useUpdateCaregiverProfile = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async (data: CaregiverProfileUpdateRequest) => {
      const response = await apiClient.put('/caregiver/profile', data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregiverProfile });
      showToast('Profile updated successfully', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to update profile', 'error');
    },
  });
};

// Upload document (profile image, CV, certificate, etc.)
export const useUploadDocument = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  return useMutation({
    mutationFn: async ({ file, documentType }: { file: File; documentType: string }) => {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('documentType', documentType);

      const response = await apiClient.post('/caregiver/profile/documents', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.caregiverProfile });
      showToast('Document uploaded successfully', 'success');
    },
    onError: (error: any) => {
      showToast(error.response?.data?.message || 'Failed to upload document', 'error');
    },
  });
};

