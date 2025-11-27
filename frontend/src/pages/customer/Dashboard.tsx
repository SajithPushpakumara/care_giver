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
  LocalHospital,
  RequestPage,
  Receipt,
  Add,
  Visibility,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCustomerDashboard } from '../../api/hooks/useDashboard';
import LoadingState from '../../components/common/LoadingState';
import StatCard from '../../components/common/StatCard';
import StatusChip from '../../components/common/StatusChip';

const CustomerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { data: stats, isLoading } = useCustomerDashboard();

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
        Welcome Back!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Manage your patients and care requests
      </Typography>

      {/* Stats Grid */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="My Patients"
            value={stats?.totalPatients || 0}
            subtitle="Registered patients"
            icon={<LocalHospital />}
            color="primary"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Care Requests"
            value={stats?.totalRequests || 0}
            subtitle={`${stats?.activeRequests || 0} active`}
            icon={<RequestPage />}
            color="info"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Invoices"
            value={stats?.totalInvoices || 0}
            subtitle={`${stats?.unpaidInvoices || 0} unpaid`}
            icon={<Receipt />}
            color="success"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Button
              variant="contained"
              size="large"
              startIcon={<Add />}
              fullWidth
              onClick={() => navigate('/customer/requests/new')}
              sx={{ height: '100%', minHeight: 120 }}
            >
              Request Care
            </Button>
          </Box>
        </Grid>
      </Grid>

      {stats?.unpaidInvoices && stats.unpaidInvoices > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          You have {stats.unpaidInvoices} unpaid invoice{stats.unpaidInvoices > 1 ? 's' : ''}.{' '}
          <Button
            size="small"
            onClick={() => navigate('/customer/invoices')}
          >
            View Invoices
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
                startIcon={<Add />}
                onClick={() => navigate('/customer/patients/new')}
              >
                Add New Patient
              </Button>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<RequestPage />}
                onClick={() => navigate('/customer/requests/new')}
              >
                Create Care Request
              </Button>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<LocalHospital />}
                onClick={() => navigate('/customer/patients')}
              >
                View My Patients
              </Button>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<Receipt />}
                onClick={() => navigate('/customer/invoices')}
              >
                View Invoices
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              How It Works
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  1. Add Your Patients
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Register patients who need care with their medical information.
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  2. Create Care Request
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Submit a care request for your patient with your requirements.
                </Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  3. Admin Assigns Caregiver
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Our admin will review and assign a qualified caregiver.
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" fontWeight={600} gutterBottom>
                  4. Receive Care & Invoice
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Caregiver provides care and you receive an invoice for payment.
                </Typography>
              </Box>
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
              onClick={() => navigate('/customer/requests')}
            >
              View All
            </Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Patient</TableCell>
                  <TableCell>Package</TableCell>
                  <TableCell>Start Date</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.recentRequests.map((request) => (
                  <TableRow key={request.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {request.patientName}
                      </Typography>
                    </TableCell>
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
                        onClick={() => navigate(`/customer/requests/${request.id}`)}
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

      {/* Recent Invoices */}
      {stats?.recentInvoices && stats.recentInvoices.length > 0 && (
        <Paper>
          <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight={700}>
              Recent Invoices
            </Typography>
            <Button
              size="small"
              onClick={() => navigate('/customer/invoices')}
            >
              View All
            </Button>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Invoice Number</TableCell>
                  <TableCell>Issue Date</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {stats.recentInvoices.map((invoice) => (
                  <TableRow key={invoice.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600}>
                        {invoice.invoiceNumber}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {new Date(invoice.issueDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{formatCurrency(invoice.netAmount)}</TableCell>
                    <TableCell>
                      <StatusChip status={invoice.paymentStatus} />
                    </TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        startIcon={<Visibility />}
                        onClick={() => navigate(`/customer/invoices/${invoice.id}`)}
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

export default CustomerDashboard;
