import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { TextField, Button, Typography, Paper, Alert } from '@mui/material';
import { authApi } from '../../api/auth';
import { RegisterCustomerRequest } from '../../types';

const schema = yup.object({
  username: yup.string().required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  name: yup.string().required('Name is required'),
  address: yup.string().required('Address is required'),
  contactNumber: yup.string().required('Contact number is required'),
});

const RegisterCustomerPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterCustomerRequest>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: RegisterCustomerRequest) => {
    setError(null);
    setLoading(true);
    try {
      await authApi.registerCustomer(data);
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
    <Paper sx={{ p: 4, width: '100%' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Register as Customer
      </Typography>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField {...register('username')} label="Username" fullWidth margin="normal" error={!!errors.username} helperText={errors.username?.message} />
        <TextField {...register('email')} label="Email" type="email" fullWidth margin="normal" error={!!errors.email} helperText={errors.email?.message} />
        <TextField {...register('password')} label="Password" type="password" fullWidth margin="normal" error={!!errors.password} helperText={errors.password?.message} />
        <TextField {...register('name')} label="Name" fullWidth margin="normal" error={!!errors.name} helperText={errors.name?.message} />
        <TextField {...register('address')} label="Address" fullWidth margin="normal" error={!!errors.address} helperText={errors.address?.message} />
        <TextField {...register('contactNumber')} label="Contact Number" fullWidth margin="normal" error={!!errors.contactNumber} helperText={errors.contactNumber?.message} />
        <Button type="submit" variant="contained" fullWidth sx={{ mt: 3 }} disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </Button>
      </form>
    </Paper>
  );
};

export default RegisterCustomerPage;









