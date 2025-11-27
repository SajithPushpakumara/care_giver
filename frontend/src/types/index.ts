// ============================================================================
// Enums - Aligned with SRS and Backend
// ============================================================================

export enum UserRole {
  ADMIN = 'ADMIN',
  CAREGIVER = 'CAREGIVER',
  CUSTOMER = 'CUSTOMER',
  CASHIER = 'CASHIER',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum CaregiverStatus {
  PENDING_REVIEW = 'PENDING_REVIEW',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  BLOCKED = 'BLOCKED',
}

export enum CareType {
  BED_PATIENT = 'BED_PATIENT',
  NORMAL_PATIENT = 'NORMAL_PATIENT',
  OTHER = 'OTHER',
}

export enum PackageCategory {
  BED_PATIENT = 'BED_PATIENT',
  NORMAL_PATIENT = 'NORMAL_PATIENT',
  OTHER = 'OTHER',
}

export enum DurationType {
  DAY = 'DAY',
  HALF_DAY = 'HALF_DAY',
  WEEK = 'WEEK',
  MONTH = 'MONTH',
}

export enum CareRequestStatus {
  NEW = 'NEW',
  UNDER_REVIEW = 'UNDER_REVIEW',
  ASSIGNED = 'ASSIGNED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum AssignmentStatus {
  ASSIGNED = 'ASSIGNED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  PARTIALLY_PAID = 'PARTIALLY_PAID',
  PAID = 'PAID',
}

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

export enum MaritalStatus {
  SINGLE = 'SINGLE',
  MARRIED = 'MARRIED',
  DIVORCED = 'DIVORCED',
  WIDOWED = 'WIDOWED',
}

export enum IdType {
  NIC = 'NIC',
  PASSPORT = 'PASSPORT',
  DRIVING_LICENSE = 'DRIVING_LICENSE',
}

// ============================================================================
// User & Authentication Types
// ============================================================================

export interface User {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterCaregiverRequest {
  username: string;
  email: string;
  password: string;
  fullName: string;
  age: number;
  gender: Gender;
  address: string;
  district: string;
  postalCode: string;
  contactNumber: string;
  maritalStatus: MaritalStatus;
  idType: IdType;
  idNumber: string;
  qualificationSummary: string;
  experienceYears: number;
  skills: string;
  languages: string;
  bankName: string;
  bankBranch: string;
  accountName: string;
  accountNumber: string;
}

export interface RegisterCustomerRequest {
  username: string;
  email: string;
  password: string;
  name: string;
  address: string;
  contactNumber: string;
}

// ============================================================================
// Caregiver Types
// ============================================================================

export interface Caregiver {
  id: number;
  userId: number;
  fullName: string;
  age: number;
  gender: Gender;
  address: string;
  district: string;
  postalCode: string;
  contactNumber: string;
  maritalStatus: MaritalStatus;
  idType: IdType;
  idNumber: string;
  idCopyUrl?: string;
  qualificationSummary: string;
  experienceYears: number;
  skills: string | string[]; // Backend uses List<String>, frontend can handle both
  languages: string | string[]; // Backend uses List<String>, frontend can handle both
  profileImageUrl?: string;
  cvUrl?: string;
  gramaSevakaCertificateUrl?: string;
  bankName: string;
  bankBranch: string;
  accountName: string;
  accountNumber: string;
  status: CaregiverStatus;
  reviewComment?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CaregiverListItem {
  id: number;
  fullName: string;
  age: number;
  gender: Gender;
  district: string;
  contactNumber: string;
  experienceYears: number;
  status: CaregiverStatus;
  createdAt: string;
}

export interface ApproveRejectCaregiverRequest {
  comment?: string;
}

export interface CaregiverProfileUpdateRequest {
  fullName?: string;
  age?: number;
  gender?: Gender;
  address?: string;
  district?: string;
  postalCode?: string;
  contactNumber?: string;
  maritalStatus?: MaritalStatus;
  idType?: IdType;
  idNumber?: string;
  qualificationSummary?: string;
  experienceYears?: number;
  skills?: string;
  languages?: string;
  bankName?: string;
  bankBranch?: string;
  accountName?: string;
  accountNumber?: string;
}

// ============================================================================
// Customer Types
// ============================================================================

export interface Customer {
  id: number;
  userId: number;
  name: string;
  address: string;
  contactNumber: string;
  email: string;
  idCopyUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomerListItem {
  id: number;
  name: string;
  email: string;
  contactNumber: string;
  address: string;
  createdAt: string;
}

// ============================================================================
// Patient Types
// ============================================================================

export interface Patient {
  id: number;
  customerId: number;
  name: string;
  age: number;
  sex: Gender;
  conditionDescription: string;
  healthHistory: string;
  careType: CareType;
  address: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
  createdAt: string;
  updatedAt: string;
}

export interface PatientFormData {
  name: string;
  age: number;
  sex: Gender;
  conditionDescription: string;
  healthHistory: string;
  careType: CareType;
  address: string;
  emergencyContactName: string;
  emergencyContactNumber: string;
}

// ============================================================================
// Package Types
// ============================================================================

export interface Package {
  id: number;
  name: string;
  category: PackageCategory;
  durationType: DurationType;
  basePrice: number;
  description: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PackageFormData {
  name: string;
  category: PackageCategory;
  durationType: DurationType;
  basePrice: number;
  description: string;
  active: boolean;
}

// ============================================================================
// Care Request Types
// ============================================================================

export interface CareRequest {
  id: number;
  customerId: number;
  patientId: number;
  packageId: number;
  caregiverType: string;
  startDate: string;
  endDate: string;
  timeSlot: string;
  serviceAddress: string;
  specialRequirements: string;
  status: CareRequestStatus;
  createdAt: string;
  updatedAt: string;
  // Populated fields
  patient?: Patient;
  package?: Package;
  customer?: Customer;
}

export interface CareRequestFormData {
  patientId: number;
  packageId: number;
  caregiverType: string;
  startDate: string;
  endDate: string;
  timeSlot: string;
  serviceAddress: string;
  specialRequirements: string;
}

export interface CareRequestListItem {
  id: number;
  patientName: string;
  packageName: string;
  customerName: string;
  startDate: string;
  endDate: string;
  status: CareRequestStatus;
  createdAt: string;
}

// ============================================================================
// Assignment Types
// ============================================================================

export interface Assignment {
  id: number;
  careRequestId: number;
  caregiverId: number;
  assignedBy: number;
  startDate: string;
  endDate: string;
  agreedPackageAmount: number;
  status: AssignmentStatus;
  createdAt: string;
  updatedAt: string;
  // Populated fields
  caregiver?: Caregiver;
  careRequest?: CareRequest;
}

export interface AssignmentFormData {
  caregiverId: number;
  startDate: string;
  endDate: string;
  agreedPackageAmount: number;
}

export interface AssignmentListItem {
  id: number;
  caregiverName: string;
  patientName: string;
  customerName: string;
  startDate: string;
  endDate: string;
  status: AssignmentStatus;
  createdAt: string;
}

// ============================================================================
// Invoice Types
// ============================================================================

export interface Invoice {
  id: number;
  invoiceNumber: string;
  careRequestId?: number;
  assignmentId?: number;
  customerId: number;
  issueDate: string;
  totalAmount: number;
  taxAmount: number;
  discountAmount: number;
  netAmount: number;
  paymentStatus: PaymentStatus;
  paymentDate?: string;
  createdAt: string;
  updatedAt: string;
  // Populated fields
  customer?: Customer;
  careRequest?: CareRequest;
  assignment?: Assignment;
}

export interface InvoiceListItem {
  id: number;
  invoiceNumber: string;
  customerName: string;
  issueDate: string;
  netAmount: number;
  paymentStatus: PaymentStatus;
  createdAt: string;
}

export interface UpdateInvoicePaymentRequest {
  paymentStatus: PaymentStatus;
  paymentDate?: string;
}

// ============================================================================
// Dashboard Statistics Types
// ============================================================================

export interface AdminDashboardStats {
  totalCaregiversApproved: number;
  totalCaregiversPending: number;
  totalCaregiversRejected: number;
  totalCaregiversBlocked: number;
  totalCustomers: number;
  totalPatients: number;
  activeAssignmentsToday: number;
  totalRevenue: number;
  monthlyRevenue: number;
  recentRequests: CareRequestListItem[];
  recentAssignments: AssignmentListItem[];
}

export interface CaregiverDashboardStats {
  totalAssignments: number;
  activeAssignments: number;
  completedAssignments: number;
  upcomingAssignments: AssignmentListItem[];
}

export interface CustomerDashboardStats {
  totalPatients: number;
  totalRequests: number;
  activeRequests: number;
  totalInvoices: number;
  unpaidInvoices: number;
  recentRequests: CareRequestListItem[];
  recentInvoices: InvoiceListItem[];
}

// ============================================================================
// API Response Types
// ============================================================================

export interface ApiError {
  message: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

// ============================================================================
// Filter & Search Types
// ============================================================================

export interface CaregiverFilters {
  status?: CaregiverStatus;
  district?: string;
  search?: string;
}

export interface CareRequestFilters {
  status?: CareRequestStatus;
  startDate?: string;
  endDate?: string;
  customerId?: number;
}

export interface InvoiceFilters {
  paymentStatus?: PaymentStatus;
  startDate?: string;
  endDate?: string;
  customerId?: number;
}

// ============================================================================
// File Upload Types
// ============================================================================

export interface FileUploadResponse {
  url: string;
  filename: string;
}
