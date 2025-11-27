import React from 'react';
import { Chip } from '@mui/material';
import {
  CaregiverStatus,
  CareRequestStatus,
  AssignmentStatus,
  PaymentStatus,
  UserStatus,
} from '../../types';

type Status =
  | CaregiverStatus
  | CareRequestStatus
  | AssignmentStatus
  | PaymentStatus
  | UserStatus;

interface StatusChipProps {
  status: Status;
  size?: 'small' | 'medium';
}

const StatusChip: React.FC<StatusChipProps> = ({ status, size = 'small' }) => {
  const getStatusConfig = (status: Status) => {
    const configs: Record<string, { color: any; label: string }> = {
      // Caregiver Status
      PENDING_REVIEW: { color: 'warning', label: 'Pending Review' },
      APPROVED: { color: 'success', label: 'Approved' },
      REJECTED: { color: 'error', label: 'Rejected' },
      BLOCKED: { color: 'error', label: 'Blocked' },

      // Care Request Status
      NEW: { color: 'info', label: 'New' },
      UNDER_REVIEW: { color: 'warning', label: 'Under Review' },
      ASSIGNED: { color: 'primary', label: 'Assigned' },
      IN_PROGRESS: { color: 'info', label: 'In Progress' },
      COMPLETED: { color: 'success', label: 'Completed' },
      CANCELLED: { color: 'default', label: 'Cancelled' },

      // Assignment Status
      ACTIVE: { color: 'success', label: 'Active' },

      // Payment Status
      UNPAID: { color: 'error', label: 'Unpaid' },
      PARTIALLY_PAID: { color: 'warning', label: 'Partially Paid' },
      PAID: { color: 'success', label: 'Paid' },

      // User Status
      ACTIVE: { color: 'success', label: 'Active' },
      INACTIVE: { color: 'default', label: 'Inactive' },
    };

    return configs[status] || { color: 'default', label: status };
  };

  const config = getStatusConfig(status);

  return (
    <Chip
      label={config.label}
      color={config.color}
      size={size}
      sx={{ fontWeight: 600 }}
    />
  );
};

export default StatusChip;

