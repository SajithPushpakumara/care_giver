import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AuthProvider } from './auth/AuthContext';
import { ProtectedRoute } from './auth/ProtectedRoute';
import { ToastProvider } from './components/common/ToastProvider';
import { UserRole } from './types';
import theme from './theme/theme';

// Layouts
import AdminLayout from './components/layouts/AdminLayout';
import CaregiverLayout from './components/layouts/CaregiverLayout';
import CustomerLayout from './components/layouts/CustomerLayout';
import AuthLayout from './components/layouts/AuthLayout';

// Public pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterCaregiverPage from './pages/auth/RegisterCaregiverPage';
import RegisterCustomerPage from './pages/auth/RegisterCustomerPage';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import CaregiverListPage from './pages/admin/caregivers/CaregiverListPage';
import PendingCaregiversPage from './pages/admin/caregivers/PendingCaregiversPage';
import CaregiverDetailPage from './pages/admin/caregivers/CaregiverDetailPage';
import CustomerListPage from './pages/admin/customers/CustomerListPage';
import CustomerDetailPage from './pages/admin/customers/CustomerDetailPage';
import PackageListPage from './pages/admin/packages/PackageListPage';
import CareRequestListPage from './pages/admin/requests/CareRequestListPage';
import CareRequestDetailPage from './pages/admin/requests/CareRequestDetailPage';
import AssignCaregiverPage from './pages/admin/requests/AssignCaregiverPage';
import AssignmentListPage from './pages/admin/assignments/AssignmentListPage';
import AssignmentDetailPage from './pages/admin/assignments/AssignmentDetailPage';
import InvoiceListPage from './pages/admin/invoices/InvoiceListPage';
import InvoiceDetailPage from './pages/admin/invoices/InvoiceDetailPage';
import ReportsPage from './pages/admin/reports/ReportsPage';

// Caregiver pages
import CaregiverDashboard from './pages/caregiver/Dashboard';
import CaregiverProfilePage from './pages/caregiver/ProfilePage';
import CaregiverAssignmentsPage from './pages/caregiver/AssignmentsPage';
import CaregiverAssignmentDetailPage from './pages/caregiver/AssignmentDetailPage';
import AvailabilityPage from './pages/caregiver/AvailabilityPage';

// Customer pages
import CustomerDashboard from './pages/customer/Dashboard';
import CustomerProfilePage from './pages/customer/ProfilePage';
import PatientListPage from './pages/customer/patients/PatientListPage';
import PatientFormPage from './pages/customer/patients/PatientFormPage';
import CustomerCareRequestListPage from './pages/customer/requests/CareRequestListPage';
import CareRequestFormPage from './pages/customer/requests/CareRequestFormPage';
import CustomerCareRequestDetailPage from './pages/customer/requests/CareRequestDetailPage';
import CustomerInvoiceListPage from './pages/customer/invoices/InvoiceListPage';
import CustomerInvoiceDetailPage from './pages/customer/invoices/InvoiceDetailPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <ToastProvider>
          <AuthProvider>
            <BrowserRouter>
            <Routes>
              {/* Public routes */}
              <Route path="/" element={<LandingPage />} />
              <Route element={<AuthLayout />}>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register/caregiver" element={<RegisterCaregiverPage />} />
                <Route path="/register/customer" element={<RegisterCustomerPage />} />
              </Route>

              {/* Admin routes */}
              <Route
                element={
                  <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/caregivers" element={<CaregiverListPage />} />
                <Route path="/admin/caregivers/pending" element={<PendingCaregiversPage />} />
                <Route path="/admin/caregivers/:id" element={<CaregiverDetailPage />} />
                <Route path="/admin/customers" element={<CustomerListPage />} />
                <Route path="/admin/customers/:id" element={<CustomerDetailPage />} />
                <Route path="/admin/packages" element={<PackageListPage />} />
                <Route path="/admin/requests" element={<CareRequestListPage />} />
                <Route path="/admin/requests/:id" element={<CareRequestDetailPage />} />
                <Route path="/admin/requests/:id/assign" element={<AssignCaregiverPage />} />
                <Route path="/admin/assignments" element={<AssignmentListPage />} />
                <Route path="/admin/assignments/:id" element={<AssignmentDetailPage />} />
                <Route path="/admin/invoices" element={<InvoiceListPage />} />
                <Route path="/admin/invoices/:id" element={<InvoiceDetailPage />} />
                <Route path="/admin/reports" element={<ReportsPage />} />
              </Route>

              {/* Caregiver routes */}
              <Route
                element={
                  <ProtectedRoute allowedRoles={[UserRole.CAREGIVER]}>
                    <CaregiverLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/caregiver/dashboard" element={<CaregiverDashboard />} />
                <Route path="/caregiver/profile" element={<CaregiverProfilePage />} />
                <Route path="/caregiver/assignments" element={<CaregiverAssignmentsPage />} />
                <Route path="/caregiver/assignments/:id" element={<CaregiverAssignmentDetailPage />} />
                <Route path="/caregiver/availability" element={<AvailabilityPage />} />
              </Route>

              {/* Customer routes */}
              <Route
                element={
                  <ProtectedRoute allowedRoles={[UserRole.CUSTOMER]}>
                    <CustomerLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/customer/dashboard" element={<CustomerDashboard />} />
                <Route path="/customer/profile" element={<CustomerProfilePage />} />
                <Route path="/customer/patients" element={<PatientListPage />} />
                <Route path="/customer/patients/new" element={<PatientFormPage />} />
                <Route path="/customer/patients/:id/edit" element={<PatientFormPage />} />
                <Route path="/customer/requests" element={<CustomerCareRequestListPage />} />
                <Route path="/customer/requests/new" element={<CareRequestFormPage />} />
                <Route path="/customer/requests/:id" element={<CustomerCareRequestDetailPage />} />
                <Route path="/customer/invoices" element={<CustomerInvoiceListPage />} />
                <Route path="/customer/invoices/:id" element={<CustomerInvoiceDetailPage />} />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;









