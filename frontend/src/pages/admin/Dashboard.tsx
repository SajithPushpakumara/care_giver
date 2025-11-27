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
} from '@mui/material';
import {
  People,
  Assignment,
  Receipt,
  TrendingUp,
  Visibility,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAdminDashboard } from '../../api/hooks/useDashboard';
import LoadingState from '../../components/common/LoadingState';
import StatCard from '../../components/common/StatCard';
import StatusChip from '../../components/common/StatusChip';

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data: stats, isLoading } = useAdminDashboard();

  if (isLoading) {
    return <LoadingState message="Loading dashboard..." />;
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'LKR',
    }).format(amount);
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Admin Dashboard
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Overview of caregivers, requests, and revenue
      </Typography>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Approved Caregivers"
            value={stats?.totalCaregiversApproved || 0}
            subtitle={`${stats?.totalCaregiversPending || 0} pending approval`}
            icon={<People />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Customers"
            value={stats?.totalCustomers || 0}
            subtitle={`${stats?.totalPatients || 0} patients registered`}
            icon={<People />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Assignments"
            value={stats?.activeAssignmentsToday || 0}
            subtitle="Today"
            icon={<Assignment />}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Revenue"
            value={formatCurrency(stats?.totalRevenue || 0)}
            subtitle={`${formatCurrency(stats?.monthlyRevenue || 0)} this month`}
            icon={<TrendingUp />}
            color="success"
          />
        </Grid>
      </Grid>

      {/* Caregiver Status Summary */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight={700}>
                Caregiver Status
              </Typography>
              <Button
                size="small"
                onClick={() => navigate('/admin/caregivers')}
              >
                View All
              </Button>
            </Box>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ p: 2, bgcolor: 'success.light', borderRadius: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="success.dark">
                    {stats?.totalCaregiversApproved || 0}
                  </Typography>
                  <Typography variant="body2" color="success.dark">
                    Approved
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ p: 2, bgcolor: 'warning.light', borderRadius: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="warning.dark">
                    {stats?.totalCaregiversPending || 0}
                  </Typography>
                  <Typography variant="body2" color="warning.dark">
                    Pending
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ p: 2, bgcolor: 'error.light', borderRadius: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="error.dark">
                    {stats?.totalCaregiversRejected || 0}
                  </Typography>
                  <Typography variant="body2" color="error.dark">
                    Rejected
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ p: 2, bgcolor: 'grey.300', borderRadius: 2 }}>
                  <Typography variant="h4" fontWeight={700}>
                    {stats?.totalCaregiversBlocked || 0}
                  </Typography>
                  <Typography variant="body2">
                    Blocked
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Quick Actions
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/admin/caregivers/pending')}
              >
                Review Pending Caregivers ({stats?.totalCaregiversPending || 0})
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/admin/requests')}
              >
                View Care Requests
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/admin/packages')}
              >
                Manage Packages
              </Button>
              <Button
                variant="outlined"
                fullWidth
                onClick={() => navigate('/admin/invoices')}
              >
                View Invoices
              </Button>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Requests */}
      {stats?.recentRequests && stats.recentRequests.length > 0 && (
        <Paper sx={{ mb: 3 }}>
          <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={700}>
              Recent Care Requests
            </Typography>
            <Button
              size="small"
              onClick={() => navigate('/admin/requests')}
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
                  <TableCell>Package</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.recentRequests.slice(0, 5).map((request) => (
                  <TableRow key={request.id} hover>
                    <TableCell>{request.patientName}</TableCell>
                    <TableCell>{request.customerName}</TableCell>
                    <TableCell>{request.packageName}</TableCell>
                    <TableCell>
                      {new Date(request.startDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <StatusChip status={request.status} />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => navigate(`/admin/requests/${request.id}`)}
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

      {/* Recent Assignments */}
      {stats?.recentAssignments && stats.recentAssignments.length > 0 && (
        <Paper>
          <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={700}>
              Recent Assignments
            </Typography>
            <Button
              size="small"
              onClick={() => navigate('/admin/assignments')}
            >
              View All
            </Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Caregiver</TableCell>
                  <TableCell>Patient</TableCell>
                  <TableCell>Customer</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.recentAssignments.slice(0, 5).map((assignment) => (
                  <TableRow key={assignment.id} hover>
                    <TableCell>{assignment.caregiverName}</TableCell>
                    <TableCell>{assignment.patientName}</TableCell>
                    <TableCell>{assignment.customerName}</TableCell>
                    <TableCell>
                      {new Date(assignment.startDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <StatusChip status={assignment.status} />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => navigate(`/admin/assignments/${assignment.id}`)}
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

export default AdminDashboard;
