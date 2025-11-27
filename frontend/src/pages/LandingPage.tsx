import { Link, Button, Container, Typography, Box } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuth } from '../auth/AuthContext';

const LandingPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    // Redirect authenticated users to their dashboard
    if (isAuthenticated && user) {
      switch (user.role) {
        case 'ADMIN':
          navigate('/admin/dashboard', { replace: true });
          break;
        case 'CAREGIVER':
          navigate('/caregiver/dashboard', { replace: true });
          break;
        case 'CUSTOMER':
          navigate('/customer/dashboard', { replace: true });
          break;
      }
    }
  }, [isAuthenticated, user, navigate]);

  return (
    <Container maxWidth="md">
      <Box sx={{ textAlign: 'center', mt: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Caregiver Management System
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Connecting caregivers with those who need care
        </Typography>
        <Box sx={{ mt: 4, display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button variant="contained" size="large" onClick={() => navigate('/login')}>
            Login
          </Button>
          <Button variant="outlined" size="large" onClick={() => navigate('/register/caregiver')}>
            Register as Caregiver
          </Button>
          <Button variant="outlined" size="large" onClick={() => navigate('/register/customer')}>
            Register as Customer
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default LandingPage;









