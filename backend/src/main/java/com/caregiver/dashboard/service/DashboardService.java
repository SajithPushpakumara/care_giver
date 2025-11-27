package com.caregiver.dashboard.service;

import com.caregiver.dashboard.dto.AdminDashboardStats;
import com.caregiver.dashboard.dto.CaregiverDashboardStats;
import com.caregiver.dashboard.dto.CustomerDashboardStats;
import com.caregiver.assignments.repository.AssignmentRepository;
import com.caregiver.caregivers.repository.CaregiverRepository;
import com.caregiver.common.enums.AssignmentStatus;
import com.caregiver.common.enums.CaregiverStatus;
import com.caregiver.common.enums.CareRequestStatus;
import com.caregiver.common.enums.PaymentStatus;
import com.caregiver.customers.repository.CustomerRepository;
import com.caregiver.invoices.repository.InvoiceRepository;
import com.caregiver.patients.repository.PatientRepository;
import com.caregiver.requests.repository.CareRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final CaregiverRepository caregiverRepository;
    private final CustomerRepository customerRepository;
    private final PatientRepository patientRepository;
    private final CareRequestRepository careRequestRepository;
    private final AssignmentRepository assignmentRepository;
    private final InvoiceRepository invoiceRepository;

    public AdminDashboardStats getAdminDashboardStats() {
        long totalCaregiversApproved = caregiverRepository.findAll().stream()
                .filter(c -> c.getStatus() == CaregiverStatus.APPROVED)
                .count();
        long totalCaregiversPending = caregiverRepository.findAll().stream()
                .filter(c -> c.getStatus() == CaregiverStatus.PENDING_REVIEW)
                .count();
        long totalCaregiversRejected = caregiverRepository.findAll().stream()
                .filter(c -> c.getStatus() == CaregiverStatus.REJECTED)
                .count();
        long totalCaregiversBlocked = caregiverRepository.findAll().stream()
                .filter(c -> c.getStatus() == CaregiverStatus.BLOCKED)
                .count();
        
        long totalCustomers = customerRepository.count();
        long totalPatients = patientRepository.count();
        
        long activeAssignmentsToday = assignmentRepository.findAll().stream()
                .filter(a -> a.getStatus() == AssignmentStatus.ACTIVE)
                .filter(a -> a.getStartDate().isBefore(LocalDate.now().plusDays(1)) && 
                            a.getEndDate().isAfter(LocalDate.now().minusDays(1)))
                .count();
        
        BigDecimal totalRevenue = invoiceRepository.findAll().stream()
                .map(inv -> inv.getNetAmount() != null ? inv.getNetAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        BigDecimal monthlyRevenue = invoiceRepository.findAll().stream()
                .filter(inv -> inv.getIssueDate().getMonth() == LocalDate.now().getMonth() &&
                              inv.getIssueDate().getYear() == LocalDate.now().getYear())
                .map(inv -> inv.getNetAmount() != null ? inv.getNetAmount() : BigDecimal.ZERO)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return AdminDashboardStats.builder()
                .totalCaregiversApproved((int) totalCaregiversApproved)
                .totalCaregiversPending((int) totalCaregiversPending)
                .totalCaregiversRejected((int) totalCaregiversRejected)
                .totalCaregiversBlocked((int) totalCaregiversBlocked)
                .totalCustomers((int) totalCustomers)
                .totalPatients((int) totalPatients)
                .activeAssignmentsToday((int) activeAssignmentsToday)
                .totalRevenue(totalRevenue)
                .monthlyRevenue(monthlyRevenue)
                .build();
    }

    public CaregiverDashboardStats getCaregiverDashboardStats(Long caregiverId) {
        long totalAssignments = assignmentRepository.findByCaregiverId(caregiverId).size();
        long activeAssignments = assignmentRepository.findByCaregiverId(caregiverId).stream()
                .filter(a -> a.getStatus() == AssignmentStatus.ACTIVE)
                .count();
        long completedAssignments = assignmentRepository.findByCaregiverId(caregiverId).stream()
                .filter(a -> a.getStatus() == AssignmentStatus.COMPLETED)
                .count();

        return CaregiverDashboardStats.builder()
                .totalAssignments((int) totalAssignments)
                .activeAssignments((int) activeAssignments)
                .completedAssignments((int) completedAssignments)
                .build();
    }

    public CustomerDashboardStats getCustomerDashboardStats(Long customerId) {
        long totalPatients = patientRepository.findByCustomerId(customerId).size();
        long totalRequests = careRequestRepository.findByCustomerId(customerId).size();
        long activeRequests = careRequestRepository.findByCustomerId(customerId).stream()
                .filter(r -> r.getStatus() == CareRequestStatus.IN_PROGRESS || 
                            r.getStatus() == CareRequestStatus.ASSIGNED)
                .count();
        long totalInvoices = invoiceRepository.findByCustomerId(customerId).size();
        long unpaidInvoices = invoiceRepository.findByCustomerId(customerId).stream()
                .filter(inv -> inv.getPaymentStatus() == PaymentStatus.UNPAID)
                .count();

        return CustomerDashboardStats.builder()
                .totalPatients((int) totalPatients)
                .totalRequests((int) totalRequests)
                .activeRequests((int) activeRequests)
                .totalInvoices((int) totalInvoices)
                .unpaidInvoices((int) unpaidInvoices)
                .build();
    }
}

