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
  IconButton,
  Tooltip,
  Chip,
} from '@mui/material';
import {
  Add,
  Visibility,
  Cancel,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCustomerCareRequests, useCancelCareRequest } from '../../../api/hooks/useCareRequests';
import LoadingState from '../../../components/common/LoadingState';
import EmptyState from '../../../components/common/EmptyState';
import StatusChip from '../../../components/common/StatusChip';
import { useToast } from '../../../components/common/ToastProvider';
import { CareRequestStatus } from '../../../types';

const CareRequestListPage: React.FC = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();
  const { data: requests, isLoading } = useCustomerCareRequests();
  const cancelMutation = useCancelCareRequest();

  const handleCancel = async (id: number) => {
    if (!window.confirm('Are you sure you want to cancel this request?')) {
      return;
    }

    try {
      await cancelMutation.mutateAsync(id);
      showSuccess('Care request cancelled successfully');
    } catch (error: any) {
      showError(error?.response?.data?.message || 'Failed to cancel request');
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading care requests..." />;
  }

  if (!requests || requests.length === 0) {
    return (
      <EmptyState
        title="No Care Requests Yet"
        description="Create your first care request to get started."
        action={{
          label: 'Create Care Request',
          onClick: () => navigate('/customer/requests/new'),
        }}
      />
    );
  }

  const canCancel = (status: CareRequestStatus) => {
    return status === CareRequestStatus.NEW || status === CareRequestStatus.UNDER_REVIEW;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          My Care Requests
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/customer/requests/new')}
        >
          Create Request
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Patient</TableCell>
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
                  {new Date(request.endDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <StatusChip status={request.status} />
                </TableCell>
                <TableCell>
                  {new Date(request.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => navigate(`/customer/requests/${request.id}`)}
                    >
                      <Visibility />
                    </IconButton>
                  </Tooltip>
                  {canCancel(request.status) && (
                    <Tooltip title="Cancel Request">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => handleCancel(request.id)}
                        disabled={cancelMutation.isPending}
                      >
                        <Cancel />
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
