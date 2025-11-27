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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
  Chip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Close,
} from '@mui/icons-material';
import {
  usePackages,
  useCreatePackage,
  useUpdatePackage,
  useDeletePackage,
} from '../../../api/hooks/usePackages';
import { Package, PackageFormData, PackageCategory, DurationType } from '../../../types';
import LoadingState from '../../../components/common/LoadingState';
import EmptyState from '../../../components/common/EmptyState';
import { useForm, Controller } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const packageSchema = yup.object({
  name: yup.string().required('Package name is required'),
  category: yup.string().required('Category is required'),
  durationType: yup.string().required('Duration type is required'),
  basePrice: yup.number().positive('Price must be positive').required('Price is required'),
  description: yup.string().required('Description is required'),
  active: yup.boolean(),
});

const PackageListPage: React.FC = () => {
  const { data: packages, isLoading } = usePackages();
  const createMutation = useCreatePackage();
  const updateMutation = useUpdatePackage();
  const deleteMutation = useDeletePackage();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [packageToDelete, setPackageToDelete] = useState<number | null>(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<PackageFormData>({
    resolver: yupResolver(packageSchema),
    defaultValues: {
      name: '',
      category: PackageCategory.BED_PATIENT,
      durationType: DurationType.DAY,
      basePrice: 0,
      description: '',
      active: true,
    },
  });

  const handleOpenDialog = (pkg?: Package) => {
    if (pkg) {
      setEditingPackage(pkg);
      reset({
        name: pkg.name,
        category: pkg.category,
        durationType: pkg.durationType,
        basePrice: pkg.basePrice,
        description: pkg.description,
        active: pkg.active,
      });
    } else {
      setEditingPackage(null);
      reset({
        name: '',
        category: PackageCategory.BED_PATIENT,
        durationType: DurationType.DAY,
        basePrice: 0,
        description: '',
        active: true,
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingPackage(null);
    reset();
  };

  const onSubmit = async (data: PackageFormData) => {
    try {
      if (editingPackage) {
        await updateMutation.mutateAsync({ id: editingPackage.id, data });
      } else {
        await createMutation.mutateAsync(data);
      }
      handleCloseDialog();
    } catch (error) {
      console.error('Failed to save package:', error);
    }
  };

  const handleDelete = async () => {
    if (packageToDelete) {
      try {
        await deleteMutation.mutateAsync(packageToDelete);
        setDeleteDialogOpen(false);
        setPackageToDelete(null);
      } catch (error) {
        console.error('Failed to delete package:', error);
      }
    }
  };

  if (isLoading) {
    return <LoadingState message="Loading packages..." />;
  }

  if (!packages || packages.length === 0) {
    return (
      <EmptyState
        title="No Packages Yet"
        description="Create your first package to get started with pricing and service offerings."
        action={{
          label: 'Create Package',
          onClick: () => handleOpenDialog(),
        }}
      />
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'LKR',
    }).format(amount);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Packages & Pricing
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => handleOpenDialog()}
        >
          Create Package
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Package Name</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Duration Type</TableCell>
              <TableCell>Base Price</TableCell>
              <TableCell>Description</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {packages.map((pkg) => (
              <TableRow key={pkg.id} hover>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {pkg.name}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip label={pkg.category.replace('_', ' ')} size="small" />
                </TableCell>
                <TableCell>
                  <Chip label={pkg.durationType.replace('_', ' ')} size="small" variant="outlined" />
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {formatCurrency(pkg.basePrice)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Typography variant="body2" noWrap sx={{ maxWidth: 300 }}>
                    {pkg.description}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={pkg.active ? 'Active' : 'Inactive'}
                    color={pkg.active ? 'success' : 'default'}
                    size="small"
                  />
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton
                      size="small"
                      onClick={() => handleOpenDialog(pkg)}
                    >
                      <Edit />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => {
                        setPackageToDelete(pkg.id);
                        setDeleteDialogOpen(true);
                      }}
                    >
                      <Delete />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Package Form Dialog */}
      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            {editingPackage ? 'Edit Package' : 'Create Package'}
            <IconButton onClick={handleCloseDialog} size="small">
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <form onSubmit={handleSubmit(onSubmit)}>
          <DialogContent dividers>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Controller
                name="name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Package Name"
                    fullWidth
                    error={!!errors.name}
                    helperText={errors.name?.message}
                  />
                )}
              />

              <Controller
                name="category"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Category"
                    fullWidth
                    error={!!errors.category}
                    helperText={errors.category?.message}
                  >
                    <MenuItem value={PackageCategory.BED_PATIENT}>Bed Patient</MenuItem>
                    <MenuItem value={PackageCategory.NORMAL_PATIENT}>Normal Patient</MenuItem>
                    <MenuItem value={PackageCategory.OTHER}>Other</MenuItem>
                  </TextField>
                )}
              />

              <Controller
                name="durationType"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Duration Type"
                    fullWidth
                    error={!!errors.durationType}
                    helperText={errors.durationType?.message}
                  >
                    <MenuItem value={DurationType.DAY}>Full Day</MenuItem>
                    <MenuItem value={DurationType.HALF_DAY}>Half Day</MenuItem>
                    <MenuItem value={DurationType.WEEK}>Week</MenuItem>
                    <MenuItem value={DurationType.MONTH}>Month</MenuItem>
                  </TextField>
                )}
              />

              <Controller
                name="basePrice"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    type="number"
                    label="Base Price (LKR)"
                    fullWidth
                    error={!!errors.basePrice}
                    helperText={errors.basePrice?.message}
                  />
                )}
              />

              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Description"
                    multiline
                    rows={3}
                    fullWidth
                    error={!!errors.description}
                    helperText={errors.description?.message}
                  />
                )}
              />

              <Controller
                name="active"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={<Switch {...field} checked={field.value} />}
                    label="Active (available for selection)"
                  />
                )}
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting || createMutation.isPending || updateMutation.isPending}
            >
              {editingPackage ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this package? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleDelete}
            color="error"
            variant="contained"
            disabled={deleteMutation.isPending}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PackageListPage;
