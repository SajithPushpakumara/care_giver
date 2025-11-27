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
  qualificationSummary: yup.string().required('Qualification summary is required'),
  experienceYears: yup.number().min(0, 'Must be 0 or greater').required('Experience years is required'),
  skills: yup.string().required('Skills are required'),
  languages: yup.string().required('Languages are required'),
});

interface QualificationsSectionProps {
  caregiver: Caregiver;
  readOnly?: boolean;
}

const QualificationsSection: React.FC<QualificationsSectionProps> = ({ caregiver, readOnly = false }) => {
  const updateMutation = useUpdateCaregiverProfile();

  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      qualificationSummary: caregiver.qualificationSummary || '',
      experienceYears: caregiver.experienceYears || 0,
      skills: Array.isArray(caregiver.skills) ? caregiver.skills.join(', ') : (caregiver.skills || ''),
      languages: Array.isArray(caregiver.languages) ? caregiver.languages.join(', ') : (caregiver.languages || ''),
    },
  });

  const onSubmit = (data: any) => {
    updateMutation.mutate(data);
  };

  if (readOnly) {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Qualifications & Experience
        </Typography>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Qualifications
            </Typography>
            <Typography variant="body1">{caregiver.qualificationSummary}</Typography>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Years of Experience
            </Typography>
            <Typography variant="body1">{caregiver.experienceYears} years</Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Skills
            </Typography>
            <Typography variant="body1">
              {Array.isArray(caregiver.skills) ? caregiver.skills.join(', ') : caregiver.skills}
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Typography variant="caption" color="text.secondary" fontWeight={600}>
              Languages
            </Typography>
            <Typography variant="body1">
              {Array.isArray(caregiver.languages) ? caregiver.languages.join(', ') : caregiver.languages}
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Qualifications & Experience
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Controller
              name="qualificationSummary"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Qualification Summary"
                  fullWidth
                  multiline
                  rows={3}
                  error={!!errors.qualificationSummary}
                  helperText={errors.qualificationSummary?.message}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Controller
              name="experienceYears"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  type="number"
                  label="Years of Experience"
                  fullWidth
                  error={!!errors.experienceYears}
                  helperText={errors.experienceYears?.message}
                  onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <Controller
              name="skills"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Special Skills"
                  fullWidth
                  multiline
                  rows={2}
                  error={!!errors.skills}
                  helperText={errors.skills?.message || 'Comma-separated list of skills'}
                />
              )}
            />
          </Grid>
          <Grid item xs={12}>
            <Controller
              name="languages"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Languages"
                  fullWidth
                  error={!!errors.languages}
                  helperText={errors.languages?.message || 'Comma-separated list of languages'}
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

export default QualificationsSection;

