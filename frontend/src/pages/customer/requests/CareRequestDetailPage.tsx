import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Divider,
  Alert,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useCareRequest } from '../../../api/hooks/useCareRequests';
import LoadingState from '../../../components/common/LoadingState';
import StatusChip from '../../../components/common/StatusChip';
import { CareRequestStatus } from '../../../types';

const CareRequestDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const requestId = Number(id);

  const { data: request, isLoading } = useCareRequest(requestId);

  if (isLoading) {
    return <LoadingState message="Loading care request details..." />;
  }

  if (!request) {
    return (
      <Box>
        <Alert severity="error">Care request not found</Alert>
        <Button onClick={() => navigate('/customer/requests')} sx={{ mt: 2 }}>
          Back to Requests
        </Button>
      </Box>
    );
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
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/customer/requests')}
        sx={{ mb: 2 }}
      >
        Back to Requests
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Care Request Details
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}>
            <StatusChip status={request.status} />
            <Chip label={`Request #${request.id}`} size="small" variant="outlined" />
          </Box>
        </Box>
      </Box>

      <Grid container spacing={3}>
        {/* Patient Information */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Patient Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {request.patient && (
              <>
                <InfoRow label="Name" value={request.patient.name} />
                <InfoRow label="Age" value={`${request.patient.age} years`} />
                <InfoRow label="Gender" value={request.patient.sex} />
                <InfoRow label="Care Type" value={request.patient.careType.replace('_', ' ')} />
                <InfoRow label="Condition" value={request.patient.conditionDescription} />
              </>
            )}
          </Paper>
        </Grid>

        {/* Package Information */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Package Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {request.package && (
              <>
                <InfoRow label="Package Name" value={request.package.name} />
                <InfoRow label="Category" value={request.package.category.replace('_', ' ')} />
                <InfoRow label="Duration Type" value={request.package.durationType.replace('_', ' ')} />
                <InfoRow
                  label="Base Price"
                  value={`LKR ${request.package.basePrice.toLocaleString()}`}
                />
                <InfoRow label="Description" value={request.package.description} />
              </>
            )}
          </Paper>
        </Grid>

        {/* Request Details */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Request Details
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="Caregiver Type" value={request.caregiverType} />
            <InfoRow label="Start Date" value={new Date(request.startDate).toLocaleDateString()} />
            <InfoRow label="End Date" value={new Date(request.endDate).toLocaleDateString()} />
            <InfoRow label="Time Slot" value={request.timeSlot} />
            <InfoRow label="Service Address" value={request.serviceAddress} />
            {request.specialRequirements && (
              <InfoRow label="Special Requirements" value={request.specialRequirements} />
            )}
          </Paper>
        </Grid>

        {/* Status & Dates */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Status & Timeline
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow
              label="Status"
              value={<StatusChip status={request.status} />}
            />
            <InfoRow
              label="Created"
              value={new Date(request.createdAt).toLocaleString()}
            />
            <InfoRow
              label="Last Updated"
              value={new Date(request.updatedAt).toLocaleString()}
            />
          </Paper>
        </Grid>
      </Grid>

      {request.status === CareRequestStatus.ASSIGNED && (
        <Alert severity="success" sx={{ mt: 3 }}>
          Your care request has been assigned to a caregiver. You will be notified once the assignment is confirmed.
        </Alert>
      )}

      {request.status === CareRequestStatus.IN_PROGRESS && (
        <Alert severity="info" sx={{ mt: 3 }}>
          Care is currently in progress. Contact the assigned caregiver if needed.
        </Alert>
      )}

      {request.status === CareRequestStatus.COMPLETED && (
        <Alert severity="success" sx={{ mt: 3 }}>
          This care request has been completed. An invoice will be generated shortly.
        </Alert>
      )}
    </Box>
  );
};

export default CareRequestDetailPage;

