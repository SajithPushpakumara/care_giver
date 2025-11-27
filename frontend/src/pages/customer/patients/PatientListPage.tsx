import React from 'react';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  IconButton,
  Avatar,
  Divider,
} from '@mui/material';
import {
  Add,
  Edit,
  Person,
  CalendarToday,
  MedicalServices,
  Phone,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { usePatients } from '../../../api/hooks/usePatients';
import LoadingState from '../../../components/common/LoadingState';
import EmptyState from '../../../components/common/EmptyState';

const PatientListPage: React.FC = () => {
  const navigate = useNavigate();
  const { data: patients, isLoading } = usePatients();

  if (isLoading) {
    return <LoadingState message="Loading patients..." />;
  }

  if (!patients || patients.length === 0) {
    return (
      <EmptyState
        title="No Patients Yet"
        description="Add your first patient to start creating care requests."
        icon={<Person />}
        action={{
          label: 'Add Patient',
          onClick: () => navigate('/customer/patients/new'),
        }}
      />
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          My Patients
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => navigate('/customer/patients/new')}
        >
          Add Patient
        </Button>
      </Box>

      <Grid container spacing={3}>
        {patients.map((patient) => (
          <Grid item xs={12} md={6} lg={4} key={patient.id}>
            <Card
              sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: 4,
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      bgcolor: 'secondary.main',
                      mr: 2,
                    }}
                  >
                    <Person sx={{ fontSize: 32 }} />
                  </Avatar>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>
                      {patient.name}
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 0.5, mt: 0.5 }}>
                      <Chip label={patient.sex} size="small" />
                      <Chip label={`${patient.age} years`} size="small" />
                    </Box>
                  </Box>
                </Box>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <MedicalServices fontSize="small" color="action" sx={{ mt: 0.5 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Care Type
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {patient.careType.replace('_', ' ')}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <Person fontSize="small" color="action" sx={{ mt: 0.5 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Condition
                      </Typography>
                      <Typography
                        variant="body2"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {patient.conditionDescription}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                    <Phone fontSize="small" color="action" sx={{ mt: 0.5 }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Emergency Contact
                      </Typography>
                      <Typography variant="body2">
                        {patient.emergencyContactName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {patient.emergencyContactNumber}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </CardContent>

              <Divider />

              <CardActions sx={{ p: 2, gap: 1 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<Edit />}
                  onClick={() => navigate(`/customer/patients/${patient.id}/edit`)}
                >
                  Edit
                </Button>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<CalendarToday />}
                  onClick={() => navigate(`/customer/requests/new?patientId=${patient.id}`)}
                >
                  Request Care
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default PatientListPage;
