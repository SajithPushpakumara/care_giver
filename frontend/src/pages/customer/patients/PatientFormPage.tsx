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
} from '@mui/material';
import { ArrowBack, Save } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import {
  usePatient,
  useCreatePatient,
  useUpdatePatient,
} from '../../../api/hooks/usePatients';
import { PatientFormData, Gender, CareType } from '../../../types';
import LoadingState from '../../../components/common/LoadingState';

const patientSchema = yup.object({
  name: yup.string().required('Name is required'),
  age: yup.number().positive('Age must be positive').required('Age is required'),
  sex: yup.string().required('Gender is required'),
  conditionDescription: yup.string().required('Condition description is required'),
  healthHistory: yup.string().required('Health history is required'),
  careType: yup.string().required('Care type is required'),
  address: yup.string().required('Address is required'),
  emergencyContactName: yup.string().required('Emergency contact name is required'),
  emergencyContactNumber: yup
    .string()
    .matches(/^\d{10}$/, 'Phone number must be 10 digits')
    .required('Emergency contact number is required'),
});

const PatientFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const patientId = id ? Number(id) : null;
  const isEdit = !!patientId;

  const { data: patient, isLoading: isLoadingPatient } = usePatient(patientId || 0);
  const createMutation = useCreatePatient();
  const updateMutation = useUpdatePatient();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PatientFormData>({
    resolver: yupResolver(patientSchema),
    defaultValues: {
      name: '',
      age: 0,
      sex: Gender.MALE,
      conditionDescription: '',
      healthHistory: '',
      careType: CareType.NORMAL_PATIENT,
      address: '',
      emergencyContactName: '',
      emergencyContactNumber: '',
    },
  });

  useEffect(() => {
    if (patient) {
      reset({
        name: patient.name,
        age: patient.age,
        sex: patient.sex,
        conditionDescription: patient.conditionDescription,
        healthHistory: patient.healthHistory,
        careType: patient.careType,
        address: patient.address,
        emergencyContactName: patient.emergencyContactName,
        emergencyContactNumber: patient.emergencyContactNumber,
      });
    }
  }, [patient, reset]);

  const onSubmit = async (data: PatientFormData) => {
    try {
      if (isEdit && patientId) {
        await updateMutation.mutateAsync({ id: patientId, data });
      } else {
        await createMutation.mutateAsync(data);
      }
      navigate('/customer/patients');
    } catch (error) {
      console.error('Failed to save patient:', error);
    }
  };

  if (isEdit && isLoadingPatient) {
    return <LoadingState message="Loading patient details..." />;
  }

  if (isEdit && !patient) {
    return (
      <Box>
        <Alert severity="error">Patient not found</Alert>
        <Button onClick={() => navigate('/customer/patients')} sx={{ mt: 2 }}>
          Back to Patients
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/customer/patients')}
        sx={{ mb: 2 }}
      >
        Back to Patients
      </Button>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h5" fontWeight={700} gutterBottom>
          {isEdit ? 'Edit Patient' : 'Add New Patient'}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {isEdit
            ? 'Update patient information and medical details'
            : 'Fill in the details of the patient who will receive care'}
        </Typography>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid container spacing={3}>
            {/* Personal Information */}
            <Grid item xs={12}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Personal Information
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Full Name"
                    fullWidth
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <Controller
                name="age"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="number"
                    label="Age"
                    fullWidth
                    error={!!errors.age}
                    helperText={errors.age?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={3}>
              <Controller
                name="sex"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Gender"
                    fullWidth
                    error={!!errors.sex}
                    helperText={errors.sex?.message}
                  >
                    <MenuItem value={Gender.MALE}>Male</MenuItem>
                    <MenuItem value={Gender.FEMALE}>Female</MenuItem>
                    <MenuItem value={Gender.OTHER}>Other</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="address"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Address"
                    fullWidth
                    multiline
                    rows={2}
                    error={!!errors.address}
                    helperText={errors.address?.message}
                  />
                )}
              />
            </Grid>

            {/* Medical Information */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Medical Information
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="careType"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Type of Care Needed"
                    fullWidth
                    error={!!errors.careType}
                    helperText={errors.careType?.message}
                  >
                    <MenuItem value={CareType.BED_PATIENT}>Bed Patient</MenuItem>
                    <MenuItem value={CareType.NORMAL_PATIENT}>Normal Patient</MenuItem>
                    <MenuItem value={CareType.OTHER}>Other</MenuItem>
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="conditionDescription"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Condition Description"
                    fullWidth
                    multiline
                    rows={3}
                    error={!!errors.conditionDescription}
                    helperText={errors.conditionDescription?.message}
                    placeholder="Describe the patient's current condition and needs"
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="healthHistory"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Health History"
                    fullWidth
                    multiline
                    rows={4}
                    error={!!errors.healthHistory}
                    helperText={errors.healthHistory?.message}
                    placeholder="Provide relevant medical history, medications, allergies, etc."
                  />
                )}
              />
            </Grid>

            {/* Emergency Contact */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Typography variant="h6" fontWeight={600} gutterBottom>
                Emergency Contact
              </Typography>
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="emergencyContactName"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Emergency Contact Name"
                    fullWidth
                    error={!!errors.emergencyContactName}
                    helperText={errors.emergencyContactName?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="emergencyContactNumber"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Emergency Contact Number"
                    fullWidth
                    error={!!errors.emergencyContactNumber}
                    helperText={errors.emergencyContactNumber?.message}
                    placeholder="0771234567"
                  />
                )}
              />
            </Grid>

            {/* Actions */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                <Button
                  variant="outlined"
                  onClick={() => navigate('/customer/patients')}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="contained"
                  startIcon={
                    isSubmitting || createMutation.isPending || updateMutation.isPending ? (
                      <CircularProgress size={20} />
                    ) : (
                      <Save />
                    )
                  }
                  disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}
                >
                  {isEdit ? 'Update Patient' : 'Add Patient'}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Paper>
    </Box>
  );
};

export default PatientFormPage;
