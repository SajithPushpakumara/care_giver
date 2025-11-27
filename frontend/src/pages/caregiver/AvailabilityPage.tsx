import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Grid,
  IconButton,
  Alert,
  Chip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  CalendarToday,
  AccessTime,
  Refresh,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  useAvailability,
  useCreateAvailability,
  useUpdateAvailability,
  useDeleteAvailability,
  AvailabilitySlot,
  AvailabilityFormData,
} from '../../api/hooks/useAvailability';
import LoadingState from '../../components/common/LoadingState';
import EmptyState from '../../components/common/EmptyState';
import { useToast } from '../../components/common/ToastProvider';

const USE_MOCKS = import.meta.env.VITE_USE_MOCKS === 'true';

const schema = yup.object({
  date: yup.string().required('Date is required'),
  timeFrom: yup.string().required('Start time is required'),
  timeTo: yup.string().required('End time is required'),
  availabilityType: yup.string().oneOf(['AVAILABLE', 'NOT_AVAILABLE']).required('Availability type is required'),
}).test('time-range', 'End time must be after start time', function(values) {
  if (values.timeFrom && values.timeTo) {
    return values.timeTo > values.timeFrom;
  }
  return true;
});

const AvailabilityPage: React.FC = () => {
  const [openDialog, setOpenDialog] = useState(false);
  const [editingSlot, setEditingSlot] = useState<AvailabilitySlot | null>(null);
  const { data: slots = [], isLoading } = useAvailability(); // Default to empty array, ignore error state
  const createMutation = useCreateAvailability();
  const updateMutation = useUpdateAvailability();
  const deleteMutation = useDeleteAvailability();
  const { showToast } = useToast();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AvailabilityFormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      date: new Date().toISOString().split('T')[0],
      timeFrom: '08:00',
      timeTo: '17:00',
      availabilityType: 'AVAILABLE',
    },
  });

  const handleOpenDialog = (slot?: AvailabilitySlot) => {
    if (slot) {
      setEditingSlot(slot);
      reset({
        date: slot.date,
        timeFrom: slot.timeFrom,
        timeTo: slot.timeTo,
        availabilityType: slot.availabilityType,
      });
    } else {
      setEditingSlot(null);
      reset({
        date: new Date().toISOString().split('T')[0],
        timeFrom: '08:00',
        timeTo: '17:00',
        availabilityType: 'AVAILABLE',
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingSlot(null);
    reset();
  };

  const onSubmit = async (data: AvailabilityFormData) => {
    try {
      if (editingSlot) {
        await updateMutation.mutateAsync({ id: editingSlot.id, data });
      } else {
        await createMutation.mutateAsync(data);
      }
      handleCloseDialog();
    } catch (error) {
      // Error is handled by the mutation's onError
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this availability slot?')) {
      try {
        await deleteMutation.mutateAsync(id);
      } catch (error) {
        // Error is handled by the mutation's onError
      }
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading availability..." />;
  }

  // slots will always be an array (defaults to [] if undefined)
  // The hook handles all errors gracefully by returning empty array
  const availabilitySlots = slots || [];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            My Availability
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your availability schedule for care assignments
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          Add Availability
        </Button>
      </Box>

      {!USE_MOCKS && (!availabilitySlots || availabilitySlots.length === 0) && (
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2" component="div">
            <strong>Phase 2 Feature:</strong> Availability management is not yet implemented in the backend.
            <br />
            To test this feature, set <code>VITE_USE_MOCKS=true</code> in your environment variables or create a <code>.env</code> file in the frontend directory.
          </Typography>
        </Alert>
      )}

      {USE_MOCKS && (!availabilitySlots || availabilitySlots.length === 0) && (
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            Mock mode is enabled. You can test availability management features with sample data.
          </Typography>
        </Alert>
      )}

      {!availabilitySlots || availabilitySlots.length === 0 ? (
        <EmptyState
          title="No Availability Slots"
          description="Add your availability slots to let admins know when you're available for assignments. This is a Phase 2 feature."
          action={{
            label: 'Add Availability',
            onClick: () => handleOpenDialog(),
          }}
        />
      ) : (
        <Grid container spacing={2}>
          {availabilitySlots.map((slot) => (
            <Grid item xs={12} md={6} key={slot.id}>
              <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <CalendarToday fontSize="small" color="action" />
                      <Typography variant="body1" fontWeight={600}>
                        {slot.date ? new Date(slot.date).toLocaleDateString('en-US', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        }) : 'N/A'}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <AccessTime fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        {slot.timeFrom || 'N/A'} - {slot.timeTo || 'N/A'}
                      </Typography>
                    </Box>
                    <Chip
                      label={slot.availabilityType || 'AVAILABLE'}
                      color={slot.availabilityType === 'AVAILABLE' ? 'success' : 'default'}
                      size="small"
                    />
                  </Box>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(slot)}
                      color="primary"
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(slot.id)}
                      color="error"
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogTitle>
            {editingSlot ? 'Edit Availability Slot' : 'Add Availability Slot'}
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <Controller
                  name="date"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="date"
                      label="Date"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      error={!!errors.date}
                      helperText={errors.date?.message}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="timeFrom"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="time"
                      label="Start Time"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      error={!!errors.timeFrom}
                      helperText={errors.timeFrom?.message}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={6}>
                <Controller
                  name="timeTo"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      type="time"
                      label="End Time"
                      fullWidth
                      InputLabelProps={{ shrink: true }}
                      error={!!errors.timeTo}
                      helperText={errors.timeTo?.message}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <Controller
                  name="availabilityType"
                  control={control}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      select
                      label="Availability Type"
                      fullWidth
                      error={!!errors.availabilityType}
                      helperText={errors.availabilityType?.message}
                    >
                      <MenuItem value="AVAILABLE">Available</MenuItem>
                      <MenuItem value="NOT_AVAILABLE">Not Available</MenuItem>
                    </TextField>
                  )}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={createMutation.isPending || updateMutation.isPending}
            >
              {createMutation.isPending || updateMutation.isPending
                ? 'Saving...'
                : editingSlot
                ? 'Update'
                : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default AvailabilityPage;

