export const queryKeys = {
  // Auth
  currentUser: ['auth', 'currentUser'] as const,
  
  // Caregivers
  caregivers: ['caregivers'] as const,
  caregiver: (id: number) => ['caregivers', id] as const,
  pendingCaregivers: ['caregivers', 'pending'] as const,
  
  // Customers
  customers: ['customers'] as const,
  customer: (id: number) => ['customers', id] as const,
  
  // Patients
  patients: (customerId?: number) => customerId ? ['patients', customerId] : ['patients'] as const,
  patient: (id: number) => ['patients', id] as const,
  
  // Packages
  packages: ['packages'] as const,
  package: (id: number) => ['packages', id] as const,
  
  // Care Requests
  careRequests: ['careRequests'] as const,
  careRequest: (id: number) => ['careRequests', id] as const,
  customerCareRequests: (customerId: number) => ['careRequests', 'customer', customerId] as const,
  
  // Assignments
  assignments: ['assignments'] as const,
  assignment: (id: number) => ['assignments', id] as const,
  caregiverAssignments: (caregiverId: number) => ['assignments', 'caregiver', caregiverId] as const,
  
  // Invoices
  invoices: ['invoices'] as const,
  invoice: (id: number) => ['invoices', id] as const,
  customerInvoices: (customerId: number) => ['invoices', 'customer', customerId] as const,
  
  // Reports
  dashboard: ['dashboard'] as const,
};









