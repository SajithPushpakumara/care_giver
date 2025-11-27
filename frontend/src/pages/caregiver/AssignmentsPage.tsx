import React from 'react';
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
  IconButton,
  Tooltip,
} from '@mui/material';
import { Visibility } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCaregiverAssignments } from '../../api/hooks/useAssignments';
import LoadingState from '../../components/common/LoadingState';
import EmptyState from '../../components/common/EmptyState';
import StatusChip from '../../components/common/StatusChip';

const AssignmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: assignments, isLoading } = useCaregiverAssignments();

  if (isLoading) {
    return <LoadingState message="Loading assignments..." />;
  }

  if (!assignments || assignments.length === 0) {
    return (
      <EmptyState
        title="No Assignments Yet"
        description="You will see your assignments here once they are assigned by the admin."
      />
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        My Assignments
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        View your assigned care requests
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Patient</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Start Date</TableCell>
              <TableCell>End Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {assignments.map((assignment) => (
              <TableRow
                key={assignment.id}
                hover
                sx={{ cursor: 'pointer' }}
                onClick={() => navigate(`/caregiver/assignments/${assignment.id}`)}
              >
                <TableCell>#{assignment.id}</TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {assignment.patientName}
                  </Typography>
                </TableCell>
                <TableCell>{assignment.customerName}</TableCell>
                <TableCell>
                  {new Date(assignment.startDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  {new Date(assignment.endDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <StatusChip status={assignment.status} />
                </TableCell>
                <TableCell align="right" onClick={(e) => e.stopPropagation()}>
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => navigate(`/caregiver/assignments/${assignment.id}`)}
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
    </Box>
  );
};

export default AssignmentsPage;
