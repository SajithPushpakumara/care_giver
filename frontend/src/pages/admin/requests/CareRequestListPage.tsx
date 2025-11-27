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
} from '@mui/material';
import {
  Search,
  Visibility,
  PersonAdd,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCareRequests } from '../../../api/hooks/useCareRequests';
import { CareRequestStatus } from '../../../types';
import LoadingState from '../../../components/common/LoadingState';
import EmptyState from '../../../components/common/EmptyState';
import StatusChip from '../../../components/common/StatusChip';

const CareRequestListPage: React.FC = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<CareRequestStatus | ''>('');

  const { data: requests, isLoading } = useCareRequests({
    status: statusFilter || undefined,
  });

  if (isLoading) {
    return <LoadingState message="Loading care requests..." />;
  }

  if (!requests || requests.length === 0) {
    return (
      <EmptyState
        title="No Care Requests"
        description="Care requests from customers will appear here."
      />
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Care Requests
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Review and assign caregivers to care requests
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
          <TextField
            select
            label="Filter by Status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as CareRequestStatus | '')}
            sx={{ minWidth: 200 }}
          >
            <MenuItem value="">All Statuses</MenuItem>
            <MenuItem value={CareRequestStatus.NEW}>New</MenuItem>
            <MenuItem value={CareRequestStatus.UNDER_REVIEW}>Under Review</MenuItem>
            <MenuItem value={CareRequestStatus.ASSIGNED}>Assigned</MenuItem>
            <MenuItem value={CareRequestStatus.IN_PROGRESS}>In Progress</MenuItem>
            <MenuItem value={CareRequestStatus.COMPLETED}>Completed</MenuItem>
            <MenuItem value={CareRequestStatus.CANCELLED}>Cancelled</MenuItem>
          </TextField>
        </Box>
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Patient</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Package</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>End Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {requests.map((request) => (
              <TableRow
                key={request.id}
                hover
                sx={{ cursor: 'pointer' }}
                onClick={() => navigate(`/admin/requests/${request.id}`)}
              >
                <TableCell>#{request.id}</TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {request.patientName}
                  </Typography>
                </TableCell>
                <TableCell>{request.customerName}</TableCell>
                <TableCell>{request.packageName}</TableCell>
                <TableCell>
                  {new Date(request.startDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {new Date(request.endDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <StatusChip status={request.status} />
                </TableCell>
                <TableCell>
                  {new Date(request.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => navigate(`/admin/requests/${request.id}`)}
                    >
                      <Visibility />
                    </IconButton>
                  </Tooltip>
                  {(request.status === CareRequestStatus.NEW ||
                    request.status === CareRequestStatus.UNDER_REVIEW) && (
                    <Tooltip title="Assign Caregiver">
                      <IconButton
                        size="small"
                        color="primary"
                        onClick={() => navigate(`/admin/requests/${request.id}/assign`)}
                      >
                        <PersonAdd />
                      </IconButton>
                    </Tooltip>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default CareRequestListPage;
