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
import { Caregiver, IdType } from '../../types';
import { useUpdateCaregiverProfile, useUploadDocument } from '../../api/hooks/useCaregiverProfile';
import FileUploadField from './FileUploadField';

const schema = yup.object({
  idType: yup.string().oneOf(Object.values(IdType)).required('ID type is required'),
  idNumber: yup.string().required('ID number is required'),
});

interface IdDetailsSectionProps {
  caregiver: Caregiver;
  readOnly?: boolean;
}

const IdDetailsSection: React.FC<IdDetailsSectionProps> = ({ caregiver, readOnly = false }) => {
  const updateMutation = useUpdateCaregiverProfile();
  const uploadMutation = useUploadDocument();

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      idType: caregiver.idType || IdType.NIC,
      idNumber: caregiver.idNumber || '',
    },
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(data);
  };

  const handleFileUpload = (file: File | null) => {
    if (file) {
      uploadMutation.mutate({ file, documentType: 'id_copy' });
    }
  };

  if (readOnly) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          ID Details
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              ID Type
            </Typography>
            <Typography variant="body1">{caregiver.idType}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              ID Number
            </Typography>
            <Typography variant="body1">{caregiver.idNumber}</Typography>
          </Grid>
          {caregiver.idCopyUrl && (
            <Grid item xs={12}>
              <Typography variant="caption" color="text.secondary" fontWeight={600}>
                ID Copy
              </Typography>
              <Box sx={{ mt: 1 }}>
                <Button
                  variant="outlined"
                  size="small"
                  href={caregiver.idCopyUrl}
                  target="_blank"
                >
                  View ID Copy
                </Button>
              </Box>
            </Grid>
          )}
        </Grid>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        ID Details
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <Controller
              name="idType"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="ID Type"
                  fullWidth
                  error={!!errors.idType}
                  helperText={errors.idType?.message}
                >
                  {Object.values(IdType).map((type) => (
                    <MenuItem key={type} value={type}>
                      {type}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="idNumber"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="ID Number"
                  fullWidth
                  error={!!errors.idNumber}
                  helperText={errors.idNumber?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <FileUploadField
              label="ID Copy"
              value={caregiver.idCopyUrl}
              onChange={handleFileUpload}
              accept="image/*,.pdf"
              maxSize={5}
              helperText="Upload a clear copy of your ID (JPG, PNG, or PDF, max 5MB)"
              disabled={uploadMutation.isPending}
            />
            {uploadMutation.isPending && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1 }}>
                Uploading...
              </Typography>
            )}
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

export default IdDetailsSection;

