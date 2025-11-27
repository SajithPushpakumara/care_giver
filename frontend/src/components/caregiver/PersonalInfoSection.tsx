import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Box,
  Paper,
  Typography,
  TextField,
  Grid,
  Button,
  MenuItem,
  Divider,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import { Caregiver, Gender, MaritalStatus } from '../../types';
import { useUpdateCaregiverProfile } from '../../api/hooks/useCaregiverProfile';

const schema = yup.object({
  fullName: yup.string().required('Full name is required'),
  age: yup.number().min(18, 'Must be at least 18 years old').required('Age is required'),
  gender: yup.string().oneOf(Object.values(Gender)).required('Gender is required'),
  address: yup.string().required('Address is required'),
  district: yup.string().required('District is required'),
  postalCode: yup.string().required('Postal code is required'),
  contactNumber: yup.string().required('Contact number is required'),
  maritalStatus: yup.string().oneOf(Object.values(MaritalStatus)).required('Marital status is required'),
});

interface PersonalInfoSectionProps {
  caregiver: Caregiver;
  readOnly?: boolean;
}

const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({ caregiver, readOnly = false }) => {
  const updateMutation = useUpdateCaregiverProfile();

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      fullName: caregiver.fullName || '',
      age: caregiver.age || 0,
      gender: caregiver.gender || Gender.MALE,
      address: caregiver.address || '',
      district: caregiver.district || '',
      postalCode: caregiver.postalCode || '',
      contactNumber: caregiver.contactNumber || '',
      maritalStatus: caregiver.maritalStatus || MaritalStatus.SINGLE,
    },
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(data);
  };

  if (readOnly) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Personal Information
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Full Name
            </Typography>
            <Typography variant="body1">{caregiver.fullName}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Age
            </Typography>
            <Typography variant="body1">{caregiver.age}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Gender
            </Typography>
            <Typography variant="body1">{caregiver.gender}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Marital Status
            </Typography>
            <Typography variant="body1">{caregiver.maritalStatus}</Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Address
            </Typography>
            <Typography variant="body1">{caregiver.address}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              District
            </Typography>
            <Typography variant="body1">{caregiver.district}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Postal Code
            </Typography>
            <Typography variant="body1">{caregiver.postalCode}</Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Contact Number
            </Typography>
            <Typography variant="body1">{caregiver.contactNumber}</Typography>
          </Grid>
        </Grid>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Personal Information
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Controller
              name="fullName"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Full Name"
                  fullWidth
                  error={!!errors.fullName}
                  helperText={errors.fullName?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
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
                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="gender"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Gender"
                  fullWidth
                  error={!!errors.gender}
                  helperText={errors.gender?.message}
                >
                  {Object.values(Gender).map((gender) => (
                    <MenuItem key={gender} value={gender}>
                      {gender}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="maritalStatus"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Marital Status"
                  fullWidth
                  error={!!errors.maritalStatus}
                  helperText={errors.maritalStatus?.message}
                >
                  {Object.values(MaritalStatus).map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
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
          <Grid item xs={12} md={6}>
            <Controller
              name="district"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="District"
                  fullWidth
                  error={!!errors.district}
                  helperText={errors.district?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="postalCode"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Postal Code"
                  fullWidth
                  error={!!errors.postalCode}
                  helperText={errors.postalCode?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <Controller
              name="contactNumber"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Contact Number"
                  fullWidth
                  error={!!errors.contactNumber}
                  helperText={errors.contactNumber?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button
                type="submit"
                variant="contained"
                startIcon={<Save />}
                disabled={!isDirty || updateMutation.isPending}
              >
                {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default PersonalInfoSection;

