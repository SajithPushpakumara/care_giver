import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
} from '@mui/material';
import { ArrowBack, Print } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { useInvoice } from '../../../api/hooks/useInvoices';
import LoadingState from '../../../components/common/LoadingState';
import StatusChip from '../../../components/common/StatusChip';

const InvoiceDetailPage: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const invoiceId = Number(id);

  const { data: invoice, isLoading } = useInvoice(invoiceId);

  if (isLoading) {
    return <LoadingState message="Loading invoice details..." />;
  }

  if (!invoice) {
    return (
      <Box>
        <Alert severity="error">Invoice not found</Alert>
        <Button onClick={() => navigate('/customer/invoices')} sx={{ mt: 2 }}>
          Back to Invoices
        </Button>
      </Box>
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
      <Button
        startIcon={<ArrowBack />}
        onClick={() => navigate('/customer/invoices')}
        sx={{ mb: 2 }}
      >
        Back to Invoices
      </Button>

      <Paper sx={{ p: 4, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 4 }}>
          <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Invoice #{invoice.invoiceNumber}
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}>
              <StatusChip status={invoice.paymentStatus} />
            </Box>
          </Box>
          <Button
            variant="outlined"
            startIcon={<Print />}
            onClick={() => window.print()}
          >
            Print
          </Button>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Grid container spacing={4}>
          {/* Customer Information */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Bill To
            </Typography>
            {invoice.customer && (
              <>
                <Typography variant="body1" fontWeight={600}>
                  {invoice.customer.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {invoice.customer.address}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {invoice.customer.contactNumber}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {invoice.customer.email}
                </Typography>
              </>
            )}
          </Grid>

          {/* Invoice Details */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Invoice Details
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Issue Date:</Typography>
                <Typography variant="body2">
                  {new Date(invoice.issueDate).toLocaleDateString()}
                </Typography>
              </Box>
              {invoice.paymentDate && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Payment Date:</Typography>
                  <Typography variant="body2">
                    {new Date(invoice.paymentDate).toLocaleDateString()}
                  </Typography>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Package/Service Details */}
        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ mb: 2 }}>
          Service Details
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Description</TableCell>
                <TableCell align="right">Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {invoice.careRequest && (
                <TableRow>
                  <TableCell>
                    <Typography variant="body2" fontWeight={600}>
                      Care Service - {invoice.careRequest.package?.name || 'Package'}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Patient: {invoice.careRequest.patient?.name}
                    </Typography>
                  </TableCell>
                  <TableCell align="right">
                    {formatCurrency(invoice.totalAmount)}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Divider sx={{ my: 3 }} />

        {/* Summary */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Box sx={{ minWidth: 300 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="body2" color="text.secondary">Subtotal:</Typography>
              <Typography variant="body2">{formatCurrency(invoice.totalAmount)}</Typography>
            </Box>
            {invoice.taxAmount > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Tax:</Typography>
                <Typography variant="body2">{formatCurrency(invoice.taxAmount)}</Typography>
              </Box>
            )}
            {invoice.discountAmount > 0 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary">Discount:</Typography>
                <Typography variant="body2" color="success.main">
                  -{formatCurrency(invoice.discountAmount)}
                </Typography>
              </Box>
            )}
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6" fontWeight={700}>Total:</Typography>
              <Typography variant="h6" fontWeight={700}>
                {formatCurrency(invoice.netAmount)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Paper>

      {invoice.paymentStatus === 'UNPAID' && (
        <Alert severity="warning">
          This invoice is unpaid. Please make payment to complete the transaction.
        </Alert>
      )}
    </Box>
  );
};

export default InvoiceDetailPage;

