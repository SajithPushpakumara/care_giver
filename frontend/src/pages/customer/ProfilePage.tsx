import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Divider,
} from '@mui/material';
import { Edit } from '@mui/icons-material';
import { useAuth } from '../../auth/AuthContext';
import LoadingState from '../../components/common/LoadingState';
import StatusChip from '../../components/common/StatusChip';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return <LoadingState message="Loading profile..." />;
  }

  const InfoRow = ({ label, value }: { label: string; value: React.ReactNode }) => (
    <Box sx={{ py: 1.5 }}>
      <Typography variant="caption" color="text.secondary" fontWeight={600}>
        {label}
      </Typography>
      <Typography variant="body1">{value || 'N/A'}</Typography>
    </Box>
  );

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        My Profile
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        View and manage your customer profile
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight={700}>
                Account Information
              </Typography>
              <Button size="small" startIcon={<Edit />} variant="outlined">
                Edit Profile
              </Button>
            </Box>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="Username" value={user.username} />
            <InfoRow label="Email" value={user.email} />
            <InfoRow label="Role" value={user.role} />
            <InfoRow label="Status" value={<StatusChip status={user.status} />} />
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ProfilePage;
