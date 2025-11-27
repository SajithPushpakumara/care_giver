import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Divider,
  Alert,
} from '@mui/material';
import { Caregiver } from '../../types';
import { useUploadDocument } from '../../api/hooks/useCaregiverProfile';
import FileUploadField from './FileUploadField';

interface DocumentsSectionProps {
  caregiver: Caregiver;
  readOnly?: boolean;
}

const DocumentsSection: React.FC<DocumentsSectionProps> = ({ caregiver, readOnly = false }) => {
  const uploadMutation = useUploadDocument();

  const handleFileUpload = (file: File | null, documentType: string) => {
    if (file) {
      uploadMutation.mutate({ file, documentType });
    }
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Documents
      </Typography>
      <Divider sx={{ mb: 3 }} />
      <Alert severity="info" sx={{ mb: 3 }}>
        Upload required documents. All files should be clear and legible.
      </Alert>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <FileUploadField
            label="Profile Image"
            value={caregiver.profileImageUrl}
            onChange={(file) => handleFileUpload(file, 'profile_image')}
            accept="image/*"
            maxSize={5}
            helperText="Upload your profile photo (JPG, PNG, max 5MB)"
            disabled={readOnly || uploadMutation.isPending}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FileUploadField
            label="CV/Resume"
            value={caregiver.cvUrl}
            onChange={(file) => handleFileUpload(file, 'cv')}
            accept=".pdf,.doc,.docx"
            maxSize={10}
            helperText="Upload your CV or resume (PDF, DOC, DOCX, max 10MB)"
            disabled={readOnly || uploadMutation.isPending}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FileUploadField
            label="Grama Sevaka Certificate"
            value={caregiver.gramaSevakaCertificateUrl}
            onChange={(file) => handleFileUpload(file, 'grama_sevaka_certificate')}
            accept="image/*,.pdf"
            maxSize={5}
            helperText="Upload your Grama Sevaka certificate (JPG, PNG, PDF, max 5MB)"
            disabled={readOnly || uploadMutation.isPending}
          />
        </Grid>

        <Grid item xs={12} md={6}>
          <FileUploadField
            label="Other Supporting Documents"
            value={undefined}
            onChange={(file) => handleFileUpload(file, 'other_documents')}
            accept="image/*,.pdf,.doc,.docx"
            maxSize={10}
            helperText="Upload any other supporting documents (optional)"
            disabled={readOnly || uploadMutation.isPending}
          />
        </Grid>
      </Grid>
    </Paper>
  );
};

export default DocumentsSection;

