import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Card,
  CardContent,
  CardActions,
  Button,
  Grid,
  Chip,
  Avatar,
  Divider,
  Alert,
} from '@mui/material';
import {
  Person,
  Phone,
  LocationOn,
  WorkHistory,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { usePendingCaregivers } from '../../../api/hooks/useCaregivers';
import LoadingState from '../../../components/common/LoadingState';
import EmptyState from '../../../components/common/EmptyState';

const PendingCaregiversPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: caregivers, isLoading, error, refetch, isError } = usePendingCaregivers();

  if (isLoading) {
    return <LoadingState message="Loading pending caregivers..." />;
  }

  if (isError) {
    return (
      <Box>
        <Alert 
          severity="error" 
          action={
            <Button color="inherit" size="small" onClick={() => refetch()}>
              Retry
            </Button>
          }
          sx={{ mb: 3 }}
        >
          Failed to load pending caregivers. Please try again.
        </Alert>
        <Button onClick={() => navigate('/admin/caregivers')}>
          View All Caregivers
        </Button>
      </Box>
    );
  }

  if (!caregivers || caregivers.length === 0) {
    return (
      <EmptyState
        title="No Pending Approvals"
        description="There are no caregivers waiting for approval at the moment."
        icon={<CheckCircle />}
        action={{
          label: 'View All Caregivers',
          onClick: () => navigate('/admin/caregivers'),
        }}
      />
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Pending Caregiver Approvals
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Review and approve or reject caregiver registrations
        </Typography>
      </Box>

      <Paper sx={{ p: 2, mb: 3, bgcolor: 'warning.light', color: 'warning.contrastText' }}>
        <Typography variant="body2" fontWeight={600}>
          ⚠️ {caregivers.length} caregiver{caregivers.length !== 1 ? 's' : ''} waiting for approval
        </Typography>
      </Paper>

      <Grid container spacing={3}>
        {caregivers.map((caregiver) => (
          <Grid item xs={12} md={6} lg={4} key={caregiver.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: 'primary.main',
                      mr: 2,
                    }}
                  >
                    <Person sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>
                      {caregiver.fullName || 'N/A'}
                    </Typography>
                    <Chip
                      label={`${caregiver.age || 0} years old`}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocationOn fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {caregiver.district || 'N/A'}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Phone fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {caregiver.contactNumber || 'N/A'}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <WorkHistory fontSize="small" color="action" />
                    <Typography variant="body2" color="text.secondary">
                      {caregiver.experienceYears || 0} years experience
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mt: 2 }}>
                  <Chip
                    label={caregiver.gender || 'N/A'}
                    size="small"
                    variant="outlined"
                    sx={{ mr: 1 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    Registered:{' '}
                    {caregiver.createdAt ? new Date(caregiver.createdAt).toLocaleDateString() : 'N/A'}
                  </Typography>
                </Box>
              </CardContent>

              <Divider />

              <CardActions sx={{ p: 2, gap: 1 }}>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<CheckCircle />}
                  onClick={() => navigate(`/admin/caregivers/${caregiver.id}`)}
                >
                  Review
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PendingCaregiversPage;

