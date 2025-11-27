import React from 'react';
import { Skeleton, Box, Card, CardContent } from '@mui/material';

interface SkeletonLoaderProps {
  variant?: 'table' | 'card' | 'list' | 'form';
  count?: number;
}

const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({ variant = 'card', count = 3 }) => {
  if (variant === 'table') {
    return (
      <Box>
        <Skeleton variant="rectangular" height={56} sx={{ mb: 2 }} />
        {Array.from({ length: count }).map((_, i) => (
          <Skeleton key={i} variant="rectangular" height={72} sx={{ mb: 1 }} />
        ))}
      </Box>
    );
  }

  if (variant === 'list') {
    return (
      <Box>
        {Array.from({ length: count }).map((_, i) => (
          <Card key={i} sx={{ mb: 2 }}>
            <CardContent>
              <Skeleton variant="text" width="60%" height={32} />
              <Skeleton variant="text" width="40%" height={24} />
              <Skeleton variant="text" width="80%" height={20} />
            </CardContent>
          </Card>
        ))}
      </Box>
    );
  }

  if (variant === 'form') {
    return (
      <Box>
        <Skeleton variant="text" width="40%" height={40} sx={{ mb: 3 }} />
        {Array.from({ length: count }).map((_, i) => (
          <Skeleton key={i} variant="rectangular" height={56} sx={{ mb: 2 }} />
        ))}
      </Box>
    );
  }

  // Card variant (default)
  return (
    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={i} sx={{ flex: '1 1 300px', maxWidth: 400 }}>
          <CardContent>
            <Skeleton variant="circular" width={56} height={56} sx={{ mb: 2 }} />
            <Skeleton variant="text" width="80%" height={32} />
            <Skeleton variant="text" width="60%" height={24} />
            <Skeleton variant="text" width="90%" height={20} />
          </CardContent>
        </Card>
      ))}
    </Box>
  );
};

export default SkeletonLoader;

