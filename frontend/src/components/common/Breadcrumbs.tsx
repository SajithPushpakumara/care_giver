import React from 'react';
import {
  Breadcrumbs as MuiBreadcrumbs,
  Link,
  Typography,
  Box,
} from '@mui/material';
import { NavigateNext, Home } from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

const Breadcrumbs: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const generateBreadcrumbs = (): BreadcrumbItem[] => {
    const pathnames = location.pathname.split('/').filter((x) => x);
    
    if (pathnames.length === 0) return [];

    const breadcrumbs: BreadcrumbItem[] = [];
    
    // Add home based on role
    const role = pathnames[0];
    breadcrumbs.push({
      label: 'Home',
      path: `/${role}/dashboard`,
    });

    // Map path segments to readable labels
    const labelMap: Record<string, string> = {
      admin: 'Admin',
      caregiver: 'Caregiver',
      customer: 'Customer',
      dashboard: 'Dashboard',
      caregivers: 'Caregivers',
      customers: 'Customers',
      patients: 'Patients',
      packages: 'Packages',
      requests: 'Care Requests',
      assignments: 'Assignments',
      invoices: 'Invoices',
      reports: 'Reports',
      profile: 'Profile',
      availability: 'Availability',
      pending: 'Pending Approvals',
      new: 'New',
      edit: 'Edit',
      assign: 'Assign Caregiver',
    };

    let currentPath = '';
    pathnames.forEach((segment, index) => {
      currentPath += `/${segment}`;
      
      // Skip the role segment and 'dashboard' as we already have Home
      if (index === 0 || (index === 1 && segment === 'dashboard')) {
        return;
      }

      // Check if this is an ID (numeric)
      if (!isNaN(Number(segment))) {
        breadcrumbs.push({
          label: 'Details',
          path: currentPath,
        });
      } else {
        breadcrumbs.push({
          label: labelMap[segment] || segment.charAt(0).toUpperCase() + segment.slice(1),
          path: index === pathnames.length - 1 ? undefined : currentPath,
        });
      }
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  if (breadcrumbs.length === 0) return null;

  return (
    <Box sx={{ mb: 3 }}>
      <MuiBreadcrumbs
        separator={<NavigateNext fontSize="small" />}
        aria-label="breadcrumb"
        sx={{
          '& .MuiBreadcrumbs-separator': {
            color: 'text.secondary',
          },
        }}
      >
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1;

          if (isLast || !crumb.path) {
            return (
              <Typography
                key={index}
                color="text.primary"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  fontWeight: 600,
                  fontSize: '0.875rem',
                }}
              >
                {index === 0 && <Home sx={{ mr: 0.5, fontSize: 18 }} />}
                {crumb.label}
              </Typography>
            );
          }

          return (
            <Link
              key={index}
              underline="hover"
              color="inherit"
              onClick={() => navigate(crumb.path!)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                fontSize: '0.875rem',
                '&:hover': {
                  color: 'primary.main',
                },
              }}
            >
              {index === 0 && <Home sx={{ mr: 0.5, fontSize: 18 }} />}
              {crumb.label}
            </Link>
          );
        })}
      </MuiBreadcrumbs>
    </Box>
  );
};

export default Breadcrumbs;

