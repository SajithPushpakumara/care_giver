import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
  IconButton,
  Tooltip,
  Alert,
} from '@mui/material';
import {
  Search,
  Visibility,
  FilterList,
  Add,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCaregivers } from '../../../api/hooks/useCaregivers';
import { CaregiverStatus } from '../../../types';
import LoadingState from '../../../components/common/LoadingState';
import EmptyState from '../../../components/common/EmptyState';
import StatusChip from '../../../components/common/StatusChip';

const CaregiverListPage: React.FC = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<CaregiverStatus | ''>('');
  const [districtFilter, setDistrictFilter] = useState('');

  const { data: caregivers, isLoading, error, refetch, isError } = useCaregivers({
    search: search || undefined,
    status: statusFilter || undefined,
    district: districtFilter || undefined,
  });

  if (isLoading) {
    return <LoadingState message="Loading caregivers..." />;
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
          Failed to load caregivers. Please try again.
        </Alert>
      </Box>
    );
  }

  if (!caregivers || caregivers.length === 0) {
    return (
      <EmptyState
        title="No Caregivers Found"
        description="There are no caregivers in the system yet. They will appear here once they register."
        action={{
          label: 'View Pending Approvals',
          onClick: () => navigate('/admin/caregivers/pending'),
        }}
      />
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Caregivers
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/admin/caregivers/pending')}
        >
          Pending Approvals
        </Button>
      </Box>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            placeholder="Search by name, contact..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ flexGrow: 1, minWidth: 250 }}
          />
          <TextField
            select
            label="Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as CaregiverStatus | '')}
            sx={{ minWidth: 150 }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <FilterList />
                </InputAdornment>
              ),
            }}
          >
            <MenuItem value="">All Statuses</MenuItem>
            <MenuItem value={CaregiverStatus.APPROVED}>Approved</MenuItem>
            <MenuItem value={CaregiverStatus.PENDING_REVIEW}>Pending Review</MenuItem>
            <MenuItem value={CaregiverStatus.REJECTED}>Rejected</MenuItem>
            <MenuItem value={CaregiverStatus.BLOCKED}>Blocked</MenuItem>
          </TextField>
          <TextField
            label="District"
            placeholder="Filter by district"
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            sx={{ minWidth: 150 }}
          />
        </Box>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Full Name</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>District</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Experience</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Registered</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {caregivers.map((caregiver) => (
              <TableRow
                key={caregiver.id}
                hover
                sx={{ cursor: 'pointer' }}
                onClick={() => navigate(`/admin/caregivers/${caregiver.id}`)}
              >
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {caregiver.fullName || 'N/A'}
                  </Typography>
                </TableCell>
                <TableCell>{caregiver.age ?? 'N/A'}</TableCell>
                <TableCell>{caregiver.gender || 'N/A'}</TableCell>
                <TableCell>{caregiver.district || 'N/A'}</TableCell>
                <TableCell>{caregiver.contactNumber || 'N/A'}</TableCell>
                <TableCell>{caregiver.experienceYears || 0} years</TableCell>
                <TableCell>
                  <StatusChip status={caregiver.status} />
                </TableCell>
                <TableCell>
                  {caregiver.createdAt ? new Date(caregiver.createdAt).toLocaleDateString() : 'N/A'}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/admin/caregivers/${caregiver.id}`);
                      }}
                    >
                      <Visibility />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Showing {caregivers.length} caregiver{caregivers.length !== 1 ? 's' : ''}
        </Typography>
      </Box>
    </Box>
  );
};

export default CaregiverListPage;
