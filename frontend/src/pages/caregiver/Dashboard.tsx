import React from 'react';
import {
  Box,
  Typography,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Alert,
} from '@mui/material';
import {
  Assignment,
  CheckCircle,
  Schedule,
  Visibility,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCaregiverDashboard } from '../../api/hooks/useDashboard';
import LoadingState from '../../components/common/LoadingState';
import StatCard from '../../components/common/StatCard';
import StatusChip from '../../components/common/StatusChip';

const CaregiverDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data: stats, isLoading } = useCaregiverDashboard();

  if (isLoading) {
    return <LoadingState message="Loading dashboard..." />;
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Welcome Back!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Your assignments and schedule
      </Typography>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Total Assignments"
            value={stats?.totalAssignments || 0}
            subtitle="All time"
            icon={<Assignment />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Active Assignments"
            value={stats?.activeAssignments || 0}
            subtitle="Currently active"
            icon={<Schedule />}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Completed Assignments"
            value={stats?.completedAssignments || 0}
            subtitle="Successfully completed"
            icon={<CheckCircle />}
            color="success"
          />
        </Grid>
      </Grid>

      {stats?.upcomingAssignments && stats.upcomingAssignments.length > 0 && (
        <Alert severity="info" sx={{ mb: 3 }}>
          You have {stats.upcomingAssignments.length} upcoming assignment{stats.upcomingAssignments.length > 1 ? 's' : ''}.{' '}
          <Button
            size="small"
            onClick={() => navigate('/caregiver/assignments')}
          >
            View Assignments
          </Button>
        </Alert>
      )}

      {/* Quick Actions */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Quick Actions
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Assignment />}
                onClick={() => navigate('/caregiver/assignments')}
              >
                View My Assignments
              </Button>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Schedule />}
                onClick={() => navigate('/caregiver/availability')}
              >
                Manage Availability
              </Button>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Assignment />}
                onClick={() => navigate('/caregiver/profile')}
              >
                Update Profile
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Important Information
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  Stay Professional
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Always maintain professional conduct and provide quality care.
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  Follow Schedule
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Be punctual and follow your assigned schedule carefully.
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  Report Issues
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Contact admin immediately if you face any challenges.
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  Keep Profile Updated
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Ensure your profile and documents are always up to date.
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Upcoming Assignments */}
      {stats?.upcomingAssignments && stats.upcomingAssignments.length > 0 && (
        <Paper>
          <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={700}>
              Upcoming Assignments
            </Typography>
            <Button
              size="small"
              onClick={() => navigate('/caregiver/assignments')}
            >
              View All
            </Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Patient</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>End Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.upcomingAssignments.map((assignment) => (
                  <TableRow key={assignment.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {assignment.patientName}
                      </Typography>
                    </TableCell>
                    <TableCell>{assignment.customerName}</TableCell>
                    <TableCell>
                      {new Date(assignment.startDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      {new Date(assignment.endDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <StatusChip status={assignment.status} />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => navigate(`/caregiver/assignments/${assignment.id}`)}
                      >
                        View
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Box>
  );
};

export default CaregiverDashboard;
