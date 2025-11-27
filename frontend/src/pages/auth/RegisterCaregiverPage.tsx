import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button, Box, Typography, Paper, Alert, Grid } from '@mui/material';
import { authApi } from '../../api/auth';
import { RegisterCaregiverRequest } from '../../types';

const schema = yup.object({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  fullName: yup.string().required('Full name is required'),
  age: yup.number().positive().integer().required('Age is required'),
  gender: yup.string().required('Gender is required'),
  address: yup.string().required('Address is required'),
  district: yup.string().required('District is required'),
  postalCode: yup.string().required('Postal code is required'),
  contactNumber: yup.string().required('Contact number is required'),
  maritalStatus: yup.string().required('Marital status is required'),
  idType: yup.string().required('ID type is required'),
  idNumber: yup.string().required('ID number is required'),
  qualificationSummary: yup.string().required('Qualification summary is required'),
  experienceYears: yup.number().min(0).required('Experience years is required'),
  skills: yup.string().required('Skills are required'),
  languages: yup.string().required('Languages are required'),
  bankName: yup.string().required('Bank name is required'),
  bankBranch: yup.string().required('Bank branch is required'),
  accountName: yup.string().required('Account name is required'),
  accountNumber: yup.string().required('Account number is required'),
});

const RegisterCaregiverPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterCaregiverRequest & { skills: string; languages: string }>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    setError(null);
    setLoading(true);
    try {
      const submitData: RegisterCaregiverRequest = {
        ...data,
        skills: data.skills.split(',').map((s: string) => s.trim()),
        languages: data.languages.split(',').map((l: string) => l.trim()),
      };
      await authApi.registerCaregiver(submitData);
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <Paper sx={{ p: 4, width: '100%' }}>
        <Alert severity="success">Registration successful! Redirecting to login...</Alert>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 4, width: '100%', maxHeight: '90vh', overflow: 'auto' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Register as Caregiver
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField {...register('username')} label="Username" fullWidth error={!!errors.username} helperText={errors.username?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('email')} label="Email" type="email" fullWidth error={!!errors.email} helperText={errors.email?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('password')} label="Password" type="password" fullWidth error={!!errors.password} helperText={errors.password?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('fullName')} label="Full Name" fullWidth error={!!errors.fullName} helperText={errors.fullName?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('age')} label="Age" type="number" fullWidth error={!!errors.age} helperText={errors.age?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('gender')} label="Gender" fullWidth error={!!errors.gender} helperText={errors.gender?.message} />
          </Grid>
          <Grid item xs={12}>
            <TextField {...register('address')} label="Address" fullWidth error={!!errors.address} helperText={errors.address?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('district')} label="District" fullWidth error={!!errors.district} helperText={errors.district?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('postalCode')} label="Postal Code" fullWidth error={!!errors.postalCode} helperText={errors.postalCode?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('contactNumber')} label="Contact Number" fullWidth error={!!errors.contactNumber} helperText={errors.contactNumber?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('maritalStatus')} label="Marital Status" fullWidth error={!!errors.maritalStatus} helperText={errors.maritalStatus?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('idType')} label="ID Type" fullWidth error={!!errors.idType} helperText={errors.idType?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('idNumber')} label="ID Number" fullWidth error={!!errors.idNumber} helperText={errors.idNumber?.message} />
          </Grid>
          <Grid item xs={12}>
            <TextField {...register('qualificationSummary')} label="Qualification Summary" multiline rows={3} fullWidth error={!!errors.qualificationSummary} helperText={errors.qualificationSummary?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('experienceYears')} label="Experience Years" type="number" fullWidth error={!!errors.experienceYears} helperText={errors.experienceYears?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('skills')} label="Skills (comma-separated)" fullWidth error={!!errors.skills} helperText={errors.skills?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('languages')} label="Languages (comma-separated)" fullWidth error={!!errors.languages} helperText={errors.languages?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('bankName')} label="Bank Name" fullWidth error={!!errors.bankName} helperText={errors.bankName?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('bankBranch')} label="Bank Branch" fullWidth error={!!errors.bankBranch} helperText={errors.bankBranch?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('accountName')} label="Account Name" fullWidth error={!!errors.accountName} helperText={errors.accountName?.message} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField {...register('accountNumber')} label="Account Number" fullWidth error={!!errors.accountNumber} helperText={errors.accountNumber?.message} />
          </Grid>
        </Grid>
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }} disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </Button>
      </form>
    </Paper>
  );
};

export default RegisterCaregiverPage;









