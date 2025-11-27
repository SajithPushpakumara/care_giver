import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Block,
  ArrowBack,
  Download,
  Person,
  Refresh,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import {
  useCaregiver,
  useApproveCaregiver,
  useRejectCaregiver,
  useToggleBlockCaregiver,
} from '../../../api/hooks/useCaregivers';
import { CaregiverStatus } from '../../../types';
import LoadingState from '../../../components/common/LoadingState';
import StatusChip from '../../../components/common/StatusChip';

const CaregiverDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const caregiverId = Number(id);

  const { data: caregiver, isLoading, error, refetch, isError } = useCaregiver(caregiverId);
  const approveMutation = useApproveCaregiver();
  const rejectMutation = useRejectCaregiver();
  const toggleBlockMutation = useToggleBlockCaregiver();

  const [actionDialog, setActionDialog] = useState<{
    open: boolean;
    type: 'approve' | 'reject' | 'block' | null;
  }>({ open: false, type: null });
  const [comment, setComment] = useState('');

  if (isLoading) {
    return <LoadingState message="Loading caregiver details..." />;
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
          sx={{ mb: 2 }}
        >
          Failed to load caregiver details. Please try again.
        </Alert>
        <Button onClick={() => navigate('/admin/caregivers')} startIcon={<ArrowBack />}>
          Back to Caregivers
        </Button>
      </Box>
    );
  }

  if (!caregiver) {
    return (
      <Box>
        <Alert severity="warning">Caregiver not found</Alert>
        <Button onClick={() => navigate('/admin/caregivers')} sx={{ mt: 2 }} startIcon={<ArrowBack />}>
          Back to Caregivers
        </Button>
      </Box>
    );
  }

  const handleApprove = async () => {
    try {
      await approveMutation.mutateAsync({
        id: caregiverId,
        data: { comment: comment || undefined },
      });
      setActionDialog({ open: false, type: null });
      setComment('');
      // Optionally navigate back to list after successful approval
      setTimeout(() => {
        navigate('/admin/caregivers');
      }, 1500);
    } catch (error) {
      // Error is handled by mutation's onError
    }
  };

  const handleReject = async () => {
    if (!comment.trim()) {
      return;
    }
    try {
      await rejectMutation.mutateAsync({
        id: caregiverId,
        data: { comment },
      });
      setActionDialog({ open: false, type: null });
      setComment('');
      // Optionally navigate back to list after successful rejection
      setTimeout(() => {
        navigate('/admin/caregivers');
      }, 1500);
    } catch (error) {
      // Error is handled by mutation's onError
    }
  };

  const handleToggleBlock = async () => {
    try {
      await toggleBlockMutation.mutateAsync(caregiverId);
      setActionDialog({ open: false, type: null });
      setComment('');
    } catch (error) {
      // Error is handled by mutation's onError
    }
  };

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
        onClick={() => navigate('/admin/caregivers')}
        sx={{ mb: 2 }}
      >
        Back to Caregivers
      </Button>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            {caregiver.fullName}
          </Typography>
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <StatusChip status={caregiver.status} />
            <Chip label={caregiver.gender} size="small" />
            <Chip label={`${caregiver.age} years old`} size="small" />
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 1 }}>
          {caregiver.status === CaregiverStatus.PENDING_REVIEW && (
            <>
              <Button
                variant="contained"
                color="success"
                startIcon={<CheckCircle />}
                onClick={() => setActionDialog({ open: true, type: 'approve' })}
              >
                Approve
              </Button>
              <Button
                variant="outlined"
                color="error"
                startIcon={<Cancel />}
                onClick={() => setActionDialog({ open: true, type: 'reject' })}
              >
                Reject
              </Button>
            </>
          )}
          {caregiver.status === CaregiverStatus.APPROVED && (
            <Button
              variant="outlined"
              color="error"
              startIcon={<Block />}
              onClick={() => setActionDialog({ open: true, type: 'block' })}
            >
              Block
            </Button>
          )}
          {caregiver.status === CaregiverStatus.BLOCKED && (
            <Button
              variant="contained"
              color="success"
              startIcon={<CheckCircle />}
              onClick={() => setActionDialog({ open: true, type: 'block' })}
            >
              Unblock
            </Button>
          )}
        </Box>
      </Box>

      {caregiver.reviewComment && (
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2" fontWeight={600}>
            Review Comment:
          </Typography>
          <Typography variant="body2">{caregiver.reviewComment}</Typography>
        </Alert>
      )}

      <Grid container spacing={3}>
        {/* Personal Information */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Personal Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="Full Name" value={caregiver.fullName} />
            <InfoRow label="Age" value={caregiver.age} />
            <InfoRow label="Gender" value={caregiver.gender} />
            <InfoRow label="Marital Status" value={caregiver.maritalStatus} />
            <InfoRow label="Contact Number" value={caregiver.contactNumber} />
          </Paper>
        </Grid>

        {/* Address Information */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Address Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="Address" value={caregiver.address} />
            <InfoRow label="District" value={caregiver.district} />
            <InfoRow label="Postal Code" value={caregiver.postalCode} />
          </Paper>
        </Grid>

        {/* Identification */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Identification
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="ID Type" value={caregiver.idType} />
            <InfoRow label="ID Number" value={caregiver.idNumber} />
            {caregiver.idCopyUrl && (
              <Button
                startIcon={<Download />}
                variant="outlined"
                size="small"
                onClick={() => window.open(caregiver.idCopyUrl, '_blank')}
                sx={{ mt: 1 }}
              >
                View ID Copy
              </Button>
            )}
          </Paper>
        </Grid>

        {/* Professional Information */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Professional Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="Qualification" value={caregiver.qualificationSummary} />
            <InfoRow label="Experience" value={`${caregiver.experienceYears} years`} />
            <InfoRow 
              label="Skills" 
              value={
                Array.isArray(caregiver.skills) 
                  ? caregiver.skills.join(', ') 
                  : caregiver.skills
              } 
            />
            <InfoRow 
              label="Languages" 
              value={
                Array.isArray(caregiver.languages) 
                  ? caregiver.languages.join(', ') 
                  : caregiver.languages
              } 
            />
          </Paper>
        </Grid>

        {/* Bank Details */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Bank Details
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <InfoRow label="Bank Name" value={caregiver.bankName} />
            <InfoRow label="Branch" value={caregiver.bankBranch} />
            <InfoRow label="Account Name" value={caregiver.accountName} />
            <InfoRow label="Account Number" value={caregiver.accountNumber} />
          </Paper>
        </Grid>

        {/* Documents */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Documents
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {caregiver.profileImageUrl ? (
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" sx={{ mb: 0.5 }}>
                    Profile Image
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <Button
                      startIcon={<Download />}
                      variant="outlined"
                      size="small"
                      onClick={() => window.open(caregiver.profileImageUrl, '_blank')}
                    >
                      View/Download
                    </Button>
                    {caregiver.profileImageUrl.match(/\.(jpg|jpeg|png|gif)$/i) && (
                      <Box
                        component="img"
                        src={caregiver.profileImageUrl}
                        alt="Profile"
                        sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1 }}
                      />
                    )}
                  </Box>
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">No profile image uploaded</Typography>
              )}
              
              {caregiver.cvUrl ? (
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" sx={{ mb: 0.5 }}>
                    CV/Resume
                  </Typography>
                  <Button
                    startIcon={<Download />}
                    variant="outlined"
                    size="small"
                    onClick={() => window.open(caregiver.cvUrl, '_blank')}
                  >
                    View/Download CV
                  </Button>
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">No CV uploaded</Typography>
              )}
              
              {caregiver.gramaSevakaCertificateUrl ? (
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" sx={{ mb: 0.5 }}>
                    Grama Sevaka Certificate
                  </Typography>
                  <Button
                    startIcon={<Download />}
                    variant="outlined"
                    size="small"
                    onClick={() => window.open(caregiver.gramaSevakaCertificateUrl, '_blank')}
                  >
                    View/Download Certificate
                  </Button>
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary">No certificate uploaded</Typography>
              )}
              
              {caregiver.idCopyUrl && (
                <Box>
                  <Typography variant="caption" color="text.secondary" fontWeight={600} display="block" sx={{ mb: 0.5 }}>
                    ID Copy
                  </Typography>
                  <Button
                    startIcon={<Download />}
                    variant="outlined"
                    size="small"
                    onClick={() => window.open(caregiver.idCopyUrl, '_blank')}
                  >
                    View/Download ID Copy
                  </Button>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Registration Info */}
        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Registration Information
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <InfoRow
                  label="Registered On"
                  value={new Date(caregiver.createdAt).toLocaleString()}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <InfoRow
                  label="Last Updated"
                  value={new Date(caregiver.updatedAt).toLocaleString()}
                />
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>

      {/* Action Dialog */}
      <Dialog
        open={actionDialog.open}
        onClose={() => {
          if (!approveMutation.isPending && !rejectMutation.isPending && !toggleBlockMutation.isPending) {
            setActionDialog({ open: false, type: null });
            setComment('');
          }
        }}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {actionDialog.type === 'approve' && 'Approve Caregiver'}
          {actionDialog.type === 'reject' && 'Reject Caregiver'}
          {actionDialog.type === 'block' && (caregiver.status === CaregiverStatus.BLOCKED ? 'Unblock Caregiver' : 'Block Caregiver')}
        </DialogTitle>
        <DialogContent>
          {actionDialog.type === 'reject' && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              Rejecting a caregiver requires a mandatory reason. This action cannot be undone easily.
            </Alert>
          )}
          {actionDialog.type === 'block' && caregiver.status === CaregiverStatus.APPROVED && (
            <Alert severity="warning" sx={{ mb: 2 }}>
              Blocking a caregiver will prevent them from receiving new assignments. They can be unblocked later.
            </Alert>
          )}
          <TextField
            fullWidth
            multiline
            rows={4}
            label={actionDialog.type === 'reject' ? 'Reason (Required)' : 'Comment (Optional)'}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={
              actionDialog.type === 'approve'
                ? 'Add any notes about the approval...'
                : actionDialog.type === 'reject'
                ? 'Please provide a reason for rejection...'
                : 'Add any notes about blocking/unblocking...'
            }
            error={actionDialog.type === 'reject' && !comment.trim()}
            helperText={
              actionDialog.type === 'reject' && !comment.trim()
                ? 'Reason is required for rejection'
                : actionDialog.type === 'reject'
                ? 'This reason will be visible to the caregiver'
                : ''
            }
            sx={{ mt: 2 }}
            disabled={approveMutation.isPending || rejectMutation.isPending || toggleBlockMutation.isPending}
          />
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => {
              setActionDialog({ open: false, type: null });
              setComment('');
            }}
            disabled={approveMutation.isPending || rejectMutation.isPending || toggleBlockMutation.isPending}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            color={actionDialog.type === 'reject' || (actionDialog.type === 'block' && caregiver.status === CaregiverStatus.APPROVED) ? 'error' : 'success'}
            onClick={() => {
              if (actionDialog.type === 'approve') handleApprove();
              else if (actionDialog.type === 'reject') handleReject();
              else if (actionDialog.type === 'block') handleToggleBlock();
            }}
            disabled={
              (actionDialog.type === 'reject' && !comment.trim()) ||
              approveMutation.isPending ||
              rejectMutation.isPending ||
              toggleBlockMutation.isPending
            }
            startIcon={
              approveMutation.isPending || rejectMutation.isPending || toggleBlockMutation.isPending ? (
                <CircularProgress size={20} color="inherit" />
              ) : undefined
            }
          >
            {approveMutation.isPending || rejectMutation.isPending || toggleBlockMutation.isPending
              ? 'Processing...'
              : 'Confirm'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CaregiverDetailPage;
