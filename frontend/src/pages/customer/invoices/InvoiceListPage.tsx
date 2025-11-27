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
import { useCustomerInvoices } from '../../../api/hooks/useInvoices';
import LoadingState from '../../../components/common/LoadingState';
import EmptyState from '../../../components/common/EmptyState';
import StatusChip from '../../../components/common/StatusChip';

const InvoiceListPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: invoices, isLoading } = useCustomerInvoices();

  if (isLoading) {
    return <LoadingState message="Loading invoices..." />;
  }

  if (!invoices || invoices.length === 0) {
    return (
      <EmptyState
        title="No Invoices Yet"
        description="Invoices will appear here once care requests are completed and invoiced."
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
      <Typography variant="h4" fontWeight={700} gutterBottom>
        My Invoices
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        View and track your invoices
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Invoice Number</TableCell>
              <TableCell>Issue Date</TableCell>
              <TableCell>Amount</TableCell>
              <TableCell>Payment Status</TableCell>
              <TableCell>Payment Date</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {invoices.map((invoice) => (
              <TableRow key={invoice.id} hover>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {invoice.invoiceNumber}
                  </Typography>
                </TableCell>
                <TableCell>
                  {new Date(invoice.issueDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Typography variant="body2" fontWeight={600}>
                    {formatCurrency(invoice.netAmount)}
                  </Typography>
                </TableCell>
                <TableCell>
                  <StatusChip status={invoice.paymentStatus} />
                </TableCell>
                <TableCell>
                  {invoice.paymentDate
                    ? new Date(invoice.paymentDate).toLocaleDateString()
                    : '-'}
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="View Details">
                    <IconButton
                      size="small"
                      onClick={() => navigate(`/customer/invoices/${invoice.id}`)}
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

export default InvoiceListPage;
