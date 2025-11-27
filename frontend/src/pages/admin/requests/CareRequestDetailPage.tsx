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
import { ArrowBack, PersonAdd } from '@mui/icons-material';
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
        <Button onClick={() => navigate('/admin/requests')} sx={{ mt: 2 }}>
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

  const canAssign = request.status === CareRequestStatus.NEW || request.status === CareRequestStatus.UNDER_REVIEW;

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/admin/requests')}
        sx={{ mb: 2 }}
      >
        Back to Requests
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Care Request #{request.id}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}>
            <StatusChip status={request.status} />
          </Box>
        </Box>
        {canAssign && (
          <Button
            variant="contained"
            startIcon={<PersonAdd />}
            onClick={() => navigate(`/admin/requests/${request.id}/assign`)}
          >
            Assign Caregiver
          </Button>
        )}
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
                <InfoRow label="Health History" value={request.patient.healthHistory} />
                <InfoRow label="Address" value={request.patient.address} />
                <InfoRow
                  label="Emergency Contact"
                  value={`${request.patient.emergencyContactName} - ${request.patient.emergencyContactNumber}`}
                />
              </>
            )}
          </Paper>
        </Grid>

        {/* Customer Information */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Customer Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            {request.customer && (
              <>
                <InfoRow label="Name" value={request.customer.name} />
                <InfoRow label="Email" value={request.customer.email} />
                <InfoRow label="Contact" value={request.customer.contactNumber} />
                <InfoRow label="Address" value={request.customer.address} />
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
            {request.package && (
              <InfoRow label="Package" value={request.package.name} />
            )}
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

        {/* Status & Timeline */}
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

      {canAssign && (
        <Alert severity="info" sx={{ mt: 3 }}>
          This request is ready for caregiver assignment. Click "Assign Caregiver" to proceed.
        </Alert>
      )}
    </Box>
  );
};

export default CareRequestDetailPage;
