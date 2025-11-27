import React, { useState, useRef } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  IconButton,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Upload, Delete, Visibility, Download } from '@mui/icons-material';

interface FileUploadFieldProps {
  label: string;
  value?: string; // Existing file URL
  onChange: (file: File | null) => void;
  accept?: string;
  maxSize?: number; // in MB
  helperText?: string;
  disabled?: boolean;
  error?: boolean;
}

const FileUploadField: React.FC<FileUploadFieldProps> = ({
  label,
  value,
  onChange,
  accept = 'image/*,.pdf,.doc,.docx',
  maxSize = 10,
  helperText,
  disabled = false,
  error = false,
}) => {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      setErrorMessage(`File size must be less than ${maxSize}MB`);
      return;
    }

    // Validate file type
    const allowedTypes = accept.split(',').map((t) => t.trim());
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    const isValidType =
      allowedTypes.some((type) => type.includes(fileExtension)) ||
      allowedTypes.some((type) => type.includes(file.type));

    if (!isValidType) {
      setErrorMessage(`File type not allowed. Allowed types: ${accept}`);
      return;
    }

    setErrorMessage(null);
    setUploadedFile(file);
    onChange(file);

    // Create preview for images
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleRemove = () => {
    setUploadedFile(null);
    setPreview(null);
    onChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownload = () => {
    if (value) {
      window.open(value, '_blank');
    }
  };

  const fileName = uploadedFile?.name || (value ? value.split('/').pop() : null);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
        <Button
          variant="outlined"
          component="label"
          startIcon={<Upload />}
          disabled={disabled}
          size="small"
        >
          {value || uploadedFile ? 'Replace File' : 'Upload File'}
          <input
            ref={fileInputRef}
            type="file"
            hidden
            accept={accept}
            onChange={handleFileSelect}
            disabled={disabled}
          />
        </Button>

        {value && (
          <>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Visibility />}
              onClick={handleDownload}
              disabled={disabled}
            >
              View
            </Button>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Download />}
              onClick={handleDownload}
              disabled={disabled}
            >
              Download
            </Button>
          </>
        )}

        {(uploadedFile || value) && !disabled && (
          <IconButton size="small" onClick={handleRemove} color="error">
            <Delete />
          </IconButton>
        )}
      </Box>

      {errorMessage && (
        <Alert severity="error" sx={{ mb: 1 }}>
          {errorMessage}
        </Alert>
      )}

      {fileName && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {fileName}
        </Typography>
      )}

      {preview && (
        <Paper sx={{ p: 2, mt: 1, maxWidth: 300 }}>
          <Box
            component="img"
            src={preview}
            alt="Preview"
            sx={{ maxWidth: '100%', maxHeight: 200, objectFit: 'contain' }}
          />
        </Paper>
      )}

      {value && !preview && !uploadedFile && (
        <Paper sx={{ p: 2, mt: 1, bgcolor: 'grey.100' }}>
          <Typography variant="body2" color="text.secondary">
            Existing file: <a href={value} target="_blank" rel="noopener noreferrer">{value}</a>
          </Typography>
        </Paper>
      )}

      {helperText && (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
          {helperText}
        </Typography>
      )}
    </Box>
  );
};

export default FileUploadField;

