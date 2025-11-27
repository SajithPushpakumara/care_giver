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
  Divider,
} from '@mui/material';
import { Save } from '@mui/icons-material';
import { Caregiver } from '../../types';
import { useUpdateCaregiverProfile } from '../../api/hooks/useCaregiverProfile';

const schema = yup.object({
  bankName: yup.string().required('Bank name is required'),
  bankBranch: yup.string().required('Bank branch is required'),
  accountName: yup.string().required('Account name is required'),
  accountNumber: yup.string().required('Account number is required'),
});

interface BankDetailsSectionProps {
  caregiver: Caregiver;
  readOnly?: boolean;
}

const BankDetailsSection: React.FC<BankDetailsSectionProps> = ({ caregiver, readOnly = false }) => {
  const updateMutation = useUpdateCaregiverProfile();

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      bankName: caregiver.bankName || '',
      bankBranch: caregiver.bankBranch || '',
      accountName: caregiver.accountName || '',
      accountNumber: caregiver.accountNumber || '',
    },
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(data);
  };

  if (readOnly) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Bank Details
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Bank Name
            </Typography>
            <Typography variant="body1">{caregiver.bankName}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Bank Branch
            </Typography>
            <Typography variant="body1">{caregiver.bankBranch}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Account Name
            </Typography>
            <Typography variant="body1">{caregiver.accountName}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Account Number
            </Typography>
            <Typography variant="body1">{caregiver.accountNumber}</Typography>
          </Grid>
        </Grid>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Bank Details
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Controller
              name="bankName"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Bank Name"
                  fullWidth
                  error={!!errors.bankName}
                  helperText={errors.bankName?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="bankBranch"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Bank Branch"
                  fullWidth
                  error={!!errors.bankBranch}
                  helperText={errors.bankBranch?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="accountName"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Account Name"
                  fullWidth
                  error={!!errors.accountName}
                  helperText={errors.accountName?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="accountNumber"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Account Number"
                  fullWidth
                  error={!!errors.accountNumber}
                  helperText={errors.accountNumber?.message}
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

export default BankDetailsSection;

