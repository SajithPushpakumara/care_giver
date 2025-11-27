import React, { useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  MenuItem,
  Grid,
  Alert,
  CircularProgress,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  useCreateCareRequest,
} from '../../../api/hooks/useCareRequests';
import { usePatients } from '../../../api/hooks/usePatients';
import { useActivePackages } from '../../../api/hooks/usePackages';
import { CareRequestFormData } from '../../../types';
import LoadingState from '../../../components/common/LoadingState';
import { useToast } from '../../../components/common/ToastProvider';

const careRequestSchema = yup.object({
  patientId: yup.number().required('Patient is required'),
  packageId: yup.number().required('Package is required'),
  caregiverType: yup.string().required('Caregiver type is required'),
  startDate: yup.string().required('Start date is required'),
  endDate: yup.string().required('End date is required'),
  timeSlot: yup.string().required('Time slot is required'),
  serviceAddress: yup.string().required('Service address is required'),
  specialRequirements: yup.string(),
});

const CareRequestFormPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const patientIdParam = searchParams.get('patientId');
  const { showSuccess, showError } = useToast();

  const { data: patients, isLoading: isLoadingPatients } = usePatients();
  const { data: packages, isLoading: isLoadingPackages } = useActivePackages();
  const createMutation = useCreateCareRequest();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CareRequestFormData>({
    resolver: yupResolver(careRequestSchema),
    defaultValues: {
      patientId: patientIdParam ? Number(patientIdParam) : 0,
      packageId: 0,
      caregiverType: '',
      startDate: '',
      endDate: '',
      timeSlot: '',
      serviceAddress: '',
      specialRequirements: '',
    },
  });

  useEffect(() => {
    if (patientIdParam) {
      setValue('patientId', Number(patientIdParam));
    }
  }, [patientIdParam, setValue]);

  const selectedPatientId = watch('patientId');
  const selectedPatient = patients?.find((p) => p.id === selectedPatientId);

  useEffect(() => {
    if (selectedPatient?.address) {
      setValue('serviceAddress', selectedPatient.address);
    }
  }, [selectedPatient, setValue]);

  const onSubmit = async (data: CareRequestFormData) => {
    try {
      await createMutation.mutateAsync(data);
      showSuccess('Care request created successfully!');
      navigate('/customer/requests');
    } catch (error: any) {
      showError(error?.response?.data?.message || 'Failed to create care request');
    }
  };

  if (isLoadingPatients || isLoadingPackages) {
    return <LoadingState message="Loading form data..." />;
  }

  if (!patients || patients.length === 0) {
    return (
      <Box>
        <Alert severity="warning" sx={{ mb: 2 }}>
          You need to add at least one patient before creating a care request.
        </Alert>
        <Button
          variant="contained"
          onClick={() => navigate('/customer/patients/new')}
        >
          Add Patient
        </Button>
      </Box>
    );
  }

  if (!packages || packages.length === 0) {
    return (
      <Box>
        <Alert severity="warning" sx={{ mb: 2 }}>
          No active packages available. Please contact admin.
        </Alert>
        <Button onClick={() => navigate('/customer/dashboard')}>
          Back to Dashboard
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/customer/requests')}
        sx={{ mb: 2 }}
      >
        Back to Requests
      </Button>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Create Care Request
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Fill in the details to request care for your patient
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            {/* Patient Selection */}
            <Grid item xs={12} md={6}>
              <Controller
                name="patientId"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.patientId}>
                    <InputLabel>Select Patient</InputLabel>
                    <Select {...field} label="Select Patient">
                      {patients.map((patient) => (
                        <MenuItem key={patient.id} value={patient.id}>
                          {patient.name} ({patient.age} years, {patient.sex})
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.patientId && (
                      <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                        {errors.patientId.message}
                      </Typography>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            {/* Package Selection */}
            <Grid item xs={12} md={6}>
              <Controller
                name="packageId"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.packageId}>
                    <InputLabel>Select Package</InputLabel>
                    <Select {...field} label="Select Package">
                      {packages.map((pkg) => (
                        <MenuItem key={pkg.id} value={pkg.id}>
                          {pkg.name} - {pkg.durationType.replace('_', ' ')} - LKR {pkg.basePrice.toLocaleString()}
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.packageId && (
                      <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                        {errors.packageId.message}
                      </Typography>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            {/* Caregiver Type */}
            <Grid item xs={12} md={6}>
              <Controller
                name="caregiverType"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Caregiver Type"
                    fullWidth
                    error={!!errors.caregiverType}
                    helperText={errors.caregiverType?.message}
                  >
                    <MenuItem value="NURSE">Nurse</MenuItem>
                    <MenuItem value="ATTENDANT">Attendant</MenuItem>
                    <MenuItem value="MALE">Male Caregiver</MenuItem>
                    <MenuItem value="FEMALE">Female Caregiver</MenuItem>
                    <MenuItem value="ANY">Any</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            {/* Time Slot */}
            <Grid item xs={12} md={6}>
              <Controller
                name="timeSlot"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Time Slot"
                    fullWidth
                    placeholder="e.g., 08:00-18:00"
                    error={!!errors.timeSlot}
                    helperText={errors.timeSlot?.message || 'Format: HH:MM-HH:MM'}
                  />
                )}
              />
            </Grid>

            {/* Start Date */}
            <Grid item xs={12} md={6}>
              <Controller
                name="startDate"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="date"
                    label="Start Date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.startDate}
                    helperText={errors.startDate?.message}
                  />
                )}
              />
            </Grid>

            {/* End Date */}
            <Grid item xs={12} md={6}>
              <Controller
                name="endDate"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="date"
                    label="End Date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.endDate}
                    helperText={errors.endDate?.message}
                  />
                )}
              />
            </Grid>

            {/* Service Address */}
            <Grid item xs={12}>
              <Controller
                name="serviceAddress"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Service Address"
                    fullWidth
                    multiline
                    rows={3}
                    error={!!errors.serviceAddress}
                    helperText={errors.serviceAddress?.message || 'Address where care will be provided'}
                  />
                )}
              />
            </Grid>

            {/* Special Requirements */}
            <Grid item xs={12}>
              <Controller
                name="specialRequirements"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Special Requirements"
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Any special requirements or notes..."
                    error={!!errors.specialRequirements}
                    helperText={errors.specialRequirements?.message}
                  />
                )}
              />
            </Grid>

            {/* Actions */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/customer/requests')}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={
                    isSubmitting || createMutation.isPending ? (
                      <CircularProgress size={20} />
                    ) : (
                      <Save />
                    )
                  }
                  disabled={isSubmitting || createMutation.isPending}
                >
                  Create Request
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default CareRequestFormPage;
