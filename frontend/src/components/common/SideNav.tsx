import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Divider,
  Box,
  Typography,
} from '@mui/material';
import {
  Dashboard,
  People,
  PersonAdd,
  LocalHospital,
  Assignment,
  Receipt,
  Assessment,
  Inventory,
  Person,
  CalendarMonth,
  RequestPage,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { UserRole } from '../../types';

const DRAWER_WIDTH = 260;

interface NavItem {
  text: string;
  icon: React.ReactNode;
  path: string;
  badge?: number;
}

interface SideNavProps {
  open: boolean;
  onClose: () => void;
  role: UserRole;
  variant?: 'permanent' | 'temporary';
}

const SideNav: React.FC<SideNavProps> = ({ open, onClose, role, variant = 'permanent' }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const getNavItems = (): NavItem[] => {
    switch (role) {
      case UserRole.ADMIN:
        return [
          { text: 'Dashboard', icon: <Dashboard />, path: '/admin/dashboard' },
          { text: 'Caregivers', icon: <People />, path: '/admin/caregivers' },
          { text: 'Pending Approvals', icon: <PersonAdd />, path: '/admin/caregivers/pending' },
          { text: 'Customers', icon: <Person />, path: '/admin/customers' },
          { text: 'Packages', icon: <Inventory />, path: '/admin/packages' },
          { text: 'Care Requests', icon: <RequestPage />, path: '/admin/requests' },
          { text: 'Assignments', icon: <Assignment />, path: '/admin/assignments' },
          { text: 'Invoices', icon: <Receipt />, path: '/admin/invoices' },
          { text: 'Reports', icon: <Assessment />, path: '/admin/reports' },
        ];
      case UserRole.CAREGIVER:
        return [
          { text: 'Dashboard', icon: <Dashboard />, path: '/caregiver/dashboard' },
          { text: 'My Profile', icon: <Person />, path: '/caregiver/profile' },
          { text: 'My Assignments', icon: <Assignment />, path: '/caregiver/assignments' },
          { text: 'Availability', icon: <CalendarMonth />, path: '/caregiver/availability' },
        ];
      case UserRole.CUSTOMER:
        return [
          { text: 'Dashboard', icon: <Dashboard />, path: '/customer/dashboard' },
          { text: 'My Profile', icon: <Person />, path: '/customer/profile' },
          { text: 'Patients', icon: <LocalHospital />, path: '/customer/patients' },
          { text: 'Care Requests', icon: <RequestPage />, path: '/customer/requests' },
          { text: 'Invoices', icon: <Receipt />, path: '/customer/invoices' },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  const handleNavigation = (path: string) => {
    navigate(path);
    if (variant === 'temporary') {
      onClose();
    }
  };

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const drawerContent = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Toolbar>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LocalHospital color="primary" sx={{ fontSize: 32 }} />
          <Typography variant="h6" fontWeight={700} color="primary">
            CareGiver
          </Typography>
        </Box>
      </Toolbar>
      <Divider />
      <List sx={{ flexGrow: 1, pt: 2 }}>
        {navItems.map((item) => (
          <ListItem key={item.path} disablePadding sx={{ mb: 0.5, px: 1 }}>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              selected={isActive(item.path)}
              sx={{
                borderRadius: 2,
                '&.Mui-selected': {
                  backgroundColor: 'primary.main',
                  color: 'primary.contrastText',
                  '&:hover': {
                    backgroundColor: 'primary.dark',
                  },
                  '& .MuiListItemIcon-root': {
                    color: 'primary.contrastText',
                  },
                },
                '&:hover': {
                  backgroundColor: 'action.hover',
                },
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: isActive(item.path) ? 'inherit' : 'text.secondary',
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontSize: '0.875rem',
                  fontWeight: isActive(item.path) ? 600 : 500,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="caption" color="text.secondary">
          © 2025 CareGiver Management
        </Typography>
      </Box>
    </Box>
  );

  return (
    <Drawer
      variant={variant}
      open={open}
      onClose={onClose}
      sx={{
        width: DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
};

export default SideNav;
export { DRAWER_WIDTH };

