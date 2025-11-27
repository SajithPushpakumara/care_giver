import React, { useState } from 'react';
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
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  useCareRequest,
} from '../../../api/hooks/useCareRequests';
import { useCaregivers } from '../../../api/hooks/useCaregivers';
import { useCreateAssignment } from '../../../api/hooks/useAssignments';
import { AssignmentFormData } from '../../../types';
import LoadingState from '../../../components/common/LoadingState';
import { useToast } from '../../../components/common/ToastProvider';
import { CaregiverStatus } from '../../../types';

const assignmentSchema = yup.object({
  caregiverId: yup.number().required('Caregiver is required'),
  startDate: yup.string().required('Start date is required'),
  endDate: yup.string().required('End date is required'),
  agreedPackageAmount: yup.number().positive('Amount must be positive').required('Amount is required'),
});

const AssignCaregiverPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const requestId = Number(id);
  const { showSuccess, showError } = useToast();

  const { data: request, isLoading: isLoadingRequest } = useCareRequest(requestId);
  const { data: caregivers, isLoading: isLoadingCaregivers } = useCaregivers({
    status: CaregiverStatus.APPROVED,
  });
  const createMutation = useCreateAssignment();

  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<AssignmentFormData>({
    resolver: yupResolver(assignmentSchema),
    defaultValues: {
      caregiverId: 0,
      startDate: request?.startDate || '',
      endDate: request?.endDate || '',
      agreedPackageAmount: request?.package?.basePrice || 0,
    },
  });

  const selectedCaregiverId = watch('caregiverId');
  const selectedCaregiver = caregivers?.find((c) => c.id === selectedCaregiverId);

  const onSubmit = async (data: AssignmentFormData) => {
    try {
      await createMutation.mutateAsync({
        requestId,
        data,
      });
      showSuccess('Caregiver assigned successfully!');
      navigate(`/admin/requests/${requestId}`);
    } catch (error: any) {
      showError(error?.response?.data?.message || 'Failed to assign caregiver');
    }
  };

  if (isLoadingRequest || isLoadingCaregivers) {
    return <LoadingState message="Loading request and caregivers..." />;
  }

  if (!request) {
    return (
      <Box>
        <Alert severity="error">Care request not found</Alert>
        <Button onClick={() => navigate('/admin/requests')} sx={{ mt: 2 }}>
          Back to Requests
        </Button>
      </Box>
    );
  }

  if (!caregivers || caregivers.length === 0) {
    return (
      <Box>
        <Alert severity="warning" sx={{ mb: 2 }}>
          No approved caregivers available. Please approve caregivers first.
        </Alert>
        <Button onClick={() => navigate('/admin/caregivers')}>
          Go to Caregivers
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate(`/admin/requests/${requestId}`)}
        sx={{ mb: 2 }}
      >
        Back to Request
      </Button>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Assign Caregiver
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Select a caregiver and confirm assignment details for Request #{requestId}
        </Typography>

        {/* Request Summary */}
        <Card sx={{ mb: 4, bgcolor: 'background.default' }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Request Summary
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Patient:</Typography>
                <Typography variant="body1" fontWeight={600}>
                  {request.patient?.name}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Package:</Typography>
                <Typography variant="body1" fontWeight={600}>
                  {request.package?.name} - LKR {request.package?.basePrice.toLocaleString()}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Requested Dates:</Typography>
                <Typography variant="body1">
                  {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">Time Slot:</Typography>
                <Typography variant="body1">{request.timeSlot}</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            {/* Caregiver Selection */}
            <Grid item xs={12}>
              <Controller
                name="caregiverId"
                control={control}
                render={({ field }) => (
                  <FormControl fullWidth error={!!errors.caregiverId}>
                    <InputLabel>Select Caregiver</InputLabel>
                    <Select {...field} label="Select Caregiver">
                      {caregivers.map((caregiver) => (
                        <MenuItem key={caregiver.id} value={caregiver.id}>
                          {caregiver.fullName} - {caregiver.district} ({caregiver.experienceYears} years experience)
                        </MenuItem>
                      ))}
                    </Select>
                    {errors.caregiverId && (
                      <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
                        {errors.caregiverId.message}
                      </Typography>
                    )}
                  </FormControl>
                )}
              />
            </Grid>

            {/* Selected Caregiver Info */}
            {selectedCaregiver && (
              <Grid item xs={12}>
                <Card sx={{ bgcolor: 'primary.light', color: 'primary.contrastText' }}>
                  <CardContent>
                    <Typography variant="h6" fontWeight={700} gutterBottom>
                      Selected Caregiver
                    </Typography>
                    <Typography variant="body1">
                      <strong>Name:</strong> {selectedCaregiver.fullName}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Age:</strong> {selectedCaregiver.age} years
                    </Typography>
                    <Typography variant="body1">
                      <strong>Gender:</strong> {selectedCaregiver.gender}
                    </Typography>
                    <Typography variant="body1">
                      <strong>District:</strong> {selectedCaregiver.district}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Experience:</strong> {selectedCaregiver.experienceYears} years
                    </Typography>
                    <Typography variant="body1">
                      <strong>Contact:</strong> {selectedCaregiver.contactNumber}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            )}

            {/* Assignment Dates */}
            <Grid item xs={12} md={6}>
              <Controller
                name="startDate"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="date"
                    label="Assignment Start Date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.startDate}
                    helperText={errors.startDate?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="endDate"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="date"
                    label="Assignment End Date"
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.endDate}
                    helperText={errors.endDate?.message}
                  />
                )}
              />
            </Grid>

            {/* Agreed Amount */}
            <Grid item xs={12} md={6}>
              <Controller
                name="agreedPackageAmount"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="number"
                    label="Agreed Package Amount (LKR)"
                    fullWidth
                    error={!!errors.agreedPackageAmount}
                    helperText={errors.agreedPackageAmount?.message || 'Confirm the agreed amount for this assignment'}
                  />
                )}
              />
            </Grid>

            {/* Actions */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate(`/admin/requests/${requestId}`)}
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
                  Assign Caregiver
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default AssignCaregiverPage;

