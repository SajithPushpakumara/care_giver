import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Tabs,
  Tab,
  Alert,
  Button,
} from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { useGetCaregiverProfile } from '../../api/hooks/useCaregiverProfile';
import { CaregiverStatus } from '../../types';
import StatusChip from '../../components/common/StatusChip';
import LoadingState from '../../components/common/LoadingState';
import PersonalInfoSection from '../../components/caregiver/PersonalInfoSection';
import IdDetailsSection from '../../components/caregiver/IdDetailsSection';
import QualificationsSection from '../../components/caregiver/QualificationsSection';
import BankDetailsSection from '../../components/caregiver/BankDetailsSection';
import DocumentsSection from '../../components/caregiver/DocumentsSection';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

const ProfilePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const { data: caregiver, isLoading, error, refetch, isError } = useGetCaregiverProfile();

  if (isLoading) {
    return <LoadingState message="Loading profile..." />;
  }

  if (isError) {
    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Failed to load profile. Please check your connection and try again.';
    
    return (
      <Box>
        <Alert 
          severity="error" 
          action={
            <Button color="inherit" size="small" onClick={() => refetch()} startIcon={<Refresh />}>
              Retry
            </Button>
          }
          sx={{ mb: 3 }}
        >
          {errorMessage}
        </Alert>
        <Alert severity="info">
          If you just registered, your profile may still be processing. Please try again in a few moments.
        </Alert>
      </Box>
    );
  }

  if (!caregiver) {
    return (
      <Alert severity="warning">
        Profile not found. Please contact support or complete your registration.
      </Alert>
    );
  }

  const isReadOnly =
    caregiver.status === CaregiverStatus.REJECTED ||
    caregiver.status === CaregiverStatus.BLOCKED;

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            My Profile
          </Typography>
          <Typography variant="body1" color="text.secondary">
            View and manage your caregiver profile
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Status:
          </Typography>
          <StatusChip status={caregiver.status} />
        </Box>
      </Box>

      {isReadOnly && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Your profile is {caregiver.status.toLowerCase()}. You cannot edit your profile at this time.
          {caregiver.reviewComment && (
            <Box sx={{ mt: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Review Comment:
              </Typography>
              <Typography variant="body2">{caregiver.reviewComment}</Typography>
            </Box>
          )}
        </Alert>
      )}

      {caregiver.status === CaregiverStatus.PENDING_REVIEW && (
        <Alert severity="info" sx={{ mb: 3 }}>
          Your profile is pending review. You can still update your information until it is reviewed by an administrator.
        </Alert>
      )}

      <Paper sx={{ mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Personal Information" />
          <Tab label="ID Details" />
          <Tab label="Qualifications" />
          <Tab label="Bank Details" />
          <Tab label="Documents" />
        </Tabs>
      </Paper>

      <TabPanel value={activeTab} index={0}>
        <PersonalInfoSection caregiver={caregiver} readOnly={isReadOnly} />
      </TabPanel>

      <TabPanel value={activeTab} index={1}>
        <IdDetailsSection caregiver={caregiver} readOnly={isReadOnly} />
      </TabPanel>

      <TabPanel value={activeTab} index={2}>
        <QualificationsSection caregiver={caregiver} readOnly={isReadOnly} />
      </TabPanel>

      <TabPanel value={activeTab} index={3}>
        <BankDetailsSection caregiver={caregiver} readOnly={isReadOnly} />
      </TabPanel>

      <TabPanel value={activeTab} index={4}>
        <DocumentsSection caregiver={caregiver} readOnly={isReadOnly} />
      </TabPanel>
    </Box>
  );
};

export default ProfilePage;
