import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Divider,
  Alert,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useAssignment } from '../../api/hooks/useAssignments';
import LoadingState from '../../components/common/LoadingState';
import StatusChip from '../../components/common/StatusChip';

const AssignmentDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const assignmentId = Number(id);

  const { data: assignment, isLoading } = useAssignment(assignmentId);

  if (isLoading) {
    return <LoadingState message="Loading assignment details..." />;
  }

  if (!assignment) {
    return (
      <Box>
        <Alert severity="error">Assignment not found</Alert>
        <Button onClick={() => navigate('/caregiver/assignments')} sx={{ mt: 2 }}>
          Back to Assignments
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

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'LKR',
    }).format(amount);
  };

  return (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/caregiver/assignments')}
        sx={{ mb: 2 }}
      >
        Back to Assignments
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Assignment #{assignment.id}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}>
            <StatusChip status={assignment.status} />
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
            {assignment.careRequest?.patient && (
              <>
                <InfoRow label="Name" value={assignment.careRequest.patient.name} />
                <InfoRow label="Age" value={`${assignment.careRequest.patient.age} years`} />
                <InfoRow label="Gender" value={assignment.careRequest.patient.sex} />
                <InfoRow label="Care Type" value={assignment.careRequest.patient.careType.replace('_', ' ')} />
                <InfoRow label="Condition" value={assignment.careRequest.patient.conditionDescription} />
                <InfoRow label="Address" value={assignment.careRequest.patient.address} />
                <InfoRow
                  label="Emergency Contact"
                  value={`${assignment.careRequest.patient.emergencyContactName} - ${assignment.careRequest.patient.emergencyContactNumber}`}
                />
              </>
            )}
          </Paper>
        </Grid>

        {/* Assignment Details */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Assignment Details
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="Start Date" value={new Date(assignment.startDate).toLocaleDateString()} />
            <InfoRow label="End Date" value={new Date(assignment.endDate).toLocaleDateString()} />
            <InfoRow
              label="Agreed Amount"
              value={formatCurrency(assignment.agreedPackageAmount)}
            />
            {assignment.careRequest && (
              <>
                <InfoRow label="Time Slot" value={assignment.careRequest.timeSlot} />
                <InfoRow label="Service Address" value={assignment.careRequest.serviceAddress} />
                {assignment.careRequest.specialRequirements && (
                  <InfoRow label="Special Requirements" value={assignment.careRequest.specialRequirements} />
                )}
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
            {assignment.careRequest?.customer && (
              <>
                <InfoRow label="Name" value={assignment.careRequest.customer.name} />
                <InfoRow label="Contact" value={assignment.careRequest.customer.contactNumber} />
                <InfoRow label="Email" value={assignment.careRequest.customer.email} />
                <InfoRow label="Address" value={assignment.careRequest.customer.address} />
              </>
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
              value={<StatusChip status={assignment.status} />}
            />
            <InfoRow
              label="Created"
              value={new Date(assignment.createdAt).toLocaleString()}
            />
            <InfoRow
              label="Last Updated"
              value={new Date(assignment.updatedAt).toLocaleString()}
            />
          </Paper>
        </Grid>
      </Grid>

      {assignment.status === 'ACTIVE' && (
        <Alert severity="info" sx={{ mt: 3 }}>
          This assignment is currently active. Please provide quality care and follow the schedule.
        </Alert>
      )}
    </Box>
  );
};

export default AssignmentDetailPage;

