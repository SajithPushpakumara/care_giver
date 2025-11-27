import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Button,
  TextField,
  MenuItem,
  Grid,
  Alert,
} from '@mui/material';
import {
  Download,
  FileDownload,
} from '@mui/icons-material';

const ReportsPage: React.FC = () => {
  const [reportType, setReportType] = useState<string>('');
  const [startDate, setStartDate] = useState<string>('');
  const [endDate, setEndDate] = useState<string>('');

  const handleExport = () => {
    // TODO: Implement export functionality when backend is ready
    alert('Export functionality will be available soon. This will generate CSV/Excel reports.');
  };

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Reports & Analytics
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Generate and export reports for caregivers, assignments, and invoices
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Report export functionality (CSV/Excel) will be available in the next phase. 
        For now, you can view data in the respective list pages.
      </Alert>

      <Paper sx={{ p: 4 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Export Reports
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Select report type and date range to generate reports
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Report Type"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <MenuItem value="caregivers">Caregivers Report</MenuItem>
              <MenuItem value="assignments">Assignments Report</MenuItem>
              <MenuItem value="invoices">Invoices Report</MenuItem>
              <MenuItem value="revenue">Revenue Report</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              type="date"
              fullWidth
              label="Start Date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              type="date"
              fullWidth
              label="End Date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              startIcon={<FileDownload />}
              onClick={handleExport}
              disabled={!reportType || !startDate || !endDate}
              size="large"
            >
              Export Report (CSV/Excel)
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <Paper sx={{ p: 4, mt: 3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Quick Links
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => window.location.href = '/admin/caregivers'}
          >
            View All Caregivers
          </Button>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => window.location.href = '/admin/assignments'}
          >
            View All Assignments
          </Button>
          <Button
            variant="outlined"
            fullWidth
            onClick={() => window.location.href = '/admin/invoices'}
          >
            View All Invoices
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default ReportsPage;

