import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container, useTheme, useMediaQuery } from '@mui/material';
import TopBar from '../common/TopBar';
import SideNav, { DRAWER_WIDTH } from '../common/SideNav';
import Breadcrumbs from '../common/Breadcrumbs';
import { UserRole } from '../../types';

const AdminLayout: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: 'background.default' }}>
      <TopBar onMenuClick={handleDrawerToggle} />
      
      {isMobile ? (
        <SideNav
          open={mobileOpen}
          onClose={handleDrawerToggle}
          role={UserRole.ADMIN}
          variant="temporary"
        />
      ) : (
        <SideNav
          open={true}
          onClose={() => {}}
          role={UserRole.ADMIN}
          variant="permanent"
        />
      )}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: 0 },
          mt: 8,
        }}
      >
        <Container maxWidth="xl" sx={{ mt: 2 }}>
          <Breadcrumbs />
          <Outlet />
        </Container>
      </Box>
    </Box>
  );
};

export default AdminLayout;
