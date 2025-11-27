package com.caregiver.invoices.service;

import com.caregiver.common.enums.PaymentStatus;
import com.caregiver.invoices.entity.Invoice;
import com.caregiver.invoices.repository.InvoiceRepository;
import com.caregiver.requests.entity.CareRequest;
import com.caregiver.requests.repository.CareRequestRepository;
import com.caregiver.assignments.entity.Assignment;
import com.caregiver.assignments.repository.AssignmentRepository;
import com.caregiver.packages.entity.Package;
import com.caregiver.packages.repository.PackageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class InvoiceService {

    private final InvoiceRepository invoiceRepository;
    private final CareRequestRepository careRequestRepository;
    private final AssignmentRepository assignmentRepository;
    private final PackageRepository packageRepository;

    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    public List<Invoice> getInvoicesByCustomer(Long customerId) {
        return invoiceRepository.findByCustomerId(customerId);
    }

    public List<Invoice> getInvoicesByPaymentStatus(PaymentStatus paymentStatus) {
        return invoiceRepository.findByPaymentStatus(paymentStatus);
    }

    public Optional<Invoice> getInvoiceById(Long id) {
        return invoiceRepository.findById(id);
    }

    @Transactional
    public Invoice generateInvoiceForCareRequest(Long careRequestId) {
        CareRequest careRequest = careRequestRepository.findById(careRequestId)
                .orElseThrow(() -> new RuntimeException("Care request not found"));

        // Check if invoice already exists
        invoiceRepository.findAll().stream()
                .filter(inv -> inv.getCareRequestId() != null && inv.getCareRequestId().equals(careRequestId))
                .findFirst()
                .ifPresent(inv -> {
                    throw new RuntimeException("Invoice already exists for this care request");
                });

        Package pkg = packageRepository.findById(careRequest.getPackageId())
                .orElseThrow(() -> new RuntimeException("Package not found"));

        BigDecimal totalAmount = pkg.getBasePrice();
        BigDecimal taxAmount = totalAmount.multiply(new BigDecimal("0.15")); // 15% tax
        BigDecimal discountAmount = BigDecimal.ZERO;
        BigDecimal netAmount = totalAmount.add(taxAmount).subtract(discountAmount);

        String invoiceNumber = "INV-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Invoice invoice = Invoice.builder()
                .invoiceNumber(invoiceNumber)
                .careRequestId(careRequestId)
                .customerId(careRequest.getCustomerId())
                .issueDate(LocalDate.now())
                .totalAmount(totalAmount)
                .taxAmount(taxAmount)
                .discountAmount(discountAmount)
                .netAmount(netAmount)
                .paymentStatus(PaymentStatus.UNPAID)
                .build();

        return invoiceRepository.save(invoice);
    }

    @Transactional
    public Invoice generateInvoiceForAssignment(Long assignmentId) {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new RuntimeException("Assignment not found"));

        CareRequest careRequest = careRequestRepository.findById(assignment.getCareRequestId())
                .orElseThrow(() -> new RuntimeException("Care request not found"));

        // Check if invoice already exists
        invoiceRepository.findAll().stream()
                .filter(inv -> inv.getAssignmentId() != null && inv.getAssignmentId().equals(assignmentId))
                .findFirst()
                .ifPresent(inv -> {
                    throw new RuntimeException("Invoice already exists for this assignment");
                });

        BigDecimal totalAmount = assignment.getAgreedPackageAmount() != null 
                ? assignment.getAgreedPackageAmount() 
                : BigDecimal.ZERO;
        BigDecimal taxAmount = totalAmount.multiply(new BigDecimal("0.15")); // 15% tax
        BigDecimal discountAmount = BigDecimal.ZERO;
        BigDecimal netAmount = totalAmount.add(taxAmount).subtract(discountAmount);

        String invoiceNumber = "INV-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();

        Invoice invoice = Invoice.builder()
                .invoiceNumber(invoiceNumber)
                .assignmentId(assignmentId)
                .careRequestId(assignment.getCareRequestId())
                .customerId(careRequest.getCustomerId())
                .issueDate(LocalDate.now())
                .totalAmount(totalAmount)
                .taxAmount(taxAmount)
                .discountAmount(discountAmount)
                .netAmount(netAmount)
                .paymentStatus(PaymentStatus.UNPAID)
                .build();

        return invoiceRepository.save(invoice);
    }

    @Transactional
    public Invoice updatePaymentStatus(Long id, PaymentStatus paymentStatus, LocalDate paymentDate) {
        Invoice invoice = invoiceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Invoice not found"));

        invoice.setPaymentStatus(paymentStatus);
        if (paymentDate != null) {
            invoice.setPaymentDate(paymentDate);
        } else if (paymentStatus == PaymentStatus.PAID) {
            invoice.setPaymentDate(LocalDate.now());
        }

        return invoiceRepository.save(invoice);
    }

    @Transactional
    public void deleteInvoice(Long id) {
        invoiceRepository.deleteById(id);
    }
}

